// v3.0 Takes for 08_bank_foreclosure: Gate-safe fallback anchors (real camera driven by live-tracking <SplineCamera />).
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  counter: [[0, 1.15, -0.6], [2.2, 1.1, 0.8]],
  desk: [[-2.6, 1.0, -0.2], [1.4, 0.9, 0.8]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'hook orbit pullback on lawyer & mover raid', keys: [K(R.hook, 'prop:counter', 'MS', 14, 10, 38, { push: 1.04 })] },
  { name: 'bridge', why: 'macro reaction on panicked manager', keys: [K(R.bridge, 'prop:counter', 'MCU', -10, 6, 35, { push: 1.04 })] },
  { name: 'setup', why: 'high wide establishing cash home vs foreclosure notice', keys: [K(R.setup, 'prop:desk', 'FS', 16, 12, 42, { push: 1.03 })] },
  { name: 'quote_mgr1', why: 'OTS push-in on laughing bank manager', keys: [K(R.quote_mgr1, 'prop:counter', 'MCU', -14, 6, 35, { push: 1.05 })] },
  { name: 'xray_wait', why: 'calm in-world 3D ledger hold across 5 unpaid months', keys: [K(R.xray_wait, 'prop:counter', 'MS', 8, 8, 38, { push: 1.03 })] },
  { name: 'twist_raid', why: 'dynamic crane pullback as lawyer & mover enter', keys: [K(R.twist_raid, 'prop:counter', 'FS', 18, 12, 40, { push: 1.05 })] },
  { name: 'quote_lawyer', why: 'OTS push-in on lawyer slamming seizure order', keys: [K(R.quote_lawyer, 'prop:counter', 'MCU', 14, 6, 34, { push: 1.05 })] },
  { name: 'quote_mgr2', why: 'urgent push-in on manager yelling stop', keys: [K(R.quote_mgr2, 'prop:counter', 'MCU', -14, 6, 34, { push: 1.05 })] },
  { name: 'ending', why: 'calm karmic pullback with $5,772 paid cheque', keys: [K(R.ending, 'prop:counter', 'FS', 10, 10, 42, { push: 1.04 })] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
