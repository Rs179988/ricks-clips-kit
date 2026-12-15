// 06_shed_restaurant v2.1 Cast: Dynamic PBR palettes for RiggedActor (Oobah, Posh Critic, VIP Guest, Friend/Waiter).
import type {RiggedPalette} from '../../engine/chars_rigged';

export const PALETTES: Record<'oobah' | 'critic' | 'vip1' | 'friend', RiggedPalette> = {
  oobah: {
    skin: '#e8bf9e',
    shirt: '#c87f35',
    pants: '#283447',
    shoes: '#221c19',
    shirtFabric: 'cotton',
    pantsFabric: 'denim',
  },
  critic: {
    skin: '#efd0b6',
    shirt: '#20283b',
    pants: '#1a202e',
    shoes: '#161414',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  vip1: {
    skin: '#ecc7aa',
    shirt: '#1f5948',
    pants: '#1a362e',
    shoes: '#1a1818',
    shirtFabric: 'wool',
    pantsFabric: 'wool',
  },
  friend: {
    skin: '#deb08e',
    shirt: '#346670',
    pants: '#3b372e',
    shoes: '#1f1d1b',
    shirtFabric: 'knit',
    pantsFabric: 'denim',
  },
};
