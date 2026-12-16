// v3.0 Set for 08_bank_foreclosure: 360 WorldShell (street_office) + CounterStation + DeskStation + In-World 3D Ledger + Live-Tracking SplineCamera.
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
  DustMotes,
  CounterStation,
  DeskStation,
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
  bed: null,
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
  return { pos: b.position ?? ([0, 0, 0.32] as [number, number, number]), facingY: b.rotationY ?? Math.PI };
};

const getManagerPose = (frame: number) => {
  const b = seqRigged(frame, MANAGER_BEATS);
  return { pos: b.position ?? ([0, 0, -1.28] as [number, number, number]), facingY: b.rotationY ?? 0 };
};

/** In-world 3D architectural brass-framed Bank Ledger Screen mounted on back wall (NO void cutaway!) */
const BankWallLedger: React.FC<{ f: number }> = ({ f }) => {
  const phase =
    f >= S.ending ? 'paid' : f >= S.twist_raid ? 'seize' : f >= S.xray_wait ? 'unpaid' : 'bank';

  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = phase === 'paid' ? '#0d2b1d' : phase === 'seize' ? '#331116' : '#121926';
    ctx.fillRect(0, 0, 640, 256);
    ctx.strokeStyle = phase === 'paid' ? '#38d399' : phase === 'seize' ? '#ef4444' : '#c99b44';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 620, 236);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e5e7eb';
    ctx.font = 'bold 28px sans-serif';
    if (phase === 'bank') {
      ctx.fillText('FIRST FLORIDA BANK BRANCH', 320, 95);
      ctx.fillStyle = '#c99b44';
      ctx.font = 'bold 42px sans-serif';
      ctx.fillText('FORECLOSURE DESK', 320, 165);
    } else if (phase === 'unpaid') {
      ctx.fillText('COURT ORDER: $2,534 FEES', 320, 82);
      ctx.fillStyle = '#f87171';
      ctx.font = 'bold 58px sans-serif';
      ctx.fillText('5 MONTHS: $0 PAID', 320, 165);
    } else if (phase === 'seize') {
      ctx.fillText('WRIT OF EXECUTION ACTIVE', 320, 86);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 52px sans-serif';
      ctx.fillText('SEIZE BANK ASSETS', 320, 168);
    } else {
      ctx.fillText('SETTLED IN 1 HOUR', 320, 84);
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 62px sans-serif';
      ctx.fillText('$5,772 PAID', 320, 170);
    }

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [phase]);

  return (
    <group position={[0, 2.35, -3.45]}>
      <mesh castShadow>
        <boxGeometry args={[2.9, 1.24, 0.08]} />
        <meshStandardMaterial color="#2a241d" roughness={0.45} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[2.76, 1.1]} />
        <meshStandardMaterial map={tex} emissive="#ffffff" emissiveMap={tex} emissiveIntensity={0.35} roughness={0.35} />
      </mesh>
    </group>
  );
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
        target: [-1.4, 1.32, 0.9],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_mgr1,
        durationFrames: S.xray_wait - S.quote_mgr1 - 4,
        target: [0, 1.36, -1.28],
        getActorPose: getManagerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'INWORLD_XRAY_HOLD',
        triggerFrame: S.xray_wait,
        durationFrames: S.twist_raid - S.xray_wait - 4,
        target: [-0.4, 1.65, -0.8],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'TWIST_CU_TO_PULLBACK',
        triggerFrame: S.twist_raid,
        durationFrames: S.quote_lawyer - S.twist_raid - 4,
        target: [0, 1.32, 0.3],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_lawyer,
        durationFrames: S.quote_mgr2 - S.quote_lawyer - 4,
        target: [0, 1.35, 0.3],
        getActorPose: getLawyerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote_mgr2,
        durationFrames: S.ending - S.quote_mgr2 - 4,
        target: [0, 1.36, -1.28],
        getActorPose: getManagerPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'KARMIC_CALM_ENDING',
        triggerFrame: S.ending,
        durationFrames: 460,
        target: [0, 1.34, 0.2],
        getActorPose: getLawyerPose,
        cut: true,
      }),
    ],
    []
  );

  const showMover = f < S.setup || f >= S.twist_raid;
  const lawyerProp = f >= S.ending ? 'money_stack' : 'notepad';
  const managerProp = f >= S.quote_mgr2 && f < S.ending ? 'notepad' : f >= S.quote_mgr1 && f < S.xray_wait ? 'stamp' : null;

  return (
    <>
      <WorldShell preset="street_office" />
      <DustMotes count={42} bounds={[8, 4, 8]} />
      <SplineCamera keyframes={camKeys} roomBounds={ROOM_BOUNDS} />
      <BankWallLedger f={f} />

      {/* Locked Bank CounterStation: Manager behind counter (-Z = -1.28), Lawyer in front (+Z = 0.25+) */}
      <CounterStation position={[0, 0, -0.6]} rotationY={0} woodColor="#3b2b22" accentColor="#c99b44" />

      {/* Locked Bank Office DeskStation on left */}
      <DeskStation position={[-2.6, 0, -0.2]} rotationY={0.35} woodColor="#5c3d24" screenGlow="#7dd3fc" />

      {/* Lawyer Todd Allen (Protagonist) */}
      <RiggedActor
        position={lawyer.position ?? [0, 0, 0.32]}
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

      {/* Repo Mover carrying bank furniture box */}
      {showMover ? (
        <RiggedActor
          position={mover.position ?? [-1.5, 0, 0.9]}
          rotationY={mover.rotationY ?? 0.4}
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
