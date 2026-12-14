// Dastavez-Noir 3D Matte-Vinyl / Clay-Terracotta Character RIG + frame-driven animation library.
// Preserves PersonP, ActName (21 poses), seq(), hipY grounding solver, wrist basket socket, hold IK, and computePose() 100%.
// Zero flat #fdf9f6 white balls, zero stick limbs, zero #241726 ink outlines; real PBR MeshStandardMaterial for AGX + PCFShadowMap.
import React from 'react';
import * as THREE from 'three';
import {
  CART_K, SK, LOOKS, getLook, getShape, Who, View, Expr, Vis, HandK, EXPR, PartTex,
  eyesTex, browsTex, mouthTex,
} from './charparts';

type V3 = [number, number, number];
export type ActName = 'idle' | 'walk' | 'talk' | 'push' | 'point' | 'cross' | 'flex' | 'shrug' | 'slump' | 'bounce' | 'cheer' | 'tired' | 'tiredWalk'
  | 'wink' | 'lookSide' | 'think' | 'present' | 'proud' | 'eureka' | 'pull' | 'wave';

export type PersonP = {
  who: Who; p: V3; act?: ActName; expr?: Expr;
  from?: {act: ActName; expr?: Expr}; k?: number;
  lf?: number;
  talk?: boolean; view?: View | 'auto'; dir?: 1 | -1; look?: number; turn?: number; pace?: number; seed?: number;
  basket?: boolean; sweat?: boolean; pointUp?: boolean;
  sit?: boolean;
  bg?: boolean; inCar?: boolean;
  hold?: {p: V3; ry: number; sc?: number; id?: number; k?: number};
  gaze?: V3 | 'cam';
};

export function seq(lf: number, list: [number, ActName, Expr?][], fade = 6): Pick<PersonP, 'act' | 'expr' | 'from' | 'k' | 'lf'> {
  let i = 0; while (i + 1 < list.length && list[i + 1][0] <= lf) i++;
  const [a, act, expr] = list[i], prev = i > 0 ? list[i - 1] : null;
  return {act, expr, lf: lf - a, from: prev ? {act: prev[1], expr: prev[2]} : undefined, k: prev ? cl((lf - a) / fade) : 1};
}

// ---------- math ----------
const TAU = Math.PI * 2;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const backOut = (t: number) => { t = cl(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const pos = (x: number) => Math.max(0, x);

function ik(tx: number, ty: number, sx: number, sy: number, L1: number, L2: number, bend: 1 | -1): [number, number] {
  const dx = tx - sx, dy = ty - sy, d = cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-3);
  const base = Math.atan2(dx, -dy);
  const A = Math.acos(cl((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const B = Math.acos(cl((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  return [base + bend * A, -bend * (Math.PI - B)];
}

// ---------- pose solver (unchanged kinematics for framing/gates parity) ----------
type Arm = [number, number, number];
type Leg = [number, number, number, number];
export type Pose = {
  x: number; y: number; sq: number; lean: number; tilt: number; tsy: number; sh: number;
  hd: number; hy: number; turn: number; look: number; lookY: number; brow: number; hat: number;
  aL: Arm; aR: Arm; lL: Leg; lR: Leg; stL: number; stR: number; hL: HandK; hR: HandK;
  expr: Expr; vis: Vis; blink: boolean; sweat: number; swing: number;
};
const NUM: (keyof Pose)[] = ['x', 'y', 'sq', 'lean', 'tilt', 'tsy', 'sh', 'hd', 'hy', 'turn', 'look', 'lookY', 'brow', 'hat', 'stL', 'stR', 'sweat', 'swing'];
const base = (): Pose => ({x: 0, y: 0, sq: 1, lean: 0, tilt: 0, tsy: 1, sh: 0, hd: 0, hy: 0, turn: 0, look: 0, lookY: 0, brow: 0, hat: 0,
  aL: [0.08, 0.06, 0], aR: [0.08, 0.06, 0], lL: [0.03, 0, 0, 0], lR: [0.03, 0, 0, 0], stL: 1, stR: 1, hL: 'fist', hR: 'fist', expr: 'neutral', vis: 'M', blink: false, sweat: 0, swing: 0});
function blend(a: Pose, b: Pose, k: number): Pose {
  const o = {...(k < 0.5 ? a : b)} as Pose;
  for (const n of NUM) (o as any)[n] = lerp(a[n] as number, b[n] as number, k);
  const la = <T extends number[]>(x: T, y: T) => x.map((v, i) => lerp(v, y[i], k)) as T;
  o.aL = la(a.aL, b.aL); o.aR = la(a.aR, b.aR); o.lL = la(a.lL, b.lL); o.lR = la(a.lR, b.lR);
  return o;
}

type Ctx = {f: number; t: number; lf: number; s: number; view: View; pace: number; dir: number; pointUp: boolean; scale: number};
const blinkAt = (f: number, s: number) => {
  const per = 78 + Math.floor(hash(s * 3.1) * 64), ph = (f + Math.floor(hash(s + 9) * per)) % per, cyc = Math.floor((f + Math.floor(hash(s + 9) * per)) / per);
  return ph < 3 || (hash(cyc * 1.7 + s) > 0.65 && ph >= 6 && ph < 8);
};
const armIK = (tx: number, ty: number, bend: 1 | -1, side: View = 'front'): Arm => {
  const sx = side === 'side' ? 0.02 : SK.SX; const [a, b] = ik(tx, ty, sx, SK.SY, SK.UA, SK.FA, bend); return [a, b, 0];
};
const HIP_HAND: Arm = armIK(0.2, 0.03, 1);

function legSide(ph: number, amp: number, knee = 0.9): Leg {
  const th = amp * Math.sin(ph), sw = pos(Math.cos(ph));
  return [th, -(0.05 + knee * sw * sw), -0.45 * pos(-Math.sin(ph)) * pos(Math.cos(ph) + 0.2), 0];
}
const legFront = (ph: number, lift = 0.3): Leg => [0.035, 0, 0, lift * Math.pow(pos(Math.cos(ph)), 2)];

function idle(c: Ctx): Pose {
  const p = base(), t = c.t, s = c.s;
  const br = Math.sin((TAU * t) / 3.3 + s), ws = Math.sin((TAU * t) / 6.4 + s * 2.3);
  p.tsy = 1 + 0.014 * br; p.sh = 0.005 * br; p.hy = 0.004 * br;
  p.x = 0.01 * ws; p.tilt = -0.02 * ws; p.hd = 0.03 * Math.sin((TAU * t) / 4.7 + s * 1.7) + 0.02 * ws;
  const la = Math.sin((TAU * t) / 3.3 + s - 0.7);
  p.aL = [0.09 + 0.02 * la, 0.08 + 0.02 * la, 0]; p.aR = [0.09 + 0.02 * la, 0.08 + 0.02 * la, 0];
  p.lL = [0.035, 0, 0, 0.035 * pos(ws)]; p.lR = [0.035, 0, 0, 0.035 * pos(-ws)];
  if (c.view === 'side') { p.lL = [0.06, -0.06, 0, 0]; p.lR = [-0.05 + 0.02 * ws, -0.04, 0, 0]; p.aL = [-0.08, 0.15, 0]; p.aR = [0.06 + 0.02 * la, 0.18, 0]; }
  const g = Math.floor((c.f + s * 40) / 70); p.look = (hash(g + s) - 0.5) * 0.8 * (hash(g * 3 + s) > 0.5 ? 1 : 0);
  p.blink = blinkAt(c.f, s);
  return p;
}
function walk(c: Ctx, amp = 1, pace = c.pace): Pose {
  const p = idle(c), ph = TAU * pace * c.t + c.s * 2;
  p.look = 0;
  if (c.view === 'side') {
    p.lR = legSide(ph, 0.44 * amp); p.lL = legSide(ph + Math.PI, 0.44 * amp);
    p.aR = [-0.55 * amp * Math.sin(ph - 0.3), 0.18 + 0.45 * pos(-Math.sin(ph - 0.7)), 0];
    p.aL = [0.55 * amp * Math.sin(ph - 0.3), 0.18 + 0.45 * pos(Math.sin(ph - 0.7)), 0];
    p.lean = 0.06 * amp; p.hd = -0.035 * Math.sin(2 * ph - 0.9);
  } else {
    p.lR = legFront(ph, 0.3 * amp); p.lL = legFront(ph + Math.PI, 0.3 * amp);
    p.x = 0.018 * Math.sin(ph); p.tilt = -0.035 * Math.sin(ph);
    p.aR = [0.12 + 0.07 * Math.sin(ph - 0.3), 0.22 + 0.18 * Math.sin(ph + 0.2), 0]; p.aL = [0.12 - 0.07 * Math.sin(ph - 0.3), 0.22 - 0.18 * Math.sin(ph + 0.2), 0];
    p.hd = 0.045 * Math.sin(ph - 0.6);
  }
  p.y = 0.014 * amp * pos(Math.cos(2 * ph));
  p.hat = 0.012 * Math.sin(2 * ph - 1.5);
  p.hy = -0.006 * Math.cos(2 * ph - 0.8);
  p.tsy = 1 + 0.018 * Math.cos(2 * ph + 0.4);
  return p;
}
function blendArm(a: Arm, b: Arm, k: number): Arm { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }

const ACTS: Record<ActName, (c: Ctx) => Pose> = {
  idle,
  walk: (c) => walk(c),
  pull: (c) => { const p = walk(c); if (c.view !== 'side') { p.aR = [0.42, -0.08, 0]; p.hR = 'fist'; } else p.aL = [-0.7, 0.1, 0]; return p; },
  talk: (c) => {
    const p = idle(c), B = 16, q = c.f + c.s * 7, bi = Math.floor(q / B), bt = (q % B) / B;
    const G: [number, number][] = [[0.35, 1.3], [0.65, 1.75], [0.25, 0.8], [0.5, 1.05], [0.8, 2.0], [0.4, 1.55]];
    const g0 = G[Math.floor(hash(bi - 1 + c.s) * G.length)], g1 = G[Math.floor(hash(bi + c.s) * G.length)], e = backOut(bt * 2.4);
    p.aR = [lerp(g0[0], g1[0], e), lerp(g0[1], g1[1], e), 0.25]; p.hR = 'open';
    const h2 = Math.sin(q * 0.11); p.aL = h2 > 0.3 ? HIP_HAND : [0.2 + 0.15 * pos(Math.sin(q * 0.17)), 0.6 + 0.6 * pos(Math.sin(q * 0.17)), 0]; p.hL = h2 > 0.3 ? 'fist' : 'open';
    p.lean = 0; p.tilt += 0.02 * Math.sin(q * 0.09);
    return p;
  },
  push: (c) => {
    const p = walk(c, 0.9), hy = (1.05 / c.scale) - (SK.T + SK.S + SK.FH);
    if (c.view === 'side') { p.aR = armIK(0.36, hy, -1, 'side'); p.aL = armIK(0.34, hy + 0.01, -1, 'side'); p.lean = 0.13; }
    else if (c.view === 'front') { p.aR = armIK(0.13, 0.27, 1); p.aL = armIK(0.13, 0.27, 1); p.tilt *= 0.5; }
    else { p.aR = armIK(0.16, 0.3, 1); p.aL = armIK(0.16, 0.3, 1); }
    p.hd *= 0.6; p.hR = p.hL = 'fist'; return p;
  },
  point: (c) => {
    const p = idle(c), e = backOut(c.lf / 9), jab = 0.07 * Math.pow(pos(Math.sin(c.f * 0.26 + c.s)), 6);
    p.aR = c.pointUp ? [2.75 * e + jab, 0.05, 0] : [1.52 * e + jab, 0.04 + 0.1 * (1 - e), 0]; p.hR = 'point';
    p.aL = HIP_HAND; p.turn = 0.25 * e; p.look = 0.8 * e; p.tilt -= 0.03 * e; p.brow = 0.008;
    return p;
  },
  cross: (c) => {
    const p = idle(c), e = sm(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(-0.11, 0.24, 1), e); p.aL = blendArm(p.aL, armIK(-0.08, 0.21, 1), e);
    p.hd = 0.07 + 0.02 * Math.sin(c.t * 2); p.tilt = 0.025;
    p.lR = [0.06, 0, 0, 0.07 * Math.pow(pos(Math.sin(c.f * 0.55)), 2)];
    return p;
  },
  flex: (c) => {
    const p = idle(c), e = backOut(c.lf / 8), pumpL = Math.pow(pos(Math.sin(c.f * 0.2)), 2), pumpR = Math.pow(pos(Math.sin(c.f * 0.2 + Math.PI)), 2);
    p.aL = blendArm(p.aL, [1.4 + 0.08 * pumpL, 1.9 - 0.25 * pumpL, 0], e); p.aR = blendArm(p.aR, [1.4 + 0.08 * pumpR, 1.9 - 0.25 * pumpR, 0], e);
    p.tilt = 0.04 * (pumpL - pumpR); p.tsy = 1.03 + 0.015 * (pumpL + pumpR); p.hd = -0.05 * (pumpL - pumpR);
    p.lL = [0.12, 0, 0, 0]; p.lR = [0.12, 0, 0, 0]; p.y = 0.008 * (pumpL + pumpR);
    return p;
  },
  shrug: (c) => {
    const p = idle(c), u = (c.lf % 40) / 40, k = sm(u / 0.2) * (1 - sm((u - 0.7) / 0.25));
    p.sh = 0.045 * k; p.hy = -0.03 * k; p.hd = 0.13 * k; p.brow = 0.02 * k;
    p.aL = [0.35 + 0.3 * k, 0.4 + 1.0 * k, 0.3]; p.aR = [0.35 + 0.3 * k, 0.4 + 1.0 * k, 0.3]; p.hL = p.hR = 'open';
    return p;
  },
  slump: (c) => {
    const p = idle(c), sigh = Math.pow(pos(Math.sin((TAU * c.t) / 2.8 + c.s)), 4);
    p.tsy = 0.96 + 0.025 * sigh; p.sh = -0.025 + 0.02 * sigh; p.hy = -0.03; p.lookY = -0.025; p.hd = 0.05;
    p.aL = [0.02, 0.03, 0]; p.aR = [0.02, 0.03, 0]; p.stL = p.stR = 1.05;
    p.lL = [0.04, 0, 0, 0.05]; p.lR = [0.04, 0, 0, 0.05]; p.tilt = 0.02 * Math.sin(c.t);
    return p;
  },
  bounce: (c) => {
    const p = idle(c), P = 17, u = ((c.f + c.s * 5) % P) / P, air = u < 0.72 ? Math.sin((Math.PI * u) / 0.72) : 0, land = u >= 0.72 ? Math.sin((Math.PI * (u - 0.72)) / 0.28) : 0;
    p.y = 0.13 * air; p.sq = 1 + 0.07 * air - 0.12 * land;
    const arm = 2.35 + 0.25 * Math.sin(TAU * u - 0.8);
    p.aL = [arm, 0.25 + 0.2 * land, 0]; p.aR = [arm, 0.25 + 0.2 * land, 0]; p.hL = p.hR = 'open';
    p.lL = [0.06, 0, 0, 0.18 * air]; p.lR = [0.06, 0, 0, 0.18 * air]; p.hat = 0.025 * land; p.brow = 0.012;
    return p;
  },
  cheer: (c) => {
    const p = idle(c), w = Math.sin(c.f * 0.4 + c.s), e = backOut(c.lf / 8);
    p.aL = blendArm(p.aL, [2.5 + 0.12 * w, 0.3, 0], e); p.aR = blendArm(p.aR, [2.5 - 0.12 * w, 0.3, 0], e); p.hL = p.hR = 'open';
    p.y = 0.02 * pos(Math.sin(c.f * 0.4)); p.hd = 0.05 * w; return p;
  },
  tired: (c) => {
    const p = idle(c), pant = Math.sin((TAU * c.t) / 1.05 + c.s);
    p.tsy = 0.98 + 0.026 * pant; p.sh = 0.012 * pant - 0.02; p.hy = -0.02 + 0.008 * pant;
    p.aR = [0.0, 0.0, 0]; p.stR = 1.16; p.aL = [0.05, 0.04, 0]; p.stL = 1.04;
    p.tilt = -0.1 + 0.01 * Math.sin(c.t * 1.7); p.hd = 0.13; p.lookY = -0.012; p.x = -0.02 + 0.008 * Math.sin((TAU * c.t) / 1.6);
    p.lL = [0.06, 0, 0, 0.06]; p.lR = [0.02, 0, 0, 0.02]; p.sweat = 1; p.swing = 0.04 * Math.sin((TAU * c.t) / 1.6 + 1);
    if (c.view === 'side') { p.lean = 0.12; p.tilt = 0; p.hd = -0.1; p.aR = [-0.04, 0, 0]; p.lL = [0.05, -0.12, 0, 0]; p.lR = [-0.05, -0.12, 0, 0]; }
    return p;
  },
  tiredWalk: (c) => {
    const pace = c.pace * 0.62, p = walk(c, 0.72, pace), ph = TAU * pace * c.t + c.s * 2;
    p.tsy = 0.98 + 0.02 * Math.cos(2 * ph); p.sweat = 1; p.stR = 1.16; p.lookY = -0.015;
    if (c.view === 'side') { p.lean = 0.17; p.hd = -0.12 - 0.03 * Math.sin(2 * ph); p.aR = [-0.12 + 0.05 * Math.sin(ph), 0.02, 0]; p.aL = [0.3 * Math.sin(ph - 0.3), 0.15, 0]; }
    else { p.tilt = -0.09 + 0.03 * Math.sin(ph); p.hd = 0.12; p.aR = [0.0, 0.0, 0]; }
    p.swing = 0.12 * Math.sin(ph - 0.8);
    p.y *= 0.4; return p;
  },
  wink: (c) => {
    const p = idle(c), e = backOut(c.lf / 7);
    p.aR = blendArm(p.aR, [0.8, 1.55, 0], e); p.hR = e > 0.4 ? 'thumb' : 'fist'; p.aL = HIP_HAND;
    p.hd = 0.11 * sm(c.lf / 6) + 0.02 * Math.sin(c.t * 2); p.turn = 0.12; p.look = 0.25; p.tilt = 0.03;
    p.y = 0.03 * Math.sin(Math.PI * cl(c.lf / 7)) * (c.lf < 7 ? 1 : 0);
    return p;
  },
  lookSide: (c) => { const p = idle(c), d = c.dir; p.turn = 0.4 * d; p.look = 0.9 * d; p.hd = -0.05 * d + 0.02 * Math.sin(c.t * 1.3); return p; },
  think: (c) => {
    const p = idle(c), e = sm(c.lf / 8);
    p.aR = blendArm(p.aR, armIK(0.04, SK.NECK + SK.HC - SK.RY * 0.92, 1), e); p.aL = blendArm(p.aL, armIK(-0.13, 0.17, 1), e);
    p.hd = 0.09 + 0.025 * Math.sin(c.f * 0.15); p.look = 0.7; p.lookY = 0.012; p.turn = 0.12;
    return p;
  },
  present: (c) => {
    const p = idle(c), e = backOut(c.lf / 9), w = Math.sin(c.f * 0.18 + c.s);
    p.aL = blendArm(p.aL, [1.05 + 0.08 * w, 0.5, 0.2], e); p.aR = blendArm(p.aR, [1.05 - 0.08 * w, 0.5, 0.2], e); p.hL = p.hR = 'open';
    p.tsy = 1.02; p.hd = 0.06 * w; p.y = 0.04 * Math.sin(Math.PI * cl(c.lf / 9)) * (c.lf < 9 ? 1 : 0);
    return p;
  },
  proud: (c) => {
    const p = idle(c), b = pos(Math.sin((TAU * c.t) / 1.3 + c.s));
    p.aL = HIP_HAND; p.aR = HIP_HAND; p.tsy = 1.03 + 0.01 * b; p.y = 0.012 * b; p.hd = 0.06; p.lL = [0.09, 0, 0, 0]; p.lR = [0.09, 0, 0, 0];
    return p;
  },
  eureka: (c) => {
    const p = idle(c), e = backOut(c.lf / 7);
    p.aR = blendArm(p.aR, [2.95, 0.05, 0], e); p.hR = 'point'; p.aL = HIP_HAND;
    p.y = 0.09 * Math.sin(Math.PI * cl(c.lf / 9)) * (c.lf < 9 ? 1 : 0); p.sq = 1 + 0.06 * Math.sin(Math.PI * cl(c.lf / 9));
    p.lookY = 0.015; p.look = 0.4; p.brow = 0.015; p.hat = 0.03 * Math.sin(Math.PI * cl((c.lf - 4) / 8));
    return p;
  },
  wave: (c) => { const p = idle(c), e = backOut(c.lf / 8); p.aR = blendArm(p.aR, [2.3, 0.35 + 0.4 * Math.sin(c.f * 0.55), 0], e); p.hR = 'open'; p.hd = 0.05; return p; },
};

function applyGrip(p: Pose, c: PersonP, view: View, dir: number, cam: THREE.Vector3, S: number) {
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), h = c.hold!, sc = (h.sc ?? 1) * CART_K, k = h.k ?? 1; if (k <= 0) return;
  const side = view === 'side', sq = Math.sqrt(p.sq), sx = dir * S / sq, sy = S * p.sq;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y, tr = -p.lean + p.tilt;
  const right = [Math.cos(yaw), -Math.sin(yaw)], r = h.ry;
  const hx = h.p[0] - 0.3 * sc * Math.cos(r), hz = h.p[2] + 0.3 * sc * Math.sin(r), bz = [Math.sin(r), Math.cos(r)];
  const local = (t: number): [number, number] => {
    let wx = hx + bz[0] * t * sc, wz = hz + bz[1] * t * sc, wy = 1.0 * sc;
    const nx = Math.sin(yaw), nz = Math.cos(yaw), den = (wx - cam.x) * nx + (wz - cam.z) * nz;
    if (Math.abs(den) > 1e-4) { const k2 = Math.min(3, Math.max(0.3, ((c.p[0] - cam.x) * nx + (c.p[2] - cam.z) * nz) / den)); wx = cam.x + (wx - cam.x) * k2; wz = cam.z + (wz - cam.z) * k2; wy = cam.y + (wy - cam.y) * k2; }
    wx -= c.p[0]; wz -= c.p[2];
    const x = (wx * right[0] + wz * right[1]) / sx - p.x, y = (wy + 0.03) / sy - hipY;
    return [x * Math.cos(-tr) - y * Math.sin(-tr), x * Math.sin(-tr) + y * Math.cos(-tr)];
  };
  let a = local(-0.12), b = local(0.12);
  if (a[0] > b[0]) [a, b] = [b, a];
  if (side) { a = b = local(0); }
  const solve = (t: [number, number], s: number, shx: number, st: number): Arm => {
    const [u, e] = ik(s * t[0], t[1], s * shx, SK.SY * p.tsy + p.sh, SK.UA * st, SK.FA * st, side ? -1 : 1); return [u, e, 0];
  };
  const hL = solve(a, side ? 1 : -1, side ? -0.025 : -SK.SX, p.stL), hR = solve(b, 1, side ? 0.02 : SK.SX, p.stR);
  p.aL = blendArm(p.aL, hL, k); p.aR = blendArm(p.aR, hR, k); p.hL = p.hR = 'fist';
}

function applyCarry(p: Pose, c: PersonP, view: View, S: number) {
  const side = view === 'side', sy = S * p.sq, tr = -p.lean + p.tilt;
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;
  const rot = (x: number, y: number, a: number): [number, number] => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  const shx = side ? 0.02 : SK.SX, shY = SK.SY * p.tsy + p.sh, a = p.aR, st = p.stR;
  const sh = rot(shx, shY, tr); let ang = tr + a[0];
  const el = rot(0, -SK.UA * st, ang); ang += a[1];
  const wr = rot(0, -SK.FA * st, ang); ang += a[2];
  const hd = rot(0, -0.035, ang);
  const hx = sh[0] + el[0] + wr[0] + hd[0], hy = hipY + sh[1] + el[1] + wr[1] + hd[1];
  const need = 0.34 + (0.02 - c.p[1]) / sy;
  if (hy >= need) return;
  const ty = need + 0.035 - hipY, t = rot(hx, ty, -tr);
  const [u, e] = ik(t[0], t[1], shx, shY, SK.UA * st, SK.FA * st, side ? -1 : 1);
  p.aR = [u, e, 0];
}

function viseme(f: number, s: number): Vis {
  const k = Math.floor((f + s * 5) / 3), h = hash(k * 7.13 + s);
  if (Math.floor((f + s * 11) / 3) % 6 === 5) return 'M';
  return h < 0.12 ? 'M' : h < 0.55 ? 'A' : h < 0.8 ? 'E' : 'O';
}

export function computePose(c: PersonP, f: number, view: View, dir: number, cam?: THREE.Vector3): Pose {
  const L = getLook(c.who), s = c.seed ?? (c.who.length * 1.37 + c.p[0] * 3.1 + c.p[2] * 1.7);
  const ctx: Ctx = {f, t: f / 30, lf: c.lf ?? f, s, view, pace: c.pace ?? 1.45, dir, pointUp: !!c.pointUp, scale: L.scale ?? 1};
  let p = ACTS[c.act ?? 'idle'](ctx); p.expr = c.expr ?? 'neutral';
  if (c.from && (c.k ?? 1) < 1) {
    const q = ACTS[c.from.act]({...ctx, lf: 999}); q.expr = c.from.expr ?? p.expr;
    p = blend(q, p, sm(c.k ?? 1));
  }
  if (c.talk) {
    p.vis = viseme(f, s);
    // Subtle bounded vocal emphasis nod & jaw energy (safe for CAMFACE / POP / SNAP gates)
    p.hd += 0.032 * Math.sin(f * 0.42 + s);
    p.hy += 0.006 * Math.abs(Math.sin(f * 0.56 + s));
    p.lookY += 0.006 * Math.sin(f * 0.48 + s);
    p.brow += 0.014 * Math.pow(pos(Math.sin(f * 0.24 + s)), 3);
  }
  if (c.hold && cam) applyGrip(p, c, view, dir, cam, L.scale ?? 1);
  if (c.basket && !c.hold) applyCarry(p, c, view, L.scale ?? 1);
  if (c.sit) {
    if (view === 'side') { p.lL = [-1.45, 1.4, 0, 0]; p.lR = [-1.4, 1.35, 0, 0]; }
    else { p.lL = [0.16, 0, 0, 0.82]; p.lR = [0.16, 0, 0, 0.82]; }
    const dr = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
    p.y += SEAT_HIP - Math.max(dr(p.lL), dr(p.lR));
  }
  if (view !== 'side') {
    let g: number | null = null;
    if (c.gaze === 'cam') g = 0;
    else if (c.gaze && cam) {
      const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]), dx = (c.gaze[0] - c.p[0]) * Math.cos(yaw) - (c.gaze[2] - c.p[2]) * Math.sin(yaw);
      g = cl(dx / 0.9, -1, 1) * dir * (view === 'back' ? -1 : 1);
    }
    const a = c.from && (c.k ?? 1) < 1 ? sm(c.k ?? 1) : 1;
    if (g !== null) { p.look = lerp(p.look, g, a); p.turn = lerp(p.turn, 0.55 * g, a); p.hd += -0.13 * g + (c.gaze === 'cam' ? 0.05 * (hash(s) - 0.5) : 0); }
    else { const d0 = hash(s * 1.9) > 0.5 ? 1 : -1; p.turn += 0.22 * d0; p.look += 0.35 * d0; p.hd += -0.05 * d0; }
  }
  if (c.look !== undefined) p.look = c.look;
  if (c.turn !== undefined) p.turn = c.turn;
  if (c.sweat) p.sweat = 1;
  return p;
}

const SEAT_HIP = 0.5;

// ---------- 3D Matte-Vinyl / Clay-Terracotta rendering ----------
const NOINK = 3; // Layer 3: bypasses InkPass outline extraction completely
const blobGeo = new THREE.CircleGeometry(1, 28);
const blobMat = new THREE.MeshBasicMaterial({color: '#0a0812', transparent: true, opacity: 0.32, depthWrite: false});

const TINT = new THREE.Color('#ffffff');
const WHITE = new THREE.Color('#ffffff');
const STD_MATS = new Map<string, THREE.MeshStandardMaterial>();
const FACE_MATS = new Map<string, THREE.MeshStandardMaterial>();

function updateTint(m: THREE.MeshStandardMaterial, baseHex: string, tintWeight = 0.28) {
  m.color.set(baseHex).multiply(WHITE.clone().lerp(TINT, tintWeight));
}

export function setCharTint(c: THREE.Color) {
  TINT.copy(c);
  STD_MATS.forEach((m, key) => {
    const hex = key.split('|')[0];
    updateTint(m, hex, 0.28);
  });
  FACE_MATS.forEach((m) => {
    m.color.copy(WHITE).lerp(TINT, 0.22);
  });
}

function matStd(color: string, roughness = 0.78, metalness = 0.06): THREE.MeshStandardMaterial {
  const key = `${color}|${roughness.toFixed(2)}|${metalness.toFixed(2)}`;
  let m = STD_MATS.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({color, roughness, metalness});
    updateTint(m, color, 0.28);
    STD_MATS.set(key, m);
  }
  return m;
}

function faceDecalMat(p: PartTex): THREE.MeshStandardMaterial {
  let m = FACE_MATS.get(p.key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      map: p.tex,
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.68,
      metalness: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    });
    m.color.copy(WHITE).lerp(TINT, 0.22);
    FACE_MATS.set(p.key, m);
  }
  return m;
}

// ---------- Cached sculpted 3D geometries ----------
const GEOS = (() => {
  const capsuleLimb = (rTop: number, rBot: number, len: number) => {
    const pts: THREE.Vector2[] = [];
    const capSeg = 6;
    for (let i = 0; i <= capSeg; i++) {
      const a = (i / capSeg) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.sin(a) * rBot, -len - Math.cos(a) * rBot * 0.72));
    }
    pts.push(new THREE.Vector2(rBot, -len * 0.85));
    pts.push(new THREE.Vector2((rTop + rBot) * 0.52, -len * 0.45));
    pts.push(new THREE.Vector2(rTop, -len * 0.08));
    for (let i = 0; i <= capSeg; i++) {
      const a = (i / capSeg) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.cos(a) * rTop, Math.sin(a) * rTop * 0.72));
    }
    const g = new THREE.LatheGeometry(pts, 18);
    g.computeVertexNormals();
    return g;
  };

  // Sculpted torso capsule silhouette (y from -0.07 to +0.50)
  const torsoPts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, -0.075),
    new THREE.Vector2(0.115, -0.068),
    new THREE.Vector2(0.165, -0.01),
    new THREE.Vector2(0.178, 0.14),
    new THREE.Vector2(0.162, 0.34),
    new THREE.Vector2(0.142, 0.44),
    new THREE.Vector2(0.09, 0.49),
    new THREE.Vector2(0.001, 0.50),
  ];
  const torso = new THREE.LatheGeometry(torsoPts, 24);
  torso.scale(1.02, 1.0, 0.76);
  torso.computeVertexNormals();

  // Sculpted torso + smooth kurta/dress hems matching torso waist circumference with zero seam z-fighting
  const kurtaHem = new THREE.CylinderGeometry(0.176, 0.208, 0.26, 24, 1, false);
  kurtaHem.scale(1.02, 1.0, 0.76);
  const dressSkirt = new THREE.CylinderGeometry(0.168, 0.258, 0.36, 24, 1, false);
  dressSkirt.scale(1.02, 1.0, 0.80);

  const head = new THREE.SphereGeometry(1, 28, 22);
  const sphere = new THREE.SphereGeometry(1, 16, 12);
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 18);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const torus = new THREE.TorusGeometry(1, 0.16, 12, 24);
  const glassesRim = new THREE.TorusGeometry(0.044, 0.0065, 10, 22);

  // Curved facial decal patch mapped gently onto anterior cheek sphere radius R = 0.255
  const curvedPatch = (w: number, h: number, radius = 0.255, zOffset = 0.006) => {
    const g = new THREE.PlaneGeometry(w, h, 8, 4);
    const posAttr = g.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i), y = posAttr.getY(i);
      const sq = Math.max(0.04, radius * radius - x * x - y * y * 0.7);
      const dz = Math.sqrt(sq) - radius;
      posAttr.setZ(i, dz + zOffset);
    }
    g.computeVertexNormals();
    return g;
  };

  // Sculpted 3D rounded shoe (+Z forward)
  const shoe = new THREE.SphereGeometry(1, 16, 12);
  shoe.scale(0.052, 0.036, 0.095);

  // Beveled moustache / brow bar arch
  const mustache = new THREE.TorusGeometry(0.042, 0.014, 10, 18, Math.PI * 0.82);

  return {
    thigh: capsuleLimb(0.058, 0.046, SK.T),
    shin: capsuleLimb(0.045, 0.034, SK.S),
    armU: capsuleLimb(0.044, 0.038, SK.UA),
    armUBig: capsuleLimb(0.054, 0.046, SK.UA),
    armF: capsuleLimb(0.037, 0.031, SK.FA),
    armFBig: capsuleLimb(0.045, 0.037, SK.FA),
    torso, kurtaHem, dressSkirt,
    head, sphere, cyl, box, torus, glassesRim, shoe, mustache,
    eyePatch: curvedPatch(0.32, 0.16, 0.25, 0.008),
    browPatch: curvedPatch(0.36, 0.15, 0.255, 0.011),
    mouthPatch: curvedPatch(0.28, 0.2, 0.245, 0.009),
  };
})();

const Headgear3D: React.FC<{who: Who; rx: number; ry: number; rz: number; hairTilt: number}> = ({who, rx, ry, rz, hairTilt}) => {
  const L = getLook(who);
  const hairCol = L.hair;
  const hs = L.hairStyle;
  const hatCol = L.hatCol ?? L.main;
  const bandCol = L.hatBand ?? L.accent;

  const Hair = () => {
    if (hs === 'bald') {
      return (
        <group>
          <mesh geometry={GEOS.torus} material={matStd(hairCol, 0.84, 0.03)} position={[0, -ry * 0.05, -rz * 0.2]}
            rotation={[Math.PI * 0.52, 0, 0]} scale={[rx * 0.88, rz * 0.82, 0.24]} layers={NOINK} castShadow />
        </group>
      );
    }
    if (hs === 'turban') {
      return (
        <group position={[0, ry * 0.56, -0.01]} rotation={[0.04, 0, hairTilt]}>
          <mesh geometry={GEOS.sphere} material={matStd(hatCol, 0.85, 0.03)} position={[0, 0.06, 0]} scale={[rx * 1.14, ry * 0.68, rz * 1.12]} layers={NOINK} castShadow receiveShadow />
          <mesh geometry={GEOS.torus} material={matStd(hatCol, 0.84, 0.03)} position={[0, 0.02, 0]} rotation={[Math.PI / 2 - 0.08, 0.14, 0]} scale={[rx * 1.11, rz * 1.10, 0.30]} layers={NOINK} castShadow />
          <mesh geometry={GEOS.torus} material={matStd(bandCol, 0.82, 0.04)} position={[0, 0.082, 0.015]} rotation={[Math.PI / 2 + 0.08, -0.14, 0]} scale={[rx * 1.12, rz * 1.11, 0.22]} layers={NOINK} castShadow />
          <mesh geometry={GEOS.sphere} material={matStd(hatCol, 0.84, 0.04)} position={[0, 0.13, rz * 0.42]} scale={[0.052, 0.075, 0.045]} layers={NOINK} castShadow />
        </group>
      );
    }
    if (hs === 'helmet') {
      return (
        <group position={[0, ry * 0.28, -0.01]}>
          <mesh geometry={GEOS.sphere} material={matStd(hatCol, 0.42, 0.15)} scale={[rx * 1.14, ry * 0.96, rz * 1.16]} layers={NOINK} castShadow receiveShadow />
          <mesh geometry={GEOS.cyl} material={matStd(bandCol, 0.5, 0.12)} position={[0, -ry * 0.06, rz * 0.6]} rotation={[0.18, 0, 0]} scale={[rx * 1.02, 0.025, rz * 0.65]} layers={NOINK} />
        </group>
      );
    }
    return (
      <group>
        {/* Sculpted crown cap */}
        <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[0, ry * 0.28, -rz * 0.1]}
          scale={[rx * 1.04, ry * 0.84, rz * 1.04]} layers={NOINK} castShadow receiveShadow />
        {/* Sideburn puffs */}
        <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[-rx * 0.92, ry * 0.14, -0.02]}
          scale={[0.045, ry * 0.42, rz * 0.45]} layers={NOINK} />
        <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[rx * 0.92, ry * 0.14, -0.02]}
          scale={[0.045, ry * 0.42, rz * 0.45]} layers={NOINK} />
        {(hs === 'part' || hs === 'parted' || hs === 'short') && !L.hat && (
          <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[rx * 0.18, ry * 0.68, rz * 0.24]}
            rotation={[0.22, 0, -0.22]} scale={[rx * 0.78, 0.085, rz * 0.62]} layers={NOINK} castShadow />
        )}
        {hs === 'slick' && !L.hat && (
          <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.68, 0.06)} position={[0, ry * 0.88, rz * 0.16]}
            rotation={[-0.2, 0, 0]} scale={[rx * 0.62, 0.09, rz * 0.68]} layers={NOINK} castShadow />
        )}
        {hs === 'kid' && !L.hat && (
          <>
            <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[-0.05, ry * 0.94, rz * 0.42]} scale={[0.065, 0.065, 0.065]} layers={NOINK} />
            <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[0.04, ry * 0.96, rz * 0.46]} scale={[0.058, 0.072, 0.058]} layers={NOINK} />
          </>
        )}
        {(hs === 'bob' || hs === 'wave') && (
          <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[0, -ry * 0.18, -rz * 0.48]}
            scale={[rx * 1.06, ry * 0.88, rz * 0.72]} layers={NOINK} castShadow />
        )}
        {hs === 'bun' && (
          <mesh geometry={GEOS.sphere} material={matStd(hairCol, 0.85, 0.03)} position={[0, ry * 0.45, -rz * 1.02]}
            scale={[rx * 0.42, rx * 0.4, rx * 0.4]} layers={NOINK} castShadow />
        )}
      </group>
    );
  };

  const hatKind = L.hat ?? (hs === 'cap' ? 'cap' : undefined);
  return (
    <group>
      <Hair />
      {hatKind === 'fedora' && (
        <group position={[0, ry * 0.72, 0]} rotation={[0.04, 0, hairTilt]}>
          <mesh geometry={GEOS.cyl} material={matStd(hatCol, 0.82, 0.04)} position={[0, 0.01, 0]} scale={[rx * 1.38, 0.022, rz * 1.38]} layers={NOINK} castShadow receiveShadow />
          <mesh geometry={GEOS.cyl} material={matStd(bandCol, 0.78, 0.05)} position={[0, 0.055, 0]} scale={[rx * 0.9, 0.055, rz * 0.9]} layers={NOINK} />
          <mesh geometry={GEOS.cyl} material={matStd(hatCol, 0.82, 0.04)} position={[0, 0.13, 0]} scale={[rx * 0.86, 0.12, rz * 0.86]} layers={NOINK} castShadow />
        </group>
      )}
      {hatKind === 'boater' && (
        <group position={[0, ry * 0.74, 0]} rotation={[0.04, 0, hairTilt]}>
          <mesh geometry={GEOS.cyl} material={matStd(hatCol, 0.78, 0.04)} position={[0, 0.01, 0]} scale={[rx * 1.32, 0.018, rz * 1.32]} layers={NOINK} castShadow />
          <mesh geometry={GEOS.cyl} material={matStd(bandCol, 0.72, 0.05)} position={[0, 0.045, 0]} scale={[rx * 0.9, 0.042, rz * 0.9]} layers={NOINK} />
          <mesh geometry={GEOS.cyl} material={matStd(hatCol, 0.78, 0.04)} position={[0, 0.09, 0]} scale={[rx * 0.88, 0.065, rz * 0.88]} layers={NOINK} castShadow />
        </group>
      )}
      {hatKind === 'cloche' && (
        <group position={[0, ry * 0.56, 0]} rotation={[0.06, 0, hairTilt]}>
          <mesh geometry={GEOS.sphere} material={matStd(hatCol, 0.82, 0.04)} position={[0, 0.04, 0]} scale={[rx * 1.06, ry * 0.72, rz * 1.06]} layers={NOINK} castShadow />
          <mesh geometry={GEOS.cyl} material={matStd(bandCol, 0.76, 0.05)} position={[0, -0.02, 0]} scale={[rx * 1.07, 0.036, rz * 1.07]} layers={NOINK} />
          <mesh geometry={GEOS.cyl} material={matStd(hatCol, 0.82, 0.04)} position={[0, -0.048, 0.02]} scale={[rx * 1.18, 0.02, rz * 1.18]} layers={NOINK} />
        </group>
      )}
      {hatKind === 'cap' && (
        <group position={[0, ry * 0.56, 0]} rotation={[-0.06, 0, hairTilt]}>
          <mesh geometry={GEOS.sphere} material={matStd(hatCol, 0.78, 0.04)} scale={[rx * 1.04, ry * 0.72, rz * 1.04]} layers={NOINK} castShadow />
          <mesh geometry={GEOS.cyl} material={matStd(bandCol, 0.74, 0.05)} position={[0, -0.01, rz * 0.82]} rotation={[0.14, 0, 0]} scale={[rx * 0.85, 0.018, rz * 0.65]} layers={NOINK} castShadow />
        </group>
      )}
    </group>
  );
};

const Torso3D: React.FC<{who: Who; tsy: number}> = ({who, tsy}) => {
  const L = getLook(who);
  const w = L.wide ?? 1;
  const colMain = L.jacket ?? L.main;
  const shirtCol = L.outfit === 'kurta' ? L.main : L.second;
  return (
    <group scale={[w, tsy, 1]}>
      {/* Main sculpted vinyl torso */}
      <mesh geometry={GEOS.torso} material={matStd(colMain, 0.8, 0.05)} layers={NOINK} castShadow receiveShadow />
      {/* Tailored collars / hems / wraps per outfit */}
      {(L.outfit === 'kurta') && (
        <>
          <mesh geometry={GEOS.kurtaHem} material={matStd(L.main, 0.82, 0.04)} position={[0, -0.04, 0]} layers={NOINK} castShadow receiveShadow />
          <mesh geometry={GEOS.cyl} material={matStd(L.main, 0.8, 0.04)} position={[0, 0.48, 0]} scale={[0.088, 0.05, 0.082]} layers={NOINK} />
          {[0.38, 0.31, 0.24].map((y, idx) => (
            <mesh key={idx} geometry={GEOS.sphere} material={matStd(L.accent, 0.5, 0.12)} position={[0, y, 0.128]} scale={[0.011, 0.011, 0.008]} layers={NOINK} />
          ))}
          {L.jacket && (
            <mesh geometry={GEOS.box} material={matStd(shirtCol, 0.82, 0.04)} position={[0, 0.34, 0.118]} scale={[0.075, 0.24, 0.025]} layers={NOINK} />
          )}
        </>
      )}
      {L.outfit === 'suit' && (
        <>
          <mesh geometry={GEOS.box} material={matStd(L.second, 0.78, 0.04)} position={[0, 0.35, 0.118]} scale={[0.085, 0.22, 0.024]} layers={NOINK} />
          <mesh geometry={GEOS.box} material={matStd(L.accent, 0.7, 0.06)} position={[0, 0.31, 0.132]} scale={[0.028, 0.21, 0.012]} layers={NOINK} />
          {[-1, 1].map((s) => (
            <mesh key={s} geometry={GEOS.box} material={matStd(colMain, 0.78, 0.05)} position={[s * 0.062, 0.33, 0.124]}
              rotation={[0, 0, -s * 0.22]} scale={[0.046, 0.24, 0.018]} layers={NOINK} />
          ))}
        </>
      )}
      {L.outfit === 'advocate' && (
        <>
          <mesh geometry={GEOS.kurtaHem} material={matStd(colMain, 0.82, 0.04)} position={[0, -0.06, 0]} layers={NOINK} castShadow receiveShadow />
          {[-1, 1].map((s) => (
            <mesh key={s} geometry={GEOS.box} material={matStd('#f7f3eb', 0.72, 0.03)} position={[s * 0.024, 0.39, 0.132]}
              rotation={[0, 0, -s * 0.18]} scale={[0.034, 0.13, 0.015]} layers={NOINK} />
          ))}
          <mesh geometry={GEOS.torus} material={matStd(L.accent ?? '#2a2830', 0.84, 0.05)} position={[0, 0.44, 0]}
            rotation={[Math.PI / 2, 0, 0]} scale={[0.145, 0.11, 0.22]} layers={NOINK} />
        </>
      )}
      {L.outfit === 'uniform' && (
        <>
          <mesh geometry={GEOS.cyl} material={matStd('#231d1a', 0.55, 0.15)} position={[0, 0.07, 0]} scale={[0.178, 0.042, 0.138]} layers={NOINK} />
          <mesh geometry={GEOS.box} material={matStd(L.accent, 0.35, 0.28)} position={[0, 0.07, 0.136]} scale={[0.048, 0.036, 0.014]} layers={NOINK} />
          <mesh geometry={GEOS.box} material={matStd(L.accent, 0.35, 0.28)} position={[0.07, 0.35, 0.128]} scale={[0.038, 0.026, 0.014]} layers={NOINK} />
        </>
      )}
      {L.outfit === 'saree' && (
        <>
          <mesh geometry={GEOS.dressSkirt} material={matStd(L.main, 0.82, 0.04)} position={[0, -0.1, 0]} layers={NOINK} castShadow receiveShadow />
          {/* Draped pallu sash across chest */}
          <mesh geometry={GEOS.box} material={matStd(L.second, 0.78, 0.05)} position={[0.01, 0.24, 0.01]}
            rotation={[0.08, 0, 0.62]} scale={[0.13, 0.52, 0.24]} layers={NOINK} castShadow />
          <mesh geometry={GEOS.box} material={matStd(L.accent, 0.76, 0.05)} position={[0.055, 0.23, 0.02]}
            rotation={[0.08, 0, 0.62]} scale={[0.024, 0.51, 0.25]} layers={NOINK} />
        </>
      )}
      {(L.outfit === 'overalls' || L.outfit === 'apron') && (
        <>
          <mesh geometry={GEOS.box} material={matStd(L.second, 0.8, 0.04)} position={[0, 0.21, 0.12]} scale={[0.19, 0.32, 0.028]} layers={NOINK} />
          {[-1, 1].map((s) => (
            <mesh key={s} geometry={GEOS.box} material={matStd(L.second, 0.8, 0.04)} position={[s * 0.068, 0.39, 0.0]}
              scale={[0.032, 0.18, 0.24]} layers={NOINK} />
          ))}
        </>
      )}
      {(L.outfit === 'dress' || L.outfit === 'kid' || L.outfit === 'vest' || L.outfit === 'casual') && (
        <>
          {(L.outfit === 'dress') && (
            <mesh geometry={GEOS.dressSkirt} material={matStd(L.main, 0.82, 0.04)} position={[0, -0.1, 0]} layers={NOINK} castShadow receiveShadow />
          )}
          {L.outfit === 'vest' && (
            <mesh geometry={GEOS.box} material={matStd(L.second, 0.8, 0.04)} position={[0, 0.36, 0.118]} scale={[0.08, 0.2, 0.022]} layers={NOINK} />
          )}
          <mesh geometry={GEOS.torus} material={matStd(L.accent, 0.78, 0.04)} position={[0, 0.45, 0.01]}
            rotation={[Math.PI / 2, 0, 0]} scale={[0.088, 0.075, 0.2]} layers={NOINK} />
        </>
      )}
      {L.propAccent && (
        <mesh geometry={GEOS.box} material={matStd(L.propAccent, 0.45, 0.18)} position={[0.08, 0.33, 0.13]} scale={[0.032, 0.036, 0.012]} layers={NOINK} />
      )}
    </group>
  );
};

const Basket3D: React.FC = () => (
  <group position={[0, -0.22, 0.02]}>
    <mesh geometry={GEOS.cyl} material={matStd('#b8803c', 0.84, 0.04)} position={[0, 0, 0]} scale={[0.145, 0.17, 0.12]} layers={NOINK} castShadow receiveShadow />
    <mesh geometry={GEOS.torus} material={matStd('#8f5d24', 0.84, 0.04)} position={[0, 0.09, 0]} rotation={[0, 0, 0]} scale={[0.125, 0.14, 0.15]} layers={NOINK} />
    <mesh geometry={GEOS.sphere} material={matStd('#d94638', 0.65, 0.05)} position={[-0.045, 0.095, 0.02]} scale={0.042} layers={NOINK} />
    <mesh geometry={GEOS.sphere} material={matStd('#e8a82e', 0.65, 0.05)} position={[0.045, 0.092, -0.01]} scale={0.044} layers={NOINK} />
    <mesh geometry={GEOS.sphere} material={matStd('#6fa045', 0.68, 0.04)} position={[0.0, 0.1, 0.035]} scale={0.038} layers={NOINK} />
  </group>
);

export const Character: React.FC<{c: PersonP; f: number; cam: THREE.Vector3; vel?: THREE.Vector3 | null}> = ({c, f, cam, vel}) => {
  const L = getLook(c.who), S_sh = getShape(c.who);
  const S = L.scale ?? 1, hk = L.headK ?? 1, big = !!L.bigArms;
  const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]);

  let view: View = c.view && c.view !== 'auto' ? c.view : 'front', dir = c.dir ?? 1;
  const sp = vel ? Math.hypot(vel.x, vel.z) : 0;
  if (vel && sp > 0.0015) {
    const vx = (vel.x * Math.cos(yaw) - vel.z * Math.sin(yaw)) / sp, vz = (vel.x * Math.sin(yaw) + vel.z * Math.cos(yaw)) / sp;
    if (!c.view || c.view === 'auto') view = Math.abs(vx) > 0.6 ? 'side' : vz >= 0 ? 'front' : 'back';
    if (c.dir === undefined) dir = vx >= 0 ? 1 : -1;
  }
  if (view !== 'side' && c.dir === undefined) dir = 1;

  const p = computePose(c, f, view, dir, cam);
  const side = view === 'side', back = view === 'back';
  const drop = (l: Leg) => SK.T * (1 - l[3]) * Math.cos(l[0]) + SK.S * Math.cos(l[0] + l[1]) + SK.FH;
  const hipY = Math.max(drop(p.lL), drop(p.lR)) + p.y;

  const ex = EXPR[p.expr], eyeK = p.blink && ex.e !== 'closed' && ex.e !== 'happy' ? (ex.e === 'wink' ? 'wink' : 'blink') : ex.e;
  const rx = SK.RX * S_sh.w * hk, ry = SK.RY * S_sh.h * hk, rz = rx * 0.90;

  const pantsCol = L.pants ?? L.main;
  const sleeveUpper = L.jacket ?? (L.outfit === 'apron' ? L.second : L.main);
  const sleeveFore = (L.outfit === 'suit' || L.outfit === 'advocate' || L.outfit === 'uniform' || L.outfit === 'kurta' || L.outfit === 'overalls')
    ? sleeveUpper : L.skin;
  const shoeCol = L.shoe ?? '#281f1b';

  // Character body facing yaw in local camera-facing frame (always positive scale — clean lighting & shadows)
  const faceYaw = back ? Math.PI : side ? dir * (Math.PI * 0.43) : cl(p.turn, -1, 1) * 0.36;
  const torsoTiltX = side ? p.lean : 0;
  const torsoTiltZ = side ? 0 : (-p.lean + p.tilt);
  const wScale = L.wide ?? 1;

  const renderLeg = (l: Leg, idx: number, xPos: number, sSign: number) => {
    // True 3D seated pose or side stride vs subtle front stance
    const thighX = c.sit ? -1.28 : (side ? -l[0] : -l[3] * 0.35);
    const thighZ = side ? 0 : sSign * l[0];
    const shinX = c.sit ? 1.24 : (side ? -l[1] : l[3] * 0.55);
    const shinLen = side ? SK.T : SK.T * (1 - l[3] * 0.35);
    const ankleX = c.sit ? 0.04 : (side ? l[0] + l[1] - l[2] : 0);
    return (
      <group key={idx} position={[xPos * wScale, 0, 0]} rotation={[thighX, 0, thighZ]}>
        <mesh geometry={GEOS.thigh} material={matStd(pantsCol, 0.84, 0.04)} layers={NOINK} castShadow receiveShadow />
        <group position={[0, -shinLen, 0]} rotation={[shinX, 0, 0]}>
          <mesh geometry={GEOS.shin} material={matStd(pantsCol, 0.84, 0.04)} layers={NOINK} castShadow receiveShadow />
          <group position={[0, -SK.S, 0]} rotation={[ankleX, 0, side ? 0 : -sSign * l[0]]}>
            <mesh geometry={GEOS.shoe} material={matStd(shoeCol, 0.68, 0.08)} position={[0, -0.015, 0.042]} layers={NOINK} castShadow receiveShadow />
          </group>
        </group>
      </group>
    );
  };

  const renderArm = (a: Arm, idx: number, xPos: number, sSign: number, st: number, hand: HandK, basket: boolean) => {
    // Clear 3D chest depth on crossed/inward poses + keep raised arms (cheer/eureka/wave) flared clear of ears/head
    const inward = !side && (a[0] < -0.05 || (a[1] > 1.2 && a[0] < 1.1));
    const raised = !side && a[0] > 1.65;
    const shX = side ? -a[0] : (inward ? -0.52 : (raised ? -0.26 : (hand === 'point' || c.hold ? -0.38 : -0.16)));
    const shZ = side ? sSign * 0.09 : sSign * (raised ? Math.min(2.38, a[0] - 0.14) : Math.max(0.08, a[0]));
    const elX = side ? -a[1] : (inward ? -0.62 : (raised ? -0.18 : -0.24));
    const elZ = side ? 0 : sSign * (raised ? Math.min(0.12, a[1] * 0.35) : a[1]);
    const wrX = side ? -a[2] : 0;
    const wrZ = side ? 0 : sSign * a[2];
    const armUGeo = big ? GEOS.armUBig : GEOS.armU;
    const armFGeo = big ? GEOS.armFBig : GEOS.armF;
    const shRadius = big ? 0.058 : 0.052;
    const compX = side ? (a[0] + a[1] + a[2]) : -shX - elX - wrX;
    const compZ = -(torsoTiltZ + shZ + elZ + wrZ);

    return (
      <group key={idx} position={[xPos * wScale - (side ? 0 : sSign * 0.006), SK.SY * p.tsy + p.sh, side ? 0 : (inward ? 0.045 : 0.018)]} rotation={[shX, 0, shZ]}>
        {/* Seamless sleeve-colored shoulder joint bridging torso socket and upper arm */}
        <mesh geometry={GEOS.sphere} material={matStd(sleeveUpper, 0.8, 0.04)} position={[0, -0.004, 0]} scale={[shRadius, shRadius * 0.94, shRadius]} layers={NOINK} castShadow receiveShadow />
        <mesh geometry={armUGeo} material={matStd(sleeveUpper, 0.8, 0.04)} scale={[1, st, 1]} layers={NOINK} castShadow receiveShadow />
        <group position={[0, -SK.UA * st, 0]} rotation={[elX, 0, elZ]}>
          <mesh geometry={armFGeo} material={matStd(sleeveFore, 0.8, 0.04)} scale={[1, st, 1]} layers={NOINK} castShadow receiveShadow />
          <group position={[0, -SK.FA * st, 0]} rotation={[wrX, 0, wrZ]}>
            {/* Sculpted matte-vinyl hand */}
            <mesh geometry={GEOS.sphere} material={matStd(L.skin, 0.76, 0.04)} position={[0, -0.028, 0]} scale={[0.042, 0.046, 0.036]} layers={NOINK} castShadow />
            {hand === 'point' && (
              <mesh geometry={GEOS.cyl} material={matStd(L.skin, 0.76, 0.04)} position={[0, -0.062, 0.014]} scale={[0.014, 0.055, 0.014]} layers={NOINK} />
            )}
            {hand === 'thumb' && (
              <mesh geometry={GEOS.cyl} material={matStd(L.skin, 0.76, 0.04)} position={[0.02, 0.01, 0.025]} rotation={[0.4, 0, -0.4]} scale={[0.015, 0.045, 0.015]} layers={NOINK} />
            )}
            {basket && (
              <group rotation={[compX, 0, compZ + p.swing]}>
                <Basket3D />
              </group>
            )}
          </group>
        </group>
      </group>
    );
  };

  const drip = (f * 0.004) % 0.09;
  const eyeTex = eyesTex(eyeK, p.look * 2.2);
  const browTex = browsTex(ex.b, L.hair === '#d8d4de' || L.hair === '#d8d4d0' ? '#4a444a' : '#1e161a');
  const mthTex = mouthTex(ex.m, p.vis);

  return (
    <group position={c.p} rotation={[0, yaw, 0]}>
      {/* Ground contact shadow disc */}
      <mesh geometry={blobGeo} material={blobMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} scale={[0.3 * S, 0.18 * S, 1]} />
      <group scale={[S / Math.sqrt(p.sq), S * p.sq, S]} rotation={[0, faceYaw, 0]}>
        <group position={[0, hipY, 0]}>
          {renderLeg(p.lL, 0, -SK.HX, -1)}
          {renderLeg(p.lR, 1, SK.HX, 1)}
          <group position={[side ? 0 : p.x, 0, side ? p.x : 0]} rotation={[torsoTiltX, 0, torsoTiltZ]}>
            <Torso3D who={c.who} tsy={p.tsy} />
            {renderArm(p.aL, 0, -SK.SX - 0.036, -1, p.stL, p.hL, false)}
            {renderArm(p.aR, 1, SK.SX + 0.036, 1, p.stR, p.hR, !!c.basket)}
            {/* Neck & Head */}
            <group position={[0, SK.NECK * p.tsy + p.sh * 0.6 + p.hy, 0]} rotation={[0, side ? dir * p.turn * 0.25 : p.turn * 0.28, side ? 0 : p.hd]}>
              <mesh geometry={GEOS.cyl} material={matStd(L.skin, 0.78, 0.04)} position={[0, 0.02, 0]} scale={[0.044, 0.075, 0.044]} layers={NOINK} castShadow />
              <group position={[0, SK.HC * hk, 0]} rotation={[0, 0, S_sh.sk * 0.4]}>
                {/* Sculpted warm skin 3D head */}
                <mesh geometry={GEOS.head} material={matStd(L.skin, 0.76, 0.04)} scale={[rx, ry, rz]} layers={NOINK} castShadow receiveShadow />
                {/* Ears & Nose */}
                <mesh geometry={GEOS.sphere} material={matStd(L.skin, 0.78, 0.04)} position={[-rx * 0.94, -0.02, -0.02]} scale={[0.042, 0.056, 0.036]} layers={NOINK} />
                <mesh geometry={GEOS.sphere} material={matStd(L.skin, 0.78, 0.04)} position={[rx * 0.94, -0.02, -0.02]} scale={[0.042, 0.056, 0.036]} layers={NOINK} />
                <mesh geometry={GEOS.sphere} material={matStd(L.skin, 0.74, 0.05)} position={[0, -0.03, rz * 0.97]} scale={[0.028, 0.026, 0.034]} layers={NOINK} castShadow />

                {/* Curved facial expressions mounted cleanly on front face surface */}
                <group position={[p.look * 0.018 * hk, p.lookY * hk, rz]} scale={[hk, hk, 1]}>
                  <mesh geometry={GEOS.eyePatch} material={faceDecalMat(eyeTex)} position={[0, 0.018, 0]} layers={NOINK} />
                  <mesh geometry={GEOS.browPatch} material={faceDecalMat(browTex)} position={[0, 0.078 + p.brow, 0]} layers={NOINK} />
                  <mesh geometry={GEOS.mouthPatch} material={faceDecalMat(mthTex)} position={[0, -0.105, 0]} layers={NOINK} />
                </group>

                {/* 3D Glasses & Mustache */}
                {L.glasses && (
                  <group position={[0, 0.018 * hk, rz * 1.01]} scale={hk}>
                    <mesh geometry={GEOS.glassesRim} material={matStd('#2b2420', 0.35, 0.35)} position={[-0.072, 0, 0]} layers={NOINK} />
                    <mesh geometry={GEOS.glassesRim} material={matStd('#2b2420', 0.35, 0.35)} position={[0.072, 0, 0]} layers={NOINK} />
                    <mesh geometry={GEOS.box} material={matStd('#2b2420', 0.35, 0.35)} position={[0, 0.008, 0]} scale={[0.056, 0.008, 0.008]} layers={NOINK} />
                  </group>
                )}
                {L.mustache && (
                  <mesh geometry={GEOS.mustache} material={matStd(L.hair === '#d8d4de' ? '#9e9aa6' : L.hair, 0.85, 0.03)}
                    position={[0, -0.078 * hk, rz * 0.93]} rotation={[0.25, 0, 0.24]} scale={[hk * 1.08, hk * 0.88, hk]} layers={NOINK} castShadow />
                )}

                <Headgear3D who={c.who} rx={rx} ry={ry} rz={rz} hairTilt={S_sh.tilt + p.hat * 0.4} />

                {/* 3D Sweat drop */}
                {p.sweat > 0.5 && (
                  <mesh geometry={GEOS.sphere} material={matStd('#7cc8f0', 0.22, 0.12)}
                    position={[rx * 0.85, ry * 0.42 - drip, rz * 0.45]} scale={[0.022, 0.038, 0.022]} layers={NOINK} />
                )}
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};
