---
name: "studio-brain"
description: "Self-evolving creative direction, blind visual-audit, taste calibration, and living-standard orchestrator paired with ricks-clips. Separates immutable craft from evolving taste and expiring market trends, preventing AI content-factory sameness and fake-pass audits."
---

# Studio Brain (`studio-brain`) — Living Creative Studio Orchestrator (v1.0)

`studio-brain` is **not** a second video generator. It is the **Outer Improvement Loop** that sits alongside [`../ricks-clips/SKILL.md`](../ricks-clips/SKILL.md) (the **Inner Production Loop**), keeping every new video sharp, original, visually literal, and aligned with shifting audience psychology instead of repeating one frozen factory template.

## Why 3 Layers Must Never Mix

| Layer | File Owner | Changes When |
|---|---|---|
| **1. Immutable Craft** | [`../ricks-clips/`](../ricks-clips/) + [`../AGENTS.md`](../AGENTS.md) | Only for genuine engine/physics/sync bugs |
| **2. Taste DNA (Human Anchor)** | [`TASTE_DNA.md`](TASTE_DNA.md) | Every time the creator approves, rejects, or critiques a beat |
| **3. Living Trend Rubric (Expiring)** | [`LIVING_RUBRIC.json`](LIVING_RUBRIC.json) | Every 15–45 days via live research + post-publish data |

## Mandatory 5-Step Per-Episode Loop

1. **Pre-Flight + Stage 3.5 Visual Storyboard Director (BEFORE Coding):**
   - Check [`MARKET_RADAR.md`](MARKET_RADAR.md). If `next_refresh_due` has passed (`>= 15 days` stale), run [`protocols/market_scout.md`](protocols/market_scout.md) first using live research.
   - Read [`TASTE_DNA.md`](TASTE_DNA.md) and active rules in [`LIVING_RUBRIC.json`](LIVING_RUBRIC.json).
   - Once the real VO + `timeline.ts` exist, invoke the specialist [`agents/storyboard-director.md`](agents/storyboard-director.md) (subagent: `storyboard-director`) to produce `ricks-clips/code/src/videos/<story>/STORYBOARD.md` (per [`agents/STORYBOARD.schema.md`](agents/STORYBOARD.schema.md)) — locking open-loop retention, `3D_WORLD` vs `MGX_EXPLAINER` routing, camera intent, match-cuts, and Foley **before** a single line of scene code is written.
   - **Stop for creator approval** (`STATUS: APPROVED`), and log **2–3 explicit hypotheses** as a pending entry in `EPISODE_LEDGER.jsonl`.
2. **Generate (Inner Loop) & Separate Layers:**
   - Execute `ricks-clips` normally to build and gate the episode.
   - On Local RTX export, produce the master render plus **isolated audit layers** via `render_rtx.mjs --layer <layer>` (full matrix in [`audit-kits/README.md`](audit-kits/README.md)):
     - Master: `node scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite`
     - Isolated stems: `audio_vo`, `blind`, `blocking`, `env_only`, `chars_only`, `captions_only`, `audio_mix`
3. **Layer-by-Layer Audit Kits + Sabotage Lock (Maker ≠ Judge):**
   - **Never** let the agent that built the episode grade it.
   - Run all 8 dedicated [`audit-kits/`](audit-kits/) independently so captions never mask dead visuals, BGM never masks flat pacing, lighting never masks clipping, and concept explainers stay cleanly separated from the 3D acting world:
     - [`audit-kits/01_story_vo_audit_kit.md`](audit-kits/01_story_vo_audit_kit.md) (`--layer audio_vo`)
     - [`audit-kits/02_blind_blocking_audit_kit.md`](audit-kits/02_blind_blocking_audit_kit.md) (`--layer blind` + `--layer blocking`, backed by [`protocols/blind_visual_critic.md`](protocols/blind_visual_critic.md))
     - [`audit-kits/03_environment_props_audit_kit.md`](audit-kits/03_environment_props_audit_kit.md) (`--layer env_only`)
     - [`audit-kits/04_character_acting_audit_kit.md`](audit-kits/04_character_acting_audit_kit.md) (`--layer chars_only`)
     - [`audit-kits/05_captions_typography_audit_kit.md`](audit-kits/05_captions_typography_audit_kit.md) (`--layer captions_only`)
     - [`audit-kits/06_sound_design_mix_audit_kit.md`](audit-kits/06_sound_design_mix_audit_kit.md) (`--layer audio_mix`)
     - [`audit-kits/07_camera_cinematography_audit_kit.md`](audit-kits/07_camera_cinematography_audit_kit.md) (`camera_layer` — shot sizes, angles, continuity, motion)
     - [`audit-kits/08_motion_graphics_explainer_audit_kit.md`](audit-kits/08_motion_graphics_explainer_audit_kit.md) (`explainer_layer` — dedicated documentary-style motion graphics & object-animation cutaways)
   - Once all 8 kits clear `PASS`, run [`protocols/anti_slop_critic.md`](protocols/anti_slop_critic.md) on the blended `--layer full` master for 0–3s swipe risk and originality.
   - **Synthetic Sabotage Check:** Silently include 1 known-flawed clip from [`GOLDEN_PAIRS.json`](GOLDEN_PAIRS.json) (`sabotage_clips`) in the critic batch whenever calibrating. If the critic passes a sabotage clip, mark the entire audit **`INVALID_CRITIC`** and recalibrate before trusting any score.
4. **Human Taste Check (30-Second Calibration):**
   - Present the creator with **only**: blind mismatches, top 2 strengths, top 2 flaws, and 1 bold creative alternative.
   - Record the creator's verdict (`liked`, `disliked`, `change_next`) inside `TASTE_DNA.md` and `EPISODE_LEDGER.jsonl`.
5. **Post-Publish Calibration & Controlled Evolution:**
   - When real platform metrics arrive (3s swipe-away / stayed-to-watch %, average % viewed, average view duration, loop/re-watch signal, retention drop timestamps), append them to `EPISODE_LEDGER.jsonl`.
   - Compare *predicted weaknesses* vs. *actual drop timestamps*.
   - Follow [`protocols/evolution_gate.md`](protocols/evolution_gate.md) to propose mutations in [`CANDIDATE_RULES.md`](CANDIDATE_RULES.md).

## Hard Safety Gates (Non-Negotiable)

- **No Silent Mutation:** Never edit `LIVING_RUBRIC.json` or `ricks-clips/` rules automatically from a single hunch. Every change enters [`CANDIDATE_RULES.md`](CANDIDATE_RULES.md) first and promotes only after **Golden Pair improvement + explicit human approval**.
- **Rule Budget:** Keep `<= 15` active rules inside `LIVING_RUBRIC.json`. Adding a new active rule when full requires retiring or merging a weaker/expired rule (zero rule bloat).
- **Expiry Clock:** Every living trend rule carries an `expiry_date` (`30–45 days`). Expired rules cannot silently govern new videos — they must be re-validated with fresh evidence or retired.
- **No Fake Viral Promises:** Track discrimination accuracy, visual fidelity, and retention deltas honestly; never claim a rubric guarantees virality.
- **Dynamic, Never Episode-Locked:** Rules must generalize across *any* future topic, cast, setting, or language — never encode one episode's plot fix as a global rule.

## Directory Map

| Path | Role |
|---|---|
| [`SKILL.md`](SKILL.md) | This orchestrator contract |
| [`TASTE_DNA.md`](TASTE_DNA.md) | Creator's personal taste, likes/dislikes, anti-slop blacklist |
| [`LIVING_RUBRIC.json`](LIVING_RUBRIC.json) | Active & candidate scored criteria with weights and expiry dates |
| [`CANDIDATE_RULES.md`](CANDIDATE_RULES.md) | Staging queue for proposed rule additions, updates, and retirements |
| [`GOLDEN_PAIRS.json`](GOLDEN_PAIRS.json) | Good-vs-bad calibration pairs + sabotage clips |
| [`MARKET_RADAR.md`](MARKET_RADAR.md) | Dated live research on audience psychology, hooks, and style shifts |
| [`EPISODE_LEDGER.jsonl`](EPISODE_LEDGER.jsonl) | Append-only per-episode prediction vs. reality log |
| [`EPISODE_LEDGER.schema.md`](EPISODE_LEDGER.schema.md) | Schema reference for `EPISODE_LEDGER.jsonl` |
| [`protocols/`](protocols/) | `blind_visual_critic.md`, `anti_slop_critic.md`, `market_scout.md`, `evolution_gate.md` |
| [`agents/`](agents/) | Specialists [`storyboard-director.md`](agents/storyboard-director.md) + [`choreo-director.md`](agents/choreo-director.md) + [`STORYBOARD.schema.md`](agents/STORYBOARD.schema.md) |
| [`CAMERA_MOTION_LIBRARY.md`](CAMERA_MOTION_LIBRARY.md) | 18 executable motivated camera animations (`SplineCamera.tsx`) + anti-spam usage budgets |
| [`ASSET_HUB.md`](ASSET_HUB.md) | Free CC0 SFX, 3D models/textures, Iconify SVGs & LottieFiles MCP integration + [`mcp_assets.example.json`](mcp_assets.example.json) |
| [`audit-kits/`](audit-kits/) | 8 dedicated audit kits (6 technical stems + Camera Cinematography + Motion-Graphics Explainer Cutaway) |
