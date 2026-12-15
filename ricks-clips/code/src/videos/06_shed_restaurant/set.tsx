// 06_shed_restaurant v2.1 set: 360° South London Twilight Backyard (WorldShell), RiggedActor cast + wardrobe + 58 emotions,
// word-locked Catmull-Rom SplineCamera, in-world fake-food table & live TripAdvisor rank meter, candlelit table & £1 microwave.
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
  voice: '06_shed_restaurant/voice.wav',
  bed: null,
};
export const useSetData = () => null;

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const SPH = new THREE.SphereGeometry(1, 16, 12);

const MAT_SHED_WOOD = new THREE.MeshStandardMaterial({color: '#5a3f2d', roughness: 0.86, metalness: 0.04});
const MAT_SHED_TRIM = new THREE.MeshStandardMaterial({color: '#2e2119', roughness: 0.82, metalness: 0.06});
const MAT_ROOF = new THREE.MeshStandardMaterial({color: '#2d3540', roughness: 0.74, metalness: 0.16});
const MAT_DOOR = new THREE.MeshStandardMaterial({color: '#6e4d36', roughness: 0.80, metalness: 0.05});
const MAT_WIN_GLOW = new THREE.MeshStandardMaterial({color: '#ffe2a6', emissive: '#ffae42', emissiveIntensity: 1.4, roughness: 0.3});
const MAT_BRASS = new THREE.MeshStandardMaterial({color: '#d4a348', roughness: 0.32, metalness: 0.65});
const MAT_DESK_BODY = new THREE.MeshStandardMaterial({color: '#34261d', roughness: 0.82, metalness: 0.06});
const MAT_DESK_TOP = new THREE.MeshStandardMaterial({color: '#7a5233', roughness: 0.64, metalness: 0.08});
const MAT_LAPTOP = new THREE.MeshStandardMaterial({color: '#242932', roughness: 0.46, metalness: 0.32});
const MAT_LINEN = new THREE.MeshStandardMaterial({color: '#f2ecde', roughness: 0.86, metalness: 0.02});
const MAT_PLATE = new THREE.MeshStandardMaterial({color: '#f7f4ee', roughness: 0.34, metalness: 0.06});
const MAT_SLATE = new THREE.MeshStandardMaterial({color: '#252b36', roughness: 0.72, metalness: 0.08});
const MAT_WINE = new THREE.MeshStandardMaterial({color: '#7a1924', roughness: 0.28, metalness: 0.1});
const MAT_FLAME = new THREE.MeshStandardMaterial({color: '#ffe89c', emissive: '#ffaa2b', emissiveIntensity: 2.2, roughness: 0.2});
const MAT_MICRO_BODY = new THREE.MeshStandardMaterial({color: '#d0d7de', roughness: 0.42, metalness: 0.34});
const MAT_MICRO_GLOW = new THREE.MeshStandardMaterial({color: '#ffcf70', emissive: '#ff9d2e', emissiveIntensity: 1.5, roughness: 0.3});
const MAT_BOX_RED = new THREE.MeshStandardMaterial({color: '#b82e28', roughness: 0.72, metalness: 0.05});
const MAT_FOAM = new THREE.MeshStandardMaterial({color: '#f8fafc', roughness: 0.36, metalness: 0.02});
const MAT_TABLET_BLUE = new THREE.MeshStandardMaterial({color: '#2c7ac9', roughness: 0.50, metalness: 0.06});
const MAT_SKIN = new THREE.MeshStandardMaterial({color: '#e8bf9e', roughness: 0.78, metalness: 0.03});
const MAT_YOLK = new THREE.MeshStandardMaterial({color: '#f5b027', emissive: '#d98a00', emissiveIntensity: 0.25, roughness: 0.32});
const MAT_GARNISH = new THREE.MeshStandardMaterial({color: '#2b7a4b', roughness: 0.72, metalness: 0.04});
const MAT_CHAIR = new THREE.MeshStandardMaterial({color: '#3d281c', roughness: 0.75, metalness: 0.06});
const MAT_HOLO_GREEN = new THREE.MeshStandardMaterial({color: '#10b981', emissive: '#10b981', emissiveIntensity: 0.75, roughness: 0.28});

const TEX_CACHE = new Map<string, THREE.CanvasTexture>();

function makeSignTexture(key: string, bg: string, border: string, title: string, sub: string, fg: string): THREE.CanvasTexture {
  const hit = TEX_CACHE.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = border;
  g.lineWidth = 10;
  g.strokeRect(10, 10, c.width - 20, c.height - 20);
  g.fillStyle = fg;
  g.font = 'bold 42px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(title, c.width / 2, 74);
  g.font = 'bold 26px sans-serif';
  g.fillStyle = border;
  g.fillText(sub, c.width / 2, 134);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  TEX_CACHE.set(key, tex);
  return tex;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- Word-Locked Catmull-Rom Camera Plan (Zero CCTV Front-Lock, Zero Void Cutaways) ----------
const CAM_KEYS: CameraKeyframe[] = [
  // 0:00-0:02.5 (0..75): PROP_MACRO_CU on brass "THE SHED AT DULWICH" sign
  ...buildCameraIntent({
    intent: 'PROP_MACRO_CU',
    triggerFrame: 0,
    durationFrames: 72,
    target: [0, 1.78, -1.68],
    cut: true,
    leadFrames: 0,
  }),
  // 0:02.5-0:08.4 (75..252): HOOK_ORBIT_PULLBACK revealing Oobah + Critic + 360 South London backyard
  ...buildCameraIntent({
    intent: 'HOOK_ORBIT_PULLBACK',
    triggerFrame: 78,
    durationFrames: 170,
    target: [0, 1.10, -0.55],
    cut: false,
  }),
  // 0:08.4-0:14.6 (252..438): CONTEXT_HIGH_WIDE showing full 360 backyard, wooden fences & lit London townhouses
  ...buildCameraIntent({
    intent: 'CONTEXT_HIGH_WIDE',
    triggerFrame: S.south_london,
    durationFrames: 180,
    target: [0, 0.95, -0.95],
    cut: true,
  }),
  // 0:14.6-0:18.4 (438..552): 3/4 side push-in on Oobah typing fake reviews at laptop workbench
  {frame: S.fake_reviews_past - 3, pos: [-1.85, 1.48, 0.85], lookAt: [-0.25, 1.12, -0.55], fov: 35, pace: 'story', cut: true},
  {frame: S.idea - 6, pos: [-1.35, 1.38, 0.45], lookAt: [-0.25, 1.15, -0.55], fov: 32, pace: 'story'},
  // 0:18.4-0:25.1 (552..753): Smooth 3/4 orbit onto Oobah eureka moment
  {frame: S.idea - 3, pos: [1.35, 1.52, 1.55], lookAt: [-0.25, 1.25, -0.25], fov: 36, pace: 'story', cut: true},
  {frame: S.listing - 6, pos: [0.65, 1.44, 1.25], lookAt: [-0.25, 1.25, -0.25], fov: 33, pace: 'calm'},
  // 0:25.1-0:39.9 (753..1197): 3/4 two-shots (Oobah + Friend listing -> Oobah + intrigued VIP guest)
  {frame: S.listing - 3, pos: [-1.65, 1.62, 2.35], lookAt: [0.15, 1.15, -0.35], fov: 38, pace: 'story', cut: true},
  {frame: S.moods_menu - 3, pos: [1.75, 1.58, 2.35], lookAt: [0.15, 1.15, -0.25], fov: 38, pace: 'story'},
  {frame: S.cutaway_fake_food - 6, pos: [1.15, 1.48, 1.95], lookAt: [0.10, 1.15, -0.25], fov: 35, pace: 'story'},
  // 0:39.9-0:47.1 (1197..1413): INWORLD_XRAY_HOLD over physical shaving foam, dishwasher tablet & bare-foot plate on table!
  ...buildCameraIntent({
    intent: 'INWORLD_XRAY_HOLD',
    triggerFrame: S.cutaway_fake_food,
    durationFrames: 210,
    target: [0.0, 1.02, -0.55],
    cut: true,
  }),
  // 0:47.1-0:56.7 (1413..1701): 3/4 orbit watching Oobah snap 5-star photos & live rank climb past 18,000+
  {frame: S.five_star_photos - 3, pos: [-1.55, 1.62, 1.85], lookAt: [0.0, 1.28, -0.55], fov: 38, pace: 'story', cut: true},
  {frame: S.climbing_ranks, pos: [1.45, 1.75, 2.05], lookAt: [0.0, 1.42, -0.55], fov: 38, pace: 'action'},
  {frame: S.rank_one - 6, pos: [0.85, 1.68, 1.85], lookAt: [0.0, 1.45, -0.55], fov: 35, pace: 'action'},
  // 0:56.7-1:00.8 (1701..1824): TWIST_CU_TO_PULLBACK on #1 LONDON live rank reveal
  ...buildCameraIntent({
    intent: 'TWIST_CU_TO_PULLBACK',
    triggerFrame: S.rank_one,
    durationFrames: 118,
    target: [0.0, 1.38, -0.55],
    cut: true,
  }),
  // 1:00.8-1:04.4 (1824..1932): 3/4 shot of posh Critic & VIP frantically calling on phones
  {frame: S.phones_ringing - 3, pos: [-1.65, 1.58, 2.55], lookAt: [0.35, 1.15, 0.35], fov: 38, pace: 'action', cut: true},
  {frame: S.critic_plea - 6, pos: [-0.95, 1.48, 2.15], lookAt: [0.45, 1.18, 0.35], fov: 35, pace: 'story'},
  // 1:04.4-1:09.3 (1932..2079): [CRITIC] #1 DIALOGUE_2SHOT_TO_OTS push-in on desperate Critic
  ...buildCameraIntent({
    intent: 'DIALOGUE_2SHOT_TO_OTS',
    triggerFrame: S.critic_plea,
    durationFrames: 140,
    target: [0.48, 1.12, 0.32],
    cut: true,
  }),
  // 1:09.3-1:15.3 (2079..2259): Warm candlelit 360 backyard opening night wide glide
  ...buildCameraIntent({
    intent: 'CONTEXT_HIGH_WIDE',
    triggerFrame: S.opening_night,
    durationFrames: 174,
    target: [0.0, 0.98, -0.55],
    cut: true,
  }),
  // 1:15.3-1:20.9 (2259..2427): [OOBAH] #2 DIALOGUE_2SHOT_TO_OTS backstage beside glowing microwave + £1 FROZEN boxes
  ...buildCameraIntent({
    intent: 'DIALOGUE_2SHOT_TO_OTS',
    triggerFrame: S.backstage_plan,
    durationFrames: 162,
    target: [-1.45, 1.12, -0.88],
    cut: true,
  }),
  // 1:20.9-1:26.0 (2427..2580): Smooth 3/4 glide following Waiter serving cloche onto candlelit table
  {frame: S.fancy_plating - 3, pos: [-1.85, 1.58, 1.55], lookAt: [-0.25, 1.12, -0.55], fov: 38, pace: 'story', cut: true},
  {frame: S.critic_taste - 6, pos: [1.35, 1.48, 1.65], lookAt: [0.15, 1.08, -0.55], fov: 35, pace: 'story'},
  // 1:26.0-1:33.4 (2580..2802): [CRITIC] #3 Calm 3/4 MCU on seated Critic praising "luxury taste"
  {frame: S.critic_taste - 3, pos: [-1.25, 1.42, 1.35], lookAt: [0.55, 1.06, -0.45], fov: 33, pace: 'calm', cut: true},
  {frame: S.guests_leave - 6, pos: [-0.85, 1.38, 1.05], lookAt: [0.55, 1.06, -0.45], fov: 30, pace: 'calm'},
  // 1:33.4-1:35.9 (2802..2877): Delighted VIP guests waving goodbye
  {frame: S.guests_leave - 3, pos: [1.45, 1.55, 2.45], lookAt: [0.0, 1.15, 0.25], fov: 38, pace: 'story', cut: true},
  {frame: S.mirror_end - 6, pos: [0.85, 1.52, 2.35], lookAt: [0.0, 1.15, 0.25], fov: 38, pace: 'story'},
  // 1:35.9-1:42.4 (2877..3073): KARMIC_CALM_ENDING slow crane pull-back (smirking Oobah + £1 microwave + shocked Critic)
  ...buildCameraIntent({
    intent: 'KARMIC_CALM_ENDING',
    triggerFrame: S.mirror_end,
    durationFrames: 190,
    target: [-0.25, 1.08, -0.45],
    cut: true,
  }),
];

// ---------- Mixamo Action + 58 Kawaii Emotion Timelines (seqRigged) ----------
const OOBAH_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'action_point', emotion: 'cat_smug'},
  {startFrame: S.south_london, action: 'react_shrug', emotion: 'content_smile'},
  {startFrame: S.fake_reviews_past, action: 'prop_typing', emotion: 'smug_side_smirk'},
  {startFrame: S.idea, action: 'action_think', emotion: 'confused_question'},
  {startFrame: S.idea + 70, action: 'action_point', emotion: 'eureka_excited'},
  {startFrame: S.listing, action: 'prop_typing', emotion: 'cheeky_grin'},
  {startFrame: S.moods_menu, action: 'talk_normal', emotion: 'wink_smile'},
  {startFrame: S.cutaway_fake_food, action: 'prop_phone', emotion: 'giggle_squint'},
  {startFrame: S.five_star_photos, action: 'react_clap', emotion: 'star_grin'},
  {startFrame: S.climbing_ranks, action: 'react_laugh', emotion: 'beaming_happy'},
  {startFrame: S.rank_one, action: 'react_dance_silly', emotion: 'cheeky_grin'},
  {startFrame: S.phones_ringing, action: 'prop_phone', emotion: 'happy_cat_squint'},
  {startFrame: S.opening_night, action: 'action_wave', emotion: 'cute_smile'},
  {startFrame: S.backstage_plan, action: 'talk_normal', emotion: 'cheeky_grin'},
  {startFrame: S.fancy_plating, action: 'react_laugh', emotion: 'wink_smile'},
  {startFrame: S.critic_taste, action: 'idle_neutral', emotion: 'cat_smug'},
  {startFrame: S.mirror_end, action: 'action_point', emotion: 'cool_shades'},
];

const CRITIC_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'idle_neutral', emotion: 'suspicious_flat'},
  {startFrame: S.phones_ringing, action: 'prop_phone', emotion: 'worried_sweat'},
  {startFrame: S.critic_plea, action: 'prop_phone', emotion: 'begging_plead'},
  {startFrame: S.opening_night, action: 'walk_normal', emotion: 'beaming_happy'},
  {startFrame: S.fancy_plating, action: 'sit_idle', emotion: 'sparkle_happy'},
  {startFrame: S.critic_taste, action: 'sit_talk', emotion: 'star_eyes'},
  {startFrame: S.critic_taste + 115, action: 'sit_clap', emotion: 'love_bliss'},
  {startFrame: S.mirror_end, action: 'react_shock', emotion: 'wide_stare_shock', loop: false},
  {startFrame: S.mirror_end + 80, action: 'react_defeated', emotion: 'dizzy_spiral'},
];

const VIP1_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'idle_neutral', emotion: 'neutral_blush'},
  {startFrame: S.moods_menu, action: 'action_think', emotion: 'confused_question'},
  {startFrame: S.phones_ringing, action: 'prop_phone', emotion: 'panic_sweat'},
  {startFrame: S.opening_night, action: 'action_look_around', emotion: 'sparkle_happy'},
  {startFrame: S.fancy_plating, action: 'sit_idle', emotion: 'gentle_blush_smile'},
  {startFrame: S.guests_leave, action: 'action_wave_two_hands', emotion: 'beaming_happy'},
];

const FRIEND_BEATS: RiggedBeat[] = [
  {startFrame: 0, action: 'idle_neutral', emotion: 'content_smile'},
  {startFrame: S.listing, action: 'talk_normal', emotion: 'happy_open'},
  {startFrame: S.five_star_photos, action: 'react_clap', emotion: 'big_grin'},
  {startFrame: S.climbing_ranks, action: 'react_laugh', emotion: 'crying_laugh'},
  {startFrame: S.backstage_plan, action: 'react_thankful', emotion: 'cheeky_grin'},
  {startFrame: S.fancy_plating, action: 'walk_normal', emotion: 'cat_smug'},
];

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f}) => {
  const oobahSeq = seqRigged(f, OOBAH_BEATS, 8);
  const criticSeq = seqRigged(f, CRITIC_BEATS, 8);
  const vip1Seq = seqRigged(f, VIP1_BEATS, 8);
  const friendSeq = seqRigged(f, FRIEND_BEATS, 8);

  const oobahSpeaking = isSpeaking(SPEAKER_SPANS, 'oobah', f);
  const criticSpeaking = isSpeaking(SPEAKER_SPANS, 'critic', f);

  const isDinnerAct = f >= S.opening_night;
  const showFakeFoodProps = f >= S.cutaway_fake_food && f < S.opening_night;
  const showRankMeter = f >= S.five_star_photos && f < S.phones_ringing;
  const showMicrowave = f >= S.backstage_plan;

  // Live in-world TripAdvisor rank counter (18,149 -> 1)
  const rankProgress = clamp01((f - S.five_star_photos) / (S.rank_one + 45 - S.five_star_photos));
  const rawRank = Math.max(1, Math.round(18149 * Math.pow(1 - rankProgress, 3.2)));
  const displayRank = rawRank > 100 ? Math.round(rawRank / 100) * 100 : rawRank;

  // Cached CanvasTextures
  const signTex = useMemo(
    () => makeSignTexture('shed_sign_v21', '#1a2028', '#d4a345', 'THE SHED AT DULWICH', 'APPOINTMENT ONLY', '#f4ead7'),
    []
  );
  const screenTex = useMemo(
    () =>
      f >= S.rank_one
        ? makeSignTexture('trip_top_v21', '#0d2c21', '#34e0a1', '#1 IN LONDON', '★★★★★ 18,000+ BEATEN', '#ffffff')
        : makeSignTexture('trip_list_v21', '#0d2c21', '#34e0a1', 'TRIPADVISOR UK', 'THE SHED AT DULWICH', '#ffffff'),
    [f >= S.rank_one]
  );
  const rankTex = makeSignTexture(
    `rank_meter_${displayRank}`,
    '#0b1f29',
    displayRank === 1 ? '#f5c84c' : '#34e0a1',
    `RANK #${displayRank.toLocaleString('en-US')}`,
    displayRank === 1 ? 'LONDON #1 RESTAURANT!' : 'OF 18,000+ LONDON SPOTS',
    '#ffffff'
  );
  const boxTex = useMemo(
    () => makeSignTexture('frozen_box_v21', '#a31c18', '#f6c453', '£1 FROZEN', 'MICROWAVE READY MEAL', '#fff7e6'),
    []
  );

  // Dynamic Character Positions (zero overlaps, grounded at y = 0)
  let oobahPos: [number, number, number] = [-0.55, 0, 0.45];
  let oobahRotY = 0.28;
  if (f >= S.fake_reviews_past && f < S.idea) {
    oobahPos = [-0.25, 0, 0.12];
    oobahRotY = 3.14; // facing laptop workbench
  } else if (f >= S.cutaway_fake_food && f < S.five_star_photos) {
    oobahPos = [-1.15, 0, -0.35];
    oobahRotY = 1.35; // photographing fake food on table
  } else if (f >= S.backstage_plan && f < S.fancy_plating) {
    oobahPos = [-1.45, 0, -0.88];
    oobahRotY = 0.72; // backstage beside microwave
  } else if (f >= S.mirror_end) {
    oobahPos = [-0.88, 0, 0.25];
    oobahRotY = 0.35; // smirking beside microwave & critic
  }

  // Critic visibility & placement
  const showCritic =
    f < S.south_london ||
    (f >= S.phones_ringing && f < S.backstage_plan) ||
    f >= S.fancy_plating;
  const isCriticSeated = f >= S.fancy_plating && f < S.guests_leave;
  let criticPos: [number, number, number] = [0.78, 0, 0.35];
  let criticRotY = -0.35;
  if (f >= S.phones_ringing && f < S.opening_night) {
    criticPos = [0.48, 0, 0.32];
    criticRotY = -0.22;
  } else if (isCriticSeated) {
    criticPos = [0.55, 0, -0.45];
    criticRotY = -1.55; // seated at candlelit table facing plates
  } else if (f >= S.mirror_end) {
    criticPos = [0.68, 0, 0.35];
    criticRotY = -0.45;
  }

  const showVip1 =
    (f >= S.moods_menu && f < S.cutaway_fake_food) ||
    (f >= S.phones_ringing && f < S.critic_plea) ||
    (f >= S.opening_night && f < S.backstage_plan) ||
    (f >= S.guests_leave && f < S.mirror_end);
  const vip1Pos: [number, number, number] =
    f >= S.guests_leave ? [-0.55, 0, 0.35] : [1.05, 0, 0.28];

  const showFriend =
    (f >= S.listing && f < S.moods_menu) ||
    (f >= S.five_star_photos && f < S.rank_one) ||
    (f >= S.backstage_plan && f < S.critic_taste);
  const friendPos: [number, number, number] =
    f >= S.fancy_plating
      ? [-0.55, 0, 0.15]
      : f >= S.backstage_plan
        ? [-0.62, 0, -0.95]
        : [0.85, 0, 0.35];

  const oobahHandProp =
    f >= S.cutaway_fake_food && f < S.opening_night
      ? 'phone'
      : f >= S.mirror_end
        ? 'money_stack'
        : f >= S.opening_night
          ? 'cloche'
          : 'phone';

  const criticHandProp =
    isCriticSeated
      ? 'noodle_bowl'
      : f >= S.phones_ringing && f < S.opening_night
        ? 'phone'
        : 'notepad';

  return (
    <>
      {/* Word-Locked Catmull-Rom 3-Speed SplineCamera */}
      <SplineCamera keyframes={CAM_KEYS} />

      {/* 360° South London Twilight Backyard (Wooden Fences, Lit Townhouses, Fairy Lights, Dust Motes) */}
      <WorldShell preset="outdoor_twilight" wallColor="#6e4b30" floorColor="#2d4228" accentColor="#ffbe66">
        {/* SOUTH LONDON WOODEN GARDEN SHED (z = -2.25) */}
        <group position={[0, 0, -2.25]}>
          <mesh geometry={BOX} material={MAT_SHED_WOOD} position={[0, 1.02, 0]} scale={[2.35, 2.04, 1.15]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[-1.15, 1.02, 0.56]} scale={[0.10, 2.06, 0.08]} castShadow />
          <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[1.15, 1.02, 0.56]} scale={[0.10, 2.06, 0.08]} castShadow />
          {/* Corrugated pitched roof */}
          <mesh geometry={BOX} material={MAT_ROOF} position={[-0.64, 2.18, 0.04]} rotation={[0, 0, 0.24]} scale={[1.42, 0.09, 1.38]} castShadow />
          <mesh geometry={BOX} material={MAT_ROOF} position={[0.64, 2.18, 0.04]} rotation={[0, 0, -0.24]} scale={[1.42, 0.09, 1.38]} castShadow />
          {/* Crooked wooden door + brass knob */}
          <mesh geometry={BOX} material={MAT_DOOR} position={[-0.42, 0.78, 0.585]} rotation={[0, 0, 0.025]} scale={[0.72, 1.54, 0.05]} castShadow />
          <mesh geometry={SPH} material={MAT_BRASS} position={[-0.16, 0.78, 0.625]} scale={[0.038, 0.038, 0.038]} />
          {/* Warm glowing shed window */}
          <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[0.56, 1.18, 0.58]} scale={[0.62, 0.54, 0.04]} />
          <mesh geometry={BOX} material={MAT_WIN_GLOW} position={[0.56, 1.18, 0.60]} scale={[0.52, 0.44, 0.015]} />
          {/* Brass sign above shed door (offset cleanly forward) */}
          <mesh position={[0, 1.78, 0.61]}>
            <planeGeometry args={[1.42, 0.48]} />
            <meshStandardMaterial map={signTex} roughness={0.5} metalness={0.14} />
          </mesh>
        </group>

        {/* ACT 1 & 2: BACKYARD WORKBENCH + TRIPADVISOR LAPTOP + PHYSICAL FAKE-FOOD PROPS */}
        {!isDinnerAct && (
          <group position={[0, 0, -0.58]}>
            <mesh geometry={BOX} material={MAT_DESK_BODY} position={[0, 0.39, 0]} scale={[1.65, 0.78, 0.68]} castShadow receiveShadow />
            <mesh geometry={BOX} material={MAT_DESK_TOP} position={[0, 0.81, 0]} scale={[1.76, 0.06, 0.76]} castShadow receiveShadow />

            {/* Open TripAdvisor Laptop */}
            <group position={[-0.48, 0.84, -0.04]} rotation={[0, 0.22, 0]}>
              <mesh geometry={BOX} material={MAT_LAPTOP} position={[0, 0.014, 0.04]} scale={[0.46, 0.026, 0.30]} castShadow />
              <mesh geometry={BOX} material={MAT_LAPTOP} position={[0, 0.17, -0.10]} rotation={[-0.22, 0, 0]} scale={[0.46, 0.30, 0.024]} castShadow />
              <mesh position={[0, 0.17, -0.082]} rotation={[-0.22, 0, 0]}>
                <planeGeometry args={[0.41, 0.25]} />
                <meshStandardMaterial map={screenTex} emissive="#1c6346" emissiveIntensity={0.5} roughness={0.35} />
              </mesh>
            </group>

            {/* Physical Fake-Food Photography Props ON the Backyard Table (NO void ring cutaway!) */}
            {showFakeFoodProps && (
              <group position={[0.28, 0.85, 0.04]}>
                {/* Left: Shaving foam gourmet dessert on slate plate */}
                <group position={[-0.42, 0, 0]}>
                  <mesh geometry={CYL} material={MAT_SLATE} scale={[0.16, 0.025, 0.16]} castShadow />
                  <mesh geometry={SPH} material={MAT_FOAM} position={[0, 0.06, 0]} scale={[0.10, 0.08, 0.10]} />
                  <mesh geometry={SPH} material={MAT_FOAM} position={[0, 0.12, 0]} scale={[0.065, 0.05, 0.065]} />
                  <mesh geometry={SPH} material={MAT_BOX_RED} position={[0, 0.17, 0]} scale={[0.022, 0.022, 0.022]} />
                </group>
                {/* Center: Dishwasher tablet "pastry" */}
                <group position={[0.0, 0, 0.08]}>
                  <mesh geometry={CYL} material={MAT_PLATE} scale={[0.14, 0.02, 0.14]} castShadow />
                  <mesh geometry={BOX} material={MAT_FOAM} position={[0, 0.038, 0]} scale={[0.12, 0.05, 0.085]} />
                  <mesh geometry={BOX} material={MAT_TABLET_BLUE} position={[0, 0.068, 0]} scale={[0.12, 0.022, 0.085]} />
                </group>
                {/* Right: Bare foot plated as 5-star breakfast with egg yolk */}
                <group position={[0.42, 0, 0]}>
                  <mesh geometry={CYL} material={MAT_PLATE} scale={[0.17, 0.025, 0.17]} castShadow />
                  <mesh geometry={BOX} material={MAT_SKIN} position={[0, 0.04, 0]} rotation={[0, -0.25, 0]} scale={[0.16, 0.048, 0.085]} />
                  <mesh geometry={SPH} material={MAT_FOAM} position={[0.02, 0.072, 0]} scale={[0.07, 0.014, 0.06]} />
                  <mesh geometry={SPH} material={MAT_YOLK} position={[0.02, 0.084, 0]} scale={[0.034, 0.022, 0.034]} />
                </group>
              </group>
            )}

            {/* In-World Holographic TripAdvisor Rank Meter above Laptop (NO giant floating billboard!) */}
            {showRankMeter && (
              <group position={[0, 1.56, -0.05]}>
                <mesh geometry={BOX} material={MAT_HOLO_GREEN} scale={[1.28, 0.50, 0.04]} />
                <mesh position={[0, 0, 0.026]}>
                  <planeGeometry args={[1.20, 0.42]} />
                  <meshStandardMaterial map={rankTex} emissive="#10b981" emissiveIntensity={0.42} roughness={0.25} />
                </mesh>
              </group>
            )}
          </group>
        )}

        {/* ACT 3: CANDLELIT BACKYARD "LUXURY" DINING TABLE + CHAIR + AMBIENT STEAM */}
        {isDinnerAct && (
          <group position={[0, 0, -0.55]}>
            <mesh geometry={BOX} material={MAT_LINEN} position={[0, 0.42, 0]} scale={[1.45, 0.84, 0.76]} castShadow receiveShadow />
            <mesh geometry={BOX} material={MAT_BRASS} position={[0, 0.845, 0]} scale={[1.48, 0.018, 0.78]} />

            {/* Wooden dining chair for seated Critic */}
            <group position={[0.58, 0, 0.12]}>
              <mesh geometry={BOX} material={MAT_CHAIR} position={[0, 0.42, 0]} scale={[0.48, 0.06, 0.48]} castShadow />
              <mesh geometry={BOX} material={MAT_CHAIR} position={[0.21, 0.72, 0]} scale={[0.06, 0.56, 0.48]} castShadow />
            </group>

            {/* Fancy white porcelain plates + gourmet dollops + steam */}
            {[-0.36, 0.22].map((px, idx) => (
              <group key={idx} position={[px, 0.865, 0.06]}>
                <mesh geometry={CYL} material={MAT_PLATE} scale={[0.16, 0.022, 0.16]} castShadow />
                <mesh geometry={SPH} material={MAT_YOLK} position={[0, 0.026, 0]} scale={[0.055, 0.026, 0.055]} />
                <mesh geometry={SPH} material={MAT_GARNISH} position={[0.025, 0.042, 0.01]} scale={[0.02, 0.016, 0.02]} />
              </group>
            ))}
            <AmbientSteam position={[0.22, 0.94, 0.06]} count={6} scale={0.75} />

            {/* Brass candlesticks + warm flames */}
            {[-0.12, 0.12].map((cx, idx) => (
              <group key={idx} position={[cx, 0.855, -0.18]}>
                <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.09, 0]} scale={[0.022, 0.18, 0.022]} castShadow />
                <mesh geometry={CYL} material={MAT_LINEN} position={[0, 0.22, 0]} scale={[0.018, 0.10, 0.018]} />
                <mesh geometry={SPH} material={MAT_FLAME} position={[0, 0.295, 0]} scale={[0.022, 0.036, 0.022]} />
              </group>
            ))}

            {/* Wine glasses */}
            {[-0.55, 0.48].map((wx, idx) => (
              <group key={idx} position={[wx, 0.855, -0.14]}>
                <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.05, 0]} scale={[0.01, 0.10, 0.01]} />
                <mesh geometry={CYL} material={MAT_WINE} position={[0, 0.12, 0]} scale={[0.04, 0.06, 0.04]} />
              </group>
            ))}
          </group>
        )}

        {/* BACKSTAGE MICROWAVE + £1 FROZEN READY-MEAL STACK + STEAM */}
        {showMicrowave && (
          <group position={[-2.15, 0, -1.35]} rotation={[0, 0.42, 0]}>
            <mesh geometry={BOX} material={MAT_DESK_BODY} position={[0, 0.38, 0]} scale={[0.88, 0.76, 0.56]} castShadow receiveShadow />
            <mesh geometry={BOX} material={MAT_MICRO_BODY} position={[-0.10, 0.94, 0]} scale={[0.54, 0.34, 0.36]} castShadow />
            <mesh geometry={BOX} material={MAT_MICRO_GLOW} position={[-0.16, 0.94, 0.186]} scale={[0.32, 0.22, 0.01]} />
            {/* Stacked £1 Frozen Ready-Meal Boxes */}
            <mesh geometry={BOX} material={MAT_BOX_RED} position={[0.30, 0.82, 0.04]} scale={[0.26, 0.11, 0.22]} castShadow />
            <mesh geometry={BOX} material={MAT_BOX_RED} position={[0.30, 0.94, 0.03]} rotation={[0, 0.14, 0]} scale={[0.26, 0.11, 0.22]} castShadow />
            <mesh position={[0.30, 0.94, 0.146]} rotation={[0, 0.14, 0]}>
              <planeGeometry args={[0.24, 0.095]} />
              <meshStandardMaterial map={boxTex} roughness={0.55} />
            </mesh>
            <AmbientSteam position={[-0.10, 1.15, 0.12]} count={5} scale={0.7} />
          </group>
        )}

        {/* ---------- DYNAMIC RIGGED ACTORS (v2.1 Mixamo + Wardrobe + 58 Kawaii Emotions) ---------- */}

        {/* 1. OOBAH BUTLER (Protagonist) */}
        <RiggedActor
          position={oobahPos}
          rotationY={oobahRotY}
          action={oobahSpeaking ? 'talk_normal' : oobahSeq.action}
          fromAction={oobahSeq.fromAction}
          blend={oobahSeq.blend}
          localFrame={oobahSeq.localFrame}
          speed={oobahSeq.speed}
          loop={oobahSeq.loop}
          palette={PALETTES.oobah}
          emotion={oobahSeq.emotion}
          headSlot={<HeadAddon kind="hair_curly" color="#6b4426" />}
          chestSlot={<ChestAddon kind="coat_collar" color="#a86424" />}
          rightHandSlot={f >= S.fake_reviews_past && f < S.idea ? undefined : <HandProp kind={oobahHandProp} />}
        />

        {/* 2. POSH LONDON FOOD CRITIC (Antagonist) */}
        {showCritic && (
          <RiggedActor
            position={criticPos}
            rotationY={criticRotY}
            action={
              criticSpeaking
                ? isCriticSeated
                  ? 'sit_talk'
                  : 'prop_phone'
                : criticSeq.action
            }
            fromAction={criticSeq.fromAction}
            blend={criticSeq.blend}
            localFrame={criticSeq.localFrame}
            speed={criticSeq.speed}
            loop={criticSeq.loop}
            palette={PALETTES.critic}
            emotion={criticSeq.emotion}
            headSlot={
              <>
                <HeadAddon kind="hat_bowler" color="#1f2430" accent="#d4a348" />
                <HeadAddon kind="monocle" color="#d4a348" />
                <HeadAddon kind="mustache" color="#4d525c" />
              </>
            }
            chestSlot={<ChestAddon kind="suit_tie" color="#9e2a38" />}
            rightHandSlot={<HandProp kind={criticHandProp} />}
          />
        )}

        {/* 3. VIP GUEST WOMAN */}
        {showVip1 && (
          <RiggedActor
            position={vip1Pos}
            rotationY={-0.38}
            action={vip1Seq.action}
            fromAction={vip1Seq.fromAction}
            blend={vip1Seq.blend}
            localFrame={vip1Seq.localFrame}
            speed={vip1Seq.speed}
            loop={vip1Seq.loop}
            palette={PALETTES.vip1}
            emotion={vip1Seq.emotion}
            headSlot={<HeadAddon kind="hair_bun" color="#221918" accent="#e0ab44" />}
            chestSlot={<ChestAddon kind="coat_collar" color="#164236" />}
            leftHandSlot={<HandProp kind="phone" />}
          />
        )}

        {/* 4. ACCOMPLICE / WAITER FRIEND */}
        {showFriend && (
          <RiggedActor
            position={friendPos}
            rotationY={f >= S.fancy_plating ? 0.55 : -0.35}
            action={friendSeq.action}
            fromAction={friendSeq.fromAction}
            blend={friendSeq.blend}
            localFrame={friendSeq.localFrame}
            speed={friendSeq.speed}
            loop={friendSeq.loop}
            palette={PALETTES.friend}
            emotion={friendSeq.emotion}
            headSlot={
              isDinnerAct ? (
                <HeadAddon kind="hat_chef" color="#f5f3ee" />
              ) : (
                <HeadAddon kind="hat_cap" color="#34566e" accent="#e09f3e" />
              )
            }
            chestSlot={isDinnerAct ? <ChestAddon kind="apron_bib" color="#252932" /> : undefined}
            rightHandSlot={<HandProp kind={isDinnerAct ? 'cloche' : 'notepad'} />}
          />
        )}
      </WorldShell>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
