// v5.0 Clean Hybrid 3D + Documentary Explainer for 12_waiter_nicely_v5
// Uses distinct bodyBuild/headScale silhouettes + choreo-director customJoints FK curves + Poly Haven PBR + Iconify SVGs.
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
  asifWalkPos,
  asifExitPos,
  F_HOOK_A,
  F_HOOK_B,
  F_HOOK_C,
  F_HOOK_C_CUT,
  F_SETUP_A,
  F_SETUP_B,
  F_SETUP_C,
  F_NO_RECORDS,
  F_HOLIDAY_A,
  F_HOLIDAY_B,
  F_DISHES_A,
  F_DISHES_B,
  F_SHOUT,
  F_WAITER_A,
  F_WAITER_B,
  F_MANAGER_A,
  F_MANAGER_B,
  F_TAUNT,
  F_EXIT_A,
  F_EXIT_B,
  F_LIE_A,
  F_LIE_B,
  F_JUDGE_A,
  F_JUDGE_B,
  F_JUDGE_C,
  F_JUDGE_D,
  F_PEN_A,
  F_PEN_B,
  F_PEN_C,
  F_PEN_D,
  F_PEN_E,
  F_PEN_F,
  F_TOTAL_A,
  F_TOTAL_B,
  F_END_A,
  F_END_B,
  TOTAL,
  type Stage,
} from './stage';
import {
  KitchenPassSet,
  IndiaGateFacadeSet,
  EmptyBinderDeskSet,
  ScottishTribunalCourtSet,
  AlleyExitDoorSet,
  FinalSealDeskSet,
  LonePlateEndingSet,
  CurryPlateStack,
} from './sets_12';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '12_waiter_nicely/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

// Reusable script-locked FK choreography curves (zero robotic loops / zero treadmill legs!)
const wipePassJoints = (f: number): CustomJoints => {
  const sweep = Math.sin(f * 0.14);
  return {
    torsoRot: [0.14 + sweep * 0.03, sweep * 0.09, 0],
    headRot: [0.18, sweep * 0.08, 0],
    rShoulder: [-0.88, -0.18 + sweep * 0.28, -0.12],
    rElbow: [-0.62 - sweep * 0.18, 0, 0],
    lShoulder: [-0.45, 0.22, 0.18],
    lElbow: [-0.72, 0, 0],
  };
};

const stirPotJoints = (f: number, phaseOffset: number): CustomJoints => {
  const a = f * 0.18 + phaseOffset;
  return {
    torsoRot: [0.10, Math.sin(a) * 0.05, 0],
    headRot: [0.16, Math.cos(a) * 0.05, 0],
    rShoulder: [-0.92 + Math.sin(a) * 0.12, -0.15 + Math.cos(a) * 0.20, -0.14],
    rElbow: [-0.78 + Math.cos(a) * 0.14, 0, 0],
    lShoulder: [-0.55, 0.16, 0.18],
    lElbow: [-0.65, 0, 0],
  };
};

const calmOpenPalmJoints = (f: number): CustomJoints => {
  const breath = Math.sin(f * 0.09);
  return {
    torsoRot: [0.02 + breath * 0.02, 0.05, 0],
    headRot: [0.04 + breath * 0.03, -0.04, 0.03],
    rShoulder: [-0.96 + breath * 0.04, -0.26, -0.24],
    rElbow: [-0.48, 0, -0.10],
    lShoulder: [-0.74 + breath * 0.03, 0.22, 0.28],
    lElbow: [-0.54, 0, 0.08],
  };
};

const dismissiveFlickJoints = (t: number): CustomJoints => {
  const s = smooth(t);
  return {
    torsoRot: [-0.04, -0.14 * s, 0],
    headRot: [0.02, Math.sin(s * Math.PI * 2) * 0.22, -0.06 * s],
    rShoulder: [-0.82 - s * 0.18, -0.18 + s * 0.42, -0.28 * s],
    rElbow: [-0.68 + s * 0.38, 0, 0],
    lShoulder: [-0.42, 0.28, 0.22],
    lElbow: [-1.05, 0, 0],
  };
};

const foldApronJoints = (t: number): CustomJoints => {
  const s = Math.sin(smooth(t) * Math.PI);
  return {
    torsoRot: [0.10 + s * 0.12, 0, 0],
    headRot: [0.22 + s * 0.08, 0, 0],
    lShoulder: [-0.78 - s * 0.22, 0.24, 0.18],
    lElbow: [-0.95 + s * 0.20, 0, 0],
    rShoulder: [-0.78 - s * 0.22, -0.24, -0.18],
    rElbow: [-0.95 + s * 0.20, 0, 0],
  };
};

const skepticalJudgeJoints = (f: number): CustomJoints => ({
  torsoRot: [0.06, Math.sin(f * 0.04) * 0.04, 0],
  headRot: [0.08, -0.12 + Math.sin(f * 0.05) * 0.08, -0.08],
  rShoulder: [-0.42, -0.14, -0.16],
  rElbow: [-0.92, 0, 0],
  lShoulder: [-0.48, 0.16, 0.18],
  lElbow: [-0.88, 0, 0],
});

const progressiveSlumpJoints = (t: number, f: number): CustomJoints => {
  const s = smooth(t);
  return {
    pelvisY: 0.72 - s * 0.08,
    torsoRot: [0.08 + s * 0.22, 0, Math.sin(f * 0.05) * 0.02],
    headRot: [0.10 + s * 0.30, Math.sin(f * 0.06) * 0.06, 0.05 * s],
    lShoulder: [0.08 + s * 0.08, 0, 0.14],
    lElbow: [-0.22, 0, 0],
    rShoulder: [0.08 + s * 0.08, 0, -0.14],
    rElbow: [-0.22, 0, 0],
  };
};

export const EXPLAINER_BEATS: readonly ExplainerBeat[] = [
  {
    id: '01c_hook_bill',
    startF: F_HOOK_C_CUT,
    endF: F_SETUP_A,
    mode: 'cutaway',
    theme: 'noir_amber',
    kind: 'stat_counter',
    kicker: 'COST OF ANGER',
    icon: 'assets/icons/pound.svg',
    title: 'One Polite Line',
    from: 0,
    to: 7185,
    prefix: '£',
    label: 'Ordered by UK Tribunal',
    sublabel: 'Plus 46p exact pence',
    finishAt: 0.62,
  },
  {
    id: '02c_setup_three_years',
    startF: F_SETUP_C,
    endF: F_NO_RECORDS,
    mode: 'overlay',
    theme: 'paper_cream',
    kind: 'timeline_span',
    kicker: 'DUNBLANE · SCOTLAND',
    icon: 'assets/icons/calendar.svg',
    title: 'Almost 3 Years On Shift',
    startLabel: 'DEC 2022',
    endLabel: 'AUG 2025',
    markers: [
      { position: 0.08, tag: 'Joined Waiter', detail: 'Part-time shifts', accent: 'secondary' },
      { position: 0.50, tag: '~3 Years Worked', detail: 'No written terms', accent: 'primary' },
      { position: 0.90, tag: 'Records: ???', detail: 'Nothing on file', accent: 'danger' },
    ],
  },
  {
    id: '11b_court_lie_split',
    startF: F_LIE_B,
    endF: F_JUDGE_A,
    mode: 'overlay',
    theme: 'editorial_dark',
    kind: 'split_contrast',
    kicker: 'TRIBUNAL CLAIM',
    icon: 'assets/icons/alert.svg',
    title: 'Boss Claim vs Reality',
    left: { heading: "Boss's Claim", value: 'Walked Out', detail: 'Denied firing', accent: 'danger' },
    right: { heading: 'Actual Event', value: 'Fired', detail: '"You have to go!"', accent: 'primary' },
    verdict: 'JUDGE VERDICT: LIE EXPOSED',
  },
  {
    id: '12c_three_failures',
    startF: F_JUDGE_C,
    endF: F_JUDGE_D,
    mode: 'cutaway',
    theme: 'blueprint_cyan',
    kind: 'step_flow',
    kicker: 'AUDIT FINDINGS',
    icon: 'assets/icons/gavel.svg',
    title: '3 Hidden Breaches',
    nodes: [
      { title: 'No Written Contract', detail: 'Illegal failure to issue terms', accent: 'danger' },
      { title: 'No Itemised Payslips', detail: 'Zero formal pay records', accent: 'danger' },
      { title: 'Unpaid Holiday Leave', detail: 'Accrued days withheld', accent: 'danger' },
    ],
    connectors: ['PLUS', 'PLUS'],
  },
  {
    id: '13b_penalty_holiday',
    startF: F_PEN_B,
    endF: F_PEN_C,
    mode: 'overlay',
    theme: 'paper_cream',
    kind: 'stat_counter',
    kicker: 'PENALTY 1 OF 5',
    icon: 'assets/icons/pound.svg',
    title: 'Unpaid Holiday Pay',
    from: 0,
    to: 2718.66,
    decimals: 2,
    prefix: '£',
    label: 'Largest Single Award (38%)',
    finishAt: 0.72,
  },
  {
    id: '13c_penalty_comp',
    startF: F_PEN_C,
    endF: F_PEN_D,
    mode: 'overlay',
    theme: 'noir_amber',
    kind: 'ratio_compare',
    kicker: 'PENALTY 2 OF 5',
    icon: 'assets/icons/pound.svg',
    title: 'Compensatory Award',
    items: [
      { label: 'Holiday Pay', value: 2718.66, display: '£2,718.66', accent: 'primary' },
      { label: 'Compensatory', value: 2269.00, display: '£2,269.00', accent: 'danger' },
    ],
    footnote: 'Subtotal: £4,987.66 (2 of 5)',
  },
  {
    id: '13d_penalty_nocontract',
    startF: F_PEN_D,
    endF: F_PEN_E,
    mode: 'overlay',
    theme: 'blueprint_cyan',
    kind: 'stat_counter',
    kicker: 'PENALTY 3 OF 5',
    icon: 'assets/icons/file-x.svg',
    title: 'No Written Contract',
    from: 0,
    to: 976.80,
    decimals: 2,
    prefix: '£',
    label: '4 Weeks Statutory Pay',
    finishAt: 0.74,
  },
  {
    id: '13e_penalty_basic',
    startF: F_PEN_E,
    endF: F_PEN_F,
    mode: 'overlay',
    theme: 'editorial_dark',
    kind: 'ratio_compare',
    kicker: 'PENALTY 4 OF 5',
    icon: 'assets/icons/pound.svg',
    title: 'Basic Award Locked',
    items: [
      { label: 'Holiday Pay', value: 2718.66, display: '£2,718.66', accent: 'muted' },
      { label: 'Compensatory', value: 2269.00, display: '£2,269.00', accent: 'muted' },
      { label: 'No Contract', value: 976.80, display: '£976.80', accent: 'muted' },
      { label: 'Basic Award', value: 732.60, display: '£732.60', accent: 'primary' },
    ],
    footnote: 'Subtotal: £6,697.06 (4 of 5)',
  },
  {
    id: '13f_penalty_notice',
    startF: F_PEN_F,
    endF: F_TOTAL_A,
    mode: 'overlay',
    theme: 'paper_cream',
    kind: 'ratio_compare',
    kicker: 'PENALTY 5 OF 5',
    icon: 'assets/icons/gavel.svg',
    title: 'All 5 Tribunal Orders',
    items: [
      { label: 'Holiday Pay', value: 2718.66, display: '£2,718.66', accent: 'primary' },
      { label: 'Compensatory', value: 2269.00, display: '£2,269.00', accent: 'danger' },
      { label: 'No Contract', value: 976.80, display: '£976.80', accent: 'secondary' },
      { label: 'Basic Award', value: 732.60, display: '£732.60', accent: 'secondary' },
      { label: 'Notice Pay', value: 488.40, display: '£488.40', accent: 'primary' },
    ],
    footnote: 'Exact pence included (+£2.46)',
  },
  {
    id: '14a_total_counter',
    startF: F_TOTAL_A,
    endF: F_TOTAL_B,
    mode: 'cutaway',
    theme: 'noir_amber',
    kind: 'stat_counter',
    kicker: 'FINAL TRIBUNAL ORDER',
    icon: 'assets/icons/gavel.svg',
    title: 'Mr A Abbas v RSA Leisure',
    from: 0,
    to: 7185.46,
    decimals: 2,
    prefix: '£',
    label: 'Awarded In Full',
    sublabel: 'Employment Tribunal · Dunblane',
    delta: '£7,185.46',
    finishAt: 0.70,
  },
];

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

export const SetBefore: React.FC<P> = ({ f }) => {
  const abbasTalking = isSpeaking(SPEAKER_SPANS, 'abbas', f);
  const singhTalking = isSpeaking(SPEAKER_SPANS, 'singh', f);
  const cookFrozen = f >= 966; // Exact snap-freeze on 32.20s los_punch counter slam!

  return (
    <group>
      <ambientLight intensity={0.72} color="#fff7ed" />
      <directionalLight position={[3.0, 5.2, 3.6]} intensity={1.45} color="#fde68a" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <directionalLight position={[-3.2, 3.2, 2.2]} intensity={0.55} color="#93c5fd" />

      <SplineCamera keyframes={CAMERA_KEYFRAMES} roomBounds={ROOM_BOUNDS} />

      {/* 01 HOOK (f0..f190): slim waiter grounded carrying vs stout angry boss slamming steel pass */}
      {f < F_HOOK_C_CUT && (
        <group>
          <KitchenPassSet
            frame={f}
            plateWobble={f < F_HOOK_B ? Math.sin(f * 0.45) * (1 - prog(f, 0, F_HOOK_B)) : 0}
          />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.42, 0, 0.38]}
            rotationY={0.35}
            pose={f < F_HOOK_B ? 'carry_lift' : 'hand_over_give'}
            poseProgress={f < F_HOOK_B ? prog(f, 0, F_HOOK_B) : 0.35}
            emotion="neutral"
            frame={f}
            customJoints={f >= F_HOOK_B ? calmOpenPalmJoints(f) : undefined}
          />
          <DynamicActor
            {...CAST.singh}
            position={[0.46, 0, 0.32]}
            rotationY={-0.42}
            pose={f < F_HOOK_B ? 'point_accuse' : 'slam_desk'}
            poseProgress={prog(f, F_HOOK_B, F_HOOK_C)}
            emotion="angry"
            frame={f}
          />
        </group>
      )}

      {/* 02a EXTERIOR (f283..f374): real forward walk across Poly Haven cobbled street */}
      {f >= F_SETUP_A && f < F_SETUP_B && (() => {
        const p = prog(f, F_SETUP_A, F_SETUP_B);
        return (
          <group>
            <IndiaGateFacadeSet />
            <DynamicActor
              {...CAST.abbas}
              position={[-0.45 + p * 0.62, 0, -0.95 + p * 1.15]}
              rotationY={0.44}
              pose="walk"
              emotion="neutral"
              frame={f}
            />
          </group>
        );
      })()}

      {/* 02b-02c ASIF WIPING STEEL PASS (FK sweeping wipe arc!) */}
      {f >= F_SETUP_B && f < F_NO_RECORDS && (
        <group>
          <KitchenPassSet frame={f} />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.15, 0, 0.32]}
            rotationY={0.22}
            pose="idle"
            emotion="happy"
            frame={f}
            customJoints={wipePassJoints(f)}
          />
        </group>
      )}

      {/* 03 EMPTY BINDER (f502..f602) */}
      {f >= F_NO_RECORDS && f < F_HOLIDAY_A && (
        <EmptyBinderDeskSet progress={prog(f, F_NO_RECORDS, F_HOLIDAY_A)} />
      )}

      {/* 04 HOLIDAY ASK & DISMISSIVE FLICK (f602..f750) */}
      {f >= F_HOLIDAY_A && f < F_DISHES_A && (
        <group>
          <KitchenPassSet frame={f} doorOpen={f >= F_HOLIDAY_B ? prog(f, F_HOLIDAY_B, F_DISHES_A) : 0} />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.45, 0, 0.35]}
            rotationY={0.42}
            pose="hand_over_give"
            poseProgress={f < F_HOLIDAY_B ? prog(f, F_HOLIDAY_A, F_HOLIDAY_B) : 0.85}
            emotion={f >= F_HOLIDAY_B ? 'sad' : 'neutral'}
            frame={f}
            rightHandProp={<HandEvidenceFolderProp />}
          />
          <DynamicActor
            {...CAST.singh}
            position={[0.48, 0, 0.30]}
            rotationY={-0.46}
            pose={f < F_HOLIDAY_B ? 'arms_crossed_proud' : 'point_accuse'}
            emotion={f < F_HOLIDAY_B ? 'smug' : 'angry'}
            frame={f}
            customJoints={f >= F_HOLIDAY_B ? dismissiveFlickJoints(prog(f, F_HOLIDAY_B, F_DISHES_A)) : undefined}
          />
        </group>
      )}

      {/* 05 DISHES SHIFT + SHADOW AMBUSH (f750..f946) */}
      {f >= F_DISHES_A && f < F_SHOUT && (
        <group>
          <KitchenPassSet
            frame={f}
            doorOpen={1 - prog(f, F_DISHES_A, F_DISHES_A + 45)}
            shadowAdvance={f >= F_DISHES_B + 55 ? prog(f, F_DISHES_B + 55, F_SHOUT) : 0}
          />
          {(() => {
            const pPos: [number, number, number] = f < F_DISHES_B ? asifWalkPos(f) : [-0.24, 0, 0.36];
            return (
              <>
                <DynamicActor
                  {...CAST.abbas}
                  position={pPos}
                  rotationY={f < F_DISHES_B ? 0.55 : 0.25}
                  pose={f < F_DISHES_B ? 'walk' : 'carry_lift'}
                  emotion="neutral"
                  frame={f}
                />
                <CurryPlateStack position={[pPos[0] + 0.14, 0.94, pPos[2] + 0.34]} count={3} dirty />
              </>
            );
          })()}
        </group>
      )}

      {/* 06 MANAGER SHOUT: Cooks actively STIR pots via FK -> snap-freeze shocked on exact 32.20s slam! */}
      {f >= F_SHOUT && f < F_WAITER_A && (
        <group>
          <KitchenPassSet frame={f} plateWobble={cookFrozen ? Math.max(0, 1 - (f - 966) / 28) * Math.sin(f * 0.8) : 0} />
          <DynamicActor
            {...CAST.cook1}
            position={[-0.95, 0, -1.15]}
            rotationY={0.35}
            pose="idle"
            emotion={cookFrozen ? 'shocked' : 'neutral'}
            frame={f}
            customJoints={cookFrozen ? undefined : stirPotJoints(f, 0)}
          />
          <DynamicActor
            {...CAST.cook2}
            position={[1.05, 0, -1.15]}
            rotationY={-0.35}
            pose="idle"
            emotion={cookFrozen ? 'shocked' : 'neutral'}
            frame={f}
            customJoints={cookFrozen ? undefined : stirPotJoints(f, 1.8)}
          />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.36, 0, 0.35]}
            rotationY={0.38}
            pose="idle"
            emotion={cookFrozen ? 'shocked' : 'neutral'}
            frame={f}
          />
          <DynamicActor
            {...CAST.singh}
            position={[0.42, 0, 0.30]}
            rotationY={-0.44}
            pose={cookFrozen ? 'point_accuse' : 'slam_desk'}
            poseProgress={prog(f, F_SHOUT, 975)}
            emotion="angry"
            frame={f}
          />
        </group>
      )}

      {/* 07 WAITER CALM QUOTE (expressive open-palm FK gesture + lip-sync!) */}
      {f >= F_WAITER_A && f < F_MANAGER_A && (
        <group>
          <KitchenPassSet frame={f} />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.32, 0, 0.35]}
            rotationY={0.34}
            pose="idle"
            emotion="neutral"
            frame={f}
            talk={abbasTalking}
            customJoints={calmOpenPalmJoints(f)}
          />
          <DynamicActor
            {...CAST.singh}
            position={[0.48, 0, 0.30]}
            rotationY={-0.46}
            pose="arms_crossed_proud"
            emotion="angry"
            frame={f}
          />
        </group>
      )}

      {/* 08 MANAGER EXPLODES + "YOU HAVE TO GO!" (one-shot palm slam synced to 38.93s -> DOLLY_ZOOM_VERTIGO!) */}
      {f >= F_MANAGER_A && f < F_TAUNT && (
        <group>
          <KitchenPassSet frame={f} plateWobble={Math.sin(f * 0.7) * 0.85} />
          <DynamicActor
            {...CAST.singh}
            position={[0.22, 0, 0.30]}
            rotationY={-0.32}
            pose={f < F_MANAGER_B ? 'slam_desk' : 'point_accuse'}
            poseProgress={prog(f, F_MANAGER_A, F_MANAGER_B)}
            emotion="angry"
            frame={f}
            talk={singhTalking}
            customJoints={
              f >= F_MANAGER_B
                ? {
                    torsoRot: [0.20, -0.06, 0],
                    headRot: [-0.04, 0.05, 0],
                    rShoulder: [-1.46, -0.08, -0.10],
                    rElbow: [-0.14, 0, 0],
                    lShoulder: [-0.36, 0.14, 0.22],
                    lElbow: [-0.72, 0, 0],
                  }
                : undefined
            }
          />
          <DynamicActor {...CAST.abbas} position={[-0.82, 0, 0.44]} rotationY={0.48} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 09 TAUNT + TWO-HAND APRON UNTIE/FOLD */}
      {f >= F_TAUNT && f < F_EXIT_A && (
        <group>
          <KitchenPassSet frame={f} apronFolded={prog(f, F_TAUNT + 45, F_EXIT_A - 10)} />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.42, 0, 0.35]}
            rotationY={0.32}
            pose="idle"
            emotion="neutral"
            frame={f}
            customJoints={foldApronJoints(prog(f, F_TAUNT + 10, F_EXIT_A - 10))}
          />
          <DynamicActor
            {...CAST.singh}
            position={[0.48, 0, 0.30]}
            rotationY={-0.48}
            pose="arms_crossed_proud"
            emotion="smug"
            frame={f}
            customJoints={dismissiveFlickJoints(prog(f, F_TAUNT + 30, F_EXIT_A))}
          />
        </group>
      )}

      {/* 10a WALK OUT INTO RAINY SCOTTISH DUSK */}
      {f >= F_EXIT_A && f < F_EXIT_B && (
        <group>
          <AlleyExitDoorSet openAmt={Math.sin(prog(f, F_EXIT_A, F_EXIT_B) * Math.PI)} />
          <DynamicActor
            {...CAST.abbas}
            position={asifExitPos(f)}
            rotationY={0.58}
            pose="walk"
            emotion="neutral"
            frame={f}
            rightHandProp={<HandEvidenceFolderProp />}
          />
        </group>
      )}

      {/* 10b-11b FULL 4-PERSON COURTROOM: Judge raised cleanly on dais + Clerk inside frame + Asif + Rajinder */}
      {f >= F_EXIT_B && f < F_JUDGE_A && (
        <group>
          <ScottishTribunalCourtSet />
          <DynamicActor
            {...CAST.judge}
            position={[0, 0.56, -1.25]}
            rotationY={0.08}
            pose="idle"
            emotion={f >= F_LIE_B ? 'angry' : 'neutral'}
            frame={f}
            customJoints={f >= F_LIE_A ? skepticalJudgeJoints(f) : undefined}
          />
          <DynamicActor
            {...CAST.clerk}
            position={[-0.92, 0, -0.52]}
            rotationY={0.42}
            pose="hold_paper_up"
            emotion="neutral"
            frame={f}
          />
          <DynamicActor
            {...CAST.abbas}
            position={[-0.72, 0, 0.66]}
            rotationY={0.42}
            pose={f >= F_LIE_A ? 'idle' : 'hold_paper_up'}
            emotion="neutral"
            frame={f}
            rightHandProp={<HandEvidenceFolderProp />}
          />
          <DynamicActor
            {...CAST.singh}
            position={[0.72, 0, 0.66]}
            rotationY={-0.42}
            pose={f >= F_LIE_A && f < F_LIE_B ? 'hand_over_give' : f >= F_LIE_B ? 'slump_defeat' : 'arms_crossed_proud'}
            poseProgress={prog(f, F_LIE_A, F_LIE_B)}
            emotion={f >= F_LIE_B ? 'scared' : 'smug'}
            frame={f}
            customJoints={f >= F_LIE_B ? progressiveSlumpJoints(prog(f, F_LIE_B, F_JUDGE_A), f) : undefined}
          />
        </group>
      )}

      {/* 12a JUDGE GAVEL SLAM synced to 58.33s (f1750) — Judge unobstructed & all 4 courtroom actors visible! */}
      {f >= F_JUDGE_A && f < F_JUDGE_B && (
        <group>
          <ScottishTribunalCourtSet gavelDrop={prog(f, 1732, 1756)} />
          <DynamicActor
            {...CAST.judge}
            position={[0, 0.56, -1.25]}
            rotationY={0.10}
            pose="gavel_slam"
            poseProgress={prog(f, 1712, 1762)}
            emotion="angry"
            frame={f}
          />
          <DynamicActor {...CAST.clerk} position={[-0.92, 0, -0.52]} rotationY={0.42} pose="hold_paper_up" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.abbas} position={[-0.74, 0, 0.68]} rotationY={0.45} pose="idle" emotion="neutral" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor {...CAST.singh} position={[0.74, 0, 0.68]} rotationY={-0.45} pose="idle" emotion="shocked" frame={f} customJoints={progressiveSlumpJoints(0.25, f)} />
        </group>
      )}

      {/* 12b ARCHIVE BOX OPENS (offset right) — Judge 100% clear + all 4 courtroom actors alive! */}
      {f >= F_JUDGE_B && f < F_JUDGE_C && (
        <group>
          <ScottishTribunalCourtSet showArchiveBox={prog(f, F_JUDGE_B, F_JUDGE_C)} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.08} pose="inspect_magnifier" emotion="angry" frame={f} />
          <DynamicActor {...CAST.clerk} position={[-0.92, 0, -0.52]} rotationY={0.45} pose="hand_over_give" poseProgress={prog(f, F_JUDGE_B, F_JUDGE_C)} emotion="neutral" frame={f} />
          <DynamicActor {...CAST.abbas} position={[-0.74, 0, 0.68]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor {...CAST.singh} position={[0.74, 0, 0.68]} rotationY={-0.42} pose="slump_defeat" emotion="scared" frame={f} customJoints={progressiveSlumpJoints(0.35 + prog(f, F_JUDGE_B, F_JUDGE_C) * 0.2, f)} />
        </group>
      )}

      {/* 12d BOSS SLUMPS DEFEATED — full 4-person courtroom */}
      {f >= F_JUDGE_D && f < F_PEN_A && (
        <group>
          <ScottishTribunalCourtSet gavelDrop={1} showArchiveBox={1} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.12} pose="idle" emotion="angry" frame={f} />
          <DynamicActor {...CAST.clerk} position={[-0.92, 0, -0.52]} rotationY={0.42} pose="hold_paper_up" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.abbas} position={[-0.72, 0, 0.66]} rotationY={0.42} pose="idle" emotion="happy" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor {...CAST.singh} position={[0.70, 0, 0.66]} rotationY={-0.38} pose="slump_defeat" emotion="scared" frame={f} customJoints={progressiveSlumpJoints(0.55 + prog(f, F_JUDGE_D, F_PEN_A) * 0.2, f)} />
        </group>
      )}

      {/* 13a-13f FIVE JUDGMENT ORDERS UNDER COMPACT OVERLAY CARDS — all 4 actors visible! */}
      {f >= F_PEN_A && f < F_TOTAL_A && (
        <group>
          <ScottishTribunalCourtSet fanOrders={prog(f, F_PEN_A, F_PEN_C)} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.08} pose={f >= F_PEN_F ? 'gavel_slam' : 'hold_paper_up'} poseProgress={prog(f, F_PEN_F, F_TOTAL_A)} emotion="neutral" frame={f} />
          <DynamicActor {...CAST.clerk} position={[-0.92, 0, -0.52]} rotationY={0.42} pose="hand_over_give" poseProgress={prog(f, F_PEN_A, F_PEN_B)} emotion="neutral" frame={f} />
          <DynamicActor {...CAST.abbas} position={[-0.72, 0, 0.66]} rotationY={0.42} pose="arms_crossed_proud" emotion="happy" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor {...CAST.singh} position={[0.72, 0, 0.66]} rotationY={-0.42} pose="slump_defeat" emotion="sad" frame={f} customJoints={progressiveSlumpJoints(0.70 + prog(f, F_PEN_A, F_TOTAL_A) * 0.30, f)} />
        </group>
      )}

      {/* 14b FINAL BRASS SEAL */}
      {f >= F_TOTAL_B && f < F_END_A && (
        <FinalSealDeskSet stampProgress={prog(f, F_TOTAL_B, F_END_A)} />
      )}

      {/* 15a LONE DIRTY CURRY PLATE ECHO */}
      {f >= F_END_A && f < F_END_B && (
        <group>
          <KitchenPassSet frame={f} quiet />
          <CurryPlateStack position={[-0.25, 0.96, -0.18]} count={1} dirty />
        </group>
      )}

      {/* 15b LONE PLATE + CRIMSON-WAX £7,185.46 ENVELOPE PAYOFF */}
      {f >= F_END_B && f <= TOTAL && (
        <LonePlateEndingSet frame={f} envelopeSlide={prog(f, F_END_B, F_END_B + 42)} />
      )}
    </group>
  );
};
