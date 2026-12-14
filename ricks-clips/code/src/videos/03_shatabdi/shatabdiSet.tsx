// 3D Low-Poly Toon Set & Dynamic Story Props for 03_shatabdi (Sampuran Singh — Ludhiana Shatabdi Express).
// Flat toon solids + vertex colors + crisp cached CanvasTextures + zero coplanar faces (offset >= 0.03 m).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../engine/look/look';
import {
  FIELD, HUT, STONE, MILESTONE, ACQ_BOARD, MONEY_L, MONEY_R, CAL_FIELD,
  CHAUPAL_SHOPS, BENCH, COURT_EXT, CAL_COURT,
  PLAT, TRACK_Z, TRAIN_STOP_X, STATION_BOARD, STATION_CLOCK,
  INT, DESK, DESK_W, DESK_D, DESK_H, CAL_INT, FAN_INT, TREES, type V3,
} from './shatabdiData';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';

const cv = (w: number, h: number) => {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
};

const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};

const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pop = (t: number) => {
  t = cl(t);
  return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1;
};

function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(${rgb},${a * rnd()})`;
    g.beginPath();
    g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7);
    g.fill();
  }
}

function paintPlaster() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(13);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 36; i++) {
    g.fillStyle = `rgba(120,90,60,${0.03 + rnd() * 0.05})`;
    g.beginPath();
    g.ellipse(rnd() * 256, rnd() * 256, 20 + rnd() * 50, 10 + rnd() * 30, rnd() * 3, 0, 7);
    g.fill();
  }
  speck(g, 256, 256, 400, 0.07, rnd, 1.5);
  return tex(c, true);
}

function paintDirt() {
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(19);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 55; i++) {
    g.fillStyle = `rgba(${rnd() < 0.5 ? '150,110,70' : '255,245,225'},${0.06 + rnd() * 0.08})`;
    g.beginPath();
    g.ellipse(rnd() * 512, rnd() * 512, 30 + rnd() * 70, 14 + rnd() * 30, rnd() * 3, 0, 7);
    g.fill();
  }
  speck(g, 512, 512, 1100, 0.18, rnd, 2, '90,60,40');
  return tex(c, true);
}

function paintCrops() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(27);
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    g.fillStyle = y % 32 === 0 ? 'rgba(90,130,45,0.22)' : 'rgba(245,195,40,0.26)';
    g.fillRect(0, y, 256, 10);
  }
  speck(g, 256, 256, 700, 0.25, rnd, 2.2, '245,205,60');
  return tex(c, true);
}

function paintTiles() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(31);
  g.fillStyle = '#f4ead6';
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(36,23,38,0.16)';
  g.lineWidth = 4;
  for (let x = 0; x <= 256; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke();
    g.beginPath(); g.moveTo(0, x); g.lineTo(256, x); g.stroke();
  }
  speck(g, 256, 256, 350, 0.08, rnd, 1.5);
  return tex(c, true);
}

function paintSky() {
  const c = cv(512, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#4f86c6');
  gr.addColorStop(0.55, '#8ec2e6');
  gr.addColorStop(1, '#f7e6c4');
  g.fillStyle = gr;
  g.fillRect(0, 0, 512, 256);
  // soft warm clouds
  g.fillStyle = 'rgba(255,250,240,0.55)';
  for (const [cx, cy, rx, ry] of [[90, 70, 52, 16], [240, 55, 68, 20], [410, 82, 58, 18], [160, 115, 44, 13], [340, 120, 48, 14]]) {
    g.beginPath();
    g.ellipse(cx, cy, rx, ry, 0, 0, 7);
    g.fill();
  }
  return tex(c, true);
}

const CARDS = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARDS.get(key);
  if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!;
  g.lineJoin = 'round';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  draw(g, w, h);
  t = tex(c);
  CARDS.set(key, t);
  return t;
}

const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => {
  let s = size;
  g.font = `900 ${s}px ${FONT}`;
  while (g.measureText(t).width > maxW && s > 8) {
    s -= 2;
    g.font = `900 ${s}px ${FONT}`;
  }
  return s;
};

const signTex = (t: string, bg: string, fg: string) =>
  card(`sh_sign:${t}:${bg}:${fg}`, 1024, 192, (g, w, h) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.lineWidth = 12;
    g.strokeStyle = fg;
    g.strokeRect(14, 14, w - 28, h - 28);
    g.lineWidth = 6;
    g.strokeStyle = INK;
    g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = fg;
    fit(g, t, w - 90, 96);
    g.fillText(t, w / 2, h / 2 + 6);
  });

function paperTex(
  key: string,
  title: string,
  lines: string[],
  o: {stamp?: string; stampCol?: string; bg?: string; w?: number; h?: number} = {},
) {
  return card('sh_paper:' + key, o.w ?? 512, o.h ?? 640, (g, w, h) => {
    g.fillStyle = o.bg ?? '#fbf3e0';
    g.fillRect(0, 0, w, h);
    g.lineWidth = 8;
    g.strokeStyle = INK;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#7a2f1c';
    g.fillRect(12, 12, w - 24, 92);
    g.fillStyle = '#fbf3e0';
    fit(g, title, w - 50, 44);
    g.fillText(title, w / 2, 58);
    g.fillStyle = INK;
    g.textAlign = 'left';
    lines.forEach((l, i) => {
      fit(g, l, w - 80, 34);
      g.fillText(l, 42, 152 + i * 56);
    });
    g.fillStyle = 'rgba(36,23,38,0.16)';
    for (let y = 152 + lines.length * 56; y < h - 50; y += 34) {
      g.fillRect(42, y, w - 84, 3);
    }
    if (o.stamp) {
      g.save();
      g.translate(w / 2, h * 0.65);
      g.rotate(-0.2);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const sc = o.stampCol ?? '#b51220';
      g.strokeStyle = sc;
      g.fillStyle = sc;
      g.lineWidth = 14;
      const s = fit(g, o.stamp, w * 0.7, 92);
      const tw = Math.min(w * 0.84, g.measureText(o.stamp).width + 44);
      g.strokeRect(-tw / 2, -s * 0.72, tw, s * 1.44);
      g.fillText(o.stamp, 0, 4);
      g.restore();
    }
  });
}

// Geometry helpers
const BOX = new THREE.BoxGeometry(1, 1, 1);
const PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
const SPH = new THREE.SphereGeometry(1, 14, 10);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();

class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0], uvs?: [number, number]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = geo.index ? geo.toNonIndexed() : geo.clone();
    c.applyMatrix4(_m);
    const n = c.attributes.position.count, A = new Float32Array(n * 3);
    _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3);
    c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (uvs) {
      const P = c.attributes.position, N = c.attributes.normal, uv = c.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) {
        const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        if (ny > 0.7) uv.setXY(i, x / uvs[0], z / uvs[1]);
        else if (nx > 0.7) uv.setXY(i, z / uvs[0], y / uvs[1]);
        else uv.setXY(i, x / uvs[0], y / uvs[1]);
      }
    }
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) {
    this.add(k, BOX, col, p, s, r, uvs);
  }
}

const dark = (c: string, k = 0.72) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

function addTree(b: Build, p: V3, k = 1) {
  b.add('col', CYL, '#6a4a32', [p[0], 1.6 * k, p[2]], [0.22 * k, 3.2 * k, 0.22 * k]);
  const rnd = R(Math.round(p[0] * 31 + p[2] * 7 + 999));
  for (let i = 0; i < 7; i++) {
    const a = rnd() * 6.28, r = rnd() * 1.05 * k;
    b.add('col', SPH, ['#4f8a3e', '#5f9a44', '#3f7a38'][i % 3], [
      p[0] + Math.cos(a) * r,
      (3.4 + rnd() * 1.5) * k,
      p[2] + Math.sin(a) * r * 0.7,
    ], [1.25 * k, 0.98 * k, 1.15 * k]);
  }
}

export type ShatabdiFx = {
  roomMode?: 'court' | 'rail';
  calField?: string;
  calCourt?: string;
  calInt?: string;
  acqBoard?: number;       // Railways land acquisition board pop 0..1
  money?: number;          // 42L vs 3X cash stacks pop 0..1
  orderPaper?: number;     // 2015 Judge 1.05 Cr order paper pop 0..1
  pendingStamp?: number;   // Railway office PENDING stamp 0..1
  gavelSlam?: number;      // Judge gavel slam progress 0..1
  warrantPaper?: number;   // 2017 Swarna Shatabdi Attachment Warrant pop 0..1
  trainX?: number;         // Train locomotive center X on tracks
  trainVisible?: boolean;  // Render train on Ludhiana tracks
  seized?: number;         // Red "COURT SEIZED / ZABT" banner on locomotive 0..1
  warrantHeld?: [number, number, number]; // Floating warrant in Sampuran's hand
  releaseFile?: [number, number, number]; // Release petition carried by officer running to court
  fan?: number;
};

const MAT = new Map<string, THREE.Material>();
const tm = (t: THREE.Texture, key: string, alpha = false) => {
  let m = MAT.get(key);
  if (!m) {
    m = lookToon({map: t, transparent: alpha, alphaTest: alpha ? 0.4 : 0, side: THREE.DoubleSide});
    MAT.set(key, m);
  }
  return m;
};
const cm = (c: string) => {
  let m = MAT.get('sh_c:' + c);
  if (!m) {
    m = lookToon({color: c});
    MAT.set('sh_c:' + c, m);
  }
  return m;
};

const calTex = (t: string) =>
  card('sh_cal:' + t, 384, 512, (g, w, h) => {
    g.fillStyle = '#fbf3e0';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#c8432a';
    g.fillRect(0, 0, w, 120);
    g.fillStyle = '#fbf3e0';
    fit(g, 'CALENDAR', w - 40, 56);
    g.fillText('CALENDAR', w / 2, 64);
    const parts = t.split('|');
    g.fillStyle = INK;
    if (parts.length > 1) {
      fit(g, parts[0], w - 40, 106);
      g.fillText(parts[0], w / 2, 232);
      fit(g, parts[1], w - 40, 126);
      g.fillText(parts[1], w / 2, 390);
    } else {
      fit(g, t, w - 30, 142);
      g.fillText(t, w / 2, 320);
    }
    g.lineWidth = 8;
    g.strokeStyle = INK;
    g.strokeRect(4, 4, w - 8, h - 8);
  });

const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) =>
  sc <= 0.001 ? null : <mesh geometry={PLANE} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;

const Bx: React.FC<{c: string; p: V3; s: V3; r?: V3}> = ({c, p, s, r = [0, 0, 0]}) => (
  <mesh geometry={BOX} material={cm(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />
);

export const ShatabdiWorld: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build();

    // Base ground across exterior (y = -0.05..0)
    b.box('dirt', '#d8b98a', [-15, -0.05, 5], [70, 0.1, 30], undefined, [4, 4]);

    // ---- Zone 1: Katana Gaon Mustard & Wheat Field ----
    b.box('crops', '#88a846', [(FIELD.x0 + FIELD.x1) / 2, 0.015, (FIELD.z0 + FIELD.z1) / 2], [FIELD.x1 - FIELD.x0, 0.03, FIELD.z1 - FIELD.z0], undefined, [3, 3]);
    // Mud hut with pitched terracotta/thatch roof
    b.box('plaster', '#e4c994', [HUT[0], 1.15, HUT[2]], [3.3, 2.3, 2.9], undefined, [2, 2]);
    b.box('col', '#b2391f', [HUT[0], 2.55, HUT[2]], [3.8, 0.55, 3.4], [0, 0, 0]);
    b.box('col', '#6b4228', [HUT[0], 0.9, HUT[2] + 1.48], [0.95, 1.8, 0.08]);
    // Boundary stone + milestone
    b.box('col', '#d8d0c0', [STONE[0], 0.36, STONE[2]], [0.46, 0.72, 0.24]);
    b.box('col', '#f4f0e4', [MILESTONE[0], 0.38, MILESTONE[2]], [0.56, 0.76, 0.28]);
    b.box('col', '#f2b234', [MILESTONE[0], 0.85, MILESTONE[2]], [0.58, 0.22, 0.30]);
    // Calendar post near field
    b.box('col', '#6b4228', [CAL_FIELD[0], 1.25, CAL_FIELD[2] - 0.08], [0.12, 2.5, 0.12]);

    // ---- Zone 2: Chaupal & Chai Street ----
    for (const s of CHAUPAL_SHOPS) {
      const w = s.x1 - s.x0, cx = (s.x0 + s.x1) / 2;
      b.box('plaster', s.wall, [cx, s.h / 2, -3], [w, s.h, 6], undefined, [2, 2]);
      b.box('col', s.trim, [cx, s.h - 0.12, 0.08], [w + 0.1, 0.24, 0.28]);
      b.box('col', dark(s.wall, 0.75), [cx, 0.25, 0.04], [w, 0.5, 0.08]);
      b.box('col', '#6b4228', [s.door, 1.1, 0.05], [1.1, 2.2, 0.08]);
      b.box('col', s.awn, [cx, 2.55, 0.55], [w - 0.4, 0.07, 1.1], [0.28, 0, 0]);
      for (const e of [-1, 1]) b.box('col', '#5a3a22', [cx + e * (w / 2 - 0.35), 1.25, 1.02], [0.07, 2.5, 0.07]);
    }
    // Wooden chaupal bench
    b.box('col', '#8a5a32', [BENCH[0], 0.48, BENCH[2]], [1.9, 0.09, 0.54]);
    for (const lx of [-0.8, 0.8]) for (const lz of [-0.2, 0.2]) b.box('col', '#5a3420', [BENCH[0] + lx, 0.24, BENCH[2] + lz], [0.08, 0.48, 0.08]);

    // ---- Zone 3: District Court Exterior ("DISTRICT COURT · LUDHIANA") ----
    {
      const cx = (COURT_EXT.x0 + COURT_EXT.x1) / 2, w = COURT_EXT.x1 - COURT_EXT.x0;
      b.box('plaster', '#efe0c0', [cx, COURT_EXT.h / 2, -3], [w, COURT_EXT.h, 6], undefined, [2, 2]);
      b.box('col', '#b2391f', [cx, COURT_EXT.h + 0.15, -0.2], [w + 0.4, 0.45, 0.8]); // cornice
      b.box('col', '#c8432a', [cx, 0.3, 0.05], [w, 0.6, 0.12]); // plinth
      // 4 heritage courthouse columns
      for (const px of [COURT_EXT.x0 + 1.1, COURT_EXT.x0 + 3.2, COURT_EXT.x1 - 3.2, COURT_EXT.x1 - 1.1]) {
        b.add('col', CYL, '#fbf3e0', [px, 3.1, 0.55], [0.28, 5.4, 0.28]);
        b.box('col', '#e8d8b0', [px, 0.32, 0.55], [0.76, 0.64, 0.76]);
        b.box('col', '#e8d8b0', [px, 5.85, 0.55], [0.74, 0.24, 0.74]);
      }
      // Grand portico canopy + wooden double doors + steps
      b.box('col', '#b2391f', [cx, 6.1, 0.42], [w - 0.6, 0.36, 1.35]);
      b.box('col', '#4a2418', [cx, 1.55, 0.06], [2.1, 2.7, 0.10]);
      b.box('col', '#7a3b22', [cx - 0.5, 1.55, 0.14], [0.92, 2.55, 0.05]);
      b.box('col', '#7a3b22', [cx + 0.5, 1.55, 0.14], [0.92, 2.55, 0.05]);
      // Gentle entrance steps (low so people stand cleanly in front of z=1.4)
      b.box('col', '#d8c8a8', [cx, 0.08, 0.65], [3.6, 0.16, 0.9]);
      b.box('col', '#e6d8bc', [cx, 0.04, 1.05], [4.2, 0.08, 0.5]);
    }

    // ---- Zone 4: LUDHIANA JUNCTION PLATFORM & TRACKS (HERO SET!) ----
    {
      const cx = (PLAT.x0 + PLAT.x1) / 2, w = PLAT.x1 - PLAT.x0;
      // Platform tiled surface strictly at y=0 (box top y=0)
      b.box('tiles', '#efe6d0', [cx, -0.22, (PLAT.z0 + PLAT.z1) / 2], [w, 0.44, PLAT.z1 - PLAT.z0], undefined, [2, 2]);
      // Bright Indian Railways yellow safety strip along platform edge (y=0.006, offset clearly above tiles)
      b.box('col', '#f2b234', [cx, 0.008, 0.24], [w - 0.2, 0.016, 0.26]);
      // Platform side coping lip facing tracks
      b.box('col', '#9a8c7a', [cx, -0.22, -0.04], [w, 0.44, 0.08]);
      // Recessed gravel ballast track bed
      b.box('dirt', '#7c6e62', [cx, -0.52, TRACK_Z], [w + 18, 0.14, 4.2], undefined, [3, 3]);
      // Wooden railway sleepers & twin steel rails
      for (let x = PLAT.x0 - 8; x <= PLAT.x1 + 8; x += 0.95) {
        b.box('col', '#5a3a22', [x, -0.43, TRACK_Z], [0.24, 0.08, 2.25]);
      }
      for (const rz of [TRACK_Z - 0.72, TRACK_Z + 0.72]) {
        b.box('col', '#8894a2', [cx, -0.35, rz], [w + 18, 0.09, 0.10]);
      }
      // Across-track heritage Indian station building backdrop (at z=-5.5 so never occludes train or camera!)
      b.box('plaster', '#f2e0be', [cx, 2.6, -5.6], [w, 5.2, 0.6], undefined, [2, 2]);
      b.box('col', '#b2391f', [cx, 5.15, -5.35], [w + 0.2, 0.36, 0.85]);
      b.box('col', '#2f6f73', [cx, 0.55, -5.28], [w, 1.1, 0.10]);
      // Arched station windows along far wall
      for (let x = PLAT.x0 + 2.5; x < PLAT.x1 - 1.5; x += 3.6) {
        b.box('col', '#2c3a4a', [x, 2.55, -5.26], [1.4, 1.9, 0.08]);
        b.box('col', '#fbf3e0', [x, 3.6, -5.22], [1.65, 0.16, 0.14]);
      }
      // Overhead steel railway gantry wire line behind train (at z=-2.1, y=4.6)
      b.box('col', '#3d4a66', [cx, 4.55, TRACK_Z], [w + 12, 0.05, 0.05]);
      for (let x = PLAT.x0 + 2; x <= PLAT.x1 - 2; x += 8) {
        b.box('col', '#3d4a66', [x, 2.5, -4.4], [0.18, 5.0, 0.18]);
        b.box('col', '#3d4a66', [x, 4.75, -3.2], [0.14, 0.14, 2.6]);
      }
      // Yellow LUDHIANA JUNCTION station signboard posts (at x=STATION_BOARD[0], z=0.45)
      for (const sx of [-1.25, 1.25]) {
        b.box('col', '#2c3449', [STATION_BOARD[0] + sx, 1.15, STATION_BOARD[2]], [0.10, 2.3, 0.10]);
      }
      b.box('col', '#f2b234', [STATION_BOARD[0], 1.68, STATION_BOARD[2]], [2.75, 0.92, 0.12]);
      // Station overhead clock housing behind platform edge
      b.box('col', '#2c3449', [STATION_CLOCK[0], STATION_CLOCK[1] + 0.55, STATION_CLOCK[2]], [0.09, 0.9, 0.09]);
      b.add('col', CYL, '#2c3449', [STATION_CLOCK[0], STATION_CLOCK[1], STATION_CLOCK[2]], [0.46, 0.16, 0.46], [Math.PI / 2, 0, 0]);
    }

    // ---- Zone 5: Interior Room (Courtroom / Railway Office) ----
    {
      const {x0, x1, z1, h} = INT, cx = (x0 + x1) / 2, [dx, , dz] = DESK;
      b.box('tiles', '#e6d8be', [cx, -0.05, z1 / 2], [x1 - x0 + 0.4, 0.1, z1 + 0.4], undefined, [1.5, 1.5]);
      b.box('plaster', '#e8d8b8', [cx, h / 2, -0.2], [x1 - x0, h, 0.4], undefined, [2, 2]);
      b.box('col', '#6b4228', [cx, 0.62, 0.03], [x1 - x0, 1.24, 0.06]); // rich wood wainscoting
      b.box('plaster', '#decba8', [x0 - 0.1, h / 2, z1 / 2], [0.2, h, z1], undefined, [2, 2]);
      b.box('plaster', '#decba8', [x1 + 0.1, h / 2, z1 / 2], [0.2, h, z1], undefined, [2, 2]);
      // Main Judge Bench / Railway Desk
      b.box('col', '#6a3b20', [dx, DESK_H / 2, dz], [DESK_W, DESK_H, DESK_D]);
      b.box('col', '#4a2418', [dx, DESK_H + 0.025, dz], [DESK_W + 0.12, 0.05, DESK_D + 0.1]);
      b.box('col', '#2f6f54', [dx, DESK_H + 0.056, dz], [DESK_W - 0.25, 0.014, DESK_D - 0.2]); // green baize top
      // High-back judge/officer chair behind desk
      b.box('col', '#7a3b22', [dx, 0.50, dz - 0.78], [0.62, 0.08, 0.56]);
      b.box('col', '#6a2e1a', [dx, 1.05, dz - 1.04], [0.62, 1.08, 0.08]);
      // File stack on left edge of desk
      for (let k = 0; k < 4; k++) {
        b.box('col', ['#efe0c0', '#d8c090', '#f4ead6'][k % 3], [dx - 0.88, DESK_H + 0.08 + k * 0.065, dz - 0.12], [0.38, 0.06, 0.28], [0, (k - 1.5) * 0.08, 0]);
      }
      // Ceiling fan stem
      b.add('col', CYL, '#3a3a40', [FAN_INT[0], (FAN_INT[1] + h) / 2, FAN_INT[2]], [0.028, h - FAN_INT[1], 0.028]);
      b.add('col', CYL, '#e8e4dc', [FAN_INT[0], FAN_INT[1], FAN_INT[2]], [0.16, 0.14, 0.16]);
    }

    // Trees separating exterior zones
    for (const t of TREES) addTree(b, t, 1.0);

    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}),
      plaster: lookToon({map: paintPlaster(), vertexColors: true}),
      dirt: lookToon({map: paintDirt(), vertexColors: true}),
      crops: lookToon({map: paintCrops(), vertexColors: true}),
      tiles: lookToon({map: paintTiles(), vertexColors: true}),
    };

    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) {
      const geo = mergeGeometries(
        list.map((g) => {
          if (g.attributes.uv1) g.deleteAttribute('uv1');
          return g;
        }),
      )!;
      const m = new THREE.Mesh(geo, MATS[k]);
      m.castShadow = !['dirt', 'crops', 'tiles'].includes(k);
      m.receiveShadow = true;
      m.frustumCulled = false;
      meshes.push(m);
    }

    const q = (t: THREE.Texture, p: V3, s: [number, number], r: V3 = [0, 0, 0]) => {
      const m = new THREE.Mesh(PLANE, lookToon({map: t, transparent: false}));
      m.position.set(...p);
      m.scale.set(s[0], s[1], 1);
      m.rotation.set(...r);
      m.receiveShadow = true;
      meshes.push(m);
    };

    // Static crisp painted signs (all strictly offset >= 0.04 m from backing geometry)
    q(
      card('sh_milestone', 256, 256, (g, w, h) => {
        g.fillStyle = '#f4f0e4'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#f2b234'; g.fillRect(0, 0, w, 72);
        g.fillStyle = INK; fit(g, 'KATANA', w - 20, 56); g.fillText('KATANA', w / 2, 128);
        fit(g, 'PUNJAB', w - 24, 48); g.fillText('PUNJAB', w / 2, 198);
        g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
      }),
      [MILESTONE[0], 0.40, MILESTONE[2] + 0.16],
      [0.50, 0.58],
    );

    q(
      card('sh_stone', 256, 192, (g, w, h) => {
        g.fillStyle = '#d8d0c0'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#7a2f1c'; fit(g, 'ZAMEEN', w - 24, 58); g.fillText('ZAMEEN', w / 2, 68);
        g.fillStyle = INK; fit(g, '5.5 BIGHA', w - 24, 42); g.fillText('5.5 BIGHA', w / 2, 134);
        g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
      }),
      [STONE[0], 0.36, STONE[2] + 0.14],
      [0.42, 0.32],
    );

    for (const s of CHAUPAL_SHOPS) {
      q(signTex(s.sign, s.signBg, s.signFg), [(s.x0 + s.x1) / 2, 3.25, 0.14], [s.x1 - s.x0 - 0.6, 0.62]);
    }

    q(
      signTex('DISTRICT COURT · LUDHIANA', '#7a2f1c', '#fbf3e0'),
      [(COURT_EXT.x0 + COURT_EXT.x1) / 2, 4.95, 0.16],
      [8.2, 0.92],
    );

    q(
      card('sh_ludhiana_jn', 1024, 320, (g, w, h) => {
        g.fillStyle = '#f2b234'; g.fillRect(0, 0, w, h);
        g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(10, 10, w - 20, h - 20);
        g.fillStyle = INK;
        fit(g, 'LUDHIANA JUNCTION', w - 70, 102);
        g.fillText('LUDHIANA JUNCTION', w / 2, 128);
        g.fillStyle = '#7a2f1c';
        fit(g, 'NORTHERN RAILWAY · PLATFORM 1', w - 100, 52);
        g.fillText('NORTHERN RAILWAY · PLATFORM 1', w / 2, 238);
      }),
      [STATION_BOARD[0], 1.68, STATION_BOARD[2] + 0.085],
      [2.68, 0.86],
    );

    q(
      card('sh_clock', 256, 256, (g, w, h) => {
        g.fillStyle = '#fbf3e0'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill();
        g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
        g.fillStyle = INK;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          g.beginPath(); g.arc(128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96, 6, 0, 7); g.fill();
        }
        g.lineWidth = 10;
        g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 56); g.stroke();
        g.beginPath(); g.moveTo(128, 128); g.lineTo(182, 145); g.stroke();
      }),
      [STATION_CLOCK[0], STATION_CLOCK[1], STATION_CLOCK[2] + 0.10],
      [0.84, 0.84],
    );

    // Sky dome + cap
    const skyT = typeof document === 'undefined' ? null : paintSky();
    const sky = new THREE.Mesh(
      new THREE.CylinderGeometry(190, 190, 150, 48, 1, true),
      new THREE.MeshBasicMaterial({map: skyT, side: THREE.BackSide, fog: false}),
    );
    sky.position.set(0, 55, 10);
    if (skyT) skyT.repeat.set(2, 1);
    meshes.push(sky);

    const cap = new THREE.Mesh(
      new THREE.CircleGeometry(190, 32),
      new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}),
    );
    cap.rotation.x = Math.PI / 2;
    cap.position.set(0, 130, 10);
    meshes.push(cap);

    return meshes;
  }, []);

  return <group>{out.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

// ---------------- HERO 3D PROP: SWARNA SHATABDI EXPRESS ----------------
const ShatabdiTrain: React.FC<{x: number; seized: number}> = ({x, seized}) => {
  const locoSign = useMemo(
    () =>
      card('sh_loco_plaque', 1024, 192, (g, w, h) => {
        g.fillStyle = '#1e4e8c'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#f2b234'; g.fillRect(0, 0, w, 24); g.fillRect(0, h - 24, w, 24);
        g.fillStyle = '#fbf3e0';
        fit(g, '12030 · SWARNA SHATABDI EXPRESS', w - 60, 62);
        g.fillText('12030 · SWARNA SHATABDI EXPRESS', w / 2, h / 2 + 4);
      }),
    [],
  );

  const seizedNotice = useMemo(
    () =>
      card('sh_seized_banner', 768, 512, (g, w, h) => {
        g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h);
        g.lineWidth = 18; g.strokeStyle = '#b51220'; g.strokeRect(12, 12, w - 24, h - 24);
        g.fillStyle = '#b51220'; g.fillRect(12, 12, w - 24, 118);
        g.fillStyle = '#fbf3e0'; fit(g, 'COURT ATTACHMENT ORDER', w - 60, 56); g.fillText('COURT ATTACHMENT ORDER', w / 2, 72);
        g.fillStyle = '#b51220'; fit(g, 'ZABT / SEIZED', w - 80, 112); g.fillText('ZABT / SEIZED', w / 2, 232);
        g.fillStyle = INK; fit(g, 'TRAIN NO. 12030 · SHATABDI', w - 80, 48); g.fillText('TRAIN NO. 12030 · SHATABDI', w / 2, 342);
        g.fillStyle = '#1e4e8c'; fit(g, 'BY ORDER OF LUDHIANA COURT', w - 80, 42); g.fillText('BY ORDER OF LUDHIANA COURT', w / 2, 424);
      }),
    [],
  );

  const coachSign = useMemo(
    () =>
      card('sh_coach_plaque', 1024, 140, (g, w, h) => {
        g.fillStyle = '#1e4e8c'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#f2b234'; g.fillRect(0, h - 18, w, 18);
        g.fillStyle = '#fbf3e0';
        fit(g, 'INDIAN RAILWAYS · SWARNA SHATABDI', w - 60, 58);
        g.fillText('INDIAN RAILWAYS · SWARNA SHATABDI', w / 2, h / 2 - 4);
      }),
    [],
  );

  return (
    <group position={[x, 0, TRACK_Z]}>
      {/* ---- LOCOMOTIVE (center at local x=0, nose at +4.4, rear at -4.4) ---- */}
      <group>
        {/* Underframe chassis */}
        <Bx c="#2c3449" p={[0, 0.08, 0]} s={[8.8, 0.36, 2.32]} />
        {/* Wheels (4 per side) */}
        {[-3.0, -1.6, 1.6, 3.0].map((wx) => (
          <React.Fragment key={wx}>
            <mesh geometry={CYL} material={cm('#241726')} position={[wx, -0.05, 1.12]} rotation={[Math.PI / 2, 0, 0]} scale={[0.32, 0.14, 0.32]} />
            <mesh geometry={CYL} material={cm('#241726')} position={[wx, -0.05, -1.12]} rotation={[Math.PI / 2, 0, 0]} scale={[0.32, 0.14, 0.32]} />
          </React.Fragment>
        ))}
        {/* Main locomotive body: royal Shatabdi blue + cream band + golden speed stripe */}
        <Bx c="#1e4e8c" p={[0, 1.48, 0]} s={[8.4, 2.45, 2.48]} />
        <Bx c="#f4ead6" p={[0, 2.15, 0]} s={[8.46, 0.72, 2.54]} />
        <Bx c="#f2b234" p={[0, 1.48, 0]} s={[8.48, 0.24, 2.56]} />
        {/* Roof housing & pantograph */}
        <Bx c="#3d4a66" p={[0, 2.86, 0]} s={[7.8, 0.32, 2.1]} />
        <Bx c="#241726" p={[-1.4, 3.55, 0]} s={[0.12, 1.15, 0.12]} r={[0, 0, 0.45]} />
        <Bx c="#241726" p={[-1.4, 3.55, 0]} s={[0.12, 1.15, 0.12]} r={[0, 0, -0.45]} />
        <Bx c="#c8432a" p={[-1.4, 4.18, 0]} s={[0.24, 0.08, 1.6]} />
        {/* Aerodynamic crimson nose & cowcatcher at +x */}
        <Bx c="#c8432a" p={[4.38, 1.05, 0]} s={[0.62, 1.55, 2.42]} />
        <Bx c="#f2b234" p={[4.68, 0.22, 0]} s={[0.42, 0.42, 2.3]} />
        {/* Front cab windshield + side cab window */}
        <Bx c="#26324e" p={[4.26, 2.12, 0]} s={[0.24, 0.72, 1.92]} />
        <Bx c="#26324e" p={[3.1, 2.14, 1.28]} s={[1.15, 0.62, 0.06]} />
        <Bx c="#5a8ac4" p={[3.1, 2.18, 1.32]} s={[0.88, 0.18, 0.03]} />
        {/* Glowing yellow-white locomotive headlight */}
        <mesh geometry={CYL} material={cm('#fff2b0')} position={[4.72, 1.52, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.26, 0.12, 0.26]} />
        {/* Side livery plaque (offset strictly proud of body z=+1.32) */}
        <Q m={tm(locoSign, 'sh_loco_plaque')} p={[-0.5, 0.92, 1.30]} s={[5.8, 0.72]} />
        {/* Pop-on red COURT SEIZED / ZABT notice right on locomotive side! */}
        {seized > 0.01 && (
          <Q m={tm(seizedNotice, 'sh_seized_banner')} p={[0.35, 1.62, 1.38]} s={[2.55, 1.72]} sc={pop(seized)} />
        )}
      </group>

      {/* ---- 2 TRAILING PASSENGER COACHES (to the left -x) ---- */}
      {[-9.6, -19.2].map((cx, ci) => (
        <group key={ci} position={[cx, 0, 0]}>
          {/* Coupling vestibule */}
          <Bx c="#241726" p={[4.75, 1.35, 0]} s={[0.9, 2.1, 1.65]} />
          <Bx c="#2c3449" p={[0, 0.08, 0]} s={[8.7, 0.36, 2.3]} />
          {[-3.0, -1.7, 1.7, 3.0].map((wx) => (
            <mesh key={wx} geometry={CYL} material={cm('#241726')} position={[wx, -0.05, 1.12]} rotation={[Math.PI / 2, 0, 0]} scale={[0.3, 0.14, 0.3]} />
          ))}
          <Bx c="#1e4e8c" p={[0, 1.48, 0]} s={[8.6, 2.45, 2.48]} />
          <Bx c="#f4ead6" p={[0, 2.12, 0]} s={[8.66, 0.78, 2.54]} />
          <Bx c="#f2b234" p={[0, 1.48, 0]} s={[8.68, 0.22, 2.56]} />
          <Bx c="#3d4a66" p={[0, 2.82, 0]} s={[8.4, 0.26, 2.2]} />
          {/* 5 warm lit coach windows along +z side */}
          {[-3.1, -1.55, 0, 1.55, 3.1].map((wx) => (
            <React.Fragment key={wx}>
              <Bx c="#26324e" p={[wx, 2.10, 1.29]} s={[1.1, 0.62, 0.06]} />
              <Bx c="#f6df9e" p={[wx, 2.08, 1.33]} s={[0.92, 0.44, 0.03]} />
            </React.Fragment>
          ))}
          <Q m={tm(coachSign, 'sh_coach_plaque')} p={[0, 0.92, 1.30]} s={[6.2, 0.64]} />
        </group>
      ))}
    </group>
  );
};

// ---------------- DYNAMIC STORY PROPS ----------------
export const ShatabdiProps: React.FC<{fx: ShatabdiFx; f: number}> = ({fx, f}) => {
  const T = (k: keyof ShatabdiFx) => (fx[k] as number | undefined) ?? 0;
  const [dx, , dz] = DESK;
  const flat: V3 = [-Math.PI / 2, 0, 0];
  const roomMode = fx.roomMode ?? 'court';

  return (
    <>
      {/* Calendars */}
      {fx.calField && <Q m={tm(calTex(fx.calField), 'sh_cal:' + fx.calField)} p={CAL_FIELD} s={[0.88, 1.15]} />}
      {fx.calCourt && <Q m={tm(calTex(fx.calCourt), 'sh_cal:' + fx.calCourt)} p={CAL_COURT} s={[0.95, 1.25]} />}
      {fx.calInt && <Q m={tm(calTex(fx.calInt), 'sh_cal:' + fx.calInt)} p={CAL_INT} s={[0.86, 1.12]} />}

      {/* Zone 1: Railways Acquisition Signboard popping onto Sampuran's field */}
      {T('acqBoard') > 0 && (
        <group position={ACQ_BOARD} scale={pop(T('acqBoard'))}>
          <Bx c="#5a3420" p={[-0.75, 0.95, 0]} s={[0.09, 1.9, 0.09]} />
          <Bx c="#5a3420" p={[0.75, 0.95, 0]} s={[0.09, 1.9, 0.09]} />
          <Bx c="#1e4e8c" p={[0, 1.48, 0]} s={[1.95, 1.05, 0.1]} />
          <Q
            m={tm(
              card('sh_acq_board', 768, 420, (g, w, h) => {
                g.fillStyle = '#1e4e8c'; g.fillRect(0, 0, w, h);
                g.lineWidth = 12; g.strokeStyle = '#f2b234'; g.strokeRect(10, 10, w - 20, h - 20);
                g.fillStyle = '#f2b234'; fit(g, 'INDIAN RAILWAYS', w - 60, 74); g.fillText('INDIAN RAILWAYS', w / 2, 118);
                g.fillStyle = '#fbf3e0'; fit(g, 'LAND ACQUISITION', w - 60, 62); g.fillText('LAND ACQUISITION', w / 2, 234);
                fit(g, 'NEW RAIL LINE · 2007', w - 80, 44); g.fillText('NEW RAIL LINE · 2007', w / 2, 330);
              }),
              'sh_acq_board',
            )}
            p={[0, 1.48, 0.075]}
            s={[1.88, 0.98]}
          />
        </group>
      )}

      {/* Zone 1: ₹42 LAKH vs 3X MUAAVZA towering cash comparison */}
      {T('money') > 0 && (
        <>
          <group position={MONEY_L} scale={pop(T('money'))}>
            {[0, 1, 2].map((k) => (
              <Bx key={k} c={k % 2 ? '#6fa86a' : '#8ac07a'} p={[0, 0.08 + k * 0.14, 0]} s={[0.62, 0.12, 0.36]} />
            ))}
            <Q
              m={tm(
                card('sh_42l', 512, 220, (g, w, h) => {
                  g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h);
                  g.lineWidth = 10; g.strokeStyle = '#c8432a'; g.strokeRect(8, 8, w - 16, h - 16);
                  g.fillStyle = '#c8432a'; fit(g, '42 LAKH', w - 40, 94); g.fillText('42 LAKH', w / 2, 114);
                }),
                'sh_42l',
              )}
              p={[0, 0.82, 0.02]}
              s={[1.05, 0.46]}
            />
          </group>
          <group position={MONEY_R} scale={pop(T('money'))}>
            {Array.from({length: 9}, (_, k) => (
              <Bx key={k} c={k % 2 ? '#5d9e58' : '#f2b234'} p={[(k % 2 - 0.5) * 0.06, 0.08 + k * 0.14, 0]} s={[0.74, 0.12, 0.42]} />
            ))}
            <Q
              m={tm(
                card('sh_3x', 512, 220, (g, w, h) => {
                  g.fillStyle = '#2f6f54'; g.fillRect(0, 0, w, h);
                  g.lineWidth = 10; g.strokeStyle = '#f2b234'; g.strokeRect(8, 8, w - 16, h - 16);
                  g.fillStyle = '#f2b234'; fit(g, '3X MUAAVZA', w - 40, 74); g.fillText('3X MUAAVZA', w / 2, 114);
                }),
                'sh_3x',
              )}
              p={[0, 1.66, 0.02]}
              s={[1.22, 0.52]}
            />
          </group>
        </>
      )}

      {/* Zone 5: Interior Wall Header Banner (Courtroom vs Railway Office) */}
      <Q
        m={tm(
          roomMode === 'court'
            ? signTex('SESSIONS COURT · LUDHIANA', '#7a2f1c', '#f2b234')
            : signTex('NORTHERN RAILWAYS · ACCOUNTS', '#1e4e8c', '#fbf3e0'),
          'sh_room_hdr:' + roomMode,
        )}
        p={[dx, 3.35, 0.08]}
        s={[3.6, 0.72]}
      />

      {/* Judge Gavel + Sound Block in Courtroom mode */}
      {roomMode === 'court' && (
        <group position={[dx + 0.72, DESK_H + 0.06, dz + 0.12]}>
          <mesh geometry={CYL} material={cm('#4a2418')} position={[0, 0.03, 0]} scale={[0.14, 0.06, 0.14]} />
          <group position={[0.12, 0.14, 0]} rotation={[0, 0, -0.55 + 0.65 * Math.sin(Math.min(1, T('gavelSlam')) * Math.PI)]}>
            <Bx c="#7a3b22" p={[-0.14, 0, 0]} s={[0.34, 0.045, 0.045]} />
            <mesh geometry={CYL} material={cm('#5a2816')} position={[-0.28, 0, 0]} scale={[0.075, 0.16, 0.075]} />
          </group>
        </group>
      )}

      {/* 2015 Court Order Paper (PAY 1.05 CRORE) on desk */}
      {T('orderPaper') > 0 && (
        <Q
          m={tm(
            paperTex('order_2015', 'COURT ORDER · 2015', ['CASE: SAMPURAN SINGH', 'VS NORTHERN RAILWAYS', 'DUES: 1.05 CRORE RS'], {
              stamp: 'PAY NOW',
              stampCol: '#246b38',
            }),
            'sh_order_2015',
          )}
          p={[dx, DESK_H + 0.08, dz + 0.05]}
          s={[0.88, 1.08]}
          r={flat}
          sc={pop(T('orderPaper'))}
        />
      )}

      {/* Railway Office PENDING File on desk */}
      {T('pendingStamp') > 0 && (
        <Q
          m={tm(
            paperTex('rail_pending', 'COMPENSATION FILE', ['FARMER: SAMPURAN SINGH', 'AMOUNT: 1.05 CRORE', 'STATUS: NO PAYMENT'], {
              stamp: 'PENDING',
              stampCol: '#b51220',
            }),
            'sh_rail_pending',
          )}
          p={[dx, DESK_H + 0.08, dz + 0.05]}
          s={[0.88, 1.08]}
          r={flat}
          sc={pop(T('pendingStamp'))}
        />
      )}

      {/* March 2017 Attachment Warrant Paper (ZABT SHATABDI) on desk */}
      {T('warrantPaper') > 0 && (
        <Q
          m={tm(
            paperTex('warrant_2017', 'COURT WARRANT · 2017', ['ATTACH ASSET:', 'SWARNA SHATABDI', '20 COACHES · 12030'], {
              stamp: 'ZABT / SEIZE',
              stampCol: '#b51220',
            }),
            'sh_warrant_2017',
          )}
          p={[dx, DESK_H + 0.08, dz + 0.05]}
          s={[0.96, 1.16]}
          r={flat}
          sc={pop(T('warrantPaper'))}
        />
      )}

      {/* Floating Court Warrant Paper held near Sampuran Singh at Ludhiana Platform */}
      {fx.warrantHeld && (
        <Q
          m={tm(
            paperTex('warrant_hand', 'COURT WARRANT', ['SWARNA SHATABDI', 'LUDHIANA COURT'], {
              stamp: 'ZABT',
              stampCol: '#b51220',
            }),
            'sh_warrant_hand',
          )}
          p={fx.warrantHeld}
          s={[0.42, 0.54]}
          r={[0, 0.15, -0.08]}
        />
      )}

      {/* Release Petition file carried by running Railway officer */}
      {fx.releaseFile && (
        <Q
          m={tm(
            paperTex('release_file', 'URGENT PETITION', ['RELEASE TRAIN', '12030 SHATABDI'], {
              stamp: 'URGENT',
              stampCol: '#1e4e8c',
            }),
            'sh_release_file',
          )}
          p={fx.releaseFile}
          s={[0.40, 0.50]}
          r={[0, -0.2, 0.12]}
        />
      )}

      {/* Hero Swarna Shatabdi Express Train */}
      {fx.trainVisible !== false && (
        <ShatabdiTrain x={fx.trainX ?? TRAIN_STOP_X} seized={T('seized')} />
      )}

      {/* Spinning Interior Ceiling Fan */}
      <group position={[FAN_INT[0], FAN_INT[1] - 0.06, FAN_INT[2]]} rotation={[0, (fx.fan ?? 1) * f * 0.35, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh
            key={i}
            geometry={BOX}
            material={cm('#e8e4dc')}
            position={[Math.cos(i * 2.094) * 0.42, 0, Math.sin(i * 2.094) * 0.42]}
            rotation={[0, -i * 2.094, 0.06]}
            scale={[0.72, 0.015, 0.13]}
          />
        ))}
      </group>
    </>
  );
};
