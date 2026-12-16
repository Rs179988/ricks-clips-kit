import React, { useMemo } from 'react';
import * as THREE from 'three';
import { createPortal } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import { staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type {
  AnyRigEmotionId,
  ArmPoseId,
  FabricPreset,
  RigActionId,
  RigEmotionId,
  RiggedBeat,
  RiggedPalette,
} from './types';

const V3_EMOTIONS: ReadonlySet<string> = new Set<RigEmotionId>([
  'neutral', 'happy', 'smug', 'laughing',
  'talking', 'thinking', 'confused', 'suspicious',
  'worried', 'scared', 'shocked', 'deadpan',
  'angry', 'yelling', 'sad', 'exhausted',
]);

/** Maps any legacy v2.1 58-pack emotion name cleanly to the nearest v3.0 16-pack PNG */
export function resolveEmotionId(id?: AnyRigEmotionId): RigEmotionId {
  if (!id) return 'neutral';
  if (V3_EMOTIONS.has(id)) return id as RigEmotionId;
  const k = id.toLowerCase();
  if (k.includes('yell') || k.includes('shout') || k.includes('scream')) return 'yelling';
  if (k.includes('angry') || k.includes('furious') || k.includes('mad') || k.includes('rage')) return 'angry';
  if (k.includes('shock') || k.includes('surpris') || k.includes('gasp') || k.includes('wide_stare')) return 'shocked';
  if (k.includes('scare') || k.includes('panic') || k.includes('fear') || k.includes('terrif')) return 'scared';
  if (k.includes('worr') || k.includes('sweat') || k.includes('nerv') || k.includes('beg') || k.includes('plead')) return 'worried';
  if (k.includes('sad') || k.includes('cry') || k.includes('tear') || k.includes('defeat')) return 'sad';
  if (k.includes('exhaust') || k.includes('tired') || k.includes('sleep') || k.includes('dizzy')) return 'exhausted';
  if (k.includes('deadpan') || k.includes('flat') || k.includes('unimpress')) return 'deadpan';
  if (k.includes('suspic') || k.includes('squint') || k.includes('doubt')) return 'suspicious';
  if (k.includes('confus') || k.includes('question') || k.includes('huh')) return 'confused';
  if (k.includes('think') || k.includes('eureka')) return 'thinking';
  if (k.includes('talk') || k.includes('speak')) return 'talking';
  if (k.includes('laugh') || k.includes('giggle') || k.includes('haha')) return 'laughing';
  if (k.includes('smug') || k.includes('smirk') || k.includes('cheeky') || k.includes('cool') || k.includes('wink')) return 'smug';
  if (k.includes('happy') || k.includes('smile') || k.includes('grin') || k.includes('love') || k.includes('star') || k.includes('bliss')) return 'happy';
  return 'neutral';
}

export interface RiggedActorProps {
  /** World position [x, y, z] — y = 0 keeps feet grounded on floor */
  position?: [number, number, number];
  /** Y rotation in radians */
  rotationY?: number;
  /** Uniform scale (default 1.0 => ~1.645m tall) */
  scale?: number;
  /** Active animation clip ID from animations_catalog.json */
  action?: RigActionId;
  /** Optional v3.2 procedural dynamic upper-body / arm acting pose layered over the clip */
  armPose?: ArmPoseId;
  /** Optional custom Mixamo bone Euler overrides [rx, ry, rz] for bespoke story gestures */
  boneOverrides?: Record<string, [number, number, number]>;
  /** Optional prop mounted in actor-local space synced cleanly to armPose (never clips torso/face!) */
  carriedPropSlot?: React.ReactNode;
  /** Optional previous action to cross-fade from */
  fromAction?: RigActionId;
  /** Cross-fade blend factor 0..1 (1 = fully in `action`) */
  blend?: number;
  /** Local frame offset for clip playback (defaults to scene frame) */
  localFrame?: number;
  /** Playback speed multiplier */
  speed?: number;
  /** Loop clip or clamp at last frame (default true) */
  loop?: boolean;
  /** Custom per-character colors & fabric roughness */
  palette?: Partial<RiggedPalette>;
  /** Optional v3.0 emotion PNG name under public/emotions/<emotion>.png */
  emotion?: AnyRigEmotionId;
  /** Emotion squash-bounce scale multiplier (e.g. 1.0 -> 1.12 on beat change) */
  emotionPop?: number;
  /** Cast & receive shadows */
  castShadow?: boolean;
  /** Bone-socket children */
  headSlot?: React.ReactNode;
  rightHandSlot?: React.ReactNode;
  leftHandSlot?: React.ReactNode;
  chestSlot?: React.ReactNode;
  hipsSlot?: React.ReactNode;
}

const DEFAULT_PALETTE: RiggedPalette = {
  skin: '#eab896',
  shirt: '#3373d9',
  pants: '#292e3d',
  shoes: '#1a1a1f',
  shirtFabric: 'cotton',
  pantsFabric: 'denim',
};

const FABRIC_PROPS: Record<FabricPreset, { roughness: number; metalness: number }> = {
  cotton: { roughness: 0.78, metalness: 0.02 },
  knit: { roughness: 0.90, metalness: 0.0 },
  wool: { roughness: 0.86, metalness: 0.02 },
  denim: { roughness: 0.82, metalness: 0.03 },
  leather: { roughness: 0.42, metalness: 0.08 },
};

const RIG_URL = staticFile('rig/hero_rigged.glb');

const smoothstep01 = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** Procedural upper-body bone rotations layered deterministically on top of Mixamo clips (v3.2). */
function applyProceduralArmPose(
  bones: Record<string, THREE.Bone>,
  armPose: ArmPoseId,
  playFrame: number,
  boneOverrides?: Record<string, [number, number, number]>
) {
  const rArm = bones.mixamorigRightArm;
  const rFore = bones.mixamorigRightForeArm;
  const lArm = bones.mixamorigLeftArm;
  const lFore = bones.mixamorigLeftForeArm;
  const spine2 = bones.mixamorigSpine2;
  const bob = Math.sin(playFrame * 0.18) * 0.06;

  if (armPose === 'carry_overhead') {
    if (rArm) rArm.rotation.set(-2.35 + bob, 0.12, 0.25);
    if (rFore) rFore.rotation.set(-0.35, 0, 0);
    if (lArm) lArm.rotation.set(-2.35 + bob, -0.12, -0.25);
    if (lFore) lFore.rotation.set(-0.35, 0, 0);
  } else if (armPose === 'carry_front') {
    if (rArm) rArm.rotation.set(-0.85 + bob, 0.22, 0.18);
    if (rFore) rFore.rotation.set(-0.75, 0, 0);
    if (lArm) lArm.rotation.set(-0.85 + bob, -0.22, -0.18);
    if (lFore) lFore.rotation.set(-0.75, 0, 0);
  } else if (armPose === 'slam_counter') {
    const slam = Math.sin(Math.min(1, playFrame / 14) * Math.PI);
    if (rArm) rArm.rotation.set(-1.35 + slam * 0.65, 0.1, 0.15);
    if (rFore) rFore.rotation.set(-0.45, 0, 0);
    if (spine2) spine2.rotation.x += 0.12 * slam;
  } else if (armPose === 'write_cheque') {
    const scribble = Math.sin(playFrame * 0.55) * 0.14;
    if (rArm) rArm.rotation.set(-0.95, 0.25 + scribble, 0.2);
    if (rFore) rFore.rotation.set(-0.85, scribble * 0.8, 0);
    if (lArm) lArm.rotation.set(-0.75, -0.22, -0.18);
    if (lFore) lFore.rotation.set(-0.65, 0, 0);
  } else if (armPose === 'hand_over') {
    if (rArm) rArm.rotation.set(-1.18 + bob * 0.5, 0.08, 0.12);
    if (rFore) rFore.rotation.set(-0.22, 0, 0);
  } else if (armPose === 'point_forward') {
    if (rArm) rArm.rotation.set(-1.42 + bob * 0.4, 0.05, 0.08);
    if (rFore) rFore.rotation.set(-0.1, 0, 0);
  } else if (armPose === 'hands_up_panic') {
    const shake = Math.sin(playFrame * 0.42) * 0.12;
    if (rArm) rArm.rotation.set(-2.15 + shake, 0.28, 0.45);
    if (rFore) rFore.rotation.set(-0.65, 0, 0);
    if (lArm) lArm.rotation.set(-2.15 - shake, -0.28, -0.45);
    if (lFore) lFore.rotation.set(-0.65, 0, 0);
  } else if (armPose === 'hold_gavel') {
    const strike = Math.sin(playFrame * 0.28) * 0.48;
    if (rArm) rArm.rotation.set(-1.35 + strike, 0.08, 0.12);
    if (rFore) rFore.rotation.set(-0.45 + strike * 0.4, 0, 0);
  }

  if (boneOverrides) {
    for (const [bName, [rx, ry, rz]] of Object.entries(boneOverrides)) {
      const b = bones[bName];
      if (b) b.rotation.set(rx, ry, rz);
    }
  }
}

/** Local actor-space anchor for carriedPropSlot synced cleanly to armPose (zero torso/face clipping). */
const CARRIED_PROP_ANCHORS: Record<ArmPoseId, [number, number, number]> = {
  none: [0, 1.05, 0.52],
  carry_overhead: [0, 1.72, 0.06],
  carry_front: [0, 1.02, 0.56],
  slam_counter: [0.18, 1.02, 0.52],
  write_cheque: [0.12, 1.02, 0.44],
  hand_over: [0.18, 1.12, 0.58],
  point_forward: [0.18, 1.18, 0.56],
  hands_up_panic: [0, 1.68, 0.12],
  hold_gavel: [0.22, 1.25, 0.48],
};

/**
 * Compute current + previous action, cross-fade blend, emotion, armPose, and smooth world position/facingY
 * from a declarative beat list. Eliminates In-Place treadmill walking when pos/toPos are specified.
 */
export function seqRigged(
  frame: number,
  beats: RiggedBeat[],
  fadeFrames = 8
): {
  action: RigActionId;
  armPose: ArmPoseId;
  fromAction?: RigActionId;
  blend: number;
  localFrame: number;
  emotion?: RigEmotionId;
  speed: number;
  loop: boolean;
  position?: [number, number, number];
  rotationY?: number;
} {
  let idx = 0;
  while (idx + 1 < beats.length && beats[idx + 1].startFrame <= frame) idx++;
  const cur = beats[idx];
  const prev = idx > 0 ? beats[idx - 1] : undefined;
  const next = idx + 1 < beats.length ? beats[idx + 1] : undefined;
  const elapsed = Math.max(0, frame - cur.startFrame);
  const blend = prev ? Math.min(1, Math.max(0, elapsed / Math.max(1, fadeFrames))) : 1;

  let position: [number, number, number] | undefined = cur.pos ? [...cur.pos] : undefined;
  let rotationY: number | undefined = cur.facingY;

  if (cur.pos && cur.toPos) {
    const durFrames = next ? Math.max(1, next.startFrame - cur.startFrame) : 90;
    const t = smoothstep01(elapsed / durFrames);
    position = [
      cur.pos[0] + (cur.toPos[0] - cur.pos[0]) * t,
      cur.pos[1] + (cur.toPos[1] - cur.pos[1]) * t,
      cur.pos[2] + (cur.toPos[2] - cur.pos[2]) * t,
    ];
    const dx = cur.toPos[0] - cur.pos[0];
    const dz = cur.toPos[2] - cur.pos[2];
    const dist = Math.hypot(dx, dz);
    if (rotationY === undefined && cur.autoFaceMove !== false && dist > 0.05) {
      rotationY = Math.atan2(dx, dz);
    }
  }

  return {
    action: cur.action,
    armPose: cur.armPose ?? 'none',
    fromAction: prev?.action,
    blend,
    localFrame: elapsed,
    emotion: cur.emotion ? resolveEmotionId(cur.emotion) : undefined,
    speed: cur.speed ?? 1,
    loop: cur.loop ?? true,
    ...(position ? { position } : {}),
    ...(rotationY !== undefined ? { rotationY } : {}),
  };
}

/**
 * Frame-locked Mixamo GLB actor with independent skeleton clone, PBR wardrobe colors,
 * deterministic cross-fade blending, v3.2 procedural dynamic arm/prop acting, and R3F bone sockets.
 */
export const RiggedActor: React.FC<RiggedActorProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  action = 'idle_neutral',
  armPose = 'none',
  boneOverrides,
  carriedPropSlot,
  fromAction,
  blend = 1,
  localFrame,
  speed = 1,
  loop = true,
  palette,
  emotion,
  emotionPop = 1,
  castShadow = true,
  headSlot,
  rightHandSlot,
  leftHandSlot,
  chestSlot,
  hipsSlot,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gltf = useGLTF(RIG_URL) as unknown as {
    scene: THREE.Group;
    animations: THREE.AnimationClip[];
  };

  const mergedPalette: RiggedPalette = { ...DEFAULT_PALETTE, ...palette };

  const { root, mixer, clipsMap, bones, mats } = useMemo(() => {
    const cloned = cloneSkeleton(gltf.scene) as THREE.Group;
    const boneMap: Record<string, THREE.Bone> = {};
    const matMap: Record<string, THREE.MeshStandardMaterial> = {};

    cloned.traverse((obj) => {
      if ((obj as THREE.Bone).isBone) {
        boneMap[obj.name] = obj as THREE.Bone;
      }
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = castShadow;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        const srcMats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const clonedMats = srcMats.map((m) => {
          if (matMap[m.name]) return matMap[m.name];
          const std = (m as THREE.MeshStandardMaterial).clone();
          matMap[m.name] = std;
          return std;
        });
        mesh.material = Array.isArray(mesh.material) ? clonedMats : clonedMats[0];
      }
    });

    const animMixer = new THREE.AnimationMixer(cloned);
    const clipLookup = new Map<string, THREE.AnimationClip>();
    for (const clip of gltf.animations) {
      clipLookup.set(clip.name, clip);
    }

    return {
      root: cloned,
      mixer: animMixer,
      clipsMap: clipLookup,
      bones: boneMap,
      mats: matMap,
    };
  }, [gltf, castShadow]);

  useMemo(() => {
    const shirtFab = FABRIC_PROPS[mergedPalette.shirtFabric ?? 'cotton'];
    const pantsFab = FABRIC_PROPS[mergedPalette.pantsFabric ?? 'denim'];

    if (mats.Mat_Skin) {
      mats.Mat_Skin.color.set(mergedPalette.skin);
      mats.Mat_Skin.roughness = 0.52;
      mats.Mat_Skin.metalness = 0.02;
    }
    if (mats.Mat_Shirt) {
      mats.Mat_Shirt.color.set(mergedPalette.shirt);
      mats.Mat_Shirt.roughness = shirtFab.roughness;
      mats.Mat_Shirt.metalness = shirtFab.metalness;
    }
    if (mats.Mat_Pants) {
      mats.Mat_Pants.color.set(mergedPalette.pants);
      mats.Mat_Pants.roughness = pantsFab.roughness;
      mats.Mat_Pants.metalness = pantsFab.metalness;
    }
    if (mats.Mat_Shoes) {
      mats.Mat_Shoes.color.set(mergedPalette.shoes);
      mats.Mat_Shoes.roughness = 0.40;
      mats.Mat_Shoes.metalness = 0.08;
    }
  }, [
    mats,
    mergedPalette.skin,
    mergedPalette.shirt,
    mergedPalette.pants,
    mergedPalette.shoes,
    mergedPalette.shirtFabric,
    mergedPalette.pantsFabric,
  ]);

  const playFrame = localFrame !== undefined ? localFrame : frame;
  const tSec = Math.max(0, (playFrame / fps) * speed);
  const k = Math.min(1, Math.max(0, blend));

  mixer.stopAllAction();
  const curClip = clipsMap.get(action) ?? clipsMap.get('idle_neutral');
  if (curClip) {
    const curAct = mixer.clipAction(curClip);
    curAct.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
    curAct.clampWhenFinished = !loop;
    curAct.enabled = true;
    curAct.setEffectiveWeight(fromAction && k < 1 ? k : 1);
    curAct.time = loop ? tSec % Math.max(0.001, curClip.duration) : Math.min(tSec, curClip.duration);
    curAct.play();
  }

  if (fromAction && k < 1) {
    const prevClip = clipsMap.get(fromAction);
    if (prevClip) {
      const prevAct = mixer.clipAction(prevClip);
      prevAct.setLoop(THREE.LoopRepeat, Infinity);
      prevAct.enabled = true;
      prevAct.setEffectiveWeight(1 - k);
      prevAct.time = (frame / fps) % Math.max(0.001, prevClip.duration);
      prevAct.play();
    }
  }

  mixer.update(0);
  if (bones.mixamorigHips) {
    bones.mixamorigHips.position.x = 0;
    bones.mixamorigHips.position.z = 0;
  }

  // v3.2 Dynamic Procedural Arm/Bone Acting Layer (unlocks bespoke story actions over Mixamo clips)
  if (armPose !== 'none' || boneOverrides) {
    applyProceduralArmPose(bones, armPose, playFrame, boneOverrides);
  }
  root.updateMatrixWorld(true);

  const headBone = bones.mixamorigHead;
  const rightHandBone = bones.mixamorigRightHand;
  const leftHandBone = bones.mixamorigLeftHand;
  const chestBone = bones.mixamorigSpine2;
  const hipsBone = bones.mixamorigHips;

  const resolvedEmotion = emotion ? resolveEmotionId(emotion) : undefined;
  const propAnchor = CARRIED_PROP_ANCHORS[armPose] ?? CARRIED_PROP_ANCHORS.none;
  const carryBobY = armPose === 'carry_overhead' || armPose === 'carry_front' ? Math.abs(Math.sin(playFrame * 0.16)) * 0.03 : 0;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <primitive object={root} />
      {carriedPropSlot ? (
        <group position={[propAnchor[0], propAnchor[1] + carryBobY, propAnchor[2]]}>
          {carriedPropSlot}
        </group>
      ) : null}
      {headBone && (headSlot || resolvedEmotion)
        ? createPortal(
            <group>
              {resolvedEmotion ? <EmotionFaceDecal emotion={resolvedEmotion} pop={emotionPop} /> : null}
              {headSlot}
            </group>,
            headBone
          )
        : null}
      {rightHandBone && rightHandSlot ? createPortal(<group>{rightHandSlot}</group>, rightHandBone) : null}
      {leftHandBone && leftHandSlot ? createPortal(<group>{leftHandSlot}</group>, leftHandBone) : null}
      {chestBone && chestSlot ? createPortal(<group>{chestSlot}</group>, chestBone) : null}
      {hipsBone && hipsSlot ? createPortal(<group>{hipsSlot}</group>, hipsBone) : null}
    </group>
  );
};

interface EmotionFaceDecalProps {
  emotion: RigEmotionId;
  pop?: number;
}

const EmotionFaceDecal: React.FC<EmotionFaceDecalProps> = ({ emotion, pop = 1 }) => {
  const url = staticFile(`emotions/${emotion}.png`);
  const tex = useTexture(url);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
  }, [tex]);

  return (
    <mesh position={[0, 0.175, 0.219]} scale={[0.265 * pop, 0.265 * pop, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.05} depthWrite={false} toneMapped={false} />
    </mesh>
  );
};
