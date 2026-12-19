#!/usr/bin/env python3
"""ENGINE tool: build src/videos/<id>/timeline.ts from the real voice (identity timeline, no warp).
usage: python3 timeline.py <script.txt> <words.json> <voice.wav> <out timeline.ts>
  script.txt : narration with [shotname] beat markers and optional inline speaker tags:
               [hook] Clerk hanskar bola, [speak:clerk:antag:CLERK] 20 rupaye? [/speak] [court] aur case chal pada.
  words.json : Whisper / Gemini word timings [{"w": "He", "s": 0.0, "e": 0.24}, ...]  (or [[w, s, e], ...])
  voice.wav  : the loudnorm'ed voice (duration = END_REAL / VOICE_END)
Captions (CAPS): 1-3 words, break after punctuation, speaker switch, or pause > 0.25 s."""
import json
import math
import re
import subprocess
import sys
import difflib

scr, wj, wav, out = sys.argv[1:5]
norm = lambda s: re.sub(r"[^a-z0-9']", '', s.lower())
W = json.load(open(wj, encoding='utf-8'))
W = [(x['w'], x['s'], x['e']) if isinstance(x, dict) else tuple(x) for x in W]
W = [(w.strip(), round(s, 3), round(e, 3)) for w, s, e in W if w.strip()]

toks = []
marks = {}
open_sp = None
raw_spans = []  # (start_tok, end_tok, who, role, label)

raw_script = open(scr, encoding='utf-8').read()
# Split cleanly around [shot] and [speak:...]/[/speak] tags even when adjacent to words
chunks = re.split(r'(\[/?speak(?::[^\]]+)?\]|\[\w+\])', raw_script)
for ch in chunks:
    ch = ch.strip()
    if not ch:
        continue
    m_end = re.fullmatch(r'\[/speak\]', ch)
    if m_end:
        if open_sp is not None and len(toks) > open_sp[0]:
            raw_spans.append((open_sp[0], len(toks), open_sp[1], open_sp[2], open_sp[3]))
        open_sp = None
        continue
    m_sp = re.fullmatch(r'\[speak:([^\]]+)\]', ch)
    if m_sp:
        if open_sp is not None and len(toks) > open_sp[0]:
            raw_spans.append((open_sp[0], len(toks), open_sp[1], open_sp[2], open_sp[3]))
        parts = m_sp.group(1).split(':')
        who = parts[0].strip()
        role = parts[1].strip() if len(parts) > 1 and parts[1].strip() in ('protag', 'antag', 'other') else 'other'
        label = parts[2].strip() if len(parts) > 2 and parts[2].strip() else who.upper()
        open_sp = (len(toks), who, role, label)
        continue
    m_shot = re.fullmatch(r'\[(\w+)\]', ch)
    if m_shot:
        marks[len(toks)] = m_shot.group(1)
        continue
    for t in ch.split():
        if t.strip():
            toks.append(t.strip())

if open_sp is not None and len(toks) > open_sp[0]:
    raw_spans.append((open_sp[0], len(toks), open_sp[1], open_sp[2], open_sp[3]))

a, b = [norm(t) for t in toks], [norm(w[0]) for w in W]
sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
idx = {}
for blk in sm.get_matching_blocks():
    for k in range(blk.size):
        idx[blk.a + k] = blk.b + k


def wordOf(i):
    for j in range(i, len(toks)):
        if j in idx:
            return idx[j]
    return max(0, len(W) - 1)


def wordEndOf(i):
    for j in range(i, -1, -1):
        if j in idx:
            return idx[j]
    return wordOf(i)


dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav]).decode())
shot_real = {}
for i, name in sorted(marks.items()):
    shot_real[name] = 0.0 if not shot_real else W[wordOf(i)][1]

speaker_spans = []
word_speaker = {}
word_speaker_idx = {}
for st, en, who, role, label in raw_spans:
    if not W:
        continue
    matched_in_span = sum(1 for k in range(st, en) if k in idx)
    span_len = max(1, en - st)
    if matched_in_span / span_len < 0.5:
        print(f"WARN: [speak:{who}:{role}:{label}] matched only {matched_in_span}/{span_len} words against words.json — verify Roman Hindi spelling!", file=sys.stderr)
    wi0 = wordOf(st)
    wi1 = max(wi0, wordEndOf(en - 1))
    # Ceil start frame and floor end frame so speaker color/badge never leaks onto adjacent narrator captions.
    sf = math.ceil(W[wi0][1] * 30 - 1e-6)
    ef = max(sf, math.floor(W[wi1][2] * 30 + 1e-6))
    sp_idx = len(speaker_spans)
    span_obj = {'who': who, 'role': role, 'label': label, 'startFrame': sf, 'endFrame': ef}
    speaker_spans.append(span_obj)
    for wi in range(wi0, wi1 + 1):
        word_speaker[wi] = who
        word_speaker_idx[wi] = sp_idx

UNIT_WORDS = {
    'saal', 'saalaana', 'lakh', 'crore', 'hazaar', 'sau', 'din', 'mahina', 'mahine',
    'rupaye', 'rupaya', 'percent', 'dollar', 'dollars', 'million', 'billion',
    'minute', 'minutes', 'min', 'hour', 'hours', 'ghante', 'ghanta', 'second', 'seconds',
    'feet', 'foot', 'meter', 'meters', 'km', 'kg', 'gram', 'berth', 'seat', 'seats', 'coach',
}
norm_num = lambda s: re.sub(r'[,\.\?!;:]+$', '', s.strip())
is_num_tok = lambda s: bool(re.fullmatch(r'[\$₹]?\d[\d.,]*%?(?:st|nd|rd|th)?', norm_num(s)))
is_unit_tok = lambda s: norm(s) in UNIT_WORDS or norm_num(s).startswith('%')

def can_join(idx_prev):
    return (
        idx_prev + 1 < len(W)
        and not re.search(r'[,.?!;:]$', W[idx_prev][0])
        and W[idx_prev + 1][1] - W[idx_prev][2] <= 0.25
        and word_speaker.get(idx_prev + 1) == word_speaker.get(idx_prev)
    )

caps, cap_speakers, i = [], [], 0
while i < len(W):
    j = i
    while j - i < 2 and can_join(j):
        # Avoid stranding a standalone number at word #3 when the next word is its unit ("yeh aadmi | 6 saal").
        if j - i == 1 and is_num_tok(W[j + 1][0]) and can_join(j + 1) and is_unit_tok(W[j + 2][0]):
            break
        # Avoid >20 char 2-line wrapping on word #3 unless joining a number+unit pair.
        if j - i == 1 and not (is_num_tok(W[j][0]) and is_unit_tok(W[j + 1][0])):
            cand = ' '.join(W[k][0] for k in range(i, j + 2)).replace('"', '').replace('\u201c', '').replace('\u201d', '')
            if len(cand) > 20:
                break
        j += 1
    caps.append([i, j])
    cap_speakers.append(word_speaker_idx.get(i))
    i = j + 1

J = lambda o: json.dumps(o)
words = [[w, s, e] for w, s, e in W]
src = f'''// GENERATED by engine/tools/timeline.py from the real voice (identity timeline: staging clock = voice clock)
export const FPS = 30;
export const OLD_TOTAL = {round(dur * 30)};
export const WORDS: [string, number, number][] = {J(words)};
export const CAPS: [number, number][] = {J(caps)};
export const CAP_SPEAKERS: (number | null)[] = {J(cap_speakers)};
export const SHOT_START: Record<string, number> = {J({k: round(v * 30) for k, v in shot_real.items()})};
export const SHOT_REAL: Record<string, number> = {J(shot_real)};
export const WORDS_REAL: [string, number, number][] = WORDS;
export const SPEAKER_SPANS: {{who: string; role?: 'protag' | 'antag' | 'other'; label?: string; startFrame: number; endFrame: number}}[] = {J(speaker_spans)};
export const END_REAL = {dur:.2f};
export const VOICE_END = {dur:.3f};
export const WARP: [number, number][] = [[0, 0], [{dur:.3f}, {dur:.3f}]];
export const warp = (t: number) => t;
'''
open(out, 'w', encoding='utf-8').write(src)
print('shots', len(shot_real), 'words', len(W), 'caps', len(caps), 'speakers', len(speaker_spans), 'dur', round(dur, 2))
