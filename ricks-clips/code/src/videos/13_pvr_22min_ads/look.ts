// v5.0 look for 13_pvr_22min_ads: 3-act lighting progression (cinema -> night porch -> consumer court).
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
  arrival: 'hook',
  showtime: 'hook',
  ads_flood: 'struggle',
  delay_mgx: 'struggle',
  three_am: 'struggle',
  cd_proof: 'struggle',
  pvr_defense: 'struggle',
  rulebook: 'climax',
  rule_mgx: 'climax',
  judge_ruling: 'climax',
  final_bill: 'climax',
  interest: 'climax',
  payoff: 'hook',
};
