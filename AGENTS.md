# `ricks-clips-kit` — Hybrid Cloud ↔ Local RTX Studio Contract (`AGENTS.md`, v5.0)

Single operational contract for every **Cloud Agent** and **Local RTX Agent** working on this repository.

## 0. RULE 0 — VO-to-Screen Literal Kill-Switch & Anti-Band-Aid Mandate
- **Mandatory Beat-by-Beat VO-to-Screen Matrix (Stage 1 & Stage 4):** Every beat MUST declare `LocationSetId`, `CastAndVehicles`, `PhysicalVerbAction`, and `HandProp`.
- **Literal 0.5s Visual Fulfillment:** Every narrated location, vehicle (moving truck, police car), cast role (police, movers, judge), and physical verb MUST visibly happen on screen within `0.5s`.
- **Coverage Kill-Switch:** Target **`>= 80%`** literal VO-to-Screen coverage; **`< 75%`** is an **AUTOMATIC P0 FAIL (`VO_VISUAL_DISCONNECT`)**.
- **Anti-Band-Aid Rule:** Never ship a 1-room cosmetic patch when narrated locations, vehicles, cast roles, or physical actions are missing.

## 1. Branch & Environment Preflight (Mandatory First Step)
- **Dynamic Active Branch:** Never assume or hardcode a branch name inside docs. Inspect the active branch with `git branch --show-current` and commit/push strictly to that active branch.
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
| **Stage 1 — Script + VO-to-Screen Matrix** | Cloud Agent | `ricks-clips/references/02_STORY_FORMULA.md` | Output ready-to-record VO script + Beat-by-Beat VO-to-Screen Matrix (`>= 80%` coverage) → **STOP**. Never auto-generate TTS. |
| **Stage 2 — Manual VO Drop** | User | `voice_inbox/README.md` (`voice-cleanup/SKILL.md` only if asked) | User drops raw VO in `voice_inbox/` and pushes to active branch. Voice = untouched master clock. |
| **Stage 3 — Transcription & Timeline** | Cloud / Local Agent | `ricks-clips/references/09_VOICEOVER_CAPTIONS_SFX.md` | Run `transcribe_gemini.mjs --story <id>` → `roman_hindi.py` (if Hindi) → `timeline.py` → `timeline.ts`. |
| **Stage 3.5 — 5-Phase Film-Set Director** | `storyboard-director` Specialist | `studio-brain/agents/storyboard-director.md` + `STORYBOARD.schema.md` | Repo-blind 5-phase direction (3D Worlds → Cast/Custom Expressions → Pass-1 Reject → Pass-2 Acting → Camera Winner) + `ASSET_REQUEST.md` gap manifest → **STOP** for creator approval & asset drop before coding. |
| **Stage 4 — v6.0 Hybrid 3D + Explainer Build & QA** | Cloud Agent | `ricks-clips/references/11_STUDIO_DIRECTOR_BIBLE.md` + `06_CHECKS.md` | Implement strictly from approved `STORYBOARD.md` + `ASSET_REQUEST.md` using **`<DynamicActor />` (`poseKeyframes` + `customFaceUrl`)**, **mandatory `buildCameraIntent()` (`SplineCamera`)**, and **`ExplainerLayer`** (`cutaway <= 18%`). Pass `check_director_contract.mjs` + `gates` + `typecheck`. |
| **Stage 5 — Local RTX MP4 Render** | Local RTX Agent | `ricks-clips/references/06_CHECKS.md` | Pull active branch, verify `preflight.mjs` + `check_director_contract.mjs` + `gates` + 8-Point QA PASS, render `1080x1920 @ 30fps` via `render_rtx.mjs --gl=angle`, run `final_check.py`. |

## 4. Mandatory 8-Point Pre-Render Binary QA Gate (PASS Required Before Stage 5 Handoff)
All 8 binary checks (full spec in `ricks-clips/references/06_CHECKS.md`) MUST hit their target status before Stage 5 RTX export:
1. `>= 80%` literal VO-to-Screen coverage (`< 75%` = P0 `VO_VISUAL_DISCONNECT`)? **[YES]**
2. Every narrated location has a distinct color-graded micro-set (zero mono-grey box)? **[YES]**
3. Any non-target foreground head blocking `>30%` of frame or hiding active speaker (`CAMERA_OCCLUSION_FAIL`)? **[NO]**
4. Any **flat 2D wall poster / signboard crutch** substituting for narrated action, or any diegetic text clipped at 9:16 horizontal edges / colliding with bottom 20% or right 15% UI? **[NO]**
5. Any indoor beat exposing dark void above walls or floating white space-dots (`<DustMotes />`)? **[NO]**
6. Every narrated vehicle, role, legal order, cheque, or furniture prop built at readable scale (zero 2–3cm placeholder blobs)? **[YES]**
7. All multi-actor walks laterally separated (`>= 0.75m`, zero `TOTEM_STACKING`) with zero collar/tie chest clipping? **[YES]**
8. Subtle act-shifting ducked BGM bed (`-22 to -28 LUFS`) + grounded diegetic Foley (`0.30–0.85`), zero cartoon SFX in serious/ironic stories? **[YES]**

## 5. Non-Negotiable Operational Rules
- **Cloud NEVER renders full-res MP4s:** Cloud runs code, `preflight.mjs`, `check_director_contract.mjs`, `gates`, `typecheck`, and lightweight still QA (`scripts/still_cloud.mjs --scale 0.5 --gl=swangle`) only. Final MP4 rendering runs exclusively on Local RTX GPU (`scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite`).
- **Per-Story Commands (`ricks-clips/code/`):**
  ```bash
  node scripts/preflight.mjs
  node scripts/check_director_contract.mjs --video <story>  # MUST pass: hard=0 (blocks missing STORYBOARD/Rejection/buildCameraIntent)
  node scripts/run_story.mjs gates --video <story>          # MUST pass: hard=0 waived=0 warnings=0
  node scripts/run_story.mjs typecheck --video <story>      # MUST exit 0
  ```
- **Repo Hygiene:** Never commit rendered `.mp4`, temp `.png`, `.env`, or secrets (`.gitignore` excludes `out/`, `*.mp4`, `*.png`, `*.tmp`, `.env`; only whitelisted `public/emotions/*.png` are tracked). Update `produced_topics.txt` whenever a new episode folder is added.

## 6. Self-Evolving Audit & Taste Layer (`studio-brain/`)
- Paired outer loop lives in [`studio-brain/SKILL.md`](studio-brain/SKILL.md) (keeps immutable craft in `ricks-clips/` strictly separate from human `TASTE_DNA.md` and expiring `LIVING_RUBRIC.json` trends).
- **Separated Layer Exports (`render_rtx.mjs --layer <layer>`):** `full`, `blind` (no audio/captions), `blocking` (no post/fog/audio/captions), `env_only`, `chars_only`, `explainer_only`, `captions_only`, `audio_vo`, `audio_mix`.
- **Dedicated Audit Kits:** [`studio-brain/audit-kits/README.md`](studio-brain/audit-kits/README.md) maps 6 isolated render stems **plus** Camera Cinematography (`07`) and Motion-Graphics Explainer Cutaway (`08`) to dedicated audit kits. No episode promotes rubric changes into `LIVING_RUBRIC.json` without `CANDIDATE_RULES.md`, `GOLDEN_PAIRS.json`, and explicit creator approval.
- **Free CC0 Asset Hub:** [`studio-brain/ASSET_HUB.md`](studio-brain/ASSET_HUB.md) + `scripts/asset_hub.mjs` (zero-key Iconify SVGs, Poly Haven CC0 search, Lots of Sounds CC0 samples) + optional MCP template [`studio-brain/mcp_assets.example.json`](studio-brain/mcp_assets.example.json).
