// 06_shed_restaurant set: South London backyard shed diorama + TripAdvisor desk + candlelit table + microwave + CutawayStage.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {DioramaPlinth, EvidenceSlam3D, CutawayStage} from '../../engine/diorama';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_shed_restaurant/voice.wav', bed: null};
export const useSetData = () => null;

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const SPH = new THREE.SphereGeometry(1, 16, 12);
const TOR = new THREE.TorusGeometry(1, 0.08, 12, 32);

// Matte-vinyl / clay-terracotta palette for South London backyard shed & luxury dinner contrast
const MAT_SHED_WOOD = new THREE.MeshStandardMaterial({color: '#4f3828', roughness: 0.84, metalness: 0.05});
const MAT_SHED_TRIM = new THREE.MeshStandardMaterial({color: '#2e2119', roughness: 0.82, metalness: 0.06});
const MAT_ROOF = new THREE.MeshStandardMaterial({color: '#2c343d', roughness: 0.76, metalness: 0.12});
const MAT_DOOR = new THREE.MeshStandardMaterial({color: '#644631', roughness: 0.80, metalness: 0.05});
const MAT_WIN_GLOW = new THREE.MeshStandardMaterial({color: '#ffdf9e', emissive: '#ffae42', emissiveIntensity: 1.35, roughness: 0.3});
const MAT_BRASS = new THREE.MeshStandardMaterial({color: '#d1a143', roughness: 0.34, metalness: 0.45});
const MAT_BULB = new THREE.MeshStandardMaterial({color: '#fff0c2', emissive: '#ffc254', emissiveIntensity: 1.75, roughness: 0.25});
const MAT_DESK_BODY = new THREE.MeshStandardMaterial({color: '#34261d', roughness: 0.82, metalness: 0.06});
const MAT_DESK_TOP = new THREE.MeshStandardMaterial({color: '#7a5233', roughness: 0.64, metalness: 0.08});
const MAT_LAPTOP = new THREE.MeshStandardMaterial({color: '#262b33', roughness: 0.48, metalness: 0.28});
const MAT_PHONE = new THREE.MeshStandardMaterial({color: '#1b2028', roughness: 0.42, metalness: 0.22});
const MAT_PHONE_GLOW = new THREE.MeshStandardMaterial({color: '#72e5ff', emissive: '#38bdf8', emissiveIntensity: 1.2, roughness: 0.3});
const MAT_LINEN = new THREE.MeshStandardMaterial({color: '#efe8d8', roughness: 0.86, metalness: 0.02});
const MAT_PLATE = new THREE.MeshStandardMaterial({color: '#f7f4ee', roughness: 0.36, metalness: 0.06});
const MAT_SLATE = new THREE.MeshStandardMaterial({color: '#272d38', roughness: 0.72, metalness: 0.08});
const MAT_WINE = new THREE.MeshStandardMaterial({color: '#7a1924', roughness: 0.28, metalness: 0.1});
const MAT_FLAME = new THREE.MeshStandardMaterial({color: '#ffe89c', emissive: '#ffaa2b', emissiveIntensity: 2.1, roughness: 0.2});
const MAT_MICRO_BODY = new THREE.MeshStandardMaterial({color: '#cfd5dc', roughness: 0.44, metalness: 0.32});
const MAT_MICRO_GLOW = new THREE.MeshStandardMaterial({color: '#ffcf70', emissive: '#ff9d2e', emissiveIntensity: 1.4, roughness: 0.3});
const MAT_BOX_RED = new THREE.MeshStandardMaterial({color: '#b82e28', roughness: 0.74, metalness: 0.05});
const MAT_FOAM = new THREE.MeshStandardMaterial({color: '#f8fafc', roughness: 0.38, metalness: 0.02});
const MAT_TABLET_BLUE = new THREE.MeshStandardMaterial({color: '#2c7ac9', roughness: 0.52, metalness: 0.06});
const MAT_SKIN = new THREE.MeshStandardMaterial({color: '#ddb395', roughness: 0.78, metalness: 0.03});
const MAT_YOLK = new THREE.MeshStandardMaterial({color: '#f5b027', emissive: '#d98a00', emissiveIntensity: 0.25, roughness: 0.34});
const MAT_GARNISH = new THREE.MeshStandardMaterial({color: '#2b7a4b', roughness: 0.72, metalness: 0.04});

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

const STRING_LIGHT_X = [-0.92, -0.62, -0.32, 0.0, 0.32, 0.62, 0.92];

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st}) => {
  const signTex = makeSignTexture('shed_sign_v1', '#1a2028', '#d4a345', 'THE SHED AT DULWICH', 'APPOINTMENT ONLY', '#f4ead7');
  const screenTex = makeSignTexture('trip_screen_v1', '#0e2c22', '#34e0a1', 'TRIPADVISOR #1', '★★★★★ LONDON', '#ffffff');
  const boxTex = makeSignTexture('frozen_box_v1', '#a31c18', '#f6c453', '£1 FROZEN', 'MICROWAVE MEAL', '#fff7e6');

  const phoneBuzz = Math.sin(f * 0.9) * 0.015;
  const cutawaySpin = (f - 1197) * 0.018;

  return (
    <>
      <DioramaPlinth
        size={6.0}
        floorColor={st.isDinnerAct ? '#25212a' : '#263029'}
        trimColor="#c79546"
        backdropColor="#12171e"
      />

      {!st.isCutaway && (
        <>
          {/* SOUTH LONDON BACKYARD WOODEN GARDEN SHED (z = -1.65) */}
          <group position={[0, 0, -1.65]}>
            {/* Main shed cabin */}
            <mesh geometry={BOX} material={MAT_SHED_WOOD} position={[0, 0.92, 0]} scale={[2.16, 1.84, 1.05]} castShadow receiveShadow />
            {/* Corner trim posts */}
            <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[-1.06, 0.92, 0.51]} scale={[0.09, 1.86, 0.08]} castShadow />
            <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[1.06, 0.92, 0.51]} scale={[0.09, 1.86, 0.08]} castShadow />
            {/* Pitched corrugated roof */}
            <mesh geometry={BOX} material={MAT_ROOF} position={[-0.58, 1.98, 0.04]} rotation={[0, 0, 0.24]} scale={[1.28, 0.08, 1.24]} castShadow />
            <mesh geometry={BOX} material={MAT_ROOF} position={[0.58, 1.98, 0.04]} rotation={[0, 0, -0.24]} scale={[1.28, 0.08, 1.24]} castShadow />
            {/* Crooked wooden door + brass knob */}
            <mesh geometry={BOX} material={MAT_DOOR} position={[-0.38, 0.72, 0.535]} rotation={[0, 0, 0.025]} scale={[0.66, 1.42, 0.04]} castShadow />
            <mesh geometry={SPH} material={MAT_BRASS} position={[-0.14, 0.72, 0.57]} scale={[0.035, 0.035, 0.035]} />
            {/* Glowing shed window */}
            <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[0.52, 1.08, 0.53]} scale={[0.56, 0.50, 0.04]} />
            <mesh geometry={BOX} material={MAT_WIN_GLOW} position={[0.52, 1.08, 0.548]} scale={[0.46, 0.40, 0.015]} />
            <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[0.52, 1.08, 0.56]} scale={[0.03, 0.42, 0.02]} />
            <mesh geometry={BOX} material={MAT_SHED_TRIM} position={[0.52, 1.08, 0.56]} scale={[0.48, 0.03, 0.02]} />

            {/* Brass sign decal (offset >= 0.015m forward of shed wall) */}
            <mesh position={[0, 1.62, 0.555]}>
              <planeGeometry args={[1.28, 0.44]} />
              <meshStandardMaterial map={signTex} roughness={0.55} metalness={0.12} />
            </mesh>

            {/* Warm fairy string lights along front eave */}
            {STRING_LIGHT_X.map((lx, idx) => (
              <mesh
                key={idx}
                geometry={SPH}
                material={MAT_BULB}
                position={[lx, 1.84 - Math.abs(lx) * 0.06, 0.62]}
                scale={[0.034, 0.034, 0.034]}
              />
            ))}
          </group>

          {/* ACT 1 & 2: TRIPADVISOR WORKBENCH + LAPTOP + RINGING PHONES */}
          {!st.isDinnerAct && (
            <group position={[0, 0, -0.58]}>
              <mesh geometry={BOX} material={MAT_DESK_BODY} position={[0, 0.39, 0]} scale={[1.44, 0.78, 0.62]} castShadow receiveShadow />
              <mesh geometry={BOX} material={MAT_DESK_TOP} position={[0, 0.81, 0]} scale={[1.56, 0.06, 0.70]} castShadow receiveShadow />
              <mesh geometry={BOX} material={MAT_BRASS} position={[0, 0.775, 0]} scale={[1.58, 0.02, 0.72]} />

              {/* Open TripAdvisor Laptop */}
              <group position={[-0.08, 0.84, -0.02]}>
                <mesh geometry={BOX} material={MAT_LAPTOP} position={[0, 0.014, 0.04]} scale={[0.46, 0.026, 0.30]} castShadow />
                <mesh geometry={BOX} material={MAT_LAPTOP} position={[0, 0.17, -0.10]} rotation={[-0.22, 0, 0]} scale={[0.46, 0.30, 0.024]} castShadow />
                <mesh position={[0, 0.17, -0.082]} rotation={[-0.22, 0, 0]}>
                  <planeGeometry args={[0.41, 0.25]} />
                  <meshStandardMaterial map={screenTex} emissive="#1c6346" emissiveIntensity={0.45} roughness={0.35} />
                </mesh>
              </group>

              {/* Ringing Smartphones */}
              <group position={[0.48 + phoneBuzz, 0.855, 0.10]} rotation={[0, -0.25, 0]}>
                <mesh geometry={BOX} material={MAT_PHONE} scale={[0.10, 0.02, 0.18]} castShadow />
                <mesh geometry={BOX} material={MAT_PHONE_GLOW} position={[0, 0.013, 0]} scale={[0.082, 0.005, 0.15]} />
              </group>
              <group position={[-0.52 - phoneBuzz, 0.855, 0.12]} rotation={[0, 0.28, 0]}>
                <mesh geometry={BOX} material={MAT_PHONE} scale={[0.10, 0.02, 0.18]} castShadow />
                <mesh geometry={BOX} material={MAT_PHONE_GLOW} position={[0, 0.013, 0]} scale={[0.082, 0.005, 0.15]} />
              </group>
            </group>
          )}

          {/* ACT 3: CANDLELIT "LUXURY" DINING TABLE */}
          {st.isDinnerAct && (
            <group position={[0, 0, -0.58]}>
              <mesh geometry={BOX} material={MAT_LINEN} position={[0, 0.42, 0]} scale={[1.54, 0.84, 0.68]} castShadow receiveShadow />
              <mesh geometry={BOX} material={MAT_BRASS} position={[0, 0.845, 0]} scale={[1.56, 0.018, 0.70]} />

              {/* Three fancy white porcelain plates + gourmet dollops */}
              {[-0.46, 0, 0.46].map((px, idx) => (
                <group key={idx} position={[px, 0.865, 0.08]}>
                  <mesh geometry={CYL} material={MAT_PLATE} scale={[0.16, 0.022, 0.16]} castShadow />
                  <mesh geometry={SPH} material={MAT_YOLK} position={[0, 0.026, 0]} scale={[0.055, 0.026, 0.055]} />
                  <mesh geometry={SPH} material={MAT_GARNISH} position={[0.025, 0.042, 0.01]} scale={[0.02, 0.016, 0.02]} />
                </group>
              ))}

              {/* Brass candlesticks + warm flames */}
              {[-0.24, 0.24].map((cx, idx) => (
                <group key={idx} position={[cx, 0.855, -0.14]}>
                  <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.09, 0]} scale={[0.022, 0.18, 0.022]} castShadow />
                  <mesh geometry={CYL} material={MAT_LINEN} position={[0, 0.22, 0]} scale={[0.018, 0.10, 0.018]} />
                  <mesh geometry={SPH} material={MAT_FLAME} position={[0, 0.295, 0]} scale={[0.022, 0.036, 0.022]} />
                </group>
              ))}

              {/* Wine glasses */}
              {[-0.62, 0.62].map((wx, idx) => (
                <group key={idx} position={[wx, 0.855, -0.08]}>
                  <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.05, 0]} scale={[0.01, 0.10, 0.01]} />
                  <mesh geometry={CYL} material={MAT_WINE} position={[0, 0.12, 0]} scale={[0.04, 0.06, 0.04]} />
                </group>
              ))}
            </group>
          )}

          {/* BACKSTAGE MICROWAVE + £1 FROZEN READY-MEAL STACK */}
          {st.showMicrowave && (
            <group position={[-1.42, 0, -0.92]} rotation={[0, 0.36, 0]}>
              <mesh geometry={BOX} material={MAT_DESK_BODY} position={[0, 0.38, 0]} scale={[0.78, 0.76, 0.54]} castShadow receiveShadow />
              <mesh geometry={BOX} material={MAT_MICRO_BODY} position={[-0.08, 0.94, 0]} scale={[0.52, 0.34, 0.36]} castShadow />
              <mesh geometry={BOX} material={MAT_MICRO_GLOW} position={[-0.14, 0.94, 0.186]} scale={[0.32, 0.22, 0.01]} />
              {/* Stacked £1 Frozen Ready-Meal Boxes */}
              <mesh geometry={BOX} material={MAT_BOX_RED} position={[0.28, 0.82, 0.04]} scale={[0.24, 0.10, 0.20]} castShadow />
              <mesh geometry={BOX} material={MAT_BOX_RED} position={[0.28, 0.93, 0.03]} rotation={[0, 0.15, 0]} scale={[0.24, 0.10, 0.20]} castShadow />
              <mesh position={[0.28, 0.93, 0.136]} rotation={[0, 0.15, 0]}>
                <planeGeometry args={[0.22, 0.085]} />
                <meshStandardMaterial map={boxTex} roughness={0.6} />
              </mesh>
            </group>
          )}

          {/* EVIDENCE SLAM 3D #1: OPENING HOOK (#1 LONDON) */}
          {f >= 180 && f < 252 && (
            <EvidenceSlam3D
              kicker="TRIPADVISOR UK"
              text="#1 LONDON"
              sub="NO KITCHEN • NO CHEF"
              atFrame={180}
              frame={f}
              position={[0, 1.72, -0.58]}
              scale={0.86}
              tone="gold"
            />
          )}

          {/* EVIDENCE SLAM 3D #2: RANK #1 OUT OF 18,000+ */}
          {f >= 1740 && f < 1824 && (
            <EvidenceSlam3D
              kicker="18,000+ RESTAURANTS"
              text="RANK #1"
              sub="7 MONTHS • FAKE REVIEWS"
              atFrame={1740}
              frame={f}
              position={[0, 1.72, -0.58]}
              scale={0.88}
              tone="emerald"
            />
          )}

          {/* EVIDENCE SLAM 3D #3: KARMIC RECEIPT SLAM (£1 FROZEN) */}
          {f >= 2990 && (
            <EvidenceSlam3D
              kicker="THE RECEIPT"
              text="£1 FROZEN"
              sub="MICROWAVE READY MEAL"
              atFrame={2990}
              frame={f}
              position={[0, 1.72, -0.58]}
              scale={0.90}
              tone="crimson"
            />
          )}
        </>
      )}

      {/* MID-VIDEO CUTAWAY STAGE: FAKE-FOOD PHOTOGRAPHY HOAX (39.9s - 47.1s) */}
      <CutawayStage
        active={st.isCutaway}
        frame={f}
        atFrame={1197}
        callout="FAKE FOOD"
        sublabel="FOAM • TABLET • BARE FOOT"
        arrows={true}
        accentColor="#f6c453"
        ringColor="#34e0a1"
        position={[0, 1.38, -0.55]}
        scale={1.0}
      >
        <group rotation={[0, cutawaySpin, 0]}>
          {/* Left: Shaving foam gourmet dessert on slate plate */}
          <group position={[-0.38, -0.04, 0]}>
            <mesh geometry={CYL} material={MAT_SLATE} scale={[0.19, 0.03, 0.19]} />
            <mesh geometry={SPH} material={MAT_FOAM} position={[0, 0.07, 0]} scale={[0.12, 0.09, 0.12]} />
            <mesh geometry={SPH} material={MAT_FOAM} position={[0, 0.14, 0]} scale={[0.075, 0.06, 0.075]} />
            <mesh geometry={SPH} material={MAT_BOX_RED} position={[0, 0.195, 0]} scale={[0.025, 0.025, 0.025]} />
          </group>

          {/* Center: Dishwasher tablet "pastry" */}
          <group position={[0, -0.02, 0.12]}>
            <mesh geometry={CYL} material={MAT_PLATE} scale={[0.17, 0.025, 0.17]} />
            <mesh geometry={BOX} material={MAT_FOAM} position={[0, 0.045, 0]} scale={[0.14, 0.06, 0.10]} />
            <mesh geometry={BOX} material={MAT_TABLET_BLUE} position={[0, 0.082, 0]} scale={[0.14, 0.025, 0.10]} />
            <mesh geometry={SPH} material={MAT_BOX_RED} position={[0, 0.098, 0]} scale={[0.028, 0.014, 0.028]} />
          </group>

          {/* Right: Bare foot plated as 5-star breakfast with egg yolk */}
          <group position={[0.38, -0.04, 0]}>
            <mesh geometry={CYL} material={MAT_PLATE} scale={[0.20, 0.028, 0.20]} />
            <mesh geometry={BOX} material={MAT_SKIN} position={[0, 0.045, 0]} rotation={[0, -0.25, 0]} scale={[0.18, 0.055, 0.095]} />
            <mesh geometry={SPH} material={MAT_FOAM} position={[0.02, 0.08, 0]} scale={[0.08, 0.015, 0.07]} />
            <mesh geometry={SPH} material={MAT_YOLK} position={[0.02, 0.092, 0]} scale={[0.038, 0.024, 0.038]} />
          </group>

          {/* Golden camera lens halo */}
          <mesh geometry={TOR} material={MAT_BRASS} position={[0, 0.08, 0]} scale={[0.62, 0.62, 0.62]} />
        </group>
      </CutawayStage>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
