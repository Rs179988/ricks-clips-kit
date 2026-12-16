// v4.0 Cast for 09_six_years_absent — 2 distinct visual role identities
import type { RiggedPalette } from '../../engine/chars_rigged';

export type CastId = 'joaquin' | 'mayor';

export const PALETTES: Record<CastId, RiggedPalette> = {
  joaquin: {
    skin: '#e5a97c',
    shirt: '#eab308',
    pants: '#334155',
    shoes: '#3b2b20',
    shirtFabric: 'cotton',
    pantsFabric: 'cotton',
  },
  mayor: {
    skin: '#f0c8a8',
    shirt: '#1e293b',
    pants: '#0f172a',
    shoes: '#0f172a',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
};
