// v3.0 TEMPLATE cast: Dynamic PBR palettes for <RiggedActor /> (never reuse across stories).
import type { RiggedPalette } from '../../engine/chars_rigged';

export const PALETTES: Record<'hero' | 'staff', RiggedPalette> = {
  hero: {
    skin: '#ebc19d',
    shirt: '#2a4d8f',
    pants: '#1f2430',
    shoes: '#1a1817',
    shirtFabric: 'cotton',
    pantsFabric: 'denim',
  },
  staff: {
    skin: '#f0c7a8',
    shirt: '#7a2b36',
    pants: '#1b1f29',
    shoes: '#18181f',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
};
