# Ricks-Clips Studio Kit (`ricks-clips-kit`)

3D animated shorts production kit built with **Remotion `4.0.550` + Three.js `0.187.0` (`@react-three/fiber 9.8.2`, `@react-three/drei 10.7.9`, `React 19.3.1`)**, wired for the **Stage 0 → Stage 5 Hybrid Cloud Neon ↔ Local Windows RTX GPU** workflow (`AGENTS.md`).

## Repository Structure

- [`AGENTS.md`](AGENTS.md) — Authoritative Stage 0 → Stage 5 contract for Cloud Neon & Local Antigravity agents.
- [`ricks-clips/SKILL.md`](ricks-clips/SKILL.md) — Core production skill (Story Formula, Camera Grammar, Lite/Full lighting with `ToneMappingMode.AGX` + `THREE.PCFShadowMap`, Captions & SFX gates).
- [`ricks-clips/references/00_topic_research_audit.md`](ricks-clips/references/00_topic_research_audit.md) — Mandatory **Stage 0** Anti-Cliché Topic Research & 5-Axis Viral Scorecard (`>= 42/50`).
- [`ricks-clips/references/`](ricks-clips/references/) — Full production guides (`01_WORKFLOW.md` through `10_STABILITY.md`).
- [`ricks-clips/library/`](ricks-clips/library/) — 20+ character definitions & environment kits (`grocery`, `downtown`, `india`).
- [`ricks-clips/code/`](ricks-clips/code/) — Runnable Three.js + Remotion studio (`_template`, `01_example`, `02_mritak`, `scripts/transcribe_gemini.mjs` powered by **`gemini-transcribe-1`**, `scripts/still_cloud.mjs`, `scripts/render_rtx.mjs`).
- [`voice-cleanup/SKILL.md`](voice-cleanup/SKILL.md) — Voiceover pause-trimming & `-16 LUFS` normalization skill (run only when explicitly requested).
- [`docs/Ricks_Clips_Prompt.docx`](docs/Ricks_Clips_Prompt.docx) — Topic research & Hinglish VO animation prompt guide.
- [`demo/02_mritak_demo.mp4`](demo/02_mritak_demo.mp4) — Reference rendered short (`1080x1920`, `86.72s`) for `ricks-clips/code/src/videos/02_mritak`. *(Optional note: at 77.1 MB, consider moving this demo video to GitHub Releases long-term to keep clones lightweight.)*

## Quick Start

```bash
cd ricks-clips/code
npm install
npm run gates
npm run typecheck
# Stage 3 (requires GEMINI_API_KEY env):
node scripts/transcribe_gemini.mjs --help
# Stage 4 (Cloud still QA):
node scripts/still_cloud.mjs --video 01_example --frame 60
# Stage 5 (Local Windows RTX GPU final render):
node scripts/render_rtx.mjs --video 01_example --comp Video --crf 17 --look lite
```
