// ENGINE camera/sfxPunch: FOV-only 2-4 frame micro-punch on impact/meme SFX cues (+1.5° to +3.0° damped spring decay).
// Strictly modifies camera FOV (never position/orientation), so CAMFACE and SNAP gates stay untouched.
import type {Sfx} from '../audio/sfx_api';

const FPS = 30;
const PUNCH_SOUNDS = new Set([
  'impact', 'dramatic_hit', 'vine_boom', 'stamp_slam', 'stamp',
  'record_scratch', 'crowd_gasp', 'cash_register', 'thud',
]);

function isPunchCue(c: Sfx): boolean {
  const base = c.s.split('/').pop()?.replace(/\.\w+$/, '') ?? c.s;
  return c.s.startsWith('meme/') || PUNCH_SOUNDS.has(base) || (c.v ?? 0.45) >= 0.60;
}

/** Returns subtle positive FOV delta (+1.5° to +3.0° over 2-4 frames) for active impact/meme SFX cues. */
export function sfxCameraPunch(frame: number, sfxCues: readonly Sfx[]): number {
  let delta = 0;
  for (const c of sfxCues) {
    if (!isPunchCue(c)) continue;
    const startF = Math.round(c.t * FPS);
    const df = frame - startF;
    if (df < 0 || df > 4) continue;
    const vNorm = Math.min(1, Math.max(0, ((c.v ?? 0.65) - 0.50) / 0.35));
    const amp = 1.5 + 1.5 * vNorm; // 1.5° .. 3.0° peak
    const rise = Math.min(1, (df + 0.5) / 1.1);
    const decay = Math.exp(-df * 0.68);
    delta = Math.max(delta, amp * rise * decay);
  }
  return delta;
}
