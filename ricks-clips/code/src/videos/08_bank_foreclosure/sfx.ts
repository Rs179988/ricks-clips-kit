// v3.3 Sound Design for 08_bank_foreclosure — 15-Shot Storyboard Synced Foley & Impacts (0.30-0.85 volume)
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // Shot 01: Bank exterior raid hook
  cue(0.35, 'whoosh', 'Shot 01: Opening reveal on Bank of America street with Warren, Police & Moving Truck', 0.46),
  cue(4.52, 'car_horn', 'Shot 01: Moving truck & police arrival on "police aur moving truck"', 0.56),
  cue(7.28, 'thud', 'Shot 01: Mover lifting bank chair toward truck on "kursi table"', 0.52),
  // Shot 02: Panicked manager behind counter
  cue(R.bridge - WHOOSH_LEAD, 'whoosh_soft', 'Shot 02: Cut to shocked manager inside bank', 0.44),
  cue(11.56, 'dramatic_hit', 'Shot 02: Exclamation sparks pop on "bank ka manager chaahkar bhi"', 0.70),
  // Shot 03: Florida 2011 3D wooden signpost
  cue(R.setup - WHOOSH_LEAD, 'whoosh_soft', 'Shot 03: Transition to sunny Florida 2011 signpost', 0.42),
  cue(15.60, 'pop_soft', 'Shot 03: FLORIDA 2011 wooden sign rises into frame', 0.48),
  // Shot 04: Sunny Florida House + PAID IN CASH badge
  cue(18.00, 'whoosh_soft', 'Shot 04: Cut to Warren outside Florida house', 0.42),
  cue(19.72, 'cash', 'Shot 04: PAID IN CASH 3D badge & cash stacks pop on "cash"', 0.58),
  // Shot 05: Bank of America Foreclosure Notice macro stamp
  cue(23.50, 'paper_snap', 'Shot 05: Bank of America notice slides into macro frame', 0.50),
  cue(27.00, 'stamp_slam', 'Shot 05: Red FORECLOSURE NOTICE stamp smashes paper on "foreclosure"', 0.74),
  // Shot 06: Manager laughing at counter
  cue(R.quote_mgr1 - WHOOSH_LEAD, 'whoosh', 'Shot 06: Cut to laughing manager at bank counter', 0.45),
  cue(33.16, 'buzz_wrong', 'Shot 06: Manager laughs off complaint on "Sir system mein galti"', 0.56),
  // Shot 07: Courtroom Judge + $2,534 Court Order
  cue(R.xray_wait - WHOOSH_LEAD, 'whoosh_soft', 'Shot 07: Cut to courtroom bench & Judge', 0.44),
  cue(38.00, 'thud', 'Shot 07: Judge slams wooden gavel on "order diya"', 0.62),
  cue(39.64, 'stamp', 'Shot 07: Giant COURT ORDER $2,534 slides beside Judge', 0.60),
  // Shot 08: 3-Calendar Month 1 -> Month 2 -> Month 5 + STILL NOT PAID!
  cue(43.20, 'tick', 'Shot 08: Calendar Month 1 pops on "pehla mahina"', 0.48),
  cue(44.96, 'tick', 'Shot 08: Calendar Month 2 pops on "phir doosra"', 0.50),
  cue(46.36, 'tick', 'Shot 08: Calendar Month 5 pops on "5 mahine"', 0.54),
  cue(48.00, 'chime_down', 'Shot 08: Red STILL NOT PAID! stamp slams on "bank ne ek paisa nahi"', 0.64),
  // Shot 09: Lawyer holding Special Seizure Order
  cue(R.twist_raid - WHOOSH_LEAD, 'riser', 'Shot 09: Tension riser on "asli khel yahan shuru hua"', 0.52),
  cue(54.72, 'paper_snap', 'Shot 09: Lawyer holds up giant SEIZURE ORDER with sparks', 0.54),
  // Shot 10: Bank Street Raid
  cue(57.64, 'vine_boom', 'Shot 10: Police + Moving Truck + Movers storm bank branch', 0.74),
  // Shot 11: Lawyer slams order on counter
  cue(R.quote_lawyer - WHOOSH_LEAD, 'whoosh', 'Shot 11: Cut to Lawyer confronting Manager at counter', 0.46),
  cue(62.48, 'stamp_slam', 'Shot 11: Lawyer slams SEIZURE ORDER onto counter on "patak kar"', 0.78),
  // Shot 12: Movers lifting computer & chairs
  cue(R.quote_mgr2 - WHOOSH_LEAD, 'whoosh', 'Shot 12: Cut to Movers seizing computer & red chairs', 0.46),
  cue(67.72, 'thud', 'Shot 12: Movers hoist bank computer & chair on "computer aur kursiyan"', 0.56),
  // Shot 13: Manager panics & yells stop
  cue(70.50, 'whoosh', 'Shot 13: Snap cut to terrified sweating Manager', 0.46),
  cue(71.32, 'record_scratch', 'Shot 13: Manager panics & yells stop on "chillaya"', 0.74),
  // Shot 14a: Giant $5,772 Bank of America Cheque
  cue(R.ending - WHOOSH_LEAD, 'whoosh_soft', 'Shot 14a: Cut to Lawyer & Warren holding $5,772 Cheque', 0.44),
  cue(76.44, 'cash_register', 'Shot 14a: Giant $5,772 cheque locks in on "$5772"', 0.76),
  // Shot 14b: 3D Cost Tower Breakdown
  cue(79.88, 'coins', 'Shot 14b: Rising 3D Fees + Truck + Police cost bars tally', 0.54),
  // Shot 15: Sunny Florida Lawn Finale (Sunglasses Warren + Loaded Moving Truck)
  cue(83.88, 'pop_soft', 'Shot 15: Cut to sunglasses Warren chilling outside Florida house', 0.48),
  cue(88.92, 'ding', 'Shot 15: Karmic punchline badge on "double bhar baitha"', 0.68),
];
