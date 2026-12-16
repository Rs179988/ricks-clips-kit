// v4.0 15-Shot Storyboard-Faithful Dynamic 3D Scene for 08_bank_foreclosure.
// 100% Procedural Articulated DynamicActor (ZERO locked Mixamo FBX clips!) + StoryCard3D (ZERO ugly generic SignBoards!).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { DynamicActor, type DynamicPalette } from '../../engine/chars_dynamic';
import {
  SplineCamera,
  type CameraKeyframe,
  type RoomBounds,
} from '../../engine/world360';
import {
  StampBadge3D,
  LegalPaper3D,
  BankCheque3D,
} from '../../engine/world360/StoryCard3D';
import {
  F_SHOT02_MGR,
  F_SHOT03_FLORIDA,
  F_SHOT04_HOUSE,
  F_SHOT05_NOTICE,
  F_SHOT06_LAUGH,
  F_SHOT07_COURT,
  F_SHOT08_CAL,
  F_SHOT09_SEIZURE,
  F_SHOT10_RAID,
  F_SHOT11_LAWYER,
  F_SHOT12_MOVERS,
  F_SHOT13_PANIC,
  F_SHOT14_CHEQUE,
  F_SHOT14B_COSTS,
  F_SHOT15_FINALE,
  type Stage,
} from './stage';
import {
  FloridaHomeSet,
  BankStreetSet,
  CourtroomSet,
  BankInteriorSet,
  OfficeChair3D,
  MovingTruck3D,
  ComputerMonitor3D,
} from './sets_08';
import {
  Florida2011SignSet,
  ForeclosureStampMacro,
  ThreeCalendarMacro,
  CostTowerMacro,
  ExclamationSparks3D,
  SweatDrops3D,
} from './MacroInserts_08';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '08_bank_foreclosure/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

const PAL: Record<'warren' | 'manager' | 'lawyer' | 'police' | 'mover' | 'judge', DynamicPalette> = {
  warren: { skin: '#e5a97c', shirt: '#facc15', pants: '#334155', shoes: '#3b2b20', hair: '#451a03' },
  manager: { skin: '#f0c8a8', shirt: '#334155', pants: '#1e293b', shoes: '#0f172a', hair: '#9ca3af', tie: '#dc2626' },
  lawyer: { skin: '#f0c4a0', shirt: '#1e293b', pants: '#0f172a', shoes: '#0f172a', hair: '#18181b', tie: '#dc2626' },
  police: { skin: '#e5b995', shirt: '#1d4ed8', pants: '#172554', shoes: '#0f172a' },
  mover: { skin: '#dfb18c', shirt: '#2563eb', pants: '#1e3a8a', shoes: '#1c1917' },
  judge: { skin: '#e8bfa0', shirt: '#111827', pants: '#0f172a', shoes: '#0f172a' },
};

const INDOOR_BOUNDS: RoomBounds = {
  minX: -4.2,
  maxX: 4.2,
  minY: 0.9,
  maxY: 3.4,
  minZ: -3.2,
  maxZ: 5.8,
};

const OUTDOOR_BOUNDS: RoomBounds = {
  minX: -6.5,
  maxX: 6.5,
  minY: 1.0,
  maxY: 6.0,
  minZ: -2.0,
  maxZ: 16.5,
};

type ActiveSet =
  | 'bank_street'
  | 'bank_interior'
  | 'florida_2011'
  | 'florida_home'
  | 'macro_notice'
  | 'courtroom'
  | 'macro_calendar'
  | 'courtroom_seizure'
  | 'macro_costs'
  | 'florida_finale';

function activeSetAt(f: number): ActiveSet {
  if (f < F_SHOT02_MGR) return 'bank_street';         // Shot 01
  if (f < F_SHOT03_FLORIDA) return 'bank_interior';   // Shot 02
  if (f < F_SHOT04_HOUSE) return 'florida_2011';      // Shot 03
  if (f < F_SHOT05_NOTICE) return 'florida_home';     // Shot 04
  if (f < F_SHOT06_LAUGH) return 'macro_notice';      // Shot 05
  if (f < F_SHOT07_COURT) return 'bank_interior';     // Shot 06
  if (f < F_SHOT08_CAL) return 'courtroom';           // Shot 07
  if (f < F_SHOT09_SEIZURE) return 'macro_calendar';  // Shot 08
  if (f < F_SHOT10_RAID) return 'courtroom_seizure';  // Shot 09
  if (f < F_SHOT11_LAWYER) return 'bank_street';      // Shot 10
  if (f < F_SHOT14B_COSTS) return 'bank_interior';    // Shots 11, 12, 13, 14a
  if (f < F_SHOT15_FINALE) return 'macro_costs';      // Shot 14b
  return 'florida_finale';                            // Shot 15
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

/** Crisp 3D Wooden Gavel mounted directly inside Judge's Right Hand Socket */
const JudgeGavelProp: React.FC = () => (
  <group rotation={[0.4, 0, 0.2]}>
    <mesh position={[0, -0.12, 0]} castShadow>
      <cylinderGeometry args={[0.025, 0.028, 0.34, 10]} />
      <meshStandardMaterial color="#78350f" roughness={0.65} />
    </mesh>
    <mesh position={[0, -0.28, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.068, 0.068, 0.22, 12]} />
      <meshStandardMaterial color="#92400e" roughness={0.55} />
    </mesh>
  </group>
);

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

export const SetBefore: React.FC<P> = ({ f }) => {
  const activeSet = activeSetAt(f);

  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      // SHOT 01: Bank Street — Angry Warren pointing + Police + Moving Truck + Mover carrying chair
      { frame: 0, pos: [0.0, 3.2, 12.6], lookAt: [0, 1.45, -1.0], fov: 52, pace: 'action', cut: true },
      { frame: F_SHOT02_MGR - 3, pos: [0.35, 2.75, 10.6], lookAt: [0, 1.38, -0.6], fov: 48, pace: 'action' },

      // SHOT 02: Shocked Manager hands-up behind counter + yellow sparks
      { frame: F_SHOT02_MGR, pos: [-0.15, 1.68, 2.1], lookAt: [0, 1.42, -1.28], fov: 40, pace: 'action', cut: true },
      { frame: F_SHOT03_FLORIDA - 3, pos: [0.15, 1.62, 1.65], lookAt: [0, 1.42, -1.28], fov: 38, pace: 'calm' },

      // SHOT 03: Sunny Florida 2011 Wooden Signpost + Swaying Palm Trees
      { frame: F_SHOT03_FLORIDA, pos: [0.0, 1.85, 5.2], lookAt: [0, 1.45, 0], fov: 46, pace: 'story', cut: true },
      { frame: F_SHOT04_HOUSE - 3, pos: [0.3, 1.75, 4.5], lookAt: [0, 1.45, 0], fov: 44, pace: 'story' },

      // SHOT 04: Sunny Florida House + Proud Arms-Crossed Warren + White/Red PAID IN CASH ✓ Stamp!
      { frame: F_SHOT04_HOUSE, pos: [-0.3, 2.0, 6.2], lookAt: [0, 1.35, 0.2], fov: 44, pace: 'story', cut: true },
      { frame: F_SHOT05_NOTICE - 3, pos: [0.2, 1.85, 5.4], lookAt: [0, 1.32, 0.2], fov: 42, pace: 'story' },

      // SHOT 05: Crisp Bank of America Foreclosure Notice + Smashing Red Stamp
      { frame: F_SHOT05_NOTICE, pos: [0.0, 1.22, 4.78], lookAt: [0, 1.15, -0.1], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT06_LAUGH - 3, pos: [0.12, 1.18, 4.38], lookAt: [0, 1.12, -0.1], fov: 42, pace: 'action' },

      // SHOT 06: Laughing Manager behind counter
      { frame: F_SHOT06_LAUGH, pos: [-0.18, 1.6, 1.45], lookAt: [0, 1.42, -1.28], fov: 40, pace: 'calm', cut: true },
      { frame: F_SHOT07_COURT - 3, pos: [-0.1, 1.56, 1.05], lookAt: [0, 1.45, -1.28], fov: 36, pace: 'calm' },

      // SHOT 07: Courtroom — Judge slamming gavel + Crisp White COURT ORDER $2,534 with Scales Icon!
      { frame: F_SHOT07_COURT, pos: [0.1, 1.95, 2.35], lookAt: [0.1, 1.62, -1.85], fov: 44, pace: 'story', cut: true },
      { frame: F_SHOT08_CAL - 3, pos: [-0.12, 1.88, 1.95], lookAt: [0.12, 1.62, -1.85], fov: 42, pace: 'story' },

      // SHOT 08: 3 Numbered Spiral Calendars (Month 1, Month 2, Month 5) + Red STILL NOT PAID! Stamp
      { frame: F_SHOT08_CAL, pos: [0.0, 1.25, 3.85], lookAt: [0, 1.15, -0.15], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT09_SEIZURE - 3, pos: [0.12, 1.2, 3.55], lookAt: [0, 1.12, -0.15], fov: 42, pace: 'action' },

      // SHOT 09: Smug Lawyer physically holding Crisp White SEIZURE ORDER + Yellow Sparks!
      { frame: F_SHOT09_SEIZURE, pos: [0.05, 1.58, 3.72], lookAt: [0.04, 1.38, 0.25], fov: 42, pace: 'action', cut: true },
      { frame: F_SHOT10_RAID - 3, pos: [-0.08, 1.52, 3.35], lookAt: [0.04, 1.38, 0.25], fov: 40, pace: 'action' },

      // SHOT 10: Bank Street Raid — Police + Lawyer + Mover marching into Bank with Truck & Police Cruiser
      { frame: F_SHOT10_RAID, pos: [0.0, 3.6, 13.8], lookAt: [0, 1.55, -1.2], fov: 54, pace: 'action', cut: true },
      { frame: F_SHOT11_LAWYER - 3, pos: [0.0, 3.0, 11.4], lookAt: [0, 1.45, -1.0], fov: 50, pace: 'action' },

      // SHOT 11: Counter Confrontation — Angry Lawyer slamming SEIZURE ORDER onto counter!
      { frame: F_SHOT11_LAWYER, pos: [1.15, 1.62, -1.55], lookAt: [0.12, 1.35, 0.32], fov: 42, pace: 'action', cut: true },
      { frame: F_SHOT12_MOVERS - 3, pos: [0.95, 1.58, -1.35], lookAt: [0.12, 1.35, 0.32], fov: 40, pace: 'action' },

      // SHOT 12: Blue Movers lifting Bank Computer & Office Chair (faces 100% clear!)
      { frame: F_SHOT12_MOVERS, pos: [-0.35, 1.7, 3.95], lookAt: [-1.35, 1.2, 1.35], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT13_PANIC - 3, pos: [-0.65, 1.62, 4.25], lookAt: [-1.2, 1.2, 1.85], fov: 42, pace: 'action' },

      // SHOT 13: Terrified Sweating Manager Hands-Up Panic CU!
      { frame: F_SHOT13_PANIC, pos: [-0.15, 1.62, 1.95], lookAt: [0, 1.4, -1.28], fov: 42, pace: 'action', cut: true },
      { frame: F_SHOT14_CHEQUE - 3, pos: [0.12, 1.58, 1.65], lookAt: [0, 1.4, -1.28], fov: 40, pace: 'calm' },

      // SHOT 14a: Happy Lawyer + Happy Warren holding Real Bank of America $5,772 Cheque!
      { frame: F_SHOT14_CHEQUE, pos: [0.0, 1.52, 3.35], lookAt: [0, 1.28, 0.55], fov: 42, pace: 'calm', cut: true },
      { frame: F_SHOT14B_COSTS - 3, pos: [0.0, 1.48, 3.05], lookAt: [0, 1.28, 0.55], fov: 40, pace: 'calm' },

      // SHOT 14b: 3D Rising Cost Tower (Fees + Truck + Police = $5,772)
      { frame: F_SHOT14B_COSTS, pos: [0.0, 2.05, 4.95], lookAt: [0, 0.98, -0.25], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT15_FINALE - 3, pos: [0.18, 1.9, 4.55], lookAt: [0, 0.98, -0.25], fov: 42, pace: 'action' },

      // SHOT 15: Sunny Florida Lawn Finale — Reclining Sunglasses Warren + Loaded Moving Truck + Punchline Stamp!
      { frame: F_SHOT15_FINALE, pos: [-0.15, 1.95, 6.2], lookAt: [0.15, 1.15, 0.2], fov: 46, pace: 'calm', cut: true },
      { frame: 2708, pos: [0.25, 2.2, 7.2], lookAt: [0.15, 1.2, 0.0], fov: 46, pace: 'calm' },
    ],
    []
  );

  const isMacroOnly =
    activeSet === 'florida_2011' ||
    activeSet === 'macro_notice' ||
    activeSet === 'macro_calendar' ||
    activeSet === 'macro_costs';
  const isOutdoor =
    activeSet === 'bank_street' ||
    activeSet === 'florida_2011' ||
    activeSet === 'florida_home' ||
    activeSet === 'florida_finale';

  const bankSign =
    f >= F_SHOT14_CHEQUE
      ? { title: 'SETTLED IN 1 HOUR', subtitle: '$5,772 PAID', bg: '#064e3b', accent: '#34d399' }
      : f >= F_SHOT11_LAWYER
      ? { title: 'COURT SEIZURE ORDER', subtitle: 'SEIZE ASSETS', bg: '#450a0a', accent: '#fbbf24' }
      : { title: 'BANK OF AMERICA', subtitle: 'NAPLES BRANCH', bg: '#172554', accent: '#c99b44' };

  const paidPop = clamp01((f - (F_SHOT04_HOUSE + 18)) / 10);
  const courtOrderSlide = clamp01((f - (F_SHOT07_COURT + 25)) / 12);
  const chequeRise = clamp01((f - (F_SHOT14_CHEQUE + 10)) / 12);
  const finaleBadgePop = clamp01((f - (F_SHOT15_FINALE + 40)) / 12);

  // Smooth procedural walk positions
  const raidT = clamp01((f - F_SHOT10_RAID) / (F_SHOT11_LAWYER - F_SHOT10_RAID));
  const moverHookZ = lerp(1.0, 2.5, f / F_SHOT02_MGR);
  const moverSeizeZ = lerp(0.95, 2.05, (f - F_SHOT12_MOVERS) / (F_SHOT13_PANIC - F_SHOT12_MOVERS));

  return (
    <>
      <SplineCamera keyframes={camKeys} roomBounds={isOutdoor ? OUTDOOR_BOUNDS : INDOOR_BOUNDS} />

      {/* 1. Active 3D World Set or Storyboard Macro Cutaway */}
      {activeSet === 'florida_2011' ? <Florida2011SignSet localFrame={f - F_SHOT03_FLORIDA} /> : null}
      {activeSet === 'macro_notice' ? <ForeclosureStampMacro localFrame={f - F_SHOT05_NOTICE} /> : null}
      {activeSet === 'macro_calendar' ? <ThreeCalendarMacro localFrame={f - F_SHOT08_CAL} /> : null}
      {activeSet === 'macro_costs' ? <CostTowerMacro localFrame={f - F_SHOT14B_COSTS} /> : null}

      {activeSet === 'florida_home' || activeSet === 'florida_finale' ? (
        <group>
          <FloridaHomeSet showForeclosure={false} hideTopSign />
          {/* Shot 04: Crisp White/Red Tilted "PAID IN CASH ✓" Stamp Badge! */}
          {activeSet === 'florida_home' && f >= F_SHOT04_HOUSE + 16 ? (
            <StampBadge3D
              position={[0.52, 1.05 + (1 - paidPop) * 0.5, 1.25]}
              rotation={[0, -0.08, -0.09]}
              width={1.26}
              height={0.64}
              line1="PAID"
              line2="IN CASH"
              borderColor="#dc2626"
              textColor="#b91c1c"
              showCheck
              scale={Math.max(0.01, paidPop)}
            />
          ) : null}
          {/* Shot 15: Recliner Chair + Loaded Moving Truck in Background + Crisp White/Red Punchline Stamp! */}
          {activeSet === 'florida_finale' ? (
            <group>
              {/* Warm wooden lawn lounger under reclining Warren */}
              <group position={[-0.55, 0, 1.35]} rotation={[0, 0.25, 0]}>
                <mesh position={[0, 0.28, 0]} castShadow>
                  <boxGeometry args={[0.72, 0.1, 1.15]} />
                  <meshStandardMaterial color="#b45309" roughness={0.7} />
                </mesh>
                <mesh position={[0, 0.62, -0.45]} rotation={[-0.55, 0, 0]} castShadow>
                  <boxGeometry args={[0.72, 0.72, 0.1]} />
                  <meshStandardMaterial color="#d97706" roughness={0.7} />
                </mesh>
              </group>
              {/* Loaded Moving Truck with Red Bank Chair & Monitor */}
              <group position={[1.85, 0, -1.65]} rotation={[0, -0.52, 0]} scale={0.78}>
                <MovingTruck3D position={[0, 0, 0]} />
                <OfficeChair3D position={[0.3, 0.95, 0.2]} scale={0.85} />
                <ComputerMonitor3D position={[-0.35, 0.95, 0.25]} />
              </group>
              {f >= F_SHOT15_FINALE + 35 ? (
                <StampBadge3D
                  position={[0.62, 1.05, 1.65]}
                  rotation={[0, -0.06, -0.06]}
                  width={1.38}
                  height={0.72}
                  line1="DOUBLE BHAR"
                  line2="BAITHA!"
                  borderColor="#dc2626"
                  textColor="#b91c1c"
                  scale={Math.max(0.01, finaleBadgePop)}
                />
              ) : null}
            </group>
          ) : null}
        </group>
      ) : null}

      {activeSet === 'bank_street' ? (
        <BankStreetSet frame={f} bannerTitle="BANK OF AMERICA" bannerSub="NAPLES, FLORIDA" />
      ) : null}

      {activeSet === 'courtroom' || activeSet === 'courtroom_seizure' ? (
        <group>
          <CourtroomSet
            gavelSlamAngle={0.35}
            title={activeSet === 'courtroom_seizure' ? 'SPECIAL SEIZURE ORDER' : 'CASE DISMISSED'}
            subtitle={activeSet === 'courtroom_seizure' ? 'WRIT OF EXECUTION' : 'PAY WARREN $2,534'}
            bgColor={activeSet === 'courtroom_seizure' ? '#450a0a' : '#0f291e'}
            accentColor={activeSet === 'courtroom_seizure' ? '#fbbf24' : '#34d399'}
            hideWallSign
          />
          {/* Shot 07: Crisp Cream LegalPaper3D "COURT ORDER / Pay Legal Fees / $2,534" with Scales Icon! */}
          {activeSet === 'courtroom' && f >= F_SHOT07_COURT + 22 ? (
            <LegalPaper3D
              position={[0.52, 1.65 + (1 - courtOrderSlide) * 0.55, -1.65]}
              rotation={[0, -0.14, -0.03]}
              width={0.92}
              height={1.18}
              title1="COURT ORDER"
              title2="Pay Legal Fees"
              highlight="$2,534"
              variant="court"
            />
          ) : null}
          {/* Shot 09: Crisp White SEIZURE ORDER held right beside Lawyer + Yellow Sparks! */}
          {activeSet === 'courtroom_seizure' ? (
            <group>
              <LegalPaper3D
                position={[0.31, 1.32, 0.40]}
                rotation={[0, -0.14, -0.03]}
                width={0.72}
                height={0.94}
                title1="SEIZURE"
                title2="ORDER"
                variant="seizure"
              />
              <ExclamationSparks3D position={[0.45, 1.98, 0.44]} frame={f} scale={0.56} />
            </group>
          ) : null}
        </group>
      ) : null}

      {activeSet === 'bank_interior' ? (
        <group>
          <BankInteriorSet
            signTitle={bankSign.title}
            signSubtitle={bankSign.subtitle}
            signBg={bankSign.bg}
            signAccent={bankSign.accent}
            deskEquipmentTaken={f >= F_SHOT12_MOVERS}
            showCounterOrder={f >= 1872 && f < F_SHOT14_CHEQUE}
            showCounterCheque={f >= F_SHOT13_PANIC && f < F_SHOT14_CHEQUE}
          />
          {/* Shot 02 & Shot 13: Animated 3D Exclamation Sparks & Sweat Drops on Manager */}
          {f >= F_SHOT02_MGR && f < F_SHOT03_FLORIDA ? (
            <ExclamationSparks3D position={[0.55, 1.72, -1.12]} frame={f} scale={0.62} />
          ) : null}
          {f >= F_SHOT13_PANIC && f < F_SHOT14_CHEQUE ? (
            <>
              <ExclamationSparks3D position={[-0.52, 1.82, -1.12]} frame={f} scale={0.62} />
              <SweatDrops3D position={[0, 1.62, -1.12]} frame={f} />
            </>
          ) : null}
          {/* Shot 14a: Real Crisp Bank of America $5,772 Cheque with Yellow Highlight! */}
          {f >= F_SHOT14_CHEQUE && f < F_SHOT14B_COSTS ? (
            <BankCheque3D
              position={[0, 1.02 + (1 - chequeRise) * -0.45, 1.12]}
              width={1.68}
              height={0.76}
              scale={Math.max(0.01, chequeRise)}
            />
          ) : null}
        </group>
      ) : null}

      {/* 2. Mount 100% Procedural Articulated DynamicActors (ZERO Mixamo FBX locks!) */}
      {!isMacroOnly ? (
        <>
          {/* WARREN NYERGES (Yellow Shirt + Spiky Hair + Sunglasses in Shot 15!) */}
          {activeSet === 'bank_street' && f < F_SHOT02_MGR ? (
            <group>
              <DynamicActor
                position={[0.85, 0, 2.25]}
                rotationY={-0.38}
                pose="point_accuse"
                emotion="angry"
                frame={f}
                palette={PAL.warren}
                headGear="spiky_hair"
              />
              <ExclamationSparks3D position={[1.18, 1.98, 2.2]} frame={f} scale={0.68} />
            </group>
          ) : null}

          {activeSet === 'florida_home' ? (
            <DynamicActor
              position={[-0.45, 0, 0.95]}
              rotationY={0.22}
              pose="arms_crossed_proud"
              emotion="happy"
              frame={f}
              palette={PAL.warren}
              headGear="spiky_hair"
            />
          ) : null}

          {activeSet === 'bank_interior' && f >= F_SHOT14_CHEQUE && f < F_SHOT14B_COSTS ? (
            <DynamicActor
              position={[0.42, 0, 0.52]}
              rotationY={-0.14}
              pose="hold_cheque"
              emotion="happy"
              frame={f}
              palette={PAL.warren}
              headGear="spiky_hair"
            />
          ) : null}

          {activeSet === 'florida_finale' ? (
            <DynamicActor
              position={[-0.55, 0.12, 1.35]}
              rotationY={0.25}
              pose="recline_chill"
              emotion="smug"
              frame={f}
              palette={PAL.warren}
              headGear="spiky_hair"
              glasses="sunglasses"
            />
          ) : null}

          {/* JUDGE (Shot 07 Courtroom — White Curly Wig + Wooden Gavel IN RIGHT HAND!) */}
          {activeSet === 'courtroom' ? (
            <DynamicActor
              position={[-0.38, 0.42, -2.35]}
              rotationY={0.14}
              pose="gavel_slam"
              emotion="angry"
              frame={f}
              palette={PAL.judge}
              headGear="judge_wig"
              rightHandProp={<JudgeGavelProp />}
            />
          ) : null}

          {/* BANK MANAGER (Bank Interior — Grey Curly Hair, Mustache, Red Tie, Hands-Up Panic / Laughing!) */}
          {activeSet === 'bank_interior' ? (
            <DynamicActor
              position={[0, 0, f >= F_SHOT14_CHEQUE ? -1.65 : -1.28]}
              rotationY={0}
              pose={
                f < F_SHOT03_FLORIDA
                  ? 'hands_up_panic'
                  : f < F_SHOT07_COURT
                  ? 'laugh_open'
                  : f >= F_SHOT13_PANIC && f < F_SHOT14_CHEQUE
                  ? 'hands_up_panic'
                  : 'idle'
              }
              emotion={
                f < F_SHOT03_FLORIDA
                  ? 'shocked'
                  : f < F_SHOT07_COURT
                  ? 'laughing'
                  : f >= F_SHOT14_CHEQUE
                  ? 'sad'
                  : 'scared'
              }
              frame={f}
              palette={PAL.manager}
              headGear="grey_curly"
              mustache
            />
          ) : null}

          {/* LAWYER (Shot 09 Holding Seizure Order, Shot 10 Raid, Shot 11 Slamming Counter, Shot 14a Cheque!) */}
          {activeSet === 'courtroom_seizure' ? (
            <DynamicActor
              position={[-0.35, 0, 0.35]}
              rotationY={0.18}
              pose="hold_paper_up"
              emotion="smug"
              frame={f}
              palette={PAL.lawyer}
              headGear="parted_hair"
              glasses="black_frames"
            />
          ) : null}

          {activeSet === 'bank_street' && f >= F_SHOT10_RAID ? (
            <DynamicActor
              position={[0.85, 0, lerp(3.2, -1.4, raidT)]}
              rotationY={Math.PI}
              pose="walk"
              emotion="smug"
              frame={f}
              palette={PAL.lawyer}
              headGear="parted_hair"
              glasses="black_frames"
            />
          ) : null}

          {activeSet === 'bank_interior' && ((f >= F_SHOT11_LAWYER && f < F_SHOT12_MOVERS) || (f >= F_SHOT14_CHEQUE && f < F_SHOT14B_COSTS)) ? (
            <DynamicActor
              position={f >= F_SHOT14_CHEQUE ? [-0.42, 0, 0.52] : [0.15, 0, 0.32]}
              rotationY={f >= F_SHOT14_CHEQUE ? 0.14 : Math.PI}
              pose={
                f >= F_SHOT14_CHEQUE
                  ? 'hold_cheque'
                  : f >= 1909 && f < F_SHOT12_MOVERS
                  ? 'point_accuse'
                  : 'slam_desk'
              }
              emotion={f >= F_SHOT14_CHEQUE ? 'happy' : 'angry'}
              frame={f}
              palette={PAL.lawyer}
              headGear="parted_hair"
              glasses="black_frames"
            />
          ) : null}

          {/* POLICE OFFICER (Shot 01 Street, Shot 10 Raid, Shot 11 Bank Interior) */}
          {activeSet === 'bank_street' ? (
            <DynamicActor
              position={[0.0, 0, f < F_SHOT02_MGR ? 2.1 : lerp(3.2, -1.4, raidT)]}
              rotationY={f < F_SHOT02_MGR ? -0.1 : Math.PI}
              pose={f < F_SHOT02_MGR ? 'idle' : 'walk'}
              emotion="neutral"
              frame={f}
              palette={PAL.police}
              headGear="police_cap"
            />
          ) : null}

          {activeSet === 'bank_interior' && f >= F_SHOT11_LAWYER && f < F_SHOT13_PANIC ? (
            <DynamicActor
              position={[1.45, 0, 0.45]}
              rotationY={Math.PI - 0.2}
              pose="idle"
              emotion="neutral"
              frame={f}
              palette={PAL.police}
              headGear="police_cap"
            />
          ) : null}

          {/* BLUE-UNIFORM MOVER (Shot 01 Carrying Chair, Shot 10 Raid, Shot 12 Lifting Bank Chair!) */}
          {activeSet === 'bank_street' ? (
            <DynamicActor
              position={[-0.85, 0, f < F_SHOT02_MGR ? moverHookZ : lerp(3.2, -1.4, raidT)]}
              rotationY={f < F_SHOT02_MGR ? 0.25 : Math.PI}
              pose={f < F_SHOT02_MGR ? 'carry_lift' : 'walk'}
              emotion="happy"
              frame={f}
              palette={PAL.mover}
              headGear="mover_cap"
              rightHandProp={
                f < F_SHOT02_MGR ? (
                  <group position={[-0.18, -0.05, 0.18]} rotation={[0.15, 0, Math.PI / 2]} scale={0.48}>
                    <OfficeChair3D position={[0, 0, 0]} />
                  </group>
                ) : undefined
              }
            />
          ) : null}

          {activeSet === 'bank_interior' && f >= F_SHOT12_MOVERS && f < F_SHOT14_CHEQUE ? (
            <DynamicActor
              position={[-1.35, 0, moverSeizeZ]}
              rotationY={0.25}
              pose="carry_lift"
              emotion="happy"
              frame={f}
              palette={PAL.mover}
              headGear="mover_cap"
              rightHandProp={
                <group position={[-0.18, -0.05, 0.22]} rotation={[0.15, 0, Math.PI / 2]} scale={0.5}>
                  <OfficeChair3D position={[0, 0, 0]} />
                </group>
              }
            />
          ) : null}
        </>
      ) : null}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
