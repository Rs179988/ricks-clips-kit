// TEMPLATE v3.0 sound effects: one cue per VISIBLE event, volume 0.30-0.85 (Foley 0.35-0.55, impacts/memes 0.60-0.85).
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';

export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(24 / 30, 'paper_snap', 'Hero opens file at DeskStation (frame 24)', 0.48),
  cue(R.quote - WHOOSH_LEAD, 'whoosh', 'SplineCamera push-in to speaking staff', 0.44),
  cue(R.ending - WHOOSH_LEAD, 'whoosh_soft', 'Calm crane pull-back into karmic ending', 0.42),
  cue(4.35, 'dramatic_hit', 'Hero points to final proof on ending beat', 0.72),
];
