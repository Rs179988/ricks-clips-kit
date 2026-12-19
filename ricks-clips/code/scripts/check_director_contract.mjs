#!/usr/bin/env node
/**
 * v6.0 Hard Anti-Cheat Director Contract Gate (`check_director_contract.mjs`)
 * Usage: node scripts/check_director_contract.mjs --video <story_id>
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const args = process.argv.slice(2);
const vidIdx = args.indexOf('--video');
const storyId = vidIdx >= 0 ? args[vidIdx + 1] : args[0];
if (!storyId) {
  console.error('Usage: node scripts/check_director_contract.mjs --video <story_id>');
  process.exit(2);
}

const storyDir = path.resolve(process.cwd(), 'src', 'videos', storyId);
if (!fs.existsSync(storyDir)) {
  console.error(`ERROR: Episode folder not found: ${storyDir}`);
  process.exit(2);
}

const failures = [];
const warnings = [];

const sbPath = path.join(storyDir, 'STORYBOARD.md');
if (!fs.existsSync(sbPath)) {
  failures.push(`STORYBOARD_MISSING: src/videos/${storyId}/STORYBOARD.md does not exist.`);
} else {
  const sb = fs.readFileSync(sbPath, 'utf8');
  if (!/STATUS:\s*APPROVED/i.test(sb)) failures.push('STORYBOARD_UNAPPROVED: STORYBOARD.md missing "STATUS: APPROVED".');
  if (!/REJECT/i.test(sb)) failures.push('REJECTION_LOOP_MISSING: STORYBOARD.md has no Pass-1 REJECT -> Pass-2 critique log.');
}

const assetReqPath = path.join(storyDir, 'ASSET_REQUEST.md');
if (fs.existsSync(assetReqPath)) {
  const ar = fs.readFileSync(assetReqPath, 'utf8');
  const unchecked = (ar.match(/^\s*-\s*\[\s\]\s+/gm) || []).length;
  if (unchecked > 0) failures.push(`ASSET_REQUEST_UNRESOLVED: ASSET_REQUEST.md has ${unchecked} unchecked [ ] asset(s).`);
} else {
  warnings.push('ASSET_REQUEST.md not found (recommended for every v6.0 episode).');
}

const stagePath = path.join(storyDir, 'stage.ts');
if (!fs.existsSync(stagePath)) {
  failures.push('STAGE_MISSING: stage.ts not found.');
} else {
  const stageSrc = fs.readFileSync(stagePath, 'utf8');
  const intentCalls = (stageSrc.match(/buildCameraIntent\s*\(/g) || []).length;
  if (intentCalls < 3) {
    failures.push(`CAMERA_LIBRARY_UNUSED: stage.ts only calls buildCameraIntent() ${intentCalls} time(s) (minimum 3 required).`);
  }
  const kfRegex = /\{\s*frame:\s*([^,]+),\s*pos:\s*\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\][^}]*fov:\s*([\d.]+)([^}]*)\}/g;
  const kfs = [];
  let m;
  while ((m = kfRegex.exec(stageSrc)) !== null) {
    const rawFrame = Number(m[1].trim());
    kfs.push({
      frame: Number.isFinite(rawFrame) ? rawFrame : null,
      pos: [Number(m[2]), Number(m[3]), Number(m[4])],
      fov: Number(m[5]),
      cut: /cut:\s*true/.test(m[6]),
    });
  }
  for (let i = 1; i < kfs.length; i++) {
    const a = kfs[i - 1], b = kfs[i];
    if (b.cut || a.frame === null || b.frame === null) continue;
    const span = b.frame - a.frame;
    const dist = Math.hypot(b.pos[0] - a.pos[0], b.pos[1] - a.pos[1], b.pos[2] - a.pos[2]);
    const dfov = Math.abs(b.fov - a.fov);
    if (span > 255 && dist < 0.65 && dfov < 4) {
      failures.push(`FROZEN_ANGLE_LOCK: Camera stays static for ${(span / 30).toFixed(1)}s (f${a.frame}->f${b.frame}, move=${dist.toFixed(2)}m, dfov=${dfov}deg).`);
    }
  }
}

console.log(`\n=== DIRECTOR CONTRACT GATE (${storyId}) ===`);
for (const w of warnings) console.log(`  WARN: ${w}`);
for (const f of failures) console.log(`  FAIL: ${f}`);
console.log(`RESULT: ${failures.length === 0 ? 'PASS' : 'FAIL'} (hard=${failures.length}, warnings=${warnings.length})\n`);
process.exit(failures.length === 0 ? 0 : 1);
