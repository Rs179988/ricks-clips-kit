// v4.0 Cast for 10_lottery_math — Jerry Selbee & State Investigator
import type { RiggedPalette } from '../../engine/chars_rigged';

export type CastId = 'jerry' | 'investigator';

export const PALETTES: Record<CastId, RiggedPalette> = {
  jerry: {
    skin: '#f0c4a0',
    shirt: '#92400e',
    pants: '#334155',
    shoes: '#3b2b20',
    shirtFabric: 'cotton',
    pantsFabric: 'cotton',
  },
  investigator: {
    skin: '#ecc2a0',
    shirt: '#1e293b',
    pants: '#0f172a',
    shoes: '#0f172a',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
};
