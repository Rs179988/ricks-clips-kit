// Dastavez-Noir (1+2 Hybrid) reusable 3D diorama & visual-punch components.
// Matte clay/slate materials + damped spring recoil + zero heavy cartoon outlines.
import React from 'react';
import * as THREE from 'three';

export type EvidenceTone = 'crimson' | 'gold' | 'emerald' | 'slate';

export type EvidenceSlamProps = {
  text: string;
  kicker?: string;
  sub?: string;
  atFrame: number;
  frame: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  width?: number;
  height?: number;
  tone?: EvidenceTone;
};

const TONE_COLORS: Record<EvidenceTone, {bg: string; border: string; kickerBg: string; text: string; metal: string}> = {
  crimson: {bg: '#f4ead7', border: '#c4322a', kickerBg: '#c4322a', text: '#a31c18', metal: '#d14338'},
  gold:    {bg: '#1c212b', border: '#e5a93c', kickerBg: '#e5a93c', text: '#f6c453', metal: '#d49a35'},
  emerald: {bg: '#f2efe6', border: '#1d7a52', kickerBg: '#1d7a52', text: '#145c3c', metal: '#2a8f64'},
  slate:   {bg: '#1a202c', border: '#5c84a8', kickerBg: '#36587a', text: '#f3ede0', metal: '#6a8299'},
};

const SLAM_TEX_CACHE = new Map<string, THREE.CanvasTexture>();
const SLAM_MAT_CACHE = new Map<string, THREE.MeshStandardMaterial>();
const PLANE = new THREE.PlaneGeometry(1, 1);
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 24);

function getSlamTexture(text: string, kicker: string, sub: string, tone: EvidenceTone): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const key = `slam:${tone}:${kicker}:${text}:${sub}`;
  const got = SLAM_TEX_CACHE.get(key);
  if (got) return got;

  const pal = TONE_COLORS[tone];
  const W = 768, H = 480;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const font = '"Archivo Black", Impact, sans-serif';

  g.fillStyle = pal.bg;
  g.fillRect(0, 0, W, H);

  // Subtle paper vignette border
  g.lineWidth = 14;
  g.strokeStyle = pal.border;
  g.strokeRect(14, 14, W - 28, H - 28);

  if (kicker) {
    g.fillStyle = pal.kickerBg;
    g.fillRect(28, 28, W - 56, 76);
    g.fillStyle = tone === 'gold' ? '#171a21' : '#fbf6eb';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let ks = 38;
    g.font = `900 ${ks}px ${font}`;
    while (g.measureText(kicker).width > W - 96 && ks > 16) { ks -= 2; g.font = `900 ${ks}px ${font}`; }
    g.fillText(kicker, W / 2, 68);
  }

  g.fillStyle = pal.text;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let fs = 128;
  g.font = `900 ${fs}px ${font}`;
  while (g.measureText(text).width > W - 90 && fs > 24) { fs -= 4; g.font = `900 ${fs}px ${font}`; }
  g.fillText(text, W / 2, kicker ? (sub ? 245 : 270) : H / 2);

  if (sub) {
    g.fillStyle = tone === 'gold' || tone === 'slate' ? '#b8c1d1' : '#3a3430';
    let ss = 34;
    g.font = `900 ${ss}px ${font}`;
    while (g.measureText(sub).width > W - 90 && ss > 14) { ss -= 2; g.font = `900 ${ss}px ${font}`; }
    g.fillText(sub, W / 2, 392);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  SLAM_TEX_CACHE.set(key, tex);
  return tex;
}

function stdMat(key: string, params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  let m = SLAM_MAT_CACHE.get(key);
  if (!m) { m = new THREE.MeshStandardMaterial(params); SLAM_MAT_CACHE.set(key, m); }
  return m;
}

/** 3D dramatic evidence stamp / stat slam with damped spring recoil synchronized to SFX impact frames. */
export const EvidenceSlam3D: React.FC<EvidenceSlamProps> = ({
  text, kicker = '', sub = '', atFrame, frame,
  position = [0, 1.5, 0], rotation = [0, 0, 0], scale = 1, width = 1.6, height = 1.0, tone = 'crimson',
}) => {
  const df = frame - atFrame;
  if (df < 0) return null;

  const damp = Math.exp(-df * 0.34);
  const punchScale = 1 + damp * (df < 2 ? -0.18 + df * 0.24 : Math.sin(df * 0.85) * 0.24);
  const zPunch = damp * 0.22;
  const tiltPunch = damp * Math.sin(df * 0.9) * 0.08;

  const pal = TONE_COLORS[tone];
  const tex = getSlamTexture(text, kicker, sub, tone);
  const faceMat = tex
    ? stdMat(`face:${tone}:${kicker}:${text}:${sub}`, {map: tex, roughness: 0.65, metalness: 0.04})
    : stdMat(`faceFlat:${tone}`, {color: pal.bg, roughness: 0.72});
  const frameMat = stdMat(`frame:${tone}`, {color: pal.metal, roughness: 0.45, metalness: 0.18});
  const backMat = stdMat('slam:backing', {color: '#191d26', roughness: 0.82, metalness: 0.08});

  const s = Math.max(0.05, scale * punchScale);
  return (
    <group position={[position[0], position[1], position[2] + zPunch]} rotation={[rotation[0], rotation[1], rotation[2] + tiltPunch]} scale={s}>
      {/* Matte charcoal backing slab */}
      <mesh geometry={BOX} material={backMat} position={[0, 0, -0.045]} scale={[width + 0.09, height + 0.09, 0.055]} castShadow receiveShadow />
      {/* Accent beveled collar */}
      <mesh geometry={BOX} material={frameMat} position={[0, 0, -0.018]} scale={[width + 0.04, height + 0.04, 0.032]} castShadow />
      {/* Crisp graphic plaque (+0.004 m clear in front of collar) */}
      <mesh geometry={PLANE} material={faceMat} position={[0, 0, 0.004]} scale={[width, height, 1]} />
    </group>
  );
};

export type DioramaPlinthProps = {
  size?: number;
  floorColor?: string;
  trimColor?: string;
  backdropColor?: string;
  warmLampPos?: [number, number, number];
  tealRimPos?: [number, number, number];
};

/** 6m x 6m modular tabletop Dastavez-Noir diorama plinth + charcoal surround + warm tungsten & cool teal lighting rig. */
export const DioramaPlinth: React.FC<DioramaPlinthProps> = ({
  size = 6.0,
  floorColor = '#282d38',
  trimColor = '#b88b44',
  backdropColor = '#161a22',
  warmLampPos = [2.2, 4.2, 3.0],
  tealRimPos = [-2.8, 2.8, -3.2],
}) => {
  const floorMat = stdMat(`plinth:floor:${floorColor}`, {color: floorColor, roughness: 0.88, metalness: 0.04});
  const trimMat = stdMat(`plinth:trim:${trimColor}`, {color: trimColor, roughness: 0.48, metalness: 0.22});
  const baseMat = stdMat('plinth:base', {color: '#12151c', roughness: 0.92, metalness: 0.05});
  const wallMat = stdMat(`plinth:wall:${backdropColor}`, {color: backdropColor, roughness: 0.92, metalness: 0.02});

  return (
    <group>
      {/* Tabletop main stage deck (top surface sits strictly at y = 0.00 for FLOOR gate compliance) */}
      <mesh geometry={BOX} material={floorMat} position={[0, -0.075, 0]} scale={[size, 0.15, size]} receiveShadow />
      {/* Brass / warm trim lip around the 6m diorama */}
      <mesh geometry={BOX} material={trimMat} position={[0, -0.17, 0]} scale={[size + 0.14, 0.06, size + 0.14]} receiveShadow />
      {/* Deep obsidian pedestal under plinth */}
      <mesh geometry={CYL} material={baseMat} position={[0, -0.58, 0]} scale={[size * 0.48, 0.78, size * 0.48]} receiveShadow />
      {/* Matte studio cyclorama rear backdrop far enough behind camera framing */}
      <mesh geometry={BOX} material={wallMat} position={[0, 3.2, -size * 0.72]} scale={[size * 2.2, 8.5, 0.25]} receiveShadow />
      {/* Subtle tabletop spotlight cone + cool teal rim */}
      <pointLight position={warmLampPos} intensity={16} distance={14} decay={1.5} color="#ffd394" />
      <pointLight position={tealRimPos} intensity={11} distance={14} decay={1.5} color="#4db6c8" />
    </group>
  );
};

export type CutawayStageProps = {
  active?: boolean;
  frame: number;
  atFrame?: number;
  callout?: string;
  sublabel?: string;
  arrows?: boolean;
  accentColor?: string;
  ringColor?: string;
  position?: [number, number, number];
  scale?: number;
  children?: React.ReactNode;
};

const CONE = new THREE.ConeGeometry(1, 1, 16);
const RING = new THREE.TorusGeometry(1, 0.025, 10, 48);

/** Gate-safe dark-radial 3D explainer stage for 4-7s mid-video pattern interrupts (20-45s retention guard). */
export const CutawayStage: React.FC<CutawayStageProps> = ({
  active = true,
  frame,
  atFrame = 0,
  callout = '',
  sublabel = '',
  arrows = true,
  accentColor = '#e5a93c',
  ringColor = '#3f95ad',
  position = [0, 1.35, -0.55],
  scale = 1,
  children,
}) => {
  if (!active || frame < atFrame) return null;
  const df = frame - atFrame;
  const popK = df < 8 ? Math.min(1, 0.25 + df * 0.12) : 1;
  const pulse = 1 + 0.035 * Math.sin(df * 0.22);
  const arrowSlide = Math.sin(df * 0.25) * 0.08;

  const bgMat = stdMat('cutaway:disc', {color: '#0c1018', roughness: 0.92, metalness: 0.04});
  const ringMat = stdMat(`cutaway:ring:${ringColor}`, {color: ringColor, emissive: ringColor, emissiveIntensity: 0.35, roughness: 0.4});
  const accMat = stdMat(`cutaway:acc:${accentColor}`, {color: accentColor, emissive: accentColor, emissiveIntensity: 0.45, roughness: 0.35});
  const tex = callout ? getSlamTexture(callout, sublabel || 'EVIDENCE BREAKDOWN', '', 'gold') : null;
  const cardMat = tex
    ? stdMat(`cutaway:card:${callout}:${sublabel}`, {map: tex, roughness: 0.62, metalness: 0.04})
    : accMat;

  return (
    <group position={position} scale={scale * popK}>
      {/* Deep dark radial medallion backing isolating explainer props from background clutter */}
      <mesh geometry={CYL} material={bgMat} position={[0, 0, -0.36]} rotation={[Math.PI / 2, 0, 0]} scale={[2.35, 0.08, 2.35]} />
      <mesh geometry={RING} material={ringMat} position={[0, 0, -0.26]} scale={[1.45 * pulse, 1.45 * pulse, 1]} />
      <mesh geometry={RING} material={accMat} position={[0, 0, -0.20]} scale={[1.02 * (2 - pulse), 1.02 * (2 - pulse), 1]} />

      {/* Converging radial indicator arrows illustrating pressure / loophole / shortfall */}
      {arrows && [0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((ang, idx) => {
        const r = 0.88 - arrowSlide;
        return (
          <mesh
            key={idx}
            geometry={CONE}
            material={accMat}
            position={[Math.cos(ang) * r, Math.sin(ang) * r, 0.05]}
            rotation={[0, 0, ang + Math.PI / 2]}
            scale={[0.09, 0.22, 0.09]}
          />
        );
      })}

      {callout && (
        <mesh geometry={PLANE} material={cardMat} position={[0, 0.72, 0.04]} scale={[1.42, 0.78, 1]} />
      )}
      <group position={[0, -0.1, 0.08]}>{children}</group>
    </group>
  );
};
