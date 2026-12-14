// ENGINE audio/SfxTrack: plays the story's SFX cues (@story/sfx) frame-exactly under the voice.
// Each cue is a <Sequence> starting on the frame of its real-time `t`, so it stays locked to the voice clock.
// No silent down-clamping is applied here: authored cue volumes (0.30-0.85, checked by gates) play cleanly.
import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {SFX} from '@story/sfx';
import {SFX_DEFAULT, sfxPath} from './sfx_api';

const FPS = 30;
const vol = (v?: number) => Math.max(0, v ?? SFX_DEFAULT);

export const SfxTrack: React.FC = () => (<>
  {SFX.map((c, i) => (
    <Sequence key={i} from={Math.max(0, Math.round(c.t * FPS))} layout="none" name={`sfx ${c.s}`}>
      <Audio src={staticFile(sfxPath(c.s))} volume={vol(c.v)} />
    </Sequence>
  ))}
</>);
