// v3.2 Multi-Set Scene for 08_bank_foreclosure (Option A: Wide 9:16 Framing + Procedural ArmPoses + Overhead Carried Chair + Zero Clipping).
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
  F_HOOK_TRUCK,
  F_SETUP_NOTICE,
  F_WAIT_CALENDAR,
  F_RAID_STREET,
  F_MGR_PANIC,
  F_END_OUTDOOR,
  type Stage,
} from './stage';
import {
  FloridaHomeSet,
  BankStreetSet,
  CourtroomSet,
  BankInteriorSet,
  OfficeChair3D,
} from './sets_08';
import { SHOT_START as S } from './timeline';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '08_bank_foreclosure/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

const INDOOR_BOUNDS: RoomBounds = {
  minX: -5.4,
  maxX: 5.4,
  minY: 0.45,
  maxY: 4.3,
  minZ: -4.2,
  maxZ: 5.4,
};

const OUTDOOR_BOUNDS: RoomBounds = {
  minX: -12.0,
  maxX: 12.0,
  minY: 0.45,
  maxY: 9.0,
  minZ: -4.5,
  maxZ: 17.0,
};

type ActiveSet = 'florida_home' | 'bank_street' | 'bank_interior' | 'courtroom';

function activeSetAt(f: number): ActiveSet {
  if (f < F_HOOK_TRUCK) return 'florida_home';
  if (f < S.bridge) return 'bank_street';
  if (f < S.setup) return 'bank_interior';
  if (f < S.quote_mgr1) return 'florida_home';
  if (f < S.xray_wait) return 'bank_interior';
  if (f < F_RAID_STREET) return 'courtroom';
  if (f < S.quote_lawyer) return 'bank_street';
  if (f < F_END_OUTDOOR) return 'bank_interior';
  return 'bank_street';
}

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

export const SetBefore: React.FC<P> = ({ f }) => {
  const activeSet = activeSetAt(f);
  const lawyer = seqRigged(f, LAWYER_BEATS);
  const manager = seqRigged(f, MANAGER_BEATS);
  const mover = seqRigged(f, MOVER_BEATS);
  const police = seqRigged(f, POLICE_BEATS);
  const warren = seqRigged(f, WARREN_BEATS);
  const judge = seqRigged(f, JUDGE_BEATS);

  // v3.2 True Wide-Angle 9:16 Establishing Cameras (10-13m outdoors so full house, full truck, full police car fit!)
  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      // 1a. Hook (0..135): Wide shot showing FULL Florida House + Roof + Palm Trees + Bank Courier delivering Notice
      { frame: 0, pos: [-1.4, 3.0, 11.2], lookAt: [0, 1.9, -2.2], fov: 50, pace: 'action', cut: true },
      { frame: F_HOOK_TRUCK - 3, pos: [0.8, 2.4, 8.8], lookAt: [0, 1.7, -1.6], fov: 46, pace: 'action' },

      // 1b. Hook (135..277): Wide elevated street shot showing FULL Moving Truck + FULL Police Cruiser + Bank Facade + Clear Center Walkway
      { frame: F_HOOK_TRUCK, pos: [0.0, 3.8, 14.4], lookAt: [0, 1.65, -1.5], fov: 54, pace: 'action', cut: true },
      { frame: S.bridge - 3, pos: [0.3, 3.2, 12.2], lookAt: [0, 1.55, -1.2], fov: 52, pace: 'story' },

      // 2. Bridge (277..437): Bank Interior — Clean unobstructed view of panicked Manager (hands up) + Mover carrying Chair overhead
      { frame: S.bridge, pos: [-0.35, 1.85, 3.2], lookAt: [-0.25, 1.48, -1.28], fov: 42, pace: 'calm', cut: true },
      { frame: S.setup - 3, pos: [-0.1, 1.75, 2.55], lookAt: [0, 1.48, -1.28], fov: 38, pace: 'calm' },

      // 3. Setup (437..876): Full Wide Florida House -> Bank Courier walks up delivering Foreclosure Notice
      { frame: S.setup, pos: [-1.2, 3.1, 11.4], lookAt: [0, 1.9, -2.2], fov: 50, pace: 'story', cut: true },
      { frame: F_SETUP_NOTICE, pos: [1.0, 2.6, 9.6], lookAt: [0, 1.7, -1.8], fov: 48, pace: 'story' },
      { frame: S.quote_mgr1 - 3, pos: [0.3, 2.2, 7.6], lookAt: [0, 1.5, -0.8], fov: 44, pace: 'action' },

      // 4. Quote Manager 1 (876..1074): Clean unobstructed CU on laughing Manager (zero brown clip, zero Warren head block!)
      { frame: S.quote_mgr1, pos: [-0.25, 1.62, 1.45], lookAt: [0, 1.48, -1.28], fov: 40, pace: 'calm', cut: true },
      { frame: S.xray_wait - 3, pos: [-0.18, 1.58, 0.85], lookAt: [0, 1.52, -1.28], fov: 36, pace: 'calm' },

      // 5a. Courtroom (1074..1296): Judge slamming gavel on $2,534 Legal Fee Order
      { frame: S.xray_wait, pos: [0.2, 2.05, 2.6], lookAt: [0, 1.85, -2.2], fov: 42, pace: 'story', cut: true },
      { frame: F_WAIT_CALENDAR - 3, pos: [-0.25, 1.95, 1.85], lookAt: [0.15, 1.85, -2.2], fov: 38, pace: 'story' },

      // 5b. 5-Month Wait (1296..1513): Animated Wall Calendar ticking Month 1 -> 2 -> 5 ($0 PAID)
      { frame: F_WAIT_CALENDAR, pos: [-0.25, 1.72, 3.45], lookAt: [-0.3, 1.58, -1.3], fov: 42, pace: 'calm', cut: true },
      { frame: S.twist_raid - 3, pos: [0.15, 1.68, 2.95], lookAt: [-0.15, 1.62, -1.3], fov: 38, pace: 'calm' },

      // 6a. Seizure Order (1513..1715): Courtroom — Judge issues Special Seizure Order
      { frame: S.twist_raid, pos: [-0.2, 1.85, 3.1], lookAt: [-0.2, 1.65, -1.8], fov: 42, pace: 'action', cut: true },
      { frame: F_RAID_STREET - 3, pos: [0.25, 1.75, 2.45], lookAt: [-0.2, 1.68, -1.8], fov: 38, pace: 'action' },

      // 6b. Street Raid (1715..1842): Wide street shot showing FULL Moving Truck + Police Cruiser + 3-lane march down clear center path
      { frame: F_RAID_STREET, pos: [0.0, 3.8, 14.4], lookAt: [0, 1.65, -1.5], fov: 54, pace: 'action', cut: true },
      { frame: S.quote_lawyer - 3, pos: [0.0, 3.2, 12.0], lookAt: [0, 1.5, -1.3], fov: 52, pace: 'action' },

      // 7. Lawyer Quote (1842..1991): Clean front-angle CU on Lawyer slamming Seizure Order onto counter
      { frame: S.quote_lawyer, pos: [0.95, 1.62, -1.05], lookAt: [0.15, 1.38, 0.32], fov: 38, pace: 'action', cut: true },
      { frame: S.quote_mgr2 - 3, pos: [0.75, 1.56, -0.88], lookAt: [0.15, 1.36, 0.32], fov: 35, pace: 'action' },

      // 8a. Seizure Action (1991..2115): Wide-medium view of Mover lifting Office Chair OVERHEAD cleanly!
      { frame: S.quote_mgr2, pos: [-0.35, 1.85, 4.35], lookAt: [-1.45, 1.35, 1.25], fov: 46, pace: 'action', cut: true },
      { frame: F_MGR_PANIC - 3, pos: [-0.75, 1.75, 4.65], lookAt: [-1.3, 1.35, 1.85], fov: 44, pace: 'action' },

      // 8b. Manager Panic (2115..2238): Clean unobstructed CU on scared Manager writing flat cheque on counter (ZERO blocking sign!)
      { frame: F_MGR_PANIC, pos: [-0.2, 1.62, 0.95], lookAt: [0, 1.42, -1.28], fov: 40, pace: 'action', cut: true },
      { frame: S.ending - 3, pos: [0.15, 1.56, 0.65], lookAt: [0, 1.44, -1.28], fov: 36, pace: 'calm' },

      // 9a. Ending Interior (2238..2490): Centered view of Lawyer + $5,772 PAID Sign + Defeated Manager
      { frame: S.ending, pos: [0.0, 1.72, 3.45], lookAt: [0, 1.52, -0.8], fov: 44, pace: 'calm', cut: true },
      { frame: F_END_OUTDOOR - 3, pos: [0.0, 1.76, 3.85], lookAt: [0, 1.55, -0.8], fov: 44, pace: 'calm' },

      // 9b. Ending Outdoor Pullback (2490..2708): Full wide pullback outside Bank with Truck & Police Cruiser cleanly visible
      { frame: F_END_OUTDOOR, pos: [0.0, 3.4, 13.4], lookAt: [0, 1.65, -1.2], fov: 54, pace: 'calm', cut: true },
      { frame: 2708, pos: [0.0, 3.9, 14.8], lookAt: [0, 1.75, -1.5], fov: 54, pace: 'calm' },
    ],
    []
  );

  const isForeclosureVisible = (f >= 60 && f < F_HOOK_TRUCK) || (f >= F_SETUP_NOTICE && f < S.quote_mgr1);
  const showBankCourier = (f < F_HOOK_TRUCK) || (f >= F_SETUP_NOTICE && f < S.quote_mgr1);

  const gavelHit =
    (f >= 1135 && f <= 1165) || (f >= 1635 && f <= 1665)
      ? Math.sin(((f % 30) / 30) * Math.PI) * -0.55
      : 0.35;

  const calendarMonth =
    f >= F_WAIT_CALENDAR && f < S.twist_raid
      ? f >= 1390
        ? 5
        : f >= 1348
        ? 2
        : 1
      : undefined;

  const moverCarryingChair =
    (f >= F_HOOK_TRUCK && f < S.setup) || (f >= S.quote_mgr2 && f < S.ending);

  const bankSign =
    f >= S.ending
      ? { title: 'SETTLED IN 1 HOUR', subtitle: '$5,772 PAID', bg: '#064e3b', accent: '#34d399' }
      : f >= S.quote_lawyer
      ? { title: 'COURT SEIZURE ORDER', subtitle: 'SEIZE ASSETS', bg: '#450a0a', accent: '#fbbf24' }
      : { title: 'BANK OF AMERICA', subtitle: 'NAPLES BRANCH', bg: '#172554', accent: '#c99b44' };

  const courtroomSign =
    f >= S.twist_raid
      ? { title: 'SPECIAL SEIZURE ORDER', subtitle: 'WRIT OF EXECUTION', bg: '#450a0a', accent: '#fbbf24' }
      : f >= F_WAIT_CALENDAR
      ? { title: 'COURT ORDER: $2,534', subtitle: '5 MONTHS • $0 PAID', bg: '#3b0f16', accent: '#f87171' }
      : { title: 'CASE DISMISSED', subtitle: 'PAY WARREN $2,534', bg: '#0f291e', accent: '#34d399' };

  const isOutdoor = activeSet === 'florida_home' || activeSet === 'bank_street';

  return (
    <>
      <SplineCamera keyframes={camKeys} roomBounds={isOutdoor ? OUTDOOR_BOUNDS : INDOOR_BOUNDS} />

      {activeSet === 'florida_home' ? <FloridaHomeSet showForeclosure={isForeclosureVisible} /> : null}

      {activeSet === 'bank_street' ? (
        <BankStreetSet
          frame={f}
          bannerTitle={f >= F_END_OUTDOOR ? 'BANK PAID DOUBLE!' : 'BANK OF AMERICA'}
          bannerSub={f >= F_END_OUTDOOR ? '$5,772 SETTLED' : 'NAPLES, FLORIDA'}
        />
      ) : null}

      {activeSet === 'courtroom' ? (
        <CourtroomSet
          gavelSlamAngle={gavelHit}
          title={courtroomSign.title}
          subtitle={courtroomSign.subtitle}
          bgColor={courtroomSign.bg}
          accentColor={courtroomSign.accent}
          showCalendarMonth={calendarMonth}
        />
      ) : null}

      {activeSet === 'bank_interior' ? (
        <BankInteriorSet
          signTitle={bankSign.title}
          signSubtitle={bankSign.subtitle}
          signBg={bankSign.bg}
          signAccent={bankSign.accent}
          deskEquipmentTaken={f >= S.quote_mgr2 || f < S.setup}
          showCounterOrder={f >= 1872 && f < S.ending}
          showCounterCheque={f >= F_MGR_PANIC && f < F_END_OUTDOOR}
        />
      ) : null}

      {/* Warren Nyerges (Homeowner) */}
      {activeSet === 'florida_home' || (f >= S.quote_mgr1 && f < S.xray_wait) ? (
        <RiggedActor
          position={warren.position ?? [-0.65, 0, 0.65]}
          rotationY={warren.rotationY ?? 0.25}
          action={warren.action}
          armPose={warren.armPose}
          fromAction={warren.fromAction}
          blend={warren.blend}
          localFrame={warren.localFrame}
          emotion={warren.emotion}
          palette={PALETTES.warren}
          headSlot={<HeadAddon kind="hair_spiky" color="#4a3728" />}
          rightHandSlot={f >= S.setup && f < F_SETUP_NOTICE ? <HandProp kind="money_stack" /> : <HandProp kind="notepad" />}
        />
      ) : null}

      {/* Bank Courier walking up driveway to hand Foreclosure Notice (Florida Home) OR Judge (Courtroom) */}
      {showBankCourier ? (
        <RiggedActor
          position={judge.position ?? [0.55, 0, 0.85]}
          rotationY={judge.rotationY ?? -0.45}
          action={judge.action}
          armPose="hand_over"
          fromAction={judge.fromAction}
          blend={judge.blend}
          localFrame={judge.localFrame}
          emotion="smug"
          palette={PALETTES.manager}
          headSlot={<HeadAddon kind="hat_cap" color="#7f1d1d" />}
          chestSlot={<ChestAddon kind="suit_tie" color="#5e232c" accent="#fbbf24" />}
          carriedPropSlot={
            <mesh rotation={[0, -0.35, 0]} castShadow>
              <boxGeometry args={[0.38, 0.48, 0.03]} />
              <meshStandardMaterial color="#dc2626" roughness={0.5} />
            </mesh>
          }
        />
      ) : activeSet === 'courtroom' ? (
        <RiggedActor
          position={judge.position ?? [0, 0.42, -2.55]}
          rotationY={judge.rotationY ?? 0}
          action={judge.action}
          armPose={judge.armPose}
          fromAction={judge.fromAction}
          blend={judge.blend}
          localFrame={judge.localFrame}
          emotion={judge.emotion}
          palette={PALETTES.judge}
          headSlot={
            <>
              <HeadAddon kind="hair_parted" color="#94a3b8" />
              <HeadAddon kind="glasses_round" color="#1e293b" />
            </>
          }
          chestSlot={<ChestAddon kind="coat_collar" color="#18181f" accent="#f8fafc" />}
        />
      ) : null}

      {/* Lawyer Todd Allen */}
      {activeSet !== 'florida_home' && !(f >= S.quote_mgr1 && f < S.xray_wait) ? (
        <RiggedActor
          position={lawyer.position ?? [0.15, 0, 0.35]}
          rotationY={lawyer.rotationY ?? Math.PI}
          action={lawyer.action}
          armPose={lawyer.armPose}
          fromAction={lawyer.fromAction}
          blend={lawyer.blend}
          localFrame={lawyer.localFrame}
          emotion={lawyer.emotion}
          palette={PALETTES.lawyer}
          headSlot={<HeadAddon kind="hair_parted" color="#2d1f16" />}
          chestSlot={<ChestAddon kind="suit_tie" color="#1f355c" accent="#c99b44" />}
          rightHandSlot={<HandProp kind={f >= S.ending ? 'money_stack' : 'notepad'} />}
        />
      ) : null}

      {/* Bank Manager */}
      {activeSet === 'bank_interior' ? (
        <RiggedActor
          position={manager.position ?? [0, 0, -1.28]}
          rotationY={manager.rotationY ?? 0}
          action={manager.action}
          armPose={manager.armPose}
          fromAction={manager.fromAction}
          blend={manager.blend}
          localFrame={manager.localFrame}
          emotion={manager.emotion}
          palette={PALETTES.manager}
          headSlot={
            <>
              <HeadAddon kind="hair_curly" color="#3e3e46" />
              <HeadAddon kind="glasses_square" color="#1c1c22" />
            </>
          }
          chestSlot={<ChestAddon kind="suit_tie" color="#5e232c" accent="#d4af37" />}
          rightHandSlot={
            f >= F_MGR_PANIC && f < S.ending
              ? <HandProp kind="notepad" />
              : f >= S.quote_mgr1 && f < S.xray_wait
              ? <HandProp kind="stamp" />
              : undefined
          }
        />
      ) : null}

      {/* Collier County Police Officer */}
      {activeSet === 'bank_street' ||
      (activeSet === 'bank_interior' && (f < S.setup || f >= S.quote_lawyer)) ? (
        <RiggedActor
          position={police.position ?? [0.0, 0, 1.0]}
          rotationY={police.rotationY ?? 0}
          action={police.action}
          armPose={police.armPose}
          fromAction={police.fromAction}
          blend={police.blend}
          localFrame={police.localFrame}
          emotion={police.emotion}
          palette={PALETTES.police}
          headSlot={<HeadAddon kind="hat_cap" color="#0f172a" accent="#fbbf24" />}
          chestSlot={<ChestAddon kind="airline_scarf_badge" color="#172a4a" accent="#fbbf24" />}
        />
      ) : null}

      {/* Repo Mover holding Office Chair CLEANLY OVERHEAD via carriedPropSlot (ZERO face/body impaling!) */}
      {activeSet === 'bank_street' ||
      (activeSet === 'bank_interior' && (f < S.setup || f >= S.quote_lawyer)) ? (
        <RiggedActor
          position={mover.position ?? [-1.45, 0, 0.95]}
          rotationY={mover.rotationY ?? 0.3}
          action={mover.action}
          armPose={moverCarryingChair ? 'carry_overhead' : mover.armPose}
          fromAction={mover.fromAction}
          blend={mover.blend}
          localFrame={mover.localFrame}
          emotion={mover.emotion}
          palette={PALETTES.mover}
          headSlot={<HeadAddon kind="hat_cap" color="#1f2937" />}
          carriedPropSlot={moverCarryingChair ? <OfficeChair3D position={[0, -0.34, 0]} scale={0.88} /> : undefined}
        />
      ) : null}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
