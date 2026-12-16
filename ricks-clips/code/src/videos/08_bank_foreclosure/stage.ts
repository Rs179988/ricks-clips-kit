// v3.0 Stage for 08_bank_foreclosure: Beat-driven RiggedActor trajectories + RIGGED_MANIFEST for Hard Gates.
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

// Protagonist: Lawyer Todd Allen (representing Warren Nyerges)
export const LAWYER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'walk_normal', emotion: 'smug', pos: [-1.8, 0, 2.2], toPos: [0, 0, 0.32], autoFaceMove: true },
  { startFrame: S.bridge, action: 'idle_confident', emotion: 'smug', pos: [0, 0, 0.32], facingY: Math.PI },
  { startFrame: S.setup, action: 'idle_neutral', emotion: 'happy', pos: [-1.4, 0, 0.9], facingY: 0.35 },
  { startFrame: S.setup + 240, action: 'react_head_shake', emotion: 'confused', pos: [-1.4, 0, 0.9], facingY: 0.35 },
  { startFrame: S.quote_mgr1, action: 'idle_angry', emotion: 'angry', pos: [0, 0, 0.32], facingY: Math.PI },
  { startFrame: S.xray_wait, action: 'action_think', emotion: 'deadpan', pos: [-0.8, 0, 0.85], facingY: Math.PI * 0.85 },
  { startFrame: S.xray_wait + 270, action: 'idle_sad', emotion: 'exhausted', pos: [-0.8, 0, 0.85], facingY: Math.PI * 0.85 },
  { startFrame: S.twist_raid, action: 'walk_normal', emotion: 'smug', pos: [-1.9, 0, 2.4], toPos: [0, 0, 0.30], autoFaceMove: true },
  { startFrame: S.quote_lawyer, action: 'action_point', emotion: 'angry', pos: [0, 0, 0.30], facingY: Math.PI },
  { startFrame: 1909, action: 'talk_argue', emotion: 'angry', pos: [0, 0, 0.30], facingY: Math.PI },
  { startFrame: S.quote_mgr2, action: 'idle_confident', emotion: 'smug', pos: [0, 0, 0.30], facingY: Math.PI },
  { startFrame: S.ending, action: 'idle_confident', emotion: 'smug', pos: [0, 0, 0.45], facingY: 0.15 },
  { startFrame: S.ending + 240, action: 'react_clap', emotion: 'happy', pos: [0, 0, 0.45], facingY: 0.15 },
];

// Antagonist: Bank of America Branch Manager behind CounterStation ([0, 0, -1.28], facing +Z)
export const MANAGER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'react_shock', emotion: 'shocked', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.bridge, action: 'react_terrified', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.setup, action: 'idle_confident', emotion: 'smug', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.quote_mgr1, action: 'react_laugh', emotion: 'laughing', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: 995, action: 'talk_normal', emotion: 'laughing', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.xray_wait, action: 'idle_neutral', emotion: 'deadpan', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.twist_raid, action: 'react_shock', emotion: 'shocked', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.quote_lawyer, action: 'react_terrified', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.quote_mgr2, action: 'react_terrified', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: 2161, action: 'talk_yell', emotion: 'yelling', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.ending, action: 'react_defeated', emotion: 'exhausted', pos: [0, 0, -1.28], facingY: 0 },
];

// Supporting: Repo Moving Worker carrying bank office furniture/boxes
export const MOVER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'prop_carry_box', emotion: 'neutral', pos: [-2.1, 0, 0.6], toPos: [-0.9, 0, 1.8], autoFaceMove: true },
  { startFrame: S.setup, action: 'idle_neutral', emotion: 'neutral', pos: [-3.8, 0, -2.5], facingY: 0.4 },
  { startFrame: S.twist_raid, action: 'walk_normal', emotion: 'neutral', pos: [-2.5, 0, 2.6], toPos: [-1.5, 0, 0.9], autoFaceMove: true },
  { startFrame: S.quote_mgr2, action: 'prop_carry_box', emotion: 'happy', pos: [-1.5, 0, 0.9], toPos: [-0.4, 0, 2.2], autoFaceMove: true },
  { startFrame: S.ending, action: 'idle_confident', emotion: 'smug', pos: [-1.6, 0, 1.3], facingY: 0.4 },
];

export const RIGGED_MANIFEST: RiggedManifest = {
  actors: {
    lawyer: LAWYER_BEATS,
    manager: MANAGER_BEATS,
    mover: MOVER_BEATS,
  },
  cameraFocus: [
    { startFrame: 0, endFrame: S.bridge - 1, focusActor: 'lawyer' },
    { startFrame: S.bridge, endFrame: S.setup - 1, focusActor: 'manager' },
    { startFrame: S.setup, endFrame: S.quote_mgr1 - 1, focusActor: 'lawyer' },
    { startFrame: S.quote_mgr1, endFrame: S.xray_wait - 1, focusActor: 'manager' },
    { startFrame: S.xray_wait, endFrame: S.twist_raid - 1, focusActor: 'lawyer' },
    { startFrame: S.twist_raid, endFrame: S.quote_lawyer - 1, focusActor: 'lawyer' },
    { startFrame: S.quote_lawyer, endFrame: S.quote_mgr2 - 1, focusActor: 'lawyer' },
    { startFrame: S.quote_mgr2, endFrame: S.ending - 1, focusActor: 'manager' },
    { startFrame: S.ending, endFrame: TOTAL, focusActor: 'lawyer' },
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
