import type { CameraIntentId, CameraKeyframe, CameraPace, RoomBounds, Vec3 } from '../types.js';

export interface CameraPresetSpec {
  id: CameraIntentId;
  group: 'hook_scale' | 'shock_twist' | 'dialogue_hold';
  feel: string;
  useWhen: string;
  avoidWhen: string;
  defaultPace: CameraPace;
  maxPerEpisode?: number;
  requiresIndoorClearance?: boolean;
  typicalFoley: string;
  buildKeyframes: (params: {
    startFrame: number;
    endFrame: number;
    target: Vec3;
    distance?: number;
    roomBounds: RoomBounds;
  }) => CameraKeyframe[];
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

function clampPos(pos: Vec3, b: RoomBounds): Vec3 {
  return [
    Number(clamp(pos[0], b.minX + 0.2, b.maxX - 0.2).toFixed(3)),
    Number(clamp(pos[1], b.minY + 0.1, b.maxY - 0.2).toFixed(3)),
    Number(clamp(pos[2], b.minZ + 0.2, b.maxZ - 0.2).toFixed(3)),
  ];
}

function makeLinearMove(
  id: CameraIntentId,
  pace: CameraPace,
  startOffset: Vec3,
  endOffset: Vec3,
  startFov: number,
  endFov: number,
  roll?: number,
) {
  return ({
    startFrame,
    endFrame,
    target,
    distance = 3.8,
    roomBounds,
  }: {
    startFrame: number;
    endFrame: number;
    target: Vec3;
    distance?: number;
    roomBounds: RoomBounds;
  }): CameraKeyframe[] => {
    const scale = distance / 3.8;
    const p0: Vec3 = [
      target[0] + startOffset[0] * scale,
      target[1] + startOffset[1],
      target[2] + startOffset[2] * scale,
    ];
    const p1: Vec3 = [
      target[0] + endOffset[0] * scale,
      target[1] + endOffset[1],
      target[2] + endOffset[2] * scale,
    ];
    return [
      {
        frame: startFrame,
        pos: clampPos(p0, roomBounds),
        lookAt: target,
        fov: startFov,
        roll,
        pace,
        cut: true,
        intentId: id,
      },
      {
        frame: Math.max(startFrame + 1, endFrame - 2),
        pos: clampPos(p1, roomBounds),
        lookAt: target,
        fov: endFov,
        roll,
        pace,
        intentId: id,
      },
    ];
  };
}

export const CAMERA_PRESETS: Record<CameraIntentId, CameraPresetSpec> = {
  HOOK_ORBIT_PULLBACK: {
    id: 'HOOK_ORBIT_PULLBACK',
    group: 'hook_scale',
    feel: 'Low 3/4 action curve pulling back to wide',
    useWhen: 'Opening 0-3s stakes/anomaly reveal',
    avoidWhen: 'Slow dialogue explanations',
    defaultPace: 'action',
    typicalFoley: 'whoosh',
    buildKeyframes: makeLinearMove('HOOK_ORBIT_PULLBACK', 'action', [-0.9, 0.25, 3.2], [0.95, 0.45, 4.3], 42, 46),
  },
  FULL_ORBIT_180: {
    id: 'FULL_ORBIT_180',
    group: 'hook_scale',
    feel: 'Smooth 180° lateral arc around subject',
    useWhen: 'Introducing a hero object, machine, or key location',
    avoidWhen: 'Fast text reading or back-to-back beats',
    defaultPace: 'story',
    requiresIndoorClearance: true,
    typicalFoley: 'whoosh_soft',
    buildKeyframes: ({ startFrame, endFrame, target, distance = 3.6, roomBounds }) => {
      const mid = Math.round((startFrame + endFrame) / 2);
      return [
        { frame: startFrame, pos: clampPos([target[0] - distance, target[1] + 0.35, target[2] + 0.4], roomBounds), lookAt: target, fov: 44, pace: 'story', cut: true, intentId: 'FULL_ORBIT_180' },
        { frame: mid, pos: clampPos([target[0], target[1] + 0.5, target[2] + distance], roomBounds), lookAt: target, fov: 44, pace: 'story', intentId: 'FULL_ORBIT_180' },
        { frame: Math.max(mid + 1, endFrame - 2), pos: clampPos([target[0] + distance, target[1] + 0.35, target[2] + 0.4], roomBounds), lookAt: target, fov: 44, pace: 'story', intentId: 'FULL_ORBIT_180' },
      ];
    },
  },
  ORBIT_360_HERO: {
    id: 'ORBIT_360_HERO',
    group: 'hook_scale',
    feel: 'Full 360° 5-point centerpiece orbit',
    useWhen: 'Jaw-drop climax, grand prize, hero triumph (max 1x/episode)',
    avoidWhen: 'Narrow walls without clearance or >1x per episode',
    defaultPace: 'action',
    maxPerEpisode: 1,
    requiresIndoorClearance: true,
    typicalFoley: 'riser -> chime_up',
    buildKeyframes: ({ startFrame, endFrame, target, distance = 3.5, roomBounds }) => {
      const span = Math.max(4, endFrame - startFrame - 2);
      const pts: CameraKeyframe[] = [];
      for (let i = 0; i <= 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        pts.push({
          frame: Math.round(startFrame + (span * i) / 4),
          pos: clampPos(
            [target[0] + Math.sin(angle) * distance, target[1] + 0.42, target[2] + Math.cos(angle) * distance],
            roomBounds,
          ),
          lookAt: target,
          fov: 45,
          pace: 'action',
          cut: i === 0,
          intentId: 'ORBIT_360_HERO',
        });
      }
      return pts;
    },
  },
  CRANE_BOOM_UP_REVEAL: {
    id: 'CRANE_BOOM_UP_REVEAL',
    group: 'hook_scale',
    feel: 'Low close-up booming upward into high wide',
    useWhen: 'Showing sudden scale (piles, crowds, chaos, big room)',
    avoidWhen: 'Intimate whispered quotes',
    defaultPace: 'story',
    typicalFoley: 'riser',
    buildKeyframes: makeLinearMove('CRANE_BOOM_UP_REVEAL', 'story', [0.0, -0.35, 2.5], [0.4, 1.35, 4.4], 40, 48),
  },
  CONTEXT_HIGH_WIDE: {
    id: 'CONTEXT_HIGH_WIDE',
    group: 'hook_scale',
    feel: 'Elevated wide sweeping across space',
    useWhen: 'Establishing a brand-new location/geography',
    avoidWhen: 'Emotional reaction moments',
    defaultPace: 'story',
    typicalFoley: 'whoosh_soft',
    buildKeyframes: makeLinearMove('CONTEXT_HIGH_WIDE', 'story', [-1.2, 0.95, 4.4], [0.95, 0.85, 4.0], 46, 45),
  },
  DOLLY_ZOOM_VERTIGO: {
    id: 'DOLLY_ZOOM_VERTIGO',
    group: 'shock_twist',
    feel: 'Push in + widening FOV (scale warp)',
    useWhen: 'Sudden realization, trap sprung, panic twist (max 1x/episode)',
    avoidWhen: 'Calm setup beats',
    defaultPace: 'action',
    maxPerEpisode: 1,
    typicalFoley: 'dramatic_hit',
    buildKeyframes: makeLinearMove('DOLLY_ZOOM_VERTIGO', 'action', [0.0, 0.15, 4.1], [0.0, 0.15, 2.1], 32, 58),
  },
  DUTCH_TILT_TENSION: {
    id: 'DUTCH_TILT_TENSION',
    group: 'shock_twist',
    feel: 'Creeping push-in + subtle roll (+0.075 rad)',
    useWhen: 'Suspicion, rule-breaking, loophole, investigation',
    avoidWhen: 'Happy/neutral payoffs',
    defaultPace: 'story',
    typicalFoley: 'tick',
    buildKeyframes: makeLinearMove('DUTCH_TILT_TENSION', 'story', [-0.4, 0.2, 3.8], [0.15, 0.18, 2.8], 42, 38, 0.075),
  },
  RACK_PUSH_PUNCHIN: {
    id: 'RACK_PUSH_PUNCHIN',
    group: 'shock_twist',
    feel: 'Fast tight compression push-in',
    useWhen: 'Hard punchline, key reveal word, sudden number',
    avoidWhen: 'Continuous panning scenes',
    defaultPace: 'action',
    typicalFoley: 'thud',
    buildKeyframes: makeLinearMove('RACK_PUSH_PUNCHIN', 'action', [0.15, 0.15, 3.8], [0.0, 0.12, 2.25], 44, 34),
  },
  WHIP_PAN_REVEAL: {
    id: 'WHIP_PAN_REVEAL',
    group: 'shock_twist',
    feel: 'Snappy lateral snap from A -> B',
    useWhen: 'Fast cause-to-effect jump or comic reaction reveal',
    avoidWhen: 'Multi-second reading holds',
    defaultPace: 'action',
    typicalFoley: 'whoosh',
    buildKeyframes: makeLinearMove('WHIP_PAN_REVEAL', 'action', [-1.8, 0.22, 3.4], [1.2, 0.22, 3.2], 42, 42),
  },
  TWIST_CU_TO_PULLBACK: {
    id: 'TWIST_CU_TO_PULLBACK',
    group: 'shock_twist',
    feel: 'Tight face CU exploding outward to wide',
    useWhen: 'Showing the hidden reality behind a reaction',
    avoidWhen: 'Quiet endings',
    defaultPace: 'action',
    typicalFoley: 'dramatic_hit',
    buildKeyframes: makeLinearMove('TWIST_CU_TO_PULLBACK', 'action', [0.1, 0.18, 2.1], [-0.45, 0.55, 4.4], 34, 48),
  },
  DIALOGUE_2SHOT_TO_OTS: {
    id: 'DIALOGUE_2SHOT_TO_OTS',
    group: 'dialogue_hold',
    feel: 'Single-side lateral push into OTS',
    useWhen: 'Two-character conversation / confrontation',
    avoidWhen: 'Crossing the 180° line through a listener head',
    defaultPace: 'calm',
    typicalFoley: 'whoosh_soft',
    buildKeyframes: makeLinearMove('DIALOGUE_2SHOT_TO_OTS', 'calm', [0.85, 0.25, 3.9], [0.42, 0.18, 2.45], 42, 38),
  },
  SIDE_TRACK_WALK: {
    id: 'SIDE_TRACK_WALK',
    group: 'dialogue_hold',
    feel: 'Lateral side tracking matching actor walk',
    useWhen: 'Walking/journeying past dressed storefront/street',
    avoidWhen: 'Stationary standing beats',
    defaultPace: 'story',
    typicalFoley: 'footsteps',
    buildKeyframes: makeLinearMove('SIDE_TRACK_WALK', 'story', [-1.4, 0.22, 3.6], [1.4, 0.22, 3.6], 43, 43),
  },
  PENDULUM_PARALLAX_GLIDE: {
    id: 'PENDULUM_PARALLAX_GLIDE',
    group: 'dialogue_hold',
    feel: 'Gentle left <-> right depth arc',
    useWhen: 'Keeping calm explanations/reaction holds visually alive',
    avoidWhen: 'Action impacts',
    defaultPace: 'calm',
    typicalFoley: 'none',
    buildKeyframes: makeLinearMove('PENDULUM_PARALLAX_GLIDE', 'calm', [-0.65, 0.2, 3.7], [0.65, 0.2, 3.7], 41, 41),
  },
  PROP_MACRO_CU: {
    id: 'PROP_MACRO_CU',
    group: 'dialogue_hold',
    feel: 'Tight 28-30° macro close-up',
    useWhen: 'Reading brochure, checking ticket, key hand prop',
    avoidWhen: 'Full-body choreography',
    defaultPace: 'calm',
    typicalFoley: 'paper_snap',
    buildKeyframes: makeLinearMove('PROP_MACRO_CU', 'calm', [-0.18, 0.14, 2.3], [0.18, 0.12, 2.1], 30, 28),
  },
  MACRO_TOPDOWN_DESK: {
    id: 'MACRO_TOPDOWN_DESK',
    group: 'dialogue_hold',
    feel: 'Elevated tabletop macro',
    useWhen: 'Sorting tickets, stamping ledger, inspecting evidence',
    avoidWhen: 'Wide street actions',
    defaultPace: 'calm',
    typicalFoley: 'stamp',
    buildKeyframes: makeLinearMove('MACRO_TOPDOWN_DESK', 'calm', [-0.25, 1.55, 2.1], [0.25, 1.38, 1.85], 40, 38),
  },
  LOW_ANGLE_POWER: {
    id: 'LOW_ANGLE_POWER',
    group: 'dialogue_hold',
    feel: 'Below-eye upward heroic/threat angle',
    useWhen: 'Authority figure, villain reveal, boss/judge entry',
    avoidWhen: 'Vulnerable/defeated beats',
    defaultPace: 'story',
    typicalFoley: 'thud',
    buildKeyframes: makeLinearMove('LOW_ANGLE_POWER', 'story', [0.25, -0.42, 3.1], [-0.15, -0.35, 2.65], 40, 38),
  },
  INWORLD_XRAY_HOLD: {
    id: 'INWORLD_XRAY_HOLD',
    group: 'dialogue_hold',
    feel: 'Offset lateral hold clearing sightline',
    useWhen: 'Short in-world prop/board callout beside actor',
    avoidWhen: 'Heavy abstract math (use explainer cutaway instead)',
    defaultPace: 'calm',
    typicalFoley: 'ding',
    buildKeyframes: makeLinearMove('INWORLD_XRAY_HOLD', 'calm', [0.45, 0.32, 4.1], [-0.15, 0.28, 3.85], 44, 42),
  },
  KARMIC_CALM_ENDING: {
    id: 'KARMIC_CALM_ENDING',
    group: 'dialogue_hold',
    feel: 'Gentle slow pullback settling calm',
    useWhen: 'Final payoff / ironic triumph / seamless end beat',
    avoidWhen: 'Mid-video action',
    defaultPace: 'calm',
    typicalFoley: 'cash',
    buildKeyframes: makeLinearMove('KARMIC_CALM_ENDING', 'calm', [-0.35, 0.25, 3.7], [0.35, 0.42, 4.45], 42, 45),
  },
};

export const CAMERA_PRESET_LIST: CameraPresetSpec[] = Object.values(CAMERA_PRESETS);
