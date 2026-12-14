// TEMPLATE camera: FS diorama opener -> MCU on speaking character quote -> dark-radial CutawayStage explainer.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  cutaway: [[0, 1.45, -0.55], [0.75, 0.65, 0.45]],
};
export const TAKES: Take[] = [
  {
    name: 'intro',
    why: 'custom cast flanking the desk + EvidenceSlam3D plaque on the diorama plinth',
    keys: [
      K(R.intro, ['protagonist', 'official'], 'FS', 12, 12, 44, {push: 1.04}),
    ],
  },
  {
    name: 'quote',
    why: 'cut into MCU on speaking antagonist during interjection line',
    keys: [
      K(R.quote, 'official', 'MCU', -12, 4, 38, {push: 1.06}),
    ],
  },
  {
    name: 'cutaway',
    why: 'cut into dark-radial CutawayStage diagram breakdown',
    keys: [
      K(R.cutaway, 'prop:cutaway', 'MS', 0, 3, 40, {push: 1.05}),
    ],
  },
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
