// v4.0 Sound Design for ep04_berth_54_train — Grounded Diegetic Foley & Meme Stings (0.30-0.85 volume)
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // 1. Hook: Confirmed Berth 54 vs 52-seat coach
  cue(0.25, 'whoosh', 'Hook: Camera reveals Ishan with Berth 54 ticket in 52-seat Coach A1', 0.45),
  cue(2.90, 'ding', 'Hook: Glowing Berth 54 ticket highlights', 0.55),
  cue(5.10, 'record_scratch', 'Hook: Red ONLY 52 SEATS stamp slams on screen', 0.72),
  // 2. Platform: Varanasi Night Station 10:45 PM
  cue(R.platform - WHOOSH_LEAD, 'whoosh_soft', 'Platform: Cut to Varanasi City night station & Train 15132', 0.44),
  cue(9.50, 'pop_soft', 'Platform: Train 15132 A1 destination board highlights', 0.46),
  // 3. Counting: Berths 50 -> 51 -> 52 -> DEAD END WALL
  cue(R.counting - WHOOSH_LEAD, 'whoosh_soft', 'Counting: Cut inside AC 2-Tier Coach A1 aisle', 0.44),
  cue(17.10, 'tick', 'Counting: Berth 50 plate highlights', 0.48),
  cue(18.10, 'tick', 'Counting: Berth 51 plate highlights', 0.50),
  cue(19.10, 'tick', 'Counting: Berth 52 plate highlights', 0.52),
  cue(20.20, 'thud', 'Counting: Dead-end stainless wall blocks Ishan with NO 54 sign', 0.68),
  // 4. Ticket Check: Macro 3D smartphone showing CNF / A1 / 54 / SU
  cue(R.ticket_check - WHOOSH_LEAD, 'whoosh', 'Ticket Check: Snap to 3D phone showing IRCTC booking', 0.45),
  cue(24.60, 'chime_up', 'Ticket Check: 100% CONFIRMED green stamp locks in', 0.60),
  // 5. Software Glitch: Server 54 vs Physical Coach 52
  cue(R.glitch - WHOOSH_LEAD, 'whoosh', 'Glitch: Cut to IRCTC Server vs Physical Coach split diorama', 0.46),
  cue(31.20, 'click', 'Glitch: Computer screen highlights 54 BERTHS feed', 0.48),
  cue(34.40, 'dramatic_hit', 'Glitch: Red SYSTEM GLITCH 54 vs 52 badge slams between server & coach', 0.74),
  // 6. Viral X Post & Netizen Roasts
  cue(R.viral_x - WHOOSH_LEAD, 'whoosh_soft', 'Viral X: Cut back to Ishan posting video on X', 0.44),
  cue(39.40, 'pop', 'Viral X: @IshanBajpai09 post card pops beside phone', 0.52),
  cue(41.80, 'pop_soft', 'Viral X: Funny roast reply bubbles pop in', 0.50),
  // 7. RailwaySeva Apology + 2 Passengers Affected
  cue(R.apology - WHOOSH_LEAD, 'whoosh_soft', 'Apology: Cut to RailwaySeva response & nervous official', 0.44),
  cue(46.50, 'paper_snap', 'Apology: Official RailwaySeva regret reply appears', 0.54),
  cue(48.80, 'buzz_wrong', 'Apology: 2 PASSENGERS AFFECTED alert flashes', 0.62),
  // 8. TTE Alternate Berth Resolution
  cue(R.tte_fix - WHOOSH_LEAD, 'whoosh_soft', 'TTE Fix: Cut to TTE allotting alternate berth inside coach', 0.44),
  cue(53.60, 'ding', 'TTE Fix: Green ALTERNATE BERTH ALLOTTED stamp locks in', 0.58),
  // 9. Ending: Irony Payoff
  cue(R.ending - WHOOSH_LEAD, 'whoosh_soft', 'Ending: Pull back to Ishan chilling on alternate berth', 0.44),
  cue(57.80, 'stamp', 'Ending: TICKET CONFIRMED vs SEAT 54 MISSING punchline cards lock in', 0.60),
];
