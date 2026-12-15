// Continuous 3D spline camera controller (inspired by @codebruh & style-short).
// Glides smoothly across wide, orbit, macro prop close-up, and over-the-shoulder beats
// with subtle handheld drift so no frame is ever static.
import React from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { useCurrentFrame } from 'remotion';

export interface CameraKeyframe {
  frame: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
  fov?: number;
  /** Optional subtle Dutch roll in radians */
  roll?: number;
  /** If true, hard-cut into this keyframe instead of gliding from previous */
  cut?: boolean;
}

export interface SplineCameraProps {
  keyframes: CameraKeyframe[];
  /** Subtle handheld micro-drift amplitude in meters (default 0.022) */
  drift?: number;
}

const smoothstep = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

export const SplineCamera: React.FC<SplineCameraProps> = ({ keyframes, drift = 0.022 }) => {
  const frame = useCurrentFrame();
  const { camera } = useThree();

  if (keyframes.length === 0) return null;

  let i = 0;
  while (i + 1 < keyframes.length && keyframes[i + 1].frame <= frame) i++;
  const a = keyframes[i];
  const b = keyframes[Math.min(i + 1, keyframes.length - 1)];

  let px = a.pos[0], py = a.pos[1], pz = a.pos[2];
  let lx = a.lookAt[0], ly = a.lookAt[1], lz = a.lookAt[2];
  let fov = a.fov ?? 38;
  let roll = a.roll ?? 0;

  if (b !== a && !b.cut && b.frame > a.frame) {
    const t = smoothstep((frame - a.frame) / (b.frame - a.frame));
    px = THREE.MathUtils.lerp(a.pos[0], b.pos[0], t);
    py = THREE.MathUtils.lerp(a.pos[1], b.pos[1], t);
    pz = THREE.MathUtils.lerp(a.pos[2], b.pos[2], t);
    lx = THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], t);
    ly = THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], t);
    lz = THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], t);
    fov = THREE.MathUtils.lerp(a.fov ?? 38, b.fov ?? 38, t);
    roll = THREE.MathUtils.lerp(a.roll ?? 0, b.roll ?? 0, t);
  }

  // Always-alive subtle handheld micro-drift
  const dx = Math.sin(frame * 0.043) * drift;
  const dy = Math.cos(frame * 0.031) * drift * 0.7;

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
