import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { studioStore } from '../store/studioState.js';
import type { AssetRecord, SfxCue } from '../types.js';

function jsonText(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerAssetTools(server: McpServer): void {
  server.tool(
    'studio_register_asset',
    'Register a CC0/open-source asset (3D model, texture, HDRI, SVG icon, Lottie, SFX, or world template) in the centralized library.',
    {
      id: z.string().min(1),
      category: z.enum(['3d_model', 'texture', 'hdri', 'icon_svg', 'lottie', 'sfx', 'world_template']),
      name: z.string().min(1),
      pathOrUrl: z.string().min(1),
      license: z.enum(['CC0', 'MIT', 'Apache-2.0', 'Custom']).default('CC0'),
      tags: z.array(z.string()).default([]),
    },
    async (input) => {
      const project = studioStore.get();
      studioStore.pushSnapshot();
      const record: AssetRecord = input;
      const idx = project.assets.findIndex((a) => a.id === record.id);
      if (idx >= 0) project.assets[idx] = record;
      else project.assets.push(record);
      studioStore.touch();
      return jsonText({ ok: true, asset: record });
    },
  );

  server.tool(
    'studio_search_assets',
    'Search the centralized studio asset library by category or keyword tag.',
    {
      category: z.enum(['3d_model', 'texture', 'hdri', 'icon_svg', 'lottie', 'sfx', 'world_template']).optional(),
      query: z.string().optional(),
    },
    async ({ category, query }) => {
      const q = (query ?? '').toLowerCase().trim();
      const matches = studioStore.get().assets.filter((a) => {
        if (category && a.category !== category) return false;
        if (!q) return true;
        return (
          a.name.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
        );
      });
      return jsonText({ count: matches.length, assets: matches });
    },
  );

  server.tool(
    'studio_add_sfx_cue',
    'Place a grounded diegetic SFX cue (volume 0.15-0.85) on the studio timeline.',
    {
      id: z.string().min(1),
      timeSec: z.number().min(0),
      sound: z.string().min(1),
      volume: z.number().min(0.05).max(1.0).default(0.45),
      reason: z.string().min(1),
    },
    async (input) => {
      const project = studioStore.get();
      studioStore.pushSnapshot();
      const cue: SfxCue = input;
      const idx = project.sfxCues.findIndex((c) => c.id === cue.id);
      if (idx >= 0) project.sfxCues[idx] = cue;
      else project.sfxCues.push(cue);
      project.sfxCues.sort((a, b) => a.timeSec - b.timeSec);
      studioStore.touch();
      return jsonText({ ok: true, cue });
    },
  );

  server.tool(
    'studio_scan_local_assets',
    'Scan a local public/assets folder (e.g., ricks-clips/code/public/assets) and list available icons, PBR textures, and SFX.',
    {
      baseDir: z.string().min(1),
    },
    async ({ baseDir }) => {
      const abs = path.resolve(baseDir);
      if (!fs.existsSync(abs)) {
        return jsonText({ ok: false, error: `Directory not found: ${abs}` });
      }
      const files: string[] = [];
      const walk = (dir: string, depth: number) => {
        if (depth > 3 || files.length > 200) return;
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) walk(full, depth + 1);
          else files.push(path.relative(abs, full));
        }
      };
      walk(abs, 0);
      return jsonText({ ok: true, baseDir: abs, count: files.length, files });
    },
  );
}
