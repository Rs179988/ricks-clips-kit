// LOOK - "04_ek_biscuit": bright daylight in Chennai street/kirana; practical-lit interior for Consumer Court.
import type {Tod} from '../../engine/look/look';
import {DESK} from '../../engine/kits/india/indiaData';
export const TOD: [number, Tod][] = [[0, 'day']];
const [dx, , dz] = DESK;
export const INTERIOR = {
  shots: ['court', 'lawyer', 'scale', 'verdict'],
  centre: [dx, dz] as [number, number],
  pool: [dx, 0, dz + 0.5] as [number, number, number],
  lamp: [dx + 1.4, 3.7, dz + 2.4] as [number, number, number],
  lampPt: [dx, 3.2, dz + 0.6] as [number, number, number],
  cool: [27.2, 2.4, 1.2] as [number, number, number],
  warm: [dx, 2.9, dz + 1.0] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
