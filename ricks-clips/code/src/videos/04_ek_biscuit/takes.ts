// CAMERA - "04_ek_biscuit": expressive continuous takes with dynamic push/dolly/arc moves locked to voiceover words.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {NOTICE, DESK, DESK_H, PTABLE, PODIUM} from '../../engine/kits/india/indiaData';

const [dx, , dz] = DESK;
const [tx, , tz] = PTABLE;
const [px, , pz] = PODIUM;

export const PROPS: Props = {
  hookBadge: [[NOTICE[0], 1.56, NOTICE[2] + 0.12], [1.18, 0.88, 0.06]],
  kiranaPack: [[-5.95, 0.12, 1.45], [0.42, 0.2, 0.2]],
  tablePack: [[tx - 0.24, 0.82, tz - 0.14], [0.4, 0.14, 0.2]],
  biscuitGrid: [[tx + 0.08, 0.8, tz + 0.06], [0.55, 0.12, 0.55]],
  priceTag: [[tx + 0.08, 1.18, tz], [0.64, 0.28, 0.05]],
  mathPad: [[tx, 0.78, tz + 0.02], [0.56, 0.06, 0.42]],
  dailyBoard: [[tx - 0.85, 1.48, tz - 0.95], [1.38, 0.88, 0.08]],
  courtDesk: [[dx, DESK_H + 0.12, dz + 0.06], [1.2, 0.28, 0.55]],
  weightClaim: [[dx + 0.56, DESK_H + 0.38, dz + 0.08], [0.64, 0.38, 0.06]],
  scale: [[dx + 0.06, DESK_H + 0.14, dz + 0.04], [0.46, 0.28, 0.42]],
  verdict: [[dx + 0.05, DESK_H + 0.42, dz - 0.18], [0.92, 0.58, 0.06]],
  cheque: [[px + 0.1, 1.54, pz - 0.05], [1.48, 0.76, 0.06]],
  endBoard: [[px - 0.35, 2.55, 0.12], [1.8, 0.9, 0.06]],
};

const t = T;

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'MS on Dilli Babu -> arc to hook badge as Rs 1 Lakh fine slams onto board',
    keys: [
      K(R.hook, 'lalbihari', 'MS', 8, 4, 38, {push: 1.06}),
      K(t('hook', 'aadmi'), ['lalbihari', 'prop:hookBadge'], 'MS', 14, 6, 38, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.04}),
      K(t('hook', 'lakh'), 'prop:hookBadge', 'MCU', 8, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.55, push: 1.05}),
    ],
  },
  {
    name: 'chennai',
    why: 'Dilli Babu walks to Kirana Store past stray dogs to buy Sunfeast Marie Light',
    keys: [
      K(R.chennai, 'lalbihari', 'FS', -14, 6, 40, {push: 1.03, track: 10}),
      K(t('chennai', 'dogs'), 'lalbihari', 'MS', -8, 6, 38, {move: 'dolly', lead: 0.2, dur: 0.85, track: 12}),
      K(t('chennai', 'Sunfeast'), ['lalbihari', 'gramin6'], 'MS', 10, 6, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    ],
  },
  {
    name: 'inspect',
    why: 'Wrapper 16 biscuits -> packet opens to 15 biscuits + red ? -> 75 paise callout',
    keys: [
      K(R.wrapper, 'prop:tablePack', 'MCU', 12, 42, 34, {push: 1.06}),
      K(R.fifteen, ['lalbihari', 'prop:biscuitGrid'], 'MS', 16, 18, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8, push: 1.03}),
      K(t('fifteen', '15,') - 0.1, 'prop:biscuitGrid', 'MCU', 6, 48, 34, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.05}),
      K(R.cost, ['lalbihari', 'prop:priceTag'], 'MS', 12, 8, 36, {move: 'dolly', lead: 0.18, dur: 0.75, push: 1.04}),
    ],
  },
  {
    name: 'shop',
    why: 'Kirana store confrontation: Dilli Babu asks, shopkeeper shrugs and ignores',
    keys: [
      K(R.shop, ['lalbihari', 'gramin6'], 'MS', 12, 6, 38, {push: 1.04}),
      K(t('shop', 'jawab', 1), 'gramin6', 'MCU', -10, 4, 36, {move: 'dolly', lead: 0.18, dur: 0.65, push: 1.04}),
      K(t('shop', 'company'), ['lalbihari', 'gramin6'], 'MS', -12, 6, 38, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.03}),
    ],
  },
  {
    name: 'laugh',
    why: 'Bystanders laugh and mock Dilli Babu on the street',
    keys: [
      K(R.laugh, ['gramin1', 'lalbihari', 'gramin3'], 'FS', 0, 6, 40, {push: 1.04}),
      K(t('laugh', 'bhai'), 'lalbihari', 'MCU', 6, 3, 34, {move: 'dolly', lead: 0.18, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'math',
    why: 'Dilli Babu writes the 75-paise calculation -> 50 Lakh packets -> Rs 29 Lakh/day board',
    keys: [
      K(R.math, ['lalbihari', 'prop:mathPad'], 'MS', 14, 16, 38, {push: 1.04}),
      K(t('math', 'hisaab'), 'prop:mathPad', 'MCU', 4, 52, 34, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.05}),
      K(R.packets, ['lalbihari', 'prop:dailyBoard'], 'WS', 10, 8, 40, {move: 'pullpush', bump: 0.18, lead: 0.18, dur: 0.85, push: 1.03}),
      K(t('packets', '29') - 0.1, 'prop:dailyBoard', 'MCU', 4, 4, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    ],
  },
  {
    name: 'court',
    why: 'Consumer Court: case filed -> lawyer claims 76g -> digital scale reveals 74g RED -> gavel & BATCH BANNED',
    keys: [
      K(R.court, ['lalbihari', 'gramin2', 'babu'], 'WS', 0, 10, 40, {push: 1.04}),
      K(R.lawyer, 'babu', 'MCU', 14, 6, 34, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
      K(t('lawyer', '76') - 0.1, ['babu', 'prop:weightClaim'], 'MS', -14, 6, 34, {move: 'dolly', lead: 0.18, dur: 0.65, push: 1.04}),
      K(R.scale, ['gramin2', 'prop:scale'], 'MCU', 4, 16, 34, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.04}),
      K(t('scale', 'weight') - 0.1, 'prop:scale', 'MCU', 0, 16, 32, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04}),
      K(t('scale', 'wrapper'), ['lalbihari', 'gramin2', 'babu'], 'WS', 4, 10, 40, {move: 'pullpush', bump: 0.15, lead: 0.18, dur: 0.75, push: 1.03}),
      K(R.verdict, ['lalbihari', 'gramin2', 'babu', 'prop:verdict'], 'WS', 0, 10, 40, {move: 'arc', lead: 0.18, dur: 0.75, push: 1.04}),
      K(t('verdict', 'band'), 'prop:verdict', 'CU', 0, 6, 32, {move: 'dolly', lead: 0.15, dur: 0.55, push: 1.04}),
    ],
  },
  {
    name: 'hall',
    why: 'Victory Hall: Rs 1,00,000 + Rs 10,000 payout cheque -> end callback directly to viewer',
    keys: [
      K(R.payout, ['lalbihari', 'prop:cheque'], 'MS', 10, 6, 38, {push: 1.05}),
      K(t('payout', 'compensation') - 0.1, 'prop:cheque', 'MCU', 4, 4, 34, {move: 'dolly', lead: 0.18, dur: 0.6, push: 1.04}),
      K(R.end, ['lalbihari', 'prop:endBoard'], 'FS', 8, 6, 40, {move: 'pullpush', bump: 0.16, lead: 0.18, dur: 0.85, push: 1.03}),
      K(t('end', 'agli'), 'lalbihari', 'MCU', 4, 3, 34, {move: 'dolly', lead: 0.18, dur: 0.65, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('hook', 'fine'), a: 0.55, z: 0.012},
  {t: T('fifteen', '15,'), a: 0.5, z: 0.01},
  {t: T('scale', '74'), a: 0.6, z: 0.014},
  {t: T('verdict', 'band'), a: 0.6, z: 0.012},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
