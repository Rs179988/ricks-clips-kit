# Protocol: Anti-Slop & Swipe-Retention Critic

**Purpose:** Protect originality and viewer retention against "bulk AI content-factory sameness." Run as an independent subagent after Phase A of the Blind Visual Critic.

## Inputs
- Normal master MP4 (with voice, SFX, captions) **plus** Phase A blind observation log.
- `studio-brain/TASTE_DNA.md` (especially Section 3 Anti-Slop Blacklist).
- `studio-brain/LIVING_RUBRIC.json` (active rules only — check `expiry_date` first!).
- Last 3 entries from `studio-brain/EPISODE_LEDGER.jsonl` (to spot repeated formulas).

## Audit Dimensions (Be Brutally Honest — No Flattery)

1. **0–3s Swipe Test (`LR-002`):**
   - Look closely at frame 0 to frame 90.
   - Answer directly: *"If I were scrolling fast on a phone with zero loyalty to this channel, would I swipe away in 2 seconds?"*
   - Quote the exact weakness (slow ramp, weak silhouette, generic phrasing, unclear stake).
2. **Middle-Act Re-Hook Cadence (`LR-004`):**
   - List every stretch `> 10s` with no new curiosity loop, twist, escalation, or visual surprise.
3. **Factory Sameness / Originality (`LR-005`):**
   - Compare opening hook structure, pacing rhythm, camera language, and visual props against the last 3 episodes.
   - Flag recycled crutches or generic phrasing ("Here's why...", "Wait till the end...", identical zoom rhythm).
4. **Ending Payoff & Loop (`LR-006`):**
   - Inspect final 3s side-by-side with frame 0. Is the payoff earned visually? Is there dead air `> 0.5s` or an abrupt cutoff?
5. **Tightness (`LR-007`):**
   - Name the single most cuttable 3–6s stretch that doesn't hurt emotional payoff.

## Output Format (Concise — Ready for 30s Human Review)
- **Overall Verdict:** `SHIP | POLISH | REWORK`
- **Top 2 Strengths** (exact timestamps — what is genuinely fresh)
- **Top 2 Flaws** (exact timestamps — highest retention/taste risk)
- **1 Bold Alternative** (a non-obvious creative move that breaks the predictable pattern)
- **Expired Rubric Rules Encountered:** list any active rule past its `expiry_date`.
