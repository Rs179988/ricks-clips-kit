// v5.0 TEMPLATE stage: Exports SCENE_QA for check_spline_scene.ts + uses 18-move SplineCamera library.
import { TOTAL, shotAt, isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import type { PersonP } from '../../engine/chars/rig';
import type { SplineSceneQaManifest } from '../../engine/check/check_spline_scene';
import { type CameraKeyframe, type RoomBounds } from '../../engine/world360';
import { SHOT_START as S } from './timeline';

export { TOTAL, shotAt };

export const ROOM_BOUNDS: RoomBounds = { minX: -5.2, maxX: 5.2, minY: 0.4, maxY: 4.2, minZ: -4.5, maxZ: 5.5 };

const fQuote = S.quote ?? 90;
const fEnd = S.ending ?? 180;

export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  // 9:16-safe angled 3/4 hook pullback keeping both actors unclipped
  { frame: 0, pos: [-1.15, 1.48, 4.75], lookAt: [0.15, 1.25, 0.55], fov: 45, pace: 'action', cut: true },
  { frame: Math.max(15, fQuote - 5), pos: [1.05, 1.75, 5.25], lookAt: [0.15, 1.25, 0.55], fov: 45, pace: 'story' },
  // 9:16-safe strong lateral OTS dialogue push (breaks frontal Z-axis!)
  { frame: fQuote, pos: [1.95, 1.56, 4.75], lookAt: [0.15, 1.25, 0.52], fov: 46, pace: 'calm', cut: true },
  { frame: Math.max(fQuote + 15, fEnd - 5), pos: [1.55, 1.52, 4.45], lookAt: [0.15, 1.25, 0.52], fov: 45, pace: 'calm' },
  // Calm karmic pullback (angled 3/4 keeping both actors inside 9:16 safe bounds)
  { frame: fEnd, pos: [-1.45, 1.65, 5.15], lookAt: [0.15, 1.25, 0.52], fov: 46, pace: 'calm', cut: true },
  { frame: Math.max(fEnd + 15, TOTAL), pos: [1.15, 1.95, 5.45], lookAt: [0.15, 1.25, 0.52], fov: 47, pace: 'calm' },
];

export const SCENE_QA: SplineSceneQaManifest = {
  cameraKeyframes: CAMERA_KEYFRAMES,
  roomBounds: ROOM_BOUNDS,
  cards: [],
  actors: [
    { id: 'hero', startFrame: 0, endFrame: TOTAL, position: [-0.32, 0, 0.6], talk: (f) => isSpeaking(SPEAKER_SPANS, 'hero', f) },
    { id: 'staff', startFrame: 0, endFrame: TOTAL, position: [0.62, 0, 0.45], talk: (f) => isSpeaking(SPEAKER_SPANS, 'staff', f) },
  ],
  beats: [
    {
      id: 'hook',
      startFrame: 0,
      endFrame: fQuote - 1,
      voSummary: 'Opening walk-in and setup',
      location: 'indoor_lounge',
      visualAction: 'Hero walks across floor toward staff',
      hasStateChange: true,
      heroProps: ['WorldShell'],
    },
    {
      id: 'quote',
      startFrame: fQuote,
      endFrame: fEnd - 1,
      voSummary: 'Hero confronts staff with evidence',
      location: 'indoor_lounge',
      visualAction: 'Hero extends hand presenting case while staff reacts shocked',
      hasStateChange: true,
      heroProps: ['WorldShell'],
    },
    {
      id: 'ending',
      startFrame: fEnd,
      endFrame: TOTAL,
      voSummary: 'Payoff resolution',
      location: 'indoor_lounge',
      visualAction: 'Hero stands proud while staff slumps in defeat',
      hasStateChange: true,
      heroProps: ['WorldShell'],
    },
  ],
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
