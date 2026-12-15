// 07_vip_lounge v2.1 takes: gate-safe fallback anchors (real camera is driven by word-locked <SplineCamera /> in set.tsx).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  desk: [[0, 1.15, -1.65], [1.3, 0.9, 0.6]],
  sofa: [[2.45, 1.0, 0.25], [1.1, 0.85, 0.8]],
  lounge: [[0, 1.35, -0.4], [2.4, 1.2, 1.8]],
  counter: [[0, 1.9, -1.7], [1.2, 0.8, 0.5]],
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'ticket macro to VIP lounge orbit reveal', keys: [K(R.hook, 'prop:desk', 'MS', 14, 8, 38, {push: 1.04})]},
  {name: 'setup', why: 'high wide context across 360 VIP lounge', keys: [K(R.setup, 'prop:lounge', 'FS', -18, 18, 42, {push: 1.04})]},
  {name: 'lounge', why: '3/4 orbit onto Zhang seated on sofa with steaming noodles', keys: [K(R.lounge, 'prop:sofa', 'MS', -16, 10, 38, {push: 1.05})]},
  {name: 'trick', why: 'sofa dining to check-in counter shift routine', keys: [K(R.trick, 'prop:lounge', 'MS', 12, 10, 40, {push: 1.04})]},
  {name: 'quote1', why: '2-shot to 3/4 OTS on Female Manager smiling', keys: [K(R.quote1, 'prop:desk', 'MS', -14, 6, 36, {push: 1.05})]},
  {name: 'cutaway_loophole', why: 'in-world 3D loophole counter above check-in desk', keys: [K(R.cutaway_loophole, 'prop:counter', 'MS', 0, 5, 36, {push: 1.04})]},
  {name: 'loop300', why: 'in-world counter climbing to 300x inside lounge', keys: [K(R.loop300, 'prop:counter', 'MS', 12, 8, 38, {push: 1.05})]},
  {name: 'caught', why: 'red alert at airline desk monitor', keys: [K(R.caught, 'prop:desk', 'MS', -12, 6, 36, {push: 1.06})]},
  {name: 'quote2', why: '3/4 OTS push-in on shocked Female Manager', keys: [K(R.quote2, 'prop:desk', 'MS', 14, 5, 34, {push: 1.06})]},
  {name: 'confront', why: '2nd airline staff rushing into VIP lounge', keys: [K(R.confront, 'prop:lounge', 'FS', -14, 10, 40, {push: 1.05})]},
  {name: 'twist', why: 'macro CU on ticket fine print then Zhang calm reveal', keys: [K(R.twist, 'prop:lounge', 'MS', 10, 6, 36, {push: 1.05})]},
  {name: 'quote3', why: 'calm deadpan MCU on Zhang demanding full refund', keys: [K(R.quote3, 'prop:lounge', 'MS', -10, 5, 34, {push: 1.04})]},
  {name: 'settle', why: 'defeated staff and Zhang refund payoff', keys: [K(R.settle, 'prop:lounge', 'FS', 12, 10, 40, {push: 1.04})]},
  {name: 'receipt', why: 'calm crane pull-back karmic ending', keys: [K(R.receipt, 'prop:lounge', 'FS', -8, 14, 42, {push: 1.04})]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
