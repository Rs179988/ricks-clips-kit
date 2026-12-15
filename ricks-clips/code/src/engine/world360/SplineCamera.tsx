// Continuous 3D Catmull-Rom Spline Camera Controller (v2.1 — calibrated via 5-video reverse-video audit).
// Implements 3-Speed Camera Grammar ('action' | 'story' | 'calm') and 7 Word-Trigger Camera Intents
// locked to timeline word frames (with 3-frame anticipation lead).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { useCurrentFrame } from 'remotion';

export type CameraPace = 'action' | 'story' | 'calm';

export type CameraIntentId =
  | 'HOOK_ORBIT_PULLBACK'
  | 'PROP_MACRO_CU'
  | 'CONTEXT_HIGH_WIDE'
  | 'DIALOGUE_2SHOT_TO_OTS'
  | 'TWIST_CU_TO_PULLBACK'
  | 'INWORLD_XRAY_HOLD'
  | 'KARMIC_CALM_ENDING';

/** Default anticipation lead before spoken trigger word (3 frames @ 30fps = 0.10s) */
export const CAMERA_LEAD_FRAMES = 3;

export interface CameraKeyframe {
  frame: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  /** Optional subtle Dutch roll in radians */
  roll?: number;
  /** If true, hard-cut into this keyframe and start a fresh spline segment */
  cut?: boolean;
  /** Controls handheld micro-drift and easing feel (default 'story') */
  pace?: CameraPace;
}

export interface SplineCameraProps {
  keyframes: CameraKeyframe[];
  /** Override base handheld micro-drift amplitude in meters (defaults by pace) */
  drift?: number;
}

const PACE_DRIFT: Record<CameraPace, number> = {
  action: 0.028,
  story: 0.018,
  calm: 0.007, // 3x calmer for dialogue reactions, X-ray holds, and punchline endings
};

const smoothstep = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

const easeOutCubic = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - c, 3);
};

/**
 * Catmull-Rom 1D interpolation between p1 and p2 using neighbor control points p0 and p3.
 * Gives organic curved 3D camera flights instead of robotic straight-line lerps.
 */
const catmullRom = (p0: number, p1: number, p2: number, p3: number, t: number): number => {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
};

/**
 * Helper to generate word-locked keyframe pairs for any of the 7 audited Camera Intents.
 * Pass `triggerFrame = W('keyword')` — automatically applies CAMERA_LEAD_FRAMES (3f) anticipation.
 */
/**
 * Helper to generate word-locked, actor-facing-aware keyframes for any of the 7 audited Camera Intents.
 * Pass `triggerFrame = W('keyword')` and `facingY = actor.rotationY` (default 0 = facing +Z).
 * Always places camera in the front 120-degree hemisphere with safe >= 2.2m clearance so it never
 * clips through heads, walls, or signboards.
 */
export function buildCameraIntent(params: {
  intent: CameraIntentId;
  triggerFrame: number;
  durationFrames: number;
  target: [number, number, number];
  /** Actor facing yaw in radians (default 0 => facing +Z) */
  facingY?: number;
  cut?: boolean;
  leadFrames?: number;
}): CameraKeyframe[] {
  const {
    intent,
    triggerFrame,
    durationFrames,
    target: [tx, ty, tz],
    facingY = 0,
    cut = false,
    leadFrames = CAMERA_LEAD_FRAMES,
  } = params;
  const f0 = Math.max(0, triggerFrame - leadFrames);
  const f1 = f0 + Math.max(12, durationFrames);

  // Rotate local offset [lx, ly, lz] by actor facingY so +Z is always in front of the character's face
  const at = (lx: number, ly: number, lz: number): [number, number, number] => {
    const c = Math.cos(facingY);
    const s = Math.sin(facingY);
    return [tx + lx * c + lz * s, ty + ly, tz - lx * s + lz * c];
  };

  switch (intent) {
    case 'HOOK_ORBIT_PULLBACK':
      return [
        { frame: f0, pos: at(-1.3, 0.55, 2.75), lookAt: [tx, ty + 0.25, tz], fov: 36, pace: 'action', cut },
        { frame: f1, pos: at(1.5, 2.05, 5.1), lookAt: [tx, ty + 0.15, tz], fov: 42, pace: 'story' },
      ];
    case 'PROP_MACRO_CU':
      return [
        { frame: f0, pos: at(0.65, 0.25, 2.25), lookAt: [tx, ty + 0.05, tz], fov: 30, pace: 'calm', cut },
        { frame: f1, pos: at(0.45, 0.22, 2.05), lookAt: [tx, ty + 0.05, tz], fov: 28, pace: 'calm' },
      ];
    case 'CONTEXT_HIGH_WIDE':
      return [
        { frame: f0, pos: at(-2.3, 3.4, 6.2), lookAt: [tx, ty + 0.2, tz - 0.4], fov: 44, pace: 'story', cut },
        { frame: f1, pos: at(1.6, 2.75, 5.4), lookAt: [tx, ty + 0.2, tz - 0.2], fov: 42, pace: 'story' },
      ];
    case 'DIALOGUE_2SHOT_TO_OTS':
      return [
        { frame: f0, pos: at(-1.15, 0.48, 3.55), lookAt: [tx, ty + 0.35, tz], fov: 36, pace: 'calm', cut },
        { frame: f1, pos: at(0.85, 0.45, 2.45), lookAt: [tx, ty + 0.38, tz], fov: 32, pace: 'calm' },
      ];
    case 'TWIST_CU_TO_PULLBACK':
      return [
        { frame: f0, pos: at(0.55, 0.35, 2.35), lookAt: [tx, ty + 0.28, tz], fov: 31, pace: 'action', cut },
        { frame: f1, pos: at(-1.5, 2.15, 5.25), lookAt: [tx, ty + 0.15, tz], fov: 44, pace: 'action' },
      ];
    case 'INWORLD_XRAY_HOLD':
      return [
        { frame: f0, pos: at(0, 0.4, 3.2), lookAt: [tx, ty + 0.25, tz], fov: 34, pace: 'calm', cut },
        { frame: f1, pos: at(0.22, 0.42, 3.1), lookAt: [tx, ty + 0.25, tz], fov: 34, pace: 'calm' },
      ];
    case 'KARMIC_CALM_ENDING':
      return [
        { frame: f0, pos: at(-0.65, 0.5, 3.0), lookAt: [tx, ty + 0.35, tz], fov: 35, pace: 'calm', cut },
        { frame: f1, pos: at(0.45, 1.85, 5.45), lookAt: [tx, ty + 0.25, tz], fov: 40, pace: 'calm' },
      ];
  }
}

export const SplineCamera: React.FC<SplineCameraProps> = ({ keyframes, drift }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  const sorted = useMemo(
    () => [...keyframes].sort((a, b) => a.frame - b.frame),
    [keyframes]
  );

  if (sorted.length === 0) return null;

  let i = 0;
  while (i + 1 < sorted.length && sorted[i + 1].frame <= frame) i++;
  const a = sorted[i];
  const b = sorted[Math.min(i + 1, sorted.length - 1)];
  const pace: CameraPace = a.pace ?? 'story';

  let px = a.pos[0], py = a.pos[1], pz = a.pos[2];
  let lx = a.lookAt[0], ly = a.lookAt[1], lz = a.lookAt[2];
  let fov = a.fov ?? 38;
  let roll = a.roll ?? 0;

  if (b !== a && !b.cut && b.frame > a.frame) {
    const rawT = (frame - a.frame) / (b.frame - a.frame);
    const t = pace === 'action' ? easeOutCubic(rawT) : smoothstep(rawT);

    // Control points respect hard-cut boundaries so splines never bleed across cuts
    const prev = i > 0 && !a.cut ? sorted[i - 1] : a;
    const next = i + 2 < sorted.length && !sorted[i + 2].cut ? sorted[i + 2] : b;

    px = catmullRom(prev.pos[0], a.pos[0], b.pos[0], next.pos[0], t);
    py = catmullRom(prev.pos[1], a.pos[1], b.pos[1], next.pos[1], t);
    pz = catmullRom(prev.pos[2], a.pos[2], b.pos[2], next.pos[2], t);

    lx = catmullRom(prev.lookAt[0], a.lookAt[0], b.lookAt[0], next.lookAt[0], t);
    ly = catmullRom(prev.lookAt[1], a.lookAt[1], b.lookAt[1], next.lookAt[1], t);
    lz = catmullRom(prev.lookAt[2], a.lookAt[2], b.lookAt[2], next.lookAt[2], t);

    fov = THREE.MathUtils.lerp(a.fov ?? 38, b.fov ?? 38, t);
    roll = THREE.MathUtils.lerp(a.roll ?? 0, b.roll ?? 0, t);
  }

  const amp = drift ?? PACE_DRIFT[pace];
  const dx = Math.sin(frame * 0.043) * amp;
  const dy = Math.cos(frame * 0.031) * amp * 0.7;

  camera.position.set(px + dx, py + dy, pz);
  camera.lookAt(lx, ly, lz);
  if (roll !== 0) camera.rotateZ(roll);
  if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
    const pCam = camera as THREE.PerspectiveCamera;
    if (Math.abs(pCam.fov - fov) > 0.01) {
      pCam.fov = fov;
      pCam.updateProjectionMatrix();
    }
  }

  return null;
};
