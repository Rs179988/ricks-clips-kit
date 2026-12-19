// CAPTIONS + SFX CHECKER: the captions say exactly the spoken words, in sync, in the Latin alphabet; the SFX are few,
// on screen events, 30-85 % volume, and peak >= -18 dBFS.   (gates.ts runs it; direct: npx tsx --tsconfig ... src/engine/check/check_av.ts)
//   CAPWORDS (hard) the captions skip, repeat or reorder words of the voice (CAPS must cover WORDS 0..n-1 in order)
//   CAPLEN   (hard) a caption longer than 3 words
//   CAPLANG  (hard) a caption contains a non-Latin letter (Hindi voice -> Roman Hindi captions; the caption font is Latin)
//   CAPTIME  (hard) a word ends before it starts, words go back in time, or a word lies outside the voice
//   CAPWIDE  (warn) a caption wider than ~20 characters (it would wrap to two lines)
//   CAPFLASH (warn) a caption on screen for less than 0.2 s (hard to read; merge with its neighbour if the voice allows)
//   SFXVOL   (hard) an SFX volume outside 0.30-0.85          SFXFILE  (hard) the sound file is missing in public/
//   SFXTIME  (hard) a cue before 0 s or after the voice       SFXSTACK (hard) two cues < 0.12 s apart (they smear)
//   SFXLOW   (hard) referenced SFX file peaks below -18 dBFS  SFXGAP   (warn) two cues < 0.35 s apart
//   SFXDENSE (warn) > 5 cues in a 6 s window                  SFXWHY   (warn) a cue without a reason (what you SEE when you hear it)
import * as fs from 'fs';
import * as path from 'path';
import {spawnSync} from 'child_process';
import * as TL from '@story/timeline';
import {WORDS, CAPS, VOICE_END} from '@story/timeline';
import {SFX} from '@story/sfx';
import {SFX_MIN, SFX_MAX, SFX_DEFAULT, sfxPath} from '../audio/sfx_api';

export type AvIssue = {kind: string; f: number; key: string; msg: string};
/** letters the caption font (Archivo Black, latin + latin-ext) can draw; digits, $ % & and normal punctuation */
const LATIN = /^[A-Za-z0-9À-ɏ'’"“”.,!?;:()\-–—$%&+\/#@*= ]*$/;
const capText = (a: number, b: number) => WORDS.slice(a, b + 1).map((w) => w[0]).join(' ').replace(/["”“]/g, '');

const PEAK_CACHE = new Map<string, number | null>();
export const SFX_MIN_PEAK_DB = -18;

/** Peak amplitude in dBFS for a WAV (fast pure-Node PCM parser) or non-WAV audio (ffmpeg volumedetect fallback). */
export function measurePeakDb(filePath: string): number | null {
  if (PEAK_CACHE.has(filePath)) return PEAK_CACHE.get(filePath)!;
  let peakDb: number | null = null;
  try {
    if (filePath.toLowerCase().endsWith('.wav')) {
      const buf = fs.readFileSync(filePath);
      if (buf.length >= 44 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WAVE') {
        let off = 12, fmt = 1, bits = 16;
        while (off + 8 <= buf.length) {
          const id = buf.toString('ascii', off, off + 4);
          const sz = buf.readUInt32LE(off + 4);
          const body = off + 8;
          if (id === 'fmt ' && body + 16 <= buf.length) {
            fmt = buf.readUInt16LE(body);
            bits = buf.readUInt16LE(body + 14);
          } else if (id === 'data') {
            const end = Math.min(buf.length, body + sz);
            let maxAbs = 0;
            if (fmt === 1 && bits === 16) {
              for (let p = body; p + 2 <= end; p += 2) {
                const v = Math.abs(buf.readInt16LE(p)) / 32768;
                if (v > maxAbs) maxAbs = v;
              }
              peakDb = maxAbs > 0 ? 20 * Math.log10(maxAbs) : -120;
            } else if (fmt === 3 && bits === 32) {
              for (let p = body; p + 4 <= end; p += 4) {
                const v = Math.abs(buf.readFloatLE(p));
                if (v > maxAbs) maxAbs = v;
              }
              peakDb = maxAbs > 0 ? 20 * Math.log10(maxAbs) : -120;
            }
            break;
          }
          off = body + sz + (sz & 1);
        }
      }
    }
    if (peakDb === null) {
      const res = spawnSync('ffmpeg', ['-nostats', '-i', filePath, '-af', 'volumedetect', '-f', 'null', '-'], {encoding: 'utf8'});
      const txt = `${res.stderr ?? ''}\n${res.stdout ?? ''}`;
      const m = /max_volume:\s*([-\d.]+)\s*dB/.exec(txt);
      if (m) peakDb = parseFloat(m[1]);
    }
  } catch {
    peakDb = null;
  }
  PEAK_CACHE.set(filePath, peakDb);
  return peakDb;
}

export function captions(): AvIssue[] {
  const out: AvIssue[] = [], add = (kind: string, t: number, key: string, msg: string) => out.push({kind, f: Math.round(t * 30), key, msg});
  let next = 0;
  CAPS.forEach(([a, b], i) => {
    const t = WORDS[a]?.[1] ?? 0, key = `cap${i}`;
    if (a !== next) add('CAPWORDS', t, key, `caption ${i} starts at word ${a}, expected ${next} ("${WORDS[next]?.[0]}")`);
    next = b + 1;
    if (b - a + 1 > 3) add('CAPLEN', t, key, `${b - a + 1} words: "${capText(a, b)}"`);
    const txt = capText(a, b);
    if (!LATIN.test(txt)) add('CAPLANG', t, key, `non-Latin text "${txt}" - write Hindi in Roman letters (tools/roman_hindi.py)`);
    if (txt.length > 20) add('CAPWIDE', t, key, `${txt.length} chars "${txt}"`);
    const nextStart = CAPS[i + 1] ? WORDS[CAPS[i + 1][0]][1] : WORDS[b][2] + 0.6, shown = Math.min(WORDS[b][2] + 0.6, nextStart) - t;
    if (shown < 0.2) add('CAPFLASH', t, key, `"${txt}" on screen ${shown.toFixed(2)} s`);
  });
  if (next !== WORDS.length) add('CAPWORDS', WORDS[next]?.[1] ?? 0, 'caps', `words ${next}..${WORDS.length - 1} never captioned`);
  WORDS.forEach((w, i) => {
    if (w[2] < w[1]) add('CAPTIME', w[1], `w${i}`, `"${w[0]}" ends ${w[2]} before it starts ${w[1]}`);
    if (i && w[1] < WORDS[i - 1][1] - 1e-3) add('CAPTIME', w[1], `w${i}`, `"${w[0]}" starts before the previous word`);
    if (w[1] < 0 || w[2] > VOICE_END + 0.05) add('CAPTIME', w[1], `w${i}`, `"${w[0]}" (${w[1]}-${w[2]} s) outside the voice (0-${VOICE_END} s)`);
  });
  // Speaker span leak guard: warn if a SPEAKER_SPAN starts while the prior caption is still visible on screen
  const spans = ((TL as any).SPEAKER_SPANS as {who: string; startFrame: number; endFrame: number}[] | undefined) ?? [];
  const capSpeakers = ((TL as any).CAP_SPEAKERS as (number | null)[] | undefined) ?? [];
  for (let si = 0; si < spans.length; si++) {
    const sp = spans[si];
    const tStart = sp.startFrame / 30;
    for (let ci = 0; ci < CAPS.length; ci++) {
      if (capSpeakers.length > 0 && capSpeakers[ci] === si) continue;
      const [a, b] = CAPS[ci];
      const endT = WORDS[b]?.[2] ?? 0;
      const nextStart = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : endT + 0.6;
      const shownEnd = Math.min(endT + 0.6, nextStart);
      if (WORDS[a]?.[1] <= tStart && tStart < shownEnd - 1e-4) {
        const midT = (WORDS[a][1] + endT) * 0.5;
        if (midT < tStart - 0.05) {
          add('CAPSPEAK_BLEED', tStart, `speak:${sp.who}`, `speaker "${sp.who}" startFrame ${sp.startFrame} (${tStart.toFixed(2)}s) overlaps prior caption "${capText(a, b)}"`);
        }
      }
    }
  }
  return out;
}

export function sfx(publicDir = path.resolve(process.cwd(), 'public')): AvIssue[] {
  const out: AvIssue[] = [], C = [...SFX].sort((a, b) => a.t - b.t);
  const add = (kind: string, t: number, key: string, msg: string) => out.push({kind, f: Math.round(t * 30), key, msg});
  C.forEach((c, i) => {
    const v = c.v ?? SFX_DEFAULT, key = `sfx ${c.s}@${c.t.toFixed(2)}`;
    if (!(v >= SFX_MIN - 1e-9 && v <= SFX_MAX + 1e-9)) add('SFXVOL', c.t, key, `volume ${v} (allowed ${SFX_MIN}-${SFX_MAX})`);
    const fp = path.join(publicDir, sfxPath(c.s));
    if (!fs.existsSync(fp)) {
      add('SFXFILE', c.t, key, `missing public/${sfxPath(c.s)} (python3 src/engine/tools/sfx_synth.py)`);
    } else {
      const peakDb = measurePeakDb(fp);
      if (peakDb !== null && peakDb < SFX_MIN_PEAK_DB) {
        add('SFXLOW', c.t, key, `peak ${peakDb.toFixed(1)} dBFS < ${SFX_MIN_PEAK_DB} dBFS (normalize via python3 src/engine/tools/sfx_synth.py --level)`);
      }
    }
    if (c.t < 0 || c.t > VOICE_END) add('SFXTIME', c.t, key, `at ${c.t} s, voice is 0-${VOICE_END} s`);
    if (!c.why || !c.why.trim()) add('SFXWHY', c.t, key, 'no reason given');
    if (i) {
      const g = c.t - C[i - 1].t;
      if (g < 0.12) add('SFXSTACK', c.t, key, `${(g * 1000).toFixed(0)} ms after ${C[i - 1].s}`);
      else if (g < 0.35) add('SFXGAP', c.t, key, `${(g * 1000).toFixed(0)} ms after ${C[i - 1].s}`);
    }
    const win = C.filter((d) => d.t >= c.t && d.t < c.t + 6).length;
    if (win > 5) add('SFXDENSE', c.t, key, `${win} cues in 6 s from ${c.t.toFixed(1)} s - keep only the ones that help`);
  });
  // Speaker span leak guard: warn if a SPEAKER_SPAN starts while the prior caption is still visible on screen
  const spans = ((TL as any).SPEAKER_SPANS as {who: string; startFrame: number; endFrame: number}[] | undefined) ?? [];
  const capSpeakers = ((TL as any).CAP_SPEAKERS as (number | null)[] | undefined) ?? [];
  for (let si = 0; si < spans.length; si++) {
    const sp = spans[si];
    const tStart = sp.startFrame / 30;
    for (let ci = 0; ci < CAPS.length; ci++) {
      if (capSpeakers.length > 0 && capSpeakers[ci] === si) continue;
      const [a, b] = CAPS[ci];
      const endT = WORDS[b]?.[2] ?? 0;
      const nextStart = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : endT + 0.6;
      const shownEnd = Math.min(endT + 0.6, nextStart);
      if (WORDS[a]?.[1] <= tStart && tStart < shownEnd - 1e-4) {
        const midT = (WORDS[a][1] + endT) * 0.5;
        if (midT < tStart - 0.05) {
          add('CAPSPEAK_BLEED', tStart, `speak:${sp.who}`, `speaker "${sp.who}" startFrame ${sp.startFrame} (${tStart.toFixed(2)}s) overlaps prior caption "${capText(a, b)}"`);
        }
      }
    }
  }
  return out;
}

if (process.argv[1]?.includes('check_av')) {
  const l = [...captions(), ...sfx()];
  for (const i of l) console.log(i.kind.padEnd(9), `f${i.f}`.padEnd(6), i.key.padEnd(18), i.msg);
  console.log(`\n${l.length} caption/sfx issues · ${CAPS.length} captions · ${SFX.length} sfx`);
}
