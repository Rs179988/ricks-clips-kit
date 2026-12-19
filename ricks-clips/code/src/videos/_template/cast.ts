// v5.0 TEMPLATE cast: DynamicActor palettes + distinct silhouette props (zero legacy RiggedActor lock-in).
import type { DynamicPalette } from '../../engine/chars_dynamic';

export const PALETTES: Record<'hero' | 'staff', DynamicPalette> = {
  hero: {
    skin: '#d9ac84',
    shirt: '#2a4d8f',
    pants: '#1f2430',
    shoes: '#1a1817',
    hair: '#27272a',
    tie: '#0f172a',
  },
  staff: {
    skin: '#e8c4a6',
    shirt: '#7a2b36',
    pants: '#1b1f29',
    shoes: '#18181f',
    hair: '#cbd5e1',
    tie: '#b91c1c',
  },
};
