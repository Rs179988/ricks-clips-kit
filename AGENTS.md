# `ricks-clips-kit` — Hybrid Cloud ↔ Local RTX Studio Contract (`AGENTS.md`)

Both **Cloud Neon** and **Local Antigravity** agents MUST follow this exact **Stage 0 → Stage 5** pipeline inside `C:\ricks-clips-kit`.

## Verified Studio Stack (`ricks-clips/code`)

- **Remotion:** `4.0.550` (`remotion`, `@remotion/cli`, `@remotion/three`, `@remotion/bundler`, `@remotion/renderer`)
- **Three.js / R3F:** `three@0.187.0`, `@types/three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `@react-three/postprocessing@3.2.2`, `postprocessing@6.39.6`
- **React / TypeScript:** `react@19.3.1`, `react-dom@19.3.1`, `typescript@7.0.2`
- **Gemini Audio Transcription SDK & Model:** `@google/genai@3.9.0` wired to verified live model ID **`gemini-transcribe-1`** (`scripts/transcribe_gemini.mjs`, reading `GEMINI_API_KEY` from env only).
- **Modern Rendering Defaults:** `ToneMappingMode.AGX` (`Video.tsx`), `THREE.PCFShadowMap` (replacing removed `PCFSoftShadowMap`), and `HDRLoader` (`src/engine/look/env.ts`, replacing deprecated `RGBELoader`).

---

## Mandatory 6-Stage Hybrid Workflow (`Stage 0 → Stage 5`)

### Stage 0 — Anti-Cliché Topic Research & Viral Audit Gate (`STOP GATE`)
- **Owner:** Cloud Neon / Strategist (before any scripting).
- Follow `ricks-clips/references/00_topic_research_audit.md` verbatim.
- Enforce Hard Ban List (no milked clichés like Titanic/Bermuda/Einstein/Chernobyl/Lal Bihari duplicate; no cognitive overload — max 1–2 characters, 1 conflict).
- Score every candidate on the 5-Axis Viral & Retention Scorecard (**pass >= 42/50**).
- Pitch **3 audited candidates + 1 intentionally rejected cliché**, then **STOP** and wait for user approval before Stage 1.

### Stage 1 — Script Only (`STOP GATE` — Cloud Neon)
- Generate the episode script following `ricks-clips/references/02_STORY_FORMULA.md` (and `docs/Ricks_Clips_Prompt.docx` when Hinglish voiceover is requested).
- Save/present the ready-to-record script and **STOP**.
- **STRICT RULE:** NEVER fabricate, synthesize, or auto-generate voiceover audio (`kokoro`, TTS, etc.) for production episodes unless explicitly instructed otherwise.

### Stage 2 — Manual Voiceover + Optional Cleanup (`User → GitHub`)
- Wait for the user to manually record/provide the voiceover and push it (or upload it).
- **Master Audio Rule:** Never trim pauses, speed-shift, or denoise a provided voiceover unless the user explicitly asks to run [`voice-cleanup/SKILL.md`](voice-cleanup/SKILL.md).

### Stage 3 — Gemini Transcription & Exact Timestamp Alignment (`Cloud Neon / Local`)
- Run `npm run transcribe` (`ricks-clips/code/scripts/transcribe_gemini.mjs`) powered by live verified model **`gemini-transcribe-1`** (`GEMINI_API_KEY` from environment):
  ```bash
  cd ricks-clips/code
  node scripts/transcribe_gemini.mjs --input <audio_path> --prep-wav public/<story>/voice.wav --out src/videos/<story>/source/words.json [--script src/videos/<story>/source/script.txt] [--lang en-US|hi-IN]
  ```
- For Hindi audio (`needsRoman: true`), run `python3 src/engine/tools/roman_hindi.py draft|apply`, then `python3 src/engine/tools/timeline.py` to generate `timeline.ts` synced 1:1 to Remotion frames (`30 fps`).

### Stage 4 — Scene Build, Gates & Lightweight Still QA (`STOP GATE` — Cloud Neon)
- Follow [`ricks-clips/references/11_STUDIO_DIRECTOR_BIBLE.md`](ricks-clips/references/11_STUDIO_DIRECTOR_BIBLE.md) — build scenes under `ricks-clips/code/src/videos/<story>/` from `_template/`:
  - **Custom Cast (`cast.ts`):** Register story-specific 3D matte-vinyl characters via `registerStoryCast(...)` (never copy `02_mritak`'s cast; zero white balls, zero stick limbs, zero ink outlines).
  - **Fresh Diorama Per Story (`set.tsx`):** Build a script-matched `6m × 6m` modular tabletop diorama using `<DioramaPlinth />`, custom props, and `<EvidenceSlam3D />` (`NOIR = true`, `STORE_FX = false` in `look.ts`). Blindly importing `<Azamgarh />` or generic courtrooms is **BANNED**.
  - **SFX (`sfx.ts`):** Normalized `-16 LUFS` library (`0.30–0.85` allowed: Foley `0.35–0.55`, impacts/meme stings `0.60–0.85`), custom memes in `public/sfx/meme/` (`'meme/<name>'`).
- Run mandatory checks inside `ricks-clips/code/`:
  ```bash
  node scripts/run_story.mjs gates --video <story>      # MUST pass: hard=0 waived=0 warnings=0
  node scripts/run_story.mjs typecheck --video <story>  # MUST exit 0
  node scripts/still_cloud.mjs --video <story> --frame 60
  ```
- **STRICT RULE:** Cloud Neon MUST NEVER render final full-res `.mp4` videos. Commit & push scenes/assets/timelines to `origin/main` and **STOP**.

### Stage 5 — Final Full-Res MP4 Render (`Local Antigravity RTX GPU ONLY`)
- Pull latest `origin/main` locally on Windows, ensure `npm install`, verify gates, and render `1080x1920 @ 30fps` on local NVIDIA RTX hardware (`--gl=angle`):
  ```powershell
  cd C:\ricks-clips-kit\ricks-clips\code
  git pull origin main
  npm.cmd install
  node scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite
  ```
- Never commit rendered `.mp4` or `.png` artifacts inside `ricks-clips/code/` (`.gitignore` excludes `out/`, `*.mp4`, `*.png`, `*.tmp`, `.env`).
