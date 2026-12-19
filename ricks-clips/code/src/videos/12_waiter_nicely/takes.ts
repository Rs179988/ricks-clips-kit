// v3.0 TEMPLATE takes: Gate-safe fallback anchors (real camera is driven by live-tracking <SplineCamera /> in set.tsx).
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  desk: [[0, 1.15, 0.1], [1.4, 0.9, 0.8]],
};

export const TAKES: Take[] = [
  { name: 'intro', why: 'live-tracking spline opener inside 360 WorldShell', keys: [K(R.intro ?? 0, 'prop:desk', 'MS', 12, 8, 38, { push: 1.04 })] },
  { name: 'quote', why: 'OTS push-in on speaking staff', keys: [K(R.quote ?? 3, 'prop:desk', 'MCU', -12, 6, 36, { push: 1.05 })] },
  { name: 'ending', why: 'calm karmic crane pull-back', keys: [K(R.ending ?? 6, 'prop:desk', 'FS', 8, 12, 42, { push: 1.04 })] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
