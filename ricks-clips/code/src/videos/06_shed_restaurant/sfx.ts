// 06_shed_restaurant sound effects: normalized 0.30-0.85, synced to visible beats & EvidenceSlam3D impacts.
import {type Sfx, cue, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  cue(6.0, 'stamp_slam', 'Gold #1 LONDON EvidenceSlam3D plaque slams above garden shed', 0.74),
  cue(R.fake_reviews_past - WHOOSH_LEAD, 'type', 'Oobah typing fake restaurant reviews on laptop desk', 0.44),
  cue(R.idea + 1.8, 'chime_up', 'Oobah eureka pose on fake restaurant idea', 0.50),
  cue(R.listing + 0.4, 'click', 'The Shed at Dulwich goes live on TripAdvisor laptop', 0.45),
  cue(R.cutaway_fake_food - WHOOSH_LEAD, 'whoosh_soft', 'Cut into dark-radial CutawayStage fake-food breakdown', 0.44),
  cue(R.cutaway_fake_food + 0.35, 'dramatic_hit', 'FAKE FOOD CutawayStage callout and 3D props pop in', 0.70),
  cue(R.five_star_photos + 0.3, 'shutter', '5-star fake food photo flash snap', 0.52),
  cue(R.climbing_ranks + 1.4, 'riser', 'Rankings climbing past 18,000+ London restaurants', 0.46),
  cue(58.0, 'vine_boom', 'Emerald RANK #1 EvidenceSlam3D slams onto diorama', 0.78),
  cue(R.phones_ringing + 0.3, 'shop_bell', 'VIP and food critic reservation calls start pouring in', 0.48),
  cue(R.critic_plea - WHOOSH_LEAD, 'whoosh', 'Cut to MCU on desperate speaking food critic', 0.45),
  cue(R.opening_night - WHOOSH_LEAD, 'whoosh_soft', 'Transition into candlelit November 2017 opening night', 0.44),
  cue(R.backstage_plan - WHOOSH_LEAD, 'whoosh', 'Cut to backstage MCU on smirking Oobah', 0.45),
  cue(R.backstage_plan + 2.6, 'record_scratch', 'Oobah reveals £1 frozen meal plan backstage', 0.68),
  cue(R.fancy_plating + 0.6, 'ding', 'Microwave ready meals plated onto fancy white dishes', 0.52),
  cue(R.critic_taste - WHOOSH_LEAD, 'whoosh', 'Cut to MCU on critic taking first bite', 0.45),
  cue(R.critic_taste + 3.4, 'crowd_gasp', 'Critic erupts in shock praising luxury taste', 0.68),
  cue(99.67, 'stamp_slam', 'Crimson £1 FROZEN receipt EvidenceSlam3D slams on finale', 0.78),
  cue(101.2, 'cash_register', 'Final karmic £1 microwave dinner punchline', 0.66),
];
