import React, { useMemo } from 'react';
import * as THREE from 'three';
import { createPortal } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { FabricPreset, RigActionId, RigEmotionId, RiggedBeat, RiggedPalette } from './types';

export interface RiggedActorProps {
  /** World position [x, y, z] — y = 0 keeps feet grounded on floor */
  position?: [number, number, number];
  /** Y rotation in radians */
  rotationY?: number;
  /** Uniform scale (default 1.0 => ~1.645m tall) */
  scale?: number;
  /** Active animation clip ID from animations_catalog.json */
  action?: RigActionId;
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
  /** Optional emotion PNG name under public/emotions/<emotion>.png */
  emotion?: RigEmotionId;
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

/**
 * Compute current + previous action + blend factor from a declarative beat list.
 */
export function seqRigged(
  frame: number,
  beats: RiggedBeat[],
  fadeFrames = 8
): {
  action: RigActionId;
  fromAction?: RigActionId;
  blend: number;
  localFrame: number;
  emotion?: RigEmotionId;
  speed: number;
  loop: boolean;
} {
  let idx = 0;
  while (idx + 1 < beats.length && beats[idx + 1].startFrame <= frame) idx++;
  const cur = beats[idx];
  const prev = idx > 0 ? beats[idx - 1] : undefined;
  const elapsed = Math.max(0, frame - cur.startFrame);
  const blend = prev ? Math.min(1, Math.max(0, elapsed / Math.max(1, fadeFrames))) : 1;
  return {
    action: cur.action,
    fromAction: prev?.action,
    blend,
    localFrame: elapsed,
    emotion: cur.emotion,
    speed: cur.speed ?? 1,
    loop: cur.loop ?? true,
  };
}

/**
 * Frame-locked Mixamo GLB actor with independent skeleton clone, PBR wardrobe colors,
 * deterministic cross-fade blending, and R3F bone sockets.
 */
export const RiggedActor: React.FC<RiggedActorProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  action = 'idle_neutral',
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

  // Clone skeleton + materials once per component instance so multiple actors never collide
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

  // Apply custom colors & fabric roughness deterministically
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

  // Deterministic frame-locked AnimationMixer evaluation (zero useFrame drift)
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
  // v2.2 In-Place Lock: strip horizontal XZ root-motion drift so walk/run loops never snap-back teleport
  if (bones.mixamorigHips) {
    bones.mixamorigHips.position.x = 0;
    bones.mixamorigHips.position.z = 0;
  }
  root.updateMatrixWorld(true);

  const headBone = bones.mixamorigHead;
  const rightHandBone = bones.mixamorigRightHand;
  const leftHandBone = bones.mixamorigLeftHand;
  const chestBone = bones.mixamorigSpine2;
  const hipsBone = bones.mixamorigHips;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <primitive object={root} />
      {headBone && (headSlot || emotion)
        ? createPortal(
            <group>
              {emotion ? <EmotionFaceDecal emotion={emotion} pop={emotionPop} /> : null}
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
  const tex = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [url]);

  return (
    <mesh position={[0, 0.135, 0.219]} scale={[0.285 * pop, 0.285 * pop, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent alphaTest={0.05} depthWrite={false} toneMapped={false} />
    </mesh>
  );
};
