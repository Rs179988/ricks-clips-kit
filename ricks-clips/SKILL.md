---
name: "ricks-clips"
description: "Ricks-clips v3.1 — 3D animated YouTube Shorts storytelling studio (Three.js 0.187, React 19, R3F 9, Remotion 4.0.550) enforcing RULE 0 (>=80% literal VO-to-Screen coverage), 13 Hard Bans, 8-Point Pre-Render Binary QA Gate, RiggedActor, 16 minimalist ink emotions, skull-fitted wardrobe, enclosed multi-set WorldShell, locked Stations, 9:16-safe SignBoard, shoulder-safe SplineCamera, Gemini gemini-transcribe-1 captions, and act-shifting BGM + grounded Foley."
---

# Ricks-clips Studio Skill (v3.1)

Governed by root [`AGENTS.md`](../AGENTS.md). Every rule has **one** authoritative home below — read the matching reference before executing its stage.

## Single-Source Reference Map

| File | Owns |
|---|---|
| [`../AGENTS.md`](../AGENTS.md) | RULE 0 VO-to-Screen kill-switch, 8-Point QA Gate summary, branch/preflight contract, verified stack, Stage 0 → Stage 5 split |
| [`references/00_topic_research_audit.md`](references/00_topic_research_audit.md) | Stage 0 duplicate guard (`produced_topics.txt`), Hard Ban List, 5-axis Viral Scorecard (`>= 42/50`) |
| [`references/02_STORY_FORMULA.md`](references/02_STORY_FORMULA.md) | Stage 1 0–10s Hook Scorecard, no post-hook meta-intros, `<= 5s` idle cap, Hinglish VO rules, 80/20 narrator-dialogue budget, VO-to-Screen Matrix |
| [`references/09_VOICEOVER_CAPTIONS_SFX.md`](references/09_VOICEOVER_CAPTIONS_SFX.md) | Stage 2–3 `voice_inbox/`, `transcribe_gemini.mjs`, `roman_hindi.py`, `timeline.py`, `SPEAKER_SPANS`, act-shifting BGM (`-22 to -28 LUFS`) + grounded Foley (`0.30–0.85`, zero cartoon SFX in serious/ironic stories) |
| [`references/11_STUDIO_DIRECTOR_BIBLE.md`](references/11_STUDIO_DIRECTOR_BIBLE.md) | Stage 4 RULE 0 Anti-Band-Aid mandate, **13 Hard Bans**, VO-to-Screen Storyboard, `<RiggedActor />`, 16 emotions, `wardrobe.tsx`, multi-set `<WorldShell />`, `<Stations />`, 9:16-safe `<SignBoard />`, `<SplineCamera />` |
| [`references/06_CHECKS.md`](references/06_CHECKS.md) | Stage 4–5 animation stability rules, Hard Gates (`check_logic`, `check_framing`, `check_stability`, `check_av`, `check_rigged` incl. `CAMERA_OCCLUSION_FAIL` & `TOTEM_STACKING`), **8-Point Pre-Render Binary QA Gate**, post-render `final_check.py` |

## Quick Production Defaults
- **RULE 0 First:** Every narrated location, vehicle, cast role, and physical verb MUST appear on screen within `0.5s` (`>= 80%` coverage; `< 75%` = P0 `VO_VISUAL_DISCONNECT`).
- **Start every new story from `code/src/videos/_template/`** (never copy legacy v1 episodes `01_example`–`05_bank_contract`).
- **Voice = untouched master clock** unless the user explicitly invokes `../voice-cleanup/SKILL.md`. Never auto-generate TTS.
- **Cloud = code + gates + still QA only; Local RTX = final MP4 render only (after 8-Point QA PASS).**
