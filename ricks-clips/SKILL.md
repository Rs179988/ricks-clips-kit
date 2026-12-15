---
name: "ricks-clips"
description: "Ricks-clips - make viral-style Dastavez-Noir 3D matte-vinyl character & custom tabletop diorama story shorts (YouTube Shorts, TikTok, Reels) with Three.js (0.187+), React 19, R3F 9, and Remotion 4.0.550, following the mandatory Stage 0 (Anti-Cliché Viral Audit) -> Stage 5 (Local RTX GPU Render) hybrid pipeline, Gemini `gemini-transcribe-1` word-synced captions (English or Roman Hindi), and normalized -16 LUFS SFX."
---

# Ricks-clips

3D animated shorts studio (`Three.js 0.187.0` + `React 19.3.1` + `@react-three/fiber 9.8.2` + `@react-three/drei 10.7.9` + `Remotion 4.0.550`).
Governed by root [`AGENTS.md`](../AGENTS.md) for the **Stage 0 -> Stage 5 Hybrid Cloud Neon <-> Local Windows RTX** workflow.

## Mandatory Stage 0 -> Stage 5 Pipeline

1. **Stage 0 — Anti-Cliché Topic Research & Viral Audit Gate (`STOP GATE`):**
   - Always read and execute [`references/00_topic_research_audit.md`](references/00_topic_research_audit.md) before writing any script.
   - Enforce the Hard Ban List (no milked clichés, no cognitive overload; max 1–2 characters, 1 conflict) and 5-Axis Viral & Retention Scorecard (**>= 42/50**).
   - Pitch **3 audited candidates + 1 rejected cliché**, then **STOP** for user approval.
2. **Stage 1 — Script Only (`STOP GATE` — Cloud Neon):**
   - Write the script from [`references/02_STORY_FORMULA.md`](references/02_STORY_FORMULA.md) and **STOP**. Never auto-generate TTS voiceover audio.
3. **Stage 2 — Manual VO + Optional Cleanup (`User -> GitHub`):**
   - Wait for the user's manually recorded VO. Keep **Voice = master, untouched** unless the user explicitly asks to run `../voice-cleanup/SKILL.md`.
4. **Stage 3 — Gemini Transcription & Exact Timestamp Alignment (`gemini-transcribe-1`):**
   - Run `node scripts/transcribe_gemini.mjs` inside `code/` (`GEMINI_API_KEY` from env; never hardcoded) using verified live model **`gemini-transcribe-1`** (`VERBATIM`, `wordTimestamp: true`, optional `-16 LUFS` 48 kHz gain-only prep).
   - For Hindi audio: run `python3 src/engine/tools/roman_hindi.py draft|apply`, then `python3 src/engine/tools/timeline.py`. Offline sandbox fallback: `tools/asr_sherpa.py`.
5. **Stage 4 — Scene Build, Gates & Lightweight Still QA (`STOP GATE` — Cloud Neon):**
   - Build scenes in `code/src/videos/<story>/` (copy `_template/`).
   - Run `node scripts/run_story.mjs gates --video <story>` (**`hard=0 waived=0 warnings=0`**), `node scripts/run_story.mjs typecheck --video <story>`, and lightweight still QA `node scripts/still_cloud.mjs --video <story> --frame 60` (`--scale 0.5 --gl=swangle`).
   - **Cloud NEVER renders final MP4s.** Push code to `origin/main` and **STOP**.
6. **Stage 5 — Final Full-Res MP4 Render (`Local Antigravity RTX GPU ONLY`):**
   - Run locally on Windows RTX GPU: `node scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite` (`--gl=angle --concurrency=1` + System Chrome / Chrome-for-Testing).

## Saved Production Defaults
- **Voice = master, untouched.** Gain levelling only unless user explicitly invokes `voice-cleanup`.
- **Story = the voiceover.** Never edit recorded timing/word order. Follow [`references/11_STUDIO_DIRECTOR_BIBLE.md`](references/11_STUDIO_DIRECTOR_BIBLE.md): **MANDATORY Custom Story-Matched Cast (`src/videos/<story>/cast.ts` via `registerStoryCast`)** + **360° Enclosed `<WorldShell />` + `<SplineCamera />` + `<RiggedActor />` with dynamic `wardrobe.tsx` & 58 kawaii emotions** for every story. Blindly reusing `kits/india` (`Azamgarh`), a generic courtroom, or `02_mritak`'s cast is **BANNED**. Never depict real politicians directly; use posters/ballots/text.
- **Narrator + Character Interjections & Mid-Video Dip Guard (`02_STORY_FORMULA.md`):** Keep `80–85%` narrator / `15–20%` dialogue (`2–3` crisp `3–9` word lines voiced inline in single `voice.wav`, tagged `[speak:who:role:LABEL]...[/speak]` → `SPEAKER_SPANS` + `isSpeaking()` lip-sync + `MCU`/`CU` framing + Gold/Cyan speaker caption badges). Include **1 mandatory `4–7 s` `<CutawayStage>` diagram/explainer beat**, 3-act `NOIR_MOOD` lighting (`hook`/`struggle`/`climax`), and end with a **Role-Reversal Visual Mirror** or **Karmic Receipt Slam** (`0.3 s` after last word, zero "Subscribe"/moral filler).
- **Dastavez-Noir Visuals:** Matte-vinyl / clay-terracotta 3D characters (`MeshStandardMaterial`, warm key + cool teal rim on dark charcoal/slate surround, **zero** `#fdf9f6` white-ball faces, **zero** `#241726` ink outlines, **zero** stick limbs; supports `'manic'` spiral eyes). Export `NOIR = true`, `NOIR_MOOD`, and `STORE_FX = false` in `look.ts` (`ToneMappingMode.AGX` + `THREE.PCFShadowMap` + `HDRLoader`).
- **Sound effects:** 1 cue per visible event (**`0.30–0.85`** of `-16 LUFS` voice: Foley `0.35–0.55`, impact/meme `0.60–0.85`; ~1 every 1.5–3 s, `WHOOSH_LEAD = 0.12 s`; optional `AUDIO.bed` auto-ducks `0.25 s` pre-impact). Custom user clips live in `public/sfx/meme/` (`'meme/<name>'`). Use `<EvidenceSlam3D />` + `sfxCameraPunch` on punch/twist beats.
- **What is inside:**
  - [`references/11_STUDIO_DIRECTOR_BIBLE.md`](references/11_STUDIO_DIRECTOR_BIBLE.md): Signature v2.0 Studio Director (RiggedActor + 58 Kawaii Emotions + 360° WorldShell) look, custom cast & fresh diorama rules.

## Before Rendering Checklist
- Zero coplanar faces in new sets (prevents z-fighting `SHIMMER`).
- Include every dynamic visual state inside cached `CanvasTexture` cache keys.
- Map stage scenes from `shotAt(f).name` so scene and camera cut on the exact same frame.
- Non-grocery sets set `export const STORE_FX = false;` in `look.ts`.

## What Is Inside
| Path | Purpose |
|---|---|
| `references/00_topic_research_audit.md` | Mandatory Stage 0 anti-cliché ban list & 5-axis viral scorecard (`>= 42/50`) |
| `references/01_WORKFLOW.md` – `11_STUDIO_DIRECTOR_BIBLE.md` | End-to-end method, story formula, camera, Studio Director Bible, checks, VO/SFX, stability |
| `library/characters/` & `library/environments/` | 20+ characters + grocery, downtown, and India sets |
| `code/scripts/` | `transcribe_gemini.mjs` (`gemini-transcribe-1`), `still_cloud.mjs`, `render_rtx.mjs`, `run_story.mjs` |
| `code/src/engine/` & `code/src/videos/` | Core Three.js + Remotion studio engine (`_template`, `01_example`, `02_mritak`) |
