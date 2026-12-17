// v4.0 15-Shot Storyboard-Faithful Dynamic 3D Scene for 10_lottery_math (Jerry Selbee's $26M Math Win)
// 100% Procedural Articulated DynamicActor + StoryCard3D + Enclosed 360 Micro-Sets.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { DynamicActor, type DynamicPalette } from '../../engine/chars_dynamic';
import {
  SplineCamera,
  type CameraKeyframe,
  type RoomBounds,
} from '../../engine/world360';
import { StampBadge3D } from '../../engine/world360/StoryCard3D';
import {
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
  TOTAL,
  type Stage,
} from './stage';
import {
  CashStack3D,
  TicketStack3D,
  WinnerBoard3D,
  BrochureProp3D,
  LotteryRulesPaper3D,
  MathChalkboard3D,
  WinComparisonBoard3D,
  AuditChecklist3D,
  StoreInteriorSet,
  GeneralStoreExteriorSet,
  LotteryCompanyExteriorSet,
  MacroCounterSet,
  KitchenHomeSet,
  InvestigatorOfficeSet,
} from './sets_10';

export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: '10_lottery_math/voice.wav',
  bed: '10_lottery_math/bed.wav',
};
export const useSetData = () => null;

const PAL: Record<'jerry' | 'investigator', DynamicPalette> = {
  jerry: { skin: '#f0c4a0', shirt: '#92400e', pants: '#334155', shoes: '#3b2b20', hair: '#d1d5db' },
  investigator: { skin: '#ecc2a0', shirt: '#1e293b', pants: '#0f172a', shoes: '#0f172a', hair: '#18181b', tie: '#dc2626' },
};

const ROOM_BOUNDS: RoomBounds = {
  minX: -4.4,
  maxX: 4.4,
  minY: 0.9,
  maxY: 3.6,
  minZ: -3.2,
  maxZ: 5.8,
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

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
  | 'ending';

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
  return 'ending';
}

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

export const SetBefore: React.FC<P> = ({ f }) => {
  const shot = activeShotAt(f);

  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      // 01 Hook: Jerry holding $26M / 200 Crore winner board
      { frame: 0, pos: [-0.55, 1.55, 3.85], lookAt: [0.0, 1.32, 0.1], fov: 42, pace: 'action', cut: true },
      { frame: F_LEGAL_HOOK - 2, pos: [0.55, 1.62, 4.15], lookAt: [0.0, 1.32, 0.1], fov: 43, pace: 'story' },

      // 02 Legal Hook: Investigator with LEGAL stamp & Jerry
      { frame: F_LEGAL_HOOK, pos: [0.35, 1.62, 3.95], lookAt: [0.0, 1.32, 0.1], fov: 42, pace: 'story', cut: true },
      { frame: F_SETUP - 2, pos: [-0.25, 1.58, 3.65], lookAt: [0.0, 1.32, 0.1], fov: 41, pace: 'calm' },

      // 03 Setup: Jerry's General Store exterior
      { frame: F_SETUP, pos: [-0.65, 1.68, 4.35], lookAt: [0.0, 1.45, -0.5], fov: 46, pace: 'story', cut: true },
      { frame: F_BROCHURE - 2, pos: [0.55, 1.62, 3.95], lookAt: [0.0, 1.45, -0.5], fov: 44, pace: 'calm' },

      // 04 Brochure: Jerry inside store reading New Lottery brochure
      { frame: F_BROCHURE, pos: [0.45, 1.58, 3.35], lookAt: [0.0, 1.35, 0.15], fov: 40, pace: 'story', cut: true },
      { frame: F_RULES - 2, pos: [-0.35, 1.55, 3.15], lookAt: [0.0, 1.35, 0.15], fov: 39, pace: 'calm' },

      // 05 Rules: Macro close-up of $5,000,000 Lottery Rules paper
      { frame: F_RULES, pos: [-0.25, 1.65, 3.25], lookAt: [0.0, 1.42, -0.1], fov: 42, pace: 'calm', cut: true },
      { frame: F_MATH - 2, pos: [0.25, 1.62, 2.95], lookAt: [0.0, 1.42, -0.1], fov: 40, pace: 'calm' },

      // 06 Math X-ray: Chalkboard $1 = $1.12
      { frame: F_MATH, pos: [0.25, 1.62, 4.45], lookAt: [0.0, 1.42, -0.2], fov: 46, pace: 'calm', cut: true },
      { frame: F_LOOPHOLE - 2, pos: [-0.15, 1.58, 4.15], lookAt: [0.0, 1.42, -0.2], fov: 44, pace: 'calm' },

      // 07 Loophole: Lottery Company building + LOOPHOLE! stamp
      { frame: F_LOOPHOLE, pos: [-0.45, 1.68, 4.45], lookAt: [0.0, 1.48, -0.6], fov: 46, pace: 'action', cut: true },
      { frame: F_WIN1 - 2, pos: [0.45, 1.65, 4.15], lookAt: [0.0, 1.48, -0.6], fov: 44, pace: 'story' },

      // 08 Win 1: $3,600 -> $6,300
      { frame: F_WIN1, pos: [0.0, 1.68, 3.35], lookAt: [0.0, 1.25, -0.2], fov: 42, pace: 'story', cut: true },
      { frame: F_WIN2 - 2, pos: [0.25, 1.62, 3.15], lookAt: [0.0, 1.25, -0.2], fov: 40, pace: 'calm' },

      // 09 Win 2: $8,000 -> $15,000+
      { frame: F_WIN2, pos: [-0.25, 1.68, 3.35], lookAt: [0.0, 1.25, -0.2], fov: 42, pace: 'story', cut: true },
      { frame: F_QUOTE - 2, pos: [0.20, 1.62, 3.05], lookAt: [0.0, 1.25, -0.2], fov: 40, pace: 'calm' },

      // 10 Quote: Jerry laughing — 6th-class ki math hai
      { frame: F_QUOTE, pos: [0.55, 1.52, 3.15], lookAt: [0.0, 1.32, 0.25], fov: 38, pace: 'calm', cut: true },
      { frame: F_GRIND - 2, pos: [-0.35, 1.50, 2.95], lookAt: [0.0, 1.32, 0.25], fov: 37, pace: 'calm' },

      // 11 Grind: Kitchen table buried in ticket stacks
      { frame: F_GRIND, pos: [-0.55, 1.78, 3.95], lookAt: [0.0, 1.15, 0.2], fov: 44, pace: 'story', cut: true },
      { frame: F_BIGWIN - 2, pos: [0.55, 1.72, 3.75], lookAt: [0.0, 1.15, 0.2], fov: 42, pace: 'story' },

      // 12 Big Win: Total Winnings $26,000,000 (200 Crore)
      { frame: F_BIGWIN, pos: [-0.45, 1.58, 3.95], lookAt: [0.0, 1.35, 0.1], fov: 43, pace: 'action', cut: true },
      { frame: F_AUDIT - 2, pos: [0.45, 1.65, 4.15], lookAt: [0.0, 1.35, 0.1], fov: 44, pace: 'story' },

      // 13 Audit: State Investigator vs Jerry
      { frame: F_AUDIT, pos: [0.85, 1.62, 3.65], lookAt: [-0.15, 1.35, -0.2], fov: 42, pace: 'story', cut: true },
      { frame: F_VERDICT - 2, pos: [0.45, 1.58, 3.35], lookAt: [-0.15, 1.35, -0.2], fov: 40, pace: 'calm' },

      // 14 Verdict: Investigator shocked + Tickets/Rules/Math [OK]
      { frame: F_VERDICT, pos: [-0.35, 1.62, 4.15], lookAt: [0.0, 1.42, 0.0], fov: 44, pace: 'action', cut: true },
      { frame: F_ENDING - 2, pos: [0.25, 1.58, 3.95], lookAt: [0.0, 1.42, 0.0], fov: 43, pace: 'calm' },

      // 15 Ending: Lottery Closed + Jerry chilling with sunglasses & cash
      { frame: F_ENDING, pos: [-0.45, 1.58, 4.15], lookAt: [0.0, 1.25, 0.15], fov: 44, pace: 'calm', cut: true },
      { frame: TOTAL, pos: [0.45, 1.68, 4.45], lookAt: [0.0, 1.25, 0.15], fov: 45, pace: 'calm' },
    ],
    []
  );

  return (
    <group>
      <ambientLight intensity={0.78} color="#fff7ed" />
      <directionalLight
        position={[3.2, 5.4, 3.8]}
        intensity={1.55}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3.5, 3.0, 2.0]} intensity={0.5} color="#dbeafe" />

      <SplineCamera keyframes={camKeys} roomBounds={ROOM_BOUNDS} />

      {/* 01 HOOK */}
      {shot === 'hook' && (
        <group>
          <StoreInteriorSet />
          <DynamicActor
            position={[0, 0, 0.25]}
            rotationY={0}
            pose="arms_crossed_proud"
            emotion="happy"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
          <WinnerBoard3D
            position={[0, 2.24, 0.25]}
            header="LOTTERY WINNER"
            amount="$26,000,000"
            sub="(200 CRORE)"
            scale={0.78 * clamp01(f / 14)}
          />
          <CashStack3D position={[-0.85, 0.96, -0.65]} scale={1.1} />
          <CashStack3D position={[0.85, 0.96, -0.65]} scale={1.1} />
        </group>
      )}

      {/* 02 LEGAL HOOK */}
      {shot === 'legal_hook' && (
        <group>
          <InvestigatorOfficeSet />
          <DynamicActor
            position={[-0.55, 0, 0.25]}
            rotationY={0.2}
            pose="hold_paper_up"
            emotion="angry"
            frame={f}
            palette={PAL.investigator}
            headGear="parted_hair"
          />
          <DynamicActor
            position={[0.58, 0, 0.35]}
            rotationY={-0.2}
            pose="arms_crossed_proud"
            emotion="smug"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
          <StampBadge3D
            position={[0, 1.98, 0.35]}
            rotation={[0, 0, -0.05]}
            line1="INVESTIGATION"
            line2="100% LEGAL"
            borderColor="#16a34a"
            textColor="#15803d"
            showCheck
            scale={0.78 * clamp01((f - F_LEGAL_HOOK) / 12)}
          />
        </group>
      )}

      {/* 03 SETUP: Jerry's General Store */}
      {shot === 'setup' && (
        <group>
          <GeneralStoreExteriorSet />
          <DynamicActor
            position={[-0.45, 0, 0.55]}
            rotationY={0.22}
            pose="arms_crossed_proud"
            emotion="happy"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 04 BROCHURE */}
      {shot === 'brochure' && (
        <group>
          <StoreInteriorSet />
          <DynamicActor
            position={[0, 0, 0.25]}
            rotationY={0.05}
            pose="hold_paper_up"
            emotion="shocked"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
            rightHandProp={<BrochureProp3D />}
          />
        </group>
      )}

      {/* 05 RULES */}
      {shot === 'rules' && (
        <group>
          <MacroCounterSet />
          <LotteryRulesPaper3D
            position={[0, 1.52, -0.1]}
            scale={0.95 * clamp01((f - F_RULES) / 14)}
          />
        </group>
      )}

      {/* 06 MATH X-RAY */}
      {shot === 'math' && (
        <group>
          <StoreInteriorSet />
          <MathChalkboard3D position={[0.32, 1.62, -0.35]} scale={0.76} />
          <DynamicActor
            position={[-0.48, 0, 0.45]}
            rotationY={0.32}
            pose="point_accuse"
            emotion="smug"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 07 LOOPHOLE */}
      {shot === 'loophole' && <LotteryCompanyExteriorSet />}

      {/* 08 WIN 1: $3,600 -> $6,300 */}
      {shot === 'win1' && (
        <group>
          <MacroCounterSet />
          <WinComparisonBoard3D
            position={[0, 1.78, -0.25]}
            spent="$3,600"
            won="$6,300"
            scale={0.92}
          />
          <TicketStack3D position={[-0.55, 0.79, -0.1]} height={0.28} />
          <CashStack3D position={[0.55, 0.79, -0.1]} scale={1.15} />
        </group>
      )}

      {/* 09 WIN 2: $8,000 -> $15,000+ */}
      {shot === 'win2' && (
        <group>
          <MacroCounterSet />
          <WinComparisonBoard3D
            position={[0, 1.82, -0.25]}
            spent="$8,000"
            won="$15,000+"
            scale={0.95}
          />
          <TicketStack3D position={[-0.55, 0.79, -0.1]} height={0.44} />
          <CashStack3D position={[0.55, 0.79, -0.1]} scale={1.35} />
          <CashStack3D position={[0.55, 1.02, -0.1]} scale={1.25} />
        </group>
      )}

      {/* 10 QUOTE: Jerry laughing */}
      {shot === 'quote' && (
        <group>
          <KitchenHomeSet />
          <DynamicActor
            position={[0, 0, 0.25]}
            rotationY={0.05}
            pose="laugh_open"
            emotion="smug"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 11 GRIND: Kitchen table buried in ticket stacks */}
      {shot === 'grind' && (
        <group>
          <KitchenHomeSet isGrind />
          <DynamicActor
            position={[0, 0, -0.35]}
            rotationY={0}
            pose="hold_paper_up"
            emotion="happy"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 12 BIG WIN: $26,000,000 (200 Crore) */}
      {shot === 'bigwin' && (
        <group>
          <StoreInteriorSet />
          <DynamicActor
            position={[-0.55, 0, 0.35]}
            rotationY={0.2}
            pose="arms_crossed_proud"
            emotion="happy"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
          <WinnerBoard3D
            position={[0.35, 1.85, -0.1]}
            header="TOTAL WINNINGS"
            amount="$26,000,000"
            sub="(200 CRORE)"
            scale={0.78}
          />
          <CashStack3D position={[0.55, 0.96, -0.65]} scale={1.25} />
        </group>
      )}

      {/* 13 AUDIT: State Investigator vs Jerry */}
      {shot === 'audit' && (
        <group>
          <InvestigatorOfficeSet />
          <DynamicActor
            position={[-0.45, 0, -0.2]}
            rotationY={0.35}
            pose="hold_paper_up"
            emotion="angry"
            frame={f}
            palette={PAL.investigator}
            headGear="parted_hair"
          />
          <DynamicActor
            position={[0.55, 0, 0.45]}
            rotationY={-0.35}
            pose="idle"
            emotion="happy"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="black_frames"
            mustache
          />
        </group>
      )}

      {/* 14 VERDICT: Investigator shocked + Tickets/Rules/Math [OK] */}
      {shot === 'verdict' && (
        <group>
          <InvestigatorOfficeSet />
          <DynamicActor
            position={[-0.45, 0, 0.15]}
            rotationY={0.18}
            pose="hands_up_panic"
            emotion="shocked"
            frame={f}
            palette={PAL.investigator}
            headGear="parted_hair"
          />
          <AuditChecklist3D position={[0.36, 1.52, 0.1]} scale={0.74} />
          <StampBadge3D
            position={[0.32, 2.18, 0.25]}
            rotation={[0, -0.08, -0.06]}
            line1="100% LEGAL"
            line2="NO CRIME!"
            borderColor="#16a34a"
            textColor="#15803d"
            showCheck
            scale={0.60}
          />
        </group>
      )}

      {/* 15 ENDING: Lottery Closed + Jerry chilling with sunglasses & cash */}
      {shot === 'ending' && (
        <group>
          <KitchenHomeSet isEnding />
          <DynamicActor
            position={[0.32, 0, 0.35]}
            rotationY={-0.12}
            pose="recline_chill"
            emotion="smug"
            frame={f}
            palette={PAL.jerry}
            headGear="grey_curly"
            glasses="sunglasses"
            mustache
          />
        </group>
      )}
    </group>
  );
};

export const SetAfter: React.FC<P> = () => null;
