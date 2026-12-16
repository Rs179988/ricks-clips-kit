// v3.2 Cinema-Director Multi-Set + Macro Cutaway Scene for 08_bank_foreclosure.
// Eliminates floating props (red notice attached directly to rightHandBone socket!), eliminates twisted limbs,
// and injects 4 high-impact 3D Macro Prop Insert Cutaways (Cash-on-Deed, Red Stamp, Flying Calendar, Rising Cost Tower).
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
  F_MACRO_CASH,
  F_SETUP_NOTICE,
  F_MACRO_STAMP,
  F_WAIT_CALENDAR,
  F_RAID_STREET,
  F_MGR_PANIC,
  F_MACRO_COSTS,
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
import {
  CashOnDeedMacro,
  ForeclosureStampMacro,
  CalendarTearMacro,
  CostTowerMacro,
} from './MacroInserts_08';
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

type ActiveSet =
  | 'florida_home'
  | 'macro_cash'
  | 'macro_stamp'
  | 'bank_street'
  | 'bank_interior'
  | 'courtroom'
  | 'macro_calendar'
  | 'macro_costs';

function activeSetAt(f: number): ActiveSet {
  if (f < F_HOOK_TRUCK) return 'florida_home';
  if (f < S.bridge) return 'bank_street';
  if (f < S.setup) return 'bank_interior';
  if (f < F_MACRO_CASH) return 'florida_home';
  if (f < F_SETUP_NOTICE) return 'macro_cash';
  if (f < F_MACRO_STAMP) return 'florida_home';
  if (f < S.quote_mgr1) return 'macro_stamp';
  if (f < S.xray_wait) return 'bank_interior';
  if (f < F_WAIT_CALENDAR) return 'courtroom';
  if (f < S.twist_raid) return 'macro_calendar';
  if (f < F_RAID_STREET) return 'courtroom';
  if (f < S.quote_lawyer) return 'bank_street';
  if (f < F_MACRO_COSTS) return 'bank_interior';
  if (f < F_END_OUTDOOR) return 'macro_costs';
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
      // 1a. Hook (0..135): Full Sunny Florida House + Courier holding red Notice IN HAND
      { frame: 0, pos: [-1.4, 3.0, 11.2], lookAt: [0, 1.9, -2.2], fov: 50, pace: 'action', cut: true },
      { frame: F_HOOK_TRUCK - 3, pos: [0.8, 2.4, 8.8], lookAt: [0, 1.7, -1.6], fov: 46, pace: 'action' },

      // 1b. Hook (135..277): Bank Street Exterior — Full Moving Truck + Police Cruiser + Mover Carrying Chair
      { frame: F_HOOK_TRUCK, pos: [0.0, 3.8, 14.4], lookAt: [0, 1.65, -1.5], fov: 54, pace: 'action', cut: true },
      { frame: S.bridge - 3, pos: [0.3, 3.2, 12.2], lookAt: [0, 1.55, -1.2], fov: 52, pace: 'story' },

      // 2. Bridge (277..437): Bank Interior — Panicked Manager behind counter
      { frame: S.bridge, pos: [-0.35, 1.85, 3.2], lookAt: [-0.25, 1.48, -1.28], fov: 42, pace: 'calm', cut: true },
      { frame: S.setup - 3, pos: [-0.1, 1.75, 2.55], lookAt: [0, 1.48, -1.28], fov: 38, pace: 'calm' },

      // 3a. Setup (437..560): Florida House establishing
      { frame: S.setup, pos: [-1.2, 3.1, 11.4], lookAt: [0, 1.9, -2.2], fov: 50, pace: 'story', cut: true },
      { frame: F_MACRO_CASH - 3, pos: [0.4, 2.5, 9.2], lookAt: [0, 1.7, -1.8], fov: 46, pace: 'story' },

      // 3b. MACRO INSERT 1 (560..705): Cash Bundles slamming onto House Deed + Green Stamp!
      { frame: F_MACRO_CASH, pos: [0.0, 2.55, 3.25], lookAt: [0, 0.65, -0.35], fov: 42, pace: 'action', cut: true },
      { frame: F_SETUP_NOTICE - 3, pos: [0.35, 2.15, 2.65], lookAt: [0, 0.55, -0.25], fov: 38, pace: 'action' },

      // 3c. Setup Foreclosure Walk-up (705..795): Bank Courier delivers notice to Warren's house
      { frame: F_SETUP_NOTICE, pos: [0.8, 2.5, 9.4], lookAt: [0, 1.65, -1.6], fov: 48, pace: 'story', cut: true },
      { frame: F_MACRO_STAMP - 3, pos: [0.2, 2.1, 7.6], lookAt: [0, 1.5, -0.8], fov: 44, pace: 'action' },

      // 3d. MACRO INSERT 2 (795..876): Red FORECLOSURE Rubber Stamp smashing onto Notice!
      { frame: F_MACRO_STAMP, pos: [-0.25, 2.35, 3.05], lookAt: [0, 0.65, -0.35], fov: 42, pace: 'action', cut: true },
      { frame: S.quote_mgr1 - 3, pos: [0.25, 1.95, 2.45], lookAt: [0, 0.55, -0.25], fov: 38, pace: 'action' },

      // 4. Quote Manager 1 (876..1074): Unobstructed CU on laughing Manager
      { frame: S.quote_mgr1, pos: [-0.25, 1.62, 1.45], lookAt: [0, 1.48, -1.28], fov: 40, pace: 'calm', cut: true },
      { frame: S.xray_wait - 3, pos: [-0.18, 1.58, 0.85], lookAt: [0, 1.52, -1.28], fov: 36, pace: 'calm' },

      // 5a. Courtroom (1074..1296): Judge ordering $2,534 legal fees
      { frame: S.xray_wait, pos: [0.2, 2.05, 2.6], lookAt: [0, 1.85, -2.2], fov: 42, pace: 'story', cut: true },
      { frame: F_WAIT_CALENDAR - 3, pos: [-0.25, 1.95, 1.85], lookAt: [0.15, 1.85, -2.2], fov: 38, pace: 'story' },

      // 5b. MACRO INSERT 3 (1296..1513): Flying 3D Calendar Pages (Month 1->5) + Empty $0 Jar!
      { frame: F_WAIT_CALENDAR, pos: [0.0, 2.05, 3.95], lookAt: [0, 0.95, -0.35], fov: 44, pace: 'action', cut: true },
      { frame: S.twist_raid - 3, pos: [0.2, 1.88, 3.55], lookAt: [0, 0.95, -0.35], fov: 42, pace: 'action' },

      // 6a. Seizure Order (1513..1715): Courtroom — Special Seizure Order issued
      { frame: S.twist_raid, pos: [-0.2, 1.85, 3.1], lookAt: [-0.2, 1.65, -1.8], fov: 42, pace: 'action', cut: true },
      { frame: F_RAID_STREET - 3, pos: [0.25, 1.75, 2.45], lookAt: [-0.2, 1.68, -1.8], fov: 38, pace: 'action' },

      // 6b. Street Raid (1715..1842): Wide Bank Street — Moving Truck + Flashing Police Cruiser + 3-lane march
      { frame: F_RAID_STREET, pos: [0.0, 3.8, 14.4], lookAt: [0, 1.65, -1.5], fov: 54, pace: 'action', cut: true },
      { frame: S.quote_lawyer - 3, pos: [0.0, 3.2, 12.0], lookAt: [0, 1.5, -1.3], fov: 52, pace: 'action' },

      // 7. Lawyer Quote (1842..1991): Intense CU on Lawyer at counter
      { frame: S.quote_lawyer, pos: [0.95, 1.62, -1.05], lookAt: [0.15, 1.38, 0.32], fov: 38, pace: 'action', cut: true },
      { frame: S.quote_mgr2 - 3, pos: [0.75, 1.56, -0.88], lookAt: [0.15, 1.36, 0.32], fov: 35, pace: 'action' },

      // 8a. Seizure Action (1991..2115): Mover carrying 3D Office Chair cleanly in front hands (prop_carry_box!)
      { frame: S.quote_mgr2, pos: [-0.35, 1.75, 4.15], lookAt: [-1.45, 1.25, 1.25], fov: 44, pace: 'action', cut: true },
      { frame: F_MGR_PANIC - 3, pos: [-0.75, 1.65, 4.45], lookAt: [-1.3, 1.25, 1.85], fov: 42, pace: 'action' },

      // 8b. Manager Panic (2115..2238): Unobstructed CU on terrified Manager + flat cheque on counter
      { frame: F_MGR_PANIC, pos: [-0.2, 1.62, 0.95], lookAt: [0, 1.42, -1.28], fov: 40, pace: 'action', cut: true },
      { frame: S.ending - 3, pos: [0.15, 1.56, 0.65], lookAt: [0, 1.44, -1.28], fov: 36, pace: 'calm' },

      // 9a. Ending Interior (2238..2365): Centered Lawyer (x=+0.34) + Defeated Manager (x=-0.35) + $5,772 PAID
      { frame: S.ending, pos: [0.0, 1.72, 3.65], lookAt: [0, 1.52, -0.8], fov: 44, pace: 'calm', cut: true },
      { frame: F_MACRO_COSTS - 3, pos: [0.0, 1.75, 3.95], lookAt: [0, 1.55, -0.8], fov: 44, pace: 'calm' },

      // 9b. MACRO INSERT 4 (2365..2490): Rising 3D Cost-Stacking Bar Tower (Fees + Truck + Police = $5,772!)
      { frame: F_MACRO_COSTS, pos: [0.0, 2.15, 4.35], lookAt: [0, 0.95, -0.35], fov: 44, pace: 'action', cut: true },
      { frame: F_END_OUTDOOR - 3, pos: [0.25, 1.95, 3.95], lookAt: [0, 0.95, -0.35], fov: 42, pace: 'action' },

      // 9c. Ending Outdoor Pullback (2490..2708): Triumphant Pullback outside Bank with Truck & Police Cruiser
      { frame: F_END_OUTDOOR, pos: [0.0, 3.4, 13.4], lookAt: [0, 1.65, -1.2], fov: 54, pace: 'calm', cut: true },
      { frame: 2708, pos: [0.0, 3.9, 14.8], lookAt: [0, 1.75, -1.5], fov: 54, pace: 'calm' },
    ],
    []
  );

  const isMacro =
    activeSet === 'macro_cash' ||
    activeSet === 'macro_stamp' ||
    activeSet === 'macro_calendar' ||
    activeSet === 'macro_costs';
  const isOutdoor = activeSet === 'florida_home' || activeSet === 'bank_street';

  const isForeclosureVisible = (f >= 60 && f < F_HOOK_TRUCK) || (f >= F_SETUP_NOTICE && f < F_MACRO_STAMP);
  const showBankCourier = activeSet === 'florida_home' && (f < F_HOOK_TRUCK || f >= F_SETUP_NOTICE);

  const gavelHit =
    (f >= 1135 && f <= 1165) || (f >= 1635 && f <= 1665)
      ? Math.sin(((f % 30) / 30) * Math.PI) * -0.55
      : 0.35;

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
      : { title: 'CASE DISMISSED', subtitle: 'PAY WARREN $2,534', bg: '#0f291e', accent: '#34d399' };

  return (
    <>
      <SplineCamera keyframes={camKeys} roomBounds={isOutdoor ? OUTDOOR_BOUNDS : INDOOR_BOUNDS} />

      {/* 1. Render Active Set or High-Impact 3D Macro Insert Cutaway */}
      {activeSet === 'macro_cash' ? <CashOnDeedMacro localFrame={f - F_MACRO_CASH} /> : null}
      {activeSet === 'macro_stamp' ? <ForeclosureStampMacro localFrame={f - F_MACRO_STAMP} /> : null}
      {activeSet === 'macro_calendar' ? <CalendarTearMacro localFrame={f - F_WAIT_CALENDAR} /> : null}
      {activeSet === 'macro_costs' ? <CostTowerMacro localFrame={f - F_MACRO_COSTS} /> : null}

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
          showCounterCheque={f >= F_MGR_PANIC && f < F_MACRO_COSTS}
        />
      ) : null}

      {/* 2. Mount Cast ONLY on Non-Macro Sets (zero floating props, all props bone-socketed!) */}
      {!isMacro ? (
        <>
          {/* Warren Nyerges */}
          {activeSet === 'florida_home' || (f >= S.quote_mgr1 && f < S.xray_wait) ? (
            <RiggedActor
              position={warren.position ?? [-0.65, 0, 0.65]}
              rotationY={warren.rotationY ?? 0.25}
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

          {/* Bank Courier with Red Foreclosure Notice LOCKED DIRECTLY INSIDE rightHandSlot (ZERO floating!) */}
          {showBankCourier ? (
            <RiggedActor
              position={judge.position ?? [0.45, 0, 0.85]}
              rotationY={judge.rotationY ?? -0.45}
              action={judge.action}
              fromAction={judge.fromAction}
              blend={judge.blend}
              localFrame={judge.localFrame}
              emotion="smug"
              palette={PALETTES.manager}
              headSlot={<HeadAddon kind="hat_cap" color="#7f1d1d" />}
              chestSlot={<ChestAddon kind="suit_tie" color="#5e232c" accent="#fbbf24" />}
              rightHandSlot={
                <mesh position={[0, 0.14, 0.06]} castShadow>
                  <boxGeometry args={[0.24, 0.32, 0.025]} />
                  <meshStandardMaterial color="#dc2626" roughness={0.48} />
                </mesh>
              }
            />
          ) : activeSet === 'courtroom' ? (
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

          {/* Lawyer Todd Allen */}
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

          {/* Bank Manager */}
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

          {/* Collier County Police Officer */}
          {activeSet === 'bank_street' ||
          (activeSet === 'bank_interior' && (f < S.setup || f >= S.quote_lawyer)) ? (
            <RiggedActor
              position={police.position ?? [0.0, 0, 1.0]}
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

          {/* Repo Mover using native prop_carry_box + chair cleanly gripped in front hands (face 100% clear!) */}
          {activeSet === 'bank_street' ||
          (activeSet === 'bank_interior' && (f < S.setup || f >= S.quote_lawyer)) ? (
            <RiggedActor
              position={mover.position ?? [-1.45, 0, 0.95]}
              rotationY={mover.rotationY ?? 0.3}
              action={mover.action}
              fromAction={mover.fromAction}
              blend={mover.blend}
              localFrame={mover.localFrame}
              emotion={mover.emotion}
              palette={PALETTES.mover}
              headSlot={<HeadAddon kind="hat_cap" color="#1f2937" />}
              carriedPropSlot={
                moverCarryingChair ? (
                  <group position={[0.28, -0.38, 0.08]} rotation={[0.15, 0, Math.PI / 2]} scale={0.55}><OfficeChair3D position={[0, 0, 0]} /></group>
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
