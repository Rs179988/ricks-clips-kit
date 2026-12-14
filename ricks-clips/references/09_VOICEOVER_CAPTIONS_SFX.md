# Voiceover → captions → sound effects
For when the user gives a finished voiceover. The voice is the master clock: the picture, captions and SFX are built to it, never the other way round. Everything here is added on top of the existing style (02–08); it changes none of it.

## Rules that never bend
- **The voice is not edited.** No trimming, pause removal, speed change or reordering — only its loudness (gain) is levelled. (Don't run voice-cleanup / pause trimming on a provided voiceover unless the user asks.)
- **Captions say exactly what is spoken**: same words, same order, same meaning. Never translate, summarise, "fix" grammar or swap in synonyms. If the speaker misspoke, the caption shows what was said.
- **Caption language follows the voice:**
  | Voice | Captions |
  |---|---|
  | English | English |
  | Hindi (incl. Hinglish) | **Roman Hindi** — the Hindi words written in English letters (`paise bachana zaroori hai`). English words said inside Hindi keep their English spelling (`credit card`, `loan`, `interest`). |
  Never Devanagari on screen (the caption font is Latin-only and the audience reads Roman Hindi), never an English translation of a Hindi line.
- **Caption style & speaker separation (`Video.tsx`):** 1–3 words, lowercase, Archivo Black + black stroke at ~70 % height, hard swap, word-synced. Narrator text is crisp white `#fff`; inline quoted character speech (`SPEAKER_SPANS`) displays **Amber Gold `#ffd454`** (protagonist) or **Ice Cyan `#72e5ff`** (antagonist) + compact uppercase `[LABEL]` badge.
- **SFX at 30–85 % gain tiers** (`0.35–0.55` Foley/UI/transitions, `0.60–0.85` impacts/meme stings with `-16 LUFS` voice at `1.0`), only on something the viewer sees. Custom clips live in `public/sfx/meme/`.

## Step 1 · Level the voice (gain only)
```
python3 src/engine/tools/transcribe.py prep <user_file> public/<id>/voice.wav
```
Two-pass linear loudnorm to −16 LUFS, 48 kHz. The tool fails if the length changed.

## Step 2 · Word timings (`gemini-transcribe-1` or local Whisper)
Preferred Stage 3 workflow using the official Gemini Transcribe 1 API (`GEMINI_API_KEY` from env):
```bash
node scripts/transcribe_gemini.mjs --input <user_audio> --prep-wav public/<id>/voice.wav --out src/videos/<id>/source/words.json [--script user_script.txt] [--lang auto|en-US|hi-IN]
```
- Uses `gemini-transcribe-1` (`AudioTranscriptionConfigMode.VERBATIM`, `wordTimestamp: true`, optional `customVocabulary` from `--script`) to output `words.json` (with `startFrame`/`endFrame` @ 30 fps), `.meta.json`, and `.txt`.
- Offline / local fallback when running Python Whisper directly:
```
python3 src/engine/tools/transcribe.py words public/<id>/voice.wav words.json [--script user_script.txt]
```
- Read `words.txt` start to finish. Listen around any uncertain words (`words.meta.json`).
- Never translate, summarise, or re-time spoken audio: the voice wins.

## Step 3 · Hindi → Roman Hindi (Hindi voice only)
```
python3 src/engine/tools/roman_hindi.py draft words.json review.tsv      # draft spelling for every word
#   -> read and correct EVERY row of the roman column
python3 src/engine/tools/roman_hindi.py apply words.json review.tsv words_roman.json
```
Spelling: write it the way the audience types Hinglish in comments, and keep it consistent inside the video.
- common words: hai, hain, nahi, kya, kyun, aur, bhi, toh, mein, main, ke/ki/ka/ko, se, paise, bahut, zyada, kyunki, chahiye, achha
- long vowels: aa/ee/oo inside words (aap, paani, theek), short at the end (ki, bhi, paisa, ladka)
- nukta sounds: z (zyada), f (fayda), kh (kharcha), q only if the speaker says it
- English words → English spelling (credit score, EMI, SIP, UPI, investment); numbers stay digits (500, 2027)
- one row = one spoken token; `apply` splits a row like `500 rupaye` into words and shares out its time, so sync stays exact

`apply` refuses Devanagari, empty rows or a changed row count.

## Step 4 · Timeline & Inline Speaker Spans (`[speak:who:role:LABEL]`)
Copy `words.txt` (or `words_roman.txt`) into `script.txt`, then insert `[shot]` markers plus optional inline character-dialogue spans (`2–3` per episode, `3–9` words each) for lines voiced in character inside the single VO track:
```text
[intro] Clerk hanskar bola, [speak:clerk:antag:CLERK] 20 rupaye? [/speak] [cutaway] Fifteen versus sixteen.
```
Don't retype spoken words — `timeline.py` strips `[speak:...]` / `[/speak]` cleanly before building `WORDS`/`CAPS` and emits typed `SPEAKER_SPANS` (`isSpeaking(SPEAKER_SPANS, who, f)` in `clock.ts`) + breaks `CAPS` cleanly on speaker changes:
```bash
python3 src/engine/tools/timeline.py script.txt words.json|words_roman.json public/<id>/voice.wav src/videos/<id>/timeline.ts
```
Then stage / takes / set as usual (`01–11`). `set.tsx`: `AUDIO.voice = '<id>/voice.wav'`. When `AUDIO.bed` is set (`-28 to -32 LUFS`), `Video.tsx` automatically ducks the bed silently for `0.25 s` right before high-impact/meme SFX hits.

## Step 5 · Sound effects (`src/videos/<id>/sfx.ts`)
Library: `public/sfx/*.wav` (33 clips at **48 kHz**, normalized to **−16.0 LUFS** or **−1.5 dBFS peak** for < 0.3 s transients via `src/engine/tools/sfx_synth.py`), plus a drop-in folder `public/sfx/meme/` for custom Indian/viral meme audio (`'meme/<name>'`).

| sound | tier | use it for |
|---|---|---|
| whoosh / whoosh_soft / swish | Foley (0.35–0.50) | whip pan, fast travel, something flying past / a hand or card moving fast |
| riser | Build (0.40–0.55) | tension in the 1 s before the turn ("You see…") — rarely |
| pop / pop_soft / click / tick / type | UI / Pop (0.35–0.50) | object, label, counter or clock tick, phone UI, typing |
| ding / chime_up / chime_down / coin / coins / cash | Payoff (0.45–0.65) | realisation, good/bad outcome, money landing |
| paper / paper_snap / slide / shutter | Foley (0.40–0.55) | snappy paper flick, document card slide, white flash |
| thud / stamp / boing / buzz_wrong / shop_bell / car_horn | Accent (0.45–0.65) | landing, stamp, comic bounce, wrong choice, door/horn |
| **vine_boom / record_scratch / stamp_slam / dramatic_hit** | **Punch/Meme (0.60–0.85)** | **big reveal, ironic freeze, desk gavel/stamp slam, twist hit** |
| **weigh_beep / cash_register / crowd_gasp** | **Foley/Reaction (0.50–0.80)** | **digital scale beep, register drawer ka-ching, crowd gasp** |
| **`meme/<name>` (`public/sfx/meme/`)** | **Meme/Punch (0.60–0.85)** | **drop any custom `.wav`/`.mp3` meme clip in `public/sfx/meme/`** |

How to place them:
- **One cue = one visible event.** If you can't write the `why` (what we SEE), there is no cue.
- `t` is when the file starts. Hits (`pop`, `thud`, `stamp_slam`, `vine_boom`) start **on the frame** the thing lands or appears. Whooshes start `WHOOSH_LEAD` (0.12 s) **before** the move. `cameraSfx()` suggests cues for the whips, flashes and kicks already in `takes.ts`; keep only the useful ones.
- Lock cues to the story with `at(shot, word, n, offset)` or to staging frames (`R.shot + frame / 30`), so they move when the timeline is regenerated.
- **Few:** about 1 cue every 1.5–3 s on average, ≥ 0.35 s apart, never more than 5 in any 6 s. Not every cut, not every caption.
- **Keep the voice clear.** Noise-type sounds (`whoosh`, `swish`, `paper_snap`) can sit under speech. Tonal/meme sounds (`ding`, `vine_boom`, `record_scratch`, `cash_register`) hit best in a breath gap or on the turn word, not burying a stressed syllable.
- **Gain tiers (`0.30–0.85` allowed by `SFXVOL`):**
  - **Foley / UI / transitions:** `0.35–0.55` (`0.45` default)
  - **Impact / Meme / Punch stings:** `0.60–0.85` (`0.72` recommended for big twists & Dastavez-Noir slams)
  - **Optional subtle music/ambience bed:** `AUDIO.bed` at **−28 to −32 LUFS** (`12–16 dB` under `-16 LUFS` voice) when the story benefits from tension or noir pulse.
- Custom SFX / memes: drop `.wav` or `.mp3` into `public/sfx/meme/` and run `python3 src/engine/tools/sfx_synth.py --level public/sfx/meme/<file>` (normalizes to 48 kHz `-16.0 LUFS` / `-1.5 dBFS` peak), then reference as `'meme/<name>'`.

## Step 6 · Checks
- `gates.ts` fails on caption and SFX problems: **CAPWORDS**, **CAPLEN** (> 3 words), **CAPLANG** (non-Latin letters), **CAPTIME**, **SFXVOL** (outside `0.30–0.85`), **SFXFILE**, **SFXTIME**, **SFXSTACK**, and **SFXLOW** (file peak below `-18 dBFS`). Warnings: CAPWIDE, CAPFLASH, SFXGAP, SFXDENSE, SFXWHY.
- After rendering: `final_check.py` (see `10_STABILITY.md`) checks the voice inside the render is in sync with the original (±20 ms), the length matches, and the loudness. `--master` writes a −14 LUFS copy without touching the picture.
