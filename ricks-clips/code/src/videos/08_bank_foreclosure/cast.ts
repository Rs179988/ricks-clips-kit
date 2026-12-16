// v3.3 Cast for 08_bank_foreclosure — matched 1:1 to 15-Shot Storyboard Wardrobe
// 6 distinct visual role identities (Ban #10: zero generic lookalike actors)
import type { RiggedPalette } from '../../engine/chars_rigged';

export type CastId = 'lawyer' | 'manager' | 'mover' | 'police' | 'warren' | 'judge';

export const PALETTES: Record<CastId, RiggedPalette> = {
  lawyer: {
    skin: '#ecc2a0',
    shirt: '#1e293b',
    pants: '#111827',
    shoes: '#0f172a',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  manager: {
    skin: '#f0c8a8',
    shirt: '#27272a',
    pants: '#18181b',
    shoes: '#141418',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  mover: {
    skin: '#dfb18c',
    shirt: '#2563eb',
    pants: '#1e3a8a',
    shoes: '#1c1917',
    shirtFabric: 'cotton',
    pantsFabric: 'denim',
  },
  police: {
    skin: '#e5b995',
    shirt: '#172a4a',
    pants: '#0f172a',
    shoes: '#0f1014',
    shirtFabric: 'cotton',
    pantsFabric: 'wool',
  },
  warren: {
    skin: '#edc4a2',
    shirt: '#eab308',
    pants: '#334155',
    shoes: '#3b2b20',
    shirtFabric: 'cotton',
    pantsFabric: 'cotton',
  },
  judge: {
    skin: '#e8bfa0',
    shirt: '#111827',
    pants: '#0f172a',
    shoes: '#0e0e12',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
};
