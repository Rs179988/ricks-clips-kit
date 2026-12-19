---
name: "ricks-clips"
description: "Ricks-clips v5.0 — Hybrid 3D + Documentary Motion-Graphics YouTube Shorts Studio (Three.js 0.187, React 19, R3F 9, Remotion 4.0.550). Enforces RULE 0 literal VO-to-Screen storytelling, ZERO flat 2D poster crutches, DynamicActor (bodyBuild + customJoints + one-shot poseProgress), 18 motivated SplineCamera moves, ExplainerLayer (<=18% cutaways + live overlays), free CC0 Asset Hub (Poly Haven PBR, Iconify SVGs, Lots of Sounds SFX), Stage 3.5 storyboard-director, choreo-director, and 8 isolated Audit Kits."
---

# Ricks-clips Studio Skill (v5.0)

Governed by root [`AGENTS.md`](../AGENTS.md) and outer evolution brain [`../studio-brain/SKILL.md`](../studio-brain/SKILL.md). Every rule has **one** authoritative home below.

## Single-Source Reference Map

| File | Owns |
|---|---|
| [`../AGENTS.md`](../AGENTS.md) | RULE 0 kill-switch, 8-Point QA Gate, verified stack, `Stage 0 → 3.5 → 5` hybrid workflow |
| [`references/00_topic_research_audit.md`](references/00_topic_research_audit.md) | Stage 0 duplicate guard (`produced_topics.txt`), anti-cliché blacklist, live saturation check, 5-axis Scorecard |
| [`references/02_STORY_FORMULA.md`](references/02_STORY_FORMULA.md) | Stage 1 0–10s Hook Scorecard, no post-hook meta-intros, Hinglish VO rules, 80/20 dialogue budget, Right-Layer Routing (`3D_WORLD` vs `MGX_EXPLAINER`) |
| [`references/09_VOICEOVER_CAPTIONS_SFX.md`](references/09_VOICEOVER_CAPTIONS_SFX.md) | Stage 2–3 `transcribe_gemini.mjs`, `roman_hindi.py`, `timeline.py` (`CAP_SPEAKERS`), act-shifting BGM (`-22 to -28 LUFS`) + grounded CC0 Foley |
| [`references/11_STUDIO_DIRECTOR_BIBLE.md`](references/11_STUDIO_DIRECTOR_BIBLE.md) | Stage 4 RULE 0, **Mute-Test & ZERO 2D Poster Ban**, `<DynamicActor />` (`bodyBuild`, `headScale`, `customJoints`), `ExplainerLayer` (`<=18%` cutaways + live `overlay`), `18-move SplineCamera`, free CC0 PBR/SVG/SFX |
| [`references/06_CHECKS.md`](references/06_CHECKS.md) | Stage 4–5 animation stability, Hard Gates (`check_logic`, `check_framing`, `check_stability`, `check_av`, `check_spline_scene`), `check_episode_craft.mjs`, post-render `final_check.py` |
| [`../studio-brain/SKILL.md`](../studio-brain/SKILL.md) | Outer Improvement Loop: `TASTE_DNA.md`, expiring `LIVING_RUBRIC.json`, `MARKET_RADAR.md`, `GOLDEN_PAIRS.json`, `storyboard-director`, `choreo-director`, `CAMERA_MOTION_LIBRARY.md`, `ASSET_HUB.md`, and 8 [`audit-kits/`](../studio-brain/audit-kits/README.md) |

## Quick Production Defaults (v5.0)
- **RULE 0 + Mute Test:** Every narrated location, cast role, and physical verb MUST visibly unfold within `0.5s` (`>= 80%` coverage) with **zero 2D poster/signboard substitutes**.
- **100% Free CC0 Assets Only:** Use `node scripts/asset_hub.mjs` (Poly Haven CC0 PBR, Iconify SVGs, Lots of Sounds CC0 SFX). Never wire paid-credit APIs into the default pipeline.
- **Start every new story from `code/src/videos/_template/`** (now pure `v5.0` `DynamicActor` + `ExplainerLayer` + `SplineCamera` — zero legacy `RiggedActor` or `01_example` baggage).
- **Voice = untouched master clock** unless `voice-cleanup/SKILL.md` is explicitly invoked. Never auto-generate TTS.
