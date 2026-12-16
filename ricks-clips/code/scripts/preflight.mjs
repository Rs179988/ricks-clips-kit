#!/usr/bin/env node
/**
 * Fast-Start Environment Preflight (v3.0 — ~0.2s).
 * Usage:
 *   node scripts/preflight.mjs            # Stage 4/5 check (node_modules lockfile + Node >= 20)
 *   node scripts/preflight.mjs --stage3   # Stage 3 check (+ GEMINI_API_KEY, ffmpeg, ffprobe, python3)
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const checkStage3 = args.includes('--stage3');
const strictNode = args.includes('--strict-node');
const codeDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

const nodeMajor = Number(process.versions.node.split('.')[0]);
const issues = [];
const warnings = [];

if (nodeMajor < 20) {
  const msg = `Node ${process.versions.node} detected (< 20). Local gates/tsx need Node 20+; in Cloud Node 18 use tsc --noEmit and run gates on local RTX.`;
  if (strictNode) issues.push(msg);
  else warnings.push(msg);
}

// Deterministic node_modules check via lockfile comparison
const rootLock = path.join(codeDir, 'package-lock.json');
const installedLock = path.join(codeDir, 'node_modules', '.package-lock.json');
let installNeeded = false;

if (!fs.existsSync(path.join(codeDir, 'node_modules')) || !fs.existsSync(installedLock)) {
  installNeeded = true;
} else if (fs.existsSync(rootLock)) {
  // Compare top-level lockfile packages keys/versions quickly via package.json mtime vs installedLock
  const pkgJson = JSON.parse(fs.readFileSync(path.join(codeDir, 'package.json'), 'utf8'));
  const instJson = JSON.parse(fs.readFileSync(installedLock, 'utf8'));
  const allDeps = { ...(pkgJson.dependencies || {}), ...(pkgJson.devDependencies || {}) };
  for (const [dep, ver] of Object.entries(allDeps)) {
    const entry = instJson.packages?.[`node_modules/${dep}`];
    if (!entry) {
      installNeeded = true;
      break;
    }
    const cleanVer = String(ver).replace(/^[^0-9]*/, '');
    if (cleanVer && entry.version && entry.version !== cleanVer) {
      installNeeded = true;
      break;
    }
  }
}

const hasBin = (bin) => (spawnSync(bin, ['--version'], { stdio: 'ignore' }).status ?? 1) === 0
  || (spawnSync(bin, ['-version'], { stdio: 'ignore' }).status ?? 1) === 0;

if (checkStage3) {
  if (!(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY)) {
    issues.push('GEMINI_API_KEY (or GOOGLE_API_KEY) is not set in environment.');
  }
  for (const bin of ['ffmpeg', 'ffprobe', 'python3']) {
    if (!hasBin(bin)) issues.push(`Missing required Stage 3 binary: ${bin}`);
  }
}

console.log(`PREFLIGHT: node=${process.versions.node} install=${installNeeded ? 'INSTALL_NEEDED' : 'SKIP_OK'}${checkStage3 ? ' stage3=checked' : ''}`);
for (const w of warnings) console.log(`  WARN: ${w}`);
for (const e of issues) console.error(`  FAIL: ${e}`);

if (issues.length > 0) process.exit(1);
process.exit(0);
