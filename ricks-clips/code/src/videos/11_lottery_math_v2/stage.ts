// v4.2 Single-Source Stage + SCENE_QA + Physical VO-to-Screen Beats for 11_lottery_math_v2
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
import type { CameraKeyframe, RoomBounds } from '../../engine/world360';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const F_HOOK = S.hook;
export const F_LEGAL_HOOK = S.legal_hook;
export const F_SETUP = S.setup;
export const F_BROCHURE = S.brochure;
export const F_RULES = S.rules;
export const F_MATH = S.math;
export const F_LOOPHOLE = S.loophole;
export const F_WIN1 = S.win1;
export const F_WIN2 = S.win2;
export const F_QUOTE = S.quote;
export const F_GRIND = S.grind;
export const F_BIGWIN = S.bigwin;
export const F_AUDIT = S.audit;
export const F_VERDICT = S.verdict;
export const F_ENDING = S.ending;
export const F_ENDING_PAYOFF = S.ending + Math.round((TOTAL - S.ending) * 0.48);

export const ROOM_BOUNDS: RoomBounds = {
  minX: -4.4,
  maxX: 4.4,
  minY: 0.9,
  maxY: 3.6,
  minZ: -3.2,
  maxZ: 5.8,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

export const jerrySetupPos = (f: number): [number, number, number] => {
  const t = clamp01((f - F_SETUP) / 95);
  return [lerp(-0.95, 0.08, t), 0, lerp(1.05, 0.25, t)];
};

/** Varied non-frontal multi-angle camera keyframes with 0 frontal-lock streaks. */
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 01 Hook: low 3/4 left orbit -> pulls back revealing stocked convenience store counter + growing cash towers
  { frame: F_HOOK, pos: [-1.15, 1.48, 3.65], lookAt: [0.0, 1.38, 0.05], fov: 42, pace: 'action', cut: true },
  { frame: F_LEGAL_HOOK - 1, pos: [1.05, 1.75, 4.35], lookAt: [0.0, 1.38, 0.05], fov: 43, pace: 'story' },

  // 02 Legal Hook: right 3/4 over-desk power angle showing Investigator stamping ALL LEGAL onto ledger
  { frame: F_LEGAL_HOOK, pos: [1.45, 1.82, 4.35], lookAt: [0.05, 1.28, 0.15], fov: 44, pace: 'story', cut: true },
  { frame: F_SETUP - 1, pos: [1.15, 1.72, 4.05], lookAt: [0.05, 1.28, 0.15], fov: 43, pace: 'calm' },

  // 03 Setup: lateral left wide-to-medium street shot of Jerry walking up to his brick General Storefront
  { frame: F_SETUP, pos: [-1.65, 1.75, 4.85], lookAt: [-0.05, 1.58, -0.75], fov: 45, pace: 'story', cut: true },
  { frame: F_BROCHURE - 1, pos: [-1.15, 1.65, 4.35], lookAt: [0.0, 1.52, -0.75], fov: 44, pace: 'calm' },

  // 04 Brochure: right 3/4 close medium on Jerry leaning down opening the lottery brochure beside counter rack
  { frame: F_BROCHURE, pos: [1.12, 1.52, 2.75], lookAt: [0.0, 1.28, 0.12], fov: 38, pace: 'story', cut: true },
  { frame: F_RULES - 1, pos: [0.82, 1.46, 2.45], lookAt: [0.0, 1.26, 0.12], fov: 37, pace: 'calm' },

  // 05 Rules: lateral left medium-wide on Jerry pointing at live TierFlowCascade3D pouring $5M down into lower tiers
  { frame: F_RULES, pos: [-0.75, 1.62, 5.05], lookAt: [-0.08, 1.38, -0.05], fov: 45, pace: 'calm', cut: true },
  { frame: F_MATH - 1, pos: [-0.45, 1.55, 4.65], lookAt: [-0.04, 1.38, -0.05], fov: 44, pace: 'calm' },

  // 06 Math: right 3/4 closeup on TicketExchangeCounter + Chalkboard showing $1 ticket returning $1.12 payout
  { frame: F_MATH, pos: [0.88, 1.58, 4.85], lookAt: [-0.10, 1.32, -0.05], fov: 44, pace: 'calm', cut: true },
  { frame: F_LOOPHOLE - 1, pos: [0.58, 1.52, 4.45], lookAt: [-0.10, 1.32, -0.05], fov: 43, pace: 'calm' },

  // 07 Loophole: dramatic low 3/4 angle on KineticGearLoophole3D with broken red tooth gap leaking cash out!
  { frame: F_LOOPHOLE, pos: [-1.05, 1.22, 3.45], lookAt: [0.08, 1.32, -0.10], fov: 43, pace: 'action', cut: true },
  { frame: F_WIN1 - 1, pos: [-0.55, 1.35, 3.05], lookAt: [0.12, 1.25, -0.05], fov: 41, pace: 'story' },

  // 08 Win 1: elevated right 3/4 shot of Jerry handing cash at counter as tickets print & cash stack rises ($3.6k->$6.3k)
  { frame: F_WIN1, pos: [0.85, 1.78, 4.95], lookAt: [-0.20, 1.28, 0.05], fov: 44, pace: 'story', cut: true },
  { frame: F_WIN2 - 1, pos: [0.55, 1.68, 4.65], lookAt: [-0.16, 1.28, 0.05], fov: 43, pace: 'calm' },

  // 09 Win 2: opposite left 3/4 elevated macro on TicketExchangeCounter climbing from $8K -> $15,000+ cash tower
  { frame: F_WIN2, pos: [-0.88, 1.92, 3.25], lookAt: [0.05, 1.22, -0.05], fov: 42, pace: 'story', cut: true },
  { frame: F_QUOTE - 1, pos: [-0.45, 1.78, 2.85], lookAt: [0.12, 1.25, -0.05], fov: 40, pace: 'calm' },

  // 10 Quote: tight lateral 3/4 CU on Jerry laughing & speaking ("yeh toh bas seedhi-saadhi 6th class ki math hai")
  { frame: F_QUOTE, pos: [0.95, 1.48, 2.65], lookAt: [0.0, 1.32, 0.25], fov: 37, pace: 'calm', cut: true },
  { frame: F_GRIND - 1, pos: [0.68, 1.45, 2.32], lookAt: [0.0, 1.32, 0.25], fov: 35, pace: 'calm' },

  // 11 Grind: elevated right 3/4 kitchen view — seated Jerry actively sorting paper tickets + spinning 10-hour wall clock
  { frame: F_GRIND, pos: [1.45, 1.92, 4.15], lookAt: [0.08, 1.25, 0.15], fov: 44, pace: 'story', cut: true },
  { frame: F_BIGWIN - 1, pos: [1.05, 1.78, 3.65], lookAt: [0.12, 1.25, 0.15], fov: 42, pace: 'story' },

  // 12 Big Win: dynamic low-to-pullback reveal of multi-stack 200 Crore Cash Mountain growing beside cheering Jerry
  { frame: F_BIGWIN, pos: [-0.65, 1.55, 4.75], lookAt: [0.02, 1.35, 0.25], fov: 45, pace: 'action', cut: true },
  { frame: F_AUDIT - 1, pos: [0.85, 1.85, 4.95], lookAt: [0.05, 1.38, 0.20], fov: 45, pace: 'action' },

  // 13 Audit: strong left 3/4 office angle — Investigator faces camera-right (+0.52 rad) so face, tie, magnifier & tickets stay visible!
  { frame: F_AUDIT, pos: [-1.25, 1.92, 4.75], lookAt: [0.08, 1.25, 0.15], fov: 45, pace: 'story', cut: true },
  { frame: F_VERDICT - 1, pos: [-0.95, 1.78, 4.45], lookAt: [0.05, 1.25, 0.15], fov: 44, pace: 'calm' },

  // 14 Verdict: right 3/4 medium focusing Investigator facing camera-right stamping desk -> hands-up quote ("sab legal hai")
  { frame: F_VERDICT, pos: [1.18, 1.68, 4.15], lookAt: [-0.08, 1.25, 0.12], fov: 43, pace: 'calm', cut: true },
  { frame: F_ENDING - 1, pos: [0.92, 1.56, 3.85], lookAt: [-0.08, 1.25, 0.12], fov: 42, pace: 'calm' },

  // 15a Shutdown: low left 3/4 on STATE LOTTERY booth centered so header text + closing steel shutter + clerk all fit cleanly
  { frame: F_ENDING, pos: [-0.62, 1.52, 5.15], lookAt: [0.10, 1.42, -0.05], fov: 46, pace: 'action', cut: true },
  { frame: F_ENDING_PAYOFF - 1, pos: [-0.25, 1.55, 4.75], lookAt: [0.10, 1.42, -0.05], fov: 45, pace: 'story' },

  // 15b Payoff Ending: calm pullback on Jerry sitting in cozy home with 200 Crore cash mountain
  { frame: F_ENDING_PAYOFF, pos: [0.95, 1.52, 3.75], lookAt: [0.05, 1.15, 0.45], fov: 42, pace: 'calm', cut: true },
  { frame: TOTAL, pos: [-0.65, 1.72, 4.35], lookAt: [0.05, 1.18, 0.45], fov: 43, pace: 'calm' },
];

// Keep wall/floating badges strictly sparse (only 2 across 16 beats = 12.5%, well below 45% limit!)
export const QA_CARDS: QaCardBox[] = [
  { id: 'hook_winner', startFrame: F_HOOK, endFrame: F_LEGAL_HOOK - 1, position: [0, 2.22, -0.35], width: 1.40, height: 0.58, scale: 0.78 },
  { id: 'bigwin_board', startFrame: F_BIGWIN, endFrame: F_AUDIT - 1, position: [0, 2.24, -0.45], width: 1.40, height: 0.58, scale: 0.72 },
];

export const QA_ACTORS: QaActorEntry[] = [
  { id: 'jerry', startFrame: F_HOOK, endFrame: F_LEGAL_HOOK - 1, position: [0, 0, 0.28], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'investigator', startFrame: F_LEGAL_HOOK, endFrame: F_SETUP - 1, position: [-0.30, 0, 0.42], talk: (f) => isSpeaking(SPEAKER_SPANS, 'investigator', f) },
  { id: 'jerry', startFrame: F_LEGAL_HOOK, endFrame: F_SETUP - 1, position: [0.55, 0, 0.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_SETUP, endFrame: F_BROCHURE - 1, position: jerrySetupPos, talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_BROCHURE, endFrame: F_RULES - 1, position: [0, 0, 0.28], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_RULES, endFrame: F_MATH - 1, position: [-0.62, 0, 0.45], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_MATH, endFrame: F_LOOPHOLE - 1, position: [-0.64, 0, 0.40], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_WIN1, endFrame: F_WIN2 - 1, position: [-0.62, 0, 0.40], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_QUOTE, endFrame: F_GRIND - 1, position: [0, 0, 0.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_GRIND, endFrame: F_BIGWIN - 1, position: [0, 0, 0.0], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'jerry', startFrame: F_BIGWIN, endFrame: F_AUDIT - 1, position: [-0.38, 0, 0.35], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'investigator', startFrame: F_AUDIT, endFrame: F_VERDICT - 1, position: [-0.45, 0, 0.15], talk: (f) => isSpeaking(SPEAKER_SPANS, 'investigator', f) },
  { id: 'jerry', startFrame: F_AUDIT, endFrame: F_VERDICT - 1, position: [0.54, 0, 0.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
  { id: 'investigator', startFrame: F_VERDICT, endFrame: F_ENDING - 1, position: [-0.35, 0, 0.25], talk: (f) => isSpeaking(SPEAKER_SPANS, 'investigator', f) },
  { id: 'clerk', startFrame: F_ENDING, endFrame: F_ENDING_PAYOFF - 1, position: [0.62, 0, 0.42], talk: false },
  { id: 'jerry', startFrame: F_ENDING_PAYOFF, endFrame: TOTAL, position: [-0.35, 0, 0.42], talk: (f) => isSpeaking(SPEAKER_SPANS, 'jerry', f) },
];

export const QA_BEATS: QaShotBeat[] = [
  {
    id: 'hook',
    startFrame: F_HOOK,
    endFrame: F_LEGAL_HOOK - 1,
    voSummary: 'Retired dukaandaar wins 200 crore from lottery using 6th-grade math',
    location: 'DressedStoreInterior3D',
    visualAction: 'Jerry stands by stocked shop counter with register/racks while cash bundles grow 2->6 tiers',
    hasStateChange: true,
    heroProps: ['DressedStoreInterior3D', 'AnimatedCashPile3D', 'HandMoneyFanProp'],
    focalBounds: { center: [0, 1.15, 0.1], halfSize: [0.95, 0.75, 0.5] },
  },
  {
    id: 'legal_hook',
    startFrame: F_LEGAL_HOOK,
    endFrame: F_SETUP - 1,
    voSummary: 'Sarkaari jaanch mein bhi bilkul legal nikla',
    location: 'DressedInvestigatorOfficeSet',
    visualAction: 'Investigator slams rubber stamp onto rulebook desk imprinting green ALL LEGAL seal',
    hasStateChange: true,
    heroProps: ['EvidenceAuditDesk3D', 'HandRubberStampProp'],
    focalBounds: { center: [0.05, 0.9, -0.35], halfSize: [0.9, 0.45, 0.45] },
  },
  {
    id: 'setup',
    startFrame: F_SETUP,
    endFrame: F_BROCHURE - 1,
    voSummary: 'America ke ek chhote shahar mein Jerry ek aam dukaan chalaata tha',
    location: 'DressedStorefrontStreet3D',
    visualAction: 'Jerry walks along paved sidewalk in front of brick general store with striped awning & lit windows',
    hasStateChange: true,
    heroProps: ['DressedStorefrontStreet3D'],
    focalBounds: { center: [0, 1.6, -1.5], halfSize: [1.5, 1.1, 1.0] },
  },
  {
    id: 'brochure',
    startFrame: F_BROCHURE,
    endFrame: F_RULES - 1,
    voSummary: 'Ek din uske haath ek nayi lottery ka brochure laga',
    location: 'DressedStoreInterior3D',
    visualAction: 'Jerry tilts head down reading opening yellow Windfall lottery brochure by counter display rack',
    hasStateChange: true,
    heroProps: ['DressedStoreInterior3D', 'HandBrochureBookletProp'],
  },
  {
    id: 'rules',
    startFrame: F_RULES,
    endFrame: F_MATH - 1,
    voSummary: '3 minute mein pakad liya jab jackpot $5M jaata hai toh paisa neeche waalon mein bantta hai',
    location: 'DressedStoreInterior3D_Rules',
    visualAction: 'Top $5M Jackpot tank pours animated gold coins down chutes filling lower tier buckets 1->5 tiers',
    hasStateChange: true,
    heroProps: ['TierFlowCascade3D'],
    focalBounds: { center: [0.42, 1.35, -0.25], halfSize: [0.95, 0.85, 0.45] },
  },
  {
    id: 'math',
    startFrame: F_MATH,
    endFrame: F_LOOPHOLE - 1,
    voSummary: 'Har $1 ticket $1.12 ki value de raha tha',
    location: 'DressedStoreInterior3D_Math',
    visualAction: 'TicketExchangeCounter converts $1 ticket stack into rising +12% cash payout next to math chalkboard',
    hasStateChange: true,
    heroProps: ['TicketExchangeCounter3D', 'MathChalkboard3D'],
    focalBounds: { center: [0.35, 1.25, -0.35], halfSize: [0.95, 0.7, 0.5] },
  },
  {
    id: 'loophole',
    startFrame: F_LOOPHOLE,
    endFrame: F_WIN1 - 1,
    voSummary: 'Lottery company ne apni math mein khula loophole chhod diya tha',
    location: 'DressedCorporateHqSet',
    visualAction: 'Rotating corporate payout gears expose missing-tooth red gap physically spilling cash bundles into growing tray',
    hasStateChange: true,
    heroProps: ['KineticGearLoophole3D'],
    focalBounds: { center: [0.1, 1.35, -0.1], halfSize: [1.05, 0.95, 0.45] },
  },
  {
    id: 'win1',
    startFrame: F_WIN1,
    endFrame: F_WIN2 - 1,
    voSummary: 'Jerry ne pehle $3,600 ke ticket khareede aur $6,300 jeet liye',
    location: 'DressedStoreInterior3D_Counter',
    visualAction: 'Jerry reaches over counter buying tickets as printed ticket sheaf unrolls and $6,300 cash stack grows',
    hasStateChange: true,
    heroProps: ['TicketExchangeCounter3D', 'HandMoneyFanProp'],
    focalBounds: { center: [0.25, 1.18, -0.15], halfSize: [0.95, 0.65, 0.5] },
  },
  {
    id: 'win2',
    startFrame: F_WIN2,
    endFrame: F_QUOTE - 1,
    voSummary: 'Phir $8,000 lagaakar $15,000+ kamaaye',
    location: 'DressedStoreInterior3D_CounterHigh',
    visualAction: 'Round 2 tickets stack rapidly on left while $15,000+ cash payout climbs to 8 tiers',
    hasStateChange: true,
    heroProps: ['TicketExchangeCounter3D'],
    focalBounds: { center: [0.05, 1.18, 0.0], halfSize: [1.05, 0.65, 0.5] },
  },
  {
    id: 'quote',
    startFrame: F_QUOTE,
    endFrame: F_GRIND - 1,
    voSummary: 'Jerry muskuraakar bola yeh toh bas 6th class ki math hai',
    location: 'DressedStoreInterior3D',
    visualAction: 'Close-up of laughing Jerry holding cash fan actively lip-syncing his quote behind store counter',
    hasStateChange: true,
    heroProps: ['DressedStoreInterior3D', 'HandMoneyFanProp'],
  },
  {
    id: 'grind',
    startFrame: F_GRIND,
    endFrame: F_BIGWIN - 1,
    voSummary: 'Roz 10 ghante kitchen table par hazaaron paper tickets chhaantta',
    location: 'DressedKitchenSet',
    visualAction: 'Seated Jerry sorts sliding yellow tickets across kitchen table (knees under table) as clock sweeps 10 hrs & sorted pile towers',
    hasStateChange: true,
    heroProps: ['KineticSortingTable3D', 'DressedKitchenSet'],
    focalBounds: { center: [0.18, 1.1, 0.4], halfSize: [1.0, 0.75, 0.6] },
  },
  {
    id: 'bigwin',
    startFrame: F_BIGWIN,
    endFrame: F_AUDIT - 1,
    voSummary: 'Aur dekhte hi dekhte 26 million dollar yaani 200 crore jeet gaya',
    location: 'DressedHomeChillSet',
    visualAction: 'Three towering cash columns rise rapidly from 1->9 tiers beside cheering Jerry',
    hasStateChange: true,
    heroProps: ['DressedHomeChillSet', 'AnimatedCashPile3D', 'HandMoneyFanProp'],
    focalBounds: { center: [0.35, 0.95, 0.7], halfSize: [0.85, 0.65, 0.5] },
  },
  {
    id: 'audit',
    startFrame: F_AUDIT,
    endFrame: F_VERDICT - 1,
    voSummary: 'Sarkaari investigator fraud pakadne aaya',
    location: 'DressedInvestigatorOfficeSet',
    visualAction: 'Investigator leans forward sweeping brass magnifying glass over ticket sheaf and open ledger',
    hasStateChange: true,
    heroProps: ['EvidenceAuditDesk3D', 'HandMagnifierProp'],
    focalBounds: { center: [-0.05, 0.95, -0.2], halfSize: [0.95, 0.5, 0.45] },
  },
  {
    id: 'verdict',
    startFrame: F_VERDICT,
    endFrame: F_ENDING - 1,
    voSummary: 'Saare rules check karne ke baad hairaan hokar bola sab legal hai',
    location: 'DressedInvestigatorOfficeSet',
    visualAction: 'Investigator slams green stamp onto rulebook then throws hands up shocked speaking sab legal hai',
    hasStateChange: true,
    heroProps: ['EvidenceAuditDesk3D', 'HandRubberStampProp'],
    focalBounds: { center: [0.05, 1.0, -0.2], halfSize: [0.9, 0.55, 0.45] },
  },
  {
    id: 'ending_shutdown',
    startFrame: F_ENDING,
    endFrame: F_ENDING_PAYOFF - 1,
    voSummary: 'Lottery band ho gayi',
    location: 'KineticShutterBooth3D',
    visualAction: 'Steel rolling shutter slams down over State Lottery terminal while clerk slumps and SHUT DOWN seal locks',
    hasStateChange: true,
    heroProps: ['KineticShutterBooth3D'],
    focalBounds: { center: [0, 1.4, -0.2], halfSize: [1.05, 0.95, 0.5] },
  },
  {
    id: 'ending_payoff',
    startFrame: F_ENDING_PAYOFF,
    endFrame: TOTAL,
    voSummary: 'Par tab tak Jerry 200 crore ghar le ja chuka tha',
    location: 'DressedHomeChillSet',
    visualAction: 'Jerry lounges happily on living room sofa holding cash fan surrounded by towering 200-crore cash stacks',
    hasStateChange: true,
    heroProps: ['DressedHomeChillSet', 'AnimatedCashPile3D', 'HandMoneyFanProp'],
    focalBounds: { center: [0.25, 0.95, 0.65], halfSize: [0.95, 0.65, 0.5] },
  },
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
