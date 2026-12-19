// Grounded industrial + UK employment tribunal Foley for 14_nestle_vape_fire.
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // 01 Hook: vapor haze -> fire alarm strobe -> conveyor halt -> Rs.27L badge
  cue(0.35, 'tick', 'Hook: Fire alarm strobe ticks on', 0.46),
  cue(2.40, 'thud', 'Hook: Factory conveyor belt brakes to a halt', 0.56),
  cue(5.80, 'dramatic_hit', 'Hook: Rs.27 lakh badge slams locked', 0.72),

  // 02 Setup: 11 years clean record
  cue(R.setup + 0.30, 'whoosh_soft', 'Setup: Side track along clean running line', 0.38),
  cue(12.36, 'paper_snap', 'Setup: Clipboard 2012-2023 checked', 0.44),

  // 03 Alarm & evacuation
  cue(R.alarm_evac + 0.25 - WHOOSH_LEAD, 'whoosh', 'Alarm: Whip pan toward disabled toilet door', 0.48),
  cue(18.56, 'stamp', 'Alarm: Fire alarm beacon flashes bright red', 0.52),
  cue(22.48, 'thud', 'Alarm: Production line halts dead', 0.62),

  // 04 CCTV HR check
  cue(R.cctv_check + 0.20, 'paper_snap', 'HR: CCTV monitor evidence folder opens', 0.46),
  cue(26.16, 'tick', 'HR: Officer points at corridor camera timestamp', 0.45),

  // 05 Denial
  cue(R.denial + 0.40, 'slide', 'Denial: Interview record pushed across table', 0.44),

  // 06 HR pivot
  cue(R.hr_pivot + 0.20, 'paper_snap', 'HR pivot: Second comparator file pulled forward', 0.50),

  // 07 Comparator MGX cutaway (split_contrast)
  cue(40.00, 'whoosh_soft', 'Comparator MGX: Cut to Warning vs Fired split', 0.46),
  cue(43.52, 'ding', 'Comparator MGX: Colleague Sorry -> Written Warning', 0.50),
  cue(45.28, 'stamp_slam', 'Comparator MGX: Luke Denied -> FIRED stamp', 0.64),

  // 08 HR officer admission quote
  cue(R.hr_quote + 0.25, 'slide', 'HR quote: Officer leans forward pointing at sheet', 0.44),
  cue(49.32, 'paper_snap', 'HR quote: Folder slapped on "agar sorry bol deta"', 0.52),

  // 09 Tribunal turn
  cue(R.tribunal_turn + 0.15, 'los_door', 'Tribunal: Heavy oak door opens into UK tribunal', 0.54),

  // 10 Rulebook gap
  cue(R.rulebook_gap + 0.28, 'los_paper', 'Rulebook: Bound company policy opens on blank clause', 0.54),

  // 11 Judge ruling + gavel slam
  cue(R.judge_quote + 0.45, 'paper_snap', 'Judge: Excuse sheet tossed aside', 0.46),
  cue(64.48, 'los_punch', 'Judge: Heavy oak gavel slams on sounding block', 0.74),

  // 12 Unfair dismissal + 50% contributory cut
  cue(67.32, 'stamp', 'Verdict: UNFAIR DISMISSAL stamped', 0.56),
  cue(73.60, 'dramatic_hit', 'Twist: -50% BLAME CUT pill locks in', 0.64),

  // 13 Payout MGX cutaway (ratio_compare)
  cue(R.payout_mgx + 0.15, 'whoosh_soft', 'Payout MGX: Before vs After 50% cut bars', 0.46),
  cue(78.60, 'cash', 'Payout MGX: £22,216.72 (~Rs.27L) locks', 0.64),

  // 14 Karmic factory floor payoff
  cue(R.payoff + 0.18, 'whoosh_soft', 'Payoff: Match-cut back to quiet halted factory', 0.42),
  cue(88.60, 'chime_up', 'Payoff: Warm resolved chord closing the story', 0.46),
];
