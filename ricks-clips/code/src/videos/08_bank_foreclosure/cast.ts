// v3.1 Cast for 08_bank_foreclosure (Warren Nyerges vs. Bank of America, 2011)
// 6 distinct visual role identities (Ban #10: zero generic lookalike actors)
import type { RiggedPalette } from '../../engine/chars_rigged';

export type CastId = 'lawyer' | 'manager' | 'mover' | 'police' | 'warren' | 'judge';

export const PALETTES: Record<CastId, RiggedPalette> = {
  lawyer: {
    skin: '#ecc2a0',
    shirt: '#1f355c',
    pants: '#171c26',
    shoes: '#161414',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  manager: {
    skin: '#f0c8a8',
    shirt: '#5e232c',
    pants: '#1a1d24',
    shoes: '#141418',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  mover: {
    skin: '#dfb18c',
    shirt: '#e06d1b',
    pants: '#283142',
    shoes: '#1c1917',
    shirtFabric: 'cotton',
    pantsFabric: 'denim',
  },
  police: {
    skin: '#e5b995',
    shirt: '#172a4a',
    pants: '#111b2e',
    shoes: '#0f1014',
    shirtFabric: 'cotton',
    pantsFabric: 'wool',
  },
  warren: {
    skin: '#edc4a2',
    shirt: '#2a7a62',
    pants: '#b59d7a',
    shoes: '#3b2b20',
    shirtFabric: 'cotton',
    pantsFabric: 'cotton',
  },
  judge: {
    skin: '#e8bfa0',
    shirt: '#18181f',
    pants: '#111116',
    shoes: '#0e0e12',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
};
