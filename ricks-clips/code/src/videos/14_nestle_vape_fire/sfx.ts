// Grounded industrial + UK tribunal Foley for 14_nestle_vape_fire (zero cartoon/slapstick SFX).
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(0.35, 'tick', 'Hook: Disabled toilet fire sensor triggers warning chirp', 0.46),
  cue(2.40, 'thud', 'Hook: Production conveyor brakes to dead stop', 0.56),
  cue(5.80, 'dramatic_hit', 'Hook: Rs.27 LAKH badge slams locked', 0.72),
  cue(R.setup + 0.30, 'whoosh_soft', 'Setup: Side-track along stainless conveyor', 0.38),
  cue(12.36, 'paper_snap', 'Setup: 2012-2023 clean record clipboard flipped', 0.44),
  cue(R.alarm_evac + 0.25 - WHOOSH_LEAD, 'whoosh', 'Evac: Whip pan to flashing disabled toilet alarm', 0.48),
  cue(18.92, 'tick', 'Evac: Fire alarm pulse strikes', 0.52),
  cue(22.48, 'thud', 'Evac: Production line slams halted', 0.58),
  cue(R.cctv_check + 0.20, 'tick', 'HR: CCTV CORRIDOR CAM 04 monitor beep', 0.46),
  cue(26.15, 'los_paper', 'HR: Investigation folder slides onto table', 0.46),
  cue(R.denial + 0.35, 'slide', 'HR: Luke slides statement sheet back denying', 0.44),
  cue(R.hr_pivot + 0.18, 'paper_snap', 'HR pivot: Second comparator folder pulled forward', 0.52),
  cue(40.00, 'whoosh_soft', 'Comparator MGX: Split contrast opens (Warning vs Fired)', 0.46),
  cue(43.12, 'stamp', 'Comparator MGX: Colleague WARNING badge locks', 0.54),
  cue(44.80, 'stamp_slam', 'Comparator MGX: Luke FIRED badge slams', 0.64),
  cue(R.hr_quote + 0.25, 'slide', 'HR quote: Officer leans forward gesturing over file', 0.44),
  cue(48.72, 'los_paper', 'HR quote: Disciplinary sheet snapped flat', 0.50),
  cue(R.tribunal_turn + 0.20, 'los_door', 'Tribunal: Mahogany courtroom transition', 0.52),
  cue(R.rulebook_gap + 0.28, 'los_paper', 'Rulebook: Bound policy book opens to missing clause', 0.54),
  cue(R.judge_quote + 0.35, 'paper_snap', 'Verdict: Judge turns HR excuse aside', 0.46),
  cue(64.20, 'los_punch', 'Verdict: Oak gavel slams sounding block', 0.74),
  cue(R.unfair_blame + 0.35, 'stamp', 'Blame cut: Unfair dismissal confirmed', 0.54),
  cue(73.60, 'dramatic_hit', 'Blame cut: -50% contributory reduction locks', 0.68),
  cue(R.payout_mgx + 0.15, 'whoosh_soft', 'Payout MGX: Ratio compare bar opens', 0.44),
  cue(78.60, 'cash', 'Payout MGX: £22,216 / Rs.27L locks', 0.62),
  cue(R.payoff + 0.20, 'whoosh_soft', 'Payoff: Match-cut to quiet factory conveyor', 0.44),
  cue(88.80, 'chime_up', 'Payoff: Calm resolved chord closing the story', 0.48),
];
