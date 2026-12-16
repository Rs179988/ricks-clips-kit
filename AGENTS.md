# `ricks-clips-kit` — Hybrid Cloud ↔ Local RTX Studio Contract (`AGENTS.md`, v3.0)

Single operational contract for every **Cloud Agent** and **Local RTX Agent** working on this repository.

## 1. Branch & Environment Preflight (Mandatory First Step)
- **Dynamic Active Branch:** Never assume or hardcode a branch name. Always inspect the active branch with `git branch --show-current` and commit/push strictly to that active branch. Never touch, merge, or force-push other branches unless explicitly instructed.
- **Environment Check (`Node >= 20`):** Run `node scripts/preflight.mjs` inside `ricks-clips/code/` before running gates or builds.
- **Zero Secret Leaks:** Never print, echo, log, or commit any PAT, `GEMINI_API_KEY`, `.env`, or credentialed remote URL (`git remote -v` output must never be pasted in chat/logs).

## 2. Verified Studio Stack (`ricks-clips/code`)
- **Remotion:** `4.0.550` (`remotion`, `@remotion/cli`, `@remotion/three`, `@remotion/bundler`, `@remotion/renderer`)
- **Three.js / R3F:** `three@0.187.0`, `@types/three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `@react-three/postprocessing@3.2.2`, `postprocessing@6.39.6`
- **React / TypeScript:** `react@19.3.1`, `react-dom@19.3.1`, `typescript@7.0.2`
- **Audio Transcription:** `@google/genai@3.9.0` wired to `gemini-transcribe-1` (`scripts/transcribe_gemini.mjs`, reading `GEMINI_API_KEY` from env only).
- **Rendering Defaults:** `ToneMappingMode.AGX` (`Video.tsx`), `THREE.PCFShadowMap`, and `HDRLoader` (`src/engine/look/env.ts`).

## 3. Mandatory 6-Stage Hybrid Workflow (`Stage 0 → Stage 5`)

| Stage | Owner | Single Source of Truth | Stop Gate / Output |
|---|---|---|---|
| **Stage 0 — Topic Audit** | Cloud Agent | `ricks-clips/references/00_topic_research_audit.md` + root `produced_topics.txt` | Pitch 3 audited candidates (`>= 42/50`) + 1 rejected cliché → **STOP** for user approval. |
| **Stage 1 — Script + Beat Sheet** | Cloud Agent | `ricks-clips/references/02_STORY_FORMULA.md` | Output ready-to-record VO script + 3–6s Director Beat Sheet → **STOP**. Never auto-generate TTS. |
| **Stage 2 — Manual VO Drop** | User | `voice_inbox/README.md` (`voice-cleanup/SKILL.md` only if asked) | User drops raw VO in `voice_inbox/` and pushes to active branch. Voice = untouched master clock. |
| **Stage 3 — Transcription & Timeline** | Cloud / Local Agent | `ricks-clips/references/09_VOICEOVER_CAPTIONS_SFX.md` | Run `transcribe_gemini.mjs --story <id>` → `roman_hindi.py` (if Hindi) → `timeline.py` → `timeline.ts`. |
| **Stage 4 — v3.0 3D Scene Build & QA** | Cloud Agent | `ricks-clips/references/11_STUDIO_DIRECTOR_BIBLE.md` + `06_CHECKS.md` | Copy `src/videos/_template/`, build v3.0 scene, pass `gates` + `typecheck` + optional still QA, push to active branch → **STOP**. |
| **Stage 5 — Local RTX MP4 Render** | Local RTX Agent | `ricks-clips/references/06_CHECKS.md` | Pull active branch, verify `preflight.mjs` + `gates`, render `1080x1920 @ 30fps` via `render_rtx.mjs --gl=angle`, run `final_check.py`. |

## 4. Non-Negotiable Operational Rules
- **Cloud NEVER renders full-res MP4s:** Cloud agents run code, `gates`, `typecheck`, and lightweight still QA (`scripts/still_cloud.mjs --scale 0.5 --gl=swangle`) only. Final MP4 rendering runs exclusively on Local RTX GPU (`scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite`).
- **Per-Story Commands (`ricks-clips/code/`):**
  ```bash
  node scripts/preflight.mjs
  node scripts/run_story.mjs gates --video <story>      # MUST pass: hard=0 waived=0 warnings=0
  node scripts/run_story.mjs typecheck --video <story>  # MUST exit 0
  ```
- **Repo Hygiene:** Never commit rendered `.mp4`, temp `.png`, `.env`, or secrets (`.gitignore` excludes `out/`, `*.mp4`, `*.png`, `*.tmp`, `.env`; only whitelisted `public/emotions/*.png` are tracked). Update `produced_topics.txt` whenever a new episode folder is added.
