// 07_vip_lounge v2.1 SFX: normalized 0.30-0.85 Foley/meme cues synced to visible physical events.
import {type Sfx, cue, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  cue(1.6, 'paper_snap', 'Gold First Class ticket snaps into macro focus on VIP desk', 0.52),
  cue(R.setup - WHOOSH_LEAD, 'whoosh_soft', 'Camera crane glides into 360 Xi-an Airport VIP lounge', 0.42),
  cue(R.lounge + 0.4, 'chime_up', 'VIP lounge buffet and steaming noodle bowl reveal', 0.46),
  cue(R.trick + 4.8, 'stamp', 'Ticket date rescheduled at VIP check-in desk', 0.54),
  cue(R.quote1 - WHOOSH_LEAD, 'whoosh_soft', '3/4 OTS push-in onto smiling Female Manager', 0.42),
  cue(R.cutaway_loophole + 0.3, 'dramatic_hit', 'In-world 3D loophole counter & calendar activate over desk', 0.68),
  cue(R.cutaway_loophole + 5.8, 'tick', 'In-world 3D calendar flips forward one day', 0.44),
  cue(R.loop300 + 3.8, 'riser', 'In-world 3D loop counter accelerates toward 300x', 0.48),
  cue(R.caught + 1.8, 'buzz_wrong', 'Airline desk terminal triggers red 300x alert', 0.72),
  cue(R.quote2 - WHOOSH_LEAD, 'whoosh', '3/4 OTS push-in onto shocked Female Manager yelling', 0.46),
  cue(R.quote2 + 1.6, 'vine_boom', 'Manager yells 300 baar reschedule kaise', 0.76),
  cue(R.confront + 0.4, 'thud', '2nd airline staff rushes into lounge to confront Zhang', 0.54),
  cue(R.twist + 0.4, 'record_scratch', 'Twist reveal: Zhang broke zero airline rules', 0.68),
  cue(R.quote3 - WHOOSH_LEAD, 'whoosh_soft', 'Calm deadpan MCU on Zhang demanding full refund', 0.42),
  cue(R.settle + 0.5, 'cash_register', 'Airline forced to hand over 100% full refund', 0.72),
  cue(R.receipt + 1.5, 'stamp_slam', 'In-world flight board locks 300 VIP MEALS / 100% REFUND', 0.74),
];
