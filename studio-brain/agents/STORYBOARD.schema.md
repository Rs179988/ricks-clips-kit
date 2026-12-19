# `STORYBOARD.md` Schema — Stage 3.5 Executable 5-Phase Blueprint (v6.0)

Every episode gets TWO locked files inside `ricks-clips/code/src/videos/<story>/` **before** Stage 4 coding begins:
1. `STORYBOARD.md` (this schema)
2. `ASSET_REQUEST.md` (Repo Gap Audit: Bucket A = Code, Bucket B = Creator Assets)

Stage 4 code (`set.tsx`, `sets_*.tsx`, `stage.ts`, `EXPLAINER_BEATS`, `sfx.ts`) implements **strictly from this blueprint** — zero improvised static shots.

---

## Required Header
- **Episode ID:** `<story>`
- **VO Runtime / FPS:** `<seconds>s @ 30fps` (Target: `50–68s`, hard cap `<= 75s`)
- **Creative Thesis (1–2 lines):** What makes this episode visually distinct from the last 2 episodes?
- **Layer Split Target:** `3D_WORLD: __%` · `MGX_EXPLAINER: __%` (cutaway `<= 18%`)
- **Hook Promise (0–3s):** Literal visual shock on Frame 0 + exact open question.
- **Ending Friction Question (Final 4s):** Opinion-split question + hard cut `0.3s` after last word.
- **STATUS:** `DRAFT` → change to `APPROVED` only after creator sign-off.

---

## Phase 2 — Full 3D Movie Sets Inventory (1 Distinct Enclosed 3D Set Per Narrated Location)
| Set ID | Narrated Location | Lighting & Color Palette | Mandatory 3D Architecture & >= 5 Set-Dressing Props |
|---|---|---|---|
| `set_01_...` | `...` | `...` | `...` |

---

## Phase 3 — Cast & Custom Expression Spec (Repo-Blind)
| Actor ID | Role & Gender | `bodyBuild` / Wardrobe / Headgear | Hero Hand Props | Custom Expressions Needed (Beyond Default 8) |
|---|---|---|---|---|
| `hero` | `...` | `...` | `...` | `...` |

---

## Phase 4 & 5 — Beat-by-Beat Director Shot Table (Max 8s Per Camera Angle)
| Shot | Time (`s`) / Frames | Exact VO Line | Set ID | Pass-1 Acting → **REJECTED BECAUSE** → Pass-2 Locked Acting (`evaluatePoseKeyframes`) | Camera Comparison (`A vs B` → **Winner `buildCameraIntent` ID**) | Hero Prop / `ExplainerLayer` | Foley & BGM Cue |
|---|---|---|---|---|---|---|---|
| `01_hook` | `0.0–3.2s` (`f0–96`) | `"..."` | `set_01` | Pass 1: `...` → **REJECT:** `...` → **Pass 2:** `...` | `HOOK_ORBIT_PULLBACK` vs `LOW_ANGLE_POWER` → **Winner:** `...` | `...` | `...` |

---

## Pre-Code Acceptance Checks (Verified by `check_director_contract.mjs`)
1. **Zero Missing Locations:** Every narrated place has its own full 3D set in Phase 2 (no reusing a factory/generic room for a toilet/home/courtroom).
2. **Zero Puppet-Theater Staging:** Dialogue/argument shots rotate actors toward each other (`60°–90°`) with OTS/reverse angles.
3. **Zero Frozen Angles:** No camera angle exceeds `8s` (`240f`) without an angle cut or motivated move.
4. **Mandatory `buildCameraIntent()`:** Every shot uses a named preset from `CAMERA_MOTION_LIBRARY.md`.
5. **Pass-1 Rejection Logged:** Every key shot shows an explicit Pass-1 critique and Pass-2 refinement.
6. **Asset Request Resolved:** `ASSET_REQUEST.md` exists and all required Bucket-B creator assets are dropped or approved before Stage 4 starts.
