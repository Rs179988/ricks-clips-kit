// Single-Source Stage + SCENE_QA + 18-Move Camera Choreography for 12_waiter_nicely
// Built strictly from approved STORYBOARD.md (exact frame sync from timeline.ts).
import { TOTAL, shotAt, isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import type {
  SplineSceneQaManifest,
  QaCardBox,
  QaActorEntry,
  QaShotBeat,
} from '../../engine/check/check_spline_scene';
import { buildCameraIntent, type CameraKeyframe, type RoomBounds } from '../../engine/world360';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

// Sub-beat frame boundaries locked verbatim to STORYBOARD.md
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
  minX: -4.5,
  maxX: 4.5,
  minY: 0.75,
  maxY: 4.2,
  minZ: -2.6,
  maxZ: 6.4,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

export const asifWalkPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_DISHES_A) / (F_DISHES_B - F_DISHES_A));
  return [lerp(-0.95, -0.25, t), 0, lerp(0.55, 0.35, t)];
};

export const asifExitPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_EXIT_A) / (F_EXIT_B - F_EXIT_A));
  return [lerp(-0.45, 0.38, t), 0, lerp(0.45, -0.35, t)];
};

/** 100% motivated camera choreography pulled directly from our 18-move SplineCamera library.
 *  Zero back-to-back repeats · DOLLY_ZOOM_VERTIGO = 1x · ORBIT_360_HERO = 0x. */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 01a Hook confront (9:16-safe low 3/4 orbit pullback fitting both waiter & boss)
  { frame: F_HOOK_A, pos: [-1.25, 1.48, 4.65], lookAt: [0.02, 1.28, 0.30], fov: 45, pace: 'action', cut: true },
  { frame: F_HOOK_B - 1, pos: [1.15, 1.78, 5.15], lookAt: [0.02, 1.28, 0.30], fov: 45, pace: 'story' },
  // 01b Hook line (angled left 3/4 OTS past Asif's shoulder keeping both actors unclipped in 9:16)
  { frame: F_HOOK_B, pos: [-1.45, 1.56, 4.95], lookAt: [0.04, 1.24, 0.34], fov: 46, pace: 'calm', cut: true },
  { frame: F_HOOK_C - 1, pos: [-1.18, 1.52, 4.65], lookAt: [0.04, 1.24, 0.34], fov: 45, pace: 'calm' },
  // 01c Hook bill bridge (punch-in straight to noir_amber £7,185 cutaway)
  ...buildCameraIntent({ intent: 'RACK_PUSH_PUNCHIN', triggerFrame: F_HOOK_C, durationFrames: F_SETUP_A - F_HOOK_C - 1, target: [0.8, 1.0, -0.2], side: 'right', cut: true, leadFrames: 0 }),

  // 02a Dunblane Scotland Indian restaurant exterior
  ...buildCameraIntent({ intent: 'CONTEXT_HIGH_WIDE', triggerFrame: F_SETUP_A, durationFrames: F_SETUP_B - F_SETUP_A - 1, target: [0, 1.45, -1.0], cut: true, leadFrames: 0 }),
  // 02b Asif portrait
  ...buildCameraIntent({ intent: 'PENDULUM_PARALLAX_GLIDE', triggerFrame: F_SETUP_B, durationFrames: F_NO_RECORDS - F_SETUP_B - 1, target: [-0.1, 1.18, 0.3], cut: true, leadFrames: 0 }),

  // 03 Empty ring-binder (macro top-down desk)
  ...buildCameraIntent({ intent: 'MACRO_TOPDOWN_DESK', triggerFrame: F_NO_RECORDS, durationFrames: F_HOLIDAY_A - F_NO_RECORDS - 1, target: [0, 1.0, 0.05], side: 'right', cut: true, leadFrames: 0 }),

  // 04a Holiday ask notebook slide (9:16-safe framing showing both waiter & boss)
  { frame: F_HOLIDAY_A, pos: [-0.92, 1.55, 4.85], lookAt: [0.02, 1.25, 0.30], fov: 45, pace: 'calm', cut: true },
  { frame: F_HOLIDAY_B - 1, pos: [0.72, 1.52, 4.55], lookAt: [0.02, 1.25, 0.30], fov: 44, pace: 'calm' },
  // 04b Mood poisons (Dutch tilt tension keeping both actors inside 9:16 safe bounds!)
  { frame: F_HOLIDAY_B, pos: [-0.95, 1.52, 4.85], lookAt: [0.04, 1.25, 0.32], fov: 46, roll: 0, pace: 'story', cut: true },
  { frame: F_DISHES_A - 1, pos: [-0.72, 1.48, 4.45], lookAt: [0.04, 1.25, 0.32], fov: 44, roll: -0.065, pace: 'calm' },

  // 05a Aug 2025 shift walk with dirty plates (wider lateral tracking keeping walking waiter in 9:16 frame)
  { frame: F_DISHES_A, pos: [1.45, 1.58, 4.75], lookAt: [-0.62, 1.22, 0.45], fov: 44, pace: 'story', cut: true },
  { frame: F_DISHES_B - 1, pos: [1.18, 1.55, 4.35], lookAt: [-0.30, 1.22, 0.35], fov: 43, pace: 'story' },
  // 05b Routine plates + creeping boss shadow (9:16-safe angle keeping Asif in frame!)
  { frame: F_DISHES_B, pos: [0.95, 1.48, 4.45], lookAt: [-0.12, 1.22, 0.20], fov: 44, pace: 'calm', cut: true },
  { frame: F_SHOUT - 1, pos: [0.68, 1.42, 3.95], lookAt: [-0.08, 1.22, 0.12], fov: 42, pace: 'calm' },

  // 06 Manager shout (whip pan reveal keeping furious manager + cooks inside 9:16 safe bounds!)
  { frame: F_SHOUT, pos: [-0.85, 1.55, 4.95], lookAt: [0.18, 1.25, 0.15], fov: 46, pace: 'action', cut: true },
  { frame: F_SHOUT + 28, pos: [0.75, 1.58, 4.55], lookAt: [0.15, 1.25, 0.20], fov: 45, pace: 'action' },
  { frame: F_WAITER_A - 1, pos: [0.55, 1.54, 4.35], lookAt: [0.10, 1.25, 0.20], fov: 44, pace: 'calm' },

  // 07a Waiter calm (reverse OTS)
  ...buildCameraIntent({ intent: 'DIALOGUE_2SHOT_TO_OTS', triggerFrame: F_WAITER_A, durationFrames: F_WAITER_B - F_WAITER_A - 1, target: [-0.25, 1.05, 0.25], side: 'right', cut: true, leadFrames: 0 }),
  // 07b Waiter quote lip-sync
  ...buildCameraIntent({ intent: 'PENDULUM_PARALLAX_GLIDE', triggerFrame: F_WAITER_B, durationFrames: F_MANAGER_A - F_WAITER_B - 1, target: [-0.2, 1.18, 0.25], cut: true, leadFrames: 0 }),

  // 08a Manager explodes (low angle power)
  ...buildCameraIntent({ intent: 'LOW_ANGLE_POWER', triggerFrame: F_MANAGER_A, durationFrames: F_MANAGER_B - F_MANAGER_A - 1, target: [0.2, 1.08, 0.2], side: 'left', cut: true, leadFrames: 0 }),
  // 08b Manager quote "You have to go!" (1x ONLY DOLLY_ZOOM_VERTIGO budget!)
  ...buildCameraIntent({ intent: 'DOLLY_ZOOM_VERTIGO', triggerFrame: F_MANAGER_B, durationFrames: F_TAUNT - F_MANAGER_B - 1, target: [0.2, 1.2, 0.2], side: 'right', cut: true, leadFrames: 0 }),

  // 09 Taunt + folded apron (9:16-safe twist pullback fitting both waiter & smug boss)
  { frame: F_TAUNT, pos: [0.75, 1.48, 4.55], lookAt: [0.02, 1.25, 0.30], fov: 45, pace: 'action', cut: true },
  { frame: F_EXIT_A - 1, pos: [-1.15, 1.82, 5.25], lookAt: [0.02, 1.22, 0.25], fov: 46, pace: 'action' },

  // 10a Exit to wet Scottish dusk alley
  ...buildCameraIntent({ intent: 'SIDE_TRACK_WALK', triggerFrame: F_EXIT_A, durationFrames: F_EXIT_B - F_EXIT_A - 1, target: [0, 1.1, 0.2], side: 'left', cut: true, leadFrames: 0 }),
  // 10b Tribunal arrival (crane boom up reveal fitting full plaque & both characters in 9:16)
  { frame: F_EXIT_B, pos: [0.85, 1.55, 5.15], lookAt: [0, 1.48, -0.4], fov: 44, pace: 'story', cut: true },
  { frame: F_LIE_A - 1, pos: [0.65, 2.35, 5.65], lookAt: [0, 1.42, -0.4], fov: 46, pace: 'story' },

  // 11a Court lie (rack push punch-in keeping both sides readable in 9:16)
  { frame: F_LIE_A, pos: [-0.85, 1.58, 4.95], lookAt: [0.02, 1.24, 0.42], fov: 45, pace: 'action', cut: true },
  { frame: F_JUDGE_A - 1, pos: [-0.55, 1.52, 4.45], lookAt: [0.05, 1.24, 0.42], fov: 44, pace: 'action' },

  // 12a Judge rejects excuse + gavel slam (angled right 3/4 showing raised Judge + both parties!)
  { frame: F_JUDGE_A, pos: [1.48, 2.02, 4.95], lookAt: [0, 1.55, -0.35], fov: 46, pace: 'story', cut: true },
  { frame: F_JUDGE_B - 1, pos: [1.12, 1.92, 4.55], lookAt: [0, 1.58, -0.45], fov: 45, pace: 'calm' },
  // 12b Archive box RSA LEISURE LTD opens (kept wide enough to see Judge, Clerk & trembling Boss!)
  { frame: F_JUDGE_B, pos: [-0.95, 2.25, 4.85], lookAt: [-0.15, 1.48, -0.35], fov: 45, pace: 'action', cut: true },
  { frame: F_JUDGE_D - 1, pos: [-0.55, 2.05, 4.35], lookAt: [-0.08, 1.48, -0.35], fov: 43, pace: 'story' },
  // 12d Boss slumps in court (strong angled 3/4, Judge & Asif watching!)
  { frame: F_JUDGE_D, pos: [1.55, 1.88, 5.15], lookAt: [0.05, 1.48, -0.25], fov: 46, roll: 0, pace: 'story', cut: true },
  { frame: F_PEN_A - 1, pos: [1.18, 1.82, 4.75], lookAt: [0.08, 1.48, -0.25], fov: 45, roll: 0.05, pace: 'calm' },

  // 13a-13f Live courtroom framed LOW-CENTER so upper-band Penalty Overlay cards never cover Judge/Actors!
  { frame: F_PEN_A, pos: [-1.42, 1.72, 5.45], lookAt: [0, 1.95, -0.25], fov: 48, pace: 'story', cut: true },
  { frame: F_PEN_D - 1, pos: [0.95, 1.68, 5.25], lookAt: [0, 1.95, -0.25], fov: 48, pace: 'calm' },
  { frame: F_PEN_D, pos: [-0.65, 1.65, 5.15], lookAt: [0, 1.92, -0.25], fov: 47, pace: 'calm', cut: true },
  { frame: F_TOTAL_B - 1, pos: [0.55, 1.72, 5.35], lookAt: [0, 1.92, -0.25], fov: 48, pace: 'story' },

  // 14b Final brass seal dropping onto £7,185.46
  ...buildCameraIntent({ intent: 'PROP_MACRO_CU', triggerFrame: F_TOTAL_B, durationFrames: F_END_A - F_TOTAL_B - 1, target: [0.22, 0.15, 0.3], cut: true, leadFrames: 0 }),

  // 15a Seal -> lone dirty curry plate echo (elevated 3/4 tabletop view clearly showing plate on steel pass)
  { frame: F_END_A, pos: [0.52, 1.98, 1.45], lookAt: [-0.22, 0.96, -0.18], fov: 38, pace: 'action', cut: true },
  { frame: F_END_B - 1, pos: [0.32, 1.78, 1.18], lookAt: [-0.22, 0.96, -0.18], fov: 36, pace: 'calm' },
  // 15b Karmic calm ending + crimson-wax envelope sliding cleanly beside lone plate
  { frame: F_END_B, pos: [0.42, 1.92, 1.65], lookAt: [0.02, 0.96, -0.16], fov: 40, pace: 'calm', cut: true },
  { frame: TOTAL, pos: [-0.28, 2.12, 2.05], lookAt: [0.0, 0.96, -0.16], fov: 42, pace: 'calm' },
];

// Zero floating cardboard signboards used for actions (0% card overuse!)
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
  { id: 'singh', startFrame: F_LIE_A, endFrame: F_LIE_B - 1, position: [0.48, 0, 0.45], talk: false },
  { id: 'abbas', startFrame: F_LIE_A, endFrame: F_LIE_B - 1, position: [-0.48, 0, 0.45], talk: false },
  { id: 'judge', startFrame: F_EXIT_B, endFrame: F_TOTAL_A - 1, position: [0, 0.54, -1.25], talk: false },
  { id: 'singh', startFrame: F_JUDGE_D, endFrame: F_PEN_A - 1, position: [0.55, 0, 0.62], talk: false },
];

export const QA_BEATS: QaShotBeat[] = [
  { id: '01_hook', startFrame: F_HOOK_A, endFrame: F_SETUP_A - 1, voSummary: 'Waiter said achhe se boliye; cost boss £7,185', location: 'KitchenPassSet + MGX noir_amber', visualAction: 'Dirty plates wobble on steel pass as manager points angrily -> £7,185 amber counter slams', hasStateChange: true, heroProps: ['CurryPlateStack', 'MGX stat_counter'] },
  { id: '02_setup', startFrame: F_SETUP_A, endFrame: F_NO_RECORDS - 1, voSummary: 'Scotland Indian restaurant, 54-yr Asif Abbas, ~3 yrs worked', location: 'IndiaGateFacadeSet + MGX paper_cream', visualAction: 'Rainy dusk stone restaurant -> Asif wiping steel pass -> 2022-2025 timeline ending RECORDS:???', hasStateChange: true, heroProps: ['IndiaGateFacadeSet', 'MGX timeline_span'] },
  { id: '03_no_records', startFrame: F_NO_RECORDS, endFrame: F_HOLIDAY_A - 1, voSummary: 'No written contract, no salary slip', location: 'EmptyBinderDeskSet', visualAction: 'Leatherette HR binder swings open exposing blank CONTRACT & PAYSLIPS sleeves', hasStateChange: true, heroProps: ['EmptyBinderDeskSet'] },
  { id: '04_holiday_ask', startFrame: F_HOLIDAY_A, endFrame: F_DISHES_A - 1, voSummary: 'Asked unpaid holiday pay, mood poisoned', location: 'KitchenPassSet', visualAction: 'Asif presents holiday shift book -> Rajinder refuses and porthole door cracks to cold dusk', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '05_dishes_shift', startFrame: F_DISHES_A, endFrame: F_SHOUT - 1, voSummary: 'Aug 2025 routine dirty plates into kitchen', location: 'KitchenPassSet', visualAction: 'Asif carries dirty plates to sink bay; manager dark shadow creeps across warm tile behind him', hasStateChange: true, heroProps: ['CurryPlateStack', 'KitchenPassSet'] },
  { id: '06_manager_shout', startFrame: F_SHOUT, endFrame: F_WAITER_A - 1, voSummary: 'Manager shouted publicly in front of staff', location: 'KitchenPassSet', visualAction: 'Whip pan to furious manager storming aisle while two cooks freeze mid-stir', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '07_waiter_quote', startFrame: F_WAITER_A, endFrame: F_MANAGER_A - 1, voSummary: 'Asif calmly said thoda achhe se boliye', location: 'KitchenPassSet', visualAction: 'Calm Asif lip-syncs WAITER line with wide open palm away from chest', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '08_manager_quote', startFrame: F_MANAGER_A, endFrame: F_TAUNT - 1, voSummary: 'Manager shouted You have to go!', location: 'KitchenPassSet', visualAction: 'Low power slam -> DOLLY_ZOOM_VERTIGO as shouting manager points to exit', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '09_taunt', startFrame: F_TAUNT, endFrame: F_EXIT_A - 1, voSummary: 'Taunted why are you still standing here?', location: 'KitchenPassSet', visualAction: 'Asif folds dark apron neatly onto steel pass as smug boss gestures toward exit', hasStateChange: true, heroProps: ['KitchenPassSet'] },
  { id: '10_tribunal_walk', startFrame: F_EXIT_A, endFrame: F_LIE_A - 1, voSummary: 'Walked out calmly straight to Employment Tribunal', location: 'AlleyExitDoorSet -> ScottishTribunalCourtSet', visualAction: 'Pushes heavy steel door into Scottish dusk -> crane boom up into burgundy-brass tribunal', hasStateChange: true, heroProps: ['AlleyExitDoorSet', 'ScottishTribunalCourtSet'] },
  { id: '11_court_lie', startFrame: F_LIE_A, endFrame: F_JUDGE_A - 1, voSummary: 'Restaurant lied claiming he walked out', location: 'ScottishTribunalCourtSet + MGX editorial_dark', visualAction: 'Boss slides flimsy sheet -> split_contrast stamps LIE EXPOSED', hasStateChange: true, heroProps: ['MGX split_contrast'] },
  { id: '12_judge_expose', startFrame: F_JUDGE_A, endFrame: F_PEN_A - 1, voSummary: 'Judge rejected lie, records revealed 3 breaches', location: 'ScottishTribunalCourtSet + MGX blueprint_cyan', visualAction: 'Judge slams gavel -> red-taped RSA archive box opens -> 3 breach nodes -> boss slumps defeated', hasStateChange: true, heroProps: ['ScottishTribunalCourtSet', 'MGX step_flow'] },
  { id: '13_penalties_list', startFrame: F_PEN_A, endFrame: F_TOTAL_A - 1, voSummary: '5 penalties totaling exact £7,185.46', location: 'ScottishTribunalCourtSet + MGX 4-theme rotation', visualAction: 'Clerk fans 5 orders I-V -> alternating-theme exact-pence bars and counters climb to full sum', hasStateChange: true, heroProps: ['MGX ratio_compare', 'MGX stat_counter'] },
  { id: '14_total_bill', startFrame: F_TOTAL_A, endFrame: F_END_A - 1, voSummary: 'Total bill £7,185.46', location: 'MGX noir_amber + FinalSealDeskSet', visualAction: 'noir_amber £7,185.46 counter slams -> brass tribunal seal drops onto .46 corner', hasStateChange: true, heroProps: ['FinalSealDeskSet', 'MGX stat_counter'] },
  { id: '15_ending', startFrame: F_END_A, endFrame: TOTAL, voSummary: 'One plate anger, boss paid full bill', location: 'LonePlateEndingSet', visualAction: 'Circular match-cut onto lone dirty curry plate as crimson-wax £7,185.46 envelope slides beside it', hasStateChange: true, heroProps: ['LonePlateEndingSet', 'CurryPlateStack'] },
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
