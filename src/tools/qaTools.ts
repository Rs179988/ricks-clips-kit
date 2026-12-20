import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { CAMERA_PRESETS } from '../presets/cameraPresets.js';
import { studioStore } from '../store/studioState.js';
import type { ValidationIssue } from '../types.js';

function jsonText(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerQaTools(server: McpServer): void {
  server.tool(
    'studio_get_state',
    'Return the full current studio project state (shots, cameras, actors, props, SFX, assets).',
    {},
    async () => jsonText(studioStore.get()),
  );

  server.tool(
    'studio_undo',
    'Undo the last studio mutation by restoring the previous state snapshot.',
    {},
    async () => {
      const restored = studioStore.undo();
      if (!restored) return jsonText({ ok: false, error: 'Nothing to undo' });
      return jsonText({ ok: true, updatedAt: restored.updatedAt, shotCount: restored.shots.length });
    },
  );

  server.tool(
    'studio_save_project',
    'Save the current studio project JSON to disk for version control or handoff.',
    { filePath: z.string().min(1) },
    async ({ filePath }) => {
      const saved = studioStore.saveToFile(filePath);
      return jsonText({ ok: true, savedPath: saved });
    },
  );

  server.tool(
    'studio_load_project',
    'Load a studio project JSON file from disk.',
    { filePath: z.string().min(1) },
    async ({ filePath }) => {
      const loaded = studioStore.loadFromFile(filePath);
      return jsonText({ ok: true, projectId: loaded.projectId, shotCount: loaded.shots.length });
    },
  );

  server.tool(
    'studio_validate_project',
    'Run automated QA checks: camera anti-spam, hero move budget, actor lateral separation (anti totem-stacking), idle duration cap, and SFX volume hygiene.',
    {},
    async () => {
      const p = studioStore.get();
      const issues: ValidationIssue[] = [];
      const intentCounts = new Map<string, number>();

      for (let i = 0; i < p.shots.length; i++) {
        const s = p.shots[i];
        const durSec = (s.endFrame - s.startFrame) / p.fps;

        if (s.cameraKeyframes.length === 0) {
          issues.push({
            severity: 'error',
            code: 'MISSING_CAMERA',
            shotId: s.id,
            message: `Shot "${s.id}" has no camera keyframes.`,
          });
        }

        if (durSec > 8 && s.actors.length > 0 && s.cameraKeyframes.length < 2) {
          issues.push({
            severity: 'warn',
            code: 'STATIC_HOLD_LONG',
            shotId: s.id,
            message: `Shot "${s.id}" lasts ${durSec.toFixed(1)}s with minimal camera motion.`,
          });
        }

        if (s.cameraIntent) {
          intentCounts.set(s.cameraIntent, (intentCounts.get(s.cameraIntent) ?? 0) + 1);
          const prev = p.shots[i - 1];
          if (prev?.cameraIntent === s.cameraIntent) {
            issues.push({
              severity: 'warn',
              code: 'BACK_TO_BACK_CAMERA_REPEAT',
              shotId: s.id,
              message: `Shot "${s.id}" repeats cameraIntent "${s.cameraIntent}" from previous shot.`,
            });
          }
        }

        // Anti totem-stacking / actor separation check (>= 0.75m)
        for (let a = 0; a < s.actors.length; a++) {
          for (let b = a + 1; b < s.actors.length; b++) {
            const p1 = s.actors[a].position;
            const p2 = s.actors[b].position;
            const dist = Math.hypot(p1[0] - p2[0], p1[2] - p2[2]);
            if (dist < 0.75) {
              issues.push({
                severity: 'error',
                code: 'ACTOR_TOO_CLOSE',
                shotId: s.id,
                message: `Actors "${s.actors[a].id}" and "${s.actors[b].id}" are ${dist.toFixed(2)}m apart (min 0.75m).`,
              });
            }
          }
        }
      }

      for (const [intent, count] of intentCounts.entries()) {
        const spec = CAMERA_PRESETS[intent as keyof typeof CAMERA_PRESETS];
        if (spec?.maxPerEpisode && count > spec.maxPerEpisode) {
          issues.push({
            severity: 'error',
            code: 'HERO_CAMERA_BUDGET_EXCEEDED',
            message: `Camera intent "${intent}" used ${count}x (max ${spec.maxPerEpisode}x per episode).`,
          });
        }
      }

      for (const cue of p.sfxCues) {
        if (cue.volume > 0.85) {
          issues.push({
            severity: 'warn',
            code: 'SFX_TOO_LOUD',
            message: `SFX "${cue.id}" (${cue.sound}) volume ${cue.volume} exceeds 0.85 cap.`,
          });
        }
      }

      const errors = issues.filter((x) => x.severity === 'error').length;
      const warnings = issues.filter((x) => x.severity === 'warn').length;
      return jsonText({
        status: errors === 0 ? 'PASS' : 'FAIL',
        errors,
        warnings,
        issues,
      });
    },
  );
}
