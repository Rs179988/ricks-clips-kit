// v4.0 Sound Design for 09_six_years_absent — Grounded Diegetic Foley & Impacts (0.30-0.85 volume)
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // Hook: Best Employee Award vs 6 years absent
  cue(0.25, 'whoosh', 'Hook: Reveal Joaquin with cash stack & Mayor with Best Employee trophy', 0.45),
  cue(4.12, 'cash', 'Hook: Cash stack pops on "poori salary"', 0.55),
  cue(9.20, 'ding', 'Hook: Golden Best Employee award gleams on "award dene bulaaya"', 0.60),
  // Setup: No fake ID, no hack, file confusion
  cue(R.setup - WHOOSH_LEAD, 'whoosh_soft', 'Setup: Transition to macro desk with crossed-out Fake ID & File', 0.44),
  cue(11.64, 'buzz_wrong', 'Setup: Red X stamps over Fake ID & Hack laptop', 0.52),
  cue(14.92, 'paper_snap', 'Setup: Official File Confusion folder snaps open', 0.54),
  // Plant: Spain Water Plant Office — empty desk
  cue(R.plant - WHOOSH_LEAD, 'whoosh_soft', 'Plant: Transition to Spain Water Plant office', 0.44),
  cue(18.96, 'pop_soft', 'Plant: Water plant pipes & supervisor desk reveal', 0.48),
  cue(23.48, 'thud', 'Plant: Empty chair & zero files on desk on "kursi par koi kaam hi nahi"', 0.54),
  // Crack: Water Board vs City Hall split-desk diagram
  cue(R.crack - WHOOSH_LEAD, 'whoosh', 'Crack: Transition to in-world Water Board vs City Hall X-ray', 0.46),
  cue(27.00, 'click', 'Crack: Water Board pointer lights up toward City Hall', 0.45),
  cue(29.60, 'click', 'Crack: City Hall pointer lights up toward Water Board', 0.45),
  cue(33.92, 'dramatic_hit', 'Crack: Red SYSTEM CRACK badge slams in the gap on "crack khul gayi"', 0.72),
  // Home: Calendar Month 1 -> Month 2 -> Year 6 + 30 Lakh/yr + Joaquin quote
  cue(R.home - WHOOSH_LEAD, 'whoosh_soft', 'Home: Transition to warm Spanish apartment living room', 0.44),
  cue(35.36, 'tick', 'Home: Calendar Month 1 pops on "pahla mahina"', 0.48),
  cue(36.68, 'tick', 'Home: Calendar Month 2 pops on "phir doosra"', 0.50),
  cue(38.48, 'tick', 'Home: Calendar Year 6 pops on "poora saal"', 0.54),
  cue(43.00, 'cash_register', 'Home: 30 Lakh/yr cash stack locks in on "30 lakh"', 0.68),
  // Stage: 20 Years Loyalty Award on City Hall Stage
  cue(R.stage - WHOOSH_LEAD, 'riser', 'Stage: Tension riser on "asli khel tab shuru hua"', 0.50),
  cue(55.28, 'pop_soft', 'Stage: City Hall 20 Years Service banner & podium reveal', 0.50),
  cue(61.52, 'chime_up', 'Stage: Mayor raises Golden Loyalty Plaque on "sammaanit"', 0.56),
  // Reveal: Mayor opens zero-attendance record
  cue(R.reveal - WHOOSH_LEAD, 'whoosh', 'Reveal: Snap push-in as Mayor opens record', 0.46),
  cue(64.96, 'paper_snap', 'Reveal: Employee record folder opens on "record khola"', 0.56),
  cue(67.88, 'record_scratch', 'Reveal: Red ATTENDANCE ZERO stamp slams as Mayor shocks on "zero"', 0.74),
  // Ending: Court fine vs 6 years salary & relaxation
  cue(R.ending - WHOOSH_LEAD, 'whoosh_soft', 'Ending: Pull back to Joaquin chilling at home', 0.44),
  cue(72.76, 'stamp', 'Ending: Court Fine paper stamps on the left on "fine lagaaya"', 0.54),
  cue(76.44, 'cash', 'Ending: 6 Years Salary & Relaxed cheque locks in on "poori salary"', 0.64),
];
