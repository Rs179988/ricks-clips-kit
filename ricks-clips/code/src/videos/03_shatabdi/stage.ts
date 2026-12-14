// STAGE — 03_shatabdi (Sampuran Singh — Swarna Shatabdi Express, Ludhiana 2007-2017).
// Maps scene directly from shotAt(f).name so stage and camera cut on the exact same frame.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {ShatabdiFx} from './shatabdiSet';
import {
  ACQ_BOARD, BENCH, COURT_EXT, DESK, MILESTONE, MONEY_L, MONEY_R,
  STATION_BOARD, TRACK_Z, TRAIN_STOP_X,
} from './shatabdiData';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  fx: ShatabdiFx;
};

const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];

const BEAT_SCENE: Record<string, string> = {
  hook: 'hook',
  land: 'land',
  money: 'money',
  laugh: 'laugh',
  court: 'court',
  order: 'order',
  wait: 'wait',
  sabr: 'sabr',
  warrant: 'warrant',
  platform: 'platform',
  owner: 'owner',
  shock: 'shock',
  twist: 'twist',
  letgo: 'letgo',
  rush: 'rush',
  end: 'end',
};

const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name] ?? 'hook';

export function stage(f: number): Stage {
  const P: PersonP[] = [];
  const fx: ShatabdiFx = {trainVisible: false};
  const sc = sceneOf(f);
  const extra: string[] = [];

  const SS = (p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: 'lalbihari', p, ...seq(f, list), ...o});
  const [dx, , dz] = DESK;
  const COURT_CX = (COURT_EXT.x0 + COURT_EXT.x1) / 2;

  switch (sc) {
    case 'hook': {
      fx.trainVisible = true;
      fx.trainX = TRAIN_STOP_X;
      fx.seized = k01(f, w('hook', 'zabt') - 2, w('hook', 'zabt') + 10);
      const sp: V3 = [TRAIN_STOP_X + 0.6, 0, 1.55];
      SS(
        sp,
        [
          [0, 'present', 'proud'],
          [w('hook', 'uthaya') - 3, 'cheer', 'grin'],
          [w('hook', 'Shatabdi') - 3, 'point', 'proud'],
          [w('hook', 'zabt') - 2, 'proud', 'smug'],
        ],
        {gaze: f < w('hook', 'Shatabdi') ? 'cam' : [TRAIN_STOP_X + 0.35, 1.6, TRACK_Z + 1.3]},
      );
      fx.warrantHeld = [sp[0] + 0.48, 1.28 + 0.08 * Math.sin(f * 0.14), sp[2] + 0.12];
      break;
    }

    case 'land': {
      fx.calField = '2007';
      fx.acqBoard = k01(f, w('land', 'Indian') - 2, w('land', 'Railways') + 8);
      const ssP: V3 = [-33.6, 0, 2.75];
      SS(
        ssP,
        [
          [F(7.0), 'proud', 'happy'],
          [w('land', 'Indian') - 2, 'idle', 'surprised'],
          [w('land', 'zameen') - 2, 'shrug', 'worried'],
        ],
        {gaze: f < w('land', 'Indian') ? [MILESTONE[0], 0.8, MILESTONE[2]] : [ACQ_BOARD[0], 1.4, ACQ_BOARD[2]]},
      );
      const babuKeys: Key[] = [
        [F(7.0), -27.4, 1.55],
        [w('land', 'Indian'), -30.5, 1.55],
      ];
      const [bx, bz] = pathAt(babuKeys, f);
      const walking = f < w('land', 'Indian');
      P.push({
        who: 'babu',
        p: [bx, 0, bz],
        ...seq(f, [
          [F(7.0), 'walk', 'neutral'],
          [w('land', 'Indian'), 'point', 'smug'],
          [w('land', 'zameen'), 'cross', 'smug'],
        ]),
        gaze: walking ? undefined : [ACQ_BOARD[0], 1.3, ACQ_BOARD[2]],
      });
      break;
    }

    case 'money': {
      fx.money = k01(f, F(13.68) + 4, F(13.68) + 16);
      const ssP: V3 = [MONEY_L[0] - 1.25, 0, 2.45];
      SS(
        ssP,
        [
          [F(13.68), 'idle', 'worried'],
          [w('money', '42'), 'think', 'sad'],
          [w('money', 'paas') - 2, 'lookSide', 'surprised'],
          [w('money', 'teen') - 2, 'shrug', 'shock'],
        ],
        {gaze: f < w('money', 'paas') ? [MONEY_L[0], 0.7, MONEY_L[2]] : [MONEY_R[0], 1.3, MONEY_R[2]]},
      );
      P.push({
        who: 'gramin1',
        p: [MONEY_R[0] + 1.35, 0, 2.45],
        ...seq(f, [
          [F(13.68), 'idle', 'happy'],
          [w('money', 'teen') - 2, 'cheer', 'grin'],
        ]),
        gaze: [MONEY_R[0], 1.2, MONEY_R[2]],
      });
      break;
    }

    case 'laugh': {
      const ssP: V3 = [-19.4, 0, 2.65];
      SS(
        ssP,
        [
          [F(21.28), 'idle', 'angry'],
          [w('laugh', 'Railway') - 2, 'cross', 'angry'],
        ],
        {gaze: [-16.6, 1.3, 2.2]},
      );
      P.push({
        who: 'gramin2',
        p: [BENCH[0] - 0.35, 0, BENCH[2] + 0.15],
        sit: true,
        ...seq(f, [
          [F(21.28), 'talk', 'smirk'],
          [w('laugh', 'chhod'), 'shrug', 'smug'],
        ]),
        gaze: [ssP[0], 1.4, ssP[2]],
      });
      P.push({
        who: 'gramin6',
        p: [-15.2, 0, 2.55],
        ...seq(f, [
          [F(21.28), 'point', 'smirk'],
          [w('laugh', 'kaun'), 'talk', 'smug'],
        ]),
        gaze: [ssP[0], 1.4, ssP[2]],
      });
      break;
    }

    case 'court': {
      const yr = Math.min(2015, 2012 + Math.floor(k01(f, w('court', '2012'), w('court', 'lade')) * 3.4));
      fx.calCourt = String(yr);
      const keys: Key[] = [
        [F(25.04), COURT_CX - 3.6, 4.4],
        [w('court', 'gaye'), COURT_CX - 0.3, 2.3],
      ];
      const [x, z] = pathAt(keys, f);
      const walking = f < w('court', 'gaye');
      SS(
        [x, 0, z],
        [
          [F(25.04), 'walk', 'angry'],
          [w('court', 'gaye'), 'proud', 'proud'],
          [w('court', 'teen'), 'flex', 'proud'],
        ],
        walking ? {} : {gaze: 'cam'},
      );
      break;
    }

    case 'order': {
      fx.roomMode = 'court';
      fx.calInt = '2015';
      fx.fan = 1;
      fx.gavelSlam = k01(f, w('order', 'order') - 2, w('order', 'order') + 12);
      fx.orderPaper = k01(f, w('order', 'Railways') - 2, w('order', 'bakaya') + 8);
      P.push({
        who: 'preacher',
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(30.84), 'talk', 'neutral'],
          [w('order', 'order') - 3, 'point', 'angry'],
          [w('order', '1.05') - 2, 'proud', 'proud'],
        ]),
        gaze: [dx + 0.9, 1.4, dz + 1.2],
      });
      SS(
        [dx - 1.85, 0, dz + 1.35],
        [
          [F(30.84), 'idle', 'worried'],
          [w('order', 'order') + 2, 'cheer', 'happy'],
          [w('order', 'turant'), 'proud', 'grin'],
        ],
        {gaze: [dx, 1.4, dz - 0.5]},
      );
      P.push({
        who: 'babu',
        p: [dx + 1.65, 0, dz + 1.35],
        ...seq(f, [
          [F(30.84), 'cross', 'smug'],
          [w('order', '1.05') - 2, 'slump', 'worried'],
          [w('order', 'turant'), 'shrug', 'shock'],
        ]),
        gaze: [dx, 1.4, dz - 0.5],
      });
      break;
    }

    case 'wait': {
      fx.roomMode = 'rail';
      fx.fan = 1;
      const yr = f < w('wait', 'do') ? '2015' : f < w('wait', 'Railways') ? '2016' : '2017';
      fx.calInt = yr;
      fx.pendingStamp = k01(f, w('wait', 'poora') - 2, w('wait', 'nahi') + 8);
      P.push({
        who: 'babu',
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(38.4), 'cross', 'smug'],
          [w('wait', 'Railways'), 'shrug', 'smirk'],
          [w('wait', 'nahi'), 'cross', 'smug'],
        ]),
        gaze: [dx - 1.0, 1.4, dz + 1.25],
      });
      SS(
        [dx - 1.65, 0, dz + 1.35],
        [
          [F(38.4), 'tired', 'tired'],
          [w('wait', 'do'), 'slump', 'sad'],
          [w('wait', 'nahi'), 'shrug', 'angry'],
        ],
        {gaze: [dx, 1.4, dz - 0.6]},
      );
      break;
    }

    case 'sabr': {
      fx.roomMode = 'court';
      fx.calInt = 'MARCH|2017';
      fx.fan = 1;
      fx.gavelSlam = k01(f, w('sabr', 'toot') - 2, w('sabr', 'toot') + 12);
      P.push({
        who: 'preacher',
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(44.04), 'think', 'angry'],
          [w('sabr', 'sabr') - 2, 'point', 'rage'],
          [w('sabr', 'toot') - 2, 'flex', 'rage'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'babu',
        p: [dx + 1.45, 0, dz + 1.35],
        ...seq(f, [
          [F(44.04), 'idle', 'worried'],
          [w('sabr', 'toot') - 2, 'slump', 'shock'],
        ]),
        gaze: [dx, 1.4, dz - 0.8],
      });
      break;
    }

    case 'warrant': {
      fx.roomMode = 'court';
      fx.calInt = 'MARCH|2017';
      fx.fan = 1;
      fx.warrantPaper = k01(f, w('warrant', 'Swarna') - 4, w('warrant', 'zabt') + 6);
      P.push({
        who: 'preacher',
        p: [dx, 0, dz - 0.85],
        sit: true,
        ...seq(f, [
          [F(48.48), 'present', 'angry'],
          [w('warrant', 'warrant') - 2, 'point', 'proud'],
        ]),
        gaze: [dx, 0.9, dz + 0.05],
      });
      P.push({
        who: 'babu',
        p: [dx + 1.45, 0, dz + 1.35],
        ...seq(f, [
          [F(48.48), 'idle', 'shock'],
          [w('warrant', 'warrant') - 2, 'shrug', 'shock'],
        ]),
        gaze: [dx, 0.9, dz + 0.05],
      });
      break;
    }

    case 'platform': {
      fx.trainVisible = true;
      const stopF = w('platform', 'ruki,') + 4;
      const uTrain = ease(k01(f, F(54.68), stopF));
      fx.trainX = TRAIN_STOP_X - 14.0 * (1 - uTrain);
      fx.seized = k01(f, w('platform', 'pahunch') - 4, w('platform', 'pahunch') + 10);

      const walkKeys: Key[] = [
        [F(54.68), TRAIN_STOP_X + 5.8, 2.25],
        [w('platform', 'warrant') + 4, TRAIN_STOP_X + 0.9, 1.65],
      ];
      const [sx, sz] = pathAt(walkKeys, f);
      const walking = f < w('platform', 'warrant') + 4;
      SS(
        [sx, 0, sz],
        [
          [F(54.68), 'walk', 'proud'],
          [w('platform', 'warrant') + 4, 'present', 'proud'],
          [w('platform', 'pahunch'), 'proud', 'smug'],
        ],
        walking ? {} : {gaze: [TRAIN_STOP_X + 0.35, 1.5, TRACK_Z + 1.3]},
      );
      fx.warrantHeld = [sx + 0.45, 1.24, sz + 0.14];
      break;
    }

    case 'owner': {
      fx.trainVisible = true;
      fx.trainX = TRAIN_STOP_X;
      fx.seized = 1;
      const sp: V3 = [TRAIN_STOP_X + 0.9, 0, 1.65];
      SS(
        sp,
        [
          [F(61.12), 'proud', 'proud'],
          [w('owner', 'poori'), 'present', 'grin'],
          [w('owner', 'maalik') - 2, 'flex', 'proud'],
        ],
        {gaze: 'cam'},
      );
      fx.warrantHeld = [sp[0] + 0.48, 1.28, sp[2] + 0.14];
      break;
    }

    case 'shock': {
      fx.trainVisible = true;
      fx.trainX = TRAIN_STOP_X;
      fx.seized = 1;
      P.push({
        who: 'babu',
        p: [TRAIN_STOP_X - 1.2, 0, 1.75],
        ...seq(f, [
          [F(66.4), 'shrug', 'shock'],
          [w('shock', 'ud'), 'slump', 'shock'],
        ]),
        gaze: [TRAIN_STOP_X + 0.35, 1.6, TRACK_Z + 1.3],
      });
      P.push({
        who: 'cop',
        p: [TRAIN_STOP_X - 2.6, 0, 1.9],
        ...seq(f, [
          [F(66.4), 'point', 'shock'],
          [w('shock', 'ud'), 'shrug', 'worried'],
        ]),
        gaze: [TRAIN_STOP_X - 1.2, 1.4, 1.75],
      });
      P.push({
        who: 'patni',
        p: [TRAIN_STOP_X + 3.1, 0, 1.85],
        ...seq(f, [
          [F(66.4), 'idle', 'surprised'],
          [w('shock', 'yaatri'), 'shrug', 'shock'],
        ]),
        gaze: [TRAIN_STOP_X + 0.35, 1.5, TRACK_Z + 1.3],
      });
      P.push({
        who: 'gramin4',
        p: [TRAIN_STOP_X + 4.4, 0, 2.0],
        ...seq(f, [
          [F(66.4), 'idle', 'worried'],
          [w('shock', 'hairaan'), 'idle', 'shock'],
        ]),
        gaze: [TRAIN_STOP_X + 0.35, 1.5, TRACK_Z + 1.3],
      });
      break;
    }

    case 'twist': {
      fx.trainVisible = true;
      fx.trainX = TRAIN_STOP_X;
      fx.seized = 1;
      SS(
        [TRAIN_STOP_X + 0.9, 0, 1.65],
        [
          [F(70.16), 'think', 'neutral'],
          [w('twist', 'twist.') - 2, 'present', 'smirk'],
          [w('twist', 'rok') - 2, 'think', 'worried'],
        ],
        {gaze: f < w('twist', 'chahte') ? 'cam' : [TRAIN_STOP_X + 3.4, 1.4, 1.85]},
      );
      P.push({
        who: 'patni',
        p: [TRAIN_STOP_X + 3.4, 0, 1.85],
        act: 'idle',
        expr: 'worried',
        gaze: [TRAIN_STOP_X + 0.9, 1.4, 1.65],
      });
      break;
    }

    case 'letgo': {
      fx.trainVisible = true;
      const goF = w('letgo', 'jao,') + 2;
      const uDepart = ease(k01(f, goF, F(83.16)));
      fx.trainX = TRAIN_STOP_X + 12.5 * uDepart;
      fx.seized = 1;
      SS(
        [TRAIN_STOP_X + 1.2, 0, 1.75],
        [
          [F(76.4), 'talk', 'happy'],
          [w('letgo', 'le') - 2, 'wave', 'happy'],
          [w('letgo', 'saza') - 2, 'present', 'proud'],
        ],
        {gaze: [TRAIN_STOP_X + 3.5, 1.45, 1.55]},
      );
      P.push({
        who: 'man',
        p: [TRAIN_STOP_X + 3.5, 0, 1.55],
        ...seq(f, [
          [F(76.4), 'idle', 'worried'],
          [w('letgo', 'jao,') - 2, 'cheer', 'happy'],
          [w('letgo', 'musaafiron'), 'wave', 'grin'],
        ]),
        gaze: [TRAIN_STOP_X + 1.2, 1.4, 1.75],
      });
      P.push({
        who: 'patni',
        p: [TRAIN_STOP_X - 1.3, 0, 2.05],
        ...seq(f, [
          [F(76.4), 'idle', 'worried'],
          [w('letgo', 'jao,'), 'cheer', 'happy'],
        ]),
        gaze: [TRAIN_STOP_X + 1.2, 1.4, 1.75],
      });
      break;
    }

    case 'rush': {
      fx.calCourt = '2017';
      const bKeys: Key[] = [
        [F(83.16), COURT_CX + 4.8, 3.8],
        [F(88.2), COURT_CX - 0.6, 2.1],
      ];
      const cKeys: Key[] = [
        [F(83.16), COURT_CX + 6.3, 4.3],
        [F(88.2), COURT_CX + 0.9, 2.45],
      ];
      const [bx, bz] = pathAt(bKeys, f);
      const [cx, cz] = pathAt(cKeys, f);
      P.push({
        who: 'babu',
        p: [bx, 0, bz],
        pace: 1.55,
        ...seq(f, [
          [F(83.16), 'walk', 'shock'],
          [w('rush', 'train'), 'slump', 'worried'],
        ]),
      });
      P.push({
        who: 'cop',
        p: [cx, 0, cz],
        pace: 1.45,
        ...seq(f, [
          [F(83.16), 'walk', 'worried'],
          [w('rush', 'train'), 'shrug', 'worried'],
        ]),
      });
      fx.releaseFile = [bx - 0.38, 1.15, bz + 0.16];
      break;
    }

    case 'end': {
      fx.trainVisible = true;
      fx.trainX = TRAIN_STOP_X;
      fx.seized = 1;
      SS(
        [STATION_BOARD[0] + 2.4, 0, 2.0],
        [
          [F(88.92), 'think', 'neutral'],
          [w('end', 'sach') - 2, 'present', 'proud'],
          [w('end', 'akela') - 2, 'proud', 'grin'],
          [w('end', 'rok') - 2, 'flex', 'proud'],
        ],
        {gaze: 'cam'},
      );
      break;
    }
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
