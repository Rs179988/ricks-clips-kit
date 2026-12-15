// 06_shed_restaurant look: Dastavez-Noir 3-act lighting moods (hook -> struggle -> climax).
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.35, -0.4] as [number, number, number],
  lampPt: [0, 2.25, -0.4] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const NOIR = true;

export const NOIR_MOOD: Record<string, 'hook' | 'struggle' | 'climax'> = {
  hook: 'hook',
  south_london: 'hook',
  fake_reviews_past: 'hook',
  idea: 'struggle',
  listing: 'struggle',
  moods_menu: 'struggle',
  cutaway_fake_food: 'struggle',
  five_star_photos: 'struggle',
  climbing_ranks: 'struggle',
  rank_one: 'struggle',
  phones_ringing: 'struggle',
  critic_plea: 'struggle',
  opening_night: 'climax',
  backstage_plan: 'climax',
  fancy_plating: 'climax',
  critic_taste: 'climax',
  guests_leave: 'climax',
  mirror_end: 'climax',
};
