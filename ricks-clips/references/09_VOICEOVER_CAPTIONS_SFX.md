# Stage 2–3 — Voiceover, Gemini Transcription, Roman Hindi, BGM & Foley (v3.1)

The user's voiceover is the **master clock**: picture, captions, camera triggers, BGM shifts, and Foley lock to the voice — never the reverse.

## 1. Non-Negotiable Audio & Caption Rules
- **Voice = Untouched Master:** Never trim pauses, speed-shift, or denoise unless the user explicitly asks to run `voice-cleanup/SKILL.md`. Only linear loudness levelling (`-16 LUFS`, `48 kHz`) is allowed.
- **Exact Verbatim Captions:** Same words, same order, same meaning. Never translate, summarize, or swap synonyms.
- **Caption Language:** English VO → English captions; Hindi/Hinglish VO → **Roman Hindi** (Hindi in English letters, e.g., `paise bachana zaroori hai`; English words keep English spelling like `credit card`, `UPI`, `VIP lounge`). **Never Devanagari on screen** (caught by `CAPLANG`).
- **Speaker-Colored Captions (`Video.tsx`):** 1–3 words (preserving natural proper-noun/acronym capitalization from `WORDS`; never blindly lowercasing `ID`/`UPI`/`Spain`), Archivo Black + black stroke at ~70% height (strictly clear of foreground 3D meshes and zero raw `[speak:...]` leaks). Narrator = white `#fff`; `[speak:...]` interjections = **Amber Gold `#ffd454`** (protag) or **Ice Cyan `#72e5ff`** (antag) + compact `[LABEL]` badge locked per caption via `CAP_SPEAKERS` (`getCaptionSpeaker` — zero bleed onto adjacent narrator tails).

## 2. Stage 2 → Stage 3 Commands (Inside `ricks-clips/code/`)

### Step 1 · Transcribe + Prep WAV (`gemini-transcribe-1`)
Drop the raw VO into root `voice_inbox/<story>.mp3` (or `.wav`/`.mpeg`), then run the shortcut:
```bash
node scripts/transcribe_gemini.mjs --story <story> [--lang hi-IN|en-US|auto] [--script src/videos/<story>/source/script.txt]
```
*(Explicit path form also supported: `--input <audio> --prep-wav public/<story>/voice.wav --out src/videos/<story>/source/words.json`.)*
- **Zero-Drift Guarantee:** When `--prep-wav` (or `--story`) is active, `transcribe_gemini.mjs` prepares the `48 kHz -16 LUFS` WAV first, checks `ffprobe` duration drift (`<= 0.15s` guard), and transcribes **that exact `voice.wav`** so VBR MP3 seek drift is eliminated.
- **Offline fallback:** `python3 src/engine/tools/transcribe.py prep <raw> public/<story>/voice.wav` + `transcribe.py words ...` (or `asr_sherpa.py`).

### Step 2 · Hindi → Roman Hindi (Hindi/Hinglish Audio Only)
```bash
python3 src/engine/tools/roman_hindi.py draft src/videos/<story>/source/words.json review.tsv
# Review & clean every row in the roman column (zero Devanagari, natural Indian Hinglish spelling)
python3 src/engine/tools/roman_hindi.py apply src/videos/<story>/source/words.json review.tsv src/videos/<story>/source/words_roman.json
```
Spelling standard: `hai, hain, nahi, kya, kyun, aur, bhi, toh, mein, main, paise, bahut, zyada, kyunki, chahiye, achha`; English nouns in English (`loan, UPI, EMI, airport`); digits stay digits (`300, 2026`).

### Step 3 · Generate `timeline.ts` + `SPEAKER_SPANS`
Copy `words.txt` (or `words_roman.txt`) into `script.txt`, add `[shot]` tags and inline `[speak:who:role:LABEL]...[/speak]` spans (max 2–3 per episode, 3–9 words each):
```text
[intro] Manager hanskar boli, [speak:manager:antag:MANAGER] Sir, yeh allowed nahi hai! [/speak] [ending] Par rule book mein kuch aur likha tha.
```
Generate `timeline.ts`:
```bash
python3 src/engine/tools/timeline.py script.txt words.json|words_roman.json public/<story>/voice.wav src/videos/<story>/timeline.ts
```
- `timeline.py` strips `[speak:...]` tags cleanly from `WORDS`/`CAPS`, keeps number+unit pairs (`6 saal`, `30 lakh`, `54 berth`) grouped together, emits frame-accurate `SPEAKER_SPANS` (`ceil`/`floor`) + per-caption `CAP_SPEAKERS`, exports `export const WORDS_REAL = WORDS;`, and warns loudly if `< 50%` of words inside any `[speak:...]` span fail to match.

## 3. Mandatory BGM Bed & Grounded Diegetic Foley (`src/videos/<story>/sfx.ts`)
- **Required Act-Shifting BGM Bed (`AUDIO.bed`):** Every episode MUST layer a continuous, subtle act-shifting BGM bed (`setup → tension build → midpoint turn riser/drop → karmic payoff resolve`) cleanly ducked to **`-22 to -28 LUFS`** under the `-16 LUFS` voiceover. `Video.tsx` automatically ducks `AUDIO.bed` for `0.25s` before major impacts.
- **Grounded Foley Only (NO Cartoon/Slapstick SFX in Serious or Ironic Stories):** Strictly ban mismatched cartoon/slapstick SFX (`boing`, `squeak`, wacky slide-whistles) inside serious, investigative, legal, or ironic stories. Use grounded diegetic Foley synced to physical hits, footsteps, chair scrapes, paper/stamp slams, doors, vehicles, and registers.

Library: `public/sfx/*.wav` (48 kHz, `-16.0 LUFS` / `-1.5 dBFS` transient peak) + drop-in custom folder `public/sfx/meme/` (`'meme/<name>'`).

| Category | Volume Tier (`SFXVOL: 0.30–0.85`) | Grounded Examples |
|---|---|---|
| **Foley / UI / Transitions** | `0.35–0.55` (`0.45` default) | `whoosh`, `whoosh_soft`, `swish`, `pop_soft`, `click`, `tick`, `type`, `paper_snap`, `slide`, `shutter`, `weigh_beep` |
| **Payoff / Physical Accents** | `0.45–0.65` | `ding`, `chime_up`, `chime_down`, `coin`, `cash`, `thud`, `stamp`, `buzz_wrong`, `shop_bell`, `car_horn` |
| **Impacts / Twists / Stings** | `0.60–0.85` (`0.72` recommended) | `vine_boom`, `record_scratch`, `stamp_slam`, `dramatic_hit`, `cash_register`, `crowd_gasp`, `meme/<name>` |

- **Placement Rules:** 1 cue = 1 **visible** physical event (write a concrete `why`). ~1 cue every `1.5–3s`, `>= 0.35s` apart, `<= 5` in any `6s`. Whooshes lead by `WHOOSH_LEAD` (`0.12s`); hits land on the exact impact frame.
- **Custom SFX Normalization:** Drop `.wav`/`.mp3` in `public/sfx/meme/` and run `python3 src/engine/tools/sfx_synth.py --level public/sfx/meme/<file>`.
