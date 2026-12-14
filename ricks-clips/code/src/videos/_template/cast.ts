// TEMPLATE custom story cast: every new story registers its own matte-vinyl 3D characters here.
import {registerStoryCast} from '../../engine/chars/charparts';

export const STORY_CAST = {
  protagonist: {
    skin: '#b87f58',
    hair: '#1e1612',
    hairStyle: 'parted' as const,
    outfit: 'kurta' as const,
    primaryColor: '#e09f3e',
    pantsColor: '#e8decb',
    accentColor: '#7a3b22',
    glasses: true,
    mustache: true,
    propAccent: '#c4322a',
  },
  official: {
    skin: '#c4916a',
    hair: '#2a2220',
    hairStyle: 'turban' as const,
    hatCol: '#2f5e6e',
    hatBand: '#e5a93c',
    outfit: 'uniform' as const,
    primaryColor: '#364558',
    accentColor: '#e5a93c',
    mustache: true,
    wide: 1.08,
  },
};

registerStoryCast(STORY_CAST);
