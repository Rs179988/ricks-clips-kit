// TEMPLATE sound effects: one cue per VISIBLE event, volume 0.30-0.85 (Foley 0.35-0.55, impacts/memes 0.60-0.85).
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(24 / 30, 'stamp_slam', 'Golden EvidenceSlam3D plaque slams onto diorama desk (frame 24)', 0.72),
  cue(R.quote - WHOOSH_LEAD, 'whoosh', 'Cut to MCU on antagonist interjection', 0.44),
  cue(R.cutaway - WHOOSH_LEAD, 'whoosh_soft', 'Cut to dark-radial CutawayStage explainer', 0.42),
  cue(4.35, 'dramatic_hit', 'Cutaway comparison stat slams into radial spotlight', 0.72),
];
