// v3.1 Multi-Set Rebuild for 08_bank_foreclosure (Warren Nyerges vs. Bank of America, 2011).
// 4 Distinct Color-Graded 3D Sets: FloridaHomeSet -> BankStreetSet (Moving Truck + Police Cruiser) ->
// BankInteriorSet (Chair/Monitor Seizure + Cheque) -> CourtroomSet (Judge + Slamming Gavel + Month Counter).
// Every shot uses verified unobstructed world-space camera trajectories (zero wall clipping, zero foreground head block).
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
  ComputerMonitor3D,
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
  minX: -9.5,
  maxX: 9.5,
  minY: 0.45,
  maxY: 7.5,
  minZ: -4.5,
  maxZ: 10.5,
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

  // Verified unobstructed world-space camera keyframes:
  // - Zero foreground actor head occlusion (camera always sits clear of opposing actors)
  // - Zero back-wall clipping (no dark/black frames!)
  // - Centered 9:16 framing so every SignBoard, vehicle, and action stays inside safe zones
  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      // 1a. Hook (0..135): Warren's Sunny Florida House + Slamming Red Foreclosure Notice
      { frame: 0, pos: [-0.9, 1.85, 5.8], lookAt: [0, 1.75, -1.6], fov: 44, pace: 'action', cut: true },
      { frame: F_HOOK_TRUCK - 3, pos: [0.6, 1.75, 4.9], lookAt: [0, 1.65, -1.8], fov: 42, pace: 'action' },

      // 1b. Hook (135..277): Bank Street Exterior — Rolling Moving Truck + Flashing Police Cruiser + Mover Carrying Chair
      { frame: F_HOOK_TRUCK, pos: [-0.2, 2.35, 7.6], lookAt: [-0.2, 1.55, -1.2], fov: 48, pace: 'action', cut: true },
      { frame: S.bridge - 3, pos: [0.5, 2.05, 6.4], lookAt: [-0.4, 1.45, -0.6], fov: 46, pace: 'story' },

      // 2. Bridge (277..437): Bank Interior — Clean unobstructed view of terrified Manager + Mover carrying Chair
      { frame: S.bridge, pos: [-0.35, 1.75, 2.85], lookAt: [-0.25, 1.45, -1.28], fov: 40, pace: 'calm', cut: true },
      { frame: S.setup - 3, pos: [0.15, 1.65, 2.25], lookAt: [0, 1.45, -1.28], fov: 36, pace: 'calm' },

      // 3. Setup (437..876): Warren's 2011 Florida Home (100% Cash -> Foreclosure Notice Slam)
      { frame: S.setup, pos: [-1.1, 1.85, 5.6], lookAt: [0, 1.75, -1.6], fov: 44, pace: 'story', cut: true },
      { frame: F_SETUP_NOTICE, pos: [0.8, 1.75, 5.2], lookAt: [0, 1.7, -1.6], fov: 42, pace: 'story' },
      { frame: S.quote_mgr1 - 3, pos: [0.2, 1.65, 4.5], lookAt: [0, 1.65, -1.8], fov: 40, pace: 'action' },

      // 4. Quote Manager 1 (876..1074): Clean unobstructed CU on laughing Manager + centered Bank sign (camera in front of Warren!)
      { frame: S.quote_mgr1, pos: [0.05, 1.55, 0.25], lookAt: [0, 1.48, -1.28], fov: 38, pace: 'calm', cut: true },
      { frame: S.xray_wait - 3, pos: [-0.12, 1.52, 0.05], lookAt: [0, 1.52, -1.28], fov: 35, pace: 'calm' },

      // 5a. Courtroom (1074..1296): Judge slamming gavel on $2,534 Legal Fee Order
      { frame: S.xray_wait, pos: [0.2, 2.05, 2.6], lookAt: [0, 1.85, -2.2], fov: 42, pace: 'story', cut: true },
      { frame: F_WAIT_CALENDAR - 3, pos: [-0.25, 1.95, 1.85], lookAt: [0.15, 1.85, -2.2], fov: 38, pace: 'story' },

      // 5b. 5-Month Wait (1296..1513): Animated Wall Calendar ticking Month 1 -> 2 -> 5 ($0 PAID) + Lawyer reaction
      { frame: F_WAIT_CALENDAR, pos: [-0.25, 1.72, 3.35], lookAt: [-0.3, 1.58, -1.3], fov: 42, pace: 'calm', cut: true },
      { frame: S.twist_raid - 3, pos: [0.15, 1.68, 2.85], lookAt: [-0.15, 1.62, -1.3], fov: 38, pace: 'calm' },

      // 6a. Seizure Order (1513..1715): Courtroom — Judge issues Special Seizure Order to Lawyer
      { frame: S.twist_raid, pos: [-0.2, 1.85, 3.1], lookAt: [-0.2, 1.65, -1.8], fov: 42, pace: 'action', cut: true },
      { frame: F_RAID_STREET - 3, pos: [0.25, 1.75, 2.45], lookAt: [-0.2, 1.68, -1.8], fov: 38, pace: 'action' },

      // 6b. Street Raid (1715..1842): Bank Street Exterior — Moving Truck + Flashing Police Cruiser + 3-Lane March (ZERO black frame!)
      { frame: F_RAID_STREET, pos: [0.0, 2.25, 7.8], lookAt: [-0.2, 1.5, -1.0], fov: 48, pace: 'action', cut: true },
      { frame: S.quote_lawyer - 3, pos: [0.2, 1.85, 5.8], lookAt: [-0.2, 1.45, -1.0], fov: 44, pace: 'action' },

      // 7. Lawyer Quote (1842..1991): Clean front-angle CU on Lawyer slamming Seizure Order onto counter (camera behind counter, clear of Manager)
      { frame: S.quote_lawyer, pos: [0.85, 1.58, -1.05], lookAt: [0.15, 1.38, 0.32], fov: 38, pace: 'action', cut: true },
      { frame: S.quote_mgr2 - 3, pos: [0.68, 1.54, -0.88], lookAt: [0.15, 1.36, 0.32], fov: 34, pace: 'action' },

      // 8a. Seizure Action (1991..2115): Mover literally lifting & carrying 3D Office Chair + Desktop Monitor!
      { frame: S.quote_mgr2, pos: [-0.45, 1.75, 4.15], lookAt: [-1.45, 1.15, 1.25], fov: 44, pace: 'action', cut: true },
      { frame: F_MGR_PANIC - 3, pos: [-0.85, 1.65, 4.55], lookAt: [-1.35, 1.15, 1.85], fov: 42, pace: 'action' },

      // 8b. Manager Panic (2115..2238): Clean unobstructed CU on scared Manager + $5,772 Bank Cheque (camera in front of Lawyer!)
      { frame: F_MGR_PANIC, pos: [-0.08, 1.56, 0.25], lookAt: [0, 1.48, -1.28], fov: 38, pace: 'action', cut: true },
      { frame: S.ending - 3, pos: [0.08, 1.52, 0.05], lookAt: [0, 1.48, -1.28], fov: 35, pace: 'calm' },

      // 9a. Ending Interior (2238..2490): Centered view of Lawyer + $5,772 PAID Sign + Defeated Manager
      { frame: S.ending, pos: [0.0, 1.68, 3.25], lookAt: [0, 1.52, -0.8], fov: 42, pace: 'calm', cut: true },
      { frame: F_END_OUTDOOR - 3, pos: [0.0, 1.72, 3.65], lookAt: [0, 1.55, -0.8], fov: 42, pace: 'calm' },

      // 9b. Ending Outdoor Pullback (2490..2708): Triumphant Pullback outside Bank with Truck & Flashing Police Cruiser
      { frame: F_END_OUTDOOR, pos: [0.0, 2.05, 6.2], lookAt: [-0.2, 1.55, -0.8], fov: 46, pace: 'calm', cut: true },
      { frame: 2708, pos: [0.0, 2.45, 8.2], lookAt: [-0.2, 1.65, -0.8], fov: 48, pace: 'calm' },
    ],
    []
  );

  // Dynamic set animations synced to exact spoken beats
  const hookSlam = Math.min(1, Math.max(0, (f - 65) / 14));
  const setupSlam = Math.min(1, Math.max(0, (f - 755) / 14));
  const isForeclosureVisible = (f >= 65 && f < F_HOOK_TRUCK) || (f >= F_SETUP_NOTICE && f < S.quote_mgr1);
  const slamProgress = f < F_HOOK_TRUCK ? hookSlam : setupSlam;

  // Moving truck rolls in smoothly during hook_b and twist_raid_b
  const truckRoll =
    f >= F_HOOK_TRUCK && f < S.bridge
      ? -4.8 + Math.min(1, (f - F_HOOK_TRUCK) / 45) * 2.1
      : f >= F_RAID_STREET && f < S.quote_lawyer
      ? -4.8 + Math.min(1, (f - F_RAID_STREET) / 45) * 2.1
      : -2.7;

  // Courtroom gavel slams down right on "order diya" (f1140) and "seizure order" (f1640)
  const gavelHit =
    (f >= 1135 && f <= 1165) || (f >= 1635 && f <= 1665)
      ? Math.sin(((f % 30) / 30) * Math.PI) * -0.55
      : 0.35;

  // 5-Month Wait calendar counter (f1296 = Month 1, f1348 = Month 2, f1390 = Month 5)
  const calendarMonth =
    f >= F_WAIT_CALENDAR && f < S.twist_raid
      ? f >= 1390
        ? 5
        : f >= 1348
        ? 2
        : 1
      : undefined;

  // Mover physically carries 3D Office Chair + Desktop Monitor during hook_b, bridge, and quote_mgr2!
  const moverCarryingFurniture =
    (f >= F_HOOK_TRUCK && f < S.setup) || (f >= S.quote_mgr2 && f < S.ending);

  const moverPos = mover.position ?? ([-1.55, 0, 0.95] as [number, number, number]);
  const moverRotY = mover.rotationY ?? 0.3;

  // Bank interior SignBoard & counter props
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

      {/* 1. Render the active color-graded micro-set */}
      {activeSet === 'florida_home' ? (
        <FloridaHomeSet
          showForeclosure={isForeclosureVisible}
          slamProgress={slamProgress}
        />
      ) : null}

      {activeSet === 'bank_street' ? (
        <BankStreetSet
          frame={f}
          truckX={truckRoll}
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

      {/* 2. Mount ONLY the cast roles active in the current narrated set */}

      {/* Warren Nyerges (Homeowner): Florida Home + Bank Complaint */}
      {activeSet === 'florida_home' || (f >= S.quote_mgr1 && f < S.xray_wait) ? (
        <RiggedActor
          position={warren.position ?? [0, 0, 0.65]}
          rotationY={warren.rotationY ?? 0}
          action={warren.action}
          fromAction={warren.fromAction}
          blend={warren.blend}
          localFrame={warren.localFrame}
          emotion={warren.emotion}
          palette={PALETTES.warren}
          headSlot={<HeadAddon kind="hair_spiky" color="#4a3728" />}
          rightHandSlot={f >= S.setup && f < F_SETUP_NOTICE ? <HandProp kind="money_stack" /> : <HandProp kind="notepad" />}
        />
      ) : null}

      {/* Judge: Courtroom only */}
      {activeSet === 'courtroom' ? (
        <RiggedActor
          position={judge.position ?? [0, 0.42, -2.55]}
          rotationY={judge.rotationY ?? 0}
          action={judge.action}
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

      {/* Lawyer Todd Allen: Bank Street, Courtroom, Bank Interior (except Warren's initial solo complaint) */}
      {activeSet !== 'florida_home' && !(f >= S.quote_mgr1 && f < S.xray_wait) ? (
        <RiggedActor
          position={lawyer.position ?? [0.15, 0, 0.35]}
          rotationY={lawyer.rotationY ?? Math.PI}
          action={lawyer.action}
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

      {/* Bank Manager: Bank Interior only */}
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

      {/* Collier County Police Officer: Bank Street + Bank Interior during raid/ending */}
      {activeSet === 'bank_street' ||
      (activeSet === 'bank_interior' && (f < S.setup || f >= S.quote_lawyer)) ? (
        <RiggedActor
          position={police.position ?? [-0.55, 0, 1.0]}
          rotationY={police.rotationY ?? 0}
          action={police.action}
          fromAction={police.fromAction}
          blend={police.blend}
          localFrame={police.localFrame}
          emotion={police.emotion}
          palette={PALETTES.police}
          headSlot={<HeadAddon kind="hat_cap" color="#0f172a" accent="#fbbf24" />}
          chestSlot={<ChestAddon kind="airline_scarf_badge" color="#172a4a" accent="#fbbf24" />}
        />
      ) : null}

      {/* Repo Mover + Physically Carried 3D Office Chair & Computer Monitor! */}
      {activeSet === 'bank_street' ||
      (activeSet === 'bank_interior' && (f < S.setup || f >= S.quote_lawyer)) ? (
        <>
          <RiggedActor
            position={moverPos}
            rotationY={moverRotY}
            action={mover.action}
            fromAction={mover.fromAction}
            blend={mover.blend}
            localFrame={mover.localFrame}
            emotion={mover.emotion}
            palette={PALETTES.mover}
            headSlot={<HeadAddon kind="hat_cap" color="#1f2937" />}
          />
          {moverCarryingFurniture ? (
            <group
              position={[
                moverPos[0] + Math.sin(moverRotY) * 0.52,
                0.78 + Math.abs(Math.sin(f * 0.16)) * 0.04,
                moverPos[2] + Math.cos(moverRotY) * 0.52,
              ]}
              rotation={[0, moverRotY, 0]}
            >
              <OfficeChair3D position={[0, -0.15, 0]} tiltX={0.18} />
              {f >= S.quote_mgr2 ? <ComputerMonitor3D position={[0.02, 0.38, 0.08]} /> : null}
            </group>
          ) : null}
        </>
      ) : null}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
