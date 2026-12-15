# Story formula for 45–65 s animated story shorts
(From measuring several top story-short channels: 16–35 M views per short. Rules, not copies.)

## Hook (first 1.7–5 s)
- ONE sentence, no intro, no year, no "once upon a time".
- Built on a contradiction. Three types:
  - Strange action by "He/She": *"He paid strangers to push empty carts around his store."*
  - Paradox fact: *"X is illegal here, yet there is one on every street."*
  - Conditional promise: *"If you do X, you might Y."*
- Strange-action + underdog hooks performed best.

## Story arc & Dialogue Budget (`80–85%` Narrator / `15–20%` Character)
1. Someone does something that looks stupid.
2. People laugh or bark at him — use **`2–3` crisp character interjections** max per `60–75 s` video (**strictly `3–9` words / `1.2–2.8 s` each**), never long multi-turn banter.
   - **Lead-in Cue:** Preceded by a short 2–4 word narrator setup verb (*"Clerk hanskar bola —"*, *"Vakeel chillaya —"*), then voiced inline in character tone inside the user's single `voice.wav` and tagged `[speak:who:role:LABEL]...[/speak]` in `script.txt`.
   - **Staging & Captions:** Auto-frame speaking character in `MCU`/`CU`, enable `talk={isSpeaking(SPEAKER_SPANS, who, f)}`, use peak `Expr` (incl. `'manic'` spiral eyes), and style captions with Amber Gold `#ffd454` (protagonist) / Ice Cyan `#72e5ff` (antagonist) + compact speaker badge.
3. It gets worse (**Mid-Video 20–45 s Dip Guard:** insert **1 mandatory `4–7 s` `<CutawayStage>` diagram/math explainer beat** + 3-act lighting progression).
4. He was right all along — the turn ("You see, …") synced to `<EvidenceSlam3D />` and optional `0.25 s` pre-twist bed silence drop.
5. The people who laughed pay for it (karma) or are left speechless.

## Details
- Small exact numbers, not statistics: "every 12 feet", "three years", "until six o'clock".
- Grow things in threes: "One dropped. Then another. Then all eight."
- Show the result FIRST, then the reason, in 1–3 sentences with an everyday analogy.

## Ending (`Role-Reversal Mirror` or `Karmic Receipt Slam`)
- Last line = twist, punchline, or callback ending **`0.3 s` after the last word**. No goodbye, no "subscribe", no empty moral lecture.
- Pick one proven visual finish:
  1. **Role-Reversal Visual Mirror:** Final `2–3 s` mirrors frame `0:00` camera composition with the antagonist trapped in the protagonist's opening dilemma (drives replay loops).
  2. **Karmic Receipt Slam:** Final beat locks protagonist gaze on camera beside a bold crimson/emerald `<EvidenceSlam3D />` penalty receipt.

## Pace & length
- 145–250 words, 3.3–3.8 words/s, very few pauses (longest ≈ 0.4 s).
- 3rd person for historical tales; 2nd person ("Imagine you…") for explainers.

## Captions
- Word-synced, 1–3 words at a time, centred at ~70 % of frame height (~3 % of frame height).
- **Mute-first speaker separation:** Narrator captions use white `#fff` + `#000` stroke; active `[speak:...]` dialogue automatically displays **Amber Gold `#ffd454`** (protagonist) or **Ice Cyan `#72e5ff`** (antagonist) + a compact `[SPEAKER]` pill badge.
- Extra text lives INSIDE the world: newspaper headline, a sign on a door, a label on a jar.
- Language follows the voice: English audio → English captions; Hindi audio → Roman Hindi (Hindi in English letters). Exactly the spoken words, never translated (`09_VOICEOVER_CAPTIONS_SFX.md`).

## Picture
- **360° enclosed `<WorldShell />` + `<RiggedActor />` (34 Mixamo clips + 58 kawaii emotions + dynamic `wardrobe.tsx`)** (`11_STUDIO_DIRECTOR_BIBLE.md`); vivid hero evidence props and `<EvidenceSlam3D />` pop against charcoal surrounds. Every story gets a custom cast (`cast.ts`) and 360° enclosed `<WorldShell />` + `<SplineCamera />`.
- Something moves in ~90 % of frames; scene change every 1–3.5 s (cuts or travelling camera).

## Sound
- **−14 LUFS master** (or `-16 LUFS` voice clock). Optional subtle music/ambience bed `-28 to -32 LUFS` (`AUDIO.bed`).
- **SFX cue volume `0.30–0.85`** (Foley/UI `0.35–0.55`, impacts/meme stings `0.60–0.85`), one per visible event — placement rules and `public/sfx/meme/` library in `09_VOICEOVER_CAPTIONS_SFX.md`.
