// v4.0 Look for ep04_berth_54_train — Warm night station + crisp AC 2-Tier coach interior lighting
import type { Tod } from '../../engine/look/look';

export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 3.2, -1.2] as [number, number, number],
  lampPt: [0, 3.0, -1.2] as [number, number, number],
  cool: [-5.0, 2.5, 0] as [number, number, number],
  warm: [2.4, 2.8, 0.4] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const NOIR = true;
export const NOIR_MOOD: Record<string, 'hook' | 'struggle' | 'climax'> = {
  hook: 'hook',
  platform: 'hook',
  counting: 'struggle',
  ticket_check: 'struggle',
  glitch: 'struggle',
  viral_x: 'struggle',
  apology: 'climax',
  tte_fix: 'climax',
  ending: 'climax',
};
