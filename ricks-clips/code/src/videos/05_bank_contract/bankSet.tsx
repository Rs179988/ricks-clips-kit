// 3D Low-Poly Toon Set & Dynamic Props for 05_bank_contract (Dmitry Agarkov vs Bank, 2008-2013).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../engine/look/look';
import {
  HOME_EXT, MAILBOX, CAL_EXT, BANK_EXT, ARENA, CONTRACT_BOARD,
  CLAUSE_1, CLAUSE_2, CLAUSE_3, INT, DESK, DESK_W, DESK_D, DESK_H, CAL_INT, TREES, type V3,
} from './bankData';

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

function paintPlaster() {
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(17);
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 30; i++) {
    g.fillStyle = `rgba(90,90,110,${0.03 + rnd() * 0.04})`;
    g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 22 + rnd() * 44, 12 + rnd() * 28, rnd() * 3, 0, 7); g.fill();
  }
  return tex(c, true);
}

function paintStone() {
  const c = cv(256, 256), g = c.getContext('2d')!;
  g.fillStyle = '#f2ece0'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(36,23,38,0.14)'; g.lineWidth = 4;
  for (let x = 0; x <= 256; x += 64) {
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke();
    g.beginPath(); g.moveTo(0, x); g.lineTo(256, x); g.stroke();
  }
  return tex(c, true);
}

function paintSky() {
  const c = cv(512, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#3e73b5');
  gr.addColorStop(0.55, '#86bce0');
  gr.addColorStop(1, '#f4e6cc');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  g.fillStyle = 'rgba(255,252,245,0.52)';
  for (const [cx, cy, rx, ry] of [[80, 65, 56, 16], [230, 52, 70, 20], [400, 78, 58, 17], [150, 118, 46, 13]]) {
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 7); g.fill();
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
  card(`bk_sign:${t}:${bg}:${fg}`, 1024, 192, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.lineWidth = 12; g.strokeStyle = fg; g.strokeRect(14, 14, w - 28, h - 28);
    g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = fg; fit(g, t, w - 90, 94); g.fillText(t, w / 2, h / 2 + 5);
  });

function paperTex(
  key: string,
  title: string,
  lines: string[],
  o: {stamp?: string; stampCol?: string; hdrBg?: string; bg?: string} = {},
) {
  return card('bk_paper:' + key, 512, 640, (g, w, h) => {
    g.fillStyle = o.bg ?? '#fbf3e0'; g.fillRect(0, 0, w, h);
    g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = o.hdrBg ?? '#2a5f9a'; g.fillRect(12, 12, w - 24, 92);
    g.fillStyle = '#fbf3e0'; fit(g, title, w - 50, 42); g.fillText(title, w / 2, 58);
    g.fillStyle = INK; g.textAlign = 'left';
    lines.forEach((l, i) => { fit(g, l, w - 80, 34); g.fillText(l, 42, 152 + i * 56); });
    g.fillStyle = 'rgba(36,23,38,0.15)';
    for (let y = 152 + lines.length * 56; y < h - 55; y += 34) g.fillRect(42, y, w - 84, 3);
    if (o.stamp) {
      g.save();
      g.translate(w / 2, h * 0.66);
      g.rotate(-0.2);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      const sc = o.stampCol ?? '#b51220';
      g.strokeStyle = sc; g.fillStyle = sc; g.lineWidth = 14;
      const s = fit(g, o.stamp, w * 0.72, 92);
      const tw = Math.min(w * 0.85, g.measureText(o.stamp).width + 44);
      g.strokeRect(-tw / 2, -s * 0.72, tw, s * 1.44);
      g.fillText(o.stamp, 0, 4);
      g.restore();
    }
  });
}

const BOX = new THREE.BoxGeometry(1, 1, 1);
const PLANE = new THREE.PlaneGeometry(1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
const SPH = new THREE.SphereGeometry(1, 14, 10);
const TORUS = new THREE.TorusGeometry(0.42, 0.065, 10, 24);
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

function addPine(b: Build, p: V3) {
  b.add('col', CYL, '#5a3a22', [p[0], 1.1, p[2]], [0.22, 2.2, 0.22]);
  b.add('col', SPH, '#2f6a4f', [p[0], 2.7, p[2]], [1.25, 1.05, 1.25]);
  b.add('col', SPH, '#3f7f5c', [p[0], 3.8, p[2]], [0.95, 0.95, 0.95]);
  b.add('col', SPH, '#4d9268', [p[0], 4.7, p[2]], [0.62, 0.72, 0.62]);
}

export type BankFx = {
  roomMode?: 'home' | 'bank' | 'court';
  calExt?: string;
  calInt?: string;
  contractState?: 'bank' | 'edited' | 'approved' | 'fineprint' | 'terms';
  magnifier?: number;        // Red magnifying glass sweeping down to fine print 0..1
  clause1?: number;          // 0% INTEREST pop 0..1
  clause2?: number;          // NO FEES · UNLIMITED pop 0..1
  clause3?: number;          // BANK PENALTY: MILLIONS pop 0..1
  pcScan?: number;           // Scanning progress bar on Dmitry's PC screen 0..1
  deskDoc?: 'none' | 'scan' | 'approved' | 'sue45k' | 'dismissed' | 'counter24m';
  deskDocPop?: number;       // Pop animation 0..1
  goldCard?: number;         // 3D Gold Credit Card pop 0..1
  gavelSlam?: number;        // Courtroom gavel slam 0..1
  heldEnvelope?: [number, number, number]; // Credit card offer or settlement envelope
  stampSlam?: number;        // Giant APPROVED rubber stamp hover/slam 0..1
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
  let m = MAT.get('bk_c:' + c);
  if (!m) {
    m = lookToon({color: c});
    MAT.set('bk_c:' + c, m);
  }
  return m;
};

const calTex = (t: string) =>
  card('bk_cal:' + t, 384, 512, (g, w, h) => {
    g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c8432a'; g.fillRect(0, 0, w, 120);
    g.fillStyle = '#fbf3e0'; fit(g, 'CALENDAR', w - 40, 56); g.fillText('CALENDAR', w / 2, 64);
    const parts = t.split('|');
    g.fillStyle = INK;
    if (parts.length > 1) {
      fit(g, parts[0], w - 40, 102); g.fillText(parts[0], w / 2, 232);
      fit(g, parts[1], w - 40, 126); g.fillText(parts[1], w / 2, 390);
    } else {
      fit(g, t, w - 30, 144); g.fillText(t, w / 2, 320);
    }
    g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
  });

const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) =>
  sc <= 0.001 ? null : <mesh geometry={PLANE} material={m} position={p} rotation={r} scale={[s[0] * sc, s[1] * sc, 1]} />;

const Bx: React.FC<{c: string; p: V3; s: V3; r?: V3}> = ({c, p, s, r = [0, 0, 0]}) => (
  <mesh geometry={BOX} material={cm(c)} position={p} scale={s} rotation={r} castShadow receiveShadow />
);

export const BankWorld: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build();

    // Exterior paved boulevard ground (y=0 top surface)
    b.box('stone', '#dcd4c4', [-8, -0.05, 5], [72, 0.1, 28], undefined, [2.5, 2.5]);

    // ---- Zone 1: Voronezh Apartment & Blue Russian Mailbox ----
    {
      const cx = (HOME_EXT.x0 + HOME_EXT.x1) / 2, w = HOME_EXT.x1 - HOME_EXT.x0;
      b.box('plaster', '#d98862', [cx, HOME_EXT.h / 2, -3], [w, HOME_EXT.h, 6], undefined, [2, 2]);
      b.box('col', '#f4ead6', [cx, HOME_EXT.h + 0.12, -0.1], [w + 0.3, 0.36, 0.7]);
      b.box('col', '#6b5240', [cx, 0.3, 0.05], [w, 0.6, 0.10]);
      // Door + warm windows
      b.box('col', '#4a2418', [-30.0, 1.3, 0.06], [1.4, 2.4, 0.08]);
      b.box('col', '#f2e3c0', [-30.0, 2.6, 0.16], [2.1, 0.22, 0.45]);
      for (const wx of [-33.6, -26.4]) {
        for (const wy of [1.85, 4.35]) {
          b.box('col', '#2c3a4a', [wx, wy, 0.05], [1.3, 1.35, 0.06]);
          b.box('col', '#f6e2a2', [wx, wy, 0.09], [1.02, 1.08, 0.03]);
          b.box('col', '#fbf3e0', [wx, wy - 0.72, 0.12], [1.48, 0.12, 0.18]);
        }
      }
      // Iconic blue-and-yellow Mailbox on stand
      b.box('col', '#3d4a66', [MAILBOX[0], 0.56, MAILBOX[2]], [0.14, 1.12, 0.14]);
      b.box('col', '#2a5f9a', [MAILBOX[0], 1.16, MAILBOX[2]], [0.56, 0.42, 0.42]);
      b.box('col', '#f2b234', [MAILBOX[0], 1.39, MAILBOX[2]], [0.62, 0.08, 0.46]);
    }

    // ---- Zone 2: Giant Grand Bank Exterior ----
    {
      const cx = (BANK_EXT.x0 + BANK_EXT.x1) / 2, w = BANK_EXT.x1 - BANK_EXT.x0;
      b.box('plaster', '#3d4a66', [cx, BANK_EXT.h / 2, -3], [w, BANK_EXT.h, 6], undefined, [2, 2]);
      b.box('col', '#f2b234', [cx, BANK_EXT.h + 0.16, -0.1], [w + 0.4, 0.44, 0.9]);
      b.box('col', '#2c3449', [cx, 0.32, 0.06], [w, 0.64, 0.12]);
      // 4 tall neoclassical bank columns
      for (const px of [BANK_EXT.x0 + 1.2, BANK_EXT.x0 + 3.8, BANK_EXT.x1 - 3.8, BANK_EXT.x1 - 1.2]) {
        b.add('col', CYL, '#f4ead6', [px, 3.25, 0.56], [0.30, 5.7, 0.30]);
        b.box('col', '#e8d8b0', [px, 0.32, 0.56], [0.82, 0.64, 0.82]);
        b.box('col', '#e8d8b0', [px, 6.2, 0.56], [0.80, 0.26, 0.80]);
      }
      b.box('col', '#241726', [cx, 1.6, 0.06], [2.4, 2.8, 0.08]);
      b.box('col', '#f2b234', [cx, 1.6, 0.12], [2.1, 2.5, 0.04]);
      b.box('col', '#2c3449', [cx - 0.48, 1.6, 0.16], [0.88, 2.35, 0.04]);
      b.box('col', '#2c3449', [cx + 0.48, 1.6, 0.16], [0.88, 2.35, 0.04]);
    }

    // ---- Zone 3: Hero Contract Plaza Backdrop & Giant Display Easel ----
    {
      const cx = (ARENA.x0 + ARENA.x1) / 2, w = ARENA.x1 - ARENA.x0;
      b.box('plaster', '#2f5870', [cx, 3.0, -3.6], [w, 6.0, 0.6], undefined, [2, 2]);
      b.box('col', '#f2b234', [cx, 6.05, -3.35], [w + 0.2, 0.28, 0.7]);
      // Giant wooden & brass display easel holding the hero contract
      for (const ex of [-1.25, 1.25]) {
        b.box('col', '#5a3420', [CONTRACT_BOARD[0] + ex, 1.62, CONTRACT_BOARD[2]], [0.14, 3.24, 0.14]);
      }
      b.box('col', '#4a2418', [CONTRACT_BOARD[0], 1.78, CONTRACT_BOARD[2]], [2.76, 3.02, 0.12]);
    }

    // ---- Zone 4: Practical-Lit Interior Room ----
    {
      const {x0, x1, z1, h} = INT, cx = (x0 + x1) / 2, [dx, , dz] = DESK;
      b.box('stone', '#e4d6bc', [cx, -0.05, z1 / 2], [x1 - x0 + 0.4, 0.1, z1 + 0.4], undefined, [1.5, 1.5]);
      b.box('plaster', '#e6d8bc', [cx, h / 2, -0.2], [x1 - x0, h, 0.4], undefined, [2, 2]);
      b.box('col', '#4a3022', [cx, 0.62, 0.03], [x1 - x0, 1.24, 0.06]);
      b.box('plaster', '#dcd0b4', [x0 - 0.1, h / 2, z1 / 2], [0.2, h, z1], undefined, [2, 2]);
      b.box('plaster', '#dcd0b4', [x1 + 0.1, h / 2, z1 / 2], [0.2, h, z1], undefined, [2, 2]);
      // Main Desk
      b.box('col', '#6b3e22', [dx, DESK_H / 2, dz], [DESK_W, DESK_H, DESK_D]);
      b.box('col', '#4a2418', [dx, DESK_H + 0.025, dz], [DESK_W + 0.12, 0.05, DESK_D + 0.1]);
      b.box('col', '#2f6f73', [dx, DESK_H + 0.056, dz], [DESK_W - 0.25, 0.014, DESK_D - 0.2]);
      // Chair behind desk
      b.box('col', '#7a3b22', [dx, 0.50, dz - 0.78], [0.62, 0.08, 0.56]);
      b.box('col', '#6a2e1a', [dx, 1.05, dz - 1.04], [0.62, 1.08, 0.08]);
    }

    for (const t of TREES) addPine(b, t);

    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}),
      plaster: lookToon({map: paintPlaster(), vertexColors: true}),
      stone: lookToon({map: paintStone(), vertexColors: true}),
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
      m.castShadow = k !== 'stone';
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

    q(signTex('VORONEZH · RUSSIA', '#2a5f9a', '#fbf3e0'), [-30.0, 3.25, 0.14], [4.2, 0.64]);
    q(signTex('POST', '#2a5f9a', '#f2b234'), [MAILBOX[0], 1.16, MAILBOX[2] + 0.24], [0.46, 0.22]);
    q(signTex('TINKOFF CREDIT BANK', '#1d2d44', '#f2b234'), [(BANK_EXT.x0 + BANK_EXT.x1) / 2, 5.15, 0.18], [8.8, 0.96]);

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

const contractTex = (mode: NonNullable<BankFx['contractState']>) =>
  card('bk_contract:' + mode, 768, 960, (g, w, h) => {
    g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h);
    g.lineWidth = 14; g.strokeStyle = INK; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = mode === 'edited' || mode === 'approved' ? '#246b38' : '#1d2d44';
    g.fillRect(16, 16, w - 32, 128);
    g.fillStyle = '#f2b234';
    const title =
      mode === 'terms' ? 'TERMS & CONDITIONS' :
      mode === 'edited' || mode === 'approved' ? 'DMITRY SPECIAL TERMS' :
      'CREDIT CARD AGREEMENT';
    fit(g, title, w - 70, 56);
    g.fillText(title, w / 2, 82);

    if (mode === 'bank' || mode === 'fineprint') {
      g.fillStyle = '#246b38'; fit(g, 'LOW INTEREST LOAN!', w - 90, 74); g.fillText('LOW INTEREST LOAN!', w / 2, 235);
      g.fillStyle = INK; fit(g, 'FREE CREDIT CARD OFFER', w - 100, 44); g.fillText('FREE CREDIT CARD OFFER', w / 2, 315);
      // Divider
      g.fillStyle = 'rgba(36,23,38,0.22)'; g.fillRect(50, 385, w - 100, 5);
      // Fine print trap zone
      g.fillStyle = mode === 'fineprint' ? '#b51220' : '#5a4a44';
      fit(g, '*FINE PRINT:', w - 100, 44); g.fillText('*FINE PRINT:', w / 2, 470);
      fit(g, '45% HIDDEN INTEREST', w - 90, 54); g.fillText('45% HIDDEN INTEREST', w / 2, 555);
      fit(g, '+ HEAVY LATE FEES', w - 90, 54); g.fillText('+ HEAVY LATE FEES', w / 2, 635);
    } else if (mode === 'edited' || mode === 'approved') {
      g.fillStyle = '#246b38';
      fit(g, '1. 0% INTEREST RATE', w - 90, 56); g.fillText('1. 0% INTEREST RATE', w / 2, 240);
      fit(g, '2. NO FEES · UNLIMITED', w - 90, 54); g.fillText('2. NO FEES · UNLIMITED', w / 2, 345);
      g.fillStyle = '#b51220';
      fit(g, '3. BANK BREAKS DEAL =', w - 90, 52); g.fillText('3. BANK BREAKS DEAL =', w / 2, 460);
      fit(g, 'MILLIONS PENALTY!', w - 90, 62); g.fillText('MILLIONS PENALTY!', w / 2, 540);
    } else {
      g.fillStyle = '#2a5f9a';
      fit(g, 'ALWAYS READ THE', w - 90, 60); g.fillText('ALWAYS READ THE', w / 2, 270);
      g.fillStyle = '#b51220';
      fit(g, 'FINE PRINT!', w - 90, 96); g.fillText('FINE PRINT!', w / 2, 395);
      g.fillStyle = INK;
      fit(g, 'OR GET TRAPPED!', w - 90, 64); g.fillText('OR GET TRAPPED!', w / 2, 525);
    }

    // Signature line at bottom
    g.fillStyle = INK; g.fillRect(80, h - 130, w - 160, 5);
    g.fillStyle = '#1f3b8a'; g.font = `italic 900 48px ${FONT}`; g.fillText('Dmitry A.  +  Bank Seal', w / 2, h - 168);

    if (mode === 'approved') {
      g.save();
      g.translate(w / 2, h * 0.64);
      g.rotate(-0.2);
      g.strokeStyle = '#1d7a36'; g.fillStyle = '#1d7a36'; g.lineWidth = 18;
      g.strokeRect(-260, -86, 520, 172);
      fit(g, 'APPROVED', 470, 118); g.fillText('APPROVED', 0, 8);
      g.restore();
    }
  });

const clauseTex = (key: string, num: string, top: string, sub: string, bg: string, fg: string) =>
  card('bk_clause:' + key, 512, 320, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.lineWidth = 12; g.strokeStyle = fg; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; fit(g, num, w - 60, 48); g.fillText(num, w / 2, 56);
    g.fillStyle = '#fbf3e0'; fit(g, top, w - 60, 84); g.fillText(top, w / 2, 152);
    g.fillStyle = fg; fit(g, sub, w - 60, 46); g.fillText(sub, w / 2, 248);
  });

export const BankProps: React.FC<{fx: BankFx; f: number}> = ({fx}) => {
  const T = (k: keyof BankFx) => (fx[k] as number | undefined) ?? 0;
  const [dx, , dz] = DESK;
  const flat: V3 = [-Math.PI / 2, 0, 0];
  const roomMode = fx.roomMode ?? 'home';
  const cState = fx.contractState ?? 'bank';

  return (
    <>
      {fx.calExt && <Q m={tm(calTex(fx.calExt), 'bk_cal:' + fx.calExt)} p={CAL_EXT} s={[0.92, 1.2]} />}
      {fx.calInt && <Q m={tm(calTex(fx.calInt), 'bk_cal:' + fx.calInt)} p={CAL_INT} s={[0.88, 1.14]} />}

      {/* Zone 3: Hero Contract on Giant Easel */}
      <Q
        m={tm(contractTex(cState), 'bk_contract:' + cState)}
        p={[CONTRACT_BOARD[0], 1.78, CONTRACT_BOARD[2] + 0.095]}
        s={[2.56, 2.86]}
      />

      {/* Glowing Red Magnifying Glass sweeping over fine print */}
      {T('magnifier') > 0 && (
        <group
          position={[CONTRACT_BOARD[0] + 0.15, 2.35 - 0.88 * cl(T('magnifier')), CONTRACT_BOARD[2] + 0.28]}
          rotation={[0, 0, -0.35]}
          scale={pop(Math.min(1, T('magnifier') * 2.5))}
        >
          <mesh geometry={TORUS} material={cm('#c8432a')} />
          <mesh geometry={CYL} material={cm('#5a3420')} position={[0, -0.78, 0]} scale={[0.07, 0.72, 0.07]} />
        </group>
      )}

      {/* 3 Pop-up Clause Boards in Hero Arena */}
      {T('clause1') > 0 && (
        <Q m={tm(clauseTex('c1', 'RULE 1', '0% INTEREST', 'ZERO BYAAJ', '#246b38', '#f2b234'), 'bk_clause:c1')} p={CLAUSE_1} s={[2.4, 1.48]} sc={pop(T('clause1'))} />
      )}
      {T('clause2') > 0 && (
        <Q m={tm(clauseTex('c2', 'RULE 2', 'NO FEES', 'UNLIMITED LIMIT', '#1e4e8c', '#f2b234'), 'bk_clause:c2')} p={CLAUSE_2} s={[2.5, 1.54]} sc={pop(T('clause2'))} />
      )}
      {T('clause3') > 0 && (
        <Q m={tm(clauseTex('c3', 'RULE 3', 'MILLIONS FINE', 'IF BANK BREAKS DEAL', '#b51220', '#f2b234'), 'bk_clause:c3')} p={CLAUSE_3} s={[2.4, 1.48]} sc={pop(T('clause3'))} />
      )}

      {/* Zone 4: Interior Room Header Banner */}
      <Q
        m={tm(
          roomMode === 'home'
            ? signTex("DMITRY'S HOME STUDY", '#2f6f73', '#fbf3e0')
            : roomMode === 'bank'
            ? signTex('BANK CREDIT APPROVAL', '#1d2d44', '#f2b234')
            : signTex('VORONEZH COURT · 2013', '#7a2f1c', '#f2b234'),
          'bk_hdr:' + roomMode,
        )}
        p={[dx, 3.45, 0.08]}
        s={[3.8, 0.72]}
      />

      {/* Home Study Props: Retro PC Monitor + Flatbed Scanner on left of desk */}
      {roomMode === 'home' && (
        <group position={[dx - 0.75, DESK_H + 0.06, dz - 0.08]}>
          <Bx c="#d8d0be" p={[0, 0.34, 0]} s={[0.68, 0.56, 0.42]} />
          <Bx c="#b8b09e" p={[0, 0.05, 0]} s={[0.38, 0.10, 0.32]} />
          <Q
            m={tm(
              card('bk_pc_' + Math.round(T('pcScan') * 4), 384, 288, (g, w, h) => {
                g.fillStyle = '#183044'; g.fillRect(0, 0, w, h);
                g.fillStyle = '#4ee890'; fit(g, 'EDITING CONTRACT', w - 30, 36); g.fillText('EDITING CONTRACT', w / 2, 62);
                g.fillStyle = '#fbf3e0'; fit(g, 'FONT MATCH: 100%', w - 30, 34); g.fillText('FONT MATCH: 100%', w / 2, 128);
                g.fillStyle = '#2c4a62'; g.fillRect(42, 184, w - 84, 38);
                g.fillStyle = '#f2b234'; g.fillRect(42, 184, (w - 84) * cl(T('pcScan')), 38);
              }),
              'bk_pc_' + Math.round(T('pcScan') * 4),
            )}
            p={[0, 0.35, 0.24]}
            s={[0.56, 0.42]}
          />
        </group>
      )}

      {/* Bank Office: Giant Rubber Stamp & Gleaming 3D Gold Credit Card */}
      {roomMode === 'bank' && T('stampSlam') > 0 && (
        <group position={[dx + 0.75, DESK_H + 0.10 + 0.38 * (1 - cl(T('stampSlam'))), dz + 0.08]}>
          <Bx c="#1d7a36" p={[0, 0.05, 0]} s={[0.34, 0.10, 0.22]} />
          <mesh geometry={CYL} material={cm('#5a3420')} position={[0, 0.24, 0]} scale={[0.06, 0.28, 0.06]} />
          <mesh geometry={SPH} material={cm('#7a3b22')} position={[0, 0.40, 0]} scale={[0.10, 0.09, 0.10]} />
        </group>
      )}

      {T('goldCard') > 0 && (
        <group position={[dx + 0.62, DESK_H + 0.36, dz + 0.18]} rotation={[0.15, -0.25, 0.08]} scale={pop(T('goldCard'))}>
          <Bx c="#f2b234" p={[0, 0, 0]} s={[0.62, 0.38, 0.04]} />
          <Q
            m={tm(
              card('bk_gold_card', 512, 320, (g, w, h) => {
                g.fillStyle = '#f2b234'; g.fillRect(0, 0, w, h);
                g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(6, 6, w - 12, h - 12);
                g.fillStyle = '#1d2d44'; g.fillRect(14, 14, w - 28, 76);
                g.fillStyle = '#fbf3e0'; fit(g, '0% VIP CREDIT CARD', w - 50, 44); g.fillText('0% VIP CREDIT CARD', w / 2, 54);
                g.fillStyle = '#e8d8b0'; g.fillRect(42, 128, 78, 56);
                g.fillStyle = INK; fit(g, 'UNLIMITED · NO FEES', w - 60, 40); g.fillText('UNLIMITED · NO FEES', w / 2, 246);
              }),
              'bk_gold_card',
            )}
            p={[0, 0, 0.035]}
            s={[0.58, 0.35]}
          />
        </group>
      )}

      {/* Courtroom Gavel */}
      {roomMode === 'court' && (
        <group position={[dx + 0.78, DESK_H + 0.06, dz + 0.12]}>
          <mesh geometry={CYL} material={cm('#4a2418')} position={[0, 0.03, 0]} scale={[0.14, 0.06, 0.14]} />
          <group position={[0.12, 0.14, 0]} rotation={[0, 0, -0.55 + 0.65 * Math.sin(Math.min(1, T('gavelSlam')) * Math.PI)]}>
            <Bx c="#7a3b22" p={[-0.14, 0, 0]} s={[0.34, 0.045, 0.045]} />
            <mesh geometry={CYL} material={cm('#5a2816')} position={[-0.28, 0, 0]} scale={[0.075, 0.16, 0.075]} />
          </group>
        </group>
      )}

      {/* Desk Document (Dynamic per beat) */}
      {fx.deskDoc && fx.deskDoc !== 'none' && T('deskDocPop') > 0 && (
        <Q
          m={tm(
            fx.deskDoc === 'scan'
              ? paperTex('d_scan', 'EDITED CONTRACT', ['0% INTEREST RATE', 'NO FEES · UNLIMITED', 'BANK PENALTY CLAUSE'], {stamp: 'SIGNED', stampCol: '#1f3b8a', hdrBg: '#2f6f73'})
              : fx.deskDoc === 'approved'
              ? paperTex('d_app', 'CREDIT APPLICATION', ['SIGNED: DMITRY A.', 'FINE PRINT: UNREAD!', 'CARD ISSUED'], {stamp: 'APPROVED', stampCol: '#1d7a36', hdrBg: '#1d2d44'})
              : fx.deskDoc === 'sue45k'
              ? paperTex('d_sue', 'BANK LAWSUIT · 2010', ['CARD CLOSED BY BANK', 'CLAIM: 45,000 RUBLES', 'EXTRA FEES & INTEREST'], {stamp: 'SUED!', stampCol: '#b51220', hdrBg: '#7a2f1c'})
              : fx.deskDoc === 'dismissed'
              ? paperTex('d_dis', 'COURT VERDICT · 2013', ['CONTRACT IS VALID!', 'READ BEFORE SIGNING', 'ALL BANK FEES DROPPED'], {stamp: 'DISMISSED', stampCol: '#1d7a36', hdrBg: '#246b38'})
              : paperTex('d_24m', 'COUNTER-SUIT FILED!', ['BY: DMITRY AGARKOV', 'CONTRACT BREACH FINE:', '24 MILLION RUBLES!'], {stamp: '24 MILLION', stampCol: '#b51220', hdrBg: '#b51220'}),
            'bk_desk:' + fx.deskDoc,
          )}
          p={[dx + 0.05, DESK_H + 0.08, dz + 0.06]}
          s={[0.88, 1.08]}
          r={flat}
          sc={pop(T('deskDocPop'))}
        />
      )}

      {/* Held Envelope (Bank offer mail or Out-of-Court Settlement) */}
      {fx.heldEnvelope && (
        <Q
          m={tm(
            card('bk_env', 420, 260, (g, w, h) => {
              g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h);
              g.lineWidth = 10; g.strokeStyle = '#c8432a'; g.strokeRect(8, 8, w - 16, h - 16);
              g.fillStyle = '#1d2d44'; fit(g, 'BANK OFFER', w - 50, 62); g.fillText('BANK OFFER', w / 2, 105);
              g.fillStyle = '#c8432a'; fit(g, 'CONFIDENTIAL', w - 60, 42); g.fillText('CONFIDENTIAL', w / 2, 190);
            }),
            'bk_env',
          )}
          p={fx.heldEnvelope}
          s={[0.48, 0.30]}
          r={[0, 0.15, -0.06]}
        />
      )}
    </>
  );
};
