// v6.0 Degree-Based Unlocked Keyframe Pose Evaluator for DynamicActor
// Lets any coding agent author custom human-readable acting (vaping, bending, head-turns,
// phone recording, desk-slams, shrugs) in degrees with smooth easing & anatomical safety clamps.
import type { CustomJoints } from './DynamicActor';

const DEG = Math.PI / 180;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export interface DegreePose {
  torsoBendDeg?: number;
  torsoTwistDeg?: number;
  torsoTiltDeg?: number;
  headPitchDeg?: number;
  headYawDeg?: number;
  headTiltDeg?: number;
  lArmRaiseDeg?: number;
  lArmSpreadDeg?: number;
  lElbowBendDeg?: number;
  rArmRaiseDeg?: number;
  rArmSpreadDeg?: number;
  rElbowBendDeg?: number;
  crouchM?: number;
  sit?: boolean;
}

export interface PoseKeyframe {
  frame: number;
  pose: DegreePose;
  ease?: 'cubic' | 'linear';
}

const DEFAULT_POSE: Required<Omit<DegreePose, 'sit'>> & { sit: boolean } = {
  torsoBendDeg: 0,
  torsoTwistDeg: 0,
  torsoTiltDeg: 0,
  headPitchDeg: 0,
  headYawDeg: 0,
  headTiltDeg: 0,
  lArmRaiseDeg: 4,
  lArmSpreadDeg: 10,
  lElbowBendDeg: 14,
  rArmRaiseDeg: 4,
  rArmSpreadDeg: 10,
  rElbowBendDeg: 14,
  crouchM: 0,
  sit: false,
};

function mergePose(p: DegreePose): Required<Omit<DegreePose, 'sit'>> & { sit: boolean } {
  return { ...DEFAULT_POSE, ...p, sit: Boolean(p.sit) };
}

function toCustomJoints(p: Required<Omit<DegreePose, 'sit'>> & { sit: boolean }): CustomJoints {
  const crouch = clamp(p.crouchM, 0, 0.24);
  const sit = p.sit;
  const pelvisY = sit ? 0.54 : 0.72 - crouch;
  const kneeBendRad = sit ? 1.48 : crouch * 3.4;
  const hipBendRad = sit ? -1.48 : -crouch * 1.9;

  return {
    pelvisY,
    torsoRot: [
      clamp(p.torsoBendDeg, -30, 55) * DEG,
      clamp(p.torsoTwistDeg, -45, 45) * DEG,
      clamp(p.torsoTiltDeg, -25, 25) * DEG,
    ],
    headRot: [
      clamp(p.headPitchDeg, -35, 45) * DEG,
      clamp(p.headYawDeg, -65, 65) * DEG,
      clamp(p.headTiltDeg, -30, 30) * DEG,
    ],
    lShoulder: [-clamp(p.lArmRaiseDeg, -40, 165) * DEG, 0, clamp(p.lArmSpreadDeg, -55, 110) * DEG],
    lElbow: [-clamp(p.lElbowBendDeg, 0, 140) * DEG, 0, 0],
    rShoulder: [-clamp(p.rArmRaiseDeg, -40, 165) * DEG, 0, -clamp(p.rArmSpreadDeg, -55, 110) * DEG],
    rElbow: [-clamp(p.rElbowBendDeg, 0, 140) * DEG, 0, 0],
    lHip: [hipBendRad, 0, sit ? 0.08 : 0.02],
    rHip: [hipBendRad, 0, sit ? -0.08 : -0.02],
    lKnee: [kneeBendRad, 0, 0],
    rKnee: [kneeBendRad, 0, 0],
  };
}

export function evaluatePoseKeyframes(frame: number, keyframes: readonly PoseKeyframe[]): CustomJoints {
  if (!keyframes || keyframes.length === 0) return {};
  if (keyframes.length === 1 || frame <= keyframes[0].frame) return toCustomJoints(mergePose(keyframes[0].pose));
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) return toCustomJoints(mergePose(last.pose));

  let idx = 0;
  while (idx < keyframes.length - 2 && keyframes[idx + 1].frame <= frame) idx++;
  const a = keyframes[idx];
  const b = keyframes[idx + 1];
  const rawT = clamp((frame - a.frame) / Math.max(1, b.frame - a.frame), 0, 1);
  const t = b.ease === 'linear' ? rawT : easeInOutCubic(rawT);
  const pa = mergePose(a.pose);
  const pb = mergePose(b.pose);

  return toCustomJoints({
    torsoBendDeg: lerp(pa.torsoBendDeg, pb.torsoBendDeg, t),
    torsoTwistDeg: lerp(pa.torsoTwistDeg, pb.torsoTwistDeg, t),
    torsoTiltDeg: lerp(pa.torsoTiltDeg, pb.torsoTiltDeg, t),
    headPitchDeg: lerp(pa.headPitchDeg, pb.headPitchDeg, t),
    headYawDeg: lerp(pa.headYawDeg, pb.headYawDeg, t),
    headTiltDeg: lerp(pa.headTiltDeg, pb.headTiltDeg, t),
    lArmRaiseDeg: lerp(pa.lArmRaiseDeg, pb.lArmRaiseDeg, t),
    lArmSpreadDeg: lerp(pa.lArmSpreadDeg, pb.lArmSpreadDeg, t),
    lElbowBendDeg: lerp(pa.lElbowBendDeg, pb.lElbowBendDeg, t),
    rArmRaiseDeg: lerp(pa.rArmRaiseDeg, pb.rArmRaiseDeg, t),
    rArmSpreadDeg: lerp(pa.rArmSpreadDeg, pb.rArmSpreadDeg, t),
    rElbowBendDeg: lerp(pa.rElbowBendDeg, pb.rElbowBendDeg, t),
    crouchM: lerp(pa.crouchM, pb.crouchM, t),
    sit: t < 0.5 ? pa.sit : pb.sit,
  });
}
