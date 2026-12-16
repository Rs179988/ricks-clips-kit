// v3.0 TEMPLATE stage: Exports RIGGED_MANIFEST for Quality Police gates (TREADMILL_WALK, EMOTION_FLICKER, CAMERA_TARGET_MISS).
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const HERO_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'walk_normal', emotion: 'neutral', pos: [-1.4, 0, 0.8], toPos: [0, 0, 0.8] },
  { startFrame: S.quote ?? 90, action: 'prop_typing', emotion: 'smug', pos: [0, 0, -0.56], facingY: 0 },
  { startFrame: S.ending ?? 180, action: 'action_point', emotion: 'happy', pos: [0, 0, 0.6], facingY: 0 },
];

export const STAFF_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_neutral', emotion: 'suspicious', pos: [1.5, 0, 0.4], facingY: -0.6 },
  { startFrame: S.quote ?? 90, action: 'talk_argue', emotion: 'shocked', pos: [1.5, 0, 0.4], facingY: -0.6 },
  { startFrame: S.ending ?? 180, action: 'react_defeated', emotion: 'deadpan', pos: [1.5, 0, 0.4], facingY: -0.6 },
];

export const RIGGED_MANIFEST: RiggedManifest = {
  actors: { hero: HERO_BEATS, staff: STAFF_BEATS },
  cameraFocus: [
    { startFrame: 0, endFrame: (S.quote ?? 90) - 1, focusActor: 'hero' },
    { startFrame: S.quote ?? 90, endFrame: (S.ending ?? 180) - 1, focusActor: 'staff' },
    { startFrame: S.ending ?? 180, endFrame: TOTAL, focusActor: 'hero' },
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
    clock: 18 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    shotLf: s.lf,
  };
}
