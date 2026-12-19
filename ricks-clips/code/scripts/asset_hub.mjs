#!/usr/bin/env node
/**
 * Free CC0 / Open-Source Asset Hub CLI for ricks-clips-kit (Node >= 20).
 * Zero API keys required for Iconify SVGs, Poly Haven CC0 search, and Lots of Sounds CC0 samples.
 * Optional LOS_API_KEY env var unlocks full Lots of Sounds catalog search/download (never hardcoded).
 */
import fs from 'node:fs';
import path from 'node:path';

const UA = 'ricks-clips-studio/1.0 (https://github.com/Rs179988/ricks-clips-kit)';
const args = process.argv.slice(2);
const cmd = args[0];

const flag = (name, def = null) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const USAGE = `Usage:
  node scripts/asset_hub.mjs icon-search <query> [--prefix lucide|mdi|tabler] [--limit 10]
  node scripts/asset_hub.mjs icon-get <prefix:name> [--out public/assets/icons/<name>.svg]
  node scripts/asset_hub.mjs poly-search <query> [--type models|textures|hdris] [--limit 10]
  node scripts/asset_hub.mjs poly-get-texture <slug> [--res 1k|2k] [--out public/assets/textures/<slug>]
  node scripts/asset_hub.mjs sfx-sample
  node scripts/asset_hub.mjs sfx-get-sample <id> [--out public/sfx/<name>.mp3]
  node scripts/asset_hub.mjs sfx-search <query> [--max-duration 4]   (uses LOS_API_KEY env var if set)`;

if (!cmd || cmd === '--help' || cmd === '-h') {
  console.log(USAGE);
  process.exit(0);
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, ...headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res.json();
}

async function main() {
  if (cmd === 'icon-search') {
    const q = args[1];
    if (!q) throw new Error('Missing <query>. ' + USAGE);
    const limit = flag('--limit', '10');
    const prefix = flag('--prefix');
    const url = new URL('https://api.iconify.design/search');
    url.searchParams.set('query', q);
    url.searchParams.set('limit', limit);
    if (prefix) url.searchParams.set('prefix', prefix);
    const data = await fetchJson(url.toString());
    const icons = data.icons || [];
    console.log(`ICONIFY_RESULTS query="${q}" total=${data.total ?? icons.length}`);
    for (const ic of icons.slice(0, Number(limit))) console.log(`  - ${ic}`);
    return;
  }

  if (cmd === 'icon-get') {
    const id = args[1];
    if (!id || !id.includes(':')) throw new Error('Expected <prefix:name>, e.g. lucide:gavel');
    const [prefix, name] = id.split(':');
    const out = flag('--out', path.join('public/assets/icons', `${name}.svg`));
    const url = `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(name)}.svg`;
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
    const svg = await res.text();
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, svg, 'utf8');
    console.log(`SAVED_SVG ${id} -> ${out} (${svg.length} bytes)`);
    return;
  }

  if (cmd === 'poly-search') {
    const q = args[1];
    if (!q) throw new Error('Missing <query>. ' + USAGE);
    const type = flag('--type', 'models');
    const limit = Number(flag('--limit', '10'));
    const data = await fetchJson(`https://api.polyhaven.com/assets?t=${encodeURIComponent(type)}`);
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = Object.entries(data).filter(([slug, meta]) => {
      const hay = `${slug} ${(meta.name || '')} ${(meta.categories || []).join(' ')} ${(meta.tags || []).join(' ')}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    console.log(`POLYHAVEN_RESULTS type=${type} query="${q}" total=${hits.length}`);
    for (const [slug, meta] of hits.slice(0, limit)) {
      console.log(`  - ${slug} (${meta.name || slug}) [${(meta.categories || []).slice(0, 3).join(', ')}]`);
    }
    return;
  }

  if (cmd === 'poly-get-texture') {
    const slug = args[1];
    if (!slug) throw new Error('Missing <slug>, e.g. oak_wood_planks');
    const res = flag('--res', '1k');
    const outDir = flag('--out', path.join('public/assets/textures', slug));
    const files = await fetchJson(`https://api.polyhaven.com/files/${encodeURIComponent(slug)}`);
    fs.mkdirSync(outDir, { recursive: true });
    const want = [
      ['Diffuse', 'diffuse'],
      ['Rough', 'rough'],
      ['nor_gl', 'normal'],
    ];
    for (const [key, local] of want) {
      const entry = files?.[key]?.[res]?.jpg || files?.[key]?.[res]?.png;
      if (!entry?.url) continue;
      const r = await fetch(entry.url, { headers: { 'User-Agent': UA } });
      if (!r.ok) continue;
      const ext = entry.url.endsWith('.png') ? 'png' : 'jpg';
      const buf = Buffer.from(await r.arrayBuffer());
      const fp = path.join(outDir, `${local}.${ext}`);
      fs.writeFileSync(fp, buf);
      console.log(`SAVED_TEX ${slug}/${key} -> ${fp} (${Math.round(buf.length / 1024)} KB)`);
    }
    return;
  }

  if (cmd === 'sfx-get-sample') {
    const id = args[1];
    if (!id) throw new Error('Missing <id>, e.g. fs-104183');
    const out = flag('--out', path.join('public/sfx', `los_${id}.mp3`));
    const meta = await fetchJson(`https://api.lotsofsounds.com/api/v1/sounds/sample/${encodeURIComponent(id)}/stream`);
    const audioUrl = meta?.data?.stream_url || meta?.stream_url;
    if (!audioUrl) throw new Error(`No stream_url returned for ${id}`);
    const r = await fetch(audioUrl, { headers: { 'User-Agent': UA } });
    if (!r.ok) throw new Error(`HTTP ${r.status} downloading audio for ${id}`);
    const buf = Buffer.from(await r.arrayBuffer());
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, buf);
    console.log(`SAVED_SFX ${id} (${meta?.data?.name || id}) -> ${out} (${Math.round(buf.length / 1024)} KB)`);
    return;
  }

  if (cmd === 'sfx-sample') {
    const data = await fetchJson('https://api.lotsofsounds.com/api/v1/sounds/sample');
    const items = Array.isArray(data) ? data : data.sounds || data.data || data.results || [];
    console.log(`LOTSOFSOUNDS_SAMPLE count=${items.length}`);
    for (const s of items.slice(0, 12)) {
      console.log(`  - ${s.id || s.slug || '?'} | ${s.title || s.name || '?'} | ${s.duration ?? '?'}s`);
    }
    return;
  }

  if (cmd === 'sfx-search') {
    const q = args[1];
    if (!q) throw new Error('Missing <query>. ' + USAGE);
    const key = process.env.LOS_API_KEY;
    if (!key) {
      console.log('Note: LOS_API_KEY not set. Use `sfx-sample` for keyless CC0 testing, or configure https://api.lotsofsounds.com/mcp.');
      process.exit(2);
    }
    const maxDur = flag('--max-duration');
    const url = new URL('https://api.lotsofsounds.com/api/v1/sounds');
    url.searchParams.set('q', q);
    if (maxDur) url.searchParams.set('max_duration', maxDur);
    const data = await fetchJson(url.toString(), { 'x-api-key': key });
    const items = Array.isArray(data) ? data : data.sounds || data.data || data.results || [];
    console.log(`LOTSOFSOUNDS_SEARCH query="${q}" count=${items.length}`);
    for (const s of items.slice(0, 12)) {
      console.log(`  - ${s.id || s.slug || '?'} | ${s.title || s.name || '?'} | ${s.duration ?? '?'}s`);
    }
    return;
  }

  throw new Error(`Unknown command "${cmd}".\n` + USAGE);
}

main().catch((err) => {
  console.error('ASSET_HUB_ERROR:', err.message);
  process.exit(1);
});
