// v3.1 Multi-Set Rebuild for 08_bank_foreclosure (Warren Nyerges vs. Bank of America, 2011).
// 4 Distinct Color-Graded 3D Sets: FloridaHomeSet -> BankStreetSet (Moving Truck + Police Cruiser) ->
// BankInteriorSet (Chair/Monitor Seizure + Cheque) -> CourtroomSet (Judge + Slamming Gavel + Month Counter).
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
  buildCameraIntent,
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

const getLawyerPose = (frame: number) => {
  const b = seqRigged(frame, LAWYER_BEATS);
  return { pos: b.position ?? ([0.15, 0, 0.35] as [number, number, number]), facingY: b.rotationY ?? Math.PI };
};
const getManagerPose = (frame: number) => {
  const b = seqRigged(frame, MANAGER_BEATS);
  return { pos: b.position ?? ([0, 0, -1.28] as [number, number, number]), facingY: b.rotationY ?? 0 };
};
const getMoverPose = (frame: number) => {
  const b = seqRigged(frame, MOVER_BEATS);
  return { pos: b.position ?? ([-1.55, 0, 0.95] as [number, number, number]), facingY: b.rotationY ?? 0.3 };
};
const getPolicePose = (frame: number) => {
  const b = seqRigged(frame, POLICE_BEATS);
  return { pos: b.position ?? ([-0.55, 0, 1.0] as [number, number, number]), facingY: b.rotationY ?? 0 };
};
const getWarrenPose = (frame: number) => {
  const b = seqRigged(frame, WARREN_BEATS);
  return { pos: b.position ?? ([0, 0, 0.65] as [number, number, number]), facingY: b.rotationY ?? 0 };
};
const getJudgePose = (frame: number) => {
  const b = seqRigged(frame, JUDGE_BEATS);
  return { pos: b.position ?? ([0, 0.42, -2.55] as [number, number, number]), facingY: b.rotationY ?? 0 };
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

  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      // 1a. Hook (0..135): Warren's Sunny Florida Home + Slamming Foreclosure Notice
      ...buildCameraIntent({
        intent: 'HOOK_ORBIT_PULLBACK',
        triggerFrame: 0,
        durationFrames: F_HOOK_TRUCK - 4,
        target: [0, 1.35, 0.55],
        getActorPose: getWarrenPose,
        cut: true,
      }),
      // 1b. Hook (135..277): Bank Street Exterior — Moving Truck + Police Cruiser + Mover Carrying Chair
      ...buildCameraIntent({
        intent: 'CONTEXT_HIGH_WIDE',
        triggerFrame: F_HOOK_TRUCK,
        durationFrames: S.bridge - F_HOOK_TRUCK - 4,
        target: [-0.55, 1.35, 0.5],
        getActorPose: getMoverPose,
        cut: true,
      }),
      // 2. Bridge (277..437): Bank Interior — Helpless Manager watching Mover carry chair + Police standing guard
      ...buildCameraIntent({
        intent: 'PROP_MACRO_CU',
        triggerFrame: S.bridge,
        durationFrames: S.setup - S.bridge - 4,
        target: [0, 1.38, -1.28],
        getActorPose: getManagerPose,
        cut: true,
      }),
      // 3. Setup (437..876): Warren's 2011 Florida Home (100% Cash -> Foreclosure Notice slam)
      ...buildCameraIntent({
        intent: 'HOOK_ORBIT_PULLBACK',
        triggerFrame: S.setup,
        durationFrames: S.quote_mgr1 - S.setup - 4,
        target: [0, 1.35, 0.65],
        getActorPose: getWarrenPose,
        cut: true,
      }),
      // 4. Quote Manager 1 (876..1074): Unobstructed Lateral OTS on Laughing Manager
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_mgr1,
        durationFrames: S.xray_wait - S.quote_mgr1 - 4,
        target: [0, 1.36, -1.28],
        getActorPose: getManagerPose,
        side: 'right',
        cut: true,
      }),
      // 5a. Courtroom (1074..1296): Judge slamming gavel on $2,534 Legal Fee Order
      ...buildCameraIntent({
        intent: 'PROP_MACRO_CU',
        triggerFrame: S.xray_wait,
        durationFrames: F_WAIT_CALENDAR - S.xray_wait - 4,
        target: [0, 1.85, -2.55],
        getActorPose: getJudgePose,
        cut: true,
      }),
      // 5b. 5-Month Wait (1296..1513): Animated Wall Calendar ticking Month 1 -> 2 -> 5 ($0 PAID)
      ...buildCameraIntent({
        intent: 'INWORLD_XRAY_HOLD',
        triggerFrame: F_WAIT_CALENDAR,
        durationFrames: S.twist_raid - F_WAIT_CALENDAR - 4,
        target: [-0.95, 1.42, 0.75],
        getActorPose: getLawyerPose,
        side: 'left',
        cut: true,
      }),
      // 6a. Seizure Order (1513..1715): Courtroom — Lawyer gets Special Seizure Order
      ...buildCameraIntent({
        intent: 'TWIST_CU_TO_PULLBACK',
        triggerFrame: S.twist_raid,
        durationFrames: F_RAID_STREET - S.twist_raid - 4,
        target: [-0.65, 1.35, 0.55],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      // 6b. Street Raid (1715..1842): Bank Street Exterior — Moving Truck + Flashing Police Cruiser + 3-Lane March
      ...buildCameraIntent({
        intent: 'CONTEXT_HIGH_WIDE',
        triggerFrame: F_RAID_STREET,
        durationFrames: S.quote_lawyer - F_RAID_STREET - 4,
        target: [-0.55, 1.35, 0.5],
        getActorPose: getPolicePose,
        cut: true,
      }),
      // 7. Lawyer Quote (1842..1991): Lateral OTS on Lawyer slamming Seizure Order onto Counter
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_lawyer,
        durationFrames: S.quote_mgr2 - S.quote_lawyer - 4,
        target: [0.15, 1.35, 0.32],
        getActorPose: getLawyerPose,
        side: 'left',
        cut: true,
      }),
      // 8a. Seizure Action (1991..2115): Mover literally lifting & carrying 3D Office Chair + Monitor
      ...buildCameraIntent({
        intent: 'HOOK_ORBIT_PULLBACK',
        triggerFrame: S.quote_mgr2,
        durationFrames: F_MGR_PANIC - S.quote_mgr2 - 3,
        target: [-1.45, 1.25, 1.25],
        getActorPose: getMoverPose,
        cut: true,
      }),
      // 8b. Manager Panic (2115..2238): Unobstructed Lateral OTS on Scared Manager writing cheque
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: F_MGR_PANIC,
        durationFrames: S.ending - F_MGR_PANIC - 4,
        target: [0, 1.36, -1.28],
        getActorPose: getManagerPose,
        side: 'right',
        cut: true,
      }),
      // 9a. Ending Interior (2238..2490): $5,772 Cheque Paid in 1 Hour (Fees + Truck + Police)
      ...buildCameraIntent({
        intent: 'KARMIC_CALM_ENDING',
        triggerFrame: S.ending,
        durationFrames: F_END_OUTDOOR - S.ending - 4,
        target: [0.15, 1.34, 0.45],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      // 9b. Ending Outdoor Pullback (2490..2708): Triumphant Pullback outside Bank with Truck & Police Cruiser
      ...buildCameraIntent({
        intent: 'KARMIC_CALM_ENDING',
        triggerFrame: F_END_OUTDOOR,
        durationFrames: 220,
        target: [0.0, 1.35, 1.35],
        getActorPose: getLawyerPose,
        cut: true,
      }),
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
