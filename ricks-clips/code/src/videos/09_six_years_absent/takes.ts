// v4.0 Takes for 09_six_years_absent: Gate-safe fallback anchors (real camera driven by live-tracking <SplineCamera />).
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  podium: [[0, 1.15, -0.6], [2.2, 1.1, 0.8]],
  desk: [[-2.0, 1.0, -0.2], [1.4, 0.9, 0.8]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'hook orbit pullback on Best Employee award vs 6 years absent', keys: [K(R.hook, 'prop:podium', 'MS', 14, 10, 38, { push: 1.04 })] },
  { name: 'setup', why: 'macro desk on fake ID crossed out vs file confusion folder', keys: [K(R.setup, 'prop:desk', 'MCU', -10, 6, 36, { push: 1.04 })] },
  { name: 'plant', why: 'high wide of Joaquin arriving at empty water plant desk', keys: [K(R.plant, 'prop:desk', 'FS', 16, 12, 42, { push: 1.03 })] },
  { name: 'crack', why: 'in-world 3D split-desk diagram of Water Board vs City Hall crack', keys: [K(R.crack, 'prop:desk', 'MS', 8, 8, 40, { push: 1.03 })] },
  { name: 'home', why: 'warm home living room with 3-calendar flip, cash stacks & Joaquin OTS', keys: [K(R.home, 'prop:desk', 'MCU', -14, 6, 36, { push: 1.04 })] },
  { name: 'stage', why: 'City Hall stage with Mayor praising loyal officer', keys: [K(R.stage, 'prop:podium', 'MCU', 14, 6, 35, { push: 1.05 })] },
  { name: 'reveal', why: 'twist pullback as Mayor opens zero-attendance record', keys: [K(R.reveal, 'prop:podium', 'MCU', -14, 6, 35, { push: 1.05 })] },
  { name: 'ending', why: 'calm karmic pullback with Joaquin chilling beside 6 years salary', keys: [K(R.ending, 'prop:desk', 'FS', 10, 10, 42, { push: 1.04 })] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
