// v4.0 Sound Design for 10_lottery_math — Grounded Diegetic Foley & Impacts (0.30-0.85 volume)
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // 01 Hook: $26M / 200 Crore
  cue(0.25, 'whoosh', 'Hook: Jerry reveals $26,000,000 / 200 Crore board', 0.45),
  cue(4.5, 'cash', 'Hook: Cash pop on 200 crore rupaye jeet liye', 0.58),
  // 02 Legal Hook
  cue(R.legal_hook - WHOOSH_LEAD, 'whoosh_soft', 'Legal Hook: Investigator clipboard', 0.44),
  cue(9.5, 'stamp', 'Legal Hook: Green LEGAL stamp slams', 0.56),
  // 03 Setup: Jerry's General Store
  cue(R.setup - WHOOSH_LEAD, 'whoosh_soft', 'Setup: Jerrys General Store exterior', 0.44),
  // 04 Brochure
  cue(R.brochure - WHOOSH_LEAD, 'whoosh_soft', 'Brochure: New Lottery brochure', 0.44),
  cue(17.2, 'paper_snap', 'Brochure: Brochure opens', 0.54),
  // 05 Rules
  cue(R.rules - WHOOSH_LEAD, 'whoosh_soft', 'Rules: $5,000,000 rolldown rules', 0.44),
  cue(22.5, 'ding', 'Rules: $5,000,000 highlight', 0.54),
  // 06 Math X-ray
  cue(R.math - WHOOSH_LEAD, 'whoosh', 'Math: Chalkboard $1 = $1.12 X-ray', 0.48),
  cue(30.2, 'chime_up', 'Math: +12c profit per ticket', 0.56),
  // 07 Loophole
  cue(R.loophole - WHOOSH_LEAD, 'whoosh', 'Loophole: Lottery Company building', 0.48),
  cue(35.8, 'dramatic_hit', 'Loophole: Red LOOPHOLE! stamp slams', 0.72),
  // 08 Win 1
  cue(R.win1 - WHOOSH_LEAD, 'whoosh_soft', 'Win1: $3,600 -> $6,300', 0.46),
  cue(41.2, 'cash_register', 'Win1: $6,300 cash register', 0.62),
  // 09 Win 2
  cue(R.win2 - WHOOSH_LEAD, 'whoosh_soft', 'Win2: $8,000 -> $15,000+', 0.46),
  cue(46.2, 'cash_register', 'Win2: $15,000+ cash register', 0.64),
  // 10 Quote
  cue(R.quote - WHOOSH_LEAD, 'whoosh_soft', 'Quote: Jerry laughs', 0.44),
  // 11 Grind
  cue(R.grind - WHOOSH_LEAD, 'riser', 'Grind: 10 hours sorting tickets', 0.48),
  cue(55.5, 'paper_snap', 'Grind: Ticket stacks', 0.52),
  // 12 Big Win
  cue(R.bigwin - WHOOSH_LEAD, 'whoosh', 'BigWin: $26,000,000 / 200 Crore', 0.50),
  cue(61.0, 'chime_up', 'BigWin: 200 crore celebration', 0.65),
  // 13 Audit
  cue(R.audit - WHOOSH_LEAD, 'whoosh', 'Audit: State Investigator arrives', 0.48),
  cue(66.0, 'thud', 'Audit: Clipboard thud', 0.55),
  // 14 Verdict
  cue(R.verdict - WHOOSH_LEAD, 'whoosh_soft', 'Verdict: Tickets, Rules, Math check', 0.46),
  cue(73.5, 'stamp', 'Verdict: All Legal stamp', 0.62),
  // 15 Ending
  cue(R.ending - WHOOSH_LEAD, 'whoosh_soft', 'Ending: Lottery Closed & Jerry chilling', 0.45),
  cue(79.5, 'cash', 'Ending: 200 Crore safe at home', 0.62),
];
