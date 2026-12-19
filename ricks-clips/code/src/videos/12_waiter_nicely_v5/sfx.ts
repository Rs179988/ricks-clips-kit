// Grounded legal-drama Foley for 12_waiter_nicely (zero cartoon/meme SFX).
import { type Sfx, cue, cameraSfx, WHOOSH_LEAD } from '../../engine/audio/sfx_api';
import { SHOT_REAL as R } from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  // 01 Hook
  cue(0.05, 'los_clink', 'Hook: Ceramic dirty masala plate clinks on steel pass (CC0 Lots of Sounds)', 0.50),
  cue(0.80, 'whoosh', 'Hook: Orbit pullback revealing waiter & manager clash', 0.44),
  cue(5.26, 'thud', 'Hook: Rajinder fist lands on stainless steel pass', 0.52),
  cue(6.26, 'paper_snap', 'Hook: Whip match-cut to £7,185 amber ledger', 0.54),
  cue(8.20, 'dramatic_hit', 'Hook: £7,185 figure slams locked', 0.72),

  // 02 Setup + Scotland-India restaurant + 3-year ledger
  cue(R.setup, 'shop_bell', 'Setup: Dunblane restaurant exterior door chime', 0.42),
  cue(12.73, 'los_clink', 'Setup: Clean ceramic bowls stacked neatly (CC0 Lots of Sounds)', 0.44),
  cue(14.16, 'los_paper', 'Setup: Archival 2022-2025 timeline ledger opens (CC0 Lots of Sounds)', 0.48),
  cue(16.26, 'stamp', 'Setup: Hollow RECORDS: ??? mark inside pause', 0.58),

  // 03 Empty binder
  cue(R.no_records + 0.2, 'paper_snap', 'No records: Empty CONTRACT binder sleeve flipped', 0.50),
  cue(18.66, 'los_paper', 'No records: Empty PAYSLIPS plastic sleeve rustles (CC0 Lots of Sounds)', 0.50),

  // 04 Holiday ask + tension turn
  cue(R.holiday_ask + 0.35, 'slide', 'Holiday ask: Pocket shift notebook slides across steel', 0.46),
  cue(22.40, 'tick', 'Holiday ask: Knuckle taps ticked holiday days', 0.45),
  cue(23.66, 'slide', 'Mood turn: Notebook flicked harshly back', 0.50),
  cue(24.26, 'thud', 'Mood turn: Swinging porthole door bumps ajar', 0.52),

  // 05 Dishes shift + shadow ambush
  cue(R.dishes_shift + 0.06, 'whoosh_soft', 'Shift: Asif pushes through swinging porthole door', 0.44),
  cue(27.86, 'los_clink', 'Shift: Bus-tray of dirty plates set on sink bay (CC0 Lots of Sounds)', 0.50),
  cue(30.92, 'thud', 'Pause ambush: Heavy boss footsteps stop behind Asif', 0.50),

  // 06 Manager shout
  cue(R.manager_shout - WHOOSH_LEAD, 'whoosh', 'Shout: Whip pan onto furious manager in aisle', 0.52),
  cue(32.20, 'los_punch', 'Shout: Heavy stainless counter slam freezing cooks (CC0 Lots of Sounds)', 0.66),

  // 07-08 Quotes
  cue(R.waiter_quote + 0.1, 'whoosh_soft', 'Waiter quote: Reverse OTS onto calm Asif', 0.36),
  cue(38.93, 'los_punch', 'Manager explode: Palm slams counter rattling plate (CC0 Lots of Sounds)', 0.60),
  cue(40.66, 'dramatic_hit', 'Manager quote: DOLLY_ZOOM_VERTIGO on "You have to go!"', 0.76),

  // 09 Taunt + folded apron
  cue(R.taunt + 0.35, 'paper', 'Taunt: Asif unties apron calmly', 0.40),
  cue(45.20, 'thud', 'Pause: Neatly folded apron laid square on steel pass', 0.44),

  // 10 Walk out -> Tribunal arrival
  cue(46.20, 'los_door', 'Exit: Heavy steel back door swings into rainy dusk (CC0 Lots of Sounds)', 0.58),
  cue(48.60, 'los_door', 'Tribunal bridge: Oak double doors swing open (CC0 Lots of Sounds)', 0.52),

  // 11 Court lie + LIE EXPOSED split
  cue(R.court_lie + 0.7, 'slide', 'Court lie: Boss slides single flimsy sheet forward', 0.46),
  cue(53.54, 'whoosh_soft', 'Court lie: Cut to BOSS CLAIM vs ACTUAL EVENT', 0.44),
  cue(55.06, 'dramatic_hit', 'Court lie: ACTUAL EVENT "Fired" slams in', 0.62),
  cue(56.16, 'stamp_slam', 'Pause: Crimson LIE EXPOSED stamp locks', 0.68),

  // 12 Judge rejects + records box + 3 breaches + boss slump
  cue(57.26, 'paper_snap', 'Judge: Turns flimsy excuse page face down', 0.48),
  cue(58.33, 'stamp_slam', 'Judge: First wooden gavel slam', 0.70),
  cue(59.60, 'paper_snap', 'Audit box: Red-taped archive box opens', 0.50),
  cue(62.83, 'stamp', 'Audit node 1: NO CONTRACT', 0.54),
  cue(65.16, 'stamp', 'Audit node 3: UNPAID HOLIDAY', 0.58),
  cue(68.53, 'stamp_slam', 'Pause: Echoing gavel drop launches 5 fines', 0.66),

  // 13 Five penalties fanned + rapid breakdown
  cue(R.penalties_list + 0.12, 'paper_snap', '5 fines: First sheet fanned', 0.44),
  cue(69.70, 'paper_snap', '5 fines: Mid sheets fanned', 0.44),
  cue(70.35, 'paper_snap', '5 fines: Final sheet fanned', 0.44),
  cue(73.06, 'cash', 'Penalty 1: Holiday pay £2,718.66 locks', 0.56),
  cue(75.93, 'ding', 'Penalty 2: Compensatory £2,269.00 locks', 0.54),
  cue(78.83, 'ding', 'Penalty 3: No contract £976.80 locks', 0.52),
  cue(81.26, 'ding', 'Penalty 4: Basic award £732.60 locks', 0.52),
  cue(83.40, 'ding', 'Penalty 5: Notice pay £488.40 locks', 0.52),
  cue(84.40, 'riser', 'Riser leading into grand total £7,185.46', 0.46),

  // 14 Grand total + brass tribunal seal
  cue(87.33, 'dramatic_hit', 'Total bill: £7,185.46 locks on amber ledger', 0.74),
  cue(88.26, 'stamp_slam', 'Total seal: Brass tribunal seal drops on .46', 0.68),

  // 15 Ironic lone-plate payoff + loop
  cue(89.33, 'los_clink', 'Ending match-cut: Circular seal -> lone dirty curry plate (CC0 Lots of Sounds)', 0.50),
  cue(91.46, 'slide', 'Ending payoff: Crimson-wax £7,185.46 envelope slides beside plate', 0.48),
  cue(92.40, 'chime_up', 'Ending: Warm resolved chord closing the story', 0.46),
];
