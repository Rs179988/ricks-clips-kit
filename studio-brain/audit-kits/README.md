# Separated Layer Audit Kits — Index

Every video hides flaws when audited as one blended MP4 (captions hide dead actions, BGM hides flat pacing, lighting hides clipping, characters hide empty sets). Isolate each layer with `node scripts/render_rtx.mjs --video <story> --layer <layer>` and run its matching **dedicated Audit Kit** independently.

| # | Layer Flag | Output File | Hidden On Purpose | Exposes | Audit Kit |
|---|---|---|---|---|---|
| 1 | `--layer audio_vo` | `out/<story>_lite_audio_vo.mp4` | 3D world, captions, BGM, SFX | Hook energy, dead air `>0.35s`, breath pacing, narrative clarity | [`01_story_vo_audit_kit.md`](01_story_vo_audit_kit.md) |
| 2 | `--layer blind` / `--layer blocking` | `out/<story>_lite_blind.mp4` / `..._blocking.mp4` | Captions, all audio (+ post/fog in `blocking`) | True Mute-Test storytelling, action verbs, camera framing, geometry clipping | [`02_blind_blocking_audit_kit.md`](02_blind_blocking_audit_kit.md) |
| 3 | `--layer env_only` | `out/<story>_lite_env_only.mp4` | Characters, captions, all audio | Empty boxes, missing props/vehicles, void leaks, signboard-for-action | [`03_environment_props_audit_kit.md`](03_environment_props_audit_kit.md) |
| 4 | `--layer chars_only` | `out/<story>_lite_chars_only.mp4` | Sets, FX, post, captions, all audio | Pose readability, lip-sync, arm/tie/glasses clipping, foot contact, silhouettes | [`04_character_acting_audit_kit.md`](04_character_acting_audit_kit.md) |
| 5 | `--layer captions_only` | `out/<story>_lite_captions_only.mp4` | 3D world, all audio | 9:16 safe-zone collisions, line width, speaker color badges, reading rhythm | [`05_captions_typography_audit_kit.md`](05_captions_typography_audit_kit.md) |
| 6 | `--layer audio_mix` | `out/<story>_lite_audio_mix.mp4` | 3D world, captions, voiceover | BGM ducking, grounded Foley accuracy, act mood shifts, SFX clutter/cartoon mismatch | [`06_sound_design_mix_audit_kit.md`](06_sound_design_mix_audit_kit.md) |

## Cross-Cutting Creative Layers (Editorial Direction)
Technical render stems expose bugs inside one asset; **editorial layers** judge storytelling craft independently so complex concepts stop getting crammed into one cluttered 3D room:

| # | Creative Layer | Primary Input | Owns | Audit Kit |
|---|---|---|---|---|
| 7 | **Camera & Cinematography** | `--layer blocking` + `--layer full` | Shot sizes, angle psychology, motivated motion, 180° continuity, 9:16 framing, depth separation | [`07_camera_cinematography_audit_kit.md`](07_camera_cinematography_audit_kit.md) |
| 8 | **Motion Graphics & Explainer Cutaway** | `--layer explainer_only` (`EXPLAINER_BEATS`) | Dedicated documentary-style animated diagrams, object animations, progressive reveals & kinetic typography (kept separate from the 3D acting world) | [`08_motion_graphics_explainer_audit_kit.md`](08_motion_graphics_explainer_audit_kit.md) |

## Execution Order
1. **Isolated Checks (Parallelizable):** Kits `01` → `08` run in fresh subagent contexts (Maker ≠ Judge).
2. **Final Integrated Check:** Only after all 8 kits clear `PASS` (zero `P0` defects), run `studio-brain/protocols/anti_slop_critic.md` on the blended `--layer full` master MP4 to verify cross-layer harmony, 0–3s swipe risk, and originality.
3. **Rule Calibration:** Log pass/fail ratios and exact defect codes into `studio-brain/EPISODE_LEDGER.jsonl`.
