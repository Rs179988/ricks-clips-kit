# Story formula for 45–65 s animated story shorts
(From measuring several top story-short channels: 16–35 M views per short. Rules, not copies.)

## Hook (first 1.7–5 s)
- ONE sentence, no intro, no year, no "once upon a time".
- Built on a contradiction. Three types:
  - Strange action by "He/She": *"He paid strangers to push empty carts around his store."*
  - Paradox fact: *"X is illegal here, yet there is one on every street."*
  - Conditional promise: *"If you do X, you might Y."*
- Strange-action + underdog hooks performed best.

## Story arc
1. Someone does something that looks stupid.
2. People laugh at him — short quoted lines ("You're ruining my store!").
3. It gets worse.
4. He was right all along — the turn ("You see, …").
5. The people who laughed pay for it (karma) or are left speechless.

## Details
- Small exact numbers, not statistics: "every 12 feet", "three years", "until six o'clock".
- Grow things in threes: "One dropped. Then another. Then all eight."
- Show the result FIRST, then the reason, in 1–3 sentences with an everyday analogy.

## Ending
- Last line = twist, punchline or callback. End 0.1–0.5 s after the last word. No goodbye, no "subscribe".

## Pace & length
- 145–250 words, 3.3–3.8 words/s, very few pauses (longest ≈ 0.4 s).
- 3rd person for historical tales; 2nd person ("Imagine you…") for explainers.

## Captions
- 1–3 words at a time, word-synced, bold white with dark outline, centred at ~70 % of frame height, ~3 % of frame height.
- Extra text lives INSIDE the world: newspaper headline, a sign on a door, a label on a jar.
- Language follows the voice: English audio → English captions; Hindi audio → Roman Hindi (Hindi in English letters). Exactly the spoken words, never translated (`09_VOICEOVER_CAPTIONS_SFX.md`).

## Picture
- **Dastavez-Noir 3D world + matte-vinyl 3D custom characters** (`11_dastavez_noir_bible.md`); vivid hero evidence props and `<EvidenceSlam3D />` pop against charcoal surrounds. Every story gets a custom cast (`cast.ts`) and fresh `6m × 6m` tabletop diorama (`<DioramaPlinth />`).
- Something moves in ~90 % of frames; scene change every 1–3.5 s (cuts or travelling camera).

## Sound
- **−14 LUFS master** (or `-16 LUFS` voice clock). Optional subtle music/ambience bed `-28 to -32 LUFS` (`AUDIO.bed`).
- **SFX cue volume `0.30–0.85`** (Foley/UI `0.35–0.55`, impacts/meme stings `0.60–0.85`), one per visible event — placement rules and `public/sfx/meme/` library in `09_VOICEOVER_CAPTIONS_SFX.md`.
