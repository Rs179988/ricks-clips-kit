// 07_vip_lounge v2.1 set: 360° VIP Airport Lounge (WorldShell), RiggedActor cast + wardrobe + 58 kawaii emotions,
// word-locked Catmull-Rom SplineCamera, in-world 3D loophole counter (1x -> 300x), and AmbientSteam.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {SPEAKER_SPANS, isSpeaking} from '../../engine/core/clock';
import {
  RiggedActor,
  seqRigged,
  HeadAddon,
  ChestAddon,
  HandProp,
  type RiggedBeat,
} from '../../engine/chars_rigged';
import {
  WorldShell,
  AmbientSteam,
  SplineCamera,
  buildCameraIntent,
  type CameraKeyframe,
} from '../../engine/world360';
import {SHOT_START as S} from './timeline';
import {PALETTES} from './cast';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '07_vip_lounge/voice.wav',
  bed: null,
};
export const useSetData = () => null;

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);

const MAT_CARPET = new THREE.MeshStandardMaterial({color: '#6e1924', roughness: 0.90, metalness: 0.02});
const MAT_BRASS = new THREE.MeshStandardMaterial({color: '#d4a348', roughness: 0.30, metalness: 0.75});
const MAT_WALNUT = new THREE.MeshStandardMaterial({color: '#3b2418', roughness: 0.62, metalness: 0.08});
const MAT_MARBLE = new THREE.MeshStandardMaterial({color: '#e8e2d5', roughness: 0.34, metalness: 0.06});
const MAT_LEATHER = new THREE.MeshStandardMaterial({color: '#4d1f26', roughness: 0.56, metalness: 0.06});
const MAT_CHROME = new THREE.MeshStandardMaterial({color: '#d5dce4', roughness: 0.25, metalness: 0.82});
const MAT_DARK_METAL = new THREE.MeshStandardMaterial({color: '#1b2029', roughness: 0.45, metalness: 0.45});
const MAT_GOLD_TICKET = new THREE.MeshStandardMaterial({
  color: '#f5c84c',
  emissive: '#b58014',
  emissiveIntensity: 0.35,
  roughness: 0.28,
  metalness: 0.62,
});
const MAT_HOLO_FRAME = new THREE.MeshStandardMaterial({
  color: '#20c997',
  emissive: '#10b981',
  emissiveIntensity: 0.85,
  roughness: 0.25,
  metalness: 0.3,
});
const MAT_CAL_PAPER = new THREE.MeshStandardMaterial({color: '#f8f4e8', roughness: 0.78, metalness: 0.02});
const MAT_CAL_HEADER = new THREE.MeshStandardMaterial({color: '#b82e28', roughness: 0.62, metalness: 0.08});

const TEX_CACHE = new Map<string, THREE.CanvasTexture>();

function makeBoardTexture(
  key: string,
  bg: string,
  border: string,
  line1: string,
  line2: string,
  fg: string
): THREE.CanvasTexture {
  const hit = TEX_CACHE.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 240;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = border;
  g.lineWidth = 10;
  g.strokeRect(10, 10, c.width - 20, c.height - 20);
  g.fillStyle = fg;
  g.font = 'bold 58px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(line1, c.width / 2, 92);
  g.fillStyle = border;
  g.font = 'bold 30px sans-serif';
  g.fillText(line2, c.width / 2, 174);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  TEX_CACHE.set(key, tex);
  return tex;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

// ---------- Word-Locked Catmull-Rom Camera Plan (12-18 shifts/min, zero CCTV front-lock) ----------
const CAM_KEYS: CameraKeyframe[] = [
  // 0:00-0:02.5 (0..75): PROP_MACRO_CU on gold First Class ticket at VIP desk (Frame 60 lands here)
  ...buildCameraIntent({
    intent: 'PROP_MACRO_CU',
    triggerFrame: 0,
    durationFrames: 72,
    target: [0.0, 1.04, -1.62],
    cut: true,
    leadFrames: 0,
  }),
  // 0:02.5-0:09.1 (75..275): HOOK_ORBIT_PULLBACK revealing Zhang + full 360 VIP Lounge
  ...buildCameraIntent({
    intent: 'HOOK_ORBIT_PULLBACK',
    triggerFrame: 78,
    durationFrames: 192,
    target: [-0.25, 1.05, -0.85],
    cut: false,
  }),
  // 0:09.1-0:17.6 (275..530): CONTEXT_HIGH_WIDE showing 360 lounge depth + desk + twilight window
  ...buildCameraIntent({
    intent: 'CONTEXT_HIGH_WIDE',
    triggerFrame: S.setup,
    durationFrames: 245,
    target: [0.0, 0.95, -0.65],
    cut: true,
  }),
  // 0:17.6-0:26.3 (530..791): Smooth 3/4 orbit onto Zhang seated on luxury sofa with steaming noodle bowl (Frame 580)
  {frame: S.lounge - 3, pos: [0.55, 1.65, 2.25], lookAt: [2.15, 0.98, 0.25], fov: 36, pace: 'story', cut: true},
  {frame: S.lounge + 130, pos: [0.25, 1.48, 1.75], lookAt: [2.15, 1.02, 0.25], fov: 33, pace: 'calm'},
  {frame: S.trick - 6, pos: [0.65, 1.55, 1.25], lookAt: [2.15, 1.02, 0.25], fov: 34, pace: 'story'},
  // 0:26.3-0:34.1 (791..1025): Sofa dining -> glide to VIP check-in desk reschedule
  {frame: S.trick, pos: [0.95, 1.62, 1.95], lookAt: [1.55, 1.08, -0.15], fov: 38, pace: 'story'},
  {frame: S.quote1 - 6, pos: [-1.45, 1.55, 1.15], lookAt: [-0.15, 1.25, -1.55], fov: 36, pace: 'story'},
  // 0:34.1-0:38.9 (1025..1169): [MANAGER] #1 DIALOGUE_2SHOT_TO_OTS on Female Manager (Frame 1060 lands here)
  ...buildCameraIntent({
    intent: 'DIALOGUE_2SHOT_TO_OTS',
    triggerFrame: S.quote1,
    durationFrames: 138,
    target: [0.32, 1.12, -2.15],
    cut: true,
  }),
  // 0:38.9-0:48.9 (1169..1467): INWORLD_XRAY_HOLD on glowing 3D loophole counter (1x -> 300x) above desk (Frame 1260)
  ...buildCameraIntent({
    intent: 'INWORLD_XRAY_HOLD',
    triggerFrame: S.cutaway_loophole,
    durationFrames: 290,
    target: [0.0, 1.65, -1.72],
    cut: true,
  }),
  // 0:48.9-0:54.5 (1467..1636): 3/4 orbit linking 300x counter + Zhang celebrating on sofa
  {frame: S.loop300 - 3, pos: [-1.35, 1.95, 1.55], lookAt: [0.75, 1.35, -0.85], fov: 40, pace: 'story'},
  {frame: S.caught - 6, pos: [0.65, 1.75, 2.35], lookAt: [1.45, 1.15, -0.25], fov: 38, pace: 'story'},
  // 0:54.5-1:00.6 (1636..1819): Red alert at desk monitor -> Female Manager shock
  {frame: S.caught - 3, pos: [-0.95, 1.48, 0.55], lookAt: [0.25, 1.25, -2.05], fov: 34, pace: 'action', cut: true},
  {frame: S.quote2 - 6, pos: [-0.45, 1.44, -0.15], lookAt: [0.32, 1.32, -2.25], fov: 30, pace: 'action'},
  // 1:00.6-1:05.3 (1819..1961): [MANAGER] #2 DIALOGUE_2SHOT_TO_OTS on yelling Female Manager
  ...buildCameraIntent({
    intent: 'DIALOGUE_2SHOT_TO_OTS',
    triggerFrame: S.quote2,
    durationFrames: 136,
    target: [0.35, 1.15, -2.10],
    cut: true,
  }),
  // 1:05.3-1:11.3 (1961..2140): 3/4 OTS confrontation as 2nd airline staff rushes into lounge
  {frame: S.confront - 3, pos: [-1.85, 1.72, 2.65], lookAt: [0.35, 1.15, -0.35], fov: 40, pace: 'action', cut: true},
  {frame: S.twist - 6, pos: [-1.25, 1.48, 1.85], lookAt: [0.15, 1.18, -0.25], fov: 35, pace: 'story'},
  // 1:11.3-1:17.3 (2140..2321): PROP_MACRO_CU on ticket fine-print -> Zhang calm reveal
  ...buildCameraIntent({
    intent: 'PROP_MACRO_CU',
    triggerFrame: S.twist,
    durationFrames: 95,
    target: [-0.28, 1.15, 0.25],
    cut: true,
  }),
  {frame: S.quote3 - 6, pos: [-1.05, 1.45, 1.75], lookAt: [-0.45, 1.28, 0.15], fov: 34, pace: 'calm'},
  // 1:17.3-1:21.9 (2321..2459): [ZHANG] calm deadpan 3/4 MCU ("Theek hai, cancel karo, poora refund do!")
  {frame: S.quote3 - 3, pos: [-1.15, 1.42, 1.65], lookAt: [-0.45, 1.32, 0.15], fov: 31, pace: 'calm', cut: true},
  {frame: S.settle - 6, pos: [-0.95, 1.40, 1.42], lookAt: [-0.45, 1.32, 0.15], fov: 29, pace: 'calm'},
  // 1:21.9-1:25.7 (2459..2572): TWIST_CU_TO_PULLBACK refund handoff & defeated staff
  ...buildCameraIntent({
    intent: 'TWIST_CU_TO_PULLBACK',
    triggerFrame: S.settle,
    durationFrames: 108,
    target: [0.15, 1.05, -0.15],
    cut: true,
  }),
  // 1:25.7-1:30.8 (2572..2725): KARMIC_CALM_ENDING slow crane pull-back (defeated staff + satisfied Zhang)
  ...buildCameraIntent({
    intent: 'KARMIC_CALM_ENDING',
    triggerFrame: S.receipt,
    durationFrames: 150,
    target: [0.15, 1.05, -0.35],
    cut: false,
  }),
];

// ---------- Mixamo Action + 58 Kawaii Emotion Timelines (seqRigged) ----------
const ZHANG_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'action_point', emotion: 'cat_smug'},
  {startFrame: S.setup, action: 'talk_normal', emotion: 'cheeky_grin'},
  {startFrame: S.lounge, action: 'sit_idle', emotion: 'love_bliss'},
  {startFrame: S.lounge + 110, action: 'sit_talk', emotion: 'beaming_happy'},
  {startFrame: S.trick, action: 'sit_laugh', emotion: 'happy_cat_squint'},
  {startFrame: S.trick + 115, action: 'walk_normal', emotion: 'content_smile'},
  {startFrame: S.trick + 170, action: 'talk_normal', emotion: 'cute_smile'},
  {startFrame: S.quote1, action: 'react_thankful', emotion: 'wink_smile'},
  {startFrame: S.cutaway_loophole, action: 'sit_idle', emotion: 'cat_smug'},
  {startFrame: S.loop300, action: 'sit_clap', emotion: 'star_grin'},
  {startFrame: S.caught, action: 'sit_idle', emotion: 'content_smile'},
  {startFrame: S.confront, action: 'idle_neutral', emotion: 'deadpan_flat'},
  {startFrame: S.twist, action: 'action_point', emotion: 'smug_side_smirk'},
  {startFrame: S.quote3, action: 'talk_normal', emotion: 'wink_smile'},
  {startFrame: S.settle, action: 'react_laugh', emotion: 'cheeky_grin'},
  {startFrame: S.receipt, action: 'idle_neutral', emotion: 'cool_shades'},
];

const MANAGER_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'idle_neutral', emotion: 'gentle_blush_smile'},
  {startFrame: S.setup, action: 'prop_typing', emotion: 'content_smile'},
  {startFrame: S.trick + 150, action: 'prop_typing', emotion: 'cute_smile'},
  {startFrame: S.quote1, action: 'talk_normal', emotion: 'beaming_happy'},
  {startFrame: S.cutaway_loophole, action: 'prop_typing', emotion: 'neutral_blush'},
  {startFrame: S.caught, action: 'react_shock', emotion: 'wide_stare_shock', loop: false},
  {startFrame: S.caught + 75, action: 'react_panic', emotion: 'panic_sweat_heavy'},
  {startFrame: S.quote2, action: 'talk_arguing', emotion: 'furious_steam'},
  {startFrame: S.confront, action: 'talk_arguing', emotion: 'angry_vein'},
  {startFrame: S.twist, action: 'react_shock', emotion: 'confused_question'},
  {startFrame: S.quote3, action: 'idle_sad', emotion: 'worried_sweat'},
  {startFrame: S.settle, action: 'react_defeated', emotion: 'dizzy_spiral'},
  {startFrame: S.receipt, action: 'idle_sad', emotion: 'tear_sad'},
];

const STAFF2_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'idle_neutral', emotion: 'neutral_blush'},
  {startFrame: S.confront, action: 'run_panic', emotion: 'panic_sweat_heavy', speed: 1.15},
  {startFrame: S.confront + 68, action: 'talk_arguing', emotion: 'angry_vein'},
  {startFrame: S.twist, action: 'action_look_around', emotion: 'confused_question'},
  {startFrame: S.quote3, action: 'react_shock', emotion: 'wide_stare_shock'},
  {startFrame: S.settle, action: 'react_defeated', emotion: 'nervous_grit'},
  {startFrame: S.receipt, action: 'idle_sad', emotion: 'sad_closed'},
];

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const zhangSeq = seqRigged(f, ZHANG_BEATS, 8);
  const managerSeq = seqRigged(f, MANAGER_BEATS, 8);
  const staff2Seq = seqRigged(f, STAFF2_BEATS, 8);

  const mgrSpeaking = isSpeaking(SPEAKER_SPANS, 'manager', f);
  const zhangSpeaking = isSpeaking(SPEAKER_SPANS, 'zhang', f);

  // Zhang world position: seated on luxury sofa during buffet/loop, standing at desk/carpet for check-in & climax
  const isZhangSeated =
    (f >= S.lounge && f < S.trick + 115) ||
    (f >= S.cutaway_loophole && f < S.confront);

  let zhangPos: [number, number, number] = [-0.55, 0, -0.82];
  let zhangRotY = 0.28;
  if (isZhangSeated) {
    // Seated cleanly on the burgundy leather sofa cushion facing the noodle buffet & camera
    zhangPos = [2.15, 0.0, 0.25];
    zhangRotY = -1.12;
  } else if (f >= S.trick + 115 && f < S.trick + 170) {
    const walkT = clamp01((f - (S.trick + 115)) / 55);
    zhangPos = [lerp(1.65, -0.42, walkT), 0, lerp(0.15, -0.85, walkT)];
    zhangRotY = -0.65;
  } else if (f >= S.trick + 170 && f < S.cutaway_loophole) {
    zhangPos = [-0.42, 0, -0.85];
    zhangRotY = 2.75; // facing Female Manager across check-in desk
  } else if (f >= S.confront) {
    zhangPos = [-0.45, 0, 0.15];
    zhangRotY = 0.72; // facing Manager & Staff2 on red carpet
  }

  // Female Manager world position: behind VIP check-in desk -> steps onto carpet for confrontation
  let mgrPos: [number, number, number] = [0.35, 0, -2.42];
  let mgrRotY = -0.15;
  if (f >= S.confront) {
    const stepT = clamp01((f - S.confront) / 45);
    mgrPos = [lerp(0.35, 0.68, stepT), 0, lerp(-2.25, -0.35, stepT)];
    mgrRotY = -0.78;
  }

  // 2nd Airline Staff: off-stage until confront, rushes in via run_panic onto carpet
  const showStaff2 = f >= S.confront - 5;
  const rushT = clamp01((f - S.confront) / 68);
  const staff2Pos: [number, number, number] = [
    lerp(-3.8, 1.38, rushT),
    0,
    lerp(-1.2, 0.08, rushT),
  ];
  const staff2RotY = rushT < 0.95 ? 1.25 : -1.18;

  // Dynamic HandProps for Zhang (ZERO air-talking!)
  const zhangPropKind =
    isZhangSeated
      ? 'noodle_bowl'
      : f >= S.settle
        ? 'money_stack'
        : 'ticket';

  // Alert state on check-in terminal monitor
  const isAlert = f >= S.caught && f < S.settle;

  // In-world 3D loophole counter (frames 1169..1636 — NO void cutaway!)
  const showLoophole3D = f >= S.cutaway_loophole - 4 && f < S.caught;
  const loopProgress = clamp01((f - S.cutaway_loophole) / (S.caught - S.cutaway_loophole - 25));
  const loopCount = Math.max(1, Math.min(300, Math.round(1 + Math.pow(loopProgress, 2.2) * 299)));
  const displayCount = loopCount < 20 ? loopCount : Math.min(300, Math.round(loopCount / 5) * 5);

  // Cached textures
  const wallBoardTex = useMemo(
    () =>
      f >= S.receipt
        ? makeBoardTexture(
            'wall_board_end',
            '#101926',
            '#f5c84c',
            '300 MEALS • ¥0 SPENT',
            '100% LEGAL REFUND • XI\'AN VIP LOUNGE',
            '#fff4d2'
          )
        : makeBoardTexture(
            'wall_board_vip',
            '#101926',
            '#d4a348',
            'XI\'AN VIP LOUNGE',
            'CHINA EASTERN • FIRST CLASS',
            '#f2ead9'
          ),
    [f >= S.receipt]
  );

  const monitorTex = useMemo(
    () =>
      isAlert
        ? makeBoardTexture('mon_alert', '#3d0909', '#ff4d4f', 'ALERT: 300x', 'SAME TICKET RESCHEDULED', '#ffffff')
        : makeBoardTexture('mon_ok', '#0f283d', '#4cc9f0', 'FLIGHT SHIFT', 'NEXT DAY • ¥0 FEE', '#e8f7ff'),
    [isAlert]
  );

  const loopholeTex = makeBoardTexture(
    `loop_cnt_${displayCount}`,
    '#0b1f29',
    '#34e0a1',
    `${displayCount}x FREE VIP`,
    'EAT -> RESCHEDULE +1 DAY -> REPEAT',
    '#ffe066'
  );

  const calFlipAngle = ((f - S.cutaway_loophole) * 0.14) % (Math.PI * 2);
  const ticketOrbit = (f - S.cutaway_loophole) * 0.055;

  return (
    <>
      {/* Word-Locked Catmull-Rom 3-Speed SplineCamera */}
      <SplineCamera keyframes={CAM_KEYS} />

      {/* 360° Enclosed VIP Airport Lounge (NO floating DioramaPlinth!) */}
      <WorldShell preset="indoor_lounge" wallColor="#1a2233" floorColor="#382920" accentColor="#d4a348">
        {/* Red Carpet Runner with Gold Trim */}
        <mesh geometry={BOX} material={MAT_CARPET} position={[0, 0.008, 0.25]} scale={[2.1, 0.016, 9.2]} receiveShadow />
        <mesh geometry={BOX} material={MAT_BRASS} position={[-1.06, 0.012, 0.25]} scale={[0.04, 0.012, 9.2]} />
        <mesh geometry={BOX} material={MAT_BRASS} position={[1.06, 0.012, 0.25]} scale={[0.04, 0.012, 9.2]} />

        {/* Back Wall Recessed Airport Flight Board (in-world architectural screen, not a floating billboard) */}
        <group position={[0, 3.15, -5.82]}>
          <mesh geometry={BOX} material={MAT_DARK_METAL} scale={[4.4, 1.68, 0.08]} />
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[4.15, 1.48]} />
            <meshStandardMaterial
              map={wallBoardTex}
              emissive="#1c2c42"
              emissiveIntensity={0.35}
              roughness={0.35}
            />
          </mesh>
        </group>

        {/* VIP Check-In Desk (z = -1.80) */}
        <group position={[0, 0, -1.80]}>
          <mesh geometry={BOX} material={MAT_WALNUT} position={[0, 0.48, 0]} scale={[2.65, 0.96, 0.82]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_MARBLE} position={[0, 0.98, 0]} scale={[2.76, 0.06, 0.90]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_BRASS} position={[0, 0.92, 0.42]} scale={[2.70, 0.035, 0.03]} />

          {/* Desk Computer Terminal Monitor */}
          <group position={[0.68, 1.01, -0.05]} rotation={[0, -0.35, 0]}>
            <mesh geometry={BOX} material={MAT_DARK_METAL} position={[0, 0.09, 0]} scale={[0.07, 0.18, 0.07]} />
            <mesh geometry={BOX} material={MAT_DARK_METAL} position={[0, 0.30, 0]} scale={[0.58, 0.36, 0.04]} castShadow />
            <mesh position={[0, 0.30, 0.025]}>
              <planeGeometry args={[0.52, 0.30]} />
              <meshStandardMaterial
                map={monitorTex}
                emissive={isAlert ? '#ff2a2a' : '#1b6ca8'}
                emissiveIntensity={isAlert ? 0.95 : 0.45}
                roughness={0.3}
              />
            </mesh>
          </group>

          {/* Hero Gold First Class Ticket on Desk for 0:00-0:02.5 PROP_MACRO_CU */}
          {f < 90 && (
            <group position={[0.0, 1.035, 0.18]} rotation={[0, 0.22, 0]}>
              <mesh geometry={BOX} material={MAT_GOLD_TICKET} scale={[0.32, 0.012, 0.14]} castShadow />
              <mesh geometry={BOX} material={MAT_DARK_METAL} position={[-0.08, 0.008, 0]} scale={[0.07, 0.004, 0.11]} />
            </group>
          )}
        </group>

        {/* Luxury Tufted Leather Sofa + Brass Coffee Table (x = 2.45, z = 0.25) */}
        <group position={[2.45, 0, 0.25]} rotation={[0, -Math.PI / 2, 0]}>
          {/* Sofa seat base */}
          <mesh geometry={BOX} material={MAT_LEATHER} position={[0, 0.26, 0]} scale={[1.65, 0.44, 0.88]} castShadow receiveShadow />
          {/* Sofa backrest */}
          <mesh geometry={BOX} material={MAT_LEATHER} position={[0, 0.66, -0.34]} scale={[1.65, 0.62, 0.24]} castShadow receiveShadow />
          {/* Sofa armrests */}
          <mesh geometry={BOX} material={MAT_LEATHER} position={[-0.74, 0.48, 0.02]} scale={[0.18, 0.44, 0.86]} castShadow />
          <mesh geometry={BOX} material={MAT_LEATHER} position={[0.74, 0.48, 0.02]} scale={[0.18, 0.44, 0.86]} castShadow />
          {/* Brass legs */}
          {[-0.72, 0.72].map((lx, i) => (
            <mesh key={i} geometry={CYL} material={MAT_BRASS} position={[lx, 0.06, 0.34]} scale={[0.03, 0.12, 0.03]} />
          ))}
          {/* Low marble coffee table in front of sofa */}
          <mesh geometry={BOX} material={MAT_MARBLE} position={[0, 0.42, 0.92]} scale={[0.92, 0.05, 0.52]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_BRASS} position={[0, 0.21, 0.92]} scale={[0.76, 0.40, 0.38]} />
        </group>

        {/* VIP Noodle Buffet Table + Chrome Chafing Dishes + AmbientSteam (x = -2.65, z = 0.25) */}
        <group position={[-2.65, 0, 0.25]} rotation={[0, Math.PI / 2, 0]}>
          <mesh geometry={BOX} material={MAT_WALNUT} position={[0, 0.44, 0]} scale={[2.1, 0.88, 0.85]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_MARBLE} position={[0, 0.90, 0]} scale={[2.2, 0.06, 0.92]} castShadow receiveShadow />
          {[-0.58, 0.0, 0.58].map((bx, i) => (
            <group key={i} position={[bx, 0.98, 0]}>
              <mesh geometry={BOX} material={MAT_CHROME} scale={[0.42, 0.14, 0.34]} castShadow />
              <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.11, 0]} scale={[0.04, 0.06, 0.04]} />
            </group>
          ))}
          <AmbientSteam position={[-0.58, 1.12, 0]} count={6} scale={0.95} />
          <AmbientSteam position={[0.0, 1.12, 0]} count={6} scale={1.1} />
          <AmbientSteam position={[0.58, 1.12, 0]} count={5} scale={0.85} />
        </group>

        {/* Steam rising directly above Zhang's hot noodle bowl while seated on the sofa */}
        {isZhangSeated && <AmbientSteam position={[1.82, 1.05, 0.22]} count={7} scale={0.75} />}

        {/* IN-WORLD 3D LOOPHOLE COUNTER (1x -> 300x) + FLIPPING CALENDAR ABOVE VIP DESK (NO VOID CUTAWAY!) */}
        {showLoophole3D && (
          <group position={[0, 1.88, -1.72]}>
            {/* Glowing emerald-gold holographic counter frame */}
            <mesh geometry={BOX} material={MAT_HOLO_FRAME} scale={[1.64, 0.68, 0.05]} />
            <mesh position={[0, 0, 0.032]}>
              <planeGeometry args={[1.54, 0.58]} />
              <meshStandardMaterial
                map={loopholeTex}
                emissive="#10b981"
                emissiveIntensity={0.45}
                roughness={0.25}
              />
            </mesh>

            {/* Flipping 3D Calendar Prop beside counter */}
            <group position={[1.05, -0.05, 0.12]} rotation={[0, -0.25, 0]}>
              <mesh geometry={BOX} material={MAT_CAL_PAPER} scale={[0.36, 0.42, 0.06]} castShadow />
              <mesh geometry={BOX} material={MAT_CAL_HEADER} position={[0, 0.16, 0.01]} scale={[0.37, 0.10, 0.065]} />
              <mesh
                geometry={BOX}
                material={MAT_CAL_PAPER}
                position={[0, 0.12, 0.04]}
                rotation={[-calFlipAngle, 0, 0]}
                scale={[0.33, 0.28, 0.012]}
              />
            </group>

            {/* Orbiting 3D Gold First Class Ticket */}
            <group position={[Math.cos(ticketOrbit) * 1.02, Math.sin(ticketOrbit) * 0.28, 0.22]} rotation={[0.2, ticketOrbit, 0]}>
              <mesh geometry={BOX} material={MAT_GOLD_TICKET} scale={[0.34, 0.16, 0.018]} />
            </group>
          </group>
        )}

        {/* ---------- DYNAMIC RIGGED ACTORS (v2.1 Mixamo + Wardrobe + 58 Kawaii Emotions) ---------- */}

        {/* 1. ZHANG (Protagonist) */}
        <RiggedActor
          position={zhangPos}
          rotationY={zhangRotY}
          action={zhangSpeaking ? 'talk_normal' : zhangSeq.action}
          fromAction={zhangSeq.fromAction}
          blend={zhangSeq.blend}
          localFrame={zhangSeq.localFrame}
          speed={zhangSeq.speed}
          loop={zhangSeq.loop}
          palette={PALETTES.zhang}
          emotion={zhangSeq.emotion}
          headSlot={
            <>
              <HeadAddon kind="hair_parted" color="#1c1918" />
              <HeadAddon kind="glasses_round" color="#22252d" />
            </>
          }
          chestSlot={<ChestAddon kind="suit_tie" color="#9e2a38" />}
          rightHandSlot={<HandProp kind={zhangPropKind} />}
        />

        {/* 2. FEMALE AIRLINE MANAGER (Matches Hindi VO: "manager boli / chillayi") */}
        <RiggedActor
          position={mgrPos}
          rotationY={mgrRotY}
          action={mgrSpeaking ? (f >= S.quote2 ? 'talk_arguing' : 'talk_normal') : managerSeq.action}
          fromAction={managerSeq.fromAction}
          blend={managerSeq.blend}
          localFrame={managerSeq.localFrame}
          speed={managerSeq.speed}
          loop={managerSeq.loop}
          palette={PALETTES.manager}
          emotion={managerSeq.emotion}
          headSlot={<HeadAddon kind="hair_bun" color="#1b1615" accent="#d4a348" />}
          chestSlot={<ChestAddon kind="airline_scarf_badge" color="#c4322a" accent="#e5b34c" />}
          leftHandSlot={<HandProp kind="notepad" />}
        />

        {/* 3. 2ND AIRLINE STAFF (Rushes in during climax confrontation) */}
        {showStaff2 && (
          <RiggedActor
            position={staff2Pos}
            rotationY={staff2RotY}
            action={staff2Seq.action}
            fromAction={staff2Seq.fromAction}
            blend={staff2Seq.blend}
            localFrame={staff2Seq.localFrame}
            speed={staff2Seq.speed}
            loop={staff2Seq.loop}
            palette={PALETTES.staff2}
            emotion={staff2Seq.emotion}
            headSlot={<HeadAddon kind="hair_spiky" color="#211d1b" />}
            chestSlot={<ChestAddon kind="airline_scarf_badge" color="#1f4e8c" accent="#e5b34c" />}
            rightHandSlot={<HandProp kind="phone" />}
          />
        )}
      </WorldShell>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
