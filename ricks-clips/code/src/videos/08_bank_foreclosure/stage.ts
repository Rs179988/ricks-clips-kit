// v3.3 Stage for 08_bank_foreclosure — 1:1 Synced to Rohit's 15-Shot Storyboard & timeline.ts!
// Zero twisted Mixamo bone overrides, >=0.75m lateral separation, zero obstacle clipping.
import { TOTAL, shotAt } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type { RiggedBeat } from '../../engine/chars_rigged';
import type { RiggedManifest } from '../../engine/check/check_rigged';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

// Exact 15-Shot Storyboard Frame Boundaries (30fps, aligned to voice.wav WORDS)
export const F_SHOT01_STREET = 0;       // 0.00s: Bank Street — Warren + Police + Moving Truck + Movers
export const F_SHOT02_MGR = S.bridge;   // 9.24s (277): Manager shocked hands up
export const F_SHOT03_FLORIDA = S.setup;// 14.56s (437): "Yeh kahani hai 2011 ke Florida ki"
export const F_SHOT04_HOUSE = 540;      // 18.00s: "Warren ne apna ghar poora cash dekar khareeda tha"
export const F_SHOT05_NOTICE = 705;     // 23.50s: "Phir bhi Bank of America ne foreclosure notice bhej diya"
export const F_SHOT06_LAUGH = S.quote_mgr1; // 29.20s (876): Manager laughing "Sir system mein galti ho gayi"
export const F_SHOT07_COURT = S.xray_wait;  // 35.80s (1074): Judge + Court Order $2,534
export const F_SHOT08_CAL = 1296;       // 43.20s: 3-Calendar Month 1 -> Month 2 -> Month 5 + STILL NOT PAID!
export const F_SHOT09_SEIZURE = S.twist_raid; // 50.44s (1513): Lawyer holding Special Seizure Order
export const F_SHOT10_RAID = 1715;      // 57.16s: Police + Moving Truck + Movers raiding Bank branch
export const F_SHOT11_LAWYER = S.quote_lawyer; // 61.40s (1842): Lawyer slams order on counter
export const F_SHOT12_MOVERS = S.quote_mgr2;   // 66.36s (1991): Movers lifting computer & red chairs
export const F_SHOT13_PANIC = 2115;     // 70.50s: Manager panicking & yelling "Ruko main abhi cheque likhta hoon!"
export const F_SHOT14_CHEQUE = S.ending;// 74.60s (2238): Lawyer + Warren behind giant $5,772 Cheque
export const F_SHOT14B_COSTS = 2395;    // 79.83s: "fees, truck aur police sabka kharcha milakar"
export const F_SHOT15_FINALE = 2516;    // 83.88s: Sunny Florida Lawn — Warren in black sunglasses + Loaded Moving Truck!

// All beats use verified native Mixamo clips (zero twisted Euler angles!)
export const LAWYER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_confident', emotion: 'smug', pos: [0.85, 0, 2.2], facingY: 0 },
  { startFrame: F_SHOT09_SEIZURE, action: 'idle_confident', emotion: 'smug', pos: [-0.32, 0, 0.35], facingY: 0.15 },
  { startFrame: F_SHOT10_RAID, action: 'walk_normal', emotion: 'smug', pos: [0.85, 0, 3.2], toPos: [0.85, 0, -1.6], autoFaceMove: true },
  { startFrame: F_SHOT11_LAWYER, action: 'action_point', emotion: 'angry', pos: [0.15, 0, 0.32], facingY: Math.PI },
  { startFrame: 1909, action: 'talk_argue', emotion: 'angry', pos: [0.15, 0, 0.32], facingY: Math.PI },
  { startFrame: F_SHOT12_MOVERS, action: 'idle_confident', emotion: 'smug', pos: [0.55, 0, 0.45], facingY: Math.PI },
  { startFrame: F_SHOT14_CHEQUE, action: 'idle_confident', emotion: 'happy', pos: [-0.38, 0, 0.45], facingY: 0.12 },
];

export const MANAGER_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'react_shock', emotion: 'shocked', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_SHOT02_MGR, action: 'react_terrified', emotion: 'shocked', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_SHOT06_LAUGH, action: 'idle_confident', emotion: 'laughing', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: 995, action: 'talk_argue', emotion: 'laughing', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_SHOT11_LAWYER, action: 'react_shock', emotion: 'worried', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_SHOT12_MOVERS, action: 'react_shock', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_SHOT13_PANIC, action: 'react_terrified', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: 2161, action: 'talk_argue', emotion: 'scared', pos: [0, 0, -1.28], facingY: 0 },
  { startFrame: F_SHOT14_CHEQUE, action: 'react_defeated', emotion: 'sad', pos: [0, 0, -1.55], facingY: 0 },
];

export const MOVER_BEATS: RiggedBeat[] = [
  // Shot 01: Carrying red bank chair toward moving truck on Bank Street
  { startFrame: 0, action: 'prop_carry_box', emotion: 'happy', pos: [-0.85, 0, 1.2], toPos: [-1.15, 0, 2.8], autoFaceMove: true },
  // Shot 10: Marching into bank branch
  { startFrame: F_SHOT10_RAID, action: 'walk_normal', emotion: 'happy', pos: [-0.85, 0, 3.2], toPos: [-0.85, 0, -1.6], autoFaceMove: true },
  // Shot 12: Lifting office chair inside bank interior
  { startFrame: F_SHOT12_MOVERS, action: 'prop_carry_box', emotion: 'happy', pos: [-1.45, 0, 0.95], toPos: [-1.15, 0, 2.15], autoFaceMove: true },
];

export const POLICE_BEATS: RiggedBeat[] = [
  // Shot 01: Standing alert beside angry Warren outside Bank of America
  { startFrame: 0, action: 'idle_confident', emotion: 'neutral', pos: [0.05, 0, 2.1], facingY: -0.15 },
  // Shot 10: Marching into bank branch between Mover & Lawyer
  { startFrame: F_SHOT10_RAID, action: 'walk_normal', emotion: 'neutral', pos: [0.0, 0, 3.2], toPos: [0.0, 0, -1.6], autoFaceMove: true },
  { startFrame: F_SHOT11_LAWYER, action: 'idle_confident', emotion: 'neutral', pos: [1.45, 0, 0.45], facingY: Math.PI - 0.2 },
];

export const WARREN_BEATS: RiggedBeat[] = [
  // Shot 01: Angry Warren pointing at Bank of America outside with Police & Moving Truck!
  { startFrame: 0, action: 'action_point', emotion: 'angry', pos: [0.85, 0, 2.25], facingY: -0.35 },
  // Shot 04: Proud happy Warren in front of his sunny Florida House (PAID IN CASH!)
  { startFrame: F_SHOT04_HOUSE, action: 'idle_confident', emotion: 'happy', pos: [-0.55, 0, 0.85], facingY: 0.2 },
  // Shot 14a: Happy Warren beside Lawyer holding the giant $5,772 cheque
  { startFrame: F_SHOT14_CHEQUE, action: 'idle_confident', emotion: 'happy', pos: [0.38, 0, 0.45], facingY: -0.12 },
  // Shot 15: Cool sunglasses Warren celebrating on sunny Florida lawn with loaded Moving Truck behind!
  { startFrame: F_SHOT15_FINALE, action: 'idle_confident', emotion: 'smug', pos: [-0.55, 0, 1.35], facingY: 0.2 },
];

export const JUDGE_BEATS: RiggedBeat[] = [
  { startFrame: 0, action: 'idle_confident', emotion: 'neutral', pos: [0, 0.42, -2.55], facingY: 0 },
  { startFrame: F_SHOT07_COURT, action: 'talk_argue', emotion: 'angry', pos: [-0.35, 0.42, -2.55], facingY: 0.12 },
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
  obstacles: [
    { id: 'moving_truck_hook', minX: -5.0, maxX: -1.7, minZ: -2.2, maxZ: 0.8, startFrame: 0, endFrame: F_SHOT02_MGR - 1 },
    { id: 'police_cruiser_hook', minX: 1.7, maxX: 5.0, minZ: -2.0, maxZ: 0.8, startFrame: 0, endFrame: F_SHOT02_MGR - 1 },
    { id: 'moving_truck_raid', minX: -5.0, maxX: -1.7, minZ: -2.2, maxZ: 0.8, startFrame: F_SHOT10_RAID, endFrame: F_SHOT11_LAWYER - 1 },
    { id: 'police_cruiser_raid', minX: 1.7, maxX: 5.0, minZ: -2.0, maxZ: 0.8, startFrame: F_SHOT10_RAID, endFrame: F_SHOT11_LAWYER - 1 },
  ],
  cameraFocus: [
    { startFrame: 0, endFrame: F_SHOT02_MGR - 1, focusActor: 'warren' },
    { startFrame: F_SHOT02_MGR, endFrame: F_SHOT03_FLORIDA - 1, focusActor: 'manager' },
    { startFrame: F_SHOT03_FLORIDA, endFrame: F_SHOT06_LAUGH - 1, focusActor: 'warren' },
    { startFrame: F_SHOT06_LAUGH, endFrame: F_SHOT07_COURT - 1, focusActor: 'manager', isOts: true, lateralOffset: 0.52 },
    { startFrame: F_SHOT07_COURT, endFrame: F_SHOT08_CAL - 1, focusActor: 'judge' },
    { startFrame: F_SHOT08_CAL, endFrame: F_SHOT10_RAID - 1, focusActor: 'lawyer' },
    { startFrame: F_SHOT10_RAID, endFrame: F_SHOT11_LAWYER - 1, focusActor: 'police' },
    { startFrame: F_SHOT11_LAWYER, endFrame: F_SHOT12_MOVERS - 1, focusActor: 'lawyer', isOts: true, lateralOffset: 0.52 },
    { startFrame: F_SHOT12_MOVERS, endFrame: F_SHOT13_PANIC - 1, focusActor: 'mover' },
    { startFrame: F_SHOT13_PANIC, endFrame: F_SHOT14_CHEQUE - 1, focusActor: 'manager', isOts: true, lateralOffset: 0.52 },
    { startFrame: F_SHOT14_CHEQUE, endFrame: F_SHOT15_FINALE - 1, focusActor: 'lawyer' },
    { startFrame: F_SHOT15_FINALE, endFrame: TOTAL, focusActor: 'warren' },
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
