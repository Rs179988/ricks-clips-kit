// STAGE - "04_ek_biscuit" (P. Dillibabu vs. ITC, Chennai): frame-locked character staging & custom 3D prop drivers.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {DESK, PTABLE, PODIUM, NOTICE} from '../../engine/kits/india/indiaData';

export {TOTAL, shotAt};

export type BiscuitFx = {
  /** Hook fine badge pop 0..1 on Kirana notice board */
  hookBadge?: number;
  /** Hero biscuit packet on Kirana counter or PTABLE: 'kirana' | 'table' | 'court' | 'hall' */
  packetLoc?: 'kirana' | 'table' | 'court' | 'hall';
  /** Number of biscuits revealed in 4x4 grid on PTABLE (0..15) */
  biscuitCount?: number;
  /** Red missing 16th slot '?' pulse 0..1 */
  missingPulse?: number;
  /** Floating "75 PAISE" tag pop 0..1 */
  priceTag?: number;
  /** Stray dogs visible beside Kirana store */
  dogs?: boolean;
  /** Math notebook + calculation lines on PTABLE (0..1) */
  mathPad?: number;
  /** Rising 50 Lakh packets + Rs 29 Lakh/day tally board (0..1) */
  dailyBoard?: number;
  /** Courtroom case file on DESK (0..1) */
  caseFile?: number;
  /** Lawyer's "76 GRAMS" defense placard (0..1) */
  weightClaim?: number;
  /** Digital weighing scale on DESK: progress 0..1 (displays 00g -> 74g RED) */
  scaleOn?: number;
  /** Displayed grams on digital scale */
  scaleGrams?: number;
  /** Judge gavel slam progress 0..1 */
  gavel?: number;
  /** "BATCH BANNED" verdict order stamp 0..1 */
  banStamp?: number;
  /** Giant Rs 1,00,000 + Rs 10,000 payout cheque on PODIUM (0..1) */
  cheque?: number;
  /** End callback 15 vs 16 board on hall wall (0..1) */
  endBoard?: number;
};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  fx: BiscuitFx;
};

const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
type Act = Parameters<typeof seq>[1];

const S = {
  hook: 0,
  chennai: 8.0,
  wrapper: 17.24,
  fifteen: 20.4,
  cost: 25.0,
  shop: 29.0,
  laugh: 34.8,
  math: 39.98,
  packets: 46.3,
  court: 53.7,
  lawyer: 56.82,
  scale: 65.7,
  verdict: 79.26,
  payout: 85.14,
  end: 91.54,
};

const BEAT_SCENE: Record<string, string> = {
  hook: 'hook',
  chennai: 'chennai',
  wrapper: 'inspect',
  fifteen: 'inspect',
  cost: 'inspect',
  shop: 'shop',
  laugh: 'laugh',
  math: 'math',
  packets: 'math',
  court: 'court',
  lawyer: 'court',
  scale: 'court',
  verdict: 'court',
  payout: 'hall',
  end: 'hall',
};

const sceneOf = (f: number) => BEAT_SCENE[shotAt(f).name] ?? 'hook';

function townWalkers(f: number, P: PersonP[]) {
  const a = ((f * 0.042) % 38) - 19;
  const b = 17 - ((f * 0.038 + 11) % 38);
  P.push({who: 'gramin4', p: [a, 0, 8.6], act: 'walk', bg: true});
  P.push({who: 'gramin5', p: [b, 0, 9.6], act: 'walk', bg: true});
}

export function stage(f: number): Stage {
  const P: PersonP[] = [];
  const fx: BiscuitFx = {};
  const sc = sceneOf(f);
  const extra: string[] = [];

  const DB = (p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who: 'lalbihari', p, ...seq(f, list), ...o});
  const [dx, , dz] = DESK;
  const JUDGE_P: V3 = [dx, 0, dz - 0.76];
  const COURT_DB: V3 = [dx - 1.25, 0, dz + 1.12];
  const LAWYER_P: V3 = [dx + 1.25, 0, dz + 1.12];

  switch (sc) {
    case 'hook': {
      // Standing in front of the notice board / pan-kirana stretch with Rs 1 Lakh Fine board popping
      DB(
        [3.6, 0, 2.3],
        [
          [0, 'present', 'smirk'],
          [w('hook', 'kam') - 3, 'shrug', 'worried'],
          [w('hook', 'aadmi') - 2, 'point', 'proud'],
          [w('hook', 'lakh') - 2, 'cheer', 'grin'],
        ],
        {gaze: f < w('hook', 'company') ? 'cam' : [NOTICE[0], 1.5, NOTICE[2]]},
      );
      fx.hookBadge = k01(f, w('hook', 'ek', 2) - 4, w('hook', 'fine') + 4);
      fx.packetLoc = 'kirana';
      break;
    }

    case 'chennai': {
      // Dilli Babu walks up to the Kirana Store where 2 stray dogs wait; buys Sunfeast Marie Light
      const keys: Key[] = [
        [F(S.chennai), -10.2, 4.8],
        [F(11.0), -6.8, 4.2],
        [F(13.2), -6.2, 2.35],
      ];
      const [x, z] = pathAt(keys, f);
      const walking = f < F(13.2);
      DB(
        [x, 0, z],
        [
          [F(S.chennai), 'walk', 'happy'],
          [F(13.2), 'present', 'happy'],
          [w('chennai', 'packets') - 2, 'bounce', 'grin'],
        ],
        walking ? {} : {gaze: [-5.1, 1.4, 1.9]},
      );
      P.push({
        who: 'gramin6',
        p: [-5.1, 0, 1.85],
        ...seq(f, [
          [F(S.chennai), 'idle', 'neutral'],
          [F(13.0), 'talk', 'happy'],
          [w('chennai', 'packets'), 'present', 'grin'],
        ]),
        gaze: [x, 1.3, z],
      });
      fx.dogs = true;
      fx.packetLoc = 'kirana';
      townWalkers(f, P);
      break;
    }

    case 'inspect': {
      // At PTABLE [-14.4, 0, 2.7]: Wrapper says 16 biscuits -> opens -> 15 pop out + 16th red '?' -> 75 paise!
      DB(
        [PTABLE[0] + 1.15, 0, PTABLE[2] + 0.15],
        [
          [F(S.wrapper), 'present', 'happy'],
          [w('fifteen', 'khola') - 2, 'think', 'neutral'],
          [w('fifteen', '15,') - 4, 'slump', 'shock'],
          [w('cost', 'kam.') - 2, 'point', 'angry'],
          [w('cost', '75') - 2, 'shrug', 'worried'],
        ],
        {gaze: [PTABLE[0], 0.85, PTABLE[2]]},
      );
      fx.packetLoc = 'table';
      const openF = w('fifteen', 'khola');
      const countF = w('fifteen', '15,');
      fx.biscuitCount = f < openF ? 0 : Math.min(15, Math.floor(1 + 14 * k01(f, openF, countF + 6)));
      fx.missingPulse = k01(f, countF, countF + 14);
      fx.priceTag = k01(f, w('cost', 'keemat') - 2, w('cost', '75') + 6);
      townWalkers(f, P);
      break;
    }

    case 'shop': {
      // Outside Kirana Store: Dilli Babu complains to shopkeeper; shopkeeper shrugs & ignores
      DB(
        [-7.2, 0, 2.25],
        [
          [F(S.shop), 'point', 'angry'],
          [w('shop', 'jawab', 1) - 2, 'shrug', 'worried'],
          [w('shop', 'company') - 2, 'talk', 'angry'],
          [w('shop', 'jawab', 2) - 2, 'slump', 'sad'],
        ],
        {gaze: [-5.5, 1.4, 2.1]},
      );
      P.push({
        who: 'gramin6',
        p: [-5.5, 0, 2.1],
        ...seq(f, [
          [F(S.shop), 'cross', 'smug'],
          [w('shop', 'koi', 1) - 2, 'shrug', 'smirk'],
          [w('shop', 'company') - 2, 'lookSide', 'smug'],
          [w('shop', 'koi', 2) - 2, 'cross', 'smug'],
        ]),
        gaze: f < w('shop', 'company') ? [-7.2, 1.4, 2.25] : [-3.5, 1.3, 4.0],
      });
      fx.packetLoc = 'kirana';
      townWalkers(f, P);
      break;
    }

    case 'laugh': {
      // Bystanders laugh at Dilli Babu on the Kirana street
      DB(
        [-6.5, 0, 3.6],
        [
          [F(S.laugh), 'idle', 'worried'],
          [w('laugh', 'bhai') - 2, 'cross', 'angry'],
          [w('laugh', 'drama') - 2, 'think', 'angry'],
        ],
        {gaze: 'cam'},
      );
      P.push({
        who: 'gramin1',
        p: [-8.3, 0, 3.85],
        ...seq(f, [
          [F(S.laugh), 'bounce', 'grin'],
          [w('laugh', 'bhai') - 2, 'point', 'grin'],
          [w('laugh', 'drama') - 2, 'cheer', 'grin'],
        ]),
        gaze: [-6.5, 1.4, 3.6],
      });
      P.push({
        who: 'gramin3',
        p: [-4.8, 0, 3.85],
        ...seq(f, [
          [F(S.laugh), 'talk', 'grin'],
          [w('laugh', 'biscuit') - 2, 'point', 'grin'],
          [w('laugh', 'kaun') - 2, 'shrug', 'smirk'],
        ]),
        gaze: [-6.5, 1.4, 3.6],
      });
      townWalkers(f, P);
      break;
    }

    case 'math': {
      // Back at PTABLE: Dilli Babu writes calculation -> 50 Lakh packets/day -> Rs 29 Lakh/day!
      DB(
        [PTABLE[0] + 1.15, 0, PTABLE[2] + 0.15],
        [
          [F(S.math), 'think', 'neutral'],
          [w('math', 'hisaab') - 2, 'eureka', 'grin'],
          [w('packets', '50') - 2, 'present', 'proud'],
          [w('packets', '29') - 2, 'point', 'angry'],
        ],
        {gaze: f < F(S.packets) ? [PTABLE[0], 0.85, PTABLE[2]] : [PTABLE[0] - 0.9, 1.6, PTABLE[2] - 1.1]},
      );
      fx.mathPad = k01(f, w('math', 'kaagaz') - 2, w('math', 'hisaab') + 8);
      fx.dailyBoard = k01(f, w('packets', 'company') - 2, w('packets', '29') + 8);
      break;
    }

    case 'court': {
      // Consumer Court interior at DESK [30.2, 0, 2.5]:
      // court (case filed) -> lawyer (76g claim) -> scale (74g UNDERWEIGHT reveal!) -> verdict (gavel + BATCH BANNED!)
      P.push({
        who: 'gramin2',
        p: JUDGE_P,
        sit: true,
        ...seq(f, [
          [F(S.court), 'think', 'neutral'],
          [F(S.lawyer), 'idle', 'neutral'],
          [w('scale', 'judge') - 2, 'point', 'angry'],
          [w('scale', '74') - 2, 'eureka', 'shock'],
          [F(S.verdict), 'point', 'angry'],
          [w('verdict', 'order') - 2, 'present', 'proud'],
        ]),
        gaze:
          f < F(S.lawyer)
            ? [COURT_DB[0], 1.4, COURT_DB[2]]
            : f < w('scale', 'judge')
              ? [LAWYER_P[0], 1.4, LAWYER_P[2]]
              : [dx, 0.95, dz],
      });

      DB(
        COURT_DB,
        [
          [F(S.court), 'present', 'proud'],
          [F(S.lawyer), 'idle', 'worried'],
          [w('lawyer', '76') - 2, 'slump', 'worried'],
          [w('scale', 'judge') - 2, 'idle', 'neutral'],
          [w('scale', '74') - 2, 'eureka', 'grin'],
          [w('verdict', 'band') - 2, 'cheer', 'grin'],
        ],
        {gaze: f < F(S.scale) ? [JUDGE_P[0], 1.2, JUDGE_P[2]] : [dx, 0.95, dz]},
      );

      P.push({
        who: 'babu',
        p: LAWYER_P,
        ...seq(f, [
          [F(S.court), 'cross', 'smug'],
          [F(S.lawyer), 'talk', 'smug'],
          [w('lawyer', 'ginti') - 2, 'present', 'smirk'],
          [w('lawyer', '76') - 2, 'proud', 'smug'],
          [w('scale', 'packet') - 2, 'idle', 'worried'],
          [w('scale', '74') - 2, 'slump', 'shock'],
          [F(S.verdict), 'tired', 'sad'],
        ]),
        gaze: f < w('scale', '74') ? [JUDGE_P[0], 1.2, JUDGE_P[2]] : [dx, 0.9, dz],
      });

      fx.caseFile = k01(f, F(S.court), F(S.court) + 14);
      fx.weightClaim = f >= F(S.lawyer) && f < w('scale', 'packet') ? k01(f, w('lawyer', '76') - 6, w('lawyer', 'grams') + 4) : 0;
      fx.scaleOn = k01(f, w('scale', 'packet') - 2, w('scale', 'taraazu') + 8);
      const weighP = k01(f, w('scale', 'rakhwa'), w('scale', '74') + 4);
      fx.scaleGrams = Math.round(74 * weighP);
      fx.packetLoc = f >= w('scale', 'wrapper') - 4 ? 'court' : undefined;
      fx.gavel = k01(f, w('verdict', 'ITC') - 2, w('verdict', 'order') + 6);
      fx.banStamp = k01(f, w('verdict', 'band') - 2, w('verdict', 'order') + 8);
      break;
    }

    case 'hall': {
      // Victory / Payout Hall at PODIUM [48.4, 0, 2.0]:
      // payout (Rs 1,00,000 + Rs 10,000 cheque) -> end (callback 75 paise vs Rs 1,10,000 + wink/shrug to viewer)
      DB(
        [PODIUM[0] - 1.15, 0, PODIUM[2] + 0.45],
        [
          [F(S.payout), 'cheer', 'grin'],
          [w('payout', '10,000') - 2, 'proud', 'grin'],
          [F(S.end), 'present', 'smirk'],
          [w('end', 'ek', 2) - 2, 'bounce', 'grin'],
          [w('end', 'agli') - 2, 'point', 'smirk'],
          [w('end', 'gaayab') - 4, 'shrug', 'wink'],
        ],
        {gaze: f >= F(S.end) ? 'cam' : [PODIUM[0], 1.4, PODIUM[2]]},
      );
      fx.cheque = k01(f, F(S.payout) + 4, w('payout', 'compensation') + 6);
      fx.packetLoc = 'hall';
      fx.endBoard = k01(f, F(S.end) + 2, w('end', 'hazaar') + 6);
      break;
    }
  }

  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
