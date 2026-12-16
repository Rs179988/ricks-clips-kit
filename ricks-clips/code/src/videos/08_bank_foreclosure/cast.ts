// v3.0 Cast for 08_bank_foreclosure (Warren Nyerges vs. Bank of America, 2011)
import type { RiggedPalette } from '../../engine/chars_rigged';

export const PALETTES: Record<'lawyer' | 'manager' | 'mover', RiggedPalette> = {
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
    shirt: '#d97724',
    pants: '#283142',
    shoes: '#1c1917',
    shirtFabric: 'cotton',
    pantsFabric: 'denim',
  },
};
