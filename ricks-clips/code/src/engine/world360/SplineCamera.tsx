// Continuous 3D Catmull-Rom Spline Camera Controller (v3.0).
// Supports 3-Speed Camera Grammar ('action' | 'story' | 'calm'), 7 Word-Trigger Camera Intents,
// live actor-tracking (getActorPose) so moving/turning actors are never missed, and roomBounds clamping.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { useCurrentFrame } from 'remotion';

export type CameraPace = 'action' | 'story' | 'calm';

export type CameraIntentId =
  | 'HOOK_ORBIT_PULLBACK'
  | 'PROP_MACRO_CU'
  | 'MACRO_TOPDOWN_DESK'
  | 'CONTEXT_HIGH_WIDE'
  | 'LOW_ANGLE_POWER'
  | 'SIDE_TRACK_WALK'
  | 'DIALOGUE_2SHOT_TO_OTS'
  | 'TWIST_CU_TO_PULLBACK'
  | 'INWORLD_XRAY_HOLD'
  | 'KARMIC_CALM_ENDING'
  | 'FULL_ORBIT_180'
  | 'ORBIT_360_HERO'
  | 'DOLLY_ZOOM_VERTIGO'
  | 'WHIP_PAN_REVEAL'
  | 'CRANE_BOOM_UP_REVEAL'
  | 'DUTCH_TILT_TENSION'
  | 'RACK_PUSH_PUNCHIN'
  | 'PENDULUM_PARALLAX_GLIDE';

/** Default anticipation lead before spoken trigger word (3 frames @ 30fps = 0.10s) */
export const CAMERA_LEAD_FRAMES = 3;

export interface RoomBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

export interface ActorPoseSample {
  pos: [number, number, number];
  facingY?: number;
}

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
  /** Optional live actor tracker: when set, camera continuously tracks the moving actor's live head */
  followActor?: (frame: number) => ActorPoseSample;
  /** Optional local camera offset relative to followActor's live pos & facingY */
  followOffset?: [number, number, number];
  /** Vertical lookAt height offset above actor floor Y (default 1.35m = face/chest level) */
  followLookY?: number;
}

export interface SplineCameraProps {
  keyframes: CameraKeyframe[];
  /** Override base handheld micro-drift amplitude in meters (defaults by pace) */
  drift?: number;
  /** Optional indoor room bounds clamp so wide/pullback shots never clip outside walls or ceilings */
  roomBounds?: RoomBounds;
}

const PACE_DRIFT: Record<CameraPace, number> = {
  action: 0.028,
  story: 0.018,
  calm: 0.007,
};

const smoothstep = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

const easeOutCubic = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - c, 3);
};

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

const rotateLocal = (
  origin: [number, number, number],
  offset: [number, number, number],
  facingY: number
): [number, number, number] => {
  const c = Math.cos(facingY);
  const s = Math.sin(facingY);
  return [
    origin[0] + offset[0] * c + offset[2] * s,
    origin[1] + offset[1],
    origin[2] - offset[0] * s + offset[2] * c,
  ];
};

/**
 * Helper to generate word-locked, actor-facing-aware keyframes for any of the 7 audited Camera Intents.
 * Pass `triggerFrame = W('keyword')` and either static `target` + `facingY` OR live `getActorPose(frame)`.
 */
export function buildCameraIntent(params: {
  intent: CameraIntentId;
  triggerFrame: number;
  durationFrames: number;
  target: [number, number, number];
  /** Actor facing yaw in radians (default 0 => facing +Z) */
  facingY?: number;
  /** Optional live actor pose sampler so moving characters are tracked every frame */
  getActorPose?: (frame: number) => ActorPoseSample;
  cut?: boolean;
  leadFrames?: number;
  /** Lateral shoulder side for OTS / XRAY intents so camera never crosses behind a foreground head */
  side?: 'left' | 'right';
}): CameraKeyframe[] {
  const {
    intent,
    triggerFrame,
    durationFrames,
    target: [tx, ty, tz],
    facingY = 0,
    getActorPose,
    cut = false,
    leadFrames = CAMERA_LEAD_FRAMES,
    side = 'right',
  } = params;
  const sgn = side === 'left' ? -1 : 1;
  const f0 = Math.max(0, triggerFrame - leadFrames);
  const f1 = f0 + Math.max(12, durationFrames);

  const at = (lx: number, ly: number, lz: number): [number, number, number] =>
    rotateLocal([tx, ty, tz], [lx, ly, lz], facingY);

  const live = (offset: [number, number, number], lookY = 1.35) =>
    getActorPose
      ? { followActor: getActorPose, followOffset: offset, followLookY: lookY }
      : {};

  switch (intent) {
    case 'HOOK_ORBIT_PULLBACK':
      return [
        { frame: f0, pos: at(-1.3, 0.55, 2.75), lookAt: [tx, ty + 0.25, tz], fov: 36, pace: 'action', cut, ...live([-1.3, 1.55, 2.75]) },
        { frame: f1, pos: at(1.5, 2.05, 5.1), lookAt: [tx, ty + 0.15, tz], fov: 42, pace: 'story', ...live([1.5, 2.55, 4.6]) },
      ];
    case 'PROP_MACRO_CU':
      return [
        { frame: f0, pos: at(0.65, 0.25, 2.25), lookAt: [tx, ty + 0.05, tz], fov: 30, pace: 'calm', cut, ...live([0.65, 1.25, 2.25], 1.15) },
        { frame: f1, pos: at(0.45, 0.22, 2.05), lookAt: [tx, ty + 0.05, tz], fov: 28, pace: 'calm', ...live([0.45, 1.22, 2.05], 1.15) },
      ];
    case 'MACRO_TOPDOWN_DESK':
      return [
        { frame: f0, pos: at(sgn * 0.95, 1.65, 2.35), lookAt: [tx, ty - 0.15, tz], fov: 38, pace: 'story', cut },
        { frame: f1, pos: at(sgn * 0.55, 1.85, 2.05), lookAt: [tx, ty - 0.15, tz], fov: 35, pace: 'calm' },
      ];
    case 'LOW_ANGLE_POWER':
      return [
        { frame: f0, pos: at(sgn * 1.15, -0.35, 2.85), lookAt: [tx, ty + 0.35, tz], fov: 36, pace: 'story', cut, ...live([sgn * 1.15, 0.85, 2.85], 1.45) },
        { frame: f1, pos: at(sgn * 0.85, -0.25, 2.45), lookAt: [tx, ty + 0.38, tz], fov: 34, pace: 'calm', ...live([sgn * 0.85, 0.92, 2.45], 1.45) },
      ];
    case 'SIDE_TRACK_WALK':
      return [
        { frame: f0, pos: at(sgn * 2.05, 0.35, 2.35), lookAt: [tx, ty + 0.2, tz], fov: 40, pace: 'story', cut, ...live([sgn * 2.05, 1.45, 2.35], 1.25) },
        { frame: f1, pos: at(sgn * 1.85, 0.40, 2.15), lookAt: [tx, ty + 0.2, tz], fov: 38, pace: 'story', ...live([sgn * 1.85, 1.45, 2.15], 1.25) },
      ];
    case 'CONTEXT_HIGH_WIDE':
      return [
        { frame: f0, pos: at(-2.3, 3.4, 6.2), lookAt: [tx, ty + 0.2, tz - 0.4], fov: 44, pace: 'story', cut, ...live([-2.1, 3.2, 5.2], 1.2) },
        { frame: f1, pos: at(1.6, 2.75, 5.4), lookAt: [tx, ty + 0.2, tz - 0.2], fov: 42, pace: 'story', ...live([1.5, 2.6, 4.6], 1.2) },
      ];
    case 'DIALOGUE_2SHOT_TO_OTS':
      // Stay cleanly on ONE lateral side outside foreground shoulder (never sweep across x=0 through a listener's head)
      return [
        { frame: f0, pos: at(sgn * 1.05, 0.48, 3.15), lookAt: [tx, ty + 0.35, tz], fov: 35, pace: 'calm', cut, ...live([sgn * 1.05, 1.48, 3.15], 1.42) },
        { frame: f1, pos: at(sgn * 0.72, 0.46, 2.35), lookAt: [tx, ty + 0.38, tz], fov: 32, pace: 'calm', ...live([sgn * 0.72, 1.46, 2.35], 1.42) },
      ];
    case 'TWIST_CU_TO_PULLBACK':
      return [
        { frame: f0, pos: at(0.55, 0.35, 2.35), lookAt: [tx, ty + 0.28, tz], fov: 31, pace: 'action', cut, ...live([0.55, 1.42, 2.35], 1.42) },
        { frame: f1, pos: at(-1.5, 2.15, 5.25), lookAt: [tx, ty + 0.15, tz], fov: 44, pace: 'action', ...live([-1.5, 2.45, 4.75], 1.25) },
      ];
    case 'INWORLD_XRAY_HOLD':
      // Offset laterally so opposing characters never block the X-ray / ledger sightline
      return [
        { frame: f0, pos: at(sgn * 0.82, 0.48, 3.25), lookAt: [tx, ty + 0.28, tz], fov: 36, pace: 'calm', cut, ...live([sgn * 0.82, 1.48, 3.25], 1.38) },
        { frame: f1, pos: at(sgn * 0.96, 0.50, 3.10), lookAt: [tx, ty + 0.28, tz], fov: 35, pace: 'calm', ...live([sgn * 0.96, 1.50, 3.10], 1.38) },
      ];
    case 'KARMIC_CALM_ENDING':
      return [
        { frame: f0, pos: at(-0.65, 0.5, 3.0), lookAt: [tx, ty + 0.35, tz], fov: 35, pace: 'calm', cut, ...live([-0.65, 1.48, 3.0], 1.42) },
        { frame: f1, pos: at(0.45, 1.85, 5.45), lookAt: [tx, ty + 0.25, tz], fov: 40, pace: 'calm', ...live([0.45, 2.25, 4.9], 1.3) },
      ];
    case 'FULL_ORBIT_180': {
      // Smooth 180-degree lateral arc (left -> front -> right or reversed via side)
      const r = 3.6;
      const mid = Math.round((f0 + f1) * 0.5);
      return [
        { frame: f0, pos: at(-sgn * r, 0.45, 0.9), lookAt: [tx, ty + 0.28, tz], fov: 40, pace: 'story', cut },
        { frame: mid, pos: at(0, 0.55, r), lookAt: [tx, ty + 0.28, tz], fov: 38, pace: 'story' },
        { frame: f1, pos: at(sgn * r, 0.48, 0.9), lookAt: [tx, ty + 0.28, tz], fov: 40, pace: 'story' },
      ];
    }
    case 'ORBIT_360_HERO': {
      // 5-point smooth 360-degree centerpiece showcase orbit (best for hero reveals / big wins)
      const r = 3.9;
      const pts: CameraKeyframe[] = [];
      for (let step = 0; step <= 4; step++) {
        const ang = (step / 4) * Math.PI * 2 * sgn;
        const fr = Math.round(f0 + ((f1 - f0) * step) / 4);
        pts.push({
          frame: fr,
          pos: at(Math.sin(ang) * r, 0.62 + (step % 2) * 0.14, Math.cos(ang) * r),
          lookAt: [tx, ty + 0.28, tz],
          fov: 40,
          pace: 'story',
          cut: step === 0 ? cut : false,
        });
      }
      return pts;
    }
    case 'DOLLY_ZOOM_VERTIGO':
      // Classic shock/realization move: camera pushes closer while FOV widens for unsettling scale warp
      return [
        { frame: f0, pos: at(sgn * 0.42, 0.36, 4.45), lookAt: [tx, ty + 0.28, tz], fov: 28, pace: 'action', cut },
        { frame: f1, pos: at(sgn * 0.26, 0.34, 2.35), lookAt: [tx, ty + 0.28, tz], fov: 56, pace: 'action' },
      ];
    case 'WHIP_PAN_REVEAL': {
      // Fast lateral snap revealing subject B from subject A
      const snap = f0 + Math.max(8, Math.round((f1 - f0) * 0.35));
      return [
        { frame: f0, pos: at(-sgn * 1.4, 0.42, 3.6), lookAt: [tx - sgn * 1.6, ty + 0.25, tz], fov: 40, pace: 'action', cut },
        { frame: snap, pos: at(sgn * 0.55, 0.42, 3.55), lookAt: [tx, ty + 0.25, tz], fov: 39, pace: 'action' },
        { frame: f1, pos: at(sgn * 0.72, 0.40, 3.35), lookAt: [tx, ty + 0.25, tz], fov: 38, pace: 'calm' },
      ];
    }
    case 'CRANE_BOOM_UP_REVEAL':
      // Low close-up rising high to reveal scale (crowds, cash piles, huge set)
      return [
        { frame: f0, pos: at(sgn * 0.55, 0.05, 2.65), lookAt: [tx, ty + 0.20, tz], fov: 36, pace: 'story', cut },
        { frame: f1, pos: at(sgn * 0.95, 2.75, 5.25), lookAt: [tx, ty + 0.10, tz - 0.3], fov: 46, pace: 'story' },
      ];
    case 'DUTCH_TILT_TENSION':
      // Subtle creeping roll tilt + push-in for suspicion, loopholes, investigations, rule-breaking
      return [
        { frame: f0, pos: at(sgn * 1.05, 0.34, 3.95), lookAt: [tx, ty + 0.26, tz], fov: 40, roll: 0, pace: 'story', cut },
        { frame: f1, pos: at(sgn * 0.72, 0.30, 3.10), lookAt: [tx, ty + 0.26, tz], fov: 37, roll: sgn * 0.075, pace: 'calm' },
      ];
    case 'RACK_PUSH_PUNCHIN':
      // Snappy compression push-in landing right on a punchline or shock reveal word
      return [
        { frame: f0, pos: at(sgn * 0.68, 0.38, 3.85), lookAt: [tx, ty + 0.30, tz], fov: 41, pace: 'action', cut },
        { frame: f1, pos: at(sgn * 0.42, 0.36, 2.45), lookAt: [tx, ty + 0.30, tz], fov: 31, pace: 'action' },
      ];
    case 'PENDULUM_PARALLAX_GLIDE': {
      // Gentle left-to-right arc that keeps dialogue/explaining beats alive with smooth depth parallax
      const mid = Math.round((f0 + f1) * 0.5);
      return [
        { frame: f0, pos: at(-1.05, 0.42, 3.85), lookAt: [tx, ty + 0.26, tz], fov: 40, pace: 'calm', cut },
        { frame: mid, pos: at(0, 0.48, 3.65), lookAt: [tx, ty + 0.26, tz], fov: 39, pace: 'calm' },
        { frame: f1, pos: at(1.05, 0.42, 3.85), lookAt: [tx, ty + 0.26, tz], fov: 40, pace: 'calm' },
      ];
    }
  }
}

export interface EvaluatedSplineCam {
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
  roll: number;
  cut: boolean;
}

/** Deterministic pure sampler shared by <SplineCamera /> and pre-render 9:16 framing gates. */
export function evaluateSplineCamera(
  sorted: readonly CameraKeyframe[],
  frame: number,
  drift?: number,
  roomBounds?: RoomBounds
): EvaluatedSplineCam | null {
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

  if (a.followActor) {
    // Live actor tracking mode: smoothly interpolate local offset while following live actor pos & facingY
    const rawT = b !== a && !b.cut && b.frame > a.frame ? (frame - a.frame) / (b.frame - a.frame) : 0;
    const t = pace === 'action' ? easeOutCubic(rawT) : smoothstep(rawT);
    const pose = a.followActor(frame);
    const fy = pose.facingY ?? 0;
    const offA = a.followOffset ?? [0, 1.5, 3.0];
    const offB = b.followOffset ?? offA;
    const interpOff: [number, number, number] = [
      THREE.MathUtils.lerp(offA[0], offB[0], t),
      THREE.MathUtils.lerp(offA[1], offB[1], t),
      THREE.MathUtils.lerp(offA[2], offB[2], t),
    ];
    const worldCam = rotateLocal(pose.pos, interpOff, fy);
    px = worldCam[0];
    py = worldCam[1];
    pz = worldCam[2];
    const lookY = THREE.MathUtils.lerp(a.followLookY ?? 1.35, b.followLookY ?? a.followLookY ?? 1.35, t);
    lx = pose.pos[0];
    ly = pose.pos[1] + lookY;
    lz = pose.pos[2];
    fov = THREE.MathUtils.lerp(a.fov ?? 38, b.fov ?? a.fov ?? 38, t);
    roll = THREE.MathUtils.lerp(a.roll ?? 0, b.roll ?? a.roll ?? 0, t);
  } else if (b !== a && !b.cut && b.frame > a.frame) {
    const rawT = (frame - a.frame) / (b.frame - a.frame);
    const t = pace === 'action' ? easeOutCubic(rawT) : smoothstep(rawT);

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

  let fx = px + dx;
  let fy = py + dy;
  let fz = pz;

  if (roomBounds) {
    fx = Math.min(roomBounds.maxX, Math.max(roomBounds.minX, fx));
    fy = Math.min(roomBounds.maxY, Math.max(roomBounds.minY, fy));
    fz = Math.min(roomBounds.maxZ, Math.max(roomBounds.minZ, fz));
  }

  return { pos: [fx, fy, fz], lookAt: [lx, ly, lz], fov, roll, cut: !!a.cut };
}

export const SplineCamera: React.FC<SplineCameraProps> = ({ keyframes, drift, roomBounds }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  const sorted = useMemo(
    () => [...keyframes].sort((a, b) => a.frame - b.frame),
    [keyframes]
  );

  const sample = evaluateSplineCamera(sorted, frame, drift, roomBounds);
  if (!sample) return null;

  camera.position.set(...sample.pos);
  camera.lookAt(...sample.lookAt);
  if (sample.roll !== 0) camera.rotateZ(sample.roll);
  if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
    const pCam = camera as THREE.PerspectiveCamera;
    if (Math.abs(pCam.fov - sample.fov) > 0.01) {
      pCam.fov = sample.fov;
      pCam.updateProjectionMatrix();
    }
  }

  return null;
};
