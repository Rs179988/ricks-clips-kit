// 06_shed_restaurant v2.1 takes: gate-safe fallback anchors (real camera is driven by word-locked <SplineCamera /> in set.tsx).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  shed: [[0, 1.35, -1.55], [1.4, 1.1, 0.5]],
  table: [[0, 1.05, -0.55], [1.1, 0.85, 0.6]],
  yard: [[0, 1.35, -0.8], [2.4, 1.2, 1.8]],
  micro: [[-2.15, 1.05, -0.85], [0.9, 0.8, 0.5]],
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'shed sign macro to 360 backyard orbit reveal', keys: [K(R.hook, 'prop:shed', 'MS', 14, 8, 38, {push: 1.04})]},
  {name: 'south_london', why: 'high wide context across South London backyard', keys: [K(R.south_london, 'prop:yard', 'FS', -16, 16, 42, {push: 1.04})]},
  {name: 'fake_reviews_past', why: '3/4 angle on Oobah typing fake reviews at laptop', keys: [K(R.fake_reviews_past, 'prop:table', 'MS', 14, 8, 36, {push: 1.05})]},
  {name: 'idea', why: '3/4 orbit on Oobah eureka moment', keys: [K(R.idea, 'prop:table', 'MS', -12, 7, 36, {push: 1.05})]},
  {name: 'listing', why: '3/4 two-shot of Oobah and friend listing on TripAdvisor', keys: [K(R.listing, 'prop:yard', 'FS', 12, 9, 40, {push: 1.04})]},
  {name: 'moods_menu', why: '3/4 contrast of cheeky Oobah and intrigued VIP guest', keys: [K(R.moods_menu, 'prop:yard', 'FS', -12, 9, 40, {push: 1.04})]},
  {name: 'cutaway_fake_food', why: 'in-world macro hold over physical fake food props on table', keys: [K(R.cutaway_fake_food, 'prop:table', 'MS', 0, 6, 36, {push: 1.04})]},
  {name: 'five_star_photos', why: '3/4 shot of Oobah snapping fake-food photos', keys: [K(R.five_star_photos, 'prop:table', 'MS', 12, 8, 38, {push: 1.05})]},
  {name: 'climbing_ranks', why: '3/4 orbit watching in-world rank climb past 18000', keys: [K(R.climbing_ranks, 'prop:table', 'MS', -12, 8, 38, {push: 1.05})]},
  {name: 'rank_one', why: '3/4 hero reveal of #1 London rank on in-world laptop display', keys: [K(R.rank_one, 'prop:shed', 'MS', 10, 8, 38, {push: 1.05})]},
  {name: 'phones_ringing', why: '3/4 shot of critic and VIP calling for reservations', keys: [K(R.phones_ringing, 'prop:yard', 'FS', -12, 8, 40, {push: 1.05})]},
  {name: 'critic_plea', why: '3/4 OTS push-in on desperate speaking critic', keys: [K(R.critic_plea, 'prop:yard', 'MS', 14, 5, 34, {push: 1.06})]},
  {name: 'opening_night', why: 'warm candlelit 360 backyard opening night reveal', keys: [K(R.opening_night, 'prop:yard', 'FS', -10, 12, 42, {push: 1.04})]},
  {name: 'backstage_plan', why: '3/4 OTS on smirking Oobah beside backstage microwave', keys: [K(R.backstage_plan, 'prop:micro', 'MS', 12, 6, 34, {push: 1.06})]},
  {name: 'fancy_plating', why: 'glide following waiter carrying cloche to candlelit table', keys: [K(R.fancy_plating, 'prop:table', 'MS', -12, 8, 38, {push: 1.05})]},
  {name: 'critic_taste', why: 'calm 3/4 MCU on seated critic praising luxury taste', keys: [K(R.critic_taste, 'prop:table', 'MS', 10, 5, 34, {push: 1.05})]},
  {name: 'guests_leave', why: '3/4 wide of delighted VIP guests waving goodbye', keys: [K(R.guests_leave, 'prop:yard', 'FS', -10, 8, 40, {push: 1.04})]},
  {name: 'mirror_end', why: 'karmic calm crane pull-back across 360 backyard shed', keys: [K(R.mirror_end, 'prop:yard', 'FS', 8, 14, 42, {push: 1.04})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
