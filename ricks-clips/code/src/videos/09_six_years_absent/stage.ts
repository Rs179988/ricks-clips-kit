// v4.0 Stage for 09_six_years_absent — 1:1 Synced to timeline.ts & VO-to-Screen Matrix
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK = S.hook;
export const F_SETUP = S.setup;
export const F_PLANT = S.plant;
export const F_CRACK = S.crack;
export const F_HOME = S.home;
export const F_JOAQUIN_SPEAK = 1424;
export const F_STAGE = S.stage;
export const F_MAYOR_SPEAK = 1769;
export const F_REVEAL = S.reveal;
export const F_ENDING = S.ending;

export const JOAQUIN_BEATS: RiggedBeat[] = [
  { startFrame: F_HOOK, action: 'idle_confident', emotion: 'smug', pos: [-0.58, 0, 0.45], facingY: 0.18 },
  { startFrame: F_PLANT, action: 'walk_normal', emotion: 'confused', pos: [-1.25, 0, 1.35], toPos: [-0.35, 0, 0.35], autoFaceMove: true },
  { startFrame: F_CRACK, action: 'idle_confident', emotion: 'thinking', pos: [0, 0, 0.45], facingY: 0 },
  { startFrame: F_HOME, action: 'idle_confident', emotion: 'happy', pos: [-0.55, 0, 0.65], facingY: 0.15 },
  { startFrame: F_JOAQUIN_SPEAK, action: 'talk_argue', emotion: 'smug', pos: [-0.55, 0, 0.65], facingY: 0.15 },
  { startFrame: F_ENDING, action: 'idle_confident', emotion: 'smug', pos: [-0.35, 0, 0.85], facingY: 0.15 },
];

export const MAYOR_BEATS: RiggedBeat[] = [
  { startFrame: F_HOOK, action: 'idle_confident', emotion: 'happy', pos: [0.58, 0, 0.25], facingY: -0.22 },
  { startFrame: F_STAGE, action: 'idle_confident', emotion: 'happy', pos: [0.0, 0, -0.45], facingY: 0.05 },
  { startFrame: F_MAYOR_SPEAK, action: 'talk_argue', emotion: 'happy', pos: [0.0, 0, -0.45], facingY: 0.05 },
  { startFrame: F_REVEAL, action: 'react_shock', emotion: 'shocked', pos: [0.0, 0, -0.45], facingY: 0.05 },
];

export const RIGGED_MANIFEST: RiggedManifest = {
  actors: {
    joaquin: JOAQUIN_BEATS,
    mayor: MAYOR_BEATS,
  },
  obstacles: [],
  cameraFocus: [
    { startFrame: F_HOOK, endFrame: F_PLANT - 1, focusActor: 'joaquin' },
    { startFrame: F_PLANT, endFrame: F_STAGE - 1, focusActor: 'joaquin' },
    { startFrame: F_STAGE, endFrame: F_ENDING - 1, focusActor: 'mayor', isOts: true, lateralOffset: 0.50 },
    { startFrame: F_ENDING, endFrame: TOTAL, focusActor: 'joaquin' },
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
