// ENGINE audio/sfx_api: the types + helpers a story uses to write its sound-effect cues (src/videos/<id>/sfx.ts).
// Rendered by engine/audio/SfxTrack.tsx, checked by engine/check/check_av.ts (part of the gates).
//
// Rules (references/09_VOICEOVER_CAPTIONS_SFX.md):
//   - Allowed cue volume: 0.30-0.85 of voice scale (-16 LUFS master):
//       * Foley / UI / subtle transitions: 0.35-0.55 (default 0.45)
//       * Impacts / reveals / meme stings: 0.60-0.85
//   - Drop custom clips in public/sfx/meme/ and reference as 'meme/<name>' (.wav) or 'meme/<name>.mp3'
//   - one cue = one VISIBLE event on screen (a whip, a flash, a prop popping in, a stamp slam) - never "for fun"
//   - few cues: >= 0.35 s apart, at most ~1 per 1.2 s on average over any 6 s window; every cue has a `why`
import {WHIPS, FLASHES, KICKS, WHIP_EDITS} from '../camera/camera';
import {T, END_REAL} from '../core/clock';

/** names of the bundled library in public/sfx/<name>.wav (or custom 'meme/<name>') */
export type SfxName =
  | 'whoosh' | 'whoosh_soft' | 'swish' | 'riser' | 'pop' | 'pop_soft' | 'click' | 'tick' | 'ding' | 'chime_up' | 'chime_down'
  | 'thud' | 'impact' | 'coin' | 'coins' | 'cash' | 'shutter' | 'paper' | 'boing' | 'buzz_wrong' | 'shop_bell' | 'car_horn'
  | 'type' | 'stamp' | 'slide'
  | 'vine_boom' | 'record_scratch' | 'stamp_slam' | 'paper_snap' | 'weigh_beep' | 'dramatic_hit' | 'cash_register' | 'crowd_gasp'
  | `meme/${string}`
  | (string & {});

export type Sfx = {
  t: number;        // real seconds (voice clock) at which the sound STARTS
  s: SfxName;       // file public/sfx/<s>.wav, 'meme/<name>', or relative path inside public/
  v?: number;       // volume 0.30-0.85 (Foley/UI 0.35-0.55, impact/meme 0.60-0.85; default 0.45)
  why: string;      // what the viewer SEES at that moment
};
export const SFX_MIN = 0.3, SFX_MAX = 0.85, SFX_DEFAULT = 0.45;
export const SFX_FOLEY = 0.45, SFX_MEME = 0.72;

/** cue at the n-th occurrence of `word` inside staging beat `shot`, shifted by `off` seconds (negative = earlier) */
export const at = (shot: string, word: string, n = 1, off = 0) => Math.max(0, T(shot, word, n) + off);
/** a cue (clamps nothing - the audio gate reports out-of-range volumes instead of silently fixing them) */
export const cue = (t: number, s: SfxName, why: string, v = SFX_DEFAULT): Sfx => ({t: +t.toFixed(3), s, v, why});

/** whooshes must START before the move they belong to: the swish peaks ~0.12 s into the file */
export const WHOOSH_LEAD = 0.12;
/**
 * Suggested cues from the camera that is already in takes.ts: whip pans -> whoosh, white flashes -> shutter,
 * impact kicks -> thud. Use it as a starting point and DELETE what does not help - it is not mandatory.
 */
export function cameraSfx(o: {whip?: SfxName | null; flash?: SfxName | null; kick?: SfxName | null; v?: number} = {}): Sfx[] {
  const v = o.v ?? SFX_DEFAULT, out: Sfx[] = [];
  if (o.whip !== null) for (const w of WHIPS) out.push(cue(w.t - WHOOSH_LEAD, o.whip ?? 'whoosh', 'whip pan', v));
  if (o.whip !== null) for (const t of WHIP_EDITS) out.push(cue(t - WHOOSH_LEAD, o.whip ?? 'whoosh', 'in-take whip move', v));
  if (o.flash !== null) for (const f of FLASHES) out.push(cue(f.t, o.flash ?? 'shutter', 'white flash', v));
  if (o.kick !== null) for (const k of KICKS) out.push(cue(k.t, o.kick ?? 'thud', 'camera kick on an impact', Math.min(SFX_MAX, Math.max(v, 0.6))));
  return out.filter((c) => c.t >= 0 && c.t < END_REAL).sort((a, b) => a.t - b.t);
}
/** file path under public/ */
export const sfxPath = (s: string) => {
  if (s.startsWith('meme/')) return /\.[a-z0-9]+$/i.test(s) ? `sfx/${s}` : `sfx/${s}.wav`;
  return s.includes('/') ? s : `sfx/${s}.wav`;
};
