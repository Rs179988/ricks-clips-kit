// v5.0 Stage + SCENE_QA + Camera Choreography for 14_nestle_vape_fire
// Exact frame sync locked to timeline.ts (OLD_TOTAL = 2704f, 90.12s @ 30fps).
import { TOTAL, shotAt, isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type {
  SplineSceneQaManifest,
  QaCardBox,
  QaActorEntry,
  QaShotBeat,
} from '../../engine/check/check_spline_scene';
import type { CameraKeyframe, RoomBounds } from '../../engine/world360';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK = S.hook;                     // 0
export const F_SETUP = S.setup;                   // 252
export const F_ALARM_EVAC = S.alarm_evac;         // 475
export const F_CCTV_CHECK = S.cctv_check;         // 703
export const F_DENIAL = S.denial;                 // 846
export const F_HR_PIVOT = S.hr_pivot;             // 1021
export const F_COMPARATOR = S.comparator_mgx;     // 1110
export const F_COMPARATOR_CUT = 1200;             // Cutaway #1 starts (193f = 6.43s)
export const F_HR_QUOTE = S.hr_quote;             // 1393
export const F_TRIBUNAL_TURN = S.tribunal_turn;   // 1564
export const F_RULEBOOK_GAP = S.rulebook_gap;     // 1683
export const F_JUDGE_QUOTE = S.judge_quote;       // 1834
export const F_UNFAIR_BLAME = S.unfair_blame;     // 1999
export const F_PAYOUT_MGX = S.payout_mgx;         // 2263 (Cutaway #2: 246f = 8.20s)
export const F_PAYOFF = S.payoff;                 // 2509

export const F_HOOK_B = 115;

export const ROOM_BOUNDS: RoomBounds = {
  minX: -4.8,
  maxX: 4.8,
  minY: 0.72,
  maxY: 4.2,
  minZ: -2.8,
  maxZ: 6.6,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

export const lukeSetupPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_SETUP) / 145);
  return [lerp(-1.05, -0.05, t), 0, lerp(0.85, 0.35, t)];
};

export const evacWorkerPos = (f: number, startX: number): [number, number, number] => {
  const t = clamp01((f - F_ALARM_EVAC - 25) / 120);
  return [lerp(startX, startX + 1.35, t), 0, lerp(0.35, 0.55, t)];
};

/** Motivated 3/4 camera choreography (zero frontal streaks, all heads inside x[-0.92..0.92]). */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 01 Hook: low left 3/4 -> right 3/4 keeping toilet vapor, alarm beacon & Luke readable
  { frame: F_HOOK, pos: [-1.42, 1.54, 4.78], lookAt: [0.0, 1.28, 0.05], fov: 47, pace: 'action', cut: true },
  { frame: F_HOOK_B - 1, pos: [-0.95, 1.62, 4.55], lookAt: [0.0, 1.28, 0.0], fov: 46, pace: 'story' },
  { frame: F_HOOK_B, pos: [1.58, 1.72, 4.92], lookAt: [0.0, 1.32, -0.10], fov: 48, pace: 'action', cut: true },
  { frame: F_SETUP - 1, pos: [1.18, 1.62, 4.65], lookAt: [0.0, 1.28, -0.05], fov: 47, pace: 'calm' },

  // 02 Setup: angled side tracking Luke inspecting clean line
  { frame: F_SETUP, pos: [1.55, 1.68, 5.55], lookAt: [-0.30, 1.22, 0.45], fov: 48, pace: 'story', cut: true },
  { frame: F_ALARM_EVAC - 1, pos: [1.12, 1.58, 5.18], lookAt: [-0.08, 1.22, 0.35], fov: 47, pace: 'calm' },

  // 03 Alarm & evacuation: wide whip reveal across factory floor
  { frame: F_ALARM_EVAC, pos: [-1.75, 1.88, 5.95], lookAt: [0.0, 1.36, 0.0], fov: 50, pace: 'action', cut: true },
  { frame: F_CCTV_CHECK - 1, pos: [1.45, 1.78, 5.75], lookAt: [0.15, 1.32, 0.15], fov: 49, pace: 'action' },

  // 04 CCTV HR room check (wide right 3/4 keeping monitor + both actors inside frame)
  { frame: F_CCTV_CHECK, pos: [1.72, 1.78, 5.88], lookAt: [0.0, 1.38, -0.05], fov: 50, pace: 'story', cut: true },
  { frame: F_DENIAL - 1, pos: [1.32, 1.70, 5.65], lookAt: [0.0, 1.38, -0.05], fov: 49, pace: 'calm' },

  // 05 Denial (left 3/4 counter-angle)
  { frame: F_DENIAL, pos: [-1.62, 1.74, 5.72], lookAt: [0.0, 1.34, 0.10], fov: 49, pace: 'calm', cut: true },
  { frame: F_HR_PIVOT - 1, pos: [-1.18, 1.66, 5.42], lookAt: [0.0, 1.34, 0.10], fov: 48, pace: 'calm' },

  // 06 HR pivot (right 3/4 push toward comparator folder)
  { frame: F_HR_PIVOT, pos: [1.45, 1.68, 5.38], lookAt: [0.0, 1.32, 0.12], fov: 48, pace: 'action', cut: true },
  { frame: F_COMPARATOR - 1, pos: [1.08, 1.62, 5.12], lookAt: [0.0, 1.30, 0.12], fov: 47, pace: 'story' },

  // 07 Comparator lead-in -> cutaway #1
  { frame: F_COMPARATOR, pos: [-1.52, 1.72, 5.62], lookAt: [0.0, 1.34, 0.10], fov: 49, pace: 'calm', cut: true },
  { frame: F_HR_QUOTE - 1, pos: [-1.20, 1.66, 5.35], lookAt: [0.0, 1.34, 0.10], fov: 48, pace: 'calm' },

  // 08 HR officer admission quote (wide right 3/4 OTS)
  { frame: F_HR_QUOTE, pos: [1.68, 1.76, 5.78], lookAt: [0.0, 1.36, 0.10], fov: 49, pace: 'story', cut: true },
  { frame: F_TRIBUNAL_TURN - 1, pos: [1.24, 1.68, 5.48], lookAt: [0.0, 1.36, 0.10], fov: 48, pace: 'calm' },

  // 09 UK tribunal arrival (wide angled 3/4 keeping all 3 unclipped)
  { frame: F_TRIBUNAL_TURN, pos: [-1.62, 1.94, 6.18], lookAt: [0.0, 1.48, -0.22], fov: 50, pace: 'story', cut: true },
  { frame: F_RULEBOOK_GAP - 1, pos: [-1.18, 1.84, 5.95], lookAt: [0.0, 1.48, -0.22], fov: 50, pace: 'calm' },

  // 10 Rulebook gap (elevated right 3/4 showing open blank rulebook)
  { frame: F_RULEBOOK_GAP, pos: [1.72, 2.28, 6.12], lookAt: [0.0, 1.46, -0.20], fov: 50, pace: 'calm', cut: true },
  { frame: F_JUDGE_QUOTE - 1, pos: [1.28, 2.12, 5.90], lookAt: [0.0, 1.46, -0.20], fov: 50, pace: 'calm' },

  // 11 Judge ruling + gavel slam (low angled left 3/4 breaking frontal streak)
  { frame: F_JUDGE_QUOTE, pos: [-1.72, 1.92, 6.18], lookAt: [0.0, 1.56, -0.28], fov: 50, pace: 'action', cut: true },
  { frame: F_UNFAIR_BLAME - 1, pos: [-1.28, 1.88, 5.98], lookAt: [0.0, 1.56, -0.28], fov: 50, pace: 'action' },

  // 12 Unfair dismissal + 50% blame cut overlay over live courtroom
  { frame: F_UNFAIR_BLAME, pos: [1.58, 1.92, 6.15], lookAt: [0.0, 1.52, -0.22], fov: 50, pace: 'story', cut: true },
  { frame: F_PAYOUT_MGX - 1, pos: [1.18, 1.84, 5.92], lookAt: [0.0, 1.52, -0.22], fov: 50, pace: 'calm' },

  // 13 Payout MGX cutaway #2 calm background hold (angled off Z-axis)
  { frame: F_PAYOUT_MGX, pos: [-1.55, 1.82, 5.65], lookAt: [0.0, 1.42, -0.22], fov: 49, pace: 'calm', cut: true },
  { frame: F_PAYOFF - 1, pos: [-1.25, 1.76, 5.45], lookAt: [0.0, 1.42, -0.22], fov: 49, pace: 'calm' },

  // 14 Calm factory floor payoff match-cut
  { frame: F_PAYOFF, pos: [-1.35, 1.58, 4.92], lookAt: [0.0, 1.24, -0.05], fov: 47, pace: 'calm', cut: true },
  { frame: TOTAL, pos: [-0.85, 1.50, 4.55], lookAt: [0.0, 1.20, -0.05], fov: 46, pace: 'calm' },
];

export const QA_CARDS: QaCardBox[] = [];

export const QA_ACTORS: QaActorEntry[] = [
  { id: 'luke', startFrame: F_HOOK, endFrame: F_SETUP - 1, position: [0.0, 0, 0.36], talk: false },
  { id: 'luke', startFrame: F_SETUP, endFrame: F_ALARM_EVAC - 1, position: lukeSetupPos, talk: false },
  { id: 'luke', startFrame: F_ALARM_EVAC, endFrame: F_CCTV_CHECK - 1, position: [-0.55, 0, 0.32], talk: false },
  { id: 'hr_officer', startFrame: F_CCTV_CHECK, endFrame: F_TRIBUNAL_TURN - 1, position: [0.68, 0, 0.45], talk: (f) => isSpeaking(SPEAKER_SPANS, 'hr_officer', f) },
  { id: 'luke', startFrame: F_CCTV_CHECK, endFrame: F_TRIBUNAL_TURN - 1, position: [-0.68, 0, 0.45], talk: false },
  { id: 'judge', startFrame: F_TRIBUNAL_TURN, endFrame: F_PAYOUT_MGX - 1, position: [0, 0.56, -1.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'judge', f) },
  { id: 'luke', startFrame: F_TRIBUNAL_TURN, endFrame: F_PAYOUT_MGX - 1, position: [-0.72, 0, 0.62], talk: false },
  { id: 'hr_officer', startFrame: F_TRIBUNAL_TURN, endFrame: F_PAYOUT_MGX - 1, position: [0.74, 0, 0.62], talk: false },
  { id: 'luke', startFrame: F_PAYOFF, endFrame: TOTAL, position: [-0.08, 0, 0.36], talk: false },
];

export const QA_BEATS: QaShotBeat[] = [
  { id: '01_hook', startFrame: F_HOOK, endFrame: F_SETUP - 1, voSummary: 'Toilet vape halted Nestle factory yet cost Rs.27 lakh', location: 'FactoryFloorSet + top overlay', visualAction: 'Vapor drifts from disabled toilet -> red alarm beacon halts conveyor -> Rs.27L badge', hasStateChange: true, heroProps: ['FactoryFloorSet'] },
  { id: '02_setup', startFrame: F_SETUP, endFrame: F_ALARM_EVAC - 1, voSummary: 'Luke Billings worked 11 yrs clean at Staffordshire plant', location: 'FactoryFloorSet', visualAction: 'Luke walks along running conveyor holding clipboard', hasStateChange: true, heroProps: ['FactoryFloorSet'] },
  { id: '03_alarm_evac', startFrame: F_ALARM_EVAC, endFrame: F_CCTV_CHECK - 1, voSummary: 'Oct 2023 toilet fire alarm evacuated staff and halted production', location: 'FactoryFloorSet', visualAction: 'Alarm flashes red, 2 staff evacuate briskly, conveyor stops dead', hasStateChange: true, heroProps: ['FactoryFloorSet'] },
  { id: '04_cctv_check', startFrame: F_CCTV_CHECK, endFrame: F_DENIAL - 1, voSummary: 'CCTV check pointed HR to Luke vaping', location: 'HrRoomSet', visualAction: 'HR officer points to glowing CCTV CAM 04 monitor across desk from Luke', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '05_denial', startFrame: F_DENIAL, endFrame: F_HR_PIVOT - 1, voSummary: 'Luke denied then admitted occasional weekend vaping at home', location: 'HrRoomSet', visualAction: 'Luke gestures denial then lowers posture admitting weekend use', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '06_hr_pivot', startFrame: F_HR_PIVOT, endFrame: F_COMPARATOR - 1, voSummary: 'Story flipped in HR room', location: 'HrRoomSet', visualAction: 'HR officer pushes second comparator folder squarely forward', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '07_comparator_mgx', startFrame: F_COMPARATOR, endFrame: F_HR_QUOTE - 1, voSummary: 'Colleague put bag in fire hose cabinet, apologized, got warning', location: 'HrRoomSet -> MGX editorial_dark cutaway', visualAction: 'Warning vs Fired split_contrast comparison', hasStateChange: true, heroProps: ['MGX split_contrast'] },
  { id: '08_hr_quote', startFrame: F_HR_QUOTE, endFrame: F_TRIBUNAL_TURN - 1, voSummary: 'HR admitted if Luke apologized he would not be fired', location: 'HrRoomSet', visualAction: 'HR officer lip-syncs leaning forward over folder', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '09_tribunal_turn', startFrame: F_TRIBUNAL_TURN, endFrame: F_RULEBOOK_GAP - 1, voSummary: 'Case went to UK Employment Tribunal', location: 'UkTribunalSet', visualAction: 'Elevated judge turns sheet skeptically in oxblood-mahogany courtroom', hasStateChange: true, heroProps: ['UkTribunalSet'] },
  { id: '10_rulebook_gap', startFrame: F_RULEBOOK_GAP, endFrame: F_JUDGE_QUOTE - 1, voSummary: 'No clear rule calling toilet vaping gross misconduct', location: 'UkTribunalSet', visualAction: 'Rulebook opens onto glaring blank gross-misconduct page', hasStateChange: true, heroProps: ['RulebookProp'] },
  { id: '11_judge_quote', startFrame: F_JUDGE_QUOTE, endFrame: F_UNFAIR_BLAME - 1, voSummary: 'Judge ruled failure to apologize is not gross misconduct', location: 'UkTribunalSet', visualAction: 'Judge slams oak gavel with lip-sync; HR officer recoils', hasStateChange: true, heroProps: ['UkTribunalSet'] },
  { id: '12_unfair_blame', startFrame: F_UNFAIR_BLAME, endFrame: F_PAYOUT_MGX - 1, voSummary: 'Unfair dismissal yet 50% contributory cut', location: 'UkTribunalSet + top overlay', visualAction: 'Live reacting tribunal beneath -50% BLAME CUT pill', hasStateChange: true, heroProps: ['UkTribunalSet'] },
  { id: '13_payout_mgx', startFrame: F_PAYOUT_MGX, endFrame: F_PAYOFF - 1, voSummary: 'After 50% cut still £22,216 / Rs.27 lakh', location: 'MGX blueprint_cyan cutaway', visualAction: 'Ratio compare bars slicing £44,433 down to £22,216 (Rs.27L)', hasStateChange: true, heroProps: ['MGX ratio_compare'] },
  { id: '14_payoff', startFrame: F_PAYOFF, endFrame: TOTAL, voSummary: 'Incomplete rulebook costs more than a mistake', location: 'FactoryFloorSet', visualAction: 'Match-cut back to quiet halted conveyor with open blank rulebook', hasStateChange: true, heroProps: ['FactoryFloorSet', 'RulebookProp'] },
];

export const SCENE_QA: SplineSceneQaManifest = {
  cameraKeyframes: CAMERA_KEYFRAMES,
  roomBounds: ROOM_BOUNDS,
  cards: QA_CARDS,
  actors: QA_ACTORS,
  beats: QA_BEATS,
};

export type Stage = {
  people: PersonP[];
  extra: string[];
  clock: number;
  nStoryCars: number;
  shotName: string;
  shotLf: number;
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  return {
    people: [],
    extra: [],
    clock: 14 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    shotLf: s.lf,
  };
}
