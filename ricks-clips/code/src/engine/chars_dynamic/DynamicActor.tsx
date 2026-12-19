// v4.0 DynamicActor — 100% Procedural Articulated 3D Character Rig (ZERO locked Mixamo FBX clips!).
// Clean world-aligned hierarchical joints (pelvis -> torso -> head, shoulders -> elbows -> hands, hips -> knees -> feet)
// so ANY script/storyboard pose (arms crossed, hands up panic, gavel slam, point accuse, hold paper, bend/lift,
// recline chill, walk) animates smoothly and predictably with zero twisted limbs and true hand-socket prop attachment!
import React, { useMemo } from 'react';
import * as THREE from 'three';

export type DynamicPose =
  | 'idle'
  | 'walk'
  | 'arms_crossed_proud'
  | 'hands_up_panic'
  | 'point_accuse'
  | 'laugh_open'
  | 'gavel_slam'
  | 'hold_paper_up'
  | 'slam_desk'
  | 'carry_lift'
  | 'recline_chill'
  | 'sit_idle'
  | 'hold_cheque'
  | 'read_brochure'
  | 'sit_work_hands'
  | 'inspect_magnifier'
  | 'stamp_slam'
  | 'pull_shutter_down'
  | 'hand_over_give'
  | 'slump_defeat'
  | 'sit_celebrate_cash';

export type DynamicEmotion =
  | 'neutral'
  | 'happy'
  | 'smug'
  | 'laughing'
  | 'angry'
  | 'shocked'
  | 'scared'
  | 'sad';

export interface DynamicPalette {
  skin: string;
  shirt: string;
  pants: string;
  shoes: string;
  hair?: string;
  tie?: string;
}

export interface CustomJoints {
  pelvisY?: number;
  torsoRot?: [number, number, number];
  headRot?: [number, number, number];
  lShoulder?: [number, number, number];
  lElbow?: [number, number, number];
  rShoulder?: [number, number, number];
  rElbow?: [number, number, number];
  lHip?: [number, number, number];
  rHip?: [number, number, number];
  lKnee?: [number, number, number];
  rKnee?: [number, number, number];
}

export type BodyBuild = 'slim' | 'average' | 'broad' | 'stout';

export interface DynamicActorProps {
  position: [number, number, number];
  rotationY?: number;
  pose: DynamicPose;
  emotion: DynamicEmotion;
  frame: number;
  palette: DynamicPalette;
  scale?: number;
  /** Per-character silhouette proportion so cast members stop sharing identical bodies */
  bodyBuild?: BodyBuild;
  /** Optional head proportion multiplier (e.g., 0.92 elder/tall, 1.08 compact/expressive) */
  headScale?: number;
  /** Optional unrestricted FK joint override driven by choreo-director per script */
  customJoints?: CustomJoints;
  headGear?: 'none' | 'spiky_hair' | 'parted_hair' | 'grey_curly' | 'judge_wig' | 'police_cap' | 'mover_cap';
  glasses?: 'none' | 'black_frames' | 'sunglasses';
  mustache?: boolean;
  /** True while this actor is actively speaking (drives frame-locked mouth lip-sync). */
  talk?: boolean;
  /** Normalized 0..1 shot progress for choreographed verb actions (stamp_slam, pull_shutter_down, hand_over_give). */
  poseProgress?: number;
  rightHandProp?: React.ReactNode;
  leftHandProp?: React.ReactNode;
}

type MouthPhase = 'idle' | 'closed' | 'mid' | 'open';
const FACE_TEX_CACHE = new Map<string, THREE.CanvasTexture>();

function getFaceTexture(
  emotion: DynamicEmotion,
  mustache: boolean,
  mouthPhase: MouthPhase,
  blink: boolean
): THREE.CanvasTexture {
  const key = `${emotion}|${mustache ? 1 : 0}|${mouthPhase}|${blink ? 1 : 0}`;
  const cached = FACE_TEX_CACHE.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Subtle warm cheeks
  ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
  ctx.beginPath();
  ctx.arc(72, 152, 22, 0, Math.PI * 2);
  ctx.arc(184, 152, 22, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (with natural blink support when not already arc-closed)
  const drawEye = (cx: number, cy: number) => {
    if (blink || emotion === 'happy' || emotion === 'laughing' || emotion === 'smug') {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (blink) {
        ctx.moveTo(cx - 14, cy + 2);
        ctx.lineTo(cx + 14, cy + 2);
      } else if (emotion === 'smug') {
        ctx.arc(cx, cy + 4, 14, Math.PI * 1.15, Math.PI * 1.85);
      } else {
        ctx.arc(cx, cy + 8, 15, Math.PI * 1.1, Math.PI * 1.9);
      }
      ctx.stroke();
      return;
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 16, emotion === 'shocked' || emotion === 'scared' ? 21 : 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.arc(cx, cy + 2, emotion === 'shocked' || emotion === 'scared' ? 6 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 3, cy - 2, 3, 0, Math.PI * 2);
    ctx.fill();
  };

  drawEye(92, 118);
  drawEye(164, 118);

  // Eyebrows
  ctx.strokeStyle = '#27272a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  if (emotion === 'angry') {
    ctx.beginPath();
    ctx.moveTo(68, 86);
    ctx.lineTo(110, 99);
    ctx.moveTo(188, 86);
    ctx.lineTo(146, 99);
    ctx.stroke();
  } else if (emotion === 'shocked' || emotion === 'scared' || emotion === 'sad') {
    ctx.beginPath();
    ctx.moveTo(70, 96);
    ctx.lineTo(108, 84);
    ctx.moveTo(186, 96);
    ctx.lineTo(148, 84);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(72, 90);
    ctx.lineTo(110, 88);
    ctx.moveTo(146, 88);
    ctx.lineTo(184, 90);
    ctx.stroke();
  }

  // Mustache
  if (mustache) {
    ctx.fillStyle = '#9ca3af';
    ctx.beginPath();
    ctx.ellipse(114, 156, 20, 8, -0.12, 0, Math.PI * 2);
    ctx.ellipse(142, 156, 20, 8, 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth (animated syllable cycle when talk=true)
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  if (mouthPhase === 'open') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.ellipse(128, 178, 22, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(112, 165, 32, 6);
    ctx.stroke();
  } else if (mouthPhase === 'mid') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.ellipse(128, 176, 17, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (mouthPhase === 'closed') {
    ctx.beginPath();
    ctx.moveTo(112, 174);
    ctx.lineTo(144, 174);
    ctx.stroke();
  } else if (emotion === 'laughing') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.arc(128, 168, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(108, 168, 40, 8);
    ctx.stroke();
  } else if (emotion === 'shocked' || emotion === 'scared') {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.ellipse(128, 178, 20, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (emotion === 'angry') {
    ctx.beginPath();
    ctx.arc(128, 188, 20, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (emotion === 'happy' || emotion === 'smug') {
    ctx.beginPath();
    ctx.arc(128, 164, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(110, 174);
    ctx.lineTo(146, 174);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  FACE_TEX_CACHE.set(key, tex);
  return tex;
}

const TALK_CYCLE: readonly MouthPhase[] = ['mid', 'open', 'mid', 'closed'];

const BUILD_SCALE: Record<BodyBuild, { x: number; z: number; armX: number }> = {
  slim: { x: 0.86, z: 0.88, armX: 0.22 },
  average: { x: 1.0, z: 1.0, armX: 0.25 },
  broad: { x: 1.16, z: 1.08, armX: 0.285 },
  stout: { x: 1.22, z: 1.24, armX: 0.295 },
};

export const DynamicActor: React.FC<DynamicActorProps> = ({
  position,
  rotationY = 0,
  pose,
  emotion,
  frame,
  palette,
  scale = 1,
  bodyBuild = 'average',
  headScale = 1,
  customJoints,
  headGear = 'none',
  glasses = 'none',
  mustache = false,
  talk = false,
  poseProgress = 0.5,
  rightHandProp,
  leftHandProp,
}) => {
  const mouthPhase: MouthPhase = talk ? TALK_CYCLE[Math.floor(frame / 3) % TALK_CYCLE.length] : 'idle';
  const blink = emotion !== 'shocked' && emotion !== 'scared' && frame % 112 >= 108;
  const faceTex = useMemo(
    () => getFaceTexture(emotion, mustache, mouthPhase, blink),
    [emotion, mustache, mouthPhase, blink]
  );

  // Subtle living motion (breathing, natural weight sway, grounded walk cadence, gesture pulse)
  const breath = Math.sin(frame * 0.11) * 0.012;
  const sway = Math.sin(frame * 0.045) * 0.032;
  const walkPhase = frame * 0.19; // calm natural stride (no frantic marching/jogging)
  const pulse = Math.sin(frame * 0.24);

  // Default joint Euler angles [x, y, z] — 100% predictable local axes!
  let pelvisY = 0.72 + breath;
  let torsoRot: [number, number, number] = [Math.sin(frame * 0.055) * 0.025, sway * 0.6, sway * 0.45];
  let headRot: [number, number, number] = [
    Math.sin(frame * 0.075) * 0.038 + (talk ? Math.sin(frame * 0.34) * 0.055 : 0),
    Math.sin(frame * 0.04) * 0.08,
    sway * 0.35,
  ];
  let lShoulder: [number, number, number] = [0.04 + breath * 1.4, 0, 0.17];
  let lElbow: [number, number, number] = [-0.22, 0, 0];
  let rShoulder: [number, number, number] = [0.04 - breath * 1.4, 0, -0.17];
  let rElbow: [number, number, number] = [-0.22, 0, 0];
  let lHip: [number, number, number] = [0, 0, 0];
  let rHip: [number, number, number] = [0, 0, 0];
  let lKnee: [number, number, number] = [0, 0, 0];
  let rKnee: [number, number, number] = [0, 0, 0];

  switch (pose) {
    case 'walk':
      pelvisY = 0.72 + Math.abs(Math.sin(walkPhase)) * 0.032;
      torsoRot = [0.06, -Math.sin(walkPhase) * 0.09, Math.cos(walkPhase) * 0.03];
      headRot = [-0.04, Math.sin(walkPhase) * 0.04, 0];
      lHip = [Math.sin(walkPhase) * 0.48, 0, 0];
      rHip = [-Math.sin(walkPhase) * 0.48, 0, 0];
      lKnee = [Math.max(0, -Math.sin(walkPhase)) * 0.42, 0, 0];
      rKnee = [Math.max(0, Math.sin(walkPhase)) * 0.42, 0, 0];
      lShoulder = [-Math.sin(walkPhase) * 0.38, 0, 0.16];
      rShoulder = [Math.sin(walkPhase) * 0.38, 0, -0.16];
      lElbow = [-0.28 - Math.max(0, Math.sin(walkPhase)) * 0.18, 0, 0];
      rElbow = [-0.28 - Math.max(0, -Math.sin(walkPhase)) * 0.18, 0, 0];
      break;
    case 'arms_crossed_proud':
      torsoRot = [-0.06, 0, 0];
      headRot = [-0.06, Math.sin(frame * 0.08) * 0.08, 0.04];
      lShoulder = [-0.75, 0.35, -0.35];
      lElbow = [-1.15, 0, 0.45];
      rShoulder = [-0.75, -0.35, 0.35];
      rElbow = [-1.15, 0, -0.45];
      break;
    case 'hands_up_panic':
      pelvisY = 0.72 + Math.abs(pulse) * 0.03;
      torsoRot = [-0.08, 0, Math.sin(frame * 0.45) * 0.04];
      // Wide open outward-spread shock pose so elbows/hands stay completely clear of chin, glasses, and chest tie.
      lShoulder = [-0.95 + pulse * 0.10, 0.0, 0.78];
      lElbow = [-0.82, 0, 0.18];
      rShoulder = [-0.95 - pulse * 0.10, 0.0, -0.78];
      rElbow = [-0.82, 0, -0.18];
      break;
    case 'point_accuse':
      torsoRot = [0.08, -0.18, 0];
      rShoulder = [-1.45 + pulse * 0.08, -0.1, -0.12];
      rElbow = [-0.15, 0, 0];
      lShoulder = [0.15, 0, 0.35];
      lElbow = [-0.7, 0, 0];
      break;
    case 'laugh_open':
      torsoRot = [-0.12 + pulse * 0.04, 0, 0];
      headRot = [-0.15 + pulse * 0.06, 0, 0];
      lShoulder = [-0.85, 0.25, 0.45];
      lElbow = [-0.55, 0, 0];
      rShoulder = [-0.95, -0.25, -0.45];
      rElbow = [-0.55, 0, 0];
      break;
    case 'gavel_slam': {
      // One-shot anticipation [0..0.42] -> crisp impact [0.42..0.58] -> authoritative hold [0.58..1]
      const p = Math.min(1, Math.max(0, poseProgress));
      const wind = p < 0.42 ? p / 0.42 : p < 0.58 ? 1 - (p - 0.42) / 0.16 : 0;
      torsoRot = [0.06 + (1 - wind) * 0.08, -0.06, 0];
      headRot = [0.10 + (1 - wind) * 0.06, 0, 0];
      rShoulder = [-0.95 - wind * 0.95, -0.06, -0.18];
      rElbow = [-0.45 - wind * 0.25, 0, 0];
      lShoulder = [-0.48, 0.08, 0.26];
      lElbow = [-0.55, 0, 0];
      break;
    }
    case 'hold_paper_up':
      torsoRot = [0, 0.12, 0];
      rShoulder = [-1.15, -0.22, -0.22];
      rElbow = [-0.65, 0, 0];
      lShoulder = [-0.35, 0, 0.22];
      lElbow = [-0.45, 0, 0];
      break;
    case 'slam_desk': {
      // One-shot anticipation [0..0.38] -> sharp desk impact [0.38..0.52] -> tense settle [0.52..1]
      const p = Math.min(1, Math.max(0, poseProgress));
      const wind = p < 0.38 ? p / 0.38 : p < 0.52 ? 1 - (p - 0.38) / 0.14 : 0;
      torsoRot = [0.14 + (1 - wind) * 0.10, 0, 0];
      rShoulder = [-0.88 - wind * 0.85, 0, -0.20];
      rElbow = [-0.32 - wind * 0.22, 0, 0];
      lShoulder = [-0.82 - wind * 0.45, 0.10, 0.26];
      lElbow = [-0.32, 0, 0];
      break;
    }
    case 'carry_lift':
      // Planted feet holding a tray/plates — NEVER pump legs like running in place!
      pelvisY = 0.70 + breath * 0.6;
      torsoRot = [0.09 + Math.sin(frame * 0.08) * 0.015, sway * 0.4, 0];
      headRot = [0.04, Math.sin(frame * 0.05) * 0.05, 0];
      lHip = [-0.04, 0, 0.04];
      rHip = [-0.04, 0, -0.04];
      lKnee = [0.08, 0, 0];
      rKnee = [0.08, 0, 0];
      lShoulder = [-0.92, 0.14, 0.20];
      lElbow = [-0.66, 0, 0];
      rShoulder = [-0.92, -0.14, -0.20];
      rElbow = [-0.66, 0, 0];
      break;
    case 'recline_chill':
      pelvisY = 0.58;
      torsoRot = [-0.20, 0, 0];
      headRot = [0.12, Math.sin(frame * 0.06) * 0.08, 0];
      // Relaxed outward arm pose resting wide (never clasps hands over chin)
      lShoulder = [-0.35, 0.15, 0.55];
      lElbow = [-0.65, 0, 0];
      rShoulder = [-0.75, -0.25, -0.45];
      rElbow = [-0.75, 0, 0];
      lHip = [-1.45, 0, 0.12];
      rHip = [-1.45, 0, -0.12];
      lKnee = [1.45, 0, 0];
      rKnee = [1.45, 0, 0];
      break;
    case 'sit_idle':
      pelvisY = 0.54 + breath * 0.5;
      torsoRot = [-0.04, 0, 0];
      lShoulder = [-0.35, 0, 0.22];
      lElbow = [-0.65, 0, 0];
      rShoulder = [-0.35, 0, -0.22];
      rElbow = [-0.65, 0, 0];
      lHip = [-1.48, 0, 0.08];
      rHip = [-1.48, 0, -0.08];
      lKnee = [1.48, 0, 0];
      rKnee = [1.48, 0, 0];
      break;
    case 'hold_cheque':
      lShoulder = [-0.92, 0.22, 0.18];
      lElbow = [-0.55, 0, 0];
      rShoulder = [-0.92, -0.22, -0.18];
      rElbow = [-0.55, 0, 0];
      break;
    case 'read_brochure': {
      const nod = Math.sin(frame * 0.16) * 0.05;
      torsoRot = [0.06, 0, 0];
      headRot = [0.22 + nod, Math.sin(frame * 0.08) * 0.06, 0];
      lShoulder = [-0.88, 0.22, 0.16];
      lElbow = [-0.85, 0, -0.15];
      rShoulder = [-0.96, -0.24, -0.16];
      rElbow = [-0.82, 0, 0.15];
      break;
    }
    case 'sit_work_hands': {
      const sortA = Math.sin(frame * 0.26);
      const sortB = Math.cos(frame * 0.26);
      pelvisY = 0.56;
      torsoRot = [0.16, sortA * 0.04, 0];
      headRot = [0.24, sortA * 0.08, 0];
      lShoulder = [-0.95 + sortA * 0.14, 0.22 + sortB * 0.18, 0.16];
      lElbow = [-0.62 - sortB * 0.12, 0, -0.12];
      rShoulder = [-0.95 - sortA * 0.14, -0.22 + sortA * 0.20, -0.16];
      rElbow = [-0.62 + sortB * 0.12, 0, 0.12];
      lHip = [-1.48, 0, 0.08];
      rHip = [-1.48, 0, -0.08];
      lKnee = [1.48, 0, 0];
      rKnee = [1.48, 0, 0];
      break;
    }
    case 'inspect_magnifier': {
      const sweep = Math.sin(frame * 0.12);
      torsoRot = [0.24, sweep * 0.10, 0];
      headRot = [0.28, -sweep * 0.16, 0];
      rShoulder = [-1.08 + Math.abs(sweep) * 0.08, -0.18 + sweep * 0.32, -0.12];
      rElbow = [-0.52, 0, 0];
      lShoulder = [-0.52, 0.15, 0.20];
      lElbow = [-0.65, 0, 0];
      break;
    }
    case 'stamp_slam': {
      const p = Math.min(1, Math.max(0, poseProgress));
      // Wind-up [0..0.42] -> sharp slam [0.42..0.58] -> hold on desk [0.58..1]
      const wind = p < 0.42 ? p / 0.42 : p < 0.58 ? 1 - (p - 0.42) / 0.16 : 0;
      torsoRot = [0.16 + (1 - wind) * 0.08, 0, 0];
      headRot = [0.20, -0.08, 0];
      rShoulder = [-0.72 - wind * 1.15, -0.12, -0.12];
      rElbow = [-0.52 - wind * 0.25, 0, 0];
      lShoulder = [-0.78, 0.20, 0.18];
      lElbow = [-0.60, 0, 0];
      break;
    }
    case 'pull_shutter_down': {
      const p = Math.min(1, Math.max(0, poseProgress));
      const crouch = Math.sin(p * Math.PI) * 0.12;
      pelvisY = 0.72 - crouch * 0.25;
      torsoRot = [0.10 + p * 0.14, 0, 0];
      headRot = [-0.14 + p * 0.24, 0, 0];
      const raise = -2.25 + p * 1.65;
      lShoulder = [raise, 0.10, 0.22];
      lElbow = [-0.35 - p * 0.25, 0, 0];
      rShoulder = [raise, -0.10, -0.22];
      rElbow = [-0.35 - p * 0.25, 0, 0];
      break;
    }
    case 'hand_over_give': {
      const reach = Math.sin(Math.min(1, Math.max(0, poseProgress)) * Math.PI);
      torsoRot = [0.06 + reach * 0.10, -0.12, 0];
      rShoulder = [-0.45 - reach * 0.85, -0.10, -0.12];
      rElbow = [-0.60 + reach * 0.35, 0, 0];
      lShoulder = [0.05, 0, 0.18];
      lElbow = [-0.25, 0, 0];
      break;
    }
    case 'slump_defeat':
      pelvisY = 0.69;
      torsoRot = [0.22, 0, 0];
      headRot = [0.34, Math.sin(frame * 0.06) * 0.05, 0.04];
      lShoulder = [0.12, 0, 0.12];
      lElbow = [-0.15, 0, 0];
      rShoulder = [0.12, 0, -0.12];
      rElbow = [-0.15, 0, 0];
      break;
    case 'sit_celebrate_cash': {
      const sway = Math.sin(frame * 0.14);
      pelvisY = 0.58;
      torsoRot = [-0.16, sway * 0.06, sway * 0.03];
      headRot = [0.06, sway * 0.09, 0];
      lShoulder = [-0.55 + Math.abs(sway) * 0.15, 0.22, 0.45];
      lElbow = [-0.75, 0, 0];
      rShoulder = [-0.95 - Math.abs(sway) * 0.18, -0.25, -0.35];
      rElbow = [-0.82, 0, 0];
      lHip = [-1.45, 0, 0.12];
      rHip = [-1.45, 0, -0.12];
      lKnee = [1.45, 0, 0];
      rKnee = [1.45, 0, 0];
      break;
    }
    default:
      break;
  }

  if (customJoints) {
    if (customJoints.pelvisY !== undefined) pelvisY = customJoints.pelvisY;
    if (customJoints.torsoRot) torsoRot = customJoints.torsoRot;
    if (customJoints.headRot) headRot = customJoints.headRot;
    if (customJoints.lShoulder) lShoulder = customJoints.lShoulder;
    if (customJoints.lElbow) lElbow = customJoints.lElbow;
    if (customJoints.rShoulder) rShoulder = customJoints.rShoulder;
    if (customJoints.rElbow) rElbow = customJoints.rElbow;
    if (customJoints.lHip) lHip = customJoints.lHip;
    if (customJoints.rHip) rHip = customJoints.rHip;
    if (customJoints.lKnee) lKnee = customJoints.lKnee;
    if (customJoints.rKnee) rKnee = customJoints.rKnee;
  }

  const build = BUILD_SCALE[bodyBuild];
  const hairCol = palette.hair ?? '#3f2e21';

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Pelvis root */}
      <group position={[0, pelvisY, 0]}>
        {/* Pelvis / Hips */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.38, 0.18, 0.24]} />
          <meshStandardMaterial color={palette.pants} roughness={0.75} />
        </mesh>

        {/* Left Leg (Thigh -> Knee -> Shin -> Shoe) */}
        <group position={[-0.11, -0.08, 0]} rotation={lHip}>
          <mesh position={[0, -0.14, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.18, 6, 12]} />
            <meshStandardMaterial color={palette.pants} roughness={0.78} />
          </mesh>
          <group position={[0, -0.28, 0]} rotation={lKnee}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.07, 0.18, 6, 12]} />
              <meshStandardMaterial color={palette.pants} roughness={0.78} />
            </mesh>
            <mesh position={[0, -0.30, 0.05]} castShadow>
              <boxGeometry args={[0.13, 0.1, 0.22]} />
              <meshStandardMaterial color={palette.shoes} roughness={0.6} />
            </mesh>
          </group>
        </group>

        {/* Right Leg (Thigh -> Knee -> Shin -> Shoe) */}
        <group position={[0.11, -0.08, 0]} rotation={rHip}>
          <mesh position={[0, -0.14, 0]} castShadow>
            <capsuleGeometry args={[0.075, 0.18, 6, 12]} />
            <meshStandardMaterial color={palette.pants} roughness={0.78} />
          </mesh>
          <group position={[0, -0.28, 0]} rotation={rKnee}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.07, 0.18, 6, 12]} />
              <meshStandardMaterial color={palette.pants} roughness={0.78} />
            </mesh>
            <mesh position={[0, -0.30, 0.05]} castShadow>
              <boxGeometry args={[0.13, 0.1, 0.22]} />
              <meshStandardMaterial color={palette.shoes} roughness={0.6} />
            </mesh>
          </group>
        </group>

        {/* Articulated Torso (scaled per bodyBuild) */}
        <group position={[0, 0.09, 0]} rotation={torsoRot}>
          <mesh position={[0, 0.25, 0]} scale={[build.x, 1, build.z]} castShadow>
            <capsuleGeometry args={[0.21, 0.26, 8, 16]} />
            <meshStandardMaterial color={palette.shirt} roughness={0.7} />
          </mesh>
          {/* Optional Suit Collar & Pointed Tie */}
          {palette.tie ? (
            <group position={[0, 0.28, 0.215]}>
              {/* White shirt collar flaps */}
              <mesh position={[-0.048, 0.14, -0.004]} rotation={[0, 0, 0.35]}>
                <boxGeometry args={[0.07, 0.045, 0.016]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.5} />
              </mesh>
              <mesh position={[0.048, 0.14, -0.004]} rotation={[0, 0, -0.35]}>
                <boxGeometry args={[0.07, 0.045, 0.016]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.5} />
              </mesh>
              {/* Knot + Tapered Blade */}
              <mesh position={[0, 0.115, 0.006]}>
                <boxGeometry args={[0.056, 0.045, 0.022]} />
                <meshStandardMaterial color={palette.tie} roughness={0.42} />
              </mesh>
              <mesh position={[0, 0.0, 0.004]}>
                <boxGeometry args={[0.052, 0.20, 0.016]} />
                <meshStandardMaterial color={palette.tie} roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.115, 0.004]} rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.036, 0.036, 0.016]} />
                <meshStandardMaterial color={palette.tie} roughness={0.45} />
              </mesh>
            </group>
          ) : null}

          {/* Left Arm -> Elbow -> Hand Socket */}
          <group position={[-build.armX, 0.42, 0]} rotation={lShoulder}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.065, 0.2, 6, 12]} />
              <meshStandardMaterial color={palette.shirt} roughness={0.7} />
            </mesh>
            <group position={[0, -0.27, 0]} rotation={lElbow}>
              <mesh position={[0, -0.12, 0]} castShadow>
                <capsuleGeometry args={[0.058, 0.16, 6, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              <mesh position={[0, -0.24, 0]} castShadow>
                <sphereGeometry args={[0.068, 12, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              {/* True Left Hand Prop Socket */}
              {leftHandProp ? <group position={[0, -0.26, 0.06]}>{leftHandProp}</group> : null}
            </group>
          </group>

          {/* Right Arm -> Elbow -> Hand Socket */}
          <group position={[build.armX, 0.42, 0]} rotation={rShoulder}>
            <mesh position={[0, -0.14, 0]} castShadow>
              <capsuleGeometry args={[0.065, 0.2, 6, 12]} />
              <meshStandardMaterial color={palette.shirt} roughness={0.7} />
            </mesh>
            <group position={[0, -0.27, 0]} rotation={rElbow}>
              <mesh position={[0, -0.12, 0]} castShadow>
                <capsuleGeometry args={[0.058, 0.16, 6, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              <mesh position={[0, -0.24, 0]} castShadow>
                <sphereGeometry args={[0.068, 12, 12]} />
                <meshStandardMaterial color={palette.skin} roughness={0.65} />
              </mesh>
              {/* True Right Hand Prop Socket */}
              {rightHandProp ? <group position={[0, -0.26, 0.06]}>{rightHandProp}</group> : null}
            </group>
          </group>

          {/* Neck & Stylized Expressive Head (scaled per headScale) */}
          <group position={[0, 0.56, 0]} rotation={headRot} scale={headScale}>
            <mesh position={[0, 0.22, 0]} castShadow>
              <sphereGeometry args={[0.27, 24, 24]} />
              <meshStandardMaterial color={palette.skin} roughness={0.62} />
            </mesh>
            {/* Front Face Canvas Plate positioned cleanly OUTSIDE 0.27 head sphere (z=0.276 — zero sphere poke-through!) */}
            <mesh position={[0, 0.22, 0.276]}>
              <circleGeometry args={[0.215, 28]} />
              <meshBasicMaterial map={faceTex} transparent alphaTest={0.04} depthWrite={false} />
            </mesh>
            {/* Subtle 3D cartoon nose */}
            <mesh position={[0, 0.19, 0.292]}>
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshStandardMaterial color={palette.skin} roughness={0.6} />
            </mesh>
            {/* Ears */}
            <mesh position={[-0.27, 0.21, 0]}>
              <sphereGeometry args={[0.055, 10, 10]} />
              <meshStandardMaterial color={palette.skin} roughness={0.65} />
            </mesh>
            <mesh position={[0.27, 0.21, 0]}>
              <sphereGeometry args={[0.055, 10, 10]} />
              <meshStandardMaterial color={palette.skin} roughness={0.65} />
            </mesh>

            {/* Headgear (Hair / Judge Wig / Police Cap / Mover Cap) */}
            {headGear === 'spiky_hair' ? (
              <group position={[0, 0.44, -0.02]}>
                {[-0.12, 0, 0.12].map((dx, i) => (
                  <mesh key={i} position={[dx, 0.04, 0]} rotation={[0, 0, -dx * 1.6]}>
                    <coneGeometry args={[0.09, 0.18, 8]} />
                    <meshStandardMaterial color={hairCol} roughness={0.8} />
                  </mesh>
                ))}
                <mesh position={[0, -0.08, -0.05]}>
                  <sphereGeometry args={[0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                  <meshStandardMaterial color={hairCol} roughness={0.8} />
                </mesh>
              </group>
            ) : null}

            {headGear === 'parted_hair' ? (
              <mesh position={[0, 0.26, -0.02]}>
                <sphereGeometry args={[0.285, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
                <meshStandardMaterial color={hairCol} roughness={0.75} />
              </mesh>
            ) : null}

            {headGear === 'grey_curly' || headGear === 'judge_wig' ? (
              <group>
                {[-0.22, -0.12, 0, 0.12, 0.22].map((dx, i) => (
                  <mesh key={i} position={[dx, 0.42 - Math.abs(dx) * 0.45, -0.02]}>
                    <sphereGeometry args={[0.11, 12, 12]} />
                    <meshStandardMaterial color={headGear === 'judge_wig' ? '#f8fafc' : '#9ca3af'} roughness={0.85} />
                  </mesh>
                ))}
                {headGear === 'judge_wig' ? (
                  <>
                    <mesh position={[-0.28, 0.2, -0.02]}>
                      <capsuleGeometry args={[0.075, 0.22, 6, 10]} />
                      <meshStandardMaterial color="#f8fafc" roughness={0.85} />
                    </mesh>
                    <mesh position={[0.28, 0.2, -0.02]}>
                      <capsuleGeometry args={[0.075, 0.22, 6, 10]} />
                      <meshStandardMaterial color="#f8fafc" roughness={0.85} />
                    </mesh>
                  </>
                ) : null}
              </group>
            ) : null}

            {headGear === 'police_cap' || headGear === 'mover_cap' ? (
              <group position={[0, 0.42, 0.02]}>
                <mesh>
                  <cylinderGeometry args={[0.26, 0.27, 0.14, 18]} />
                  <meshStandardMaterial color={headGear === 'police_cap' ? '#172a4a' : '#2563eb'} roughness={0.55} />
                </mesh>
                <mesh position={[0, -0.05, 0.18]}>
                  <boxGeometry args={[0.32, 0.03, 0.2]} />
                  <meshStandardMaterial color={headGear === 'police_cap' ? '#0f172a' : '#1d4ed8'} roughness={0.4} />
                </mesh>
                {headGear === 'police_cap' ? (
                  <mesh position={[0, 0.01, 0.265]}>
                    <boxGeometry args={[0.08, 0.08, 0.02]} />
                    <meshStandardMaterial color="#facc15" metalness={0.7} roughness={0.25} />
                  </mesh>
                ) : null}
              </group>
            ) : null}

            {/* Glasses (Crisp wide 4-bar frames + temple arms) & Cool Black Sunglasses */}
            {glasses === 'black_frames' ? (
              <group position={[0, 0.246, 0.296]}>
                {[-0.086, 0.086].map((lx, i) => (
                  <group key={i} position={[lx, 0, 0]}>
                    <mesh position={[0, 0.044, 0]}>
                      <boxGeometry args={[0.126, 0.013, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                    <mesh position={[0, -0.044, 0]}>
                      <boxGeometry args={[0.126, 0.013, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                    <mesh position={[-0.058, 0, 0]}>
                      <boxGeometry args={[0.013, 0.096, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                    <mesh position={[0.058, 0, 0]}>
                      <boxGeometry args={[0.013, 0.096, 0.015]} />
                      <meshStandardMaterial color="#18181b" roughness={0.3} />
                    </mesh>
                  </group>
                ))}
                <mesh position={[0, 0.012, 0]}>
                  <boxGeometry args={[0.052, 0.013, 0.015]} />
                  <meshStandardMaterial color="#18181b" roughness={0.3} />
                </mesh>
                <mesh position={[-0.145, 0.01, -0.08]}>
                  <boxGeometry args={[0.012, 0.014, 0.16]} />
                  <meshStandardMaterial color="#18181b" roughness={0.3} />
                </mesh>
                <mesh position={[0.145, 0.01, -0.08]}>
                  <boxGeometry args={[0.012, 0.014, 0.16]} />
                  <meshStandardMaterial color="#18181b" roughness={0.3} />
                </mesh>
              </group>
            ) : null}

            {glasses === 'sunglasses' ? (
              <group position={[0, 0.245, 0.298]}>
                <mesh position={[-0.085, 0, 0]}>
                  <boxGeometry args={[0.13, 0.08, 0.025]} />
                  <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.65} />
                </mesh>
                <mesh position={[0.085, 0, 0]}>
                  <boxGeometry args={[0.13, 0.08, 0.025]} />
                  <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.65} />
                </mesh>
                <mesh position={[0, 0.01, 0]}>
                  <boxGeometry args={[0.05, 0.02, 0.02]} />
                  <meshStandardMaterial color="#18181b" />
                </mesh>
              </group>
            ) : null}
          </group>
        </group>
      </group>
    </group>
  );
};
