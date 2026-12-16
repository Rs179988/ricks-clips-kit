// v4.0 8-Shot Dynamic 3D Scene for 09_six_years_absent (Joaquín García — 6 Years Salary Without Work)
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { DynamicActor, type DynamicPalette } from '../../engine/chars_dynamic';
import {
  SplineCamera,
  type CameraKeyframe,
  type RoomBounds,
} from '../../engine/world360';
import { StampBadge3D } from '../../engine/world360/StoryCard3D';
import {
  F_SETUP,
  F_PLANT,
  F_CRACK,
  F_HOME,
  F_JOAQUIN_SPEAK,
  F_STAGE,
  F_MAYOR_SPEAK,
  F_REVEAL,
  F_ENDING,
  TOTAL,
  type Stage,
} from './stage';
import {
  CashStack3D,
  GoldenTrophy3D,
  CityHallStageSet,
  MacroDeskSet,
  WaterPlantOfficeSet,
  BureaucracyCrackSet,
  HomeLivingSet,
} from './sets_09';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '09_six_years_absent/voice.wav',
  bed: '09_six_years_absent/bed.wav',
};
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

const PAL: Record<'joaquin' | 'mayor', DynamicPalette> = {
  joaquin: { skin: '#e5a97c', shirt: '#eab308', pants: '#334155', shoes: '#3b2b20', hair: '#451a03' },
  mayor: { skin: '#f0c8a8', shirt: '#1e293b', pants: '#0f172a', shoes: '#0f172a', hair: '#9ca3af', tie: '#dc2626' },
};

const INDOOR_BOUNDS: RoomBounds = {
  minX: -4.2,
  maxX: 4.2,
  minY: 0.9,
  maxY: 3.4,
  minZ: -3.2,
  maxZ: 5.8,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

type ActiveSet = 'hook_stage' | 'setup_desk' | 'water_plant' | 'crack_xray' | 'home_living' | 'city_stage' | 'home_finale';

function activeSetAt(f: number): ActiveSet {
  if (f < F_SETUP) return 'hook_stage';
  if (f < F_PLANT) return 'setup_desk';
  if (f < F_CRACK) return 'water_plant';
  if (f < F_HOME) return 'crack_xray';
  if (f < F_STAGE) return 'home_living';
  if (f < F_ENDING) return 'city_stage';
  return 'home_finale';
}

const HandCashProp: React.FC = () => (
  <group position={[0, -0.04, 0.04]}>
    <CashStack3D position={[0, 0, 0]} scale={0.78} />
  </group>
);

const HandTrophyProp: React.FC = () => (
  <group position={[0, -0.02, 0.05]}>
    <GoldenTrophy3D position={[0, 0, 0]} scale={0.88} />
  </group>
);

const HandChequeProp: React.FC = () => (
  <group position={[0, 0.04, 0.08]} rotation={[0.1, 0, 0]}>
    <CashStack3D position={[0, 0, 0]} scale={0.75} />
  </group>
);

export const SetBefore: React.FC<P> = ({ f }) => {
  const activeSet = activeSetAt(f);

  const monthCount: 1 | 2 | 6 = f < 1100 ? 1 : f < 1154 ? 2 : 6;
  const plantWalkT = clamp01((f - F_PLANT) / 90);
  const joaquinPlantX = lerp(-1.25, -0.35, plantWalkT);
  const joaquinPlantZ = lerp(1.35, 0.35, plantWalkT);

  const cameraKeyframes: CameraKeyframe[] = useMemo(
    () => [
      { frame: 0, pos: [-0.85, 1.62, 4.35], lookAt: [0.0, 1.25, 0.25], fov: 40, pace: 'action', cut: true },
      { frame: F_SETUP - 1, pos: [0.95, 1.75, 4.75], lookAt: [0.0, 1.25, 0.25], fov: 42, pace: 'story' },
      { frame: F_SETUP, pos: [-0.45, 1.85, 2.75], lookAt: [0.0, 1.15, -0.25], fov: 38, pace: 'story', cut: true },
      { frame: F_PLANT - 1, pos: [0.45, 1.72, 2.55], lookAt: [0.05, 1.15, -0.25], fov: 37, pace: 'calm' },
      { frame: F_PLANT, pos: [-1.45, 2.05, 4.35], lookAt: [-0.15, 1.15, -0.2], fov: 42, pace: 'story', cut: true },
      { frame: F_CRACK - 1, pos: [1.15, 1.65, 3.05], lookAt: [0.1, 1.10, -0.4], fov: 40, pace: 'calm' },
      { frame: F_CRACK, pos: [0.0, 2.15, 5.20], lookAt: [0.0, 1.25, -0.4], fov: 44, pace: 'calm', cut: true },
      { frame: F_HOME - 1, pos: [0.45, 1.95, 4.45], lookAt: [0.0, 1.25, -0.4], fov: 42, pace: 'calm' },
      { frame: F_HOME, pos: [0.85, 1.65, 3.85], lookAt: [0.10, 1.15, 0.15], fov: 40, pace: 'story', cut: true },
      { frame: F_JOAQUIN_SPEAK, pos: [-0.05, 1.52, 2.85], lookAt: [-0.45, 1.28, 0.65], fov: 36, pace: 'calm' },
      { frame: F_STAGE - 1, pos: [-0.15, 1.50, 2.75], lookAt: [-0.45, 1.28, 0.65], fov: 36, pace: 'calm' },
      { frame: F_STAGE, pos: [1.15, 1.75, 3.65], lookAt: [0.0, 1.35, -0.45], fov: 38, pace: 'story', cut: true },
      { frame: F_MAYOR_SPEAK, pos: [0.52, 1.52, 2.15], lookAt: [0.0, 1.35, -0.45], fov: 35, pace: 'calm' },
      { frame: F_REVEAL - 1, pos: [0.48, 1.50, 2.05], lookAt: [0.0, 1.35, -0.45], fov: 35, pace: 'calm' },
      { frame: F_REVEAL, pos: [-0.25, 1.68, 3.95], lookAt: [0.22, 1.38, -0.25], fov: 40, pace: 'action', cut: true },
      { frame: F_ENDING - 1, pos: [0.55, 1.78, 3.95], lookAt: [0.18, 1.35, -0.25], fov: 42, pace: 'story' },
      { frame: F_ENDING, pos: [-0.45, 1.65, 4.65], lookAt: [-0.10, 1.25, 0.45], fov: 42, pace: 'calm', cut: true },
      { frame: TOTAL, pos: [0.35, 1.75, 4.55], lookAt: [-0.05, 1.25, 0.45], fov: 42, pace: 'calm' },
    ],
    []
  );

  return (
    <group>
      <ambientLight intensity={0.72} color="#fff7ed" />
      <directionalLight
        position={[3.2, 5.4, 3.8]}
        intensity={1.65}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3.5, 3.0, 2.0]} intensity={0.48} color="#dbeafe" />

      <SplineCamera keyframes={cameraKeyframes} roomBounds={INDOOR_BOUNDS} />

      {activeSet === 'hook_stage' && (
        <group>
          <CityHallStageSet />
          <DynamicActor
            position={[-0.58, 0.24, 0.45]}
            rotationY={0.18}
            pose="arms_crossed_proud"
            emotion="smug"
            frame={f}
            palette={PAL.joaquin}
            headGear="spiky_hair"
            glasses="sunglasses"
            mustache
            rightHandProp={<HandCashProp />}
          />
          <DynamicActor
            position={[0.58, 0.24, 0.25]}
            rotationY={-0.22}
            pose="hold_paper_up"
            emotion="happy"
            frame={f}
            palette={PAL.mayor}
            headGear="grey_curly"
            glasses="black_frames"
            rightHandProp={<HandTrophyProp />}
          />
        </group>
      )}

      {activeSet === 'setup_desk' && <MacroDeskSet />}

      {activeSet === 'water_plant' && (
        <group>
          <WaterPlantOfficeSet />
          <DynamicActor
            position={[joaquinPlantX, 0, joaquinPlantZ]}
            rotationY={plantWalkT < 0.95 ? 0.65 : 0.2}
            pose={plantWalkT < 0.95 ? 'walk' : 'idle'}
            emotion="scared"
            frame={f}
            palette={PAL.joaquin}
            headGear="spiky_hair"
            mustache
          />
        </group>
      )}

      {activeSet === 'crack_xray' && (
        <group>
          <BureaucracyCrackSet />
          <DynamicActor
            position={[0, 0, 0.45]}
            rotationY={0}
            pose="arms_crossed_proud"
            emotion="smug"
            frame={f}
            palette={PAL.joaquin}
            headGear="spiky_hair"
            mustache
          />
        </group>
      )}

      {activeSet === 'home_living' && (
        <group>
          <HomeLivingSet monthCount={monthCount} />
          <DynamicActor
            position={[-0.55, 0, 0.65]}
            rotationY={0.18}
            pose={f >= F_JOAQUIN_SPEAK ? 'laugh_open' : 'recline_chill'}
            emotion={f >= F_JOAQUIN_SPEAK ? 'smug' : 'happy'}
            frame={f}
            palette={PAL.joaquin}
            headGear="spiky_hair"
            mustache
            rightHandProp={<HandCashProp />}
          />
        </group>
      )}

      {activeSet === 'city_stage' && (
        <group>
          <CityHallStageSet showZeroStamp={f >= F_REVEAL} />
          <DynamicActor
            position={[0.0, 0.24, -0.45]}
            rotationY={0.05}
            pose={f >= F_REVEAL ? 'hands_up_panic' : f >= F_MAYOR_SPEAK ? 'hold_paper_up' : 'idle'}
            emotion={f >= F_REVEAL ? 'shocked' : 'happy'}
            frame={f}
            palette={PAL.mayor}
            headGear="grey_curly"
            glasses="black_frames"
            rightHandProp={f < F_REVEAL ? <HandTrophyProp /> : undefined}
          />
        </group>
      )}

      {activeSet === 'home_finale' && (
        <group>
          <HomeLivingSet monthCount={6} showCourtFine />
          <DynamicActor
            position={[-0.20, 0, 0.85]}
            rotationY={0.12}
            pose="arms_crossed_proud"
            emotion="smug"
            frame={f}
            palette={PAL.joaquin}
            headGear="spiky_hair"
            glasses="sunglasses"
            mustache
            rightHandProp={<HandCashProp />}
          />
          <StampBadge3D
            position={[0.52, 1.98, 0.25]}
            rotation={[0, -0.15, -0.06]}
            line1="6 YEARS"
            line2="FREE PAY!"
            borderColor="#16a34a"
            textColor="#15803d"
            showCheck
            scale={0.64}
          />
        </group>
      )}
    </group>
  );
};
