// Hybrid 3D Narrative World + Documentary Motion-Graphics Explainer for 12_waiter_nicely
// Strictly implements approved STORYBOARD.md (Mr A Abbas v RSA Leisure Ltd, £7,185.46).
import React from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import type { ExplainerBeat } from '../../engine/explainer';
import { DynamicActor } from '../../engine/chars_dynamic';
import { SplineCamera, HandEvidenceFolderProp } from '../../engine/world360';
import { isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import { PAL } from './cast';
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

/**
 * Documentary Motion-Graphics & Explainer Cutaways (all 4 themes rotated per STORYBOARD.md).
 * Exact official tribunal pence included (£2,718.66 + £2,269.00 + £976.80 + £732.60 + £488.40 = £7,185.46).
 */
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

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

export const SetBefore: React.FC<P> = ({ f }) => {
  const abbasTalking = isSpeaking(SPEAKER_SPANS, 'abbas', f);
  const singhTalking = isSpeaking(SPEAKER_SPANS, 'singh', f);

  return (
    <group>
      <ambientLight intensity={0.72} color="#fff7ed" />
      <directionalLight position={[3.0, 5.2, 3.6]} intensity={1.45} color="#fde68a" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <directionalLight position={[-3.2, 3.2, 2.2]} intensity={0.55} color="#93c5fd" />

      <SplineCamera keyframes={CAMERA_KEYFRAMES} roomBounds={ROOM_BOUNDS} />

      {/* 01 HOOK (f0..f190): Steamy curry-house confrontation -> wobble -> whip to £7,185 cutaway */}
      {f < F_HOOK_C_CUT && (
        <group>
          <KitchenPassSet
            frame={f}
            plateWobble={f < F_HOOK_B ? Math.sin(f * 0.45) * (1 - prog(f, 0, F_HOOK_B)) : 0}
          />
          <DynamicActor
            position={[-0.42, 0, 0.38]}
            rotationY={0.35}
            pose={f < F_HOOK_B ? 'carry_lift' : 'hand_over_give'}
            poseProgress={f < F_HOOK_B ? prog(f, 0, F_HOOK_B) : 0.35}
            emotion="neutral"
            frame={f}
            palette={PAL.abbas}
            headGear="parted_hair"
            mustache
          />
          <DynamicActor
            position={[0.46, 0, 0.32]}
            rotationY={-0.42}
            pose={f < F_HOOK_B ? 'point_accuse' : 'slam_desk'}
            poseProgress={prog(f, F_HOOK_B, F_HOOK_C)}
            emotion="angry"
            frame={f}
            palette={PAL.singh}
            headGear="spiky_hair"
            mustache
          />
        </group>
      )}

      {/* 02a EXTERIOR (f283..f374): REAL forward walk (ZERO treadmill!) */}
      {f >= F_SETUP_A && f < F_SETUP_B && (() => {
        const p = prog(f, F_SETUP_A, F_SETUP_B);
        return (
          <group>
            <IndiaGateFacadeSet />
            <DynamicActor
              position={[-0.45 + p * 0.62, 0, -0.95 + p * 1.15]}
              rotationY={0.44}
              pose="walk"
              emotion="neutral"
              frame={f}
              palette={PAL.abbas}
              headGear="parted_hair"
              mustache
            />
          </group>
        );
      })()}

      {/* 02b-02c ASIF PORTRAIT UNDER TIMELINE OVERLAY (f374..f502) — live human stays visible! */}
      {f >= F_SETUP_B && f < F_NO_RECORDS && (
        <group>
          <KitchenPassSet frame={f} />
          <DynamicActor
            position={[-0.15, 0, 0.32]}
            rotationY={0.22}
            pose="idle"
            emotion="happy"
            frame={f}
            palette={PAL.abbas}
            headGear="parted_hair"
            mustache
          />
        </group>
      )}

      {/* 03 EMPTY BINDER (f502..f602) */}
      {f >= F_NO_RECORDS && f < F_HOLIDAY_A && (
        <EmptyBinderDeskSet progress={prog(f, F_NO_RECORDS, F_HOLIDAY_A)} />
      )}

      {/* 04 HOLIDAY ASK & MOOD TURN (f602..f750) */}
      {f >= F_HOLIDAY_A && f < F_DISHES_A && (
        <group>
          <KitchenPassSet frame={f} doorOpen={f >= F_HOLIDAY_B ? prog(f, F_HOLIDAY_B, F_DISHES_A) : 0} />
          <DynamicActor
            position={[-0.45, 0, 0.35]}
            rotationY={0.42}
            pose="hand_over_give"
            poseProgress={f < F_HOLIDAY_B ? prog(f, F_HOLIDAY_A, F_HOLIDAY_B) : 0.9}
            emotion="neutral"
            frame={f}
            palette={PAL.abbas}
            headGear="parted_hair"
            mustache
            rightHandProp={<HandEvidenceFolderProp />}
          />
          <DynamicActor
            position={[0.48, 0, 0.30]}
            rotationY={-0.46}
            pose={f < F_HOLIDAY_B ? 'arms_crossed_proud' : 'point_accuse'}
            emotion={f < F_HOLIDAY_B ? 'smug' : 'angry'}
            frame={f}
            palette={PAL.singh}
            headGear="spiky_hair"
            mustache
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
            const pPos: [number, number, number] = f < F_DISHES_B ? asifWalkPos(f) : [-0.25, 0, 0.35];
            return (
              <>
                <DynamicActor
                  position={pPos}
                  rotationY={f < F_DISHES_B ? 0.55 : 0.25}
                  pose={f < F_DISHES_B ? 'walk' : 'carry_lift'}
                  emotion="neutral"
                  frame={f}
                  palette={PAL.abbas}
                  headGear="parted_hair"
                  mustache
                />
                {/* Visible dirty curry plate stack physically carried in front of Asif */}
                <CurryPlateStack position={[pPos[0] + 0.14, 0.94, pPos[2] + 0.34]} count={3} dirty />
              </>
            );
          })()}
        </group>
      )}

      {/* 06 MANAGER SHOUT + FROZEN COOKS (f946..f1039) */}
      {f >= F_SHOUT && f < F_WAITER_A && (
        <group>
          <KitchenPassSet frame={f} />
          <DynamicActor position={[-0.95, 0, -1.15]} rotationY={0.35} pose="idle" emotion="shocked" frame={f} palette={PAL.cook1} headGear="spiky_hair" />
          <DynamicActor position={[1.05, 0, -1.15]} rotationY={-0.35} pose="idle" emotion="shocked" frame={f} palette={PAL.cook2} headGear="spiky_hair" />
          <DynamicActor position={[-0.36, 0, 0.35]} rotationY={0.38} pose="idle" emotion="neutral" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache />
          <DynamicActor position={[0.42, 0, 0.30]} rotationY={-0.44} pose="point_accuse" emotion="angry" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 07 WAITER CALM QUOTE (f1039..f1157) — lip-sync WAITER */}
      {f >= F_WAITER_A && f < F_MANAGER_A && (
        <group>
          <KitchenPassSet frame={f} />
          <DynamicActor
            position={[-0.32, 0, 0.35]}
            rotationY={0.34}
            pose="hand_over_give"
            poseProgress={0.28}
            emotion="neutral"
            frame={f}
            talk={abbasTalking}
            palette={PAL.abbas}
            headGear="parted_hair"
            mustache
          />
          <DynamicActor position={[0.48, 0, 0.30]} rotationY={-0.46} pose="arms_crossed_proud" emotion="angry" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 08 MANAGER EXPLODE + "YOU HAVE TO GO!" (f1157..f1260) — DOLLY_ZOOM_VERTIGO + lip-sync MANAGER */}
      {f >= F_MANAGER_A && f < F_TAUNT && (
        <group>
          <KitchenPassSet frame={f} plateWobble={Math.sin(f * 0.7) * 0.85} />
          <DynamicActor
            position={[0.22, 0, 0.30]}
            rotationY={-0.32}
            pose={f < F_MANAGER_B ? 'slam_desk' : 'point_accuse'}
            poseProgress={prog(f, F_MANAGER_A, F_MANAGER_B)}
            emotion="angry"
            frame={f}
            talk={singhTalking}
            palette={PAL.singh}
            headGear="spiky_hair"
            mustache
          />
          <DynamicActor position={[-0.65, 0, 0.42]} rotationY={0.48} pose="idle" emotion="neutral" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache />
        </group>
      )}

      {/* 09 TAUNT + FOLDED APRON (f1260..f1372) */}
      {f >= F_TAUNT && f < F_EXIT_A && (
        <group>
          <KitchenPassSet frame={f} apronFolded={prog(f, F_TAUNT + 45, F_EXIT_A - 10)} />
          <DynamicActor position={[-0.42, 0, 0.35]} rotationY={0.32} pose="idle" emotion="neutral" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache />
          <DynamicActor position={[0.48, 0, 0.30]} rotationY={-0.48} pose="arms_crossed_proud" emotion="smug" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 10a WALK OUT INTO SCOTTISH DUSK ALLEY (f1372..f1435) */}
      {f >= F_EXIT_A && f < F_EXIT_B && (
        <group>
          <AlleyExitDoorSet openAmt={Math.sin(prog(f, F_EXIT_A, F_EXIT_B) * Math.PI)} />
          <DynamicActor
            position={asifExitPos(f)}
            rotationY={0.58}
            pose="walk"
            emotion="neutral"
            frame={f}
            palette={PAL.abbas}
            headGear="parted_hair"
            mustache
            rightHandProp={<HandEvidenceFolderProp />}
          />
        </group>
      )}

      {/* 10b-11b FULL COURTROOM: Judge ALWAYS visibly raised on dais + Clerk + Asif + Rajinder (f1435..f1700) */}
      {f >= F_EXIT_B && f < F_JUDGE_A && (
        <group>
          <ScottishTribunalCourtSet />
          {/* Raised Judge Robert Phillips — full torso, robe, spectacles & silver hair clearly above bench! */}
          <DynamicActor position={[0, 0.38, -1.25]} rotationY={0.08} pose="idle" emotion={f >= F_LIE_B ? 'angry' : 'neutral'} frame={f} palette={PAL.judge} headGear="judge_wig" glasses="black_frames" />
          {/* Clerk standing alert beside bench */}
          <DynamicActor position={[-1.25, 0, -0.55]} rotationY={0.42} pose="hold_paper_up" emotion="neutral" frame={f} palette={PAL.clerk} headGear="parted_hair" />
          {/* Claimant Asif (left) & Respondent Rajinder (right) */}
          <DynamicActor position={[-0.58, 0, 0.62]} rotationY={0.42} pose={f >= F_LIE_A ? 'idle' : 'hold_paper_up'} emotion="neutral" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor position={[0.58, 0, 0.62]} rotationY={-0.42} pose={f >= F_LIE_A && f < F_LIE_B ? 'hand_over_give' : f >= F_LIE_B ? 'slump_defeat' : 'arms_crossed_proud'} poseProgress={prog(f, F_LIE_A, F_LIE_B)} emotion={f >= F_LIE_B ? 'scared' : 'smug'} frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 12a JUDGE REJECTS LIE + GAVEL SLAM (f1700..f1775) — Judge raised + parties clearly visible! */}
      {f >= F_JUDGE_A && f < F_JUDGE_B && (
        <group>
          <ScottishTribunalCourtSet gavelDrop={prog(f, F_JUDGE_A + 30, F_JUDGE_A + 55)} />
          <DynamicActor position={[0, 0.38, -1.25]} rotationY={0.12} pose="gavel_slam" poseProgress={prog(f, F_JUDGE_A + 18, F_JUDGE_A + 62)} emotion="angry" frame={f} palette={PAL.judge} headGear="judge_wig" glasses="black_frames" />
          <DynamicActor position={[-0.68, 0, 0.68]} rotationY={0.45} pose="idle" emotion="neutral" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor position={[0.68, 0, 0.68]} rotationY={-0.45} pose="idle" emotion="shocked" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 12b ARCHIVE BOX OPENS (f1775..f1877) — Judge + Clerk + Asif + Boss stay visible! */}
      {f >= F_JUDGE_B && f < F_JUDGE_C && (
        <group>
          <ScottishTribunalCourtSet showArchiveBox={prog(f, F_JUDGE_B, F_JUDGE_C)} />
          <DynamicActor position={[0, 0.38, -1.25]} rotationY={0.08} pose="inspect_magnifier" emotion="angry" frame={f} palette={PAL.judge} headGear="judge_wig" glasses="black_frames" />
          <DynamicActor position={[-1.25, 0, -0.55]} rotationY={0.45} pose="hand_over_give" poseProgress={prog(f, F_JUDGE_B, F_JUDGE_C)} emotion="neutral" frame={f} palette={PAL.clerk} headGear="parted_hair" />
          <DynamicActor position={[0.68, 0, 0.68]} rotationY={-0.42} pose="slump_defeat" poseProgress={0.4} emotion="scared" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 12d BOSS SLUMPS DEFEATED (f1999..f2071) — full courtroom watches! */}
      {f >= F_JUDGE_D && f < F_PEN_A && (
        <group>
          <ScottishTribunalCourtSet gavelDrop={1} showArchiveBox={1} />
          <DynamicActor position={[0, 0.38, -1.25]} rotationY={0.14} pose="idle" emotion="angry" frame={f} palette={PAL.judge} headGear="judge_wig" glasses="black_frames" />
          <DynamicActor position={[-0.65, 0, 0.62]} rotationY={0.42} pose="idle" emotion="happy" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor position={[0.55, 0, 0.62]} rotationY={-0.38} pose="slump_defeat" poseProgress={prog(f, F_JUDGE_D, F_PEN_A)} emotion="scared" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 13a-13f FIVE JUDGMENT ORDERS FANNED UNDER LIVE OVERLAY CARDS (f2071..f2543) — Judge, Clerk, Asif & trembling Boss all stay alive! */}
      {f >= F_PEN_A && f < F_TOTAL_A && (
        <group>
          <ScottishTribunalCourtSet fanOrders={prog(f, F_PEN_A, F_PEN_C)} />
          <DynamicActor position={[0, 0.38, -1.25]} rotationY={0.08} pose={f >= F_PEN_F ? 'gavel_slam' : 'hold_paper_up'} poseProgress={prog(f, F_PEN_F, F_TOTAL_A)} emotion="neutral" frame={f} palette={PAL.judge} headGear="judge_wig" glasses="black_frames" />
          <DynamicActor position={[-1.25, 0, -0.55]} rotationY={0.42} pose="hand_over_give" poseProgress={prog(f, F_PEN_A, F_PEN_B)} emotion="neutral" frame={f} palette={PAL.clerk} headGear="parted_hair" />
          <DynamicActor position={[-0.64, 0, 0.66]} rotationY={0.42} pose="arms_crossed_proud" emotion="happy" frame={f} palette={PAL.abbas} headGear="parted_hair" mustache rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor position={[0.64, 0, 0.66]} rotationY={-0.42} pose="slump_defeat" poseProgress={0.85} emotion="sad" frame={f} palette={PAL.singh} headGear="spiky_hair" mustache />
        </group>
      )}

      {/* 14b FINAL BRASS SEAL ON £7,185.46 (f2635..f2679) */}
      {f >= F_TOTAL_B && f < F_END_A && (
        <FinalSealDeskSet stampProgress={prog(f, F_TOTAL_B, F_END_A)} />
      )}

      {/* 15a LONE DIRTY CURRY PLATE ECHO (f2679..f2734) */}
      {f >= F_END_A && f < F_END_B && (
        <group>
          <KitchenPassSet frame={f} quiet />
          <CurryPlateStack position={[-0.25, 0.96, -0.18]} count={1} dirty />
        </group>
      )}

      {/* 15b LONE PLATE + CRIMSON-WAX ENVELOPE PAYOFF (f2734..f2817) */}
      {f >= F_END_B && f <= TOTAL && (
        <LonePlateEndingSet frame={f} envelopeSlide={prog(f, F_END_B, F_END_B + 42)} />
      )}
    </group>
  );
};
