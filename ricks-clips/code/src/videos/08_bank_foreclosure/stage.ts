// v3.2 Stage for 08_bank_foreclosure: Dynamic Procedural ArmPoses + Collision-Free Obstacles + Clear Center Walkway.
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK_TRUCK = 135; // 4.50s
export const F_SETUP_NOTICE = 705; // 23.50s
export const F_WAIT_CALENDAR = 1296; // 43.20s
export const F_RAID_STREET = 1715; // 57.16s
export const F_MGR_PANIC = 2115; // 70.50s
export const F_END_OUTDOOR = 2490; // 83.00s

// 1. Lawyer Todd Allen (Right clear walkway x = +0.85 outdoors — 100% clear of Police Cruiser at x = +4.2!)
export const LAWYER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_confident', emotion: 'smug', pos: [0.85, 0, 2.2], facingY: 0 },
  { startFrame: F_HOOK_TRUCK, action: 'walk_normal', armPose: 'point_forward', emotion: 'smug', pos: [0.85, 0, 3.2], toPos: [0.85, 0, -1.6], autoFaceMove: true },
  { startFrame: S.bridge, action: 'idle_confident', armPose: 'point_forward', emotion: 'smug', pos: [0.85, 0, 0.45], facingY: Math.PI },
  { startFrame: S.xray_wait, action: 'idle_confident', emotion: 'smug', pos: [-0.85, 0, 0.55], facingY: Math.PI },
  { startFrame: F_WAIT_CALENDAR, action: 'action_think', emotion: 'deadpan', pos: [-0.95, 0, 0.75], facingY: Math.PI },
  { startFrame: F_WAIT_CALENDAR + 120, action: 'idle_sad', emotion: 'exhausted', pos: [-0.95, 0, 0.75], facingY: Math.PI },
  { startFrame: S.twist_raid, action: 'idle_confident', armPose: 'hand_over', emotion: 'smug', pos: [-0.65, 0, 0.55], facingY: Math.PI },
  { startFrame: F_RAID_STREET, action: 'walk_normal', armPose: 'point_forward', emotion: 'smug', pos: [0.85, 0, 3.2], toPos: [0.85, 0, -1.6], autoFaceMove: true },
  { startFrame: S.quote_lawyer, action: 'action_point', armPose: 'slam_counter', emotion: 'angry', pos: [0.15, 0, 0.32], facingY: Math.PI },
  { startFrame: 1909, action: 'talk_argue', armPose: 'point_forward', emotion: 'angry', pos: [0.15, 0, 0.32], facingY: Math.PI },
  { startFrame: S.quote_mgr2, action: 'idle_confident', emotion: 'smug', pos: [0.45, 0, 0.45], facingY: Math.PI },
  { startFrame: S.ending, action: 'idle_confident', armPose: 'hand_over', emotion: 'smug', pos: [0.15, 0, 0.45], facingY: 0.12 },
  { startFrame: F_END_OUTDOOR, action: 'react_clap', emotion: 'happy', pos: [0.85, 0, 1.8], facingY: 0.08 },
];

// 2. Bank Manager behind CounterStation ([0, 0, -1.28], facing +Z)
export const MANAGER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_confident', emotion: 'smug', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.bridge, action: 'react_terrified', armPose: 'hands_up_panic', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.quote_mgr1, action: 'react_laugh', emotion: 'laughing', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: 995, action: 'talk_normal', emotion: 'laughing', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.quote_lawyer, action: 'react_shock', armPose: 'hands_up_panic', emotion: 'shocked', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.quote_mgr2, action: 'react_terrified', armPose: 'hands_up_panic', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_MGR_PANIC, action: 'talk_yell', armPose: 'write_cheque', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: S.ending, action: 'react_defeated', emotion: 'exhausted', pos: [0, 0, -1.28], facingY: 0 },
];

// 3. Repo Mover carrying 3D Office Chair OVERHEAD (Left walkway x = -0.95 — |dx| >= 0.95m from Police 0.0 & 100% clear of Truck at x = -4.2!)
export const MOVER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_neutral', emotion: 'neutral', pos: [-0.95, 0, 2.2], facingY: 0 },
  { startFrame: F_HOOK_TRUCK, action: 'walk_normal', armPose: 'carry_overhead', emotion: 'happy', pos: [-0.95, 0, -1.5], toPos: [-0.95, 0, 2.8], autoFaceMove: true },
  { startFrame: S.bridge, action: 'walk_normal', armPose: 'carry_overhead', emotion: 'neutral', pos: [-1.45, 0, 0.55], toPos: [-1.35, 0, 2.45], autoFaceMove: true },
  { startFrame: F_RAID_STREET, action: 'walk_normal', emotion: 'neutral', pos: [-0.95, 0, 3.2], toPos: [-0.95, 0, -1.6], autoFaceMove: true },
  { startFrame: S.quote_lawyer, action: 'idle_neutral', emotion: 'neutral', pos: [-1.65, 0, 0.75], facingY: 0.35 },
  { startFrame: S.quote_mgr2, action: 'walk_normal', armPose: 'carry_overhead', emotion: 'happy', pos: [-1.65, 0, 0.65], toPos: [-1.15, 0, 2.55], autoFaceMove: true },
  { startFrame: S.ending, action: 'idle_confident', emotion: 'smug', pos: [-1.55, 0, 1.35], facingY: 0.28 },
  { startFrame: F_END_OUTDOOR, action: 'react_clap', emotion: 'happy', pos: [-0.95, 0, 1.8], facingY: 0.12 },
];

// 4. Collier County Police Officer (Center walkway x = 0.0 — |dx| >= 0.85m from Lawyer +0.85 & Mover -0.95!)
export const POLICE_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_confident', emotion: 'neutral', pos: [0.0, 0, 2.6], facingY: 0 },
  { startFrame: F_HOOK_TRUCK, action: 'walk_normal', emotion: 'neutral', pos: [0.0, 0, 3.2], toPos: [0.0, 0, -1.6], autoFaceMove: true },
  { startFrame: S.bridge, action: 'idle_confident', emotion: 'neutral', pos: [1.55, 0, 0.45], facingY: Math.PI - 0.2 },
  { startFrame: F_RAID_STREET, action: 'walk_normal', emotion: 'neutral', pos: [0.0, 0, 3.2], toPos: [0.0, 0, -1.6], autoFaceMove: true },
  { startFrame: S.quote_lawyer, action: 'idle_confident', emotion: 'neutral', pos: [1.55, 0, 0.45], facingY: Math.PI - 0.2 },
  { startFrame: S.ending, action: 'idle_confident', emotion: 'smug', pos: [1.45, 0, 0.65], facingY: 0.1 },
  { startFrame: F_END_OUTDOOR, action: 'idle_confident', emotion: 'smug', pos: [0.0, 0, 1.8], facingY: 0.05 },
];

// 5. Homeowner Warren Nyerges (Florida home + Bank complaint)
export const WARREN_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'react_shock', emotion: 'shocked', pos: [-0.65, 0, 0.65], facingY: 0.35 },
  { startFrame: S.setup, action: 'idle_confident', emotion: 'happy', pos: [-0.55, 0, 0.65], facingY: 0.2 },
  { startFrame: F_SETUP_NOTICE, action: 'react_head_shake', emotion: 'confused', pos: [-0.65, 0, 0.65], facingY: 0.45 },
  { startFrame: S.quote_mgr1, action: 'idle_angry', emotion: 'angry', pos: [0.85, 0, 0.35], facingY: Math.PI - 0.2 },
];

// 6. Courtroom Judge behind bench (also acts as Bank Courier walking up driveway during Foreclosure Notice beats!)
export const JUDGE_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'walk_normal', armPose: 'hand_over', emotion: 'smug', pos: [1.4, 0, 3.4], toPos: [0.55, 0, 0.85], autoFaceMove: true },
  { startFrame: F_SETUP_NOTICE, action: 'walk_normal', armPose: 'hand_over', emotion: 'smug', pos: [1.4, 0, 3.4], toPos: [0.55, 0, 0.85], autoFaceMove: true },
  { startFrame: S.xray_wait, action: 'action_point', armPose: 'hold_gavel', emotion: 'angry', pos: [0, 0.42, -2.55], facingY: 0 },
  { startFrame: S.twist_raid, action: 'action_point', armPose: 'hold_gavel', emotion: 'neutral', pos: [0, 0.42, -2.55], facingY: 0 },
];

export const RIGGED_MANIFEST: RiggedManifest = {
  actors: {
    lawyer: LAWYER_BEATS,
    manager: MANAGER_BEATS,
    mover: MOVER_BEATS,
    police: POLICE_BEATS,
    warren: WARREN_BEATS,
    judge: JUDGE_BEATS,
  },
  // v3.2 Obstacle AABBs: mathematically guarantee ZERO aar-paar vehicle clipping!
  obstacles: [
    { id: 'moving_truck_hook', minX: -5.8, maxX: -2.2, minZ: -2.2, maxZ: 0.8, startFrame: F_HOOK_TRUCK, endFrame: S.bridge - 1 },
    { id: 'police_cruiser_hook', minX: 2.2, maxX: 5.8, minZ: -2.0, maxZ: 0.8, startFrame: F_HOOK_TRUCK, endFrame: S.bridge - 1 },
    { id: 'moving_truck_raid', minX: -5.8, maxX: -2.2, minZ: -2.2, maxZ: 0.8, startFrame: F_RAID_STREET, endFrame: S.quote_lawyer - 1 },
    { id: 'police_cruiser_raid', minX: 2.2, maxX: 5.8, minZ: -2.0, maxZ: 0.8, startFrame: F_RAID_STREET, endFrame: S.quote_lawyer - 1 },
  ],
  cameraFocus: [
    { startFrame: 0, endFrame: F_HOOK_TRUCK - 1, focusActor: 'warren' },
    { startFrame: F_HOOK_TRUCK, endFrame: S.bridge - 1, focusActor: 'mover' },
    { startFrame: S.bridge, endFrame: S.setup - 1, focusActor: 'manager' },
    { startFrame: S.setup, endFrame: S.quote_mgr1 - 1, focusActor: 'warren' },
    { startFrame: S.quote_mgr1, endFrame: S.xray_wait - 1, focusActor: 'manager', isOts: true, lateralOffset: 0.52 },
    { startFrame: S.xray_wait, endFrame: F_WAIT_CALENDAR - 1, focusActor: 'judge' },
    { startFrame: F_WAIT_CALENDAR, endFrame: S.twist_raid - 1, focusActor: 'lawyer' },
    { startFrame: S.twist_raid, endFrame: F_RAID_STREET - 1, focusActor: 'lawyer' },
    { startFrame: F_RAID_STREET, endFrame: S.quote_lawyer - 1, focusActor: 'police' },
    { startFrame: S.quote_lawyer, endFrame: S.quote_mgr2 - 1, focusActor: 'lawyer', isOts: true, lateralOffset: 0.52 },
    { startFrame: S.quote_mgr2, endFrame: F_MGR_PANIC - 1, focusActor: 'mover' },
    { startFrame: F_MGR_PANIC, endFrame: S.ending - 1, focusActor: 'manager', isOts: true, lateralOffset: 0.52 },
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
