# Audit Kit 02 — Blind Visual & Blocking (`--layer blind` + `--layer blocking`)

**Render Commands:**
```bash
node scripts/render_rtx.mjs --video <story> --layer blind
node scripts/render_rtx.mjs --video <story> --layer blocking
```
*(Isolated: `--layer blind` = full 3D look with zero captions/audio. `--layer blocking` = raw unpolished 3D geometry with zero post/DOF/bloom/fog/flash/captions/audio.)*

## Why Isolate?
- `blind` prevents caption-cheating during the Mute Test.
- `blocking` strips lighting/bloom/DOF sugar-coating so clipping, floating props, bad spacing, and camera occlusion pop right out.

## Two-Phase Binary Checklist
### Phase A (`blind` — NO Script Given)
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `BLK-01` | Blind viewer writes timestamped physical-verb log purely from pixels before seeing VO | `COMPLETED` | `P0` |
| `BLK-02` | Core story turns visibly transition `Before → Action → After` (zero signboard-for-action) | `PASS` | `P0` |
| `BLK-03` | No dead visual hold `> 4.0s` without motivated motion/framing change | `0` holds | `P1` |

### Phase B (`blocking` — Pure Geometry & Camera)
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `BLK-04` | Non-target foreground head/prop blocking `> 30%` of frame or hiding speaker (`CAMERA_OCCLUSION_FAIL`) | `0` | `P0` |
| `BLK-05` | Multi-actor horizontal separation readable (`>= 0.75m`, zero `TOTEM_STACKING`) | `PASS` | `P0` |
| `BLK-06` | Feet grounded on floor plane (zero floating or sunk calves/shoes) | `PASS` | `P0` |
| `BLK-07` | Hero objects/actions sit clearly inside 9:16 portrait safe area at readable scale | `PASS` | `P0` |
| `BLK-08` | After reconciling Phase A vs. VO script: `literal_match_ratio >= 0.80` | `>= 0.80` | `P0` |

## Required Output
- Locked Phase A table + `literal_match_ratio` + `defects[]` (`id`, `mm:ss`, `layer`, `fix_action`).
