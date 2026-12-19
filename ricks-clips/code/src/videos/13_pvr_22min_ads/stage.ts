// v5.0 Stage + SCENE_QA + 18-Move Camera Choreography for 13_pvr_22min_ads
// Exact frame sync locked to timeline.ts (OLD_TOTAL = 2663f, 88.76s @ 30fps).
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

// Exact shot frame anchors from timeline.ts
export const F_HOOK = S.hook;               // 0
export const F_ARRIVAL = S.arrival;         // 332
export const F_SHOWTIME = S.showtime;       // 577
export const F_ADS_FLOOD = S.ads_flood;     // 673
export const F_DELAY_MGX = S.delay_mgx;     // 866
export const F_THREE_AM = S.three_am;       // 1042
export const F_CD_PROOF = S.cd_proof;       // 1162
export const F_PVR_DEFENSE = S.pvr_defense; // 1352
export const F_RULEBOOK = S.rulebook;       // 1587
export const F_RULE_MGX = S.rule_mgx;       // 1651
export const F_JUDGE_RULING = S.judge_ruling; // 1876
export const F_FINAL_BILL = S.final_bill;   // 2067
export const F_INTEREST = S.interest;       // 2332
export const F_PAYOFF = S.payoff;           // 2442

// Sub-beat split inside long hook (11.08s) so no static hold exceeds 4s
export const F_HOOK_CLOCK = 108;
export const F_HOOK_CD = 195;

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

export const athishArrivalPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_ARRIVAL) / 170);
  return [lerp(-1.15, -0.02, t), 0, lerp(1.15, 0.35, t)];
};

export const athishCourtEntryPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_CD_PROOF) / 115);
  return [lerp(-1.18, -0.68, t), 0, lerp(1.05, 0.56, t)];
};

/** 18-move motivated camera choreography (zero back-to-back repeats, DOLLY_ZOOM_VERTIGO = 1x max). */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 01a Hook ticket close-up -> 3/4 pullback inside cinema auditorium
  { frame: F_HOOK, pos: [-1.45, 1.48, 4.35], lookAt: [0.0, 1.24, 0.15], fov: 46, pace: 'action', cut: true },
  { frame: F_HOOK_CLOCK - 1, pos: [-1.05, 1.56, 4.65], lookAt: [0.0, 1.24, 0.05], fov: 46, pace: 'story' },
  // 01b Hook spinning clock + ads wash (strong right 3/4 angle breaking frontal streak)
  { frame: F_HOOK_CLOCK, pos: [1.65, 1.82, 4.92], lookAt: [0.0, 1.52, -0.35], fov: 48, pace: 'action', cut: true },
  { frame: F_HOOK_CD - 1, pos: [1.22, 1.72, 4.65], lookAt: [0.0, 1.46, -0.30], fov: 47, pace: 'calm' },
  // 01c Hook CD drop + Rs.75,000 top badge (low angled left 3/4)
  { frame: F_HOOK_CD, pos: [-1.62, 1.58, 4.68], lookAt: [0.0, 1.24, 0.10], fov: 47, pace: 'action', cut: true },
  { frame: F_ARRIVAL - 1, pos: [-1.18, 1.50, 4.35], lookAt: [0.0, 1.24, 0.10], fov: 46, pace: 'calm' },

  // 02 Arrival: wide angled side tracking down cinema aisle keeping walking Athish unclipped
  { frame: F_ARRIVAL, pos: [1.55, 1.66, 5.45], lookAt: [-0.35, 1.22, 0.55], fov: 48, pace: 'story', cut: true },
  { frame: F_SHOWTIME - 1, pos: [1.18, 1.60, 5.15], lookAt: [-0.08, 1.22, 0.35], fov: 47, pace: 'calm' },

  // 03 Showtime 10:35 PM anticipation 3/4 hold keeping Athish & wall clock unclipped
  { frame: F_SHOWTIME, pos: [-1.32, 1.62, 4.98], lookAt: [0.0, 1.38, -0.15], fov: 47, pace: 'calm', cut: true },
  { frame: F_ADS_FLOOD - 1, pos: [-0.95, 1.56, 4.72], lookAt: [0.0, 1.36, -0.10], fov: 46, pace: 'calm' },

  // 04 Ads flood: whip pan from strobing screen to frustrated Athish
  { frame: F_ADS_FLOOD, pos: [1.65, 1.72, 5.12], lookAt: [0.0, 1.48, -0.55], fov: 48, pace: 'action', cut: true },
  { frame: F_ADS_FLOOD + 46, pos: [-1.25, 1.58, 4.65], lookAt: [0.0, 1.25, 0.25], fov: 46, pace: 'action' },
  { frame: F_DELAY_MGX - 1, pos: [-0.92, 1.54, 4.48], lookAt: [0.0, 1.25, 0.25], fov: 46, pace: 'calm' },

  // 05 Delay MGX cutaway (camera holds calm behind editorial_dark overlay)
  { frame: F_DELAY_MGX, pos: [0.0, 1.60, 4.50], lookAt: [0.0, 1.30, 0.0], fov: 46, pace: 'calm', cut: true },
  { frame: F_THREE_AM - 1, pos: [0.0, 1.60, 4.35], lookAt: [0.0, 1.30, 0.0], fov: 46, pace: 'calm' },

  // 06 3:00 AM doorstep night exterior
  ...buildCameraIntent({ intent: 'CONTEXT_HIGH_WIDE', triggerFrame: F_THREE_AM, durationFrames: F_CD_PROOF - F_THREE_AM - 1, target: [0.0, 1.32, -0.35], cut: true, leadFrames: 0 }),

  // 07 CD proof laid in Consumer Court (wide angled 3/4 keeping all 3 actors unclipped)
  { frame: F_CD_PROOF, pos: [-1.62, 1.88, 6.18], lookAt: [0.0, 1.44, -0.15], fov: 50, pace: 'story', cut: true },
  { frame: F_PVR_DEFENSE - 1, pos: [-1.08, 1.72, 5.82], lookAt: [-0.05, 1.40, -0.05], fov: 49, pace: 'action' },

  // 08 PVR lawyer defense (strong right 3/4 OTS breaking frontal streak)
  { frame: F_PVR_DEFENSE, pos: [2.15, 1.88, 5.95], lookAt: [0.0, 1.44, -0.15], fov: 50, pace: 'calm', cut: true },
  { frame: F_RULEBOOK - 1, pos: [1.62, 1.78, 5.75], lookAt: [0.0, 1.42, -0.12], fov: 49, pace: 'story' },

  // 09 Rulebook flips open (elevated left 3/4 keeping Judge + Athish + Lawyer unclipped)
  { frame: F_RULEBOOK, pos: [-2.05, 2.38, 6.05], lookAt: [0.0, 1.46, -0.22], fov: 50, pace: 'calm', cut: true },
  { frame: F_RULE_MGX - 1, pos: [-1.58, 2.18, 5.82], lookAt: [0.0, 1.44, -0.20], fov: 49, pace: 'calm' },

  // 10 Rule MGX cutaway (camera holds calm behind blueprint_cyan ratio_compare)
  { frame: F_RULE_MGX, pos: [0.0, 1.70, 5.10], lookAt: [0.0, 1.40, -0.25], fov: 48, pace: 'calm', cut: true },
  { frame: F_JUDGE_RULING - 1, pos: [0.0, 1.70, 4.95], lookAt: [0.0, 1.40, -0.25], fov: 48, pace: 'calm' },

  // 11 Judge ruling + gavel slam (wide angled 3/4 keeping all 3 courtroom actors unclipped inside 9:16!)
  { frame: F_JUDGE_RULING, pos: [1.68, 1.98, 6.18], lookAt: [0.0, 1.56, -0.30], fov: 50, pace: 'story', cut: true },
  { frame: F_JUDGE_RULING + 82, pos: [1.32, 1.90, 5.95], lookAt: [0.0, 1.56, -0.30], fov: 50, pace: 'action' },
  { frame: F_FINAL_BILL - 1, pos: [-1.42, 1.92, 6.08], lookAt: [0.0, 1.54, -0.25], fov: 50, pace: 'action' },

  // 12 Final bill: angled live courtroom reaction under compact top-band ledger overlay
  { frame: F_FINAL_BILL, pos: [-1.62, 1.92, 5.88], lookAt: [0.0, 1.56, -0.25], fov: 50, pace: 'story', cut: true },
  { frame: F_INTEREST - 1, pos: [-1.18, 1.84, 5.60], lookAt: [0.0, 1.56, -0.25], fov: 49, pace: 'calm' },

  // 13 45 days / 9% interest warning (subtle Dutch tilt, unclipped 9:16)
  { frame: F_INTEREST, pos: [1.38, 1.84, 6.12], lookAt: [0.02, 1.46, -0.15], fov: 50, roll: 0, pace: 'story', cut: true },
  { frame: F_PAYOFF - 1, pos: [1.02, 1.78, 5.88], lookAt: [0.02, 1.46, -0.15], fov: 50, roll: 0.055, pace: 'calm' },

  // 14 Payoff match-cut back to cinema auditorium (calm karmic loop to Frame 0)
  { frame: F_PAYOFF, pos: [-0.88, 1.52, 4.18], lookAt: [0.0, 1.24, -0.12], fov: 46, pace: 'calm', cut: true },
  { frame: TOTAL, pos: [-0.52, 1.46, 3.82], lookAt: [0.0, 1.20, -0.05], fov: 45, pace: 'calm' },
];

export const QA_CARDS: QaCardBox[] = [];

export const QA_ACTORS: QaActorEntry[] = [
  { id: 'athish', startFrame: F_HOOK, endFrame: F_ARRIVAL - 1, position: [0.0, 0, 0.32], talk: false },
  { id: 'athish', startFrame: F_ARRIVAL, endFrame: F_SHOWTIME - 1, position: athishArrivalPos, talk: false },
  { id: 'athish', startFrame: F_SHOWTIME, endFrame: F_DELAY_MGX - 1, position: [-0.02, 0, 0.35], talk: false },
  { id: 'athish', startFrame: F_THREE_AM, endFrame: F_CD_PROOF - 1, position: [-0.15, 0, 0.25], talk: false },
  { id: 'athish', startFrame: F_CD_PROOF, endFrame: F_PVR_DEFENSE - 1, position: athishCourtEntryPos, talk: false },
  { id: 'judge', startFrame: F_CD_PROOF, endFrame: F_PAYOFF - 1, position: [0, 0.56, -1.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'judge', f) },
  { id: 'pvr_lawyer', startFrame: F_CD_PROOF, endFrame: F_PAYOFF - 1, position: [0.74, 0, 0.62], talk: (f) => isSpeaking(SPEAKER_SPANS, 'pvr_lawyer', f) },
  { id: 'athish', startFrame: F_PVR_DEFENSE, endFrame: F_PAYOFF - 1, position: [-0.72, 0, 0.62], talk: false },
  { id: 'athish', startFrame: F_PAYOFF, endFrame: TOTAL, position: [0.0, 0, 0.32], talk: false },
];

export const QA_BEATS: QaShotBeat[] = [
  { id: '01_hook', startFrame: F_HOOK, endFrame: F_ARRIVAL - 1, voSummary: '10:35 PM ticket, 22 min ads, CD got PVR fined ₹75,000', location: 'CinemaAuditoriumSet + top overlay', visualAction: 'Movie ticket CU -> wall clock sweeps 22 min -> silver CD drops beside ₹75,000 badge', hasStateChange: true, heroProps: ['MovieTicketProp', 'WallClock3D', 'EvidenceCDProp'] },
  { id: '02_arrival', startFrame: F_ARRIVAL, endFrame: F_SHOWTIME - 1, voSummary: '10:30 PM Hyderabad advocate enters with two ₹500 tickets', location: 'CinemaAuditoriumSet', visualAction: 'Athish walks down lit aisle holding ₹500 twin tickets and settles into velvet seat', hasStateChange: true, heroProps: ['MovieTicketProp', 'CinemaAuditoriumSet'] },
  { id: '03_showtime', startFrame: F_SHOWTIME, endFrame: F_ADS_FLOOD - 1, voSummary: '10:35 PM show supposed to begin', location: 'CinemaAuditoriumSet', visualAction: 'Lights dim, wall clock ticks to 10:35 as Athish leans forward expecting film', hasStateChange: true, heroProps: ['WallClock3D'] },
  { id: '04_ads_flood', startFrame: F_ADS_FLOOD, endFrame: F_DELAY_MGX - 1, voSummary: 'Commercial ads, trailers, noise until 10:52 PM', location: 'CinemaAuditoriumSet', visualAction: 'Screen strobes neon ad/trailer reels as clock advances 10:35 -> 10:52; Athish checks watch', hasStateChange: true, heroProps: ['CinemaAuditoriumSet', 'WallClock3D'] },
  { id: '05_delay_mgx', startFrame: F_DELAY_MGX, endFrame: F_THREE_AM - 1, voSummary: 'Public awareness films followed; movie started 22 min late', location: 'MGX editorial_dark cutaway', visualAction: 'Timeline span fills 10:35 -> 10:52 -> +22 MIN LATE', hasStateChange: true, heroProps: ['MGX timeline_span'] },
  { id: '06_three_am', startFrame: F_THREE_AM, endFrame: F_CD_PROOF - 1, voSummary: 'Returned home at 3:00 AM', location: 'HomeDoorstepNightSet', visualAction: 'Tired Athish unlocks teak front door at 03:00 AM under warm sodium lamp beside scooter', hasStateChange: true, heroProps: ['HomeDoorstepNightSet', 'WallClock3D'] },
  { id: '07_cd_proof', startFrame: F_CD_PROOF, endFrame: F_PVR_DEFENSE - 1, voSummary: 'Recorded theatre ads and placed CD in court', location: 'ConsumerCourtSet', visualAction: 'Athish walks to evidence desk placing gleaming silver CD and file on tray', hasStateChange: true, heroProps: ['EvidenceCDProp', 'ConsumerCourtSet'] },
  { id: '08_pvr_defense', startFrame: F_PVR_DEFENSE, endFrame: F_RULEBOOK - 1, voSummary: 'PVR lawyer said theatre is private property, ads are business', location: 'ConsumerCourtSet', visualAction: 'PVR lawyer rises waving defense brief arrogantly with lip-sync; Athish listens calmly', hasStateChange: true, heroProps: ['ConsumerCourtSet'] },
  { id: '09_rulebook', startFrame: F_RULEBOOK, endFrame: F_RULE_MGX - 1, voSummary: 'Athish opened Ministry rulebook', location: 'ConsumerCourtSet', visualAction: 'Overhead macro on bound rulebook flipping open with yellow tab', hasStateChange: true, heroProps: ['RulebookProp'] },
  { id: '10_rule_mgx', startFrame: F_RULE_MGX, endFrame: F_JUDGE_RULING - 1, voSummary: 'Rules allowed 2 min PSA, not 22 min commercial ads', location: 'MGX blueprint_cyan cutaway', visualAction: 'Ratio compare bars slam 2 MIN PSA vs towering 22 MIN commercial ads (11x limit)', hasStateChange: true, heroProps: ['MGX ratio_compare'] },
  { id: '11_judge_ruling', startFrame: F_JUDGE_RULING, endFrame: F_FINAL_BILL - 1, voSummary: 'Judge rejected excuse: unfair trade practice, stop immediately', location: 'ConsumerCourtSet', visualAction: 'Elevated judge slams gavel down on sounding block during DOLLY_ZOOM_VERTIGO; lawyer recoils', hasStateChange: true, heroProps: ['ConsumerCourtSet', 'FineOrderProp'] },
  { id: '12_final_bill', startFrame: F_FINAL_BILL, endFrame: F_INTEREST - 1, voSummary: '20k comp + 5k costs + 50k punitive = ₹75,000 total', location: 'ConsumerCourtSet + top overlay', visualAction: 'Live reacting courtroom under compact noir_amber ₹75,000 stacked bill overlay', hasStateChange: true, heroProps: ['MGX ratio_compare', 'FineOrderProp'] },
  { id: '13_interest', startFrame: F_INTEREST, endFrame: F_PAYOFF - 1, voSummary: 'If unpaid in 45 days, 9% interest extra', location: 'ConsumerCourtSet + top overlay', visualAction: 'Dutch push on ₹75,000 fine order under paper_cream 45 DAYS / 9% P.A. pill', hasStateChange: true, heroProps: ['FineOrderProp'] },
  { id: '14_payoff', startFrame: F_PAYOFF, endFrame: TOTAL, voSummary: '₹500 ticket, 22 min ads -> ₹3,409 per minute', location: 'CinemaAuditoriumSet + top overlay', visualAction: 'Match-cut back to Frame-0 cinema hall; Athish holds ₹500 ticket under ₹3,409/MIN counter', hasStateChange: true, heroProps: ['MovieTicketProp', 'WallClock3D'] },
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
    clock: 22.5 + f / 30 / 120,
    nStoryCars: 0,
    shotName: s.name,
    shotLf: s.lf,
  };
}
