// v4.0 9-Shot Dynamic 3D Scene for ep04_berth_54_train (Indian Railways Berth 54 in a 52-Seat AC Coach, Nov 2026)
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
  F_PLATFORM,
  F_COUNTING,
  F_TICKET_CHECK,
  F_GLITCH,
  F_VIRAL_X,
  F_APOLOGY,
  F_TTE_FIX,
  F_ENDING,
  TOTAL,
  type Stage,
} from './stage';
import {
  AC2CoachSet,
  VaranasiPlatformSet,
  TicketMacroSet,
  SoftwareGlitchSet,
  RailwayApologySet,
  InfoBoard3D,
  HandTicketProp,
  HandPhoneProp,
  HandClipboardProp,
  TrolleySuitcase3D,
} from './sets_ep04';

// AUDIO set to null until Rohit drops public/ep04_berth_54_train/voice.wav & bed.wav
export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: null,
  bed: null,
};
export const useSetData = () => null;
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

const PAL: Record<'ishan' | 'tte', DynamicPalette> = {
  ishan: {
    skin: '#d99b6e',
    shirt: '#f97316',
    pants: '#1e293b',
    shoes: '#0f172a',
    hair: '#18181b',
  },
  tte: {
    skin: '#cfa07a',
    shirt: '#111827',
    pants: '#1e293b',
    shoes: '#09090b',
    hair: '#27272a',
    tie: '#dc2626',
  },
};

const COACH_BOUNDS: RoomBounds = {
  minX: -4.2,
  maxX: 4.2,
  minY: 0.9,
  maxY: 3.3,
  minZ: -2.2,
  maxZ: 5.8,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

type ActiveSet =
  | 'hook_coach'
  | 'platform'
  | 'counting_coach'
  | 'ticket_macro'
  | 'software_glitch'
  | 'viral_x'
  | 'apology'
  | 'tte_fix'
  | 'ending_coach';

function activeSetAt(f: number): ActiveSet {
  if (f < F_PLATFORM) return 'hook_coach';
  if (f < F_COUNTING) return 'platform';
  if (f < F_TICKET_CHECK) return 'counting_coach';
  if (f < F_GLITCH) return 'ticket_macro';
  if (f < F_VIRAL_X) return 'software_glitch';
  if (f < F_APOLOGY) return 'viral_x';
  if (f < F_TTE_FIX) return 'apology';
  if (f < F_ENDING) return 'tte_fix';
  return 'ending_coach';
}

export const SetBefore: React.FC<P> = ({ f }) => {
  const activeSet = activeSetAt(f);

  // Smooth walk progress on Varanasi Platform
  const platformWalkT = clamp01((f - F_PLATFORM) / 140);
  const ishanPlatX = lerp(-1.35, -0.25, platformWalkT);
  const ishanPlatZ = lerp(1.05, 0.55, platformWalkT);

  // Smooth aisle walk in Counting shot (stops at dead-end wall)
  const countWalkT = clamp01((f - F_COUNTING) / 150);
  const ishanCountZ = lerp(1.45, -0.35, countWalkT);
  const countStep =
    f < F_COUNTING + 75 ? 0 : f < F_COUNTING + 110 ? 1 : f < F_COUNTING + 145 ? 2 : f < F_COUNTING + 180 ? 3 : 4;

  // Generous 9:16 safe-zone camera keyframes for all 9 shots
  const cameraKeyframes: CameraKeyframe[] = useMemo(
    () => [
      // 1. Hook: Berth 54 ticket vs 52-seat Coach A1
      { frame: 0, pos: [0.35, 1.55, 4.35], lookAt: [0.0, 1.38, -0.45], fov: 42, pace: 'action', cut: true },
      { frame: F_PLATFORM - 1, pos: [-0.35, 1.62, 4.55], lookAt: [0.0, 1.42, -0.45], fov: 42, pace: 'story' },
      // 2. Varanasi City Night Platform (10:45 PM)
      { frame: F_PLATFORM, pos: [0.95, 1.68, 4.85], lookAt: [-0.15, 1.35, -0.55], fov: 44, pace: 'story', cut: true },
      { frame: F_COUNTING - 1, pos: [-0.35, 1.62, 4.45], lookAt: [-0.05, 1.35, -0.55], fov: 43, pace: 'calm' },
      // 3. Counting Berths 50 -> 51 -> 52 -> Dead-End Wall
      { frame: F_COUNTING, pos: [0.55, 1.62, 4.25], lookAt: [-0.15, 1.32, -0.75], fov: 42, pace: 'story', cut: true },
      { frame: F_TICKET_CHECK - 1, pos: [0.22, 1.58, 3.35], lookAt: [-0.10, 1.38, -1.25], fov: 42, pace: 'action' },
      // 4. Macro 3D Smartphone Ticket Verification
      { frame: F_TICKET_CHECK, pos: [-0.18, 1.45, 3.65], lookAt: [0.0, 1.36, -0.35], fov: 40, pace: 'story', cut: true },
      { frame: F_GLITCH - 1, pos: [0.18, 1.42, 3.45], lookAt: [0.05, 1.32, -0.35], fov: 39, pace: 'calm' },
      // 5. Software Glitch Split Diorama (54 vs 52)
      { frame: F_GLITCH, pos: [0.0, 1.95, 4.95], lookAt: [0.0, 1.45, -0.35], fov: 44, pace: 'story', cut: true },
      { frame: F_VIRAL_X - 1, pos: [0.25, 1.85, 4.65], lookAt: [0.0, 1.48, -0.35], fov: 43, pace: 'calm' },
      // 6. Viral X Post & Netizen Roasts inside Coach A1
      { frame: F_VIRAL_X, pos: [-0.35, 1.58, 4.25], lookAt: [0.12, 1.38, 0.15], fov: 42, pace: 'story', cut: true },
      { frame: F_APOLOGY - 1, pos: [0.25, 1.62, 4.35], lookAt: [0.15, 1.42, 0.15], fov: 42, pace: 'story' },
      // 7. RailwaySeva Apology + 2 Passengers Affected
      { frame: F_APOLOGY, pos: [-0.25, 1.55, 4.35], lookAt: [0.10, 1.35, -0.20], fov: 42, pace: 'story', cut: true },
      { frame: F_TTE_FIX - 1, pos: [0.22, 1.52, 4.15], lookAt: [0.12, 1.32, -0.20], fov: 41, pace: 'calm' },
      // 8. TTE Alternate Berth Resolution
      { frame: F_TTE_FIX, pos: [0.15, 1.58, 4.35], lookAt: [0.0, 1.32, 0.25], fov: 42, pace: 'calm', cut: true },
      { frame: F_ENDING - 1, pos: [-0.20, 1.55, 4.15], lookAt: [0.0, 1.32, 0.25], fov: 41, pace: 'calm' },
      // 9. Finale Irony Pullback
      { frame: F_ENDING, pos: [-0.25, 1.58, 4.45], lookAt: [0.08, 1.35, 0.25], fov: 42, pace: 'calm', cut: true },
      { frame: TOTAL, pos: [0.25, 1.68, 4.75], lookAt: [0.08, 1.38, 0.25], fov: 43, pace: 'calm' },
    ],
    []
  );

  return (
    <group>
      <SplineCamera keyframes={cameraKeyframes} frame={f} bounds={COACH_BOUNDS} />

      {/* 1. HOOK: Berth 54 Ticket in 52-Seat Coach A1 */}
      {activeSet === 'hook_coach' && (
        <group>
          <AC2CoachSet mode="hook" highlightStep={3} />
          <DynamicActor
            position={[-0.45, 0, 0.45]}
            rotationY={0.14}
            pose={f >= 140 ? 'hands_up_panic' : 'hold_paper_up'}
            emotion="shocked"
            frame={f}
            palette={PAL.ishan}
            headGear="spiky_hair"
            rightHandProp={<HandTicketProp />}
          />
          <TrolleySuitcase3D position={[-1.02, 0, 0.55]} rotationY={0.25} />
          <InfoBoard3D
            position={[0.58, 1.48, 0.35]}
            rotation={[0, -0.12, 0]}
            width={1.15}
            height={0.78}
            bg="#ffffff"
            border="#16a34a"
            headerBg="#16a34a"
            headerText="CONFIRMED"
            lines={[
              { text: 'COACH A1', color: '#1e3a8a', size: 42 },
              { text: 'BERTH 54', color: '#dc2626', size: 54 },
            ]}
          />
          {f >= 135 && (
            <StampBadge3D
              position={[0.55, 0.72, 0.62]}
              rotation={[0, -0.10, -0.08]}
              line1="ONLY 52"
              line2="SEATS!"
              borderColor="#dc2626"
              textColor="#b91c1c"
              scale={0.58}
            />
          )}
        </group>
      )}

      {/* 2. PLATFORM: Varanasi City Station at 10:45 PM */}
      {activeSet === 'platform' && (
        <group>
          <VaranasiPlatformSet />
          <DynamicActor
            position={[ishanPlatX, 0, ishanPlatZ]}
            rotationY={platformWalkT < 0.95 ? 1.15 : 0.15}
            pose={platformWalkT < 0.95 ? 'walk' : 'idle'}
            emotion="happy"
            frame={f}
            palette={PAL.ishan}
            headGear="spiky_hair"
            rightHandProp={<HandTicketProp />}
          />
          <TrolleySuitcase3D position={[ishanPlatX - 0.52, 0, ishanPlatZ + 0.12]} rotationY={0.3} />
        </group>
      )}

      {/* 3. COUNTING: Berths 50 -> 51 -> 52 -> Dead-End Wall */}
      {activeSet === 'counting_coach' && (
        <group>
          <AC2CoachSet mode="counting" highlightStep={countStep} />
          <DynamicActor
            position={[0.12, 0, ishanCountZ]}
            rotationY={countWalkT < 0.92 ? Math.PI : 0.18}
            pose={countWalkT < 0.92 ? 'walk' : 'hands_up_panic'}
            emotion={countWalkT < 0.92 ? 'neutral' : 'shocked'}
            frame={f}
            palette={PAL.ishan}
            headGear="spiky_hair"
            rightHandProp={countWalkT < 0.92 ? <HandTicketProp /> : undefined}
          />
          <TrolleySuitcase3D position={[0.68, 0, ishanCountZ + 0.25]} rotationY={-0.2} />
        </group>
      )}

      {/* 4. TICKET CHECK: Macro 3D Smartphone Verification */}
      {activeSet === 'ticket_macro' && (
        <group>
          <TicketMacroSet showStamp={f >= F_TICKET_CHECK + 80} />
        </group>
      )}

      {/* 5. SOFTWARE GLITCH: Server 54 vs Physical Coach 52 */}
      {activeSet === 'software_glitch' && (
        <group>
          <SoftwareGlitchSet showGlitchBadge={f >= F_GLITCH + 140} />
        </group>
      )}

      {/* 6. VIRAL X POST & NETIZEN ROASTS */}
      {activeSet === 'viral_x' && (
        <group>
          <AC2CoachSet mode="viral_x" />
          <DynamicActor
            position={[-0.55, 0, 0.55]}
            rotationY={0.22}
            pose="hold_paper_up"
            emotion="angry"
            frame={f}
            palette={PAL.ishan}
            headGear="spiky_hair"
            rightHandProp={<HandPhoneProp />}
          />
          {/* X Post Card */}
          <InfoBoard3D
            position={[0.58, 1.65, 0.15]}
            rotation={[0, -0.14, 0]}
            width={1.38}
            height={0.86}
            bg="#0f172a"
            border="#38bdf8"
            headerBg="#0284c7"
            headerText="@IshanBajpai09 • X"
            lines={[
              { text: '"Coach A1 mein', color: '#f8fafc', size: 38 },
              { text: 'Berth 54 kahan hai?!"', color: '#facc15', size: 38 },
            ]}
          />
          {/* Funny Netizen Reply Cards popping in */}
          {f >= F_VIRAL_X + 120 && (
            <InfoBoard3D
              position={[0.58, 0.85, 0.35]}
              rotation={[0, -0.12, 0.04]}
              width={1.36}
              height={0.56}
              bg="#fef9c3"
              border="#ca8a04"
              lines={[
                { text: '"Chhat par ya toilet', color: '#0f172a', size: 36 },
                { text: 'mein dhoondh lo bhai!"', color: '#b45309', size: 36 },
              ]}
            />
          )}
        </group>
      )}

      {/* 7. RAILWAYSEVA APOLOGY + 2 PASSENGERS AFFECTED */}
      {activeSet === 'apology' && (
        <group>
          <RailwayApologySet showAffectedBadge={f >= F_APOLOGY + 100} />
          <DynamicActor
            position={[-0.65, 0, 0.38]}
            rotationY={0.20}
            pose="hands_up_panic"
            emotion="scared"
            frame={f}
            palette={PAL.tte}
            headGear="parted_hair"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 8. TTE ALTERNATE BERTH RESOLUTION */}
      {activeSet === 'tte_fix' && (
        <group>
          <AC2CoachSet mode="tte_fix" />
          <DynamicActor
            position={[-0.62, 0, 0.55]}
            rotationY={0.34}
            pose="idle"
            emotion="happy"
            frame={f}
            palette={PAL.ishan}
            headGear="spiky_hair"
            rightHandProp={<HandTicketProp />}
          />
          <DynamicActor
            position={[0.62, 0, 0.45]}
            rotationY={-0.34}
            pose="hold_paper_up"
            emotion="happy"
            frame={f}
            palette={PAL.tte}
            headGear="parted_hair"
            glasses="black_frames"
            mustache
            rightHandProp={<HandClipboardProp />}
          />
          <StampBadge3D
            position={[0, 1.98, 0.05]}
            rotation={[0, 0, -0.04]}
            line1="ALTERNATE"
            line2="BERTH GIVEN!"
            borderColor="#16a34a"
            textColor="#15803d"
            showCheck
            scale={0.64}
          />
        </group>
      )}

      {/* 9. FINALE: Irony Payoff */}
      {activeSet === 'ending_coach' && (
        <group>
          <AC2CoachSet mode="ending" />
          <DynamicActor
            position={[-0.42, 0, 0.65]}
            rotationY={0.16}
            pose="recline_chill"
            emotion="smug"
            frame={f}
            palette={PAL.ishan}
            headGear="spiky_hair"
            glasses="sunglasses"
            rightHandProp={<HandTicketProp />}
          />
          <StampBadge3D
            position={[0.56, 1.88, 0.22]}
            rotation={[0, -0.14, -0.06]}
            line1="TICKET:"
            line2="CONFIRMED"
            borderColor="#16a34a"
            textColor="#15803d"
            showCheck
            scale={0.56}
          />
          <StampBadge3D
            position={[0.56, 1.15, 0.30]}
            rotation={[0, -0.14, 0.06]}
            line1="SEAT 54:"
            line2="GAYAB!"
            borderColor="#dc2626"
            textColor="#b91c1c"
            scale={0.58}
          />
        </group>
      )}
    </group>
  );
};
