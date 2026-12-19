// 3-act lighting progression for 12_waiter_nicely: warm curry house -> tense dusk -> burgundy-brass courtroom.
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
  no_records: 'struggle',
  holiday_ask: 'struggle',
  dishes_shift: 'struggle',
  manager_shout: 'struggle',
  waiter_quote: 'struggle',
  manager_quote: 'climax',
  taunt: 'struggle',
  tribunal_walk: 'climax',
  court_lie: 'climax',
  judge_expose: 'climax',
  penalties_list: 'climax',
  total_bill: 'climax',
  ending: 'hook',
};
