# Audit Kit 07 — Camera & Cinematography (`camera_layer`)

**Primary Audit Sources:** `--layer blocking` (pure geometry/framing without post sugar-coating) + `--layer full` (motion feel & lens DOF).

## Why Camera Needs Its Own Layer
Even great 3D sets, acting, and props look flat or amateurish if the camera behaves like a stiff security monitor or spams random zooms. **Camera directs emotion, attention, and story hierarchy.**

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `CAM-01` | **Shot Size Variety:** Alternates meaningfully across Wide (context), Medium (action), Close-Up / Insert (emotion/detail) — never stuck in one distance | `PASS` | `P0` |
| `CAM-02` | **Motivated Camera Movement:** Every pan, dolly, track, or push-in responds to a story turn or actor reveal (zero aimless drift or robotic pulsing) | `PASS` | `P0` |
| `CAM-03` | **Angle Psychology:** Camera height & angle support status/emotion (low angle = power/threat, high = overwhelm/vulnerability, eye-level = empathy, angled 3/4 = depth) | `PASS` | `P1` |
| `CAM-04` | **Zero Frontal-Lock Streak:** Avoids flat dead-center passport-photo angles held across consecutive beats | `0` streaks | `P1` |
| `CAM-05` | **9:16 Portrait Composition:** Subject eyes & focal prop sit cleanly inside upper/center vertical thirds, clear of bottom 20% / right 15% Shorts UI | `PASS` | `P0` |
| `CAM-06` | **Spatial Continuity & 180° Rule:** Cuts between speakers preserve readable screen direction so the viewer never loses who is looking at whom | `PASS` | `P0` |
| `CAM-07` | **Cut & Transition Rhythm:** Hard cuts hit on action/idea pivots; whip/zoom/focus transitions stay purposeful and never induce nausea or template fatigue | `PASS` | `P1` |
| `CAM-08` | **Focus / Depth Separation:** Focal subject stays razor-sharp while clutter drops softly into depth (no blurry hero object or distracting background pop) | `PASS` | `P1` |

## Required Output
- Shot-list cadence summary (`wide / medium / close / insert` counts + longest static angle)
- `status`: `PASS | POLISH | FAIL`
- `defects[]`: `{id, mm:ss, shot_name, exact_camera_flaw, fix_action}`.
