// v5.0 Cast sheet for 14_nestle_vape_fire: distinct silhouettes, builds & palettes per role.
import type { BodyBuild, DynamicPalette } from '../../engine/chars_dynamic';

export type CastSpec = {
  palette: DynamicPalette;
  bodyBuild: BodyBuild;
  headScale: number;
  scale: number;
  headGear: 'none' | 'spiky_hair' | 'parted_hair' | 'grey_curly' | 'judge_wig' | 'police_cap' | 'mover_cap';
  glasses?: 'none' | 'black_frames' | 'sunglasses';
  mustache?: boolean;
};

export const CAST: Record<'luke' | 'hr_officer' | 'judge' | 'worker1' | 'worker2', CastSpec> = {
  // Luke Billings — technical operator, 11 years clean record, navy factory workwear
  luke: {
    palette: { skin: '#e4c1a5', shirt: '#1e3a8a', pants: '#1e293b', shoes: '#111827', hair: '#78350f' },
    bodyBuild: 'average',
    headScale: 0.98,
    scale: 1.0,
    headGear: 'spiky_hair',
  },
  // HR Disciplinary Officer (Mr Nasr) — sleek corporate charcoal suit + burgundy tie
  hr_officer: {
    palette: { skin: '#d2a17c', shirt: '#1f2937', pants: '#0f172a', shoes: '#090d16', hair: '#18181b', tie: '#991b1b' },
    bodyBuild: 'stout',
    headScale: 1.03,
    scale: 1.04,
    headGear: 'parted_hair',
    glasses: 'black_frames',
  },
  // UK Employment Tribunal Judge — solemn dark robe, judge wig, elevated dais
  judge: {
    palette: { skin: '#e8c4a6', shirt: '#111827', pants: '#090d16', shoes: '#090d16', hair: '#cbd5e1', tie: '#94a3b8' },
    bodyBuild: 'broad',
    headScale: 0.95,
    scale: 1.06,
    headGear: 'judge_wig',
    glasses: 'black_frames',
  },
  // Factory coworkers for evacuation beat
  worker1: {
    palette: { skin: '#e2bfa2', shirt: '#475569', pants: '#1e293b', shoes: '#18181b', hair: '#451a03' },
    bodyBuild: 'slim',
    headScale: 0.96,
    scale: 0.96,
    headGear: 'parted_hair',
  },
  worker2: {
    palette: { skin: '#c8926c', shirt: '#334155', pants: '#0f172a', shoes: '#18181b', hair: '#1c1917' },
    bodyBuild: 'average',
    headScale: 0.99,
    scale: 0.99,
    headGear: 'spiky_hair',
  },
};
