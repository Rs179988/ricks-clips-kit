# Quality Police — Stability Rules, Hard Gates & Post-Render Checks

Single source of truth for **animation stability**, **pre-render code gates (`src/engine/check/`)**, and **post-render verification (`final_check.py`)**.

## 1. Three Golden Animation Stability Rules (Prevent Glitches at Build Time)
1. **Eased Motion Inside Takes, Instant Jumps Only on Cuts:** Never jump camera position, lens, or actor coordinates inside a continuous take (`smooth` / Catmull-Rom spline with `dur >= 0.3s`). If an actor relocates instantaneously, do it on a real cut or off-screen.
2. **Always Cross-Fade Poses (`seqRigged()`):** Never switch `action` with a bare `if`/ternary — always use `seqRigged(frame, beats)` with `blendFrames` cross-fades.
3. **Zero Coplanar Faces & ≥ 2 mm Surface Clearance:** Props resting on desks, counters, or floors must sit `>= 2 mm` above the supporting plane, and no two surfaces may share an exact plane (prevents z-fighting `SHIMMER`). Include every dynamic state in `CanvasTexture` cache keys.

## 2. Pre-Render Hard Gates (`node scripts/run_story.mjs gates --video <story>`)
All hard gates MUST pass (**`hard=0 waived=0 warnings=0`**) before rendering. Waivers require an explicit written reason accepted by the user.

| Check Module | Hard Gates (FAIL) | What It Catches |
|---|---|---|
| `check_logic.ts` | Collision / grounding failures | Actors walking through walls/furniture/people, floating feet, sinking props |
| `check_framing.ts` | Head cut, camera inside geometry, `< 0.5m` head clip, `>= 5` hidden frames | Bad framing, occluded subjects, camera clipping walls |
| `check_stability.ts` | `CAMJUMP`, `POP`, `SNAP` | 1–2f camera pops inside a take, actor teleporting `> 0.3m` in 1 frame, unblended pose snaps |
| `check_av.ts` | `CAPWORDS`, `CAPLEN` (`> 3` words), `CAPLANG` (non-Latin/Devanagari), `CAPTIME`, `SFXVOL` (**outside `0.30–0.85`**), `SFXFILE`, `SFXTIME`, `SFXSTACK`, `SFXLOW` (`< -18 dBFS`) | Word drift, illegal Devanagari captions, out-of-range SFX volume, missing/clipped audio |
| `check_rigged.ts` *(v3.0)* | `TREADMILL_WALK`, `EMOTION_FLICKER`, `CAMERA_TARGET_MISS` | Walking clip (`loco_*`) with `< 0.05m` XZ displacement, rapid `< 12f` emotion flicker, or camera target drifting `> 1.5m` from active focused actor (reads optional `RIGGED_MANIFEST` from `@story/stage`) |

### Mandatory Pre-Push Commands (Inside `ricks-clips/code/`)
```bash
node scripts/preflight.mjs
node scripts/run_story.mjs gates --video <story>
node scripts/run_story.mjs typecheck --video <story>
```
*(In cloud sandboxes running Node 18 where `tsx` lacks `Array.prototype.toReversed`, verify TypeScript with `npx tsc --noEmit -p src/videos/<story>/tsconfig.json` and run full `gates` on Local RTX Node 20+ before rendering.)*

## 3. Cloud Still QA vs Local RTX Final Render & Post-Render Check
- **Stage 4 Cloud Still QA (Optional lightweight check):**
  ```bash
  node scripts/still_cloud.mjs --video <story> --frame 60 --scale 0.5 --gl=swangle
  ```
- **Stage 5 Local RTX Render (Windows NVIDIA GPU ONLY):**
  ```powershell
  node scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite
  ```
  *(Passes `--gl=angle --concurrency=1`. If multi-worker flicker ever occurs, keep `--concurrency=1`.)*
- **Post-Render Automated Audit:**
  ```bash
  python3 src/engine/tools/final_check.py out/<render>.mp4 public/<story>/voice.wav [--flash 3.2,7.9] [--master out/<story>_master.mp4]
  ```
  Hard FAILs: **SYNC** (`> 20 ms` voice drift), **LENGTH**, **FLICKER**, **SHIMMER** (`>= 6` localized blinks), **STUTTER**, **BLACK**. Pass intentional flash timestamps via `--flash`.
- **Whole-Video Contact Sheet:** Run `src/engine/tools/sheet.py` (~every `0.5s`) before publishing.
