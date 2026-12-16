// v3.0 Set for 08_bank_foreclosure: Enclosed 360 WorldShell + CounterStation + DeskStation + 9:16-Safe SignBoard + Tangible Proof Props + Unobstructed SplineCamera.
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
  WorldShell,
  CounterStation,
  DeskStation,
  SignBoard,
  SplineCamera,
  buildCameraIntent,
  type CameraKeyframe,
  type RoomBounds,
} from '../../engine/world360';
import { PALETTES } from './cast';
import { LAWYER_BEATS, MANAGER_BEATS, MOVER_BEATS, type Stage } from './stage';
import { SHOT_START as S } from './timeline';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '08_bank_foreclosure/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

const ROOM_BOUNDS: RoomBounds = {
  minX: -5.2,
  maxX: 5.2,
  minY: 0.45,
  maxY: 4.1,
  minZ: -4.2,
  maxZ: 5.2,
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
  return { pos: b.position ?? ([-1.35, 0, 0.95] as [number, number, number]), facingY: b.rotationY ?? 0.35 };
};

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

export const SetBefore: React.FC<P> = ({ f }) => {
  const lawyer = seqRigged(f, LAWYER_BEATS);
  const manager = seqRigged(f, MANAGER_BEATS);
  const mover = seqRigged(f, MOVER_BEATS);

  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      ...buildCameraIntent({
        intent: 'HOOK_ORBIT_PULLBACK',
        triggerFrame: 0,
        durationFrames: S.bridge - 4,
        target: [0, 1.32, 0.4],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'PROP_MACRO_CU',
        triggerFrame: S.bridge,
        durationFrames: S.setup - S.bridge - 4,
        target: [0, 1.38, -1.28],
        getActorPose: getManagerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'CONTEXT_HIGH_WIDE',
        triggerFrame: S.setup,
        durationFrames: S.quote_mgr1 - S.setup - 4,
        target: [-1.45, 1.32, 0.95],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      // Lateral OTS outside Lawyer's shoulder (zero foreground head blocking Manager)
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_mgr1,
        durationFrames: S.xray_wait - S.quote_mgr1 - 4,
        target: [0, 1.36, -1.28],
        getActorPose: getManagerPose,
        side: 'right',
        cut: true,
      }),
      // Unobstructed lateral X-ray hold on Lawyer + in-world wall ledger (zero Manager head blocking!)
      ...buildCameraIntent({
        intent: 'INWORLD_XRAY_HOLD',
        triggerFrame: S.xray_wait,
        durationFrames: S.twist_raid - S.xray_wait - 4,
        target: [-0.95, 1.45, 0.85],
        getActorPose: getLawyerPose,
        side: 'left',
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'TWIST_CU_TO_PULLBACK',
        triggerFrame: S.twist_raid,
        durationFrames: S.quote_lawyer - S.twist_raid - 4,
        target: [0.15, 1.32, 0.32],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      // Lateral OTS on Lawyer slamming seizure order (outside Manager's shoulder)
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_lawyer,
        durationFrames: S.quote_mgr2 - S.quote_lawyer - 4,
        target: [0.15, 1.35, 0.32],
        getActorPose: getLawyerPose,
        side: 'left',
        cut: true,
      }),
      // Beat 8a: Show Mover actually lifting & carrying bank box ("workers ne computer aur kursiyan uthana shuru kiya")
      ...buildCameraIntent({
        intent: 'HOOK_ORBIT_PULLBACK',
        triggerFrame: S.quote_mgr2,
        durationFrames: 2135 - S.quote_mgr2 - 3,
        target: [-1.2, 1.25, 1.4],
        getActorPose: getMoverPose,
        cut: true,
      }),
      // Beat 8b: Unobstructed lateral CU on panicked Manager ("ruko main abhi cheque likhta hoon")
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: 2135,
        durationFrames: S.ending - 2135 - 4,
        target: [0, 1.36, -1.28],
        getActorPose: getManagerPose,
        side: 'right',
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'KARMIC_CALM_ENDING',
        triggerFrame: S.ending,
        durationFrames: 460,
        target: [0, 1.34, 0.45],
        getActorPose: getLawyerPose,
        cut: true,
      }),
    ],
    []
  );

  const showMover = f < S.setup || f >= S.twist_raid;
  const lawyerProp = f >= S.ending ? 'money_stack' : 'notepad';
  const managerProp =
    f >= S.quote_mgr2 && f < S.ending ? 'notepad' : f >= S.quote_mgr1 && f < S.xray_wait ? 'stamp' : null;

  // Dynamic 9:16-safe SignBoard state
  const signState =
    f >= S.ending
      ? { title: 'SETTLED IN 1 HOUR', subtitle: '$5,772 PAID', bg: '#0d2b1d', accent: '#34d399' }
      : f >= S.twist_raid
      ? { title: 'COURT SEIZURE ORDER', subtitle: 'SEIZE ASSETS', bg: '#331116', accent: '#fbbf24' }
      : f >= S.xray_wait
      ? { title: 'COURT ORDER: $2,534', subtitle: '5 MO: $0 PAID', bg: '#261419', accent: '#f87171' }
      : { title: 'FLORIDA BANK', subtitle: 'LOAN DESK', bg: '#121926', accent: '#c99b44' };

  return (
    <>
      <WorldShell preset="street_office" wallColor="#d6dae2" floorColor="#494d57" accentColor="#6e563b" />
      <SplineCamera keyframes={camKeys} roomBounds={ROOM_BOUNDS} />

      {/* Universal 9:16-Safe SignBoard (clamped <= 1.68m, zero edge cropping) */}
      <SignBoard
        position={[0, 2.25, -3.55]}
        width={1.68}
        height={0.78}
        title={signState.title}
        subtitle={signState.subtitle}
        bgColor={signState.bg}
        accentColor={signState.accent}
      />

      {/* Tangible In-World Proof Card on Desk during Setup (CASH PAID -> FORECLOSURE NOTICE) */}
      {f >= S.setup && f < S.quote_mgr1 ? (
        <SignBoard
          position={[-2.45, 1.26, 0.25]}
          rotation={[0, 0.35, 0]}
          width={0.95}
          height={0.46}
          title={f < S.setup + 240 ? 'WARREN HOUSE DEED' : 'BANK NOTICE'}
          subtitle={f < S.setup + 240 ? '100% CASH • $0 LOAN' : 'FORECLOSURE!'}
          bgColor={f < S.setup + 240 ? '#0f291e' : '#3a1116'}
          accentColor={f < S.setup + 240 ? '#34d399' : '#f87171'}
        />
      ) : null}

      {/* Locked Bank CounterStation & Office DeskStation */}
      <CounterStation position={[0, 0, -0.6]} rotationY={0} woodColor="#3b2b22" accentColor="#c99b44" />
      <DeskStation position={[-2.6, 0, -0.2]} rotationY={0.35} woodColor="#5c3d24" screenGlow="#7dd3fc" />

      {/* Lawyer Todd Allen (Protagonist) */}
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
        rightHandSlot={<HandProp kind={lawyerProp} />}
      />

      {/* Bank Manager (Antagonist) */}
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
        rightHandSlot={managerProp ? <HandProp kind={managerProp} /> : undefined}
      />

      {/* Repo Mover carrying bank furniture box in clean lateral lane */}
      {showMover ? (
        <RiggedActor
          position={mover.position ?? [-1.35, 0, 0.95]}
          rotationY={mover.rotationY ?? 0.35}
          action={mover.action}
          fromAction={mover.fromAction}
          blend={mover.blend}
          localFrame={mover.localFrame}
          emotion={mover.emotion}
          palette={PALETTES.mover}
          headSlot={<HeadAddon kind="hat_cap" color="#1f2937" />}
        />
      ) : null}
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
