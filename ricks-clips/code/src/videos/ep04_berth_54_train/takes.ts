// v4.0 Takes for ep04_berth_54_train — Gate-safe fallback anchors (real camera driven by live <SplineCamera />)
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  coach: [[0, 1.2, -0.4], [2.4, 1.4, 1.2]],
  screen: [[0, 1.2, -0.3], [1.6, 1.1, 0.6]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'hook reveal of confirmed Berth 54 ticket inside 52-berth Coach A1', keys: [K(R.hook, 'prop:coach', 'MS', 12, 8, 40, { push: 1.04 })] },
  { name: 'platform', why: 'Varanasi City night platform at 10:45 PM with Train 15132 exterior', keys: [K(R.platform, 'prop:coach', 'FS', 16, 10, 42, { push: 1.03 })] },
  { name: 'counting', why: 'inside Coach A1 counting berths 50, 51, 52 straight into a dead-end wall', keys: [K(R.counting, 'prop:coach', 'MS', 8, 8, 40, { push: 1.04 })] },
  { name: 'ticket_check', why: 'macro 3D phone closeup verifying CNF / A1 / 54 / SU confirmed ticket', keys: [K(R.ticket_check, 'prop:screen', 'MCU', -8, 5, 36, { push: 1.04 })] },
  { name: 'glitch', why: 'split 3D diagram of IRCTC Server (54 berths) vs physical coach (52 berths)', keys: [K(R.glitch, 'prop:screen', 'MS', 6, 8, 42, { push: 1.03 })] },
  { name: 'viral_x', why: 'Ishan posting on X with floating viral roast replies inside Coach A1', keys: [K(R.viral_x, 'prop:coach', 'MCU', -12, 6, 38, { push: 1.04 })] },
  { name: 'apology', why: 'RailwaySeva apology card + 2 passengers affected + stressed official', keys: [K(R.apology, 'prop:screen', 'MCU', 12, 6, 38, { push: 1.04 })] },
  { name: 'tte_fix', why: 'TTE allotting alternate vacant berth to relieved Ishan in Coach A1', keys: [K(R.tte_fix, 'prop:coach', 'MS', -10, 6, 40, { push: 1.03 })] },
  { name: 'ending', why: 'ironic finale pullback: Ishan chilling beside Confirmed Ticket vs Missing Seat 54', keys: [K(R.ending, 'prop:coach', 'FS', 10, 8, 42, { push: 1.04 })] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
