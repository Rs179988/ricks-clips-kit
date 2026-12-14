#!/usr/bin/env node
/**
 * Stage 5 Local RTX GPU Renderer (1080x1920 @ 30fps).
 * Runs exclusively on the local machine with hardware WebGL (--gl=angle).
 */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: node scripts/render_rtx.mjs [--video 01_example] [--comp Video] [--out out/<video>.mp4] [--crf 17] [--concurrency 1] [--look lite|full]`);
  process.exit(0);
}

const flag = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};

const video = flag('--video', process.env.VIDEO || '01_example');
const comp = flag('--comp', 'Video');
const crf = flag('--crf', '17');
const concurrency = flag('--concurrency', '1');
const look = flag('--look', process.env.REMOTION_LOOK || 'lite');
const out = flag('--out', `out/${video}_${look}.mp4`);
const skipGates = args.includes('--skip-gates');

const tsconfig = path.join('src', 'videos', video, 'tsconfig.json');
if (!fs.existsSync(tsconfig)) {
  console.error(`Missing story tsconfig: ${tsconfig}`);
  process.exit(1);
}

const env = {...process.env, VIDEO: video, REMOTION_LOOK: look};
const runNodeCli = (cliPath, cliArgs) =>
  spawnSync(process.execPath, [path.resolve(cliPath), ...cliArgs], {stdio: 'inherit', env});

if (!skipGates) {
  const gateRes = runNodeCli('node_modules/tsx/dist/cli.mjs', ['--tsconfig', tsconfig, 'src/engine/check/gates.ts']);
  if ((gateRes.status ?? 1) !== 0) process.exit(gateRes.status ?? 1);
}

fs.mkdirSync(path.dirname(out), {recursive: true});

const remotionArgs = [
  'render', 'src/index.ts', comp, out,
  '--codec=h264',
  `--crf=${crf}`,
  '--pixel-format=yuv420p',
  '--gl=angle',
  `--concurrency=${concurrency}`,
  '--timeout=120000',
];

const winChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (process.platform === 'win32' && fs.existsSync(winChrome)) {
  remotionArgs.push('--chrome-mode=chrome-for-testing', `--browser-executable=${winChrome}`);
} else if (process.platform === 'win32') {
  remotionArgs.push('--chrome-mode=chrome-for-testing');
}

const res = runNodeCli('node_modules/@remotion/cli/remotion-cli.js', remotionArgs);

// Clean stale Remotion/Puppeteer temp folders after render completes.
try {
  const tmpDir = os.tmpdir();
  for (const entry of fs.readdirSync(tmpDir)) {
    if (entry.startsWith('remotion-') || entry.startsWith('puppeteer_dev_chrome_profile-')) {
      fs.rmSync(path.join(tmpDir, entry), {recursive: true, force: true});
    }
  }
} catch {
  // Ignore temp cleanup errors for locked external processes.
}

process.exit(res.status ?? 1);
