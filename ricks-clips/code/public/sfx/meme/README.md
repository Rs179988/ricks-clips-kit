# Custom Meme & Reaction SFX (`public/sfx/meme/`)

Drop any custom **`.wav`** or **`.mp3`** Indian/viral meme, comedy sting, or reaction audio clip into this folder and reference it directly inside your story's `sfx.ts`:

```ts
cue(at('twist', 'word'), 'meme/cid_abijeet', 'Shock reaction sting on twist reveal', 0.72),
cue(at('payoff', 'fine'), 'meme/khatam_tata.mp3', 'Meme punchline on final penalty card', 0.75),
```

## Path Lookup Rules (`sfx_api.ts`)
- `'meme/<name>'` (no extension) resolves to `public/sfx/meme/<name>.wav`.
- `'meme/<name>.mp3'` (with extension) resolves to `public/sfx/meme/<name>.mp3`.

## Recommended Loudness Normalization (48 kHz)
Normalize any dropped clip to `-16 LUFS` integrated (`-1.5 dBFS` peak ceiling) so it cuts cleanly under/over `-16 LUFS` voiceover at cue volumes `0.35–0.85`:

```bash
python src/engine/tools/sfx_synth.py --level public/sfx/meme/your_clip.mp3
```

`--level` converts `.mp3`/`.wav` into a crisp 48 kHz `.wav` normalized to `-16.0 LUFS` / `-1.5 dBFS` peak so `'meme/your_clip'` works automatically without hard-clipping or getting buried.
