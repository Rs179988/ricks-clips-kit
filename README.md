# Ricks-Clips Studio Kit (`ricks-clips-kit`)

3D animated shorts production kit built with **Remotion + Three.js (`@react-three/fiber`)**, bundled with the **`ricks-clips`** and **`voice-cleanup`** agent skills, prompt playbook, character/environment library, SFX synthesizer, and rendered Hindi voiceover demo (`02_mritak`).

## Repository Structure

- [`ricks-clips/SKILL.md`](ricks-clips/SKILL.md) — Core production workflow skill (story formula, camera grammar, Lite/Full lighting, caption & SFX timing gates).
- [`ricks-clips/references/`](ricks-clips/references/) — Full reference guides (`01_WORKFLOW.md` through `10_STABILITY.md`).
- [`ricks-clips/library/`](ricks-clips/library/) — Character definitions (20+ cast members including Indian cast) & environment kits.
- [`ricks-clips/code/`](ricks-clips/code/) — Runnable Three.js + Remotion mini studio (`01_example`, `02_mritak`, `_template`, `public/sfx/`). See [`ricks-clips/code/CODE_README.md`](ricks-clips/code/CODE_README.md).
- [`voice-cleanup/SKILL.md`](voice-cleanup/SKILL.md) — Voiceover pause-trimming & `-16 LUFS` loudness normalization workflow.
- [`docs/Ricks_Clips_Prompt.docx`](docs/Ricks_Clips_Prompt.docx) — Ricks Clips topic research, Hinglish scripting, and VO animation prompt guide.
- [`demo/02_mritak_demo.mp4`](demo/02_mritak_demo.mp4) — Reference rendered short (`1080x1920`, `86.72s`) matching the `ricks-clips/code/src/videos/02_mritak` Hindi voiceover story.

## Quick Start

```bash
cd ricks-clips/code
npm install
npm run gates
npm run still
```
