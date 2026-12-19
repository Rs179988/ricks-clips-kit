# Audit Kit 04 — Character Acting & Rig (`--layer chars_only`)

**Render Command:**
```bash
node scripts/render_rtx.mjs --video <story> --layer chars_only
```
*(Isolated: characters rendered alone on flat `#12161f` neutral slate — zero sets, zero FX, zero post, zero captions, zero audio.)*

## Why Isolate?
Busy backgrounds and glow hide awkward backward-facing angles, X-crossed arms hitting the chin, glasses/tie clipping, frozen faces during dialogue, and stiff idle sliding.

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `CHR-01` | Active speaker faces front-3/4 or camera-readable angle (no unintended back-turns during key dialogue/actions) | `PASS` | `P0` |
| `CHR-02` | Silhouettes & arm poses are clean and unobstructed (no arms X-crossing chin/chest/tie; readable hand props) | `PASS` | `P0` |
| `CHR-03` | Poses match narrated physical verbs (`read`, `inspect`, `stamp`, `pull`, `give`, `slump`, `celebrate`) — never idle walking | `PASS` | `P0` |
| `CHR-04` | Lip-sync (`talk`) activates accurately for speaking spans and closes when silent | `PASS` | `P1` |
| `CHR-05` | Facial expressions change at emotional turns (zero frozen emotion across entire act) | `PASS` | `P1` |
| `CHR-06` | Zero head/hair/hat/glasses/collar/tie clipping or limb popping between shots | `0` | `P0` |
| `CHR-07` | Distinct cast visual identity (costume/color/silhouette readable instantaneously at phone size) | `PASS` | `P1` |
| `CHR-08` | **Zero-Treadmill Walk/Run (`STATIONARY_WALK_BUG`):** No character uses `walk`/`run` at a fixed stationary position; actions use one-shot `poseProgress` (no mechanical modulo loop) | `0` violations | `P0` |
| `CHR-09` | **Human Visibility / Dais Clearance:** Judges, clerks, and key parties stay visibly framed above benches/desks in every courtroom/hearing beat (zero empty authority rooms) | `PASS` | `P0` |

## Required Output
- `status`: `PASS | POLISH | FAIL`
- `defects[]`: `{id, actor, mm:ss, exact_glitch, fix_action}`.
