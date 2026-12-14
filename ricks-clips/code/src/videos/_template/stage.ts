// TEMPLATE staging: custom cast, SPEAKER_SPANS-driven lip-sync (`isSpeaking`), and mid-video Cutaway beat.
import './cast';
import {TOTAL, shotAt, SPEAKER_SPANS, isSpeaking} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; isCutaway: boolean};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const offTalk = isSpeaking(SPEAKER_SPANS, 'official', f);
  switch (s.name) {
    case 'intro':
      P.push({who: 'protagonist', p: [-0.50, 0, 0.68], ...seq(lf, [[0, 'idle', 'happy'], [20, 'present', 'proud']]), gaze: 'cam'});
      P.push({who: 'official', p: [0.62, 0, 0.48], act: 'cross', expr: 'smug', gaze: [-0.50, 1.0, 0.68]});
      break;
    case 'quote':
      P.push({who: 'official', p: [0.62, 0, 0.48], ...seq(lf, [[0, 'point', 'manic']]), talk: offTalk, gaze: 'cam'});
      break;
    case 'cutaway':
      // Characters exit frame cleanly during dark-radial diagram cutaway
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0, isCutaway: s.name === 'cutaway'};
}
