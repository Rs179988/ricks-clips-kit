// v5.0 Clean Hybrid 3D + Documentary Explainer for 13_pvr_22min_ads
// Chanda Athish Kumar v. PVR Cinemas & Another (CC No. 70/2025, Hyderabad Consumer Commission-II)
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
  athishArrivalPos,
  athishCourtEntryPos,
  F_HOOK,
  F_HOOK_CLOCK,
  F_HOOK_CD,
  F_ARRIVAL,
  F_SHOWTIME,
  F_ADS_FLOOD,
  F_DELAY_MGX,
  F_THREE_AM,
  F_CD_PROOF,
  F_PVR_DEFENSE,
  F_RULEBOOK,
  F_RULE_MGX,
  F_JUDGE_RULING,
  F_FINAL_BILL,
  F_INTEREST,
  F_PAYOFF,
  TOTAL,
  type Stage,
} from './stage';
import {
  CinemaAuditoriumSet,
  HomeDoorstepNightSet,
  ConsumerCourtSet,
} from './sets_13';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '13_pvr_22min_ads/voice.wav',
  bed: '08_bank_foreclosure/bed.wav',
};
export const useSetData = () => null;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};

// Script-locked FK acting curves (zero treadmill legs, zero chest clipping!)
const checkWatchJoints = (f: number): CustomJoints => {
  const shake = Math.sin(f * 0.16) * 0.12;
  return {
    torsoRot: [0.06, -0.06, 0],
    headRot: [0.22, shake, 0],
    rShoulder: [-0.88, -0.22, -0.18],
    rElbow: [-0.95, 0, 0],
    lShoulder: [-0.28, 0.12, 0.14],
    lElbow: [-0.42, 0, 0],
  };
};

const smugDefenseJoints = (f: number): CustomJoints => {
  const sway = Math.sin(f * 0.13);
  return {
    torsoRot: [-0.04, sway * 0.08, 0],
    headRot: [-0.04, -sway * 0.08, 0.04],
    rShoulder: [-0.74, -0.28, -0.32],
    rElbow: [-0.42 + sway * 0.08, 0, -0.12],
    lShoulder: [-0.62, 0.24, 0.28],
    lElbow: [-0.48, 0, 0.10],
  };
};

const progressiveSlumpJoints = (t: number, f: number): CustomJoints => {
  const s = smooth(t);
  const sigh = Math.sin(f * 0.07) * 0.02;
  return {
    torsoRot: [0.16 * s + sigh, 0, 0],
    headRot: [0.22 * s, 0, 0.04 * s],
    rShoulder: [-0.14, 0, -0.10],
    rElbow: [-0.32, 0, 0],
    lShoulder: [-0.14, 0, 0.10],
    lElbow: [-0.32, 0, 0],
  };
};

export const EXPLAINER_BEATS: ExplainerBeat[] = [
  // Compact top overlay inside hook (keeps full 3D cinema + CD visible!)
  {
    id: '01_hook_fine_badge',
    startF: F_HOOK_CD + 14,
    endF: F_ARRIVAL,
    mode: 'overlay',
    theme: 'noir_amber',
    kind: 'stat_counter',
    kicker: 'CONSUMER COURT ORDER',
    icon: 'assets/icons/gavel.svg',
    title: 'PVR Fined',
    from: 0,
    to: 75000,
    prefix: '₹',
    label: 'For 22 Min Ad Delay',
    finishAt: 0.65,
  },
  // CUTAWAY #1 (5.84s): Exact timeline breakdown 10:35 -> 10:52 -> +22 MIN
  {
    id: '05_delay_timeline',
    startF: F_DELAY_MGX,
    endF: F_THREE_AM,
    mode: 'cutaway',
    theme: 'editorial_dark',
    kind: 'timeline_span',
    kicker: 'ACTUAL SHOW DELAY',
    icon: 'assets/icons/calendar.svg',
    title: '22 Minutes Lost Before Film',
    startLabel: '10:35 PM',
    endLabel: '10:57 PM',
    markers: [
      { position: 0.08, tag: '10:35', detail: 'Ticket Time', accent: 'primary' },
      { position: 0.72, tag: '10:52', detail: 'Ads & Trailers', accent: 'danger' },
      { position: 0.96, tag: '+22 MIN', detail: 'Film Begins', accent: 'danger' },
    ],
  },
  // CUTAWAY #2 (7.52s): Ministry 2 min rule vs 22 min commercial ads (11x!)
  {
    id: '10_rule_ratio',
    startF: F_RULE_MGX,
    endF: F_JUDGE_RULING,
    mode: 'cutaway',
    theme: 'blueprint_cyan',
    kind: 'ratio_compare',
    kicker: 'I&B MINISTRY RULE',
    icon: 'assets/icons/alert.svg',
    title: '11× Over Permitted Limit',
    items: [
      { label: 'Approved PSA Limit', value: 2, display: '2 MIN', accent: 'primary' },
      { label: 'Ads Played Before Film', value: 22, display: '22 MIN', accent: 'danger' },
    ],
    footnote: 'Commercial ads beyond showtime = Unfair Trade Practice',
  },
  // Compact top overlay over LIVE reacting courtroom: ₹20K + ₹5K + ₹50K = ₹75K
  {
    id: '12_final_bill_ledger',
    startF: F_FINAL_BILL,
    endF: F_INTEREST,
    mode: 'overlay',
    theme: 'noir_amber',
    kind: 'ratio_compare',
    kicker: 'FINAL BILL · ₹75,000',
    icon: 'assets/icons/gavel.svg',
    title: 'CC No. 70/2025 Award',
    items: [
      { label: 'Compensation', value: 20000, display: '₹20,000', accent: 'primary' },
      { label: 'Litigation Costs', value: 5000, display: '₹5,000', accent: 'secondary' },
      { label: 'Punitive Damages', value: 50000, display: '₹50,000', accent: 'danger' },
    ],
    footnote: 'Total: ₹75,000 Payable by PVR INOX',
  },
  // Compact top overlay: 45 days / 9% interest
  {
    id: '13_interest_pill',
    startF: F_INTEREST,
    endF: F_PAYOFF,
    mode: 'overlay',
    theme: 'paper_cream',
    kind: 'stat_counter',
    kicker: '45-DAY DEADLINE',
    icon: 'assets/icons/alert.svg',
    title: 'Default Penalty',
    from: 0,
    to: 9,
    suffix: '% P.A.',
    label: 'Extra Annual Interest',
    finishAt: 0.65,
  },
  // Compact top overlay over cinema payoff callback: ₹3,409 / MIN
  {
    id: '14_payoff_per_min',
    startF: F_PAYOFF,
    endF: TOTAL,
    mode: 'overlay',
    theme: 'noir_amber',
    kind: 'stat_counter',
    kicker: '₹75,000 ÷ 22 MIN',
    icon: 'assets/icons/gavel.svg',
    title: 'Cost Per Ad Minute',
    from: 0,
    to: 3409,
    prefix: '₹',
    suffix: ' / MIN',
    label: 'On a ₹500 Movie Ticket',
    finishAt: 0.68,
  },
];

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

export const SetBefore: React.FC<P> = ({ f }) => {
  const lawyerTalking = isSpeaking(SPEAKER_SPANS, 'pvr_lawyer', f);
  const judgeTalking = isSpeaking(SPEAKER_SPANS, 'judge', f);

  return (
    <group>
      <ambientLight intensity={f >= F_THREE_AM && f < F_CD_PROOF ? 0.45 : f >= F_CD_PROOF && f < F_PAYOFF ? 0.78 : 0.56} color="#fff7ed" />
      <directionalLight position={[3.0, 5.4, 3.6]} intensity={f >= F_CD_PROOF && f < F_PAYOFF ? 1.45 : 1.05} color={f >= F_THREE_AM && f < F_CD_PROOF ? '#93c5fd' : '#fde68a'} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <directionalLight position={[-3.2, 3.2, 2.2]} intensity={0.48} color="#93c5fd" />

      <SplineCamera keyframes={CAMERA_KEYFRAMES} roomBounds={ROOM_BOUNDS} />

      {/* 01 HOOK (f0..f331): Ticket -> spinning clock -> silver CD drop */}
      {f < F_ARRIVAL && (
        <group>
          <CinemaAuditoriumSet
            frame={f}
            clockText={f < F_HOOK_CLOCK ? '10:35' : f < F_HOOK_CD ? '10:52' : '10:57'}
            screenMode={f < F_HOOK_CLOCK ? 'hook' : 'ads'}
            showTicket
            showEvidenceCD={f >= F_HOOK_CD - 10}
            cdDrop={prog(f, F_HOOK_CD - 10, F_HOOK_CD + 26)}
          />
          <DynamicActor
            {...CAST.athish}
            position={[0.0, 0, 0.48]}
            rotationY={0.08}
            pose={f >= F_HOOK_CLOCK && f < F_HOOK_CD ? 'idle' : 'hold_paper_up'}
            emotion={f >= F_HOOK_CLOCK ? 'shocked' : 'neutral'}
            frame={f}
            customJoints={f >= F_HOOK_CLOCK && f < F_HOOK_CD ? checkWatchJoints(f) : undefined}
          />
        </group>
      )}

      {/* 02 ARRIVAL (f332..f576): 10:30 PM walking down lit aisle */}
      {f >= F_ARRIVAL && f < F_SHOWTIME && (
        <group>
          <CinemaAuditoriumSet frame={f} clockText="10:30" screenMode="idle" showTicket={false} />
          <DynamicActor
            {...CAST.athish}
            position={athishArrivalPos(f)}
            rotationY={f < F_ARRIVAL + 170 ? 0.35 : 0.05}
            pose={f < F_ARRIVAL + 170 ? 'walk' : 'idle'}
            emotion="neutral"
            frame={f}
          />
          <DynamicActor {...CAST.patron1} position={[-1.25, 0, 0.15]} rotationY={0} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.patron2} position={[1.25, 0, -0.95]} rotationY={0} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 03 SHOWTIME (f577..f672): 10:35 PM anticipation */}
      {f >= F_SHOWTIME && f < F_ADS_FLOOD && (
        <group>
          <CinemaAuditoriumSet frame={f} clockText="10:35" screenMode="idle" />
          <DynamicActor {...CAST.athish} position={[-0.02, 0, 0.38]} rotationY={0.04} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.patron1} position={[-1.25, 0, 0.15]} rotationY={0} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 04 ADS FLOOD (f673..f865): Commercial ads & trailers until 10:52 PM */}
      {f >= F_ADS_FLOOD && f < F_DELAY_MGX && (
        <group>
          <CinemaAuditoriumSet
            frame={f}
            clockText={f < F_ADS_FLOOD + 95 ? '10:42' : '10:52'}
            screenMode={Math.floor((f - F_ADS_FLOOD) / 48) % 2 === 0 ? 'ads' : 'trailer'}
          />
          <DynamicActor
            {...CAST.athish}
            position={[-0.02, 0, 0.38]}
            rotationY={0.12}
            pose="idle"
            emotion="angry"
            frame={f}
            customJoints={checkWatchJoints(f)}
          />
          <DynamicActor {...CAST.patron1} position={[-1.25, 0, 0.15]} rotationY={0.2} pose="idle" emotion="sad" frame={f} />
          <DynamicActor {...CAST.patron2} position={[1.25, 0, 0.15]} rotationY={-0.2} pose="idle" emotion="angry" frame={f} />
        </group>
      )}

      {/* 05 DELAY MGX background placeholder */}
      {f >= F_DELAY_MGX && f < F_THREE_AM && (
        <CinemaAuditoriumSet frame={f} clockText="10:57" screenMode="ads" />
      )}

      {/* 06 THREE AM (f1042..f1161): Hyderabad night doorstep */}
      {f >= F_THREE_AM && f < F_CD_PROOF && (
        <group>
          <HomeDoorstepNightSet doorOpen={prog(f, F_THREE_AM + 35, F_THREE_AM + 90)} />
          <DynamicActor
            {...CAST.athish}
            position={[-0.18, 0, 0.12]}
            rotationY={0.28}
            pose="slump_defeat"
            emotion="sad"
            frame={f}
            customJoints={progressiveSlumpJoints(0.65, f)}
          />
        </group>
      )}

      {/* 07 CD PROOF (f1162..f1351): Athish lays silver CD in Consumer Court */}
      {f >= F_CD_PROOF && f < F_PVR_DEFENSE && (
        <group>
          <ConsumerCourtSet frame={f} showCD={f >= F_CD_PROOF + 65} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.05} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor
            {...CAST.athish}
            position={athishCourtEntryPos(f)}
            rotationY={0.42}
            pose={f < F_CD_PROOF + 115 ? 'walk' : 'hand_over_give'}
            poseProgress={prog(f, F_CD_PROOF + 110, F_PVR_DEFENSE)}
            emotion="neutral"
            frame={f}
            rightHandProp={<HandEvidenceFolderProp />}
          />
          <DynamicActor {...CAST.pvr_lawyer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 08 PVR LAWYER DEFENSE (f1352..f1586): Lip-synced arrogance */}
      {f >= F_PVR_DEFENSE && f < F_RULEBOOK && (
        <group>
          <ConsumerCourtSet frame={f} showCD />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.12} pose="idle" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.athish} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="idle" emotion="neutral" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor
            {...CAST.pvr_lawyer}
            position={[0.74, 0, 0.62]}
            rotationY={-0.42}
            pose={lawyerTalking ? 'idle' : 'hold_paper_up'}
            talk={lawyerTalking}
            emotion="happy"
            frame={f}
            customJoints={smugDefenseJoints(f)}
          />
        </group>
      )}

      {/* 09 RULEBOOK OPENS (f1587..f1650) */}
      {f >= F_RULEBOOK && f < F_RULE_MGX && (
        <group>
          <ConsumerCourtSet frame={f} showCD rulebookOpen={prog(f, F_RULEBOOK, F_RULE_MGX - 8)} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={-0.08} pose="inspect_magnifier" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.athish} position={[-0.72, 0, 0.62]} rotationY={0.38} pose="hold_paper_up" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.pvr_lawyer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="idle" emotion="neutral" frame={f} />
        </group>
      )}

      {/* 10 RULE MGX background placeholder */}
      {f >= F_RULE_MGX && f < F_JUDGE_RULING && (
        <ConsumerCourtSet frame={f} showCD rulebookOpen={1} />
      )}

      {/* 11 JUDGE RULING + GAVEL SLAM (f1876..f2066) */}
      {f >= F_JUDGE_RULING && f < F_FINAL_BILL && (
        <group>
          <ConsumerCourtSet frame={f} showCD rulebookOpen={1} gavelDrop={prog(f, F_JUDGE_RULING + 115, F_JUDGE_RULING + 145)} showFineOrder stamped={prog(f, F_JUDGE_RULING + 135, F_FINAL_BILL)} />
          <DynamicActor
            {...CAST.judge}
            position={[0, 0.56, -1.25]}
            rotationY={0.08}
            pose="gavel_slam"
            poseProgress={prog(f, F_JUDGE_RULING + 105, F_JUDGE_RULING + 150)}
            talk={judgeTalking}
            emotion="angry"
            frame={f}
          />
          <DynamicActor {...CAST.athish} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="arms_crossed_proud" emotion="happy" frame={f} rightHandProp={<HandEvidenceFolderProp />} />
          <DynamicActor
            {...CAST.pvr_lawyer}
            position={[0.74, 0, 0.62]}
            rotationY={-0.42}
            pose="idle"
            emotion="shocked"
            frame={f}
            customJoints={progressiveSlumpJoints(prog(f, F_JUDGE_RULING + 90, F_FINAL_BILL) * 0.45, f)}
          />
        </group>
      )}

      {/* 12 FINAL BILL (f2067..f2331): Live courtroom reactions under compact ₹75,000 ledger */}
      {f >= F_FINAL_BILL && f < F_INTEREST && (
        <group>
          <ConsumerCourtSet frame={f} showCD rulebookOpen={1} gavelDrop={1} showFineOrder stamped={1} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.06} pose="hold_paper_up" emotion="neutral" frame={f} />
          <DynamicActor {...CAST.athish} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="arms_crossed_proud" emotion="happy" frame={f} />
          <DynamicActor
            {...CAST.pvr_lawyer}
            position={[0.74, 0, 0.62]}
            rotationY={-0.42}
            pose="slump_defeat"
            emotion="sad"
            frame={f}
            customJoints={progressiveSlumpJoints(0.65 + prog(f, F_FINAL_BILL, F_INTEREST) * 0.25, f)}
          />
        </group>
      )}

      {/* 13 INTEREST WARNING (f2332..f2441) */}
      {f >= F_INTEREST && f < F_PAYOFF && (
        <group>
          <ConsumerCourtSet frame={f} showCD rulebookOpen={1} gavelDrop={1} showFineOrder stamped={1} />
          <DynamicActor {...CAST.judge} position={[0, 0.56, -1.25]} rotationY={0.08} pose="idle" emotion="angry" frame={f} />
          <DynamicActor {...CAST.athish} position={[-0.72, 0, 0.62]} rotationY={0.42} pose="idle" emotion="happy" frame={f} />
          <DynamicActor {...CAST.pvr_lawyer} position={[0.74, 0, 0.62]} rotationY={-0.42} pose="slump_defeat" emotion="scared" frame={f} customJoints={progressiveSlumpJoints(0.95, f)} />
        </group>
      )}

      {/* 14 PAYOFF MATCH-CUT BACK TO CINEMA (f2442..TOTAL) */}
      {f >= F_PAYOFF && f <= TOTAL && (
        <group>
          <CinemaAuditoriumSet frame={f} clockText="10:57" screenMode="payoff" showTicket showEvidenceCD cdDrop={1} />
          <DynamicActor {...CAST.athish} position={[0.0, 0, 0.48]} rotationY={0.10} pose="arms_crossed_proud" emotion="happy" frame={f} />
        </group>
      )}
    </group>
  );
};
