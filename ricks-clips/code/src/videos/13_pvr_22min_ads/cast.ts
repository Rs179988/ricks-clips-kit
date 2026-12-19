// v5.0 Cast sheet for 13_pvr_22min_ads: distinct silhouettes, builds & palettes per role.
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

export const CAST: Record<'athish' | 'pvr_lawyer' | 'judge' | 'patron1' | 'patron2', CastSpec> = {
  // Advocate Chanda Athish Kumar — sharp, composed Hyderabad advocate in crisp shirt + dark blazer
  athish: {
    palette: { skin: '#be845d', shirt: '#f1f5f9', pants: '#1e293b', shoes: '#111827', hair: '#18181b', tie: '#0f172a' },
    bodyBuild: 'average',
    headScale: 0.98,
    scale: 1.0,
    headGear: 'parted_hair',
    glasses: 'black_frames',
    mustache: true,
  },
  // PVR Lawyer — sleek, overly confident corporate counsel in charcoal suit + burgundy tie
  pvr_lawyer: {
    palette: { skin: '#c8926c', shirt: '#1f2937', pants: '#0f172a', shoes: '#090d16', hair: '#1c1917', tie: '#b91c1c' },
    bodyBuild: 'stout',
    headScale: 1.03,
    scale: 1.04,
    headGear: 'spiky_hair',
  },
  // Commission President Vakkanti Narasimha Rao — authoritative senior judge in black coat
  judge: {
    palette: { skin: '#b97f57', shirt: '#0f172a', pants: '#090d16', shoes: '#090d16', hair: '#cbd5e1', tie: '#e2e8f0' },
    bodyBuild: 'broad',
    headScale: 0.96,
    scale: 1.06,
    headGear: 'grey_curly',
    glasses: 'black_frames',
    mustache: true,
  },
  // Background cinema patrons for grounded auditorium scale
  patron1: {
    palette: { skin: '#c48b63', shirt: '#334155', pants: '#1e293b', shoes: '#111827', hair: '#18181b' },
    bodyBuild: 'slim',
    headScale: 0.96,
    scale: 0.96,
    headGear: 'spiky_hair',
  },
  patron2: {
    palette: { skin: '#be845d', shirt: '#475569', pants: '#0f172a', shoes: '#18181b', hair: '#27272a' },
    bodyBuild: 'average',
    headScale: 0.99,
    scale: 0.98,
    headGear: 'parted_hair',
  },
};
