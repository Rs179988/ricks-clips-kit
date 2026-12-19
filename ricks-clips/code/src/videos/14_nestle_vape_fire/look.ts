// v5.0 look for 14_nestle_vape_fire: 3-act lighting progression (industrial factory -> slate HR -> oxblood tribunal).
import type { Tod } from '../../engine/look/look';

export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3.2, -1.4] as [number, number, number],
  lampPt: [0, 3.0, -1.4] as [number, number, number],
  cool: [-5.5, 2.5, 0] as [number, number, number],
  warm: [2.4, 2.9, 0.2] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const NOIR = true;
export const NOIR_MOOD: Record<string, 'hook' | 'struggle' | 'climax'> = {
  hook: 'hook',
  setup: 'hook',
  alarm_evac: 'struggle',
  cctv_check: 'struggle',
  denial: 'struggle',
  hr_pivot: 'struggle',
  comparator_mgx: 'struggle',
  hr_quote: 'climax',
  tribunal_turn: 'climax',
  rulebook_gap: 'climax',
  judge_quote: 'climax',
  unfair_blame: 'climax',
  payout_mgx: 'climax',
  payoff: 'hook',
};
