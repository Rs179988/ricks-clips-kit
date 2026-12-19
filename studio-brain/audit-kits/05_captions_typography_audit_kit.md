# Audit Kit 05 — Captions & Typography (`--layer captions_only`)

**Render Command:**
```bash
node scripts/render_rtx.mjs --video <story> --layer captions_only
```
*(Isolated: captions & speaker badges alone on flat `#0b0d12` dark canvas — zero 3D world, zero audio.)*

## Why Isolate?
Busy scenes distract reviewers from catching 1-frame clipping, oversized 21+ char lines, colliding UI safe zones, wrong speaker badge colors, and reading fatigue.

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `CAP-01` | Every caption stays inside safe horizontal padding and clears bottom 20% + right 15% Shorts/Reels UI zones | `PASS` | `P0` |
| `CAP-02` | Chunk length stays crisp (`1–3` words, tight number+unit grouping; zero cramped overflow lines) | `0` overflows | `P1` |
| `CAP-03` | Speaker color & `[ROLE]` badge switch cleanly on exact dialogue spans (narrator white vs. quoted characters distinct) | `PASS` | `P0` |
| `CAP-04` | Zero spelling/transliteration breaks in Hinglish / English words (natural readability) | `0` typos | `P1` |
| `CAP-05` | Contrast stroke/shadow keeps legibility high even over bright frames (spot-check against `full` render) | `PASS` | `P0` |
| `CAP-06` | Anti-slop freshness: caption rhythm avoids monotonous robotic flicker that signals bulk AI auto-captions | `PASS` | `P1` |

## Required Output
- `status`: `PASS | POLISH | FAIL`
- `defects[]`: `{id, mm:ss, caption_text, fix_action}`.
