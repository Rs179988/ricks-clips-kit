// 06_shed_restaurant staging: 18 beats, SPEAKER_SPANS-driven lip-sync (`isSpeaking`), and mid-video CutawayStage.
import './cast';
import {TOTAL, shotAt, SPEAKER_SPANS, isSpeaking} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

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
  isCutaway: boolean;
  isDinnerAct: boolean;
  showMicrowave: boolean;
};

const DINNER_SHOTS = new Set([
  'opening_night',
  'backstage_plan',
  'fancy_plating',
  'critic_taste',
  'guests_leave',
  'mirror_end',
]);

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];

  const oobahTalk = isSpeaking(SPEAKER_SPANS, 'oobah', f);
  const criticTalk = isSpeaking(SPEAKER_SPANS, 'critic', f);

  switch (s.name) {
    case 'hook':
      P.push({
        who: 'oobah',
        p: [-0.46, 0, 0.72],
        ...seq(lf, [[0, 'present', 'smirk'], [90, 'proud', 'grin'], [175, 'point', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'critic',
        p: [0.68, 0, 0.56],
        ...seq(lf, [[0, 'cross', 'smug'], [140, 'shrug', 'surprised']]),
        gaze: [-0.46, 1.0, 0.72],
      });
      break;

    case 'south_london':
      P.push({
        who: 'oobah',
        p: [-0.12, 0, 0.66],
        ...seq(lf, [[0, 'idle', 'neutral'], [55, 'lookSide', 'tired'], [120, 'shrug', 'smirk']]),
        gaze: 'cam',
      });
      break;

    case 'fake_reviews_past':
      P.push({
        who: 'oobah',
        p: [-0.34, 0, 0.52],
        ...seq(lf, [[0, 'think', 'smirk'], [45, 'wink', 'grin']]),
        gaze: [0, 0.92, -0.55],
      });
      break;

    case 'idea':
      P.push({
        who: 'oobah',
        p: [0.0, 0, 0.68],
        ...seq(lf, [[0, 'think', 'neutral'], [65, 'eureka', 'grin'], [130, 'point', 'smirk']]),
        gaze: 'cam',
      });
      break;

    case 'listing':
      P.push({
        who: 'oobah',
        p: [-0.36, 0, 0.58],
        ...seq(lf, [[0, 'present', 'happy'], [80, 'proud', 'grin']]),
        gaze: [0, 1.15, -0.60],
      });
      P.push({
        who: 'friend',
        p: [0.68, 0, 0.62],
        ...seq(lf, [[0, 'idle', 'surprised'], [70, 'bounce', 'happy']]),
        gaze: [-0.36, 1.0, 0.58],
      });
      break;

    case 'moods_menu':
      P.push({
        who: 'oobah',
        p: [-0.42, 0, 0.68],
        ...seq(lf, [[0, 'shrug', 'smirk'], [95, 'present', 'proud'], [185, 'wink', 'grin']]),
        gaze: 'cam',
      });
      P.push({
        who: 'vip1',
        p: [0.64, 0, 0.56],
        ...seq(lf, [[0, 'think', 'surprised'], [120, 'point', 'happy']]),
        gaze: [-0.42, 1.0, 0.68],
      });
      break;

    case 'cutaway_fake_food':
      // Characters exit cleanly during dark-radial CutawayStage explainer
      break;

    case 'five_star_photos':
      P.push({
        who: 'oobah',
        p: [-0.42, 0, 0.62],
        ...seq(lf, [[0, 'present', 'grin'], [65, 'cheer', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'friend',
        p: [0.54, 0, 0.64],
        ...seq(lf, [[0, 'point', 'happy'], [60, 'bounce', 'grin']]),
        gaze: [-0.42, 1.0, 0.62],
      });
      break;

    case 'climbing_ranks':
      P.push({
        who: 'oobah',
        p: [-0.48, 0, 0.68],
        ...seq(lf, [[0, 'bounce', 'happy'], [75, 'cheer', 'grin']]),
        gaze: [0, 1.4, -0.6],
      });
      P.push({
        who: 'friend',
        p: [0.58, 0, 0.64],
        ...seq(lf, [[0, 'cheer', 'surprised'], [70, 'proud', 'happy']]),
        gaze: [0, 1.4, -0.6],
      });
      break;

    case 'rank_one':
      P.push({
        who: 'oobah',
        p: [0.0, 0, 0.72],
        ...seq(lf, [[0, 'proud', 'grin'], [55, 'flex', 'happy']]),
        gaze: 'cam',
      });
      break;

    case 'phones_ringing':
      P.push({
        who: 'critic',
        p: [-0.56, 0, 0.66],
        ...seq(lf, [[0, 'bounce', 'worried'], [50, 'point', 'manic']]),
        gaze: [0.0, 1.0, 0.5],
      });
      P.push({
        who: 'vip1',
        p: [0.56, 0, 0.66],
        ...seq(lf, [[0, 'wave', 'surprised'], [50, 'bounce', 'happy']]),
        gaze: [-0.56, 1.0, 0.66],
      });
      break;

    case 'critic_plea':
      P.push({
        who: 'critic',
        p: [0.08, 0, 0.68],
        ...seq(lf, [[0, 'wave', 'worried'], [55, 'point', 'manic']]),
        talk: criticTalk,
        sweat: true,
        gaze: 'cam',
      });
      break;

    case 'opening_night':
      P.push({
        who: 'oobah',
        p: [-0.95, 0, 0.64],
        ...seq(lf, [[0, 'wave', 'happy'], [85, 'present', 'smirk']]),
        gaze: [0.35, 1.0, 0.64],
      });
      P.push({
        who: 'vip1',
        p: [0.18, 0, 0.64],
        ...seq(lf, [[0, 'idle', 'happy'], [80, 'proud', 'smug']]),
        gaze: [-0.95, 1.0, 0.64],
      });
      P.push({
        who: 'vip2',
        p: [0.95, 0, 0.68],
        ...seq(lf, [[0, 'idle', 'smug'], [90, 'lookSide', 'happy']]),
        gaze: [0.18, 1.0, 0.64],
      });
      break;

    case 'backstage_plan':
      P.push({
        who: 'oobah',
        p: [-0.18, 0, 0.68],
        ...seq(lf, [[0, 'wink', 'smirk'], [70, 'point', 'grin']]),
        talk: oobahTalk,
        gaze: 'cam',
      });
      P.push({
        who: 'waiter',
        p: [0.76, 0, 0.62],
        ...seq(lf, [[0, 'idle', 'surprised'], [80, 'shrug', 'grin']]),
        gaze: [-0.18, 1.0, 0.68],
      });
      break;

    case 'fancy_plating':
      P.push({
        who: 'waiter',
        p: [-0.52, 0, 0.60],
        ...seq(lf, [[0, 'present', 'proud'], [70, 'proud', 'smug']]),
        gaze: [0, 0.92, -0.58],
      });
      P.push({
        who: 'oobah',
        p: [0.64, 0, 0.66],
        ...seq(lf, [[0, 'cross', 'smirk'], [65, 'wink', 'grin']]),
        gaze: [-0.52, 1.0, 0.60],
      });
      break;

    case 'critic_taste':
      P.push({
        who: 'critic',
        p: [0.06, 0, 0.68],
        ...seq(lf, [[0, 'think', 'surprised'], [95, 'cheer', 'manic'], [150, 'proud', 'happy']]),
        talk: criticTalk,
        gaze: 'cam',
      });
      break;

    case 'guests_leave':
      P.push({
        who: 'vip1',
        p: [-0.56, 0, 0.68],
        ...seq(lf, [[0, 'cheer', 'happy'], [35, 'wave', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'vip2',
        p: [0.56, 0, 0.68],
        ...seq(lf, [[0, 'proud', 'happy'], [35, 'wave', 'grin']]),
        gaze: 'cam',
      });
      break;

    case 'mirror_end':
      P.push({
        who: 'oobah',
        p: [-0.46, 0, 0.72],
        ...seq(lf, [[0, 'cross', 'smirk'], [85, 'wink', 'grin'], [130, 'present', 'proud']]),
        gaze: 'cam',
      });
      P.push({
        who: 'critic',
        p: [0.66, 0, 0.64],
        ...seq(lf, [[0, 'proud', 'smug'], [95, 'slump', 'shock']]),
        gaze: [-0.46, 1.0, 0.72],
      });
      break;
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 19 + f / 30 / 120,
    nStoryCars: 0,
    isCutaway: s.name === 'cutaway_fake_food',
    isDinnerAct: DINNER_SHOTS.has(s.name),
    showMicrowave: s.name === 'backstage_plan' || s.name === 'fancy_plating' || s.name === 'mirror_end',
  };
}
