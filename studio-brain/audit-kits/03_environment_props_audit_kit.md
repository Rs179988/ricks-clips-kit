# Audit Kit 03 — Environment & Props (`--layer env_only`)

**Render Command:**
```bash
node scripts/render_rtx.mjs --video <story> --layer env_only
```
*(Isolated: sets, props, vehicles, lighting, and kinetic mechanisms ONLY — zero characters, zero captions, zero audio.)*

## Why Isolate?
Characters pull the viewer's eye away from lazy empty boxes, missing story props, floating white space-dots, and clipped wall text. Removing characters exposes whether the **world itself tells the story**.

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `ENV-01` | Every narrated location has a distinct color-graded micro-set with `>= 4` recognizable silhouette details (no mono-grey empty box) | `PASS` | `P0` |
| `ENV-02` | Every narrated vehicle, tool, document, barrier, or kinetic prop exists at readable scale (no tiny blob placeholders) | `PASS` | `P0` |
| `ENV-03` | Zero indoor dark void leaks above walls/ceilings and zero floating indoor `<DustMotes />` | `0` | `P0` |
| `ENV-04` | Diegetic signage / `<SignBoard />` text unclipped at 9:16 horizontal edges and outside bottom 20% / right 15% UI zones | `PASS` | `P0` |
| `ENV-05` | No disembodied floating props (stamps, folders, tools hovering in mid-air without a hand or surface support) | `0` | `P0` |
| `ENV-06` | Sets support kinetic state changes (shutters closing, piles growing/shrinking, doors opening, clocks advancing) rather than static wallpaper | `PASS` | `P1` |

## Required Output
- Per-location scorecard (`location_id`, `silhouette_count`, `state_change_visible`, `pass_fail`)
- `defects[]` with exact `mm:ss` and concrete prop/set fix.
