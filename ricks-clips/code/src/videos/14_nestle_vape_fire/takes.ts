// v5.0 gate-safe fallback takes (live camera is driven by <SplineCamera /> in set.tsx).
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  desk: [[0, 1.15, 0.1], [1.4, 0.9, 0.8]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'factory floor alarm halting conveyor with Rs.27L hook badge', keys: [K(R.hook ?? 0, 'prop:desk', 'MS', 14, 8, 40, { push: 1.04 })] },
  { name: 'judge_quote', why: 'elevated UK tribunal judge gavel slam verdict', keys: [K(R.judge_quote ?? 61.12, 'prop:desk', 'MCU', -12, 8, 38, { push: 1.05 })] },
  { name: 'payoff', why: 'calm factory floor payoff with open blank rulebook', keys: [K(R.payoff ?? 83.64, 'prop:desk', 'FS', 8, 12, 42, { push: 1.04 })] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
