// PURE v5.0 Stage + SCENE_QA + 18-Move Camera Choreography for 12_waiter_nicely_v5
// Zero legacy CartP/CarP/MeterP/Things imports. Exact frame sync locked to timeline.ts.
import { TOTAL, shotAt, isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type {
  SplineSceneQaManifest,
  QaCardBox,
  QaActorEntry,
  QaShotBeat,
} from '../../engine/check/check_spline_scene';
import { buildCameraIntent, type CameraKeyframe, type RoomBounds } from '../../engine/world360';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

// Sub-beat frame boundaries locked verbatim to voiceover + STORYBOARD.md
export const F_HOOK_A = 0;
export const F_HOOK_B = 88;
export const F_HOOK_C = 175;
export const F_HOOK_C_CUT = 190;

export const F_SETUP_A = S.setup; // 283
export const F_SETUP_B = 374;
export const F_SETUP_C = 425;

export const F_NO_RECORDS = S.no_records; // 502
export const F_HOLIDAY_A = S.holiday_ask; // 602
export const F_HOLIDAY_B = 706;

export const F_DISHES_A = S.dishes_shift; // 750
export const F_DISHES_B = 826;
export const F_SHOUT = S.manager_shout; // 946

export const F_WAITER_A = S.waiter_quote; // 1039
export const F_WAITER_B = 1098;
export const F_MANAGER_A = S.manager_quote; // 1157
export const F_MANAGER_B = 1219;

export const F_TAUNT = S.taunt; // 1260
export const F_EXIT_A = S.tribunal_walk; // 1372
export const F_EXIT_B = 1435;

export const F_LIE_A = S.court_lie; // 1523
export const F_LIE_B = 1606;

export const F_JUDGE_A = S.judge_expose; // 1700
export const F_JUDGE_B = 1775;
export const F_JUDGE_C = 1877;
export const F_JUDGE_D = 1999;

export const F_PEN_A = S.penalties_list; // 2071
export const F_PEN_B = 2126;
export const F_PEN_C = 2218;
export const F_PEN_D = 2306;
export const F_PEN_E = 2386;
export const F_PEN_F = 2457;

export const F_TOTAL_A = S.total_bill; // 2543
export const F_TOTAL_B = 2635;

export const F_END_A = S.ending; // 2679
export const F_END_B = 2734;

export const ROOM_BOUNDS: RoomBounds = {
  minX: -4.6,
  maxX: 4.6,
  minY: 0.72,
  maxY: 4.2,
  minZ: -2.6,
  maxZ: 6.4,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

export const asifWalkPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_DISHES_A) / (F_DISHES_B - F_DISHES_A));
  return [lerp(-0.98, -0.24, t), 0, lerp(0.58, 0.36, t)];
};

export const asifExitPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_EXIT_A) / (F_EXIT_B - F_EXIT_A));
  return [lerp(-0.48, 0.38, t), 0, lerp(0.45, -0.35, t)];
};

/** 18-move motivated camera choreography (zero frontal lock streaks, DOLLY_ZOOM_VERTIGO = 1x). */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 01a Hook confront (sweeping low 3/4 orbit pullback)
  { frame: F_HOOK_A, pos: [-1.32, 1.46, 4.72], lookAt: [0.02, 1.28, 0.30], fov: 45, pace: 'action', cut: true },
  { frame: F_HOOK_B - 1, pos: [1.22, 1.76, 5.18], lookAt: [0.02, 1.28, 0.30], fov: 45, pace: 'story' },
  // 01b Hook line (left 3/4 OTS push keeping both stout boss & slim waiter unclipped)
  { frame: F_HOOK_B, pos: [-1.48, 1.54, 4.98], lookAt: [0.04, 1.24, 0.34], fov: 46, pace: 'calm', cut: true },
  { frame: F_HOOK_C - 1, pos: [-1.18, 1.50, 4.62], lookAt: [0.04, 1.24, 0.34], fov: 45, pace: 'calm' },
  // 01c Punch-in bridge to noir_amber £7,185 cutaway
  ...buildCameraIntent({ intent: 'RACK_PUSH_PUNCHIN', triggerFrame: F_HOOK_C, durationFrames: F_SETUP_A - F_HOOK_C - 1, target: [0.8, 1.0, -0.2], side: 'right', cut: true, leadFrames: 0 }),

  // 02a Dunblane Scotland restaurant exterior
  ...buildCameraIntent({ intent: 'CONTEXT_HIGH_WIDE', triggerFrame: F_SETUP_A, durationFrames: F_SETUP_B - F_SETUP_A - 1, target: [0, 1.45, -1.0], cut: true, leadFrames: 0 }),
  // 02b Asif wiping pass under timeline overlay
  ...buildCameraIntent({ intent: 'PENDULUM_PARALLAX_GLIDE', triggerFrame: F_SETUP_B, durationFrames: F_NO_RECORDS - F_SETUP_B - 1, target: [-0.1, 1.18, 0.3], cut: true, leadFrames: 0 }),

  // 03 Empty binder macro top-down
  ...buildCameraIntent({ intent: 'MACRO_TOPDOWN_DESK', triggerFrame: F_NO_RECORDS, durationFrames: F_HOLIDAY_A - F_NO_RECORDS - 1, target: [0, 1.0, 0.05], side: 'right', cut: true, leadFrames: 0 }),

  // 04a Holiday ask notebook slide
  { frame: F_HOLIDAY_A, pos: [-0.96, 1.54, 4.88], lookAt: [0.02, 1.25, 0.30], fov: 45, pace: 'calm', cut: true },
  { frame: F_HOLIDAY_B - 1, pos: [0.76, 1.50, 4.58], lookAt: [0.02, 1.25, 0.30], fov: 44, pace: 'calm' },
  // 04b Mood poisons (subtle Dutch tilt)
  { frame: F_HOLIDAY_B, pos: [-0.98, 1.52, 4.88], lookAt: [0.04, 1.25, 0.32], fov: 46, roll: 0, pace: 'story', cut: true },
  { frame: F_DISHES_A - 1, pos: [-0.74, 1.48, 4.46], lookAt: [0.04, 1.25, 0.32], fov: 44, roll: -0.068, pace: 'calm' },

  // 05a Aug 2025 real walking shift with dirty plates
  { frame: F_DISHES_A, pos: [1.48, 1.58, 4.78], lookAt: [-0.62, 1.22, 0.45], fov: 44, pace: 'story', cut: true },
  { frame: F_DISHES_B - 1, pos: [1.18, 1.54, 4.35], lookAt: [-0.28, 1.22, 0.36], fov: 43, pace: 'story' },
  // 05b Grounded plate carry + creeping boss shadow
  { frame: F_DISHES_B, pos: [0.95, 1.48, 4.45], lookAt: [-0.12, 1.22, 0.22], fov: 44, pace: 'calm', cut: true },
  { frame: F_SHOUT - 1, pos: [0.68, 1.42, 3.96], lookAt: [-0.08, 1.22, 0.14], fov: 42, pace: 'calm' },

  // 06 Manager shout + stirring cooks snap-freezing
  { frame: F_SHOUT, pos: [-0.92, 1.58, 5.05], lookAt: [0.14, 1.25, 0.12], fov: 46, pace: 'action', cut: true },
  { frame: F_SHOUT + 28, pos: [0.80, 1.58, 4.62], lookAt: [0.14, 1.25, 0.18], fov: 45, pace: 'action' },
  { frame: F_WAITER_A - 1, pos: [0.58, 1.52, 4.38], lookAt: [0.08, 1.25, 0.20], fov: 44, pace: 'calm' },

  // 07a Waiter calm (reverse OTS)
  ...buildCameraIntent({ intent: 'DIALOGUE_2SHOT_TO_OTS', triggerFrame: F_WAITER_A, durationFrames: F_WAITER_B - F_WAITER_A - 1, target: [-0.25, 1.05, 0.25], side: 'right', cut: true, leadFrames: 0 }),
  // 07b Waiter calm quote lip-sync (slightly pulled lower so calm open palm sits above caption band)
  { frame: F_WAITER_B, pos: [0.58, 1.56, 4.45], lookAt: [-0.28, 1.06, 0.34], fov: 46, pace: 'calm', cut: true },
  { frame: F_MANAGER_A - 1, pos: [-0.46, 1.54, 4.30], lookAt: [-0.28, 1.06, 0.34], fov: 45, pace: 'calm' },

  // 08a Manager explodes (low-angle power)
  ...buildCameraIntent({ intent: 'LOW_ANGLE_POWER', triggerFrame: F_MANAGER_A, durationFrames: F_MANAGER_B - F_MANAGER_A - 1, target: [0.2, 1.08, 0.2], side: 'left', cut: true, leadFrames: 0 }),
  // 08b Manager quote "You have to go!" (1x ONLY DOLLY_ZOOM_VERTIGO focused cleanly on Singh!)
  ...buildCameraIntent({ intent: 'DOLLY_ZOOM_VERTIGO', triggerFrame: F_MANAGER_B, durationFrames: F_TAUNT - F_MANAGER_B - 1, target: [0.28, 1.2, 0.24], side: 'right', cut: true, leadFrames: 0 }),

  // 09 Taunt + folded apron
  { frame: F_TAUNT, pos: [0.78, 1.48, 4.58], lookAt: [0.02, 1.25, 0.30], fov: 45, pace: 'action', cut: true },
  { frame: F_EXIT_A - 1, pos: [-1.18, 1.82, 5.28], lookAt: [0.02, 1.22, 0.25], fov: 46, pace: 'action' },

  // 10a Exit to wet Scottish dusk alley
  ...buildCameraIntent({ intent: 'SIDE_TRACK_WALK', triggerFrame: F_EXIT_A, durationFrames: F_EXIT_B - F_EXIT_A - 1, target: [0, 1.1, 0.2], side: 'left', cut: true, leadFrames: 0 }),
  // 10b Tribunal arrival (crane boom reveal fitting full cast & plaque)
  { frame: F_EXIT_B, pos: [0.92, 1.62, 5.82], lookAt: [0, 1.50, -0.30], fov: 48, pace: 'story', cut: true },
  { frame: F_LIE_A - 1, pos: [0.68, 2.36, 5.95], lookAt: [0, 1.46, -0.30], fov: 48, pace: 'story' },

  // 11a Court lie (angled push keeping all 4 courtroom actors readable)
  { frame: F_LIE_A, pos: [-1.05, 1.64, 5.70], lookAt: [0.0, 1.34, 0.30], fov: 48, pace: 'action', cut: true },
  { frame: F_JUDGE_A - 1, pos: [-0.62, 1.58, 5.25], lookAt: [0.02, 1.34, 0.30], fov: 47, pace: 'action' },

  // 12a Judge gavel slam (strong angled right 3/4 breaking frontal streak + unclipped Abbas/Singh)
  { frame: F_JUDGE_A, pos: [1.68, 2.04, 5.85], lookAt: [0, 1.56, -0.25], fov: 49, pace: 'story', cut: true },
  { frame: F_JUDGE_B - 1, pos: [1.28, 1.94, 5.72], lookAt: [0, 1.58, -0.30], fov: 48, pace: 'calm' },
  // 12b Archive box opens (wide enough for ALL 4 courtroom actors inside 9:16 safe bounds!)
  { frame: F_JUDGE_B, pos: [-0.95, 2.22, 5.75], lookAt: [0.02, 1.48, -0.20], fov: 48, pace: 'action', cut: true },
  { frame: F_JUDGE_D - 1, pos: [-0.58, 2.02, 5.52], lookAt: [0.02, 1.48, -0.20], fov: 48, pace: 'story' },
  // 12d Boss slumps defeated (unclipped 4-person courtroom)
  { frame: F_JUDGE_D, pos: [1.50, 1.88, 5.80], lookAt: [0.0, 1.48, -0.20], fov: 49, roll: 0, pace: 'story', cut: true },
  { frame: F_PEN_A - 1, pos: [1.14, 1.82, 5.75], lookAt: [0.0, 1.48, -0.22], fov: 48, roll: 0.05, pace: 'calm' },

  // 13a-13f Live courtroom held on clean 3/4 angles (never sweeping flat through x=0!) keeping all 4 actors inside 9:16 frame
  { frame: F_PEN_A, pos: [-1.75, 1.86, 6.08], lookAt: [-0.04, 1.92, -0.20], fov: 50, pace: 'story', cut: true },
  { frame: F_PEN_D - 1, pos: [-1.42, 1.80, 5.85], lookAt: [-0.04, 1.92, -0.20], fov: 49, pace: 'calm' },
  { frame: F_PEN_D, pos: [1.55, 1.82, 5.95], lookAt: [0.02, 1.90, -0.20], fov: 49, pace: 'calm', cut: true },
  { frame: F_TOTAL_B - 1, pos: [1.28, 1.78, 5.80], lookAt: [0.02, 1.90, -0.20], fov: 49, pace: 'story' },

  // 14b Brass seal macro close-up
  ...buildCameraIntent({ intent: 'PROP_MACRO_CU', triggerFrame: F_TOTAL_B, durationFrames: F_END_A - F_TOTAL_B - 1, target: [0.22, 0.15, 0.3], cut: true, leadFrames: 0 }),

  // 15a Seal -> lone dirty curry plate match-cut
  { frame: F_END_A, pos: [0.52, 1.98, 1.45], lookAt: [-0.22, 0.96, -0.18], fov: 38, pace: 'action', cut: true },
  { frame: F_END_B - 1, pos: [0.32, 1.78, 1.18], lookAt: [-0.22, 0.96, -0.18], fov: 36, pace: 'calm' },
  // 15b Karmic calm ending + crimson-wax envelope payoff
  { frame: F_END_B, pos: [0.42, 1.92, 1.65], lookAt: [0.02, 0.96, -0.16], fov: 40, pace: 'calm', cut: true },
  { frame: TOTAL, pos: [-0.28, 2.12, 2.05], lookAt: [0.0, 0.96, -0.16], fov: 42, pace: 'calm' },
];

export const QA_CARDS: QaCardBox[] = [];

export const QA_ACTORS: QaActorEntry[] = [
  { id: 'abbas', startFrame: F_HOOK_A, endFrame: F_HOOK_C - 1, position: [-0.42, 0, 0.38], talk: (f) => isSpeaking(SPEAKER_SPANS, 'abbas', f) },
  { id: 'singh', startFrame: F_HOOK_A, endFrame: F_HOOK_C - 1, position: [0.46, 0, 0.32], talk: (f) => isSpeaking(SPEAKER_SPANS, 'singh', f) },
  { id: 'abbas', startFrame: F_SETUP_B, endFrame: F_SETUP_C - 1, position: [-0.15, 0, 0.32], talk: false },
  { id: 'abbas', startFrame: F_HOLIDAY_A, endFrame: F_DISHES_A - 1, position: [-0.45, 0, 0.35], talk: false },
  { id: 'singh', startFrame: F_HOLIDAY_A, endFrame: F_DISHES_A - 1, position: [0.48, 0, 0.30], talk: false },
  { id: 'abbas', startFrame: F_DISHES_A, endFrame: F_SHOUT - 1, position: asifWalkPos, talk: false },
  { id: 'singh', startFrame: F_SHOUT, endFrame: F_WAITER_A - 1, position: [0.42, 0, 0.30], talk: false },
  { id: 'abbas', startFrame: F_WAITER_A, endFrame: F_MANAGER_A - 1, position: [-0.32, 0, 0.35], talk: (f) => isSpeaking(SPEAKER_SPANS, 'abbas', f) },
  { id: 'singh', startFrame: F_MANAGER_A, endFrame: F_TAUNT - 1, position: [0.22, 0, 0.30], talk: (f) => isSpeaking(SPEAKER_SPANS, 'singh', f) },
  { id: 'abbas', startFrame: F_TAUNT, endFrame: F_EXIT_A - 1, position: [-0.42, 0, 0.35], talk: false },
  { id: 'singh', startFrame: F_TAUNT, endFrame: F_EXIT_A - 1, position: [0.48, 0, 0.30], talk: false },
  { id: 'abbas', startFrame: F_EXIT_A, endFrame: F_EXIT_B - 1, position: asifExitPos, talk: false },
  { id: 'judge', startFrame: F_EXIT_B, endFrame: F_TOTAL_A - 1, position: [0, 0.56, -1.25], talk: false },
  { id: 'abbas', startFrame: F_EXIT_B, endFrame: F_TOTAL_A - 1, position: [-0.72, 0, 0.66], talk: false },
  { id: 'singh', startFrame: F_EXIT_B, endFrame: F_TOTAL_A - 1, position: [0.72, 0, 0.66], talk: false },
];

export const QA_BEATS: QaShotBeat[] = [
  { id: '01_hook', startFrame: F_HOOK_A, endFrame: F_SETUP_A - 1, voSummary: 'Waiter said achhe se boliye; cost boss £7,185', location: 'KitchenPassSet + MGX noir_amber', visualAction: 'Dirty plates wobble on steel pass as stout manager slams counter -> £7,185 amber counter', hasStateChange: true, heroProps: ['CurryPlateStack', 'MGX stat_counter'] },
  { id: '02_setup', startFrame: F_SETUP_A, endFrame: F_NO_RECORDS - 1, voSummary: 'Scotland Indian restaurant, 54-yr Asif Abbas, ~3 yrs worked', location: 'IndiaGateFacadeSet + MGX paper_cream', visualAction: 'Asif walks across cobbled facade -> wipes steel pass with FK arm arc -> 2022-2025 timeline', hasStateChange: true, heroProps: ['IndiaGateFacadeSet', 'MGX timeline_span'] },
  { id: '03_no_records', startFrame: F_NO_RECORDS, endFrame: F_HOLIDAY_A - 1, voSummary: 'No written contract, no salary slip', location: 'EmptyBinderDeskSet', visualAction: 'HR ring-binder flips open revealing empty CONTRACT & PAYSLIPS sleeves', hasStateChange: true, heroProps: ['EmptyBinderDeskSet'] },
  { id: '04_holiday_ask', startFrame: F_HOLIDAY_A, endFrame: F_DISHES_A - 1, voSummary: 'Asked unpaid holiday pay, mood poisoned', location: 'KitchenPassSet', visualAction: 'Asif slides notebook -> stout manager waves dismissively & shakes head', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '05_dishes_shift', startFrame: F_DISHES_A, endFrame: F_SHOUT - 1, voSummary: 'Aug 2025 routine dirty plates into kitchen', location: 'KitchenPassSet', visualAction: 'Asif walks forward then holds grounded dirty plate stack as dark shadow creeps behind', hasStateChange: true, heroProps: ['CurryPlateStack', 'KitchenPassSet'] },
  { id: '06_manager_shout', startFrame: F_SHOUT, endFrame: F_WAITER_A - 1, voSummary: 'Manager shouted publicly in front of staff', location: 'KitchenPassSet', visualAction: 'Cooks stir pots with FK swirl then snap-freeze shocked on exact 32.20s counter slam', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '07_waiter_quote', startFrame: F_WAITER_A, endFrame: F_MANAGER_A - 1, voSummary: 'Asif calmly said thoda achhe se boliye', location: 'KitchenPassSet', visualAction: 'Calm open-palm FK gesture with composed nod synced to WAITER lip-sync', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '08_manager_quote', startFrame: F_MANAGER_A, endFrame: F_TAUNT - 1, voSummary: 'Manager shouted You have to go!', location: 'KitchenPassSet', visualAction: 'One-shot palm slam -> furious lean-forward point on DOLLY_ZOOM_VERTIGO', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '09_taunt', startFrame: F_TAUNT, endFrame: F_EXIT_A - 1, voSummary: 'Taunted why are you still standing here?', location: 'KitchenPassSet', visualAction: 'Asif unties apron with two-hand FK fold while smug boss tilts head dismissively', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '10_tribunal_walk', startFrame: F_EXIT_A, endFrame: F_LIE_A - 1, voSummary: 'Walked out calmly straight to Employment Tribunal', location: 'AlleyExitDoorSet -> ScottishTribunalCourtSet', visualAction: 'Swings heavy steel door into Scottish dusk -> crane reveal of full 4-person courtroom', hasStateChange: true, heroProps: ['AlleyExitDoorSet', 'ScottishTribunalCourtSet'] },
  { id: '11_court_lie', startFrame: F_LIE_A, endFrame: F_JUDGE_A - 1, voSummary: 'Restaurant lied claiming he walked out', location: 'ScottishTribunalCourtSet + MGX editorial_dark', visualAction: 'Boss leans forward presenting excuse; Judge tilts skeptically -> LIE EXPOSED split', hasStateChange: true, heroProps: ['MGX split_contrast'] },
  { id: '12_judge_expose', startFrame: F_JUDGE_A, endFrame: F_PEN_A - 1, voSummary: 'Judge rejected lie, records revealed 3 breaches', location: 'ScottishTribunalCourtSet + MGX blueprint_cyan', visualAction: 'One-shot gavel slam at 58.33s -> 4-person archive box handover -> 3 breaches -> boss slump', hasStateChange: true, heroProps: ['ScottishTribunalCourtSet', 'MGX step_flow'] },
  { id: '13_penalties_list', startFrame: F_PEN_A, endFrame: F_TOTAL_A - 1, voSummary: '5 penalties totaling exact £7,185.46', location: 'ScottishTribunalCourtSet + MGX 4-theme rotation', visualAction: 'All 4 courtroom actors react live beneath compact exact-pence overlay cards', hasStateChange: true, heroProps: ['MGX ratio_compare', 'MGX stat_counter'] },
  { id: '14_total_bill', startFrame: F_TOTAL_A, endFrame: F_END_A - 1, voSummary: 'Total bill £7,185.46', location: 'MGX noir_amber + FinalSealDeskSet', visualAction: 'noir_amber £7,185.46 counter slams -> brass seal stamps .46 corner', hasStateChange: true, heroProps: ['FinalSealDeskSet', 'MGX stat_counter'] },
  { id: '15_ending', startFrame: F_END_A, endFrame: TOTAL, voSummary: 'One plate anger, boss paid full bill', location: 'LonePlateEndingSet', visualAction: 'Match-cut onto lone dirty curry plate beside sliding crimson-wax £7,185.46 envelope', hasStateChange: true, heroProps: ['LonePlateEndingSet', 'CurryPlateStack'] },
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
    clock: 11 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    shotLf: s.lf,
  };
}
