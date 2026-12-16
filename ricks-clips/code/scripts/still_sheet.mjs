#!/usr/bin/env node
/**
 * Pre-Render Visual Contact Sheet Generator (v3.2 — Option A Pillar 1).
 * Renders 1 keyframe still PNG per shot in ~15s on local RTX and stitches a 4-column
 * labeled contact_sheet.png via ffmpeg so framing, occlusion, and collisions are visually
 * verified BEFORE running a full render_rtx.mjs video render.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(
    'Usage: node scripts/still_sheet.mjs --video <story_id> [--look lite|full] [--frames 0,150,300] [--scale 0.5]'
  );
  process.exit(0);
}

const flag = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const video = flag('--video', process.env.VIDEO || '08_bank_foreclosure');
const look = flag('--look', process.env.REMOTION_LOOK || 'lite');
const scale = flag('--scale', '0.5');
const customFrames = flag('--frames', '');

const storyDir = path.join('src', 'videos', video);
const timelinePath = path.join(storyDir, 'timeline.ts');
if (!fs.existsSync(timelinePath)) {
  console.error(`Missing timeline.ts: ${timelinePath}`);
  process.exit(1);
}

let samples = [];
if (customFrames) {
  samples = customFrames
    .split(',')
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => Number.isFinite(n) && n >= 0)
    .map((f) => ({ label: `f${f}`, frame: f }));
} else {
  const txt = fs.readFileSync(timelinePath, 'utf8');
  const mStart = txt.match(/SHOT_START[^=]*=\s*(\{[^}]+\})/);
  const mTotal = txt.match(/OLD_TOTAL\s*=\s*(\d+)/);
  const total = mTotal ? parseInt(mTotal[1], 10) : 1800;
  if (mStart) {
    const obj = JSON.parse(mStart[1].replace(/(\w+)\s*:/g, '"$1":'));
    const entries = Object.entries(obj).sort((a, b) => a[1] - b[1]);
    for (let i = 0; i < entries.length; i++) {
      const [name, start] = entries[i];
      const next = i + 1 < entries.length ? entries[i + 1][1] : total;
      const mid = Math.min(total - 1, Math.round(start + (next - start) * 0.45));
      samples.push({ label: `${name}_f${mid}`, frame: mid });
      // For long shots (> 8s / 240f), also sample a second beat at 80% so sub-beats are caught!
      if (next - start >= 240) {
        const late = Math.min(total - 1, Math.round(start + (next - start) * 0.8));
        samples.push({ label: `${name}_b_f${late}`, frame: late });
      }
    }
  } else {
    for (let f = 30; f < total; f += Math.max(150, Math.floor(total / 12))) {
      samples.push({ label: `f${f}`, frame: f });
    }
  }
}

const outDir = path.join('out', 'stills', video);
fs.mkdirSync(outDir, { recursive: true });
for (const old of fs.readdirSync(outDir)) {
  if (old.endsWith('.png')) fs.unlinkSync(path.join(outDir, old));
}

const env = { ...process.env, VIDEO: video, REMOTION_LOOK: look };
const winChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const chromeFlags =
  process.platform === 'win32' && fs.existsSync(winChrome)
    ? ['--chrome-mode=chrome-for-testing', `--browser-executable=${winChrome}`]
    : process.platform === 'win32'
    ? ['--chrome-mode=chrome-for-testing']
    : [];

console.log(`STILL_SHEET: rendering ${samples.length} keyframes for ${video} (scale=${scale})...`);
const renderedFiles = [];
for (let i = 0; i < samples.length; i++) {
  const s = samples[i];
  const idxStr = String(i + 1).padStart(2, '0');
  const outPng = path.join(outDir, `${idxStr}_${s.label}.png`);
  const remotionArgs = [
    path.resolve('node_modules/@remotion/cli/remotion-cli.js'),
    'still',
    'src/index.ts',
    'Video',
    outPng,
    `--frame=${s.frame}`,
    `--scale=${scale}`,
    '--gl=angle',
    '--timeout=120000',
    ...chromeFlags,
  ];
  const res = spawnSync(process.execPath, remotionArgs, { stdio: 'inherit', env });
  if ((res.status ?? 1) !== 0) {
    console.error(`Failed rendering still ${s.label} (frame ${s.frame})`);
    process.exit(res.status ?? 1);
  }
  renderedFiles.push(outPng);
}

// Stitch into a 4-column contact sheet via ffmpeg if available
const cols = 4;
const rows = Math.ceil(renderedFiles.length / cols);
const sheetOut = path.join(outDir, 'contact_sheet.png');
const ffInputs = [];
for (const f of renderedFiles) {
  ffInputs.push('-i', f);
}
const ffRes = spawnSync(
  'ffmpeg',
  [
    '-y',
    ...ffInputs,
    '-filter_complex',
    `concat=n=${renderedFiles.length}:v=1:a=0,tile=${cols}x${rows}:padding=8:margin=8:color=0x111827`,
    sheetOut,
  ],
  { stdio: 'pipe' }
);

if (ffRes.status === 0 && fs.existsSync(sheetOut)) {
  console.log(`CONTACT_SHEET_READY: ${sheetOut} (${renderedFiles.length} stills, ${cols}x${rows} grid)`);
} else {
  console.log(`STILLS_READY: ${outDir} (${renderedFiles.length} individual PNGs; install ffmpeg for stitched contact_sheet.png)`);
}

// Clean Remotion temp folders
try {
  const tmpDir = os.tmpdir();
  for (const entry of fs.readdirSync(tmpDir)) {
    if (entry.startsWith('remotion-') || entry.startsWith('puppeteer_dev_chrome_profile-')) {
      fs.rmSync(path.join(tmpDir, entry), { recursive: true, force: true });
    }
  }
} catch {
  // ignore
}
