// v3.3 15-Shot Storyboard-Faithful Animated 3D Scene for 08_bank_foreclosure.
// 100% Real Three.js 3D Worlds, Animated RiggedActors, Bone-Socketed Props & 3D Macro Cutaways (ZERO static PNGs!).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import {
  RiggedActor,
  seqRigged,
  HeadAddon,
  ChestAddon,
  HandProp,
} from '../../engine/chars_rigged';
import {
  SplineCamera,
  SignBoard,
  type CameraKeyframe,
  type RoomBounds,
} from '../../engine/world360';
import { PALETTES } from './cast';
import {
  LAWYER_BEATS,
  MANAGER_BEATS,
  MOVER_BEATS,
  POLICE_BEATS,
  WARREN_BEATS,
  JUDGE_BEATS,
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
  Sunglasses3D,
} from './MacroInserts_08';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '08_bank_foreclosure/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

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

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

export const SetBefore: React.FC<P> = ({ f }) => {
  const activeSet = activeSetAt(f);
  const lawyer = seqRigged(f, LAWYER_BEATS);
  const manager = seqRigged(f, MANAGER_BEATS);
  const mover = seqRigged(f, MOVER_BEATS);
  const police = seqRigged(f, POLICE_BEATS);
  const warren = seqRigged(f, WARREN_BEATS);
  const judge = seqRigged(f, JUDGE_BEATS);

  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      // SHOT 01 (0..277): Bank Street — Angry Warren + Police + Moving Truck + Mover carrying chair!
      { frame: 0, pos: [0.0, 3.6, 13.8], lookAt: [0, 1.55, -1.2], fov: 54, pace: 'action', cut: true },
      { frame: F_SHOT02_MGR - 3, pos: [0.35, 3.0, 11.6], lookAt: [0, 1.45, -0.8], fov: 50, pace: 'action' },

      // SHOT 02 (277..437): Bank Interior — Shocked Manager hands up + yellow exclamation sparks!
      { frame: F_SHOT02_MGR, pos: [-0.2, 1.72, 2.35], lookAt: [0, 1.48, -1.28], fov: 40, pace: 'action', cut: true },
      { frame: F_SHOT03_FLORIDA - 3, pos: [0.15, 1.65, 1.85], lookAt: [0, 1.5, -1.28], fov: 38, pace: 'calm' },

      // SHOT 03 (437..540): Sunny Florida 2011 Wooden Signpost + Swaying Palm Trees!
      { frame: F_SHOT03_FLORIDA, pos: [0.0, 1.85, 5.4], lookAt: [0, 1.45, 0], fov: 46, pace: 'story', cut: true },
      { frame: F_SHOT04_HOUSE - 3, pos: [0.35, 1.75, 4.7], lookAt: [0, 1.45, 0], fov: 44, pace: 'story' },

      // SHOT 04 (540..705): Sunny Florida House + Happy Warren + PAID IN CASH 3D badge!
      { frame: F_SHOT04_HOUSE, pos: [-0.45, 2.25, 7.6], lookAt: [0, 1.45, -0.8], fov: 46, pace: 'story', cut: true },
      { frame: F_SHOT05_NOTICE - 3, pos: [0.25, 1.95, 6.4], lookAt: [0, 1.4, -0.5], fov: 44, pace: 'story' },

      // SHOT 05 (705..876): Macro Bank of America Foreclosure Notice + Smashing Red Stamp!
      { frame: F_SHOT05_NOTICE, pos: [-0.2, 2.35, 3.25], lookAt: [0, 0.58, -0.25], fov: 42, pace: 'action', cut: true },
      { frame: F_SHOT06_LAUGH - 3, pos: [0.2, 2.0, 2.75], lookAt: [0, 0.55, -0.2], fov: 40, pace: 'action' },

      // SHOT 06 (876..1074): Bank Interior CU — Laughing Manager ("Sir, system mein galti ho gayi.")
      { frame: F_SHOT06_LAUGH, pos: [-0.22, 1.62, 1.45], lookAt: [0, 1.48, -1.28], fov: 40, pace: 'calm', cut: true },
      { frame: F_SHOT07_COURT - 3, pos: [-0.12, 1.58, 0.95], lookAt: [0, 1.52, -1.28], fov: 36, pace: 'calm' },

      // SHOT 07 (1074..1296): Courtroom — Judge slamming gavel + Giant $2,534 Court Order Card!
      { frame: F_SHOT07_COURT, pos: [0.15, 2.0, 2.75], lookAt: [0.1, 1.75, -2.0], fov: 44, pace: 'story', cut: true },
      { frame: F_SHOT08_CAL - 3, pos: [-0.15, 1.92, 2.25], lookAt: [0.15, 1.75, -2.0], fov: 42, pace: 'story' },

      // SHOT 08 (1296..1513): 3-Calendar Macro (Month 1 -> Month 2 -> Month 5) + Red STILL NOT PAID!
      { frame: F_SHOT08_CAL, pos: [0.0, 1.85, 4.15], lookAt: [0, 1.12, -0.3], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT09_SEIZURE - 3, pos: [0.15, 1.72, 3.75], lookAt: [0, 1.08, -0.2], fov: 42, pace: 'action' },

      // SHOT 09 (1513..1715): Smug Lawyer holding up Giant Readable SEIZURE ORDER!
      { frame: F_SHOT09_SEIZURE, pos: [0.05, 1.68, 3.85], lookAt: [0.05, 1.42, 0.25], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT10_RAID - 3, pos: [-0.05, 1.62, 3.45], lookAt: [0.05, 1.42, 0.25], fov: 42, pace: 'action' },

      // SHOT 10 (1715..1842): Bank Street Raid — Moving Truck + Flashing Police Cruiser + 3-Lane March!
      { frame: F_SHOT10_RAID, pos: [0.0, 3.8, 14.4], lookAt: [0, 1.65, -1.5], fov: 54, pace: 'action', cut: true },
      { frame: F_SHOT11_LAWYER - 3, pos: [0.0, 3.2, 12.0], lookAt: [0, 1.5, -1.3], fov: 52, pace: 'action' },

      // SHOT 11 (1842..1991): Counter Confrontation — Angry Lawyer slams Seizure Order!
      { frame: F_SHOT11_LAWYER, pos: [0.95, 1.62, -1.05], lookAt: [0.15, 1.38, 0.32], fov: 38, pace: 'action', cut: true },
      { frame: F_SHOT12_MOVERS - 3, pos: [0.75, 1.56, -0.88], lookAt: [0.15, 1.36, 0.32], fov: 35, pace: 'action' },

      // SHOT 12 (1991..2115): Movers seizing Bank Computer & Office Chair (face 100% clear!)
      { frame: F_SHOT12_MOVERS, pos: [-0.35, 1.75, 4.15], lookAt: [-1.45, 1.25, 1.25], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT13_PANIC - 3, pos: [-0.75, 1.65, 4.45], lookAt: [-1.3, 1.25, 1.85], fov: 42, pace: 'action' },

      // SHOT 13 (2115..2238): Manager Panic CU + Sweat Drops + Exclamation Sparks + Cheque!
      { frame: F_SHOT13_PANIC, pos: [-0.2, 1.62, 0.95], lookAt: [0, 1.42, -1.28], fov: 40, pace: 'action', cut: true },
      { frame: F_SHOT14_CHEQUE - 3, pos: [0.15, 1.56, 0.65], lookAt: [0, 1.44, -1.28], fov: 36, pace: 'calm' },

      // SHOT 14a (2238..2395): Happy Lawyer + Warren behind Giant $5,772 Bank of America Cheque!
      { frame: F_SHOT14_CHEQUE, pos: [0.0, 1.68, 3.55], lookAt: [0, 1.32, 0.45], fov: 44, pace: 'calm', cut: true },
      { frame: F_SHOT14B_COSTS - 3, pos: [0.0, 1.65, 3.25], lookAt: [0, 1.32, 0.45], fov: 42, pace: 'calm' },

      // SHOT 14b (2395..2516): 3D Rising Cost Tower (Fees + Truck + Police = $5,772!)
      { frame: F_SHOT14B_COSTS, pos: [0.0, 2.15, 4.35], lookAt: [0, 0.95, -0.35], fov: 44, pace: 'action', cut: true },
      { frame: F_SHOT15_FINALE - 3, pos: [0.25, 1.95, 3.95], lookAt: [0, 0.95, -0.35], fov: 42, pace: 'action' },

      // SHOT 15 (2516..2708): Sunny Florida Lawn Finale — Sunglasses Warren + Loaded Moving Truck!
      { frame: F_SHOT15_FINALE, pos: [-0.2, 2.15, 7.2], lookAt: [0.2, 1.35, -0.5], fov: 48, pace: 'calm', cut: true },
      { frame: 2708, pos: [0.3, 2.45, 8.4], lookAt: [0.2, 1.4, -0.8], fov: 48, pace: 'calm' },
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

  const gavelHit =
    f >= 1135 && f <= 1175 ? Math.sin(((f % 20) / 20) * Math.PI) * -0.58 : 0.35;

  const moverCarryingChair = f < F_SHOT02_MGR || (f >= F_SHOT12_MOVERS && f < F_SHOT14_CHEQUE);

  const bankSign =
    f >= F_SHOT14_CHEQUE
      ? { title: 'SETTLED IN 1 HOUR', subtitle: '$5,772 PAID', bg: '#064e3b', accent: '#34d399' }
      : f >= F_SHOT11_LAWYER
      ? { title: 'COURT SEIZURE ORDER', subtitle: 'SEIZE ASSETS', bg: '#450a0a', accent: '#fbbf24' }
      : { title: 'BANK OF AMERICA', subtitle: 'NAPLES BRANCH', bg: '#172554', accent: '#c99b44' };

  const paidPop = clamp01((f - (F_SHOT04_HOUSE + 25)) / 12);
  const courtOrderSlide = clamp01((f - (F_SHOT07_COURT + 35)) / 14);
  const chequeRise = clamp01((f - (F_SHOT14_CHEQUE + 12)) / 16);
  const finaleBadgePop = clamp01((f - (F_SHOT15_FINALE + 55)) / 14);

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
          <FloridaHomeSet showForeclosure={false} />
          {/* Shot 04: Animated 3D PAID IN CASH badge + 3D cash stack beside Warren */}
          {activeSet === 'florida_home' && f >= F_SHOT04_HOUSE + 22 ? (
            <group position={[0.48, 1.32 + (1 - paidPop) * 0.6, 1.05]} scale={Math.max(0.01, paidPop)}>
              <SignBoard
                position={[0, 0, 0]}
                width={1.16}
                height={0.56}
                title="PAID IN CASH"
                subtitle="100% • $0 LOAN"
                bgColor="#065f46"
                accentColor="#34d399"
              />
            </group>
          ) : null}
          {/* Shot 15: Loaded Moving Truck in background + Karmic Double Paid 3D Badge! */}
          {activeSet === 'florida_finale' ? (
            <group>
              <group position={[2.25, 0, -1.6]} rotation={[0, -0.55, 0]} scale={0.78}>
                <MovingTruck3D position={[0, 0, 0]} />
                <OfficeChair3D position={[0.3, 0.95, 0.2]} scale={0.85} />
                <ComputerMonitor3D position={[-0.35, 0.95, 0.25]} />
              </group>
              {f >= F_SHOT15_FINALE + 50 ? (
                <group position={[0.78, 1.32, 1.65]} scale={Math.max(0.01, finaleBadgePop)}>
                  <SignBoard
                    position={[0, 0, 0]}
                    width={1.48}
                    height={0.72}
                    title="DOUBLE BHAR BAITHA!"
                    subtitle="$5,772 PAID TO WARREN"
                    bgColor="#991b1b"
                    accentColor="#fef08a"
                  />
                </group>
              ) : null}
            </group>
          ) : null}
        </group>
      ) : null}

      {activeSet === 'bank_street' ? (
        <BankStreetSet
          frame={f}
          bannerTitle="BANK OF AMERICA"
          bannerSub="NAPLES, FLORIDA"
        />
      ) : null}

      {activeSet === 'courtroom' || activeSet === 'courtroom_seizure' ? (
        <group>
          <CourtroomSet
            gavelSlamAngle={gavelHit}
            title={activeSet === 'courtroom_seizure' ? 'SPECIAL SEIZURE ORDER' : 'CASE DISMISSED'}
            subtitle={activeSet === 'courtroom_seizure' ? 'WRIT OF EXECUTION' : 'PAY WARREN $2,534'}
            bgColor={activeSet === 'courtroom_seizure' ? '#450a0a' : '#0f291e'}
            accentColor={activeSet === 'courtroom_seizure' ? '#fbbf24' : '#34d399'}
          />
          {/* Shot 07: Giant Upright 3D COURT ORDER $2,534 card sliding beside Judge */}
          {activeSet === 'courtroom' && f >= F_SHOT07_COURT + 32 ? (
            <group position={[0.52, 1.56 + (1 - courtOrderSlide) * 0.6, -1.55]} rotation={[0, -0.14, 0]}>
              <SignBoard
                position={[0, 0, 0]}
                width={0.96}
                height={0.72}
                title="COURT ORDER"
                subtitle="PAY FEES: $2,534"
                bgColor="#1e293b"
                accentColor="#facc15"
              />
            </group>
          ) : null}
          {/* Shot 09: Giant Upright 3D SEIZURE ORDER beside Smug Lawyer + Sparks! */}
          {activeSet === 'courtroom_seizure' ? (
            <group>
              <group position={[0.42, 1.32, 0.35]} rotation={[0, -0.14, -0.03]}>
                <SignBoard
                  position={[0, 0, 0]}
                  width={0.86}
                  height={0.68}
                  title="SEIZURE ORDER"
                  subtitle="SEIZE BANK ASSETS"
                  bgColor="#7f1d1d"
                  accentColor="#fbbf24"
                />
              </group>
              <ExclamationSparks3D position={[0.42, 1.84, 0.38]} frame={f} scale={0.58} />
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
            <ExclamationSparks3D position={[0.52, 1.66, -1.08]} frame={f} scale={0.62} />
          ) : null}
          {f >= F_SHOT13_PANIC && f < F_SHOT14_CHEQUE ? (
            <>
              <ExclamationSparks3D position={[-0.48, 1.95, -1.12]} frame={f} scale={0.72} />
              <SweatDrops3D position={[0, 1.72, -1.12]} frame={f} />
            </>
          ) : null}
          {/* Shot 14a: Giant Readable 3D $5,772 Bank of America Cheque in front of Lawyer & Warren */}
          {f >= F_SHOT14_CHEQUE && f < F_SHOT14B_COSTS ? (
            <group position={[0, 0.92 + (1 - chequeRise) * -0.5, 1.15]} scale={Math.max(0.01, chequeRise)}>
              <SignBoard
                position={[0, 0, 0]}
                width={1.72}
                height={0.72}
                title="BANK OF AMERICA • PAY: WARREN"
                subtitle="$5,772.00 PAID!"
                bgColor="#065f46"
                accentColor="#fde047"
              />
            </group>
          ) : null}
        </group>
      ) : null}

      {/* 2. Mount Animated 3D Cast ONLY on Non-Macro Sets */}
      {!isMacroOnly ? (
        <>
          {/* Warren Nyerges (Bright Yellow Shirt + Cool Sunglasses in Shot 15!) */}
          {activeSet === 'bank_street' && f < F_SHOT02_MGR ||
          activeSet === 'florida_home' ||
          (activeSet === 'bank_interior' && f >= F_SHOT14_CHEQUE && f < F_SHOT14B_COSTS) ||
          activeSet === 'florida_finale' ? (
            <group>
              <RiggedActor
                position={warren.position ?? [-0.55, 0, 0.85]}
                rotationY={warren.rotationY ?? 0.2}
                action={warren.action}
                fromAction={warren.fromAction}
                blend={warren.blend}
                localFrame={warren.localFrame}
                emotion={warren.emotion}
                palette={PALETTES.warren}
                headSlot={
                  <>
                    <HeadAddon kind="hair_spiky" color="#4a3728" />
                    {activeSet === 'florida_finale' ? <Sunglasses3D /> : null}
                  </>
                }
                rightHandSlot={activeSet === 'florida_home' ? <HandProp kind="money_stack" /> : undefined}
              />
              {activeSet === 'bank_street' && f < F_SHOT02_MGR ? (
                <ExclamationSparks3D position={[1.15, 2.05, 2.15]} frame={f} scale={0.75} />
              ) : null}
            </group>
          ) : null}

          {/* Judge (Shot 07 Courtroom ONLY) */}
          {activeSet === 'courtroom' ? (
            <RiggedActor
              position={judge.position ?? [-0.35, 0.42, -2.55]}
              rotationY={judge.rotationY ?? 0.12}
              action={judge.action}
              fromAction={judge.fromAction}
              blend={judge.blend}
              localFrame={judge.localFrame}
              emotion={judge.emotion}
              palette={PALETTES.judge}
              headSlot={
                <>
                  <HeadAddon kind="hair_curly" color="#e5e7eb" />
                  <HeadAddon kind="glasses_square" color="#1f2937" />
                </>
              }
            />
          ) : null}

          {/* Bank Manager (Bank Interior Shots 02, 06, 11, 12, 13, 14a) */}
          {activeSet === 'bank_interior' ? (
            <RiggedActor
              position={manager.position ?? [0, 0, -1.28]}
              rotationY={manager.rotationY ?? 0}
              action={manager.action}
              fromAction={manager.fromAction}
              blend={manager.blend}
              localFrame={manager.localFrame}
              emotion={manager.emotion}
              palette={PALETTES.manager}
              headSlot={
                <>
                  <HeadAddon kind="hair_curly" color="#9ca3af" />
                  <HeadAddon kind="glasses_square" color="#1f2937" />
                  <HeadAddon kind="mustache" color="#9ca3af" />
                </>
              }
              chestSlot={<ChestAddon kind="suit_tie" color="#dc2626" />}
            />
          ) : null}

          {/* Lawyer (Shot 09 Seizure Order, Shot 10 Raid, Shot 11 Confrontation, Shot 12, Shot 14a Cheque) */}
          {activeSet === 'courtroom_seizure' ||
          (activeSet === 'bank_street' && f >= F_SHOT10_RAID) ||
          (activeSet === 'bank_interior' && f >= F_SHOT11_LAWYER && f < F_SHOT14B_COSTS) ? (
            <RiggedActor
              position={lawyer.position ?? [0.15, 0, 0.32]}
              rotationY={lawyer.rotationY ?? Math.PI}
              action={lawyer.action}
              fromAction={lawyer.fromAction}
              blend={lawyer.blend}
              localFrame={lawyer.localFrame}
              emotion={lawyer.emotion}
              palette={PALETTES.lawyer}
              headSlot={
                <>
                  <HeadAddon kind="hair_parted" color="#1e1b18" />
                  <HeadAddon kind="glasses_square" color="#111827" />
                </>
              }
              chestSlot={<ChestAddon kind="suit_tie" color="#dc2626" />}
              rightHandSlot={f >= F_SHOT11_LAWYER && f < F_SHOT12_MOVERS ? <HandProp kind="notepad" /> : undefined}
            />
          ) : null}

          {/* Police Officer (Shot 01 Street, Shot 10 Raid, Shot 11 Bank Interior) */}
          {activeSet === 'bank_street' ||
          (activeSet === 'bank_interior' && f >= F_SHOT11_LAWYER && f < F_SHOT13_PANIC) ? (
            <RiggedActor
              position={police.position ?? [0.05, 0, 2.1]}
              rotationY={police.rotationY ?? 0}
              action={police.action}
              fromAction={police.fromAction}
              blend={police.blend}
              localFrame={police.localFrame}
              emotion={police.emotion}
              palette={PALETTES.police}
              headSlot={<HeadAddon kind="hat_cap" color="#172a4a" accent="#facc15" />}
            />
          ) : null}

          {/* Blue-Uniform Repo Mover carrying Office Chair horizontally at waist level (face 100% clear!) */}
          {activeSet === 'bank_street' ||
          (activeSet === 'bank_interior' && f >= F_SHOT12_MOVERS && f < F_SHOT14_CHEQUE) ? (
            <RiggedActor
              position={mover.position ?? [-0.85, 0, 1.2]}
              rotationY={mover.rotationY ?? 0.3}
              action={mover.action}
              fromAction={mover.fromAction}
              blend={mover.blend}
              localFrame={mover.localFrame}
              emotion={mover.emotion}
              palette={PALETTES.mover}
              headSlot={<HeadAddon kind="hat_cap" color="#1d4ed8" />}
              carriedPropSlot={
                moverCarryingChair ? (
                  <group position={[0.28, -0.38, 0.08]} rotation={[0.15, 0, Math.PI / 2]} scale={0.55}>
                    <OfficeChair3D position={[0, 0, 0]} />
                  </group>
                ) : undefined
              }
            />
          ) : null}
        </>
      ) : null}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
