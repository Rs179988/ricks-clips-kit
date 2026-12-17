// v4.0 Takes for 10_lottery_math: Gate-safe fallback anchors (real camera driven by <SplineCamera />).
import { K, type Take, type Kick, type Whip, type Flash, type Props } from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';

export const PROPS: Props = {
  counter: [[0, 1.15, 0], [1.8, 1.0, 0.8]],
  board: [[0, 1.5, -0.5], [2.0, 1.2, 0.8]],
};

export const TAKES: Take[] = [
  { name: 'hook', why: 'Jerry holding $26M 200 Crore winner board', keys: [K(R.hook, 'prop:counter', 'MS', 8, 8, 42, { push: 1.04 })] },
  { name: 'legal_hook', why: 'Investigator LEGAL stamp beside smiling Jerry', keys: [K(R.legal_hook, 'prop:counter', 'MCU', -10, 6, 40, { push: 1.04 })] },
  { name: 'setup', why: 'Jerry General Store exterior wide', keys: [K(R.setup, 'prop:counter', 'FS', 12, 10, 46, { push: 1.03 })] },
  { name: 'brochure', why: 'Jerry reading New Lottery brochure inside store', keys: [K(R.brochure, 'prop:counter', 'MCU', -8, 6, 40, { push: 1.04 })] },
  { name: 'rules', why: 'Macro close-up of $5,000,000 Lottery Rules paper', keys: [K(R.rules, 'prop:board', 'MCU', 0, 8, 40, { push: 1.04 })] },
  { name: 'math', why: 'In-world chalkboard X-ray: $1 = $1.12 expected value', keys: [K(R.math, 'prop:board', 'MS', 8, 6, 42, { push: 1.03 })] },
  { name: 'loophole', why: 'Lottery Company building with red LOOPHOLE stamp', keys: [K(R.loophole, 'prop:board', 'FS', 0, 10, 45, { push: 1.04 })] },
  { name: 'win1', why: 'Macro graphic: $3,600 tickets -> $6,300 won', keys: [K(R.win1, 'prop:counter', 'MCU', 0, 8, 40, { push: 1.04 })] },
  { name: 'win2', why: 'Macro graphic: $8,000 tickets -> $15,000+ won', keys: [K(R.win2, 'prop:counter', 'MCU', 0, 8, 40, { push: 1.04 })] },
  { name: 'quote', why: 'Jerry laughing: 6th-class ki math hai', keys: [K(R.quote, 'prop:counter', 'MCU', -10, 6, 38, { push: 1.04 })] },
  { name: 'grind', why: 'Jerry sorting mountains of tickets at kitchen table', keys: [K(R.grind, 'prop:counter', 'MS', 10, 10, 44, { push: 1.03 })] },
  { name: 'bigwin', why: 'Jerry cheering beside $26M 200 Crore total winnings', keys: [K(R.bigwin, 'prop:board', 'MS', -8, 8, 42, { push: 1.04 })] },
  { name: 'audit', why: 'State Investigator with clipboard facing Jerry', keys: [K(R.audit, 'prop:counter', 'MCU', 12, 6, 40, { push: 1.04 })] },
  { name: 'verdict', why: 'Investigator shocked: Tickets/Rules/Math all legal', keys: [K(R.verdict, 'prop:board', 'MCU', -10, 6, 40, { push: 1.04 })] },
  { name: 'ending', why: 'Lottery Closed sign while Jerry chills with cash', keys: [K(R.ending, 'prop:counter', 'FS', 8, 8, 44, { push: 1.03 })] },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
