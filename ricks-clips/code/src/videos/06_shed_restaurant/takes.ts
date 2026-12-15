// 06_shed_restaurant camera: dynamic FS/MS/MCU framing across 18 shots + CutawayStage + speaker push-ins.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  cutaway: [[0, 1.42, -0.55], [0.78, 0.68, 0.45]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'FS reveal of Oobah, skeptic critic, South London garden shed & #1 London EvidenceSlam3D',
    keys: [
      K(R.hook, ['oobah', 'critic'], 'FS', 10, 10, 44, {push: 1.05}),
    ],
  },
  {
    name: 'south_london',
    why: 'MS on Oobah in front of his weathered South London backyard shed',
    keys: [
      K(R.south_london, 'oobah', 'MS', -12, 8, 40, {push: 1.06}),
    ],
  },
  {
    name: 'fake_reviews_past',
    why: 'MCU angle on Oobah plotting fake reviews at his laptop workbench',
    keys: [
      K(R.fake_reviews_past, 'oobah', 'MCU', 14, 6, 38, {push: 1.05}),
    ],
  },
  {
    name: 'idea',
    why: 'MS push-in on Oobah getting the eureka fake-restaurant idea',
    keys: [
      K(R.idea, 'oobah', 'MS', -8, 6, 40, {push: 1.07}),
    ],
  },
  {
    name: 'listing',
    why: 'FS two-shot of Oobah & friend listing The Shed at Dulwich on TripAdvisor',
    keys: [
      K(R.listing, ['oobah', 'friend'], 'FS', 12, 9, 44, {push: 1.05}),
    ],
  },
  {
    name: 'moods_menu',
    why: 'FS contrast of cheeky Oobah and intrigued VIP guest over moods-only menu',
    keys: [
      K(R.moods_menu, ['oobah', 'vip1'], 'FS', -12, 9, 44, {push: 1.05}),
    ],
  },
  {
    name: 'cutaway_fake_food',
    why: 'dark-radial CutawayStage explainer of shaving foam, dishwasher tablet & bare foot trick',
    keys: [
      K(R.cutaway_fake_food, 'prop:cutaway', 'MS', 0, 3, 40, {push: 1.06}),
    ],
  },
  {
    name: 'five_star_photos',
    why: 'FS celebration of Oobah & friend snapping 5-star fake food photos',
    keys: [
      K(R.five_star_photos, ['oobah', 'friend'], 'FS', 10, 8, 42, {push: 1.05}),
    ],
  },
  {
    name: 'climbing_ranks',
    why: 'FS low-energy rise as Oobah & friend watch ranks pass 18,000+ restaurants',
    keys: [
      K(R.climbing_ranks, ['oobah', 'friend'], 'FS', -10, 7, 42, {push: 1.06}),
    ],
  },
  {
    name: 'rank_one',
    why: 'MS hero frame on Oobah beneath the emerald RANK #1 EvidenceSlam3D plaque',
    keys: [
      K(R.rank_one, 'oobah', 'MS', 6, 8, 42, {push: 1.06}),
    ],
  },
  {
    name: 'phones_ringing',
    why: 'FS frantic reaction of London food critic & VIP guest chasing reservations',
    keys: [
      K(R.phones_ringing, ['critic', 'vip1'], 'FS', -10, 8, 44, {push: 1.05}),
    ],
  },
  {
    name: 'critic_plea',
    why: 'MCU push-in on manic speaking critic begging for a table (SPEAKER_SPANS #1)',
    keys: [
      K(R.critic_plea, 'critic', 'MCU', -10, 4, 38, {push: 1.07}),
    ],
  },
  {
    name: 'opening_night',
    why: 'FS candlelit opening night reveal with Oobah welcoming VIP guests',
    keys: [
      K(R.opening_night, ['oobah', 'vip1', 'vip2'], 'FS', 8, 10, 46, {push: 1.04}),
    ],
  },
  {
    name: 'backstage_plan',
    why: 'MCU push-in on smirking speaking Oobah ordering £1 frozen meals (SPEAKER_SPANS #2)',
    keys: [
      K(R.backstage_plan, 'oobah', 'MCU', 12, 5, 38, {push: 1.07}),
    ],
  },
  {
    name: 'fancy_plating',
    why: 'FS staging of waiter presenting £1 microwave meals on fancy plates',
    keys: [
      K(R.fancy_plating, ['waiter', 'oobah'], 'FS', -10, 9, 44, {push: 1.05}),
    ],
  },
  {
    name: 'critic_taste',
    why: 'MCU push-in on shocked speaking critic praising luxury taste (SPEAKER_SPANS #3)',
    keys: [
      K(R.critic_taste, 'critic', 'MCU', -8, 4, 38, {push: 1.07}),
    ],
  },
  {
    name: 'guests_leave',
    why: 'FS of delighted VIP guests waving goodbye after praising the shed',
    keys: [
      K(R.guests_leave, ['vip1', 'vip2'], 'FS', 10, 8, 44, {push: 1.05}),
    ],
  },
  {
    name: 'mirror_end',
    why: 'FS role-reversal mirror of Oobah smirking beside shocked critic under £1 FROZEN slam',
    keys: [
      K(R.mirror_end, ['oobah', 'critic'], 'FS', -8, 9, 44, {push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 6.0, a: 0.14, z: 0.08},
  {t: 58.0, a: 0.16, z: 0.09},
  {t: 99.67, a: 0.18, z: 0.10},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
