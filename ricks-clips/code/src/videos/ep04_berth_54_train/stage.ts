// v4.0 Stage for ep04_berth_54_train — 1:1 Synced to timeline.ts & 9-Shot Indian Railways Storyboard
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK = S.hook;
export const F_PLATFORM = S.platform;
export const F_COUNTING = S.counting;
export const F_TICKET_CHECK = S.ticket_check;
export const F_GLITCH = S.glitch;
export const F_VIRAL_X = S.viral_x;
export const F_APOLOGY = S.apology;
export const F_TTE_FIX = S.tte_fix;
export const F_ENDING = S.ending;

export const ISHAN_BEATS: RiggedBeat[] = [
  { startFrame: F_HOOK, action: 'react_shock', emotion: 'shocked', pos: [-0.45, 0, 0.45], facingY: 0.12 },
  { startFrame: F_PLATFORM, action: 'walk_normal', emotion: 'happy', pos: [-1.45, 0, 1.15], toPos: [-0.25, 0, 0.55], autoFaceMove: true },
  { startFrame: F_COUNTING, action: 'walk_normal', emotion: 'confused', pos: [-0.15, 0, 1.55], toPos: [-0.15, 0, 0.15], autoFaceMove: false },
  { startFrame: F_VIRAL_X, action: 'talk_argue', emotion: 'angry', pos: [-0.45, 0, 0.65], facingY: 0.18 },
  { startFrame: F_TTE_FIX, action: 'idle_confident', emotion: 'happy', pos: [-0.62, 0, 0.55], facingY: 0.32 },
  { startFrame: F_ENDING, action: 'idle_confident', emotion: 'smug', pos: [-0.28, 0, 0.75], facingY: 0.12 },
];

export const TTE_BEATS: RiggedBeat[] = [
  { startFrame: F_APOLOGY, action: 'react_shock', emotion: 'shocked', pos: [-0.55, 0, 0.35], facingY: 0.16 },
  { startFrame: F_TTE_FIX, action: 'idle_confident', emotion: 'happy', pos: [0.58, 0, 0.45], facingY: -0.32 },
];

export const RIGGED_MANIFEST: RiggedManifest = {
  actors: {
    ishan: ISHAN_BEATS,
    tte: TTE_BEATS,
  },
  obstacles: [],
  cameraFocus: [
    { startFrame: F_HOOK, endFrame: F_APOLOGY - 1, focusActor: 'ishan' },
    { startFrame: F_APOLOGY, endFrame: F_TTE_FIX - 1, focusActor: 'tte' },
    { startFrame: F_TTE_FIX, endFrame: TOTAL, focusActor: 'ishan' },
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
    clock: 22.75 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    shotLf: s.lf,
  };
}
