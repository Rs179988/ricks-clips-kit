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
  // Luke Billings — technical operator, 11 years clean record, navy factory polo + work trousers
  luke: {
    palette: { skin: '#e2bfa3', shirt: '#1d4ed8', pants: '#1e293b', shoes: '#111827', hair: '#451a03' },
    bodyBuild: 'average',
    headScale: 0.99,
    scale: 1.0,
    headGear: 'spiky_hair',
  },
  // Disciplinary HR Officer — sharp corporate charcoal suit + crimson tie
  hr_officer: {
    palette: { skin: '#d8b496', shirt: '#1f2937', pants: '#0f172a', shoes: '#090d16', hair: '#1c1917', tie: '#b91c1c' },
    bodyBuild: 'stout',
    headScale: 1.03,
    scale: 1.04,
    headGear: 'parted_hair',
    glasses: 'black_frames',
  },
  // UK Employment Tribunal Judge — solemn robe, judge wig, black frames
  judge: {
    palette: { skin: '#e8c4a6', shirt: '#111827', pants: '#090d16', shoes: '#090d16', hair: '#d1d5db', tie: '#e2e8f0' },
    bodyBuild: 'broad',
    headScale: 0.95,
    scale: 1.06,
    headGear: 'judge_wig',
    glasses: 'black_frames',
  },
  // Factory line colleagues for evacuation scale
  worker1: {
    palette: { skin: '#dfbc9c', shirt: '#0284c7', pants: '#334155', shoes: '#18181b', hair: '#27272a' },
    bodyBuild: 'slim',
    headScale: 0.96,
    scale: 0.96,
    headGear: 'parted_hair',
  },
  worker2: {
    palette: { skin: '#c8926c', shirt: '#0369a1', pants: '#1e293b', shoes: '#18181b', hair: '#18181b' },
    bodyBuild: 'broad',
    headScale: 1.02,
    scale: 1.02,
    headGear: 'spiky_hair',
  },
};
