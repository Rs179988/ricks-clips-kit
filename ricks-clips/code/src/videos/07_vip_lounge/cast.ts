// 07_vip_lounge v2.1 Cast: Dynamic PBR palettes for RiggedActor (Zhang, Female Airline Manager, 2nd Staff).
import type {RiggedPalette} from '../../engine/chars_rigged';

export const PALETTES: Record<'zhang' | 'manager' | 'staff2', RiggedPalette> = {
  zhang: {
    skin: '#ebc19d',
    shirt: '#23344f',
    pants: '#1c212c',
    shoes: '#1a1615',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  manager: {
    skin: '#f0c7a8',
    shirt: '#1d325c',
    pants: '#192238',
    shoes: '#18181f',
    shirtFabric: 'cotton',
    pantsFabric: 'wool',
  },
  staff2: {
    skin: '#e6ba96',
    shirt: '#263c69',
    pants: '#1c2438',
    shoes: '#1a1a22',
    shirtFabric: 'cotton',
    pantsFabric: 'wool',
  },
};
