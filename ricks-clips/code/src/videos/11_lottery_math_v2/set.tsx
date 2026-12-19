// v4.2 Kinetic Action-Driven 3D Scene for 11_lottery_math_v2
// Every shot passes the Mute Test: visible Before -> Action -> After state changes, dressed sets,
// zero signboard-only dead frames, zero leg/desk clipping, and verified lip-sync + 9:16 framing.
import React from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import type { ExplainerBeat } from '../../engine/explainer';
import { DynamicActor, type DynamicPalette } from '../../engine/chars_dynamic';
import {
  SplineCamera,
  HandMoneyFanProp,
  HandBrochureBookletProp,
  HandMagnifierProp,
  HandEvidenceFolderProp,
  HandRubberStampProp,
  AnimatedCashPile3D,
  DressedStorefrontStreet3D,
  DressedStoreInterior3D,
  KineticShutterBooth3D,
  TierFlowCascade3D,
  KineticGearLoophole3D,
  KineticSortingTable3D,
  EvidenceAuditDesk3D,
  TicketExchangeCounter3D,
} from '../../engine/world360';
import { StampBadge3D } from '../../engine/world360/StoryCard3D';
import { isSpeaking, SPEAKER_SPANS } from '../../engine/core/clock';
import {
  CAMERA_KEYFRAMES,
  ROOM_BOUNDS,
  jerrySetupPos,
  F_LEGAL_HOOK,
  F_SETUP,
  F_BROCHURE,
  F_RULES,
  F_MATH,
  F_LOOPHOLE,
  F_WIN1,
  F_WIN2,
  F_QUOTE,
  F_GRIND,
  F_BIGWIN,
  F_AUDIT,
  F_VERDICT,
  F_ENDING,
  F_ENDING_PAYOFF,
  TOTAL,
  type Stage,
} from './stage';
import {
  EnclosedRoom,
  MathChalkboard3D,
  DressedInvestigatorOfficeSet,
  DressedCorporateHqSet,
  DressedKitchenSet,
  DressedHomeChillSet,
} from './sets_11';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '10_lottery_math/voice.wav',
  bed: '10_lottery_math/bed.wav',
};
export const useSetData = () => null;
/**
 * Documentary Motion-Graphics & Explainer Cutaways:
 * Step cleanly out of the 3D room for abstract math, loophole rules, and ROI scaling.
 */
export const EXPLAINER_BEATS: readonly ExplainerBeat[] = [
  {
    id: 'math_edge_split',
    startF: F_MATH,
    endF: F_LOOPHOLE,
    mode: 'cutaway',
    theme: 'blueprint_cyan',
    kind: 'split_contrast',
    kicker: 'EXPECTED VALUE',
    title: 'Every $1 Ticket Beat The Odds',
    left: { heading: 'Ticket Cost', value: '$1.00', detail: 'Paid by Jerry', accent: 'muted' },
    right: { heading: 'Expected Return', value: '$1.12', detail: 'After rolldown', accent: 'primary' },
    verdict: '+12% Mathematical Edge',
  },
  {
    id: 'loophole_step_flow',
    startF: F_LOOPHOLE,
    endF: F_WIN1,
    mode: 'cutaway',
    theme: 'editorial_dark',
    kind: 'step_flow',
    kicker: 'THE LOOPHOLE',
    title: 'Why The Lottery Broke',
    nodes: [
      { title: 'Jackpot Hits $5M', detail: 'No one wins the top prize', accent: 'primary' },
      { title: 'Pool Rolls Down', detail: 'Cash pours into lower tiers', accent: 'secondary' },
      { title: 'Lower Tickets Overpay', detail: 'More prize per $1 ticket spent', accent: 'danger' },
    ],
    connectors: ['TRIGGERS ROLLDOWN', 'SHIFTS MATH'],
  },
  {
    id: 'roi_ratio_compare',
    startF: F_WIN2,
    endF: F_QUOTE,
    mode: 'cutaway',
    theme: 'noir_amber',
    kind: 'ratio_compare',
    kicker: 'REAL TEST RUNS',
    title: 'Scaling The Math Worked',
    items: [
      { label: 'Run 1 — Spent', value: 3600, display: '$3,600', accent: 'muted' },
      { label: 'Run 1 — Won', value: 6300, display: '$6,300', accent: 'secondary' },
      { label: 'Run 2 — Spent', value: 8000, display: '$8,000', accent: 'muted' },
      { label: 'Run 2 — Won', value: 15000, display: '$15,000+', accent: 'primary' },
    ],
    footnote: 'Nearly 2x return across both early batches',
  },
];
type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };
export const SetAfter: React.FC<P> = () => null;

const PAL: Record<'jerry' | 'investigator' | 'clerk', DynamicPalette> = {
  jerry: { skin: '#f0c4a0', shirt: '#92400e', pants: '#334155', shoes: '#3b2b20', hair: '#d1d5db' },
  investigator: { skin: '#ecc2a0', shirt: '#1e293b', pants: '#0f172a', shoes: '#0f172a', hair: '#18181b', tie: '#dc2626' },
  clerk: { skin: '#eab892', shirt: '#1d4ed8', pants: '#1e293b', shoes: '#0f172a', hair: '#451a03' },
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (f: number, a: number, b: number) => clamp01((f - a) / Math.max(1, b - a));

type ActiveShot =
  | 'hook'
  | 'legal_hook'
  | 'setup'
  | 'brochure'
  | 'rules'
  | 'math'
  | 'loophole'
  | 'win1'
  | 'win2'
  | 'quote'
  | 'grind'
  | 'bigwin'
  | 'audit'
  | 'verdict'
  | 'ending_shutdown'
  | 'ending_payoff';

function activeShotAt(f: number): ActiveShot {
  if (f < F_LEGAL_HOOK) return 'hook';
  if (f < F_SETUP) return 'legal_hook';
  if (f < F_BROCHURE) return 'setup';
  if (f < F_RULES) return 'brochure';
  if (f < F_MATH) return 'rules';
  if (f < F_LOOPHOLE) return 'math';
  if (f < F_WIN1) return 'loophole';
  if (f < F_WIN2) return 'win1';
  if (f < F_QUOTE) return 'win2';
  if (f < F_GRIND) return 'quote';
  if (f < F_BIGWIN) return 'grind';
  if (f < F_AUDIT) return 'bigwin';
  if (f < F_VERDICT) return 'audit';
  if (f < F_ENDING) return 'verdict';
  if (f < F_ENDING_PAYOFF) return 'ending_shutdown';
  return 'ending_payoff';
}

export const SetBefore: React.FC<P> = ({ f }) => {
  const shot = activeShotAt(f);
  const jerryTalking = isSpeaking(SPEAKER_SPANS, 'jerry', f);
  const invTalking = isSpeaking(SPEAKER_SPANS, 'investigator', f);
  const setupPos = jerrySetupPos(f);
  const setupWalkDone = f >= F_SETUP + 95;

  return (
    <group>
      <ambientLight intensity={0.78} color="#fff7ed" />
      <directionalLight
        position={[3.2, 5.4, 3.8]}
        intensity={1.58}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3.5, 3.0, 2.0]} intensity={0.52} color="#dbeafe" />

      <SplineCamera keyframes={CAMERA_KEYFRAMES} roomBounds={ROOM_BOUNDS} />

      {/* 01 HOOK: Stocked convenience counter + growing cash towers + Jerry celebrating */}
      {shot === 'hook' && (() => {
        const p = prog(f, 0, F_LEGAL_HOOK);
        const tiers = 2 + Math.round(p * 4);
        return (
          <group>
            <DressedStoreInterior3D registerHighlight={p > 0.25 ? 1 : 0} />
            <DynamicActor
              position={[0, 0, 0.28]}
              rotationY={0.12}
              pose="arms_crossed_proud"
              emotion="happy"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
              rightHandProp={<HandMoneyFanProp scale={0.92} />}
            />
            <StampBadge3D
              position={[0, 2.22, -0.35]}
              rotation={[0, 0, 0]}
              width={1.40}
              height={0.58}
              line1="$26,000,000"
              line2="200 CRORE WIN!"
              borderColor="#16a34a"
              textColor="#15803d"
              showCheck
              scale={0.78 * clamp01(f / 14)}
            />
            <AnimatedCashPile3D position={[-0.78, 0.97, -0.45]} tiers={tiers} scale={1.0} />
            <AnimatedCashPile3D position={[0.42, 0.97, -0.45]} tiers={Math.max(2, tiers - 1)} scale={0.95} />
          </group>
        );
      })()}

      {/* 02 LEGAL HOOK: Investigator slams ALL LEGAL stamp directly onto office ledger desk (front-3/4 view — zero back-turning) */}
      {shot === 'legal_hook' && (() => {
        const p = prog(f, F_LEGAL_HOOK, F_SETUP);
        return (
          <group>
            <DressedInvestigatorOfficeSet />
            <EvidenceAuditDesk3D position={[0.05, 0, -0.58]} progress={0.25 + p * 0.75} stampLabel="100% LEGAL!" />
            <DynamicActor
              position={[-0.30, 0, 0.42]}
              rotationY={0.42}
              pose="stamp_slam"
              poseProgress={p}
              emotion={p > 0.56 ? 'happy' : 'neutral'}
              frame={f}
              talk={invTalking}
              palette={PAL.investigator}
              headGear="parted_hair"
              rightHandProp={p < 0.7 ? <HandRubberStampProp /> : <HandEvidenceFolderProp />}
            />
            <DynamicActor
              position={[0.55, 0, 0.25]}
              rotationY={-0.35}
              pose="arms_crossed_proud"
              emotion="smug"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
            />
          </group>
        );
      })()}

      {/* 03 SETUP: Full dressed small-town brick General Storefront + Jerry walking along sidewalk */}
      {shot === 'setup' && (
        <group>
          <DressedStorefrontStreet3D shopName="JERRY'S STORE" townLabel="SMALL TOWN USA" />
          <DynamicActor
            position={setupPos}
            rotationY={setupWalkDone ? 0.15 : 0.78}
            pose={setupWalkDone ? 'idle' : 'walk'}
            emotion="happy"
            frame={f}
            talk={jerryTalking}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 04 BROCHURE: Jerry tilts head reading opening Windfall booklet right beside store lottery rack */}
      {shot === 'brochure' && (() => {
        const p = prog(f, F_BROCHURE, F_RULES);
        return (
          <group>
            <DressedStoreInterior3D registerHighlight={0} />
            <DynamicActor
              position={[0, 0, 0.28]}
              rotationY={-0.16}
              pose="read_brochure"
              poseProgress={p}
              emotion={p > 0.65 ? 'shocked' : 'happy'}
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
              rightHandProp={<HandBrochureBookletProp open={p > 0.22} />}
            />
          </group>
        );
      })()}

      {/* 05 RULES: Live $5M Jackpot Hopper pouring coins DOWN into lower tier buckets */}
      {shot === 'rules' && (() => {
        const p = prog(f, F_RULES, F_MATH);
        return (
          <group>
            <EnclosedRoom floorColor="#334155" wallColor="#fef3c7" trimColor="#92400e" />
            <TierFlowCascade3D
              position={[0.42, 0, -0.35]}
              progress={p}
              frame={f}
              topLabel="JACKPOT $5M CAP"
              bottomLabel="PAISA NEECHE BANTTA!"
            />
            <DynamicActor
              position={[-0.62, 0, 0.45]}
              rotationY={0.55}
              pose="point_accuse"
              emotion="smug"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
              leftHandProp={<HandBrochureBookletProp open />}
            />
          </group>
        );
      })()}

      {/* 06 MATH: $1 ticket feeding into rising $1.12 value counter beside chalkboard */}
      {shot === 'math' && (() => {
        const p = prog(f, F_MATH, F_LOOPHOLE);
        return (
          <group>
            <DressedStoreInterior3D registerHighlight={1} />
            <TicketExchangeCounter3D
              position={[0.42, 0, -0.35]}
              progress={p}
              inLabel="$1.00 TICKET IN"
              outLabel="$1.12 CASH VALUE"
              startTiers={2}
              endTiers={5}
            />
            <MathChalkboard3D position={[0.45, 2.28, -0.95]} scale={0.76} />
            <DynamicActor
              position={[-0.64, 0, 0.40]}
              rotationY={0.52}
              pose="point_accuse"
              emotion="smug"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
            />
          </group>
        );
      })()}

      {/* 07 LOOPHOLE: Rotating corporate math gears with broken red tooth gap leaking cash out! */}
      {shot === 'loophole' && (() => {
        const p = prog(f, F_LOOPHOLE, F_WIN1);
        return (
          <group>
            <DressedCorporateHqSet />
            <KineticGearLoophole3D
              position={[0, 0, -0.10]}
              progress={p}
              frame={f}
              machineLabel="LOTTERY PAYOUT ENGINE"
            />
          </group>
        );
      })()}

      {/* 08 WIN 1: Jerry hands cash across ticket terminal counter -> tickets unroll -> $6,300 cash rises */}
      {shot === 'win1' && (() => {
        const p = prog(f, F_WIN1, F_WIN2);
        return (
          <group>
            <EnclosedRoom floorColor="#d6d3d1" wallColor="#fef3c7" trimColor="#92400e" />
            <TicketExchangeCounter3D
              position={[0.35, 0, -0.25]}
              progress={p}
              inLabel="BOUGHT $3,600"
              outLabel="WON $6,300!"
              startTiers={2}
              endTiers={5}
            />
            <DynamicActor
              position={[-0.62, 0, 0.40]}
              rotationY={0.68}
              pose="hand_over_give"
              poseProgress={p}
              emotion="happy"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
              rightHandProp={<HandMoneyFanProp scale={0.85} />}
            />
          </group>
        );
      })()}

      {/* 09 WIN 2: Macro counter View — $8,000 tickets -> towering $15,000+ cash payout */}
      {shot === 'win2' && (() => {
        const p = prog(f, F_WIN2, F_QUOTE);
        return (
          <group>
            <EnclosedRoom floorColor="#d6d3d1" wallColor="#fef3c7" trimColor="#92400e" />
            <TicketExchangeCounter3D
              position={[0, 0, 0.0]}
              progress={p}
              inLabel="INVESTED $8,000"
              outLabel="WON $15,000+!"
              startTiers={3}
              endTiers={8}
            />
          </group>
        );
      })()}

      {/* 10 QUOTE: Close-up Jerry laughing & speaking lip-synced quote */}
      {shot === 'quote' && (
        <group>
          <DressedStoreInterior3D registerHighlight={1} />
          <DynamicActor
            position={[0, 0, 0.25]}
            rotationY={0.14}
            pose="laugh_open"
            emotion="laughing"
            frame={f}
            talk={jerryTalking}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
            rightHandProp={<HandMoneyFanProp scale={0.92} />}
          />
          <AnimatedCashPile3D position={[-0.65, 0.97, -0.45]} tiers={4} scale={0.9} />
        </group>
      )}

      {/* 11 GRIND: Dressed kitchen + knee-clear sorting table + spinning 10-hr clock + hand sorting motion */}
      {shot === 'grind' && (() => {
        const p = prog(f, F_GRIND, F_BIGWIN);
        return (
          <group>
            <DressedKitchenSet />
            <KineticSortingTable3D position={[0, 0, 0]} progress={p} frame={f} />
            <DynamicActor
              position={[0, 0, 0]}
              rotationY={0}
              pose="sit_work_hands"
              poseProgress={p}
              emotion="happy"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
            />
          </group>
        );
      })()}

      {/* 12 BIG WIN: Rapidly towering 200 Crore cash mountain around cheering Jerry */}
      {shot === 'bigwin' && (() => {
        const p = prog(f, F_BIGWIN, F_AUDIT);
        const tower = 2 + Math.round(p * 7);
        return (
          <group>
            <DressedHomeChillSet>
              <AnimatedCashPile3D position={[0.12, 0.38, 0.92]} tiers={Math.max(2, tower - 2)} scale={1.05} />
              <AnimatedCashPile3D position={[0.52, 0.38, 0.98]} tiers={tower} scale={1.12} />
              <AnimatedCashPile3D position={[0.92, 0.38, 0.92]} tiers={Math.max(2, tower - 1)} scale={1.05} />
            </DressedHomeChillSet>
            <DynamicActor
              position={[-0.38, 0, 0.35]}
              rotationY={0.26}
              pose="laugh_open"
              emotion="laughing"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="sunglasses"
              mustache
              rightHandProp={<HandMoneyFanProp />}
            />
            <StampBadge3D
              position={[0, 2.24, -0.45]}
              rotation={[0, 0, 0]}
              width={1.40}
              height={0.58}
              line1="$26,000,000"
              line2="200 CRORE!"
              borderColor="#16a34a"
              textColor="#15803d"
              showCheck
              scale={0.72 * clamp01((f - F_BIGWIN) / 10)}
            />
          </group>
        );
      })()}

      {/* 13 AUDIT: Investigator leans beside desk sweeping brass magnifier over ticket stacks (face + prop both visible!) */}
      {shot === 'audit' && (() => {
        const p = prog(f, F_AUDIT, F_VERDICT);
        return (
          <group>
            <DressedInvestigatorOfficeSet />
            <EvidenceAuditDesk3D position={[0.05, 0, -0.55]} progress={p * 0.42} stampLabel="ALL LEGAL!" />
            <DynamicActor
              position={[-0.45, 0, 0.15]}
              rotationY={0.55}
              pose="inspect_magnifier"
              poseProgress={p}
              emotion="angry"
              frame={f}
              talk={invTalking}
              palette={PAL.investigator}
              headGear="parted_hair"
              rightHandProp={<HandMagnifierProp />}
            />
            <DynamicActor
              position={[0.54, 0, 0.25]}
              rotationY={-0.38}
              pose="arms_crossed_proud"
              emotion="smug"
              frame={f}
              talk={jerryTalking}
              palette={PAL.jerry}
              headGear="grey_curly"
              glasses="black_frames"
              mustache
            />
          </group>
        );
      })()}

      {/* 14 VERDICT: Investigator slams stamp onto rules ledger -> open-arm shocked quote ("sab legal hai") */}
      {shot === 'verdict' && (() => {
        const p = prog(f, F_VERDICT, F_ENDING);
        const speakNow = p >= 0.42;
        return (
          <group>
            <DressedInvestigatorOfficeSet />
            <EvidenceAuditDesk3D position={[0.12, 0, -0.55]} progress={0.32 + p * 0.68} stampLabel="ALL LEGAL!" />
            <DynamicActor
              position={[-0.35, 0, 0.25]}
              rotationY={speakNow ? 0.22 : 0.48}
              pose={speakNow ? 'hands_up_panic' : 'stamp_slam'}
              poseProgress={p}
              emotion="shocked"
              frame={f}
              talk={invTalking}
              palette={PAL.investigator}
              headGear="parted_hair"
              rightHandProp={speakNow ? undefined : <HandRubberStampProp />}
            />
          </group>
        );
      })()}

      {/* 15a ENDING PART 1: Visual Shutter Slam! Steel gate drops & locks on State Lottery Booth */}
      {shot === 'ending_shutdown' && (() => {
        const p = prog(f, F_ENDING, F_ENDING_PAYOFF);
        return (
          <group>
            <EnclosedRoom floorColor="#334155" wallColor="#e2e8f0" trimColor="#1e293b" />
            <KineticShutterBooth3D
              position={[-0.08, 0, -0.35]}
              progress={p}
              boothTitle="STATE LOTTERY"
              closedLabel="SHUT DOWN"
            />
            <DynamicActor
              position={[0.62, 0, 0.42]}
              rotationY={-0.35}
              pose="slump_defeat"
              emotion="sad"
              frame={f}
              talk={false}
              palette={PAL.clerk}
              headGear="mover_cap"
            />
          </group>
        );
      })()}

      {/* 15b ENDING PART 2: Jerry chilling comfortably at home with his 200-Crore cash tower */}
      {shot === 'ending_payoff' && (
        <group>
          <DressedHomeChillSet>
            <AnimatedCashPile3D position={[0.05, 0.38, 0.92]} tiers={6} scale={1.08} />
            <AnimatedCashPile3D position={[0.48, 0.38, 0.98]} tiers={8} scale={1.12} />
            <AnimatedCashPile3D position={[0.90, 0.38, 0.92]} tiers={7} scale={1.08} />
          </DressedHomeChillSet>
          <DynamicActor
            position={[-0.35, 0, 0.42]}
            rotationY={0.18}
            pose="sit_celebrate_cash"
            emotion="smug"
            frame={f}
            talk={jerryTalking}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="sunglasses"
            mustache
            rightHandProp={<HandMoneyFanProp />}
          />
        </group>
      )}
    </group>
  );
};
