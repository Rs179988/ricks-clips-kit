---
name: "ricks-clips"
description: "Ricks-clips v3.0 — 3D animated YouTube Shorts storytelling studio (Three.js 0.187, React 19, R3F 9, Remotion 4.0.550) using RiggedActor, 16 minimalist ink emotions, skull-fitted wardrobe, 360° WorldShell, locked Stations, live-tracking SplineCamera, Gemini gemini-transcribe-1 word-synced captions, and normalized -16 LUFS SFX across the Stage 0 → Stage 5 hybrid workflow."
---

# Ricks-clips Studio Skill (v3.0)

Governed by root [`AGENTS.md`](../AGENTS.md). Every rule has **one** authoritative home below — read the matching reference before executing its stage.

## Single-Source Reference Map

| File | Owns |
|---|---|
| [`../AGENTS.md`](../AGENTS.md) | Branch/preflight contract, verified stack versions, Stage 0 → Stage 5 hybrid split |
| [`references/00_topic_research_audit.md`](references/00_topic_research_audit.md) | Stage 0 duplicate guard (`produced_topics.txt`), Hard Ban List, 5-axis Viral Scorecard (`>= 42/50`) |
| [`references/02_STORY_FORMULA.md`](references/02_STORY_FORMULA.md) | Stage 1 0–10s Hook Scorecard, Hinglish VO writing rules, 80/20 narrator-dialogue budget, beat-sheet format, karmic endings |
| [`references/09_VOICEOVER_CAPTIONS_SFX.md`](references/09_VOICEOVER_CAPTIONS_SFX.md) | Stage 2–3 `voice_inbox/`, `transcribe_gemini.mjs`, `roman_hindi.py`, `timeline.py`, `SPEAKER_SPANS`, `0.30–0.85` SFX rules |
| [`references/11_STUDIO_DIRECTOR_BIBLE.md`](references/11_STUDIO_DIRECTOR_BIBLE.md) | Stage 4 **8 Hard Bans**, Visual Storyboard gate, `<RiggedActor />`, 16 emotions, `wardrobe.tsx`, `<WorldShell />`, `<Stations />`, `<SplineCamera />` |
| [`references/06_CHECKS.md`](references/06_CHECKS.md) | Stage 4–5 animation stability rules, Hard Gates (`check_logic`, `check_framing`, `check_stability`, `check_av`, `check_rigged`), post-render `final_check.py` |

## Quick Production Defaults
- **Start every new story from `code/src/videos/_template/`** (100% v3.0 starter — never copy v1 episodes `01_example`–`05_bank_contract`).
- **Voice = untouched master clock** unless the user explicitly invokes `../voice-cleanup/SKILL.md`.
- **Never auto-generate TTS** for production episodes; always stop after Stage 1 for manual VO.
- **Cloud = code + gates + still QA only; Local RTX = final MP4 render only.**
