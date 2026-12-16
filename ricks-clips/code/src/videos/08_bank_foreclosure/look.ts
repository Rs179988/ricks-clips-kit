// v3.0 Look for 08_bank_foreclosure: 3-act lighting progression inside 360 WorldShell.
import type { Tod } from '../../engine/look/look';

export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3.2, -1.6] as [number, number, number],
  lampPt: [0, 3.0, -1.6] as [number, number, number],
  cool: [-5.5, 2.5, 0] as [number, number, number],
  warm: [2.4, 2.9, 0.2] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const NOIR = true;
export const NOIR_MOOD: Record<string, 'hook' | 'struggle' | 'climax'> = {
  hook: 'hook',
  bridge: 'hook',
  setup: 'hook',
  quote_mgr1: 'struggle',
  xray_wait: 'struggle',
  twist_raid: 'climax',
  quote_lawyer: 'climax',
  quote_mgr2: 'climax',
  ending: 'climax',
};
