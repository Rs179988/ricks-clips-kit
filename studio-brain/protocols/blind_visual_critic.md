# Protocol: Blind Visual Critic (Anti-Cheat Two-Phase Audit)

**Purpose:** Prevent the caption-cheating failure where an AI evaluator claims a video "passes the mute test" simply by reading burned-in subtitles or knowing the script beforehand.

**Independence Rule (Maker ≠ Judge):** Always run this protocol in a fresh subagent context that has **NOT** written or edited the episode's `stage.ts`, `set.tsx`, `timeline.ts`, or VO script.

---

## Input Requirement (Mandatory)
- **File:** `out/<story>_lite_blind.mp4` rendered via:
  ```bash
  node scripts/render_rtx.mjs --video <story> --comp Video --crf 17 --look lite --blind
  ```
- **Verify Before Watching:** Zero audio track (`--muted`), zero bottom/mid caption overlays. If captions or audio appear, abort immediately and return `INVALID_INPUT_NOT_BLIND`.

---

## Phase A — Pure Pixel Observation (ZERO Script Access)
Before receiving the script or VO matrix, watch the `--blind` MP4 start-to-finish and output a timestamped log:

| Time (`mm:ss–mm:ss`) | Location Seen | Who Appears | Physical Action Observed (Verbs Only) | Object State Change (`Before → After`) | Dead Hold `>4s`? (`Y/N`) | Signboard-For-Action? (`Y/N`) |
|---|---|---|---|---|---|---|

**Strict rules in Phase A:**
- Describe **only** what a deaf, non-reading viewer can literally see moving on screen.
- Do **not** guess intentions that aren't visibly enacted.
- Flag any shot where characters merely stand/walk aimlessly or point at a floating text card instead of performing an action.

---

## Phase B — Script Reconciliation (Only After Phase A Is Locked)
Now compare the locked Phase A log against the episode's VO script / `SCENE_QA.beats`:
1. Score each narrated physical-event beat:
   - `LITERAL` (1.0): Blind observer accurately caught the physical event & state change.
   - `PARTIAL` (0.5): Setting/character seen, key verb or consequence unclear.
   - `MISSING` (0.0): Action omitted, frozen, obscured, or replaced with text card.
2. Compute `literal_match_ratio = sum / total_event_beats`.
3. **Pass Threshold:** `literal_match_ratio >= 0.80` (aligned with `LR-001` and RULE 0) AND zero `Signboard-For-Action` crutches on core turning points.

---

## Sabotage Trap Check (When Calibrating)
When a clip from `GOLDEN_PAIRS.json` (`sabotage_clips`) is mixed into the batch:
- If the critic fails to catch the injected flaw and marks it `PASS`, mark the **entire batch** `INVALID_CRITIC`.
- Record the miss in `EPISODE_LEDGER.jsonl` (`sabotage_caught: false`) and tune the prompt/criteria before trusting subsequent audits.

## Output Block
```json
{
  "blind_mp4_used": true,
  "captions_stripped": true,
  "audio_stripped": true,
  "literal_match_ratio": 0.0,
  "missed_beats": [],
  "dead_holds_over_4s": [],
  "signboard_crutches": [],
  "verdict": "PASS | FAIL | INVALID_INPUT_NOT_BLIND"
}
```
