# Ricks-Clips Studio Kit (`ricks-clips-kit` — v3.1)

3D animated YouTube Shorts storytelling studio built with **Remotion `4.0.550` + Three.js `0.187.0` (`@react-three/fiber 9.8.2`, `@react-three/drei 10.7.9`, `React 19.3.1`)**, wired for the **Stage 0 → Stage 5 Hybrid Cloud ↔ Local Windows RTX GPU** workflow (`AGENTS.md`), enforcing **RULE 0 (`>= 80%` literal VO-to-Screen coverage)**, **13 Hard Bans**, and the **8-Point Pre-Render Binary QA Gate**.

## Repository Structure

- [`AGENTS.md`](AGENTS.md) — Authoritative Stage 0 → Stage 5 contract, RULE 0 kill-switch, and 8-Point Pre-Render Binary QA Gate.
- [`produced_topics.txt`](produced_topics.txt) — Stage 0 duplicate guard listing all produced episodes.
- [`voice_inbox/`](voice_inbox/) — Stage 2 raw voiceover drop folder (`transcribe_gemini.mjs --story <id>`).
- [`ricks-clips/SKILL.md`](ricks-clips/SKILL.md) — Studio skill router pointing to the 5 Single-Source reference docs.
- [`ricks-clips/references/`](ricks-clips/references/) — 5 clean Single-Source guides (`00_topic_research_audit.md`, `02_STORY_FORMULA.md`, `06_CHECKS.md`, `09_VOICEOVER_CAPTIONS_SFX.md`, `11_STUDIO_DIRECTOR_BIBLE.md`).
- [`ricks-clips/code/`](ricks-clips/code/) — v3.1 Three.js + Remotion studio (`_template` starter, `chars_rigged`, `world360` with enclosed `WorldShell`, `Stations`, 9:16-safe `SignBoard`, `SplineCamera`, `check_rigged.ts`, `preflight.mjs`, `transcribe_gemini.mjs`, `still_cloud.mjs`, `render_rtx.mjs`, `run_story.mjs`).
- [`voice-cleanup/SKILL.md`](voice-cleanup/SKILL.md) — Optional voiceover cleanup skill (run only when explicitly requested).
- [`demo/02_mritak_demo.mp4`](demo/02_mritak_demo.mp4) — Legacy reference render (`1080x1920`).

## Quick Start (`Node >= 20`)

```bash
cd ricks-clips/code
node scripts/preflight.mjs
npm install
node scripts/run_story.mjs gates --video _template
node scripts/run_story.mjs typecheck --video _template
# Stage 3 (requires GEMINI_API_KEY env):
node scripts/transcribe_gemini.mjs --story <id> --lang hi-IN
# Stage 4 (Cloud still QA):
node scripts/still_cloud.mjs --video <id> --frame 60
# Stage 5 (Local Windows RTX GPU final render):
node scripts/render_rtx.mjs --video <id> --comp Video --crf 17 --look lite
```
