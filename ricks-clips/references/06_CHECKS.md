# Quality Police — Stability Rules, Hard Gates & 8-Point Binary QA Gate (v5.0)

Single source of truth for **animation stability**, **pre-render code gates (`src/engine/check/`)**, the **8-Point Pre-Render Binary QA Gate**, and **post-render verification (`final_check.py`)**.

## 1. Three Golden Animation Stability Rules (Prevent Glitches at Build Time)
1. **Eased Motion Inside Takes, Instant Jumps Only on Cuts:** Never jump camera position, lens, or actor coordinates inside a continuous take (`smooth` / Catmull-Rom spline with `dur >= 0.3s`). If an actor relocates instantaneously, do it on a real cut or off-screen.
2. **Always Cross-Fade Poses (`seqRigged()`):** Never switch `action` with a bare `if`/ternary — always use `seqRigged(frame, beats)` with `blendFrames` cross-fades.
3. **Zero Coplanar Faces & >= 2 mm Surface Clearance:** Props resting on desks, counters, or floors must sit `>= 2 mm` above the supporting plane, and no two surfaces may share an exact plane (prevents z-fighting `SHIMMER`). Include every dynamic state in `CanvasTexture` cache keys.

## 2. Pre-Render Hard Gates (`node scripts/run_story.mjs gates --video <story>`)
All hard gates MUST pass (**`hard=0 waived=0 warnings=0`**) before rendering. Waivers require an explicit written reason accepted by the user.

| Check Module | Hard Gates (FAIL) | What It Catches |
|---|---|---|
| `check_logic.ts` | Collision / grounding failures | Actors walking through walls/furniture/people, floating feet, sinking props |
| `check_framing.ts` | Head cut, camera inside geometry, `< 0.5m` head clip, `>= 5` hidden frames | Bad framing, occluded subjects, camera clipping walls |
| `check_stability.ts` | `CAMJUMP`, `POP`, `SNAP` | 1–2f camera pops inside a take, actor teleporting `> 0.3m` in 1 frame, unblended pose snaps |
| `check_av.ts` | `CAPWORDS`, `CAPLEN` (`> 3` words), `CAPLANG` (non-Latin/Devanagari), `CAPTIME`, `SFXVOL` (**outside `0.30–0.85`**), `SFXFILE`, `SFXTIME`, `SFXSTACK`, `SFXLOW` (`< -18 dBFS`); warns `CAPSPEAK_BLEED` | Word drift, speaker-badge bleed, illegal Devanagari captions, out-of-range SFX volume, missing/clipped audio |
| `check_episode_craft.mjs` *(v5.0)* | `STATIONARY_WALK_BUG`, `TREADMILL_POSE_BUG`, `CUTAWAY_OVERUSE`, `MODULO_ACTION_LOOP` | Bans stationary `walk`/`run` poses, blocks non-walk poses from using `walkPhase`, enforces `<= 3–4` full-screen `cutaway` beats, and rejects `frame % N` loops inside `DynamicActor.tsx` |
| `check_spline_scene.ts` *(v4.2)* | `CARD_9_16_CROP`, `ACTOR_9_16_CROP`, `CARD_OVERLAP`, `CARD_ACTOR_OCCL`, `FRONTAL_LOCK_STREAK`, `DYNAMIC_TALK_MISSING`, **`SIGNBOARD_CRUTCH`**, **`STATIC_DEAD_SHOT`**, **`BEAT_COVERAGE_GAP`**, **`CARD_OVERUSE_RATIO`**, **`HERO_PROP_TINY`** | Validates 9:16 crops/overlaps/occlusion, 3+ frontal locks, lip-sync `talk=`, AND **VO-to-Screen physical staging (`SCENE_QA.beats`)**: rejects placard-only beats, `>= 2.5s` static beats lacking `hasStateChange`, `> 45%` card overuse, `< 85%` beat coverage, and microscopic props |

### Mandatory Pre-Push Commands (Inside `ricks-clips/code/`)
```bash
node scripts/preflight.mjs
node scripts/run_story.mjs gates --video <story>
node scripts/run_story.mjs typecheck --video <story>
```
*(In cloud sandboxes running Node 18 where `tsx` lacks `Array.prototype.toReversed`, verify TypeScript with `npx tsc --noEmit -p src/videos/<story>/tsconfig.json` and run full `gates` on Local RTX Node 20+ before rendering.)*

## 3. Mandatory 8-Point Pre-Render Binary QA Gate (PASS Required Before Stage 5 RTX Handoff)
Run all 8 binary checks against cloud stills / preview frames and the VO-to-Screen Matrix before exporting. **Every check MUST hit its target status to pass:**

| # | Binary QA Check | Target | Failure Trigger |
|---|---|---|---|
| **1** | Does literal VO-to-Screen coverage reach `>= 80%` (every narrated location, vehicle, cast role, and physical verb visibly staged within `0.5s`)? | **YES** | `< 75%` = Automatic P0 `VO_VISUAL_DISCONNECT` (Anti-Band-Aid Rule: rebuild missing sets/vehicles/roles, never patch 1 room cosmetically) |
| **2** | Does every narrated location have its own distinct, color-graded micro-set? | **YES** | Single dull grey box reused across multi-location story (`NO_MONO_GREY_BOX`) |
| **3** | Does any non-target foreground character or head block `>30%` of the frame or hide the active speaker's face in any shot? | **NO** | `CAMERA_OCCLUSION_FAIL` (offset OTS cameras `+0.45m` to `+0.55m` laterally at clear eye-line height) |
| **4** | Any flat 2D wall poster / signboard crutch substituting for action, or any diegetic text clipped at 9:16 horizontal edges / bottom `20%` / right `15%` UI? | **NO** | `NO_2D_FLAT_POSTERS` / `NO_9_16_SIGNAGE_CROP` |
| **5** | Does any indoor beat expose a dark empty void above low walls or floating white dust/star-dots (`<DustMotes />`)? | **NO** | `NO_EMPTY_VOID_STAGE` (full 4-wall + ceiling/windows enclosure indoors; skybox + road/facade outdoors) |
| **6** | Is every narrated vehicle, cast role (police uniform/badge, mover gear, judge robe/gavel), legal order, cheque, or furniture prop built at readable scale? | **YES** | `NO_TINY_PLACEHOLDER_BLOBS` / `NO_AIMLESS_PACING_FILLER` (ban 2–3cm unreadable sticks/cubes and VO-disconnected pacing) |
| **7** | Are all multi-actor walks laterally separated (`>= 0.75m`) with zero head-stacking and zero collar/tie chest mesh clipping? | **YES** | `NO_TOTEM_STACKING` / `TOTEM_STACKING` |
| **8** | Is a subtle act-shifting ducked BGM bed (`-22 to -28 LUFS`) layered under VO with grounded diegetic Foley (`0.30–0.85`) and zero cartoon SFX in serious/ironic stories? | **YES** | Missing BGM bed or mismatched `boing`/`squeak` cartoon SFX |

## 4. Cloud Still QA vs Local RTX Final Render & Post-Render Check
- **Stage 4 Cloud Still QA (Optional lightweight check):**
  ```bash
  node scripts/still_cloud.mjs --video <story> --frame 60 --scale 0.5 --gl=swangle
  ```
- **Stage 5 Local RTX Render (Windows NVIDIA GPU ONLY — after 8-Point QA PASS):**
  ```powershell
  node scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite
  ```
- **Post-Render Automated Audit:**
  ```bash
  python3 src/engine/tools/final_check.py out/<render>.mp4 public/<story>/voice.wav [--flash 3.2,7.9] [--master out/<story>_master.mp4]
  ```
  Hard FAILs: **SYNC** (`> 20 ms` voice drift), **LENGTH**, **FLICKER**, **SHIMMER** (`>= 6` localized blinks), **STUTTER**, **BLACK**.
- **Whole-Video Contact Sheet:** Run `src/engine/tools/sheet.py` (~every `0.5s`) before publishing.
