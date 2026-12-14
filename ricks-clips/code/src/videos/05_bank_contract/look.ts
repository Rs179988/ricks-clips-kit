// LOOK — 05_bank_contract: crisp daylight outdoors, warm practical lamp inside Study / Bank Office / Courtroom.
import type {Tod} from '../../engine/look/look';
import {DESK} from './bankData';

export const TOD: [number, Tod][] = [[0, 'day']];
const [dx, , dz] = DESK;

export const INTERIOR = {
  shots: ['scan', 'approve', 'sue', 'judge', 'dismiss', 'twist'],
  centre: [dx, dz] as [number, number],
  pool: [dx, 0, dz + 0.5] as [number, number, number],
  lamp: [dx + 1.3, 3.8, dz + 2.5] as [number, number, number],
  lampPt: [dx, 3.2, dz + 0.6] as [number, number, number],
  cool: [dx - 3.2, 2.5, 1.3] as [number, number, number],
  warm: [dx, 2.9, dz + 1.0] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
