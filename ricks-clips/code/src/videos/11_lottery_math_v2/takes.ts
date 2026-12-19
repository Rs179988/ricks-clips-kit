// Fallback takes for engine compatibility (live camera driven by stage.ts CAMERA_KEYFRAMES + <SplineCamera />).
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  counter: [[0, 1.0, 0.0], [1.6, 1.0, 0.8]],
  desk: [[0, 1.0, -0.2], [1.4, 0.9, 0.8]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'hook pullback', keys: [K(R.hook, 'prop:counter', 'MS', 14, 8, 38)] },
  { name: 'legal_hook', why: 'legal hook', keys: [K(R.legal_hook, 'prop:desk', 'MS', -14, 8, 38)] },
  { name: 'setup', why: 'store setup', keys: [K(R.setup, 'prop:counter', 'FS', 14, 8, 42)] },
  { name: 'brochure', why: 'brochure', keys: [K(R.brochure, 'prop:counter', 'MCU', -12, 6, 36)] },
  { name: 'rules', why: 'rules', keys: [K(R.rules, 'prop:desk', 'MCU', 8, 12, 36)] },
  { name: 'math', why: 'math xray', keys: [K(R.math, 'prop:desk', 'MS', -14, 8, 40)] },
  { name: 'loophole', why: 'loophole', keys: [K(R.loophole, 'prop:desk', 'MS', 14, 8, 40)] },
  { name: 'win1', why: 'win1', keys: [K(R.win1, 'prop:counter', 'MCU', -12, 10, 38)] },
  { name: 'win2', why: 'win2', keys: [K(R.win2, 'prop:counter', 'MCU', 12, 10, 38)] },
  { name: 'quote', why: 'quote', keys: [K(R.quote, 'prop:counter', 'MCU', -14, 6, 36)] },
  { name: 'grind', why: 'grind', keys: [K(R.grind, 'prop:desk', 'MS', 14, 10, 40)] },
  { name: 'bigwin', why: 'bigwin', keys: [K(R.bigwin, 'prop:counter', 'MS', -12, 8, 40)] },
  { name: 'audit', why: 'audit', keys: [K(R.audit, 'prop:desk', 'MS', 14, 10, 40)] },
  { name: 'verdict', why: 'verdict', keys: [K(R.verdict, 'prop:desk', 'MCU', 14, 6, 36)] },
  { name: 'ending', why: 'ending', keys: [K(R.ending, 'prop:counter', 'FS', -12, 10, 42)] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
