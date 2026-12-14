// Dastavez-Noir 3D Matte-Vinyl / Clay-Terracotta character registry, dimensions, custom cast API, and crisp curved face expressions.
// Preserves exact SK dimensions, LEG_DROP, CART_K, LOOKS, SHAPES, and EXPR contracts for gates and framing solver.
import * as THREE from 'three';

export const INK = '#1e161a';

// ---------- skeleton (metres, adult, before Look.scale) ----------
export const SK = {
  T: 0.18, S: 0.18, FH: 0.035,          // thigh, shin, ankle height
  HX: 0.06,                             // hip half spacing
  NECK: 0.49, HC: 0.205,                // neck pivot above hips, head centre above neck
  SX: 0.135, SY: 0.375,                 // shoulder relative to hips
  UA: 0.215, FA: 0.2,                   // upper arm, forearm
  RX: 0.258, RY: 0.252,                 // head radii (~1.342 m standing height before Look.scale)
  TOP: 0.56, BOT: 0.075,                // body top above hips / bottom below hips
};
/** leg length adjustment vs seat geometry height (m) */
export const LEG_DROP = 0.23;
/** shopping cart scale matching the cast */
export const CART_K = 0.65;

export type BuiltinWho =
  | 'goldman' | 'woman' | 'man' | 'grandma' | 'youngman' | 'youngwoman' | 'shopper' | 'shopper2' | 'kid' | 'magee' | 'preacher' | 'rancher' | 'cop'
  | 'lalbihari' | 'chacha' | 'babu' | 'patni' | 'gramin1' | 'gramin2' | 'gramin3' | 'gramin4' | 'gramin5' | 'gramin6';
export type Who = BuiltinWho | (string & {});
export type View = 'front' | 'side' | 'back';

export type CustomHairStyle = 'short' | 'parted' | 'bun' | 'turban' | 'bald' | 'cap' | 'helmet';
export type HairStyle = CustomHairStyle | 'part' | 'bob' | 'slick' | 'kid' | 'wave';
export type HatKind = 'fedora' | 'cloche' | 'cap' | 'boater';
export type CustomOutfit = 'kurta' | 'suit' | 'uniform' | 'advocate' | 'saree' | 'casual' | 'apron';
export type Outfit = CustomOutfit | 'vest' | 'overalls' | 'dress' | 'kid';

export type Look = {
  skin: string; hair: string; hairStyle: HairStyle; hat?: HatKind; hatCol?: string; hatBand?: string;
  outfit: Outfit; main: string; second: string; accent: string; pants?: string; apron?: boolean; dots?: string; lace?: boolean;
  glasses?: boolean; mustache?: boolean; jacket?: string; bigArms?: boolean; scale?: number; headK?: number; wide?: number; shoe?: string;
  propAccent?: string;
};

export type CustomCastSpec = {
  skin: string;
  hair: string;
  hairStyle: CustomHairStyle;
  outfit: CustomOutfit;
  primaryColor: string;
  secondaryColor?: string;
  accentColor?: string;
  pantsColor?: string;
  shoeColor?: string;
  jacketColor?: string;
  hat?: HatKind;
  hatCol?: string;
  hatBand?: string;
  glasses?: boolean;
  mustache?: boolean;
  scale?: number;
  headK?: number;
  wide?: number;
  propAccent?: string;
};

export type Shape = {w: number; h: number; jaw: number; sq: number; sk: number; lean: number; tilt: number};

// Warm diverse clay/vinyl skin & costume palettes (NO flat #fdf9f6 white balls)
export const LOOKS: Record<BuiltinWho, Look> & Record<string, Look> = {
  goldman: {skin: '#efc3a4', hair: '#3a2a22', hairStyle: 'part', hat: 'fedora', hatCol: '#6b5240', hatBand: '#2a1f1a', outfit: 'suit', main: '#3d4a66', second: '#f4ead6', accent: '#d0532f', pants: '#2c3449', apron: true, glasses: true, shoe: '#2a1d1a'},
  woman: {skin: '#f2c9ae', hair: '#7a3b22', hairStyle: 'bob', hat: 'cloche', hatCol: '#2f6f73', hatBand: '#f2e3c0', outfit: 'dress', main: '#d0532f', second: '#f4ead6', accent: '#7a2f1c', dots: '#f2e3c0', shoe: '#4a2418'},
  man: {skin: '#e4b38f', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#5a5866', outfit: 'overalls', main: '#ece0c6', second: '#4f7fa0', accent: '#f2b234', bigArms: true, mustache: true, wide: 1.18, shoe: '#3a2620'},
  grandma: {skin: '#f0cbb2', hair: '#d8d4de', hairStyle: 'bun', outfit: 'dress', main: '#8f6aa8', second: '#f7f0e2', accent: '#f2b234', lace: true, glasses: true, scale: 0.95, shoe: '#2a1d1a'},
  youngman: {skin: '#e6b896', hair: '#2a1f1a', hairStyle: 'slick', hat: 'boater', hatCol: '#e8c878', hatBand: '#d0532f', outfit: 'vest', main: '#f2b234', second: '#f4ead6', accent: '#2f6f73', pants: '#384a6b', shoe: '#3a2620'},
  youngwoman: {skin: '#f3ceb6', hair: '#d08d38', hairStyle: 'wave', outfit: 'dress', main: '#3f9a8c', second: '#f4ead6', accent: '#2f6f73', dots: '#bfe3d8', scale: 0.97, shoe: '#7a3b22'},
  shopper: {skin: '#ecc0a1', hair: '#4a2a1e', hairStyle: 'bob', hat: 'cloche', hatCol: '#d0532f', hatBand: '#f2b234', outfit: 'dress', main: '#5b7fb5', second: '#f4ead6', accent: '#2c3449', dots: '#e9dcc0', shoe: '#2a1d1a'},
  shopper2: {skin: '#d49d78', hair: '#1e1612', hairStyle: 'part', hat: 'fedora', hatCol: '#4a4a58', hatBand: '#d0532f', outfit: 'suit', main: '#a8443a', second: '#f4ead6', accent: '#2f6f73', pants: '#3a3a48', mustache: true, shoe: '#2a1d1a'},
  kid: {skin: '#f2c9ae', hair: '#7a4a2a', hairStyle: 'kid', hat: 'cap', hatCol: '#2f6f73', outfit: 'kid', main: '#f2b234', second: '#4a6a9a', accent: '#7a3b22', scale: 0.64, headK: 1.12, shoe: '#3a2620'},
  magee: {skin: '#e9be9e', hair: '#b8b4b0', hairStyle: 'part', hat: 'fedora', hatCol: '#8a6a48', hatBand: '#3a2a1e', outfit: 'suit', main: '#6b5440', second: '#f4ead6', accent: '#b2391f', pants: '#4a3a2c', glasses: true, mustache: true, shoe: '#2a1d1a'},
  preacher: {skin: '#e8b998', hair: '#2a2024', hairStyle: 'part', hat: 'fedora', hatCol: '#26242c', hatBand: '#4a4650', outfit: 'suit', main: '#2b2a33', second: '#f8f4ea', accent: '#f8f4ea', pants: '#24232a', shoe: '#1a1618'},
  rancher: {skin: '#d89f79', hair: '#6a4a2a', hairStyle: 'part', hat: 'fedora', hatCol: '#c89a5a', hatBand: '#6a3a1e', outfit: 'vest', main: '#8a5a32', second: '#e8d8b8', accent: '#b2391f', pants: '#4a5a7a', mustache: true, wide: 1.1, shoe: '#5a3a22'},
  cop: {skin: '#e8b998', hair: '#2a1f1a', hairStyle: 'part', hat: 'cap', hatCol: '#26324e', outfit: 'uniform', main: '#2e3c62', second: '#e8eaf0', accent: '#d8b040', pants: '#26324e', mustache: true, shoe: '#16161c'},
  // Legacy India cast updated cleanly to warm terracotta/clay skin tones & tailored 3D clothes
  lalbihari: {skin: '#b9825a', hair: '#1e1612', hairStyle: 'part', outfit: 'kurta', main: '#f0e7d5', second: '#f0e7d5', accent: '#c9b48a', pants: '#ddd4c0', mustache: true, shoe: '#5a3a22'},
  chacha: {skin: '#a8734e', hair: '#8a8a8a', hairStyle: 'part', outfit: 'kurta', main: '#e0a93c', second: '#e0a93c', accent: '#7a3b22', pants: '#e8decb', jacket: '#5a3a2a', mustache: true, wide: 1.14, shoe: '#3a2620'},
  babu: {skin: '#c08a62', hair: '#2a1f1a', hairStyle: 'slick', outfit: 'suit', main: '#b8a06a', second: '#f4ead6', accent: '#7a3b22', pants: '#6d5e3d', glasses: true, mustache: true, shoe: '#2a1d1a'},
  patni: {skin: '#b98258', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#c8432a', second: '#f2b234', accent: '#f2b234', scale: 0.95, shoe: '#7a3b22'},
  gramin1: {skin: '#a87650', hair: '#1e1612', hairStyle: 'part', outfit: 'kurta', main: '#6c97b0', second: '#6c97b0', accent: '#2f6f73', pants: '#e4dac7', mustache: true, shoe: '#3a2620'},
  gramin2: {skin: '#b98a62', hair: '#d8d4d0', hairStyle: 'part', outfit: 'kurta', main: '#e2d6bc', second: '#e2d6bc', accent: '#7a3b22', pants: '#e6dcc8', jacket: '#3d4a66', mustache: true, glasses: true, shoe: '#2a1d1a'},
  gramin3: {skin: '#b07a52', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#3f9a8c', second: '#f2e3c0', accent: '#f2e3c0', scale: 0.94, shoe: '#5a3a22'},
  gramin4: {skin: '#a06a46', hair: '#1e1612', hairStyle: 'slick', outfit: 'kurta', main: '#9ab67a', second: '#9ab67a', accent: '#3f6a4a', pants: '#e5dbc7', shoe: '#3a2620'},
  gramin5: {skin: '#b88660', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#e68c28', second: '#b2391f', accent: '#b2391f', scale: 0.93, shoe: '#5a3a22'},
  gramin6: {skin: '#9a6644', hair: '#3a3030', hairStyle: 'turban', hatCol: '#d99838', hatBand: '#b2391f', outfit: 'kurta', main: '#d69788', second: '#d69788', accent: '#8a3a5a', pants: '#e4dac7', jacket: '#6e3824', mustache: true, wide: 1.08, shoe: '#2a1d1a'},
};

export const SHAPES: Record<BuiltinWho, Shape> & Record<string, Shape> = {
  goldman:    {w: 1.03, h: 0.97, jaw: 0.1, sq: 2.2, sk: 0.03, lean: 0.018, tilt: 0.1},
  woman:      {w: 1.0, h: 0.98, jaw: -0.04, sq: 2.05, sk: -0.03, lean: -0.014, tilt: 0.18},
  man:        {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.45, sk: 0.02, lean: 0.0, tilt: -0.13},
  grandma:    {w: 1.02, h: 0.96, jaw: 0.14, sq: 2.05, sk: -0.02, lean: 0.022, tilt: 0.0},
  youngman:   {w: 1.0, h: 1.0, jaw: -0.03, sq: 2.2, sk: 0.04, lean: -0.022, tilt: -0.2},
  youngwoman: {w: 1.0, h: 0.99, jaw: -0.06, sq: 2.0, sk: -0.03, lean: 0.018, tilt: 0.0},
  shopper:    {w: 1.02, h: 0.98, jaw: 0.03, sq: 2.1, sk: 0.025, lean: 0.014, tilt: -0.16},
  shopper2:   {w: 1.03, h: 0.98, jaw: 0.08, sq: 2.35, sk: -0.03, lean: -0.018, tilt: 0.14},
  kid:        {w: 1.02, h: 0.97, jaw: 0.04, sq: 2.0, sk: 0.03, lean: 0.0, tilt: -0.22},
  magee:      {w: 0.99, h: 1.0, jaw: -0.03, sq: 2.2, sk: -0.04, lean: 0.022, tilt: -0.08},
  preacher:   {w: 0.98, h: 1.0, jaw: -0.05, sq: 2.3, sk: 0.02, lean: -0.011, tilt: 0.0},
  rancher:    {w: 1.05, h: 0.97, jaw: 0.14, sq: 2.45, sk: 0.03, lean: 0.018, tilt: 0.16},
  cop:        {w: 1.03, h: 0.98, jaw: 0.1, sq: 2.35, sk: 0.0, lean: 0.0, tilt: 0.0},
  lalbihari:  {w: 1.0, h: 0.99, jaw: 0.0, sq: 2.2, sk: 0.03, lean: -0.012, tilt: 0.0},
  chacha:     {w: 1.05, h: 0.96, jaw: 0.14, sq: 2.4, sk: -0.03, lean: 0.02, tilt: 0.0},
  babu:       {w: 1.02, h: 0.98, jaw: 0.06, sq: 2.3, sk: 0.02, lean: 0.016, tilt: 0.0},
  patni:      {w: 1.0, h: 0.98, jaw: -0.05, sq: 2.05, sk: -0.03, lean: 0.0, tilt: 0.0},
  gramin1:    {w: 1.03, h: 0.97, jaw: 0.08, sq: 2.3, sk: 0.03, lean: 0.01, tilt: 0.0},
  gramin2:    {w: 1.0, h: 0.99, jaw: 0.0, sq: 2.1, sk: -0.03, lean: 0.02, tilt: 0.0},
  gramin3:    {w: 1.01, h: 0.98, jaw: -0.03, sq: 2.05, sk: 0.03, lean: -0.01, tilt: 0.0},
  gramin4:    {w: 0.99, h: 1.0, jaw: -0.02, sq: 2.2, sk: 0.02, lean: -0.015, tilt: 0.0},
  gramin5:    {w: 1.02, h: 0.98, jaw: 0.02, sq: 2.05, sk: -0.02, lean: 0.012, tilt: 0.0},
  gramin6:    {w: 1.05, h: 0.97, jaw: 0.12, sq: 2.4, sk: 0.03, lean: 0.0, tilt: 0.0},
};

function isCustomSpec(spec: CustomCastSpec | Look): spec is CustomCastSpec {
  return 'primaryColor' in spec;
}

/** Register story-specific custom characters into LOOKS + SHAPES so rig, charPts, and collision gates all see them automatically. */
export function registerStoryCast(castMap: Record<string, CustomCastSpec | Look>): void {
  for (const [id, spec] of Object.entries(castMap)) {
    if (isCustomSpec(spec)) {
      const prim = spec.primaryColor;
      const sec = spec.secondaryColor ?? '#ede6d8';
      const acc = spec.accentColor ?? spec.propAccent ?? '#d49a38';
      LOOKS[id] = {
        skin: spec.skin,
        hair: spec.hair,
        hairStyle: spec.hairStyle,
        hat: spec.hairStyle === 'cap' ? (spec.hat ?? 'cap') : spec.hat,
        hatCol: spec.hatCol ?? prim,
        hatBand: spec.hatBand ?? acc,
        outfit: spec.outfit,
        main: prim,
        second: sec,
        accent: acc,
        pants: spec.pantsColor ?? (spec.outfit === 'suit' || spec.outfit === 'advocate' ? prim : spec.outfit === 'kurta' ? '#e6decb' : '#2d3748'),
        shoe: spec.shoeColor ?? '#281f1b',
        jacket: spec.jacketColor,
        apron: spec.outfit === 'apron',
        glasses: spec.glasses,
        mustache: spec.mustache,
        scale: spec.scale,
        headK: spec.headK,
        wide: spec.wide,
        propAccent: spec.propAccent,
      };
    } else {
      LOOKS[id] = spec;
    }
    if (!SHAPES[id]) {
      const wide = LOOKS[id].wide ?? 1;
      SHAPES[id] = {
        w: wide > 1.05 ? 1.04 : 1.0,
        h: wide > 1.05 ? 0.97 : 0.99,
        jaw: wide > 1.05 ? 0.1 : 0.0,
        sq: LOOKS[id].outfit === 'suit' || LOOKS[id].outfit === 'advocate' || LOOKS[id].outfit === 'uniform' ? 2.3 : 2.1,
        sk: 0.02,
        lean: 0.01,
        tilt: 0.0,
      };
    }
  }
}

export const getLook = (who: Who): Look => LOOKS[who] ?? LOOKS.lalbihari;
export const getShape = (who: Who): Shape => SHAPES[who] ?? SHAPES.lalbihari;

// ---------- crisp curved face feature textures (eyes, brows, viseme mouths — zero white-ball/outline fill) ----------
export type Expr =
  | 'neutral' | 'happy' | 'fake' | 'sad' | 'smirk' | 'worried' | 'surprised' | 'closed' | 'wink' | 'angry' | 'smug' | 'tired' | 'proud'
  | 'rage' | 'grin' | 'shock' | 'manic';
type EyeK = 'dot' | 'happy' | 'wide' | 'half' | 'closed' | 'wink' | 'tired' | 'blink' | 'lid' | 'spiral';
type BrowK = 'flat' | 'up' | 'high' | 'worried' | 'angry' | 'smirk';
export type MouthK = 'line' | 'smile' | 'grin' | 'teeth' | 'frown' | 'smirk' | 'o' | 'wavy' | 'pant' | 'grit';

export const EXPR: Record<Expr, {e: EyeK; b: BrowK; m: MouthK}> = {
  neutral: {e: 'lid', b: 'flat', m: 'line'},
  happy: {e: 'happy', b: 'up', m: 'smile'},
  fake: {e: 'wide', b: 'high', m: 'teeth'},
  sad: {e: 'dot', b: 'worried', m: 'frown'},
  smirk: {e: 'half', b: 'smirk', m: 'smirk'},
  worried: {e: 'wide', b: 'worried', m: 'wavy'},
  surprised: {e: 'wide', b: 'high', m: 'o'},
  closed: {e: 'closed', b: 'flat', m: 'smile'},
  wink: {e: 'wink', b: 'smirk', m: 'smirk'},
  angry: {e: 'lid', b: 'angry', m: 'frown'},
  smug: {e: 'half', b: 'smirk', m: 'smile'},
  tired: {e: 'tired', b: 'worried', m: 'pant'},
  proud: {e: 'lid', b: 'up', m: 'smirk'},
  rage: {e: 'dot', b: 'angry', m: 'grit'},
  grin: {e: 'wide', b: 'up', m: 'grin'},
  shock: {e: 'wide', b: 'high', m: 'teeth'},
  manic: {e: 'spiral', b: 'high', m: 'teeth'},
};
export type Vis = 'M' | 'A' | 'E' | 'O';
export type HandK = 'fist' | 'open' | 'point' | 'thumb';

export type PartTex = {tex: THREE.CanvasTexture; w: number; h: number; ax: number; ay: number; key: string};
type G = CanvasRenderingContext2D;
const CACHE = new Map<string, PartTex>();

function mk(key: string, w: number, h: number, ax: number, ay: number, ppm: number, draw: (g: G) => void): PartTex {
  const got = CACHE.get(key);
  if (got) return got;
  let tex: THREE.CanvasTexture;
  if (typeof document === 'undefined') {
    tex = new THREE.Texture() as unknown as THREE.CanvasTexture;
  } else {
    const c = document.createElement('canvas');
    c.width = Math.max(4, Math.ceil(w * ppm));
    c.height = Math.max(4, Math.ceil(h * ppm));
    const g = c.getContext('2d')!;
    g.scale(ppm, ppm);
    g.translate(ax, ay);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    draw(g);
    tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
  }
  const out = {tex, w, h, ax, ay, key};
  CACHE.set(key, out);
  return out;
}

const ell = (g: G, x: number, y: number, rx: number, ry: number, r = 0) =>
  g.ellipse(x, y, Math.max(1e-4, rx), Math.max(1e-4, ry), r, 0, Math.PI * 2);

type Pt = [number, number];
function brush(g: G, p0: Pt, c: Pt, p1: Pt, w0: number, wm: number, w1: number, col = INK) {
  const N = 16, L: Pt[] = [], R: Pt[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t;
    const x = a * p0[0] + b * c[0] + d * p1[0], y = a * p0[1] + b * c[1] + d * p1[1];
    const tx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]), ty = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]), n = Math.hypot(tx, ty) || 1;
    const tp = t < 0.42 ? (t / 0.42) * 0.5 : 0.5 + ((t - 0.42) / 0.58) * 0.5;
    const w = (tp < 0.5 ? w0 + (wm - w0) * Math.sin(Math.PI * tp) : w1 + (wm - w1) * Math.sin(Math.PI * tp)) / 2;
    L.push([x - (ty / n) * w, y + (tx / n) * w]);
    R.push([x + (ty / n) * w, y - (tx / n) * w]);
  }
  g.beginPath();
  g.moveTo(...L[0]);
  for (const p of L.slice(1)) g.lineTo(...p);
  for (const p of R.reverse()) g.lineTo(...p);
  g.closePath();
  g.fillStyle = col;
  g.fill();
  if (w0 > 0.004) { g.beginPath(); g.arc(p0[0], p0[1], w0 / 2, 0, 7); g.fill(); }
  if (w1 > 0.004) { g.beginPath(); g.arc(p1[0], p1[1], w1 / 2, 0, 7); g.fill(); }
}

const EX = 0.075;
export function eyesTex(k: EyeK, q = 0): PartTex {
  q = Math.max(-2, Math.min(2, Math.round(q)));
  const px = q * 0.0085;
  return mk(`eyes3d:${k}:${q}`, 0.32, 0.16, 0.16, 0.08, 1200, (g) => {
    for (const s of [-1, 1]) {
      const x = s * EX;
      let kk = k;
      if (k === 'wink') kk = s > 0 ? 'happy' : 'dot';
      g.beginPath();
      if (kk === 'dot') {
        ell(g, x, 0, 0.019, 0.026);
        g.fillStyle = INK;
        g.fill();
        g.beginPath();
        g.arc(x - 0.006, -0.009, 0.0055, 0, 7);
        g.fillStyle = '#fff9f0';
        g.fill();
      } else if (kk === 'wide') {
        // Expressive vinyl-toy dark oval eyes with twin crisp specular highlights (no stark bullseye target)
        const ox = Math.max(-0.005, Math.min(0.005, px * 0.6));
        ell(g, x + ox, 0.002, 0.025, 0.031);
        g.fillStyle = INK;
        g.fill();
        g.beginPath();
        g.arc(x + ox - 0.007, -0.01, 0.0085, 0, 7);
        g.fillStyle = '#fffcf5';
        g.fill();
        g.beginPath();
        g.arc(x + ox + 0.007, 0.011, 0.0038, 0, 7);
        g.fillStyle = '#fffcf5';
        g.fill();
      } else if (kk === 'spiral') {
        // Manic red-ring spiral eyes (shock / villain outburst)
        ell(g, x, 0.002, 0.028, 0.03);
        g.fillStyle = '#faf4ed';
        g.fill();
        g.lineWidth = 0.005;
        g.strokeStyle = '#c42622';
        g.stroke();
        g.beginPath();
        for (let a = 0; a <= Math.PI * 4.5; a += 0.35) {
          const rr = (a / (Math.PI * 4.5)) * 0.023;
          const sx = x + Math.cos(a) * rr, sy = 0.002 + Math.sin(a) * rr;
          if (a === 0) g.moveTo(sx, sy);
          else g.lineTo(sx, sy);
        }
        g.lineWidth = 0.0042;
        g.strokeStyle = '#c42622';
        g.stroke();
      } else if (kk === 'lid') {
        g.save();
        g.beginPath();
        g.moveTo(x - 0.05, -0.006 + s * 0.002);
        g.lineTo(x + 0.05, -0.006 - s * 0.002);
        g.lineTo(x + 0.05, 0.06);
        g.lineTo(x - 0.05, 0.06);
        g.closePath();
        g.clip();
        g.beginPath();
        ell(g, x, 0.004, 0.02, 0.028);
        g.fillStyle = INK;
        g.fill();
        g.restore();
        brush(g, [x - s * 0.03, -0.0075], [x, -0.0075], [x + s * 0.03, -0.0055], 0.0085, 0.009, 0.004);
      } else if (kk === 'happy') {
        brush(g, [x - 0.026, 0.0075], [x, -0.03], [x + 0.026, 0.0075], 0.004, 0.012, 0.004);
      } else if (kk === 'closed') {
        brush(g, [x - 0.022, -0.003], [x, 0.025], [x + 0.022, -0.003], 0.004, 0.011, 0.004);
      } else if (kk === 'blink') {
        g.moveTo(x - 0.022, 0.004);
        g.quadraticCurveTo(x, 0.01, x + 0.022, 0.004);
        g.lineWidth = 0.009;
        g.strokeStyle = INK;
        g.stroke();
      } else if (kk === 'half' || kk === 'tired') {
        g.ellipse(x, 0, 0.02, 0.025, 0, 0, Math.PI);
        g.closePath();
        g.fillStyle = INK;
        g.fill();
        g.beginPath();
        g.moveTo(x - 0.028, -0.001);
        g.lineTo(x + 0.028, -0.001);
        g.lineWidth = 0.008;
        g.strokeStyle = INK;
        g.stroke();
        if (kk === 'tired') {
          g.beginPath();
          g.arc(x, 0.012, 0.025, Math.PI * 0.2, Math.PI * 0.8);
          g.lineWidth = 0.0035;
          g.strokeStyle = 'rgba(30,22,26,.5)';
          g.stroke();
        }
      }
    }
  });
}

export function browsTex(k: BrowK, col = INK): PartTex {
  return mk(`brows3d:${k}:${col}`, 0.36, 0.15, 0.18, 0.075, 1200, (g) => {
    for (const s of [-1, 1]) {
      const i = s * 0.022, o = s * 0.132, W0 = 0.026, WM = 0.024, W1 = 0.01;
      const b = (y0: number, cy: number, y1: number, w0 = W0) => brush(g, [i, y0], [(i + o) / 2, cy], [o, y1], w0, WM, W1, col);
      if (k === 'flat') b(0.01, -0.004, -0.004);
      else if (k === 'up') b(0.002, -0.024, -0.002);
      else if (k === 'high') b(-0.014, -0.04, -0.016);
      else if (k === 'worried') b(-0.022, -0.008, 0.012);
      else if (k === 'angry') b(0.022, 0.002, -0.014, 0.026);
      else if (k === 'smirk') { if (s > 0) b(-0.01, -0.038, -0.012); else b(0.012, 0.008, 0.004); }
    }
  });
}

export function mouthTex(m: MouthK, v: Vis): PartTex {
  return mk(`mouth3d:${m}:${v}`, 0.28, 0.2, 0.14, 0.08, 1200, (g) => {
    const L = 0.007;
    g.strokeStyle = INK;
    g.lineWidth = L;
    const openD = (w: number, h: number, teeth = true) => {
      const P = () => {
        g.moveTo(-w, -0.012);
        g.quadraticCurveTo(0, -0.02, w, -0.012);
        g.quadraticCurveTo(w * 0.92, h, 0, h);
        g.quadraticCurveTo(-w * 0.92, h, -w, -0.012);
        g.closePath();
      };
      g.beginPath(); P(); g.fillStyle = '#5e1a26'; g.fill();
      g.save(); g.beginPath(); P(); g.clip();
      g.beginPath(); ell(g, 0, h, w * 0.62, h * 0.48); g.fillStyle = '#d9666e'; g.fill();
      if (teeth) { g.fillStyle = '#fbf7f0'; g.fillRect(-w, -0.028, w * 2, 0.023); }
      g.restore();
      g.beginPath(); P(); g.stroke();
    };
    const teethBox = (w: number, h: number, gap: number) => {
      const P = () => {
        const r = Math.min(h / 2, 0.018);
        g.moveTo(-w + r, -h / 2); g.lineTo(w - r, -h / 2); g.quadraticCurveTo(w, -h / 2, w, -h / 2 + r);
        g.lineTo(w, h / 2 - r); g.quadraticCurveTo(w, h / 2, w - r, h / 2); g.lineTo(-w + r, h / 2);
        g.quadraticCurveTo(-w, h / 2, -w, h / 2 - r); g.lineTo(-w, -h / 2 + r); g.quadraticCurveTo(-w, -h / 2, -w + r, -h / 2);
        g.closePath();
      };
      g.beginPath(); P(); g.fillStyle = gap > 0 ? '#5e1a26' : '#fbf7f0'; g.fill();
      g.save(); g.beginPath(); P(); g.clip();
      g.fillStyle = '#fbf7f0';
      if (gap > 0) { g.fillRect(-w, -h / 2, w * 2, (h - gap) / 2); g.fillRect(-w, gap / 2, w * 2, (h - gap) / 2); }
      g.lineWidth = 0.004; g.strokeStyle = INK;
      const n = Math.round(w / 0.019);
      for (let i = -n + 1; i < n; i++) { g.beginPath(); g.moveTo(i * (w / n), -h / 2); g.lineTo(i * (w / n), h / 2); g.stroke(); }
      g.restore(); g.beginPath(); P(); g.stroke();
    };
    const talkOpen = v !== 'M';
    if (m === 'teeth' || m === 'grit') {
      const w = m === 'teeth' ? 0.056 : 0.046;
      teethBox(w, v === 'A' ? 0.055 : v === 'O' ? 0.05 : 0.038, v === 'A' ? 0.02 : v === 'O' ? 0.014 : v === 'E' ? 0.008 : 0);
      return;
    }
    if (talkOpen) {
      if (v === 'A') openD(m === 'grin' ? 0.054 : 0.034, m === 'grin' ? 0.06 : 0.042, m === 'grin');
      else if (v === 'E') openD(m === 'grin' ? 0.056 : 0.036, 0.025, m === 'grin');
      else { g.beginPath(); ell(g, 0.003, 0.01, 0.018, 0.023); g.fillStyle = '#5e1a26'; g.fill(); g.stroke(); }
      return;
    }
    g.beginPath();
    if (m === 'line') brush(g, [-0.024, 0.005], [0.004, 0.008], [0.028, -0.004], 0.004, 0.0095, 0.004);
    else if (m === 'smile') brush(g, [-0.028, -0.002], [0.0, 0.022], [0.034, -0.014], 0.004, 0.01, 0.004);
    else if (m === 'grin') openD(0.054, 0.06);
    else if (m === 'frown') brush(g, [-0.028, 0.01], [-0.004, -0.01], [0.026, 0.016], 0.004, 0.01, 0.004);
    else if (m === 'smirk') brush(g, [-0.024, 0.008], [0.008, 0.012], [0.034, -0.01], 0.004, 0.0095, 0.005);
    else if (m === 'o') { ell(g, 0.004, 0.008, 0.015, 0.02); g.fillStyle = '#5e1a26'; g.fill(); g.stroke(); }
    else if (m === 'wavy') { g.moveTo(-0.028, 0.006); for (let i = 1; i <= 5; i++) g.lineTo(-0.028 + i * 0.012, (i % 2 ? -0.004 : 0.004) - i * 0.0012); g.lineWidth = 0.0065; g.stroke(); }
    else if (m === 'pant') { ell(g, 0, 0.012, 0.028, 0.024); g.fillStyle = '#5e1a26'; g.fill(); g.save(); g.clip(); g.beginPath(); ell(g, 0, 0.032, 0.018, 0.012); g.fillStyle = '#d9666e'; g.fill(); g.restore(); g.beginPath(); ell(g, 0, 0.012, 0.028, 0.024); g.stroke(); }
  });
}

export function basketTex(): PartTex {
  return mk('basket3d_legacy', 0.2, 0.2, 0.1, 0.02, 200, (g) => {
    g.fillStyle = '#c8914a';
    g.fillRect(-0.08, 0.02, 0.16, 0.14);
  });
}

export function setInkFlip(_d: number) {}
