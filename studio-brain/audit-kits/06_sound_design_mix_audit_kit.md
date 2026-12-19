# Audit Kit 06 — Sound Design, BGM & SFX Stem (`--layer audio_mix`)

**Render Command:**
```bash
node scripts/render_rtx.mjs --video <story> --layer audio_mix
```
*(Isolated: BGM bed + SFX cues ONLY — zero voiceover, zero visuals, zero captions.)*

## Why Isolate?
A loud voiceover hides messy music transitions, missing Foley on physical actions, cheap cartoon meme sounds in serious stories, and pumping/harsh ducking envelopes.

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `SFX-01` | BGM level sits unobtrusively (`-22 to -28 LUFS` bed target) with smooth ducking around impact hits and zero jarring pops | `PASS` | `P0` |
| `SFX-02` | Music shifts cleanly with narrative act mood (setup → tension/struggle → payoff/irony) rather than one flat loop | `PASS` | `P1` |
| `SFX-03` | Every major physical verb (`stamp`, `shutter slam`, `paper ruffle`, `cash`, `door`, `footstep`) has grounded diegetic Foley synced within `±2 frames` | `PASS` | `P0` |
| `SFX-04` | Zero misplaced cartoon/meme SFX (`vine_boom`, goofy boing) inside serious, analytical, or grounded ironic stories | `0` | `P0` |
| `SFX-05` | No continuous hiss, harsh clipping (`> -1.0 dBTP`), or dead silence gaps unless deliberately dramatic | `PASS` | `P0` |

## Required Output
- `status`: `PASS | POLISH | FAIL`
- `defects[]`: `{id, mm:ss, cue_name, fix_action}`.
