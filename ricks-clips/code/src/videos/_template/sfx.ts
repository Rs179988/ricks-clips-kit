// TEMPLATE sound effects: one cue per VISIBLE event, volume 0.30-0.85 (Foley 0.35-0.55, impacts/memes 0.60-0.85).
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(24 / 30, 'stamp_slam', 'Golden EvidenceSlam3D plaque slams onto diorama desk (frame 24)', 0.72),
  cue(R.wave - WHOOSH_LEAD, 'whoosh', 'Cut to close gesture on protagonist', 0.44),
];
