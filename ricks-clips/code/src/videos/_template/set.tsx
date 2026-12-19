// v5.0 TEMPLATE set: Unified <DynamicActor /> (bodyBuild + customJoints) + <SplineCamera /> + <ExplainerLayer />.
// Zero RiggedActor/Mixamo lock-in, zero flat 2D poster crutches, zero treadmill walks.
// Copy this folder for every new episode AFTER Stage 3.5 STORYBOARD.md approval.
import React from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import type { ExplainerBeat } from '../../engine/explainer';
import { DynamicActor, type DynamicPalette } from '../../engine/chars_dynamic';
import { WorldShell, SplineCamera } from '../../engine/world360';
import { isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import { CAMERA_KEYFRAMES, ROOM_BOUNDS, type Stage } from './stage';
import { SHOT_START as S } from './timeline';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: null, bed: null };
export const useSetData = () => null;

/**
 * Documentary Motion-Graphics & Explainer Layer (src/engine/explainer/).
 * Keep full-screen mode: 'cutaway' <= 18% runtime (max 2-3 per episode).
 * Use mode: 'overlay' over live reacting 3D characters for lists/timelines/verdicts.
 * Fetch free open-source SVG icons via: `node scripts/asset_hub.mjs icon-get lucide:<name>`
 */
export const EXPLAINER_BEATS: readonly ExplainerBeat[] = [];

const HERO_PAL: DynamicPalette = { skin: '#e8c4a0', shirt: '#1e3a8a', pants: '#1e293b', shoes: '#18181b', hair: '#27272a', tie: '#d97706' };
const STAFF_PAL: DynamicPalette = { skin: '#d9ae89', shirt: '#334155', pants: '#0f172a', shoes: '#18181b', hair: '#18181b' };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

export const SetBefore: React.FC<P> = ({ f }) => {
  const fQuote = S.quote ?? 90;
  const fEnd = S.ending ?? 180;
  const walkP = prog(f, 0, Math.max(1, fQuote - 12));
  // Real world translation whenever pose="walk" (ZERO treadmill!)
  const heroWalkPos: [number, number, number] = [-1.2 + walkP * 0.9, 0, 0.75];

  return (
    <group>
      <ambientLight intensity={0.75} color="#fff7ed" />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#fde68a" castShadow />
      <WorldShell preset="indoor_lounge" />
      <SplineCamera keyframes={CAMERA_KEYFRAMES} roomBounds={ROOM_BOUNDS} />

      <DynamicActor
        position={f < fQuote ? heroWalkPos : [-0.32, 0, 0.6]}
        rotationY={f < fQuote ? 0.45 : 0.35}
        pose={f < fQuote - 12 ? 'walk' : f < fEnd ? 'hand_over_give' : 'arms_crossed_proud'}
        poseProgress={prog(f, fQuote, fEnd)}
        emotion={f < fEnd ? 'neutral' : 'happy'}
        frame={f}
        talk={isSpeaking(SPEAKER_SPANS, 'hero', f)}
        palette={HERO_PAL}
        bodyBuild="average"
        headScale={1.0}
        headGear="parted_hair"
      />

      <DynamicActor
        position={[0.62, 0, 0.45]}
        rotationY={-0.42}
        pose={f < fEnd ? 'arms_crossed_proud' : 'slump_defeat'}
        poseProgress={prog(f, fEnd, fEnd + 45)}
        emotion={f < fQuote ? 'smug' : f < fEnd ? 'shocked' : 'sad'}
        frame={f}
        talk={isSpeaking(SPEAKER_SPANS, 'staff', f)}
        palette={STAFF_PAL}
        bodyBuild="broad"
        headScale={0.96}
        headGear="spiky_hair"
      />
    </group>
  );
};
