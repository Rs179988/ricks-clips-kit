// v4.0 Stage for 10_lottery_math — 1:1 Synced to 15-Shot Storyboard & timeline.ts
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK = S.hook;
export const F_LEGAL_HOOK = S.legal_hook;
export const F_SETUP = S.setup;
export const F_BROCHURE = S.brochure;
export const F_RULES = S.rules;
export const F_MATH = S.math;
export const F_LOOPHOLE = S.loophole;
export const F_WIN1 = S.win1;
export const F_WIN2 = S.win2;
export const F_QUOTE = S.quote;
export const F_GRIND = S.grind;
export const F_BIGWIN = S.bigwin;
export const F_AUDIT = S.audit;
export const F_VERDICT = S.verdict;
export const F_ENDING = S.ending;

export const JERRY_BEATS: RiggedBeat[] = [
  { startFrame: F_HOOK, action: 'idle_confident', emotion: 'happy', pos: [0, 0, 0.25], facingY: 0 },
  { startFrame: F_SETUP, action: 'idle_confident', emotion: 'happy', pos: [-0.45, 0, 0.55], facingY: 0.2 },
  { startFrame: F_MATH, action: 'idle_confident', emotion: 'thinking', pos: [-0.65, 0, 0.45], facingY: 0.3 },
  { startFrame: F_QUOTE, action: 'talk_argue', emotion: 'smug', pos: [0, 0, 0.35], facingY: 0.05 },
  { startFrame: F_ENDING, action: 'idle_confident', emotion: 'smug', pos: [0.35, 0, 0.45], facingY: -0.1 },
];

export const INVESTIGATOR_BEATS: RiggedBeat[] = [
  { startFrame: F_LEGAL_HOOK, action: 'idle_confident', emotion: 'serious', pos: [-0.48, 0, 0.35], facingY: 0.2 },
  { startFrame: F_AUDIT, action: 'idle_confident', emotion: 'angry', pos: [-0.35, 0, -0.35], facingY: 0.1 },
  { startFrame: F_VERDICT, action: 'talk_argue', emotion: 'shocked', pos: [-0.35, 0, -0.25], facingY: 0.1 },
];

export const RIGGED_MANIFEST: RiggedManifest = {
  actors: {
    jerry: JERRY_BEATS,
    investigator: INVESTIGATOR_BEATS,
  },
  obstacles: [],
  cameraFocus: [
    { startFrame: F_HOOK, endFrame: F_AUDIT - 1, focusActor: 'jerry' },
    { startFrame: F_AUDIT, endFrame: F_ENDING - 1, focusActor: 'investigator' },
    { startFrame: F_ENDING, endFrame: TOTAL, focusActor: 'jerry' },
  ],
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  shotName: string;
  shotLf: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  return {
    people: [],
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 11 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    shotLf: s.lf,
  };
}
