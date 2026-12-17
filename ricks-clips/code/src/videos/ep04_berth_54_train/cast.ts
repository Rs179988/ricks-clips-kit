// v4.0 Cast for ep04_berth_54_train — 2 distinct visual role identities (Passenger Ishan + Indian Railways TTE)
import type { RiggedPalette } from '../../engine/chars_rigged';

export type CastId = 'ishan' | 'tte';

export const PALETTES: Record<CastId, RiggedPalette> = {
  ishan: {
    skin: '#d99b6e',
    shirt: '#f97316', // Warm saffron-orange hoodie/shirt — pops against cool blue AC 2-Tier coach
    pants: '#1e293b',
    shoes: '#0f172a',
    shirtFabric: 'cotton',
    pantsFabric: 'cotton',
  },
  tte: {
    skin: '#cfa07a',
    shirt: '#111827', // Classic Indian Railways TTE black coat
    pants: '#1e293b',
    shoes: '#09090b',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
};
