# Studio Engine Code — v3.0 (`Three.js 0.187` + `React 19.3` + `R3F 9.8` + `Remotion 4.0.550`)

Tested: installs cleanly (`Node >= 20`), type-checks per story, passes `npm run gates`, and renders full-res `1080x1920 @ 30fps` on local NVIDIA RTX GPU.

## Run It
1. Install **Node.js 20+** (LTS 20/24). Run `node scripts/preflight.mjs` to verify Node, FFmpeg, Python, and `node_modules`.
2. Standard checks:
   ```bash
   node scripts/preflight.mjs
   node scripts/run_story.mjs gates --video <story>
   node scripts/run_story.mjs typecheck --video <story>
   node scripts/still_cloud.mjs --video <story> --frame 60     # Cloud still QA only
   node scripts/render_rtx.mjs --video <story> --crf 17 --look lite  # Local RTX MP4 only
   ```
3. Live editor: `npm run studio`.
Cloud agents NEVER render final MP4s (`still_cloud.mjs` only). Final renders run exclusively on local RTX GPU via `scripts/render_rtx.mjs` (`--gl=angle`).

## Make a New v3.0 Story
Copy `src/videos/_template/` to `src/videos/<id>/` and edit: `timeline.ts` (generated from voiceover via `timeline.py`), `cast.ts`, `stage.ts`, `takes.ts`, `set.tsx`, `look.ts`, `sfx.ts`.
From a raw voiceover in root `voice_inbox/`: see `../references/09_VOICEOVER_CAPTIONS_SFX.md` (transcribe → Roman Hindi if Hindi → timeline → SFX) and `../references/06_CHECKS.md` (gates + stability + post-render checks).

| Path | What |
|---|---|
| `src/engine/chars_rigged/` | **v3.0 Active Rig:** `<RiggedActor />`, `types.ts` (`pos`/`toPos`/`facingY`/`autoFaceMove`), `wardrobe.tsx` (skull-fitted hair domes + `<CustomGlbAddon />`), 16 clean emotions (`public/emotions/*.png`) |
| `src/engine/world360/` | **v3.0 Active World:** `<WorldShell />`, `<SplineCamera />` (live `getActorPose` tracking + `roomBounds` clamp), `<Stations />` (`DeskStation`, `CounterStation`, `DiningStation`) |
| `src/engine/look/` | Lighting & tone mapping (`ToneMappingMode.AGX`, `THREE.PCFShadowMap`, `HDRLoader`, `LOOK_DOF`, `STORE_FX`) |
| `src/engine/render/Video.tsx` | Remotion compositor: lights, post chain, speaker-colored captions, bed ducking |
| `src/engine/core/` | Clock (`clock.ts`: `W()`, `SHOT_START`, `SPEAKER_SPANS`, `isSpeaking()`), staging helpers |
| `src/engine/audio/` | `sfx_api.ts` + `SfxTrack.tsx` (`0.30–0.85` normalized `-16 LUFS` SFX + `public/sfx/meme/`) |
| `src/engine/check/` | Hard gates (`gates.ts`, `check_logic.ts`, `check_framing.ts`, `check_stability.ts`, `check_av.ts`, `check_rigged.ts`) |
| `scripts/preflight.mjs` | Environment & dependency guard (`Node >= 20`, `ffmpeg`, `python3`, `node_modules`) |
| `scripts/transcribe_gemini.mjs` | Stage 3 Gemini transcription (`gemini-transcribe-1`), WAV-synced `--prep-wav`, `0.15s` `ffprobe` guard, `--story <id>` shortcut |
| `scripts/still_cloud.mjs`, `render_rtx.mjs`, `run_story.mjs` | Cloud still QA (`--scale 0.5 --gl=swangle`), Local RTX render (`--gl=angle`), per-story gate/tsc runner |
| `src/engine/tools/` | `timeline.py` (`WORDS_REAL` alias + `[speak:...]` guard), `roman_hindi.py`, `sfx_synth.py`, `final_check.py`, `sheet.py` |
| `src/engine/chars/`, `src/engine/kits/` | Legacy v1 engine kept read-only for backward compatibility with episodes `01_example`–`05_bank_contract` |
