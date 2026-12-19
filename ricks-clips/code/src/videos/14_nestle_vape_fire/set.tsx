// v5.0 Clean Hybrid 3D + Documentary Explainer for 14_nestle_vape_fire
// Mr Luke Billings v Nestle UK Ltd (UK Employment Tribunal, March 2026 ruling)
import React from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import type { ExplainerBeat } from '../../engine/explainer';
import { DynamicActor, type CustomJoints } from '../../engine/chars_dynamic';
import { SplineCamera, HandEvidenceFolderProp } from '../../engine/world360';
import { isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import { CAST } from './cast';
import {
  CAMERA_KEYFRAMES,
  ROOM_BOUNDS,
  lukeSetupPos,
  evacWorkerPos,
  F_HOOK,
  F_HOOK_B,
  F_SETUP,
  F_ALARM_EVAC,
  F_CCTV_CHECK,
  F_DENIAL,
  F_HR_PIVOT,
  F_COMPARATOR,
  F_COMPARATOR_CUT,
  F_HR_QUOTE,
  F_TRIBUNAL_TURN,
  F_RULEBOOK_GAP,
  F_JUDGE_QUOTE,
  F_UNFAIR_BLAME,
  F_PAYOUT_MGX,
  F_PAYOFF,
  TOTAL,
  type Stage,
} from './stage';
import { FactoryFloorSet, HrRoomSet, UkTribunalSet } from './sets_14';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '14_nestle_vape_fire/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

const denialShakeJoints = (f: number): CustomJoints => {
  const s = Math.sin(f * 0.22);
  return {
    torsoRot: [0.02, 0, 0],
    headRot: [0.02, s * 0.24, 0],
    rShoulder: [-0.72, -0.24, -0.26],
    rElbow: [-0.52, 0, -0.10],
    lShoulder: [-0.72, 0.24, 0.26],
    lElbow: [-0.52, 0, 0.10],
  };
};

const slumpJoints = (t: number, f: number): CustomJoints => {
  const s = smooth(t);
  return {
    torsoRot: [0.15 * s + Math.sin(f * 0.08) * 0.02, 0, 0],
    headRot: [0.20 * s, 0, 0.03 * s],
    rShoulder: [-0.12, 0, -0.10],
    rElbow: [-0.28, 0, 0],
    lShoulder: [-0.12, 0, 0.10],
    lElbow: [-0.28, 0, 0],
  };
};

export const EXPLAINER_BEATS: ExplainerBeat[] = [
  // Compact top overlay inside hook
  {
    id: '01_hook_payout',
    startF: F_HOOK_B + 12,
    endF: F_SETUP,
    mode: 'overlay',
    theme: 'noir_amber',
    kind: 'stat_counter',
    kicker: 'UK TRIBUNAL ORDER',
    icon: 'assets/icons/gavel.svg',
    title: 'Nestle Ordered to Pay',
    from: 0,
    to: 27,
    prefix: 'Rs.',
    suffix: ' LAKH',
    label: 'Approx. £22,216 Payout',
    finishAt: 0.65,
  },
  // CUTAWAY #1 (6.43s): Warning vs Fired comparator
  {
    id: '07_comparator_split',
    startF: F_COMPARATOR_CUT,
    endF: F_HR_QUOTE,
    mode: 'cutaway',
    theme: 'editorial_dark',
    kind: 'split_contrast',
    kicker: 'SAME SAFETY BREACH',
    icon: 'assets/icons/alert.svg',
    title: 'Why Only Luke Was Fired',
    left: {
      heading: 'COLLEAGUE',
      value: 'WARNING',
      detail: 'Bag in fire-hose cabinet · Said sorry',
      accent: 'primary',
    },
    right: {
      heading: 'LUKE BILLINGS',
      value: 'FIRED',
      detail: 'Vaped in toilet · Refused to apologise',
      accent: 'danger',
    },
    verdict: 'NO APOLOGY ≠ GROSS MISCONDUCT',
  },
  // Compact top overlay: 50% contributory blame cut
  {
    id: '12_blame_cut_pill',
    startF: F_UNFAIR_BLAME + 40,
    endF: F_PAYOUT_MGX,
    mode: 'overlay',
    theme: 'paper_cream',
    kind: 'stat_counter',
    kicker: 'CONTRIBUTORY FAULT',
    icon: 'assets/icons/alert.svg',
    title: 'Tribunal Reduced Award',
    from: 0,
    to: 50,
    prefix: '-',
    suffix: '%',
    label: 'Equally to Blame',
    finishAt: 0.62,
  },
  // CUTAWAY #2 (8.20s): Before vs After 50% reduction
  {
    id: '13_payout_ratio',
    startF: F_PAYOUT_MGX,
    endF: F_PAYOFF,
    mode: 'cutaway',
    theme: 'blueprint_cyan',
    kind: 'ratio_compare',
    kicker: 'FINAL TRIBUNAL PAYOUT',
    icon: 'assets/icons/pound.svg',
    title: 'Even After 50% Cut',
    items: [
      { label: 'Pre-Reduction Award', value: 44433, display: '£44,433', accent: 'muted' },
      { label: 'Final Payout (50%)', value: 22216, display: '£22,216 (~Rs.27L)', accent: 'primary' },
    ],
    footnote: 'Unfair Dismissal Upheld · UK Employment Tribunal',
  },
];

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

export const SetBefore: React.FC<P> = ({ f }) => {
  const hrTalking = isSpeaking(SPEAKER_SPANS, 'hr_officer', f);
  const judgeTalking = isSpeaking(SPEAKER_SPANS, 'judge', f);

  return (
    <group>
      <ambientLight intensity={f >= F_TRIBUNAL_TURN && f < F_PAYOFF ? 0.78 : 0.60} color="#fff7ed" />
      <directionalLight position={[3.0, 5.4, 3.6]} intensity={f >= F_TRIBUNAL_TURN && f < F_PAYOFF ? 1.45 : 1.15} color={f < F_CCTV_CHECK ? '#e0f2fe' : '#fde68a'} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <directionalLight position={[-3.2, 3.2, 2.2]} intensity={0.48} color="#93c5fd" />

      <SplineCamera keyframes={CAMERA_KEYFRAMES} roomBounds={ROOM_BOUNDS} />

      {/* 01 HOOK (f0..f251) */}
      {f < F_SETUP && (
        <group>
          <FactoryFloorSet frame={f} alarmActive beltRunning={false} showVapor />
          <DynamicActor {...CAST.luke} position={[0.0, 0, 0.36]} rotationY={0.12} pose="idle" emotion="shocked" frame={f} />
        </group>
      )}

      {/* 02 SETUP (f252..f474): 11 yrs clean record */}
      {f >= F_SETUP && f < F_ALARM_EVAC && (
        <group>
          <FactoryFloorSet frame={f} alarmActive={false} beltRunning />
          <DynamicActor
            {...CAST.luke}
            position={lukeSetupPos(f)}
            rotationY={f < F_SETUP + 145 ? 0.35 : 0.04}
            pose={f < F_SETUP + 145 ? 'walk' : 'hold_paper_up'}
            emotion="neutral"
            frame={f}
          />
          <DynamicActor {...CAST.worker1} position={[1.45, 0, -0.15]} rotationY={-0.35} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 03 ALARM & EVAC (f475..f702) */}
      {f >= F_ALARM_EVAC && f < F_CCTV_CHECK && (
        <group>
          <FactoryFloorSet frame={f} alarmActive beltRunning={false} showVapor />
          <DynamicActor {...CAST.luke} position={[-0.55, 0, 0.32]} rotationY={0.22} pose="idle" emotion="scared" frame={f} />
          <DynamicActor {...CAST.worker1} position={evacWorkerPos(f, 0.15)} rotationY={1.1} pose="walk" emotion="scared" frame={f} />
          <DynamicActor {...CAST.worker2} position={evacWorkerPos(f, 0.85)} rotationY={1.1} pose="walk" emotion="scared" frame={f} />
        </group>
      )}

      {/* 04 CCTV CHECK (f703..f845) */}
      {f >= F_CCTV_CHECK && f < F_DENIAL && (
        <group>
          <HrRoomSet />
          <DynamicActor {...CAST.luke} position={[-0.68, 0, 0.45]} rotationY={0.42} pose="idle" emotion="shocked" frame={f} />
          <DynamicActor {...CAST.hr_officer} position={[0.68, 0, 0.45]} rotationY={-0.42} pose="point_accuse" emotion="angry" frame={f} />
        </group>
      )}

      {/* 05 DENIAL (f846..f1020) */}
      {f >= F_DENIAL && f < F_HR_PIVOT && (
        <group>
          <HrRoomSet />
          <DynamicActor {...CAST.luke} position={[-0.68, 0, 0.45]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} customJoints={denialShakeJoints(f)} />
          <DynamicActor {...CAST.hr_officer} position={[0.68, 0, 0.45]} rotationY={-0.42} pose="arms_crossed_proud" emotion="angry" frame={f} />
        </group>
      )}

      {/* 06 HR PIVOT (f1021..f1109) */}
      {f >= F_HR_PIVOT && f < F_COMPARATOR && (
        <group>
          <HrRoomSet showComparatorFile />
          <DynamicActor {...CAST.luke} position={[-0.68, 0, 0.45]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.hr_officer} position={[0.68, 0, 0.45]} rotationY={-0.42} pose="hold_paper_up" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 07 COMPARATOR lead-in + cutaway #1 */}
      {f >= F_COMPARATOR && f < F_HR_QUOTE && (
        <group>
          <HrRoomSet showComparatorFile />
          {f < F_COMPARATOR_CUT && (
            <>
              <DynamicActor {...CAST.luke} position={[-0.68, 0, 0.45]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} />
              <DynamicActor {...CAST.hr_officer} position={[0.68, 0, 0.45]} rotationY={-0.42} pose="hold_paper_up" emotion="happy" frame={f} />
            </>
          )}
        </group>
      )}

      {/* 08 HR OFFICER QUOTE (f1393..f1563) */}
      {f >= F_HR_QUOTE && f < F_TRIBUNAL_TURN && (
        <group>
          <HrRoomSet showComparatorFile />
          <DynamicActor {...CAST.luke} position={[-0.68, 0, 0.45]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.hr_officer} position={[0.68, 0, 0.45]} rotationY={-0.42} pose="point_accuse" talk={hrTalking} emotion="angry" frame={f} />
        </group>
      )}

      {/* 09 TRIBUNAL TURN (f1564..f1682) */}
      {f >= F_TRIBUNAL_TURN && f < F_RULEBOOK_GAP && (
        <group>
          <UkTribunalSet rulebookOpen={0.2} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.08} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.luke} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor {...CAST.hr_officer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 10 RULEBOOK GAP (f1683..f1833) */}
      {f >= F_RULEBOOK_GAP && f < F_JUDGE_QUOTE && (
        <group>
          <UkTribunalSet rulebookOpen={prog(f, F_RULEBOOK_GAP, F_JUDGE_QUOTE - 20)} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={-0.06} pose="inspect_magnifier" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.luke} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="hold_paper_up" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.hr_officer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="idle" emotion="shocked" frame={f} />
        </group>
      )}

      {/* 11 JUDGE QUOTE + GAVEL SLAM (f1834..f1998) */}
      {f >= F_JUDGE_QUOTE && f < F_UNFAIR_BLAME && (
        <group>
          <UkTribunalSet rulebookOpen={1} gavelDrop={prog(f, F_JUDGE_QUOTE + 80, F_JUDGE_QUOTE + 115)} />
          <DynamicActor
            {...CAST.judge}
            position={[0, 0.56, -1.25]}
            rotationY={0.08}
            pose="gavel_slam"
            poseProgress={prog(f, F_JUDGE_QUOTE + 70, F_JUDGE_QUOTE + 120)}
            talk={judgeTalking}
            emotion="angry"
            frame={f}
          />
          <DynamicActor {...CAST.luke} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="arms_crossed_proud" emotion="happy" frame={f} />
          <DynamicActor {...CAST.hr_officer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="idle" emotion="shocked" frame={f} customJoints={slumpJoints(prog(f, F_JUDGE_QUOTE + 75, F_UNFAIR_BLAME) * 0.5, f)} />
        </group>
      )}

      {/* 12 UNFAIR DISMISSAL + 50% BLAME CUT (f1999..f2262) */}
      {f >= F_UNFAIR_BLAME && f < F_PAYOUT_MGX && (
        <group>
          <UkTribunalSet rulebookOpen={1} gavelDrop={1} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.06} pose="hold_paper_up" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.luke} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} customJoints={slumpJoints(0.25, f)} />
          <DynamicActor {...CAST.hr_officer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="idle" emotion="sad" frame={f} customJoints={slumpJoints(0.85, f)} />
        </group>
      )}

      {/* 13 PAYOUT MGX cutaway #2 background */}
      {f >= F_PAYOUT_MGX && f < F_PAYOFF && (
        <UkTribunalSet rulebookOpen={1} gavelDrop={1} />
      )}

      {/* 14 PAYOFF MATCH-CUT BACK TO QUIET FACTORY (f2509..TOTAL) */}
      {f >= F_PAYOFF && f <= TOTAL && (
        <group>
          <FactoryFloorSet frame={f} alarmActive={false} beltRunning={false} showRulebook />
          <DynamicActor {...CAST.luke} position={[-0.08, 0, 0.36]} rotationY={0.12} pose="arms_crossed_proud" emotion="happy" frame={f} />
        </group>
      )}
    </group>
  );
};
