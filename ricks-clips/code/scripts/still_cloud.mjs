#!/usr/bin/env node
/**
 * Stage 4 Cloud Neon Still QA: renders a lightweight still frame (default 540x960 --scale 0.5 --gl=swangle).
 * Cloud agents MUST NEVER render final full-res MP4s; only still QA checks run here.
 */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node scripts/still_cloud.mjs [--video 01_example] [--frame 60] [--comp Preview] [--scale 0.5] [--out out/still_qa.png] [--look lite|full]`);
  process.exit(0);
}

const flag = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const video = flag('--video', process.env.VIDEO || '01_example');
const frame = flag('--frame', '60');
const comp = flag('--comp', 'Preview');
const scale = flag('--scale', '0.5');
const look = flag('--look', process.env.REMOTION_LOOK || 'lite');
const out = flag('--out', `out/${video}_still_f${frame}.png`);
const browserExec = flag('--browser-executable', process.env.REMOTION_BROWSER_EXECUTABLE || '');

fs.mkdirSync(path.dirname(out), {recursive: true});

const res = spawnSync(
  process.execPath,
  [
    path.resolve('node_modules/@remotion/cli/remotion-cli.js'),
    'still', 'src/index.ts', comp, out,
    `--frame=${frame}`,
    `--scale=${scale}`,
    '--gl=swangle',
    ...(browserExec ? [`--browser-executable=${browserExec}`] : []),
    '--timeout=120000',
  ],
  {
    stdio: 'inherit',
    env: {...process.env, VIDEO: video, REMOTION_LOOK: look},
  },
);
process.exit(res.status ?? 1);
