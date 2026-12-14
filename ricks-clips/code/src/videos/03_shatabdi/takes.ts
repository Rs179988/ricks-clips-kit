// CAMERA TAKES — 03_shatabdi: subject-driven framing, smooth pushes/arcs, zero clipping/occlusion.
import {SHOT_REAL as R, T} from '../../engine/core/clock';
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {
  ACQ_BOARD, CAL_COURT, CAL_FIELD, CAL_INT, COURT_EXT, DESK, DESK_H,
  MILESTONE, MONEY_L, MONEY_R, STATION_BOARD, TRACK_Z, TRAIN_STOP_X,
} from './shatabdiData';

const t = T;
const [dx, , dz] = DESK;
const COURT_CX = (COURT_EXT.x0 + COURT_EXT.x1) / 2;

export const PROPS: Props = {
  trainHero: [[TRAIN_STOP_X + 0.5, 1.5, TRACK_Z + 1.0], [3.2, 1.4, 1.2]],
  seizedSign: [[TRAIN_STOP_X + 0.35, 1.62, TRACK_Z + 1.38], [1.35, 0.92, 0.2]],
  stationBoard: [[STATION_BOARD[0], 1.68, STATION_BOARD[2]], [1.4, 0.55, 0.2]],
  calField: [[CAL_FIELD[0], CAL_FIELD[1], CAL_FIELD[2]], [0.5, 0.65, 0.2]],
  milestone: [[MILESTONE[0], 0.5, MILESTONE[2]], [0.45, 0.55, 0.25]],
  acqBoard: [[ACQ_BOARD[0], 1.45, ACQ_BOARD[2]], [1.1, 0.65, 0.2]],
  moneyL: [[MONEY_L[0], 0.55, MONEY_L[2]], [0.7, 0.65, 0.35]],
  moneyR: [[MONEY_R[0], 1.0, MONEY_R[2]], [0.8, 1.0, 0.35]],
  courtSign: [[COURT_CX, 4.4, 0.2], [3.5, 1.4, 0.4]],
  calCourt: [[CAL_COURT[0], CAL_COURT[1], CAL_COURT[2]], [0.55, 0.72, 0.2]],
  calInt: [[CAL_INT[0], CAL_INT[1], CAL_INT[2]], [0.5, 0.65, 0.2]],
  deskPaper: [[dx, DESK_H + 0.1, dz + 0.05], [0.55, 0.12, 0.65]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Hero opener on Ludhiana platform: Sampuran lifts court warrant -> reveals Shatabdi Express -> red ZABT banner pops',
    keys: [
      K(R.hook, 'lalbihari', 'MS', -10, 4, 38, {push: 1.05}),
      K(t('hook', 'poori') - 0.1, ['lalbihari', 'prop:trainHero'], 'FS', -8, 6, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
      K(t('hook', 'zabt') - 0.15, ['lalbihari', 'prop:seizedSign'], 'MS', 6, 5, 38, {move: 'arc', lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'land',
    why: '2007 Punjab Katana Gaon field -> Railway officer plants acquisition board on his land',
    keys: [
      K(R.land, 'prop:calField', 'MCU', -4, 3, 36, {push: 1.05}),
      K(t('land', 'Punjab') - 0.1, ['lalbihari', 'prop:milestone'], 'FS', 8, 6, 40, {move: 'dolly', lead: 0.15, dur: 0.85, push: 1.03}),
      K(t('land', 'Indian') - 0.1, ['lalbihari', 'babu', 'prop:acqBoard'], 'FS', -6, 7, 40, {move: 'arc', lead: 0.15, dur: 0.8, push: 1.04}),
    ],
  },
  {
    name: 'money',
    why: '₹42 Lakh small bundle vs neighbor towering 3X Muaavza stack',
    keys: [
      K(R.money, ['lalbihari', 'prop:moneyL'], 'MS', -8, 7, 38, {push: 1.04}),
      K(t('money', 'paas') - 0.1, ['prop:moneyL', 'prop:moneyR', 'gramin1'], 'WS', 6, 8, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.9, push: 1.03}),
      K(t('money', 'teen') - 0.1, ['prop:moneyR', 'gramin1'], 'MS', 10, 6, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'laugh',
    why: 'Village chaupal: locals scoff "Railway se kaun ladega?" while Sampuran stands resolute',
    keys: [
      K(R.laugh, ['lalbihari', 'gramin2', 'gramin6'], 'FS', -6, 6, 40, {push: 1.04}),
      K(t('laugh', 'Railway') - 0.1, 'lalbihari', 'MCU', 12, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.65, push: 1.06}),
    ],
  },
  {
    name: 'court',
    why: 'District Court Ludhiana exterior: Sampuran walks in 2012, fights 3 years',
    keys: [
      K(R.court, ['lalbihari', 'prop:courtSign'], 'WS', -8, 6, 42, {push: 1.04, track: 14}),
      K(t('court', '2012') - 0.1, ['lalbihari', 'prop:calCourt'], 'FS', 10, 6, 40, {move: 'arc', lead: 0.15, dur: 0.85, push: 1.04}),
      K(t('court', 'teen') - 0.1, 'lalbihari', 'MS', 4, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.65, push: 1.05}),
    ],
  },
  {
    name: 'order',
    why: '2015 Courtroom: Judge orders Railways to pay ₹1.05 Cr immediately',
    keys: [
      K(R.order, 'prop:calInt', 'MCU', -6, 3, 36, {push: 1.05}),
      K(t('order', 'order') - 0.1, ['preacher', 'lalbihari', 'babu'], 'FS', 0, 8, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
      K(t('order', '1.05') - 0.1, ['preacher', 'prop:deskPaper'], 'MS', -16, 22, 36, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.05}),
    ],
  },
  {
    name: 'wait',
    why: 'Railway office waiting: years tick 2015 -> 2016 -> 2017, file stamped PENDING',
    keys: [
      K(R.wait, ['lalbihari', 'babu', 'prop:calInt'], 'FS', 10, 7, 40, {push: 1.03}),
      K(t('wait', 'Railways') - 0.1, ['babu', 'prop:deskPaper'], 'MS', -28, 12, 36, {move: 'arc', lead: 0.15, dur: 0.75, push: 1.04}),
      K(t('wait', 'nahi') - 0.15, ['babu', 'prop:deskPaper'], 'MS', -18, 22, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'sabr',
    why: 'March 2017 Courtroom: calendar reveal -> Judge loses patience',
    keys: [
      K(R.sabr, 'prop:calInt', 'MCU', -6, 3, 36, {push: 1.05}),
      K(t('sabr', 'judge') - 0.1, 'preacher', 'MCU', 8, 5, 34, {move: 'dolly', lead: 0.15, dur: 0.65, push: 1.07}),
    ],
  },
  {
    name: 'warrant',
    why: 'Judge issues 20-coach Swarna Shatabdi Express attachment warrant; Railway officer in shock',
    keys: [
      K(R.warrant, ['preacher', 'babu'], 'FS', -8, 8, 40, {push: 1.04}),
      K(t('warrant', 'Swarna') - 0.1, ['preacher', 'prop:deskPaper'], 'MS', -14, 22, 36, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.05}),
      K(t('warrant', 'warrant') - 0.1, 'babu', 'MCU', -14, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.55, push: 1.06}),
    ],
  },
  {
    name: 'platform',
    why: 'Swarna Shatabdi glides into Ludhiana Junction and stops; Sampuran marches in with court warrant',
    keys: [
      K(R.platform, ['prop:stationBoard', 'prop:trainHero'], 'WS', -8, 6, 42, {push: 1.03}),
      K(t('platform', 'Sampuran') - 0.1, ['lalbihari', 'prop:trainHero'], 'FS', 8, 6, 40, {move: 'dolly', lead: 0.15, dur: 0.85, track: 14, push: 1.04}),
      K(t('platform', 'pahunch') - 0.1, ['lalbihari', 'prop:seizedSign'], 'MS', 4, 5, 38, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    ],
  },
  {
    name: 'owner',
    why: 'Hero Beat: Farmer stands tall as legal owner of the entire Shatabdi Express',
    keys: [
      K(R.owner, ['lalbihari', 'prop:seizedSign'], 'MS', -10, 4, 38, {push: 1.05}),
      K(t('owner', 'kaanooni') - 0.1, 'lalbihari', 'MCU', 6, 3, 34, {move: 'arc', lead: 0.15, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'shock',
    why: 'Railway officers panic; platform passengers stare in disbelief',
    keys: [
      K(R.shock, ['babu', 'cop'], 'MS', -10, 5, 38, {push: 1.05}),
      K(t('shock', 'yaatri') - 0.1, ['patni', 'gramin4'], 'MS', 12, 5, 38, {move: 'arc', lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'twist',
    why: 'Dramatic close-in on Sampuran weighing whether to halt the train',
    keys: [
      K(R.twist, 'lalbihari', 'MCU', -6, 3, 36, {push: 1.06}),
      K(t('twist', 'Sampuran') - 0.1, ['lalbihari', 'patni'], 'FS', 10, 5, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
    ],
  },
  {
    name: 'letgo',
    why: 'Noble climax: Sampuran waves train driver onward; passengers cheer as Shatabdi departs',
    keys: [
      K(R.letgo, ['lalbihari', 'man'], 'MS', -8, 5, 38, {push: 1.04}),
      K(t('letgo', 'jao,') - 0.1, ['patni', 'lalbihari', 'man'], 'FS', 6, 6, 40, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.85, push: 1.03}),
    ],
  },
  {
    name: 'rush',
    why: 'Railway officers sprint breathlessly back to District Court steps',
    keys: [
      K(R.rush, ['babu', 'cop', 'prop:courtSign'], 'WS', -10, 6, 42, {push: 1.04, track: 14}),
      K(t('rush', 'train') - 0.1, ['babu', 'cop'], 'MS', 8, 5, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05}),
    ],
  },
  {
    name: 'end',
    why: 'Heroic finale: Sampuran beside Ludhiana Junction sign addressing camera directly',
    keys: [
      K(R.end, ['prop:stationBoard', 'lalbihari'], 'FS', -8, 5, 40, {push: 1.04}),
      K(t('end', 'akela') - 0.1, 'lalbihari', 'MCU', 0, 3, 34, {move: 'dolly', lead: 0.2, dur: 0.85, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('hook', 'zabt'), a: 0.55, z: 0.012},
  {t: T('sabr', 'toot'), a: 0.6, z: 0.012},
  {t: T('warrant', 'zabt'), a: 0.5, z: 0.01},
  {t: T('platform', 'pahunch'), a: 0.45, z: 0.01},
];

export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
