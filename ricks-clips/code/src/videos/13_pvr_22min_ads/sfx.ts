// Grounded multiplex + legal-drama Foley for 13_pvr_22min_ads (zero cartoon/slapstick SFX).
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // 01 Hook: ticket -> spinning clock -> silver CD -> ₹75,000 fine badge
  cue(0.18, 'los_paper', 'Hook: 10:35 PM movie ticket close-up snaps in', 0.46),
  cue(3.64, 'tick', 'Hook: Wall clock sweeps forward 22 minutes', 0.48),
  cue(6.28, 'los_clink', 'Hook: Silver evidence CD drops onto tray', 0.54),
  cue(8.05, 'dramatic_hit', 'Hook: ₹75,000 fine badge slams locked', 0.72),

  // 02 Arrival at 10:30 PM
  cue(R.arrival + 0.35, 'whoosh_soft', 'Arrival: Side-track down dim multiplex aisle', 0.38),
  cue(16.10, 'paper_snap', 'Arrival: ₹500 twin tickets flashed before sitting', 0.44),
  cue(18.50, 'thud', 'Arrival: Recliner seat folds down gently', 0.44),

  // 03 Showtime 10:35 PM
  cue(R.showtime + 0.40, 'tick', 'Showtime: Auditorium clock clicks onto 10:35 PM', 0.50),

  // 04 Ads flood (10:35 -> 10:52)
  cue(R.ads_flood + 0.12 - WHOOSH_LEAD, 'whoosh', 'Ads flood: Whip pan to strobing neon ad reels', 0.48),
  cue(24.16, 'whoosh_soft', 'Ads flood: Commercial ad #1 flips to trailer', 0.44),
  cue(25.92, 'tick', 'Ads flood: Clock drags to 10:52 PM', 0.50),

  // 05 Delay MGX cutaway (timeline_span)
  cue(R.delay_mgx + 0.10, 'paper_snap', 'Delay MGX: Timeline strip opens', 0.48),
  cue(30.60, 'tick', 'Delay MGX: Public awareness bar appends', 0.45),
  cue(32.70, 'stamp_slam', 'Delay MGX: +22 MIN LATE marker locks', 0.62),

  // 06 3:00 AM doorstep
  cue(R.three_am + 0.40, 'los_clink', '3 AM porch: House keys jingle at front door', 0.44),
  cue(37.32, 'los_door', '3 AM porch: Teak door swings open tiredly', 0.50),

  // 07 CD proof laid in Consumer Court
  cue(R.cd_proof + 0.25, 'whoosh_soft', 'Court pivot: Hard cut to warm teakwood courtroom', 0.44),
  cue(43.46, 'los_clink', 'Court proof: Silver CD placed onto glass evidence tray', 0.58),
  cue(44.20, 'los_paper', 'Court proof: CC 70/2025 case file slides beside CD', 0.46),

  // 08 PVR lawyer defense (f1458-1571)
  cue(R.pvr_defense + 0.30, 'slide', 'PVR defense: Lawyer rises with defense brief', 0.44),
  cue(48.55, 'paper_snap', 'PVR defense: Folder snaps open on "private property"', 0.52),

  // 09 Rulebook opens
  cue(R.rulebook + 0.22, 'los_paper', 'Rulebook: Bound Ministry guideline flips open', 0.54),

  // 10 Rule MGX cutaway (ratio_compare: 2 min vs 22 min)
  cue(R.rule_mgx + 0.12, 'whoosh_soft', 'Rule MGX: Ratio compare grid slides in', 0.44),
  cue(58.54, 'ding', 'Rule MGX: 2 MIN approved PSA bar locks', 0.52),
  cue(61.10, 'dramatic_hit', 'Rule MGX: 22 MIN commercial ads bar towers (11x)', 0.68),

  // 11 Judge ruling + gavel slam
  cue(R.judge_ruling + 0.55, 'paper_snap', 'Verdict: Judge flips PVR excuse sheet aside', 0.48),
  cue(66.95, 'los_punch', 'Verdict: Heavy oak gavel slams on sounding block', 0.74),

  // 12 Final bill ledger overlay (20k + 5k + 50k = 75k)
  cue(70.10, 'stamp', 'Bill: ₹20,000 compensation ticks in', 0.54),
  cue(71.85, 'stamp', 'Bill: ₹5,000 litigation cost ticks in', 0.54),
  cue(73.75, 'stamp', 'Bill: ₹50,000 punitive fine ticks in', 0.58),
  cue(76.06, 'dramatic_hit', 'Bill: ₹75,000 grand total slams locked', 0.74),

  // 13 Interest warning
  cue(77.95, 'tick', 'Interest: 45-day compliance countdown ticks', 0.46),
  cue(79.42, 'stamp_slam', 'Interest: +9% P.A. penalty pill stamps in', 0.60),

  // 14 Payoff match-cut -> ₹3,409 / MIN
  cue(R.payoff + 0.12, 'whoosh_soft', 'Payoff: Match-cut back to cinema auditorium', 0.44),
  cue(86.14, 'cash', 'Payoff: ₹3,409/MIN karmic counter locks', 0.62),
  cue(87.90, 'chime_up', 'Payoff: Crisp resolved chord closing the story', 0.48),
];
