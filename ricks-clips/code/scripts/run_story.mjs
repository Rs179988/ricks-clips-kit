#!/usr/bin/env node
/** Cross-platform runner for gates, typecheck, and Full-look previews across any src/videos/<id>. */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const cmd = args[0];
const flagVal = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

if (!cmd || args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node scripts/run_story.mjs <gates|typecheck|still-full|preview-full> [--video 01_example]`);
  process.exit(0);
}

const video = flagVal('--video', process.env.VIDEO || '01_example');
const tsconfig = path.join('src', 'videos', video, 'tsconfig.json');
if (!fs.existsSync(tsconfig)) {
  console.error(`Missing story tsconfig: ${tsconfig}`);
  process.exit(1);
}

const run = (bin, binArgs, extraEnv = {}) => {
  const res = spawnSync(bin, binArgs, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
    env: {...process.env, VIDEO: video, ...extraEnv},
  });
  process.exit(res.status ?? 1);
};

switch (cmd) {
  case 'gates':
    run('npx', ['tsx', '--tsconfig', tsconfig, 'src/engine/check/gates.ts']);
    break;
  case 'typecheck':
    run('npx', ['tsc', '--noEmit', '-p', tsconfig]);
    break;
  case 'still-full': {
    const frame = flagVal('--frame', '60');
    const out = flagVal('--out', `out/${video}_still_full.png`);
    run('npx', ['remotion', 'still', 'src/index.ts', 'Preview', out, `--frame=${frame}`], {REMOTION_LOOK: 'full'});
    break;
  }
  case 'preview-full': {
    const out = flagVal('--out', `out/${video}_preview_full.mp4`);
    run('npx', ['remotion', 'render', 'src/index.ts', 'Preview', out], {REMOTION_LOOK: 'full'});
    break;
  }
  default:
    console.error(`Unknown command: ${cmd}`);
    process.exit(2);
}
