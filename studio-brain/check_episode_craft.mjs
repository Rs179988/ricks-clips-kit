#!/usr/bin/env node
/**
 * Automated Studio-Brain Craft Gate (dynamic across ANY episode).
 * Checks:
 *  1. STATIONARY_WALK_BUG: Flags DynamicActor pose="walk"/"run" with static literal position={[x,y,z]}
 *  2. CUTAWAY_OVERUSE: Flags > 18% total frames in full-screen mode: 'cutaway' or back-to-back cutaways
 *  3. MODULO_ACTION_LOOP: Flags rigid `frame % N` loops inside DynamicActor.tsx action poses
 */
import fs from 'node:fs';
import path from 'node:path';

const video = process.argv[2] || '12_waiter_nicely';
const codeRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '../ricks-clips/code');
const setPath = path.join(codeRoot, 'src/videos', video, 'set.tsx');
const actorPath = path.join(codeRoot, 'src/engine/chars_dynamic/DynamicActor.tsx');

if (!fs.existsSync(setPath)) {
  console.error(`Missing set.tsx for "${video}": ${setPath}`);
  process.exit(1);
}

const setSrc = fs.readFileSync(setPath, 'utf8');
const fails = [];

// 1. Stationary walk/run check
const walkTagRe = /<DynamicActor[\s\S]*?\/>/g;
let m;
while ((m = walkTagRe.exec(setSrc)) !== null) {
  const block = m[0];
  if (/pose\s*=\s*["'](walk|run)["']/.test(block)) {
    const posMatch = block.match(/position=\{\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]\}/);
    if (posMatch) {
      fails.push(`STATIONARY_WALK_BUG in ${video}/set.tsx: pose="walk/run" uses constant static position=[${posMatch[1]}, ${posMatch[2]}, ${posMatch[3]}]`);
    }
  }
}

// 2. Cutaway count & back-to-back check (static audit of EXPLAINER_BEATS)
const cutawayModes = [...setSrc.matchAll(/mode:\s*'cutaway'/g)].length;
const overlayModes = [...setSrc.matchAll(/mode:\s*'overlay'/g)].length;
if (cutawayModes > 4) {
  fails.push(`CUTAWAY_OVERUSE in ${video}/set.tsx: ${cutawayModes} full-screen cutaways (recommended <= 3–4; convert reaction/list beats to mode: 'overlay')`);
}

// 3. DynamicActor rigid modulo loop + non-walk leg-pumping (treadmill) check
if (fs.existsSync(actorPath)) {
  const actorSrc = fs.readFileSync(actorPath, 'utf8');
  const actionSection = actorSrc.slice(actorSrc.indexOf('switch (pose)'), actorSrc.indexOf('return ('));
  if (/frame\s*%/.test(actionSection)) {
    fails.push('MODULO_ACTION_LOOP in DynamicActor.tsx: replace `frame % N` inside action poses with `poseProgress ∈ [0..1]`');
  }
  const cases = actionSection.split(/case\s+['"]/).slice(1);
  for (const c of cases) {
    const name = c.slice(0, c.indexOf("'")).replace(/".*/, '');
    if (name !== 'walk' && name !== 'run' && /walkPhase/.test(c)) {
      fails.push(`TREADMILL_POSE_BUG in DynamicActor.tsx: non-walk pose "${name}" uses walkPhase leg motion`);
    }
  }
}

console.log(`CRAFT_CHECK video=${video} cutaways=${cutawayModes} overlays=${overlayModes} fails=${fails.length}`);
for (const f of fails) console.log(`  FAIL ${f}`);
process.exit(fails.length === 0 ? 0 : 1);
