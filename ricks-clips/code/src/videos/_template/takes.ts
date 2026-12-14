// TEMPLATE camera: one continuous take per beat; keys name custom cast + props on the 6m diorama.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};
export const TAKES: Take[] = [
  {
    name: 'intro',
    why: 'custom cast flanking the desk + EvidenceSlam3D plaque on the diorama plinth',
    keys: [
      K(R.intro, ['protagonist', 'official'], 'FS', 12, 12, 44, {push: 1.04}),
      K(T('intro', 'test'), ['protagonist', 'official'], 'FS', -8, 10, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'wave',
    why: 'cut: closer expressive gesture on protagonist',
    keys: [K(R.wave, 'arms:protagonist', 'MCU', 14, 4, 40, {push: 1.05})],
  },
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
