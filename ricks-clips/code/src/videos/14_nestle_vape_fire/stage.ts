// v5.0 Stage + SCENE_QA + Motivated Camera Choreography for 14_nestle_vape_fire
// Exact frame sync locked to timeline.ts (OLD_TOTAL = 2704f, 90.12s @ 30fps).
import { TOTAL, shotAt, isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type {
  SplineSceneQaManifest,
  QaCardBox,
  QaActorEntry,
  QaShotBeat,
} from '../../engine/check/check_spline_scene';
import { type CameraKeyframe, type RoomBounds } from '../../engine/world360';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK = S.hook;                     // 0
export const F_HOOK_MID = 115;
export const F_SETUP = S.setup;                   // 252
export const F_ALARM_EVAC = S.alarm_evac;         // 475
export const F_CCTV_CHECK = S.cctv_check;         // 703
export const F_DENIAL = S.denial;                 // 846
export const F_HR_PIVOT = S.hr_pivot;             // 1021
export const F_COMPARATOR = S.comparator_mgx;     // 1110
export const F_COMPARATOR_CUT = 1200;             // 1200..1393 = 193f (6.43s)
export const F_HR_QUOTE = S.hr_quote;             // 1393
export const F_TRIBUNAL_TURN = S.tribunal_turn;   // 1564
export const F_RULEBOOK_GAP = S.rulebook_gap;     // 1683
export const F_JUDGE_QUOTE = S.judge_quote;       // 1834
export const F_UNFAIR_BLAME = S.unfair_blame;     // 1999
export const F_PAYOUT_MGX = S.payout_mgx;         // 2263 (2263..2509 = 246f / 8.20s)
export const F_PAYOFF = S.payoff;                 // 2509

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

export const lukeFactoryWalkPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_SETUP) / 170);
  return [lerp(-1.15, 0.25, t), 0, lerp(0.55, 0.35, t)];
};

export const workerEvacPos = (f: number, startX: number): [number, number, number] => {
  const t = clamp01((f - F_ALARM_EVAC - 20) / 160);
  return [lerp(startX, startX + 2.4, t), 0, lerp(0.2, -0.35, t)];
};

/** Motivated 3/4 angles keeping ALL actor heads inside 9:16 safe bounds (zero frontal streak). */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 01a Hook factory alarm & vape haze
  { frame: F_HOOK, pos: [-1.42, 1.56, 4.78], lookAt: [0.0, 1.32, -0.15], fov: 47, pace: 'action', cut: true },
  { frame: F_HOOK_MID - 1, pos: [-0.98, 1.62, 4.95], lookAt: [0.0, 1.32, -0.15], fov: 47, pace: 'story' },
  // 01b Hook right 3/4 pullback with Rs.27L badge
  { frame: F_HOOK_MID, pos: [1.58, 1.72, 5.05], lookAt: [0.0, 1.34, -0.10], fov: 48, pace: 'action', cut: true },
  { frame: F_SETUP - 1, pos: [1.18, 1.64, 4.75], lookAt: [0.0, 1.30, -0.10], fov: 47, pace: 'calm' },

  // 02 Setup: side track along conveyor keeping Luke unclipped
  { frame: F_SETUP, pos: [-1.62, 1.68, 5.45], lookAt: [-0.25, 1.24, 0.35], fov: 49, pace: 'story', cut: true },
  { frame: F_ALARM_EVAC - 1, pos: [1.35, 1.64, 5.25], lookAt: [0.15, 1.24, 0.30], fov: 48, pace: 'calm' },

  // 03 Alarm & evacuation whip across factory
  { frame: F_ALARM_EVAC, pos: [1.72, 1.88, 5.75], lookAt: [0.0, 1.36, 0.0], fov: 50, pace: 'action', cut: true },
  { frame: F_CCTV_CHECK - 1, pos: [-1.35, 1.72, 5.45], lookAt: [0.0, 1.32, 0.0], fov: 49, pace: 'action' },

  // 04 CCTV check inside HR room (wide right 3/4 keeping both actors + monitor unclipped)
  { frame: F_CCTV_CHECK, pos: [1.62, 1.82, 5.92], lookAt: [0.0, 1.38, -0.15], fov: 50, pace: 'story', cut: true },
  { frame: F_DENIAL - 1, pos: [1.22, 1.76, 5.62], lookAt: [0.0, 1.38, -0.15], fov: 49, pace: 'calm' },

  // 05 Luke denial (left 3/4 counter-angle)
  { frame: F_DENIAL, pos: [-1.58, 1.76, 5.82], lookAt: [0.0, 1.34, 0.12], fov: 50, pace: 'calm', cut: true },
  { frame: F_HR_PIVOT - 1, pos: [-1.18, 1.70, 5.52], lookAt: [0.0, 1.34, 0.12], fov: 49, pace: 'calm' },

  // 06 HR pivot (right 3/4 angled push)
  { frame: F_HR_PIVOT, pos: [1.48, 1.72, 5.72], lookAt: [0.0, 1.34, 0.10], fov: 49, pace: 'action', cut: true },
  { frame: F_COMPARATOR - 1, pos: [1.05, 1.66, 5.38], lookAt: [0.0, 1.34, 0.10], fov: 48, pace: 'calm' },

  // 07 Comparator setup -> editorial_dark split cutaway
  { frame: F_COMPARATOR, pos: [-1.55, 1.78, 5.88], lookAt: [0.0, 1.36, 0.05], fov: 50, pace: 'calm', cut: true },
  { frame: F_HR_QUOTE - 1, pos: [-1.25, 1.74, 5.68], lookAt: [0.0, 1.36, 0.05], fov: 49, pace: 'calm' },

  // 08 HR officer admission quote (angled right 3/4)
  { frame: F_HR_QUOTE, pos: [1.72, 1.84, 5.95], lookAt: [0.0, 1.38, 0.08], fov: 50, pace: 'story', cut: true },
  { frame: F_TRIBUNAL_TURN - 1, pos: [1.32, 1.76, 5.65], lookAt: [0.0, 1.38, 0.08], fov: 49, pace: 'action' },

  // 09 Tribunal establishing wide 3/4
  { frame: F_TRIBUNAL_TURN, pos: [-1.72, 1.98, 6.22], lookAt: [0.0, 1.54, -0.25], fov: 50, pace: 'story', cut: true },
  { frame: F_RULEBOOK_GAP - 1, pos: [-1.28, 1.88, 5.95], lookAt: [0.0, 1.50, -0.20], fov: 50, pace: 'calm' },

  // 10 Rulebook blank clause (elevated right 3/4)
  { frame: F_RULEBOOK_GAP, pos: [1.85, 2.28, 6.08], lookAt: [0.0, 1.48, -0.20], fov: 50, pace: 'calm', cut: true },
  { frame: F_JUDGE_QUOTE - 1, pos: [1.45, 2.12, 5.88], lookAt: [0.0, 1.48, -0.20], fov: 50, pace: 'calm' },

  // 11 Judge ruling + gavel slam (wide left 3/4 keeping all 3 actors unclipped)
  { frame: F_JUDGE_QUOTE, pos: [-1.68, 1.94, 6.18], lookAt: [0.0, 1.56, -0.28], fov: 50, pace: 'story', cut: true },
  { frame: F_UNFAIR_BLAME - 1, pos: [-1.22, 1.88, 5.95], lookAt: [0.0, 1.56, -0.28], fov: 50, pace: 'action' },

  // 12 Unfair + -50% blame cut overlay over live courtroom
  { frame: F_UNFAIR_BLAME, pos: [1.58, 1.92, 6.12], lookAt: [0.0, 1.54, -0.24], fov: 50, pace: 'calm', cut: true },
  { frame: F_PAYOUT_MGX - 1, pos: [1.18, 1.84, 5.88], lookAt: [0.0, 1.52, -0.22], fov: 50, pace: 'calm' },

  // 13 Payout MGX cutaway hold
  { frame: F_PAYOUT_MGX, pos: [-1.35, 1.84, 5.95], lookAt: [0.0, 1.48, -0.20], fov: 50, pace: 'calm', cut: true },
  { frame: F_PAYOFF - 1, pos: [-1.15, 1.80, 5.80], lookAt: [0.0, 1.48, -0.20], fov: 50, pace: 'calm' },

  // 14 Calm factory floor callback loop
  { frame: F_PAYOFF, pos: [-1.42, 1.62, 4.92], lookAt: [0.0, 1.28, -0.10], fov: 47, pace: 'calm', cut: true },
  { frame: TOTAL, pos: [-0.95, 1.56, 4.55], lookAt: [0.0, 1.26, -0.10], fov: 46, pace: 'calm' },
];

export const QA_CARDS: QaCardBox[] = [];

export const QA_ACTORS: QaActorEntry[] = [
  { id: 'luke', startFrame: F_HOOK, endFrame: F_SETUP - 1, position: [0.18, 0, 0.36], talk: false },
  { id: 'luke', startFrame: F_SETUP, endFrame: F_ALARM_EVAC - 1, position: lukeFactoryWalkPos, talk: false },
  { id: 'luke', startFrame: F_ALARM_EVAC, endFrame: F_CCTV_CHECK - 1, position: [-0.35, 0, 0.38], talk: false },
  { id: 'hr_officer', startFrame: F_CCTV_CHECK, endFrame: F_HR_QUOTE - 1, position: [0.72, 0, 0.56], talk: false },
  { id: 'luke', startFrame: F_CCTV_CHECK, endFrame: F_HR_QUOTE - 1, position: [-0.72, 0, 0.56], talk: false },
  { id: 'hr_officer', startFrame: F_HR_QUOTE, endFrame: F_TRIBUNAL_TURN - 1, position: [0.72, 0, 0.56], talk: (f) => isSpeaking(SPEAKER_SPANS, 'hr_officer', f) },
  { id: 'luke', startFrame: F_HR_QUOTE, endFrame: F_TRIBUNAL_TURN - 1, position: [-0.72, 0, 0.56], talk: false },
  { id: 'judge', startFrame: F_TRIBUNAL_TURN, endFrame: F_PAYOFF - 1, position: [0, 0.56, -1.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'judge', f) },
  { id: 'luke', startFrame: F_TRIBUNAL_TURN, endFrame: F_PAYOFF - 1, position: [-0.72, 0, 0.62], talk: false },
  { id: 'hr_officer', startFrame: F_TRIBUNAL_TURN, endFrame: F_PAYOFF - 1, position: [0.74, 0, 0.62], talk: false },
  { id: 'luke', startFrame: F_PAYOFF, endFrame: TOTAL, position: [0.18, 0, 0.36], talk: false },
];

export const QA_BEATS: QaShotBeat[] = [
  { id: '01_hook', startFrame: F_HOOK, endFrame: F_SETUP - 1, voSummary: 'Toilet vape halted Nestle factory yet worker got Rs.27 lakh', location: 'FactoryFloorSet + top overlay', visualAction: 'Vapor drifts past disabled toilet door, red alarm flashes halting conveyor, Rs.27L badge slams', hasStateChange: true, heroProps: ['FactoryFloorSet', 'AlarmBeacon'] },
  { id: '02_setup', startFrame: F_SETUP, endFrame: F_ALARM_EVAC - 1, voSummary: 'Luke Billings worked 11 clean years in Staffordshire plant', location: 'FactoryFloorSet', visualAction: 'Luke walks along running conveyor holding 2012-2023 clean record clipboard', hasStateChange: true, heroProps: ['FactoryFloorSet'] },
  { id: '03_alarm_evac', startFrame: F_ALARM_EVAC, endFrame: F_CCTV_CHECK - 1, voSummary: 'Oct 2023 disabled toilet alarm rang, staff evacuated, line stopped', location: 'FactoryFloorSet', visualAction: 'Alarm flashes red, 2 staff hustle past conveyor as line halts dead', hasStateChange: true, heroProps: ['FactoryFloorSet'] },
  { id: '04_cctv_check', startFrame: F_CCTV_CHECK, endFrame: F_DENIAL - 1, voSummary: 'CCTV check made company suspect Luke vaped', location: 'HrRoomSet', visualAction: 'HR officer points at CCTV CAM 04 wall monitor while Luke listens tense', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '05_denial', startFrame: F_DENIAL, endFrame: F_HR_PIVOT - 1, voSummary: 'Luke denied then admitted occasional weekend use at home', location: 'HrRoomSet', visualAction: 'Luke raises open palms denying calmly, then lowers shoulders slightly', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '06_hr_pivot', startFrame: F_HR_PIVOT, endFrame: F_COMPARATOR - 1, voSummary: 'Real twist flipped in HR room', location: 'HrRoomSet', visualAction: 'HR officer pulls comparator folder squarely forward on desk', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '07_comparator_mgx', startFrame: F_COMPARATOR, endFrame: F_HR_QUOTE - 1, voSummary: 'Colleague put bag in fire hose cabinet, apologized, got warning', location: 'HrRoomSet + MGX editorial_dark cutaway', visualAction: 'split_contrast slams Fire-Hose Bag WARNING vs Toilet Vape FIRED', hasStateChange: true, heroProps: ['MGX split_contrast'] },
  { id: '08_hr_quote', startFrame: F_HR_QUOTE, endFrame: F_TRIBUNAL_TURN - 1, voSummary: 'HR admitted if Luke apologized they would not fire him', location: 'HrRoomSet', visualAction: 'Lip-synced HR officer leans forward gesturing over folder; Luke stays composed', hasStateChange: true, heroProps: ['HrRoomSet'] },
  { id: '09_tribunal_turn', startFrame: F_TRIBUNAL_TURN, endFrame: F_RULEBOOK_GAP - 1, voSummary: 'Issue turned against Nestle in UK tribunal', location: 'UkTribunalSet', visualAction: 'Elevated judge turns policy page facing Luke and stunned HR officer', hasStateChange: true, heroProps: ['UkTribunalSet'] },
  { id: '10_rulebook_gap', startFrame: F_RULEBOOK_GAP, endFrame: F_JUDGE_QUOTE - 1, voSummary: 'Rulebook lacked clear gross misconduct rule for toilet vaping', location: 'UkTribunalSet', visualAction: 'Bound company rulebook opens onto blank highlighted page', hasStateChange: true, heroProps: ['RulebookProp'] },
  { id: '11_judge_quote', startFrame: F_JUDGE_QUOTE, endFrame: F_UNFAIR_BLAME - 1, voSummary: 'Judge ruled not apologizing is not gross misconduct', location: 'UkTribunalSet', visualAction: 'Elevated judge slams oak gavel onto sounding block as HR officer recoils', hasStateChange: true, heroProps: ['UkTribunalSet'] },
  { id: '12_unfair_blame', startFrame: F_UNFAIR_BLAME, endFrame: F_PAYOUT_MGX - 1, voSummary: 'Firing unfair yet payout halved 50% for equal blame', location: 'UkTribunalSet + top overlay', visualAction: 'Live tribunal reaction under compact paper_cream -50% BLAME CUT pill', hasStateChange: true, heroProps: ['UkTribunalSet'] },
  { id: '13_payout_mgx', startFrame: F_PAYOUT_MGX, endFrame: F_PAYOFF - 1, voSummary: 'After 50% cut Luke received £22,216 (~Rs.27 lakh)', location: 'MGX blueprint_cyan cutaway', visualAction: 'ratio_compare slices £44,433 bar in half down to final £22,216 / Rs.27L', hasStateChange: true, heroProps: ['MGX ratio_compare'] },
  { id: '14_payoff', startFrame: F_PAYOFF, endFrame: TOTAL, voSummary: 'Incomplete rulebook costs more than worker mistake', location: 'FactoryFloorSet', visualAction: 'Match-cut back to quiet factory floor; open blank rulebook rests on halted conveyor', hasStateChange: true, heroProps: ['FactoryFloorSet', 'RulebookProp'] },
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
