import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { CAMERA_PRESETS, CAMERA_PRESET_LIST } from '../presets/cameraPresets.js';
import { studioStore } from '../store/studioState.js';
import type { CameraIntentId } from '../types.js';

const Vec3Schema = z.tuple([z.number(), z.number(), z.number()]);

const IntentEnum = z.enum([
  'HOOK_ORBIT_PULLBACK',
  'FULL_ORBIT_180',
  'ORBIT_360_HERO',
  'CRANE_BOOM_UP_REVEAL',
  'CONTEXT_HIGH_WIDE',
  'DOLLY_ZOOM_VERTIGO',
  'DUTCH_TILT_TENSION',
  'RACK_PUSH_PUNCHIN',
  'WHIP_PAN_REVEAL',
  'TWIST_CU_TO_PULLBACK',
  'DIALOGUE_2SHOT_TO_OTS',
  'SIDE_TRACK_WALK',
  'PENDULUM_PARALLAX_GLIDE',
  'PROP_MACRO_CU',
  'MACRO_TOPDOWN_DESK',
  'LOW_ANGLE_POWER',
  'INWORLD_XRAY_HOLD',
  'KARMIC_CALM_ENDING',
]);

function jsonText(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerCameraTools(server: McpServer): void {
  server.tool(
    'studio_list_camera_presets',
    'List all 18 motivated camera motion presets (with feel, when to use/avoid, anti-spam limits, and typical Foley).',
    {
      group: z.enum(['hook_scale', 'shock_twist', 'dialogue_hold']).optional(),
    },
    async ({ group }) => {
      const list = group ? CAMERA_PRESET_LIST.filter((p) => p.group === group) : CAMERA_PRESET_LIST;
      return jsonText({
        count: list.length,
        presets: list.map((p) => ({
          id: p.id,
          group: p.group,
          feel: p.feel,
          useWhen: p.useWhen,
          avoidWhen: p.avoidWhen,
          defaultPace: p.defaultPace,
          maxPerEpisode: p.maxPerEpisode ?? null,
          requiresIndoorClearance: !!p.requiresIndoorClearance,
          typicalFoley: p.typicalFoley,
        })),
      });
    },
  );

  server.tool(
    'studio_apply_camera_intent',
    'Apply one of the 18 motivated camera presets to a shot, automatically clamping to roomBounds and enforcing anti-spam rules.',
    {
      shotId: z.string().min(1),
      intent: IntentEnum,
      target: Vec3Schema.default([0, 1.32, 0]),
      distance: z.number().min(1.4).max(12).default(3.8),
    },
    async ({ shotId, intent, target, distance }) => {
      const project = studioStore.get();
      const shotIdx = project.shots.findIndex((s) => s.id === shotId);
      if (shotIdx < 0) return jsonText({ ok: false, error: `Shot not found: ${shotId}` });

      const shot = project.shots[shotIdx];
      const spec = CAMERA_PRESETS[intent as CameraIntentId];
      const warnings: string[] = [];

      // Anti-spam: no back-to-back repeat
      const prev = project.shots[shotIdx - 1];
      const next = project.shots[shotIdx + 1];
      if (prev?.cameraIntent === intent || next?.cameraIntent === intent) {
        warnings.push(`BACK_TO_BACK_CAMERA_REPEAT: "${intent}" repeats an adjacent shot.`);
      }

      // Anti-spam: maxPerEpisode budget
      if (spec.maxPerEpisode) {
        const used = project.shots.filter((s) => s.id !== shotId && s.cameraIntent === intent).length;
        if (used >= spec.maxPerEpisode) {
          return jsonText({
            ok: false,
            error: `HERO_CAMERA_BUDGET_EXCEEDED: "${intent}" is limited to ${spec.maxPerEpisode}x per episode.`,
          });
        }
      }

      studioStore.pushSnapshot();
      shot.cameraIntent = intent;
      shot.cameraKeyframes = spec.buildKeyframes({
        startFrame: shot.startFrame,
        endFrame: shot.endFrame,
        target,
        distance,
        roomBounds: shot.roomBounds,
      });
      studioStore.touch();

      return jsonText({
        ok: true,
        shotId,
        intent,
        typicalFoley: spec.typicalFoley,
        warnings,
        keyframes: shot.cameraKeyframes,
      });
    },
  );

  server.tool(
    'studio_set_camera_keyframe',
    'Insert or update a custom manual camera keyframe inside a shot.',
    {
      shotId: z.string().min(1),
      frame: z.number().int().min(0),
      pos: Vec3Schema,
      lookAt: Vec3Schema,
      fov: z.number().min(20).max(85).default(42),
      roll: z.number().optional(),
      pace: z.enum(['action', 'story', 'calm']).default('story'),
      cut: z.boolean().optional(),
    },
    async ({ shotId, frame, pos, lookAt, fov, roll, pace, cut }) => {
      const shot = studioStore.get().shots.find((s) => s.id === shotId);
      if (!shot) return jsonText({ ok: false, error: `Shot not found: ${shotId}` });
      studioStore.pushSnapshot();
      const kf = { frame, pos, lookAt, fov, roll, pace, cut };
      const idx = shot.cameraKeyframes.findIndex((k) => k.frame === frame);
      if (idx >= 0) shot.cameraKeyframes[idx] = kf;
      else shot.cameraKeyframes.push(kf);
      shot.cameraKeyframes.sort((a, b) => a.frame - b.frame);
      studioStore.touch();
      return jsonText({ ok: true, shotId, keyframe: kf });
    },
  );
}
