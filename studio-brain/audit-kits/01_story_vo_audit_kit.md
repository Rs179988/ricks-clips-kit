# Audit Kit 01 — Story & VO Stem (`--layer audio_vo`)

**Render Command:**
```bash
node scripts/render_rtx.mjs --video <story> --layer audio_vo
```
*(Isolated: pure voiceover audio on flat dark screen — zero BGM, zero SFX, zero visuals, zero captions.)*

## Why Isolate?
Visual flash and music mask weak hooks, rambling middle acts, and sluggish pauses. This kit judges whether the **story and vocal rhythm hold attention on radio alone**.

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `VO-01` | First 3 seconds pose a concrete curiosity loop, stake, or contradiction (zero meta-intro / greeting) | `PASS` | `P0` |
| `VO-02` | Post-hook dead air / long unmotivated pauses `> 0.35s` eliminated (dramatic beats allowed only if intentional) | `0` unmotivated | `P1` |
| `VO-03` | Every `7–10s` delivers a new escalation, turn, or mini-hook | `PASS` | `P1` |
| `VO-04` | Narrator vs. quoted dialogue balance avoids confusing voice jumps or monotonous wall-of-text | `PASS` | `P1` |
| `VO-05` | Ending closes the opening promise cleanly with zero awkward trailing silence `> 0.5s` | `PASS` | `P0` |
| `VO-06` | Runtime justifies every sentence (name the most cuttable 3–6s block) | logged | `INFO` |

## Required Output
- `status`: `PASS | POLISH | FAIL`
- `defects[]`: `{id, timestamp_s, note, fix_action}`
- `hook_strength`: `weak | average | sharp` + exact reason
- `most_cuttable_segment`: `mm:ss–mm:ss` or `"none"`
