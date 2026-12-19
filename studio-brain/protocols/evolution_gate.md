# Protocol: Evolution Gate (Controlled Self-Upgrade)

**Purpose:** Ensure `studio-brain` genuinely improves over time **without** corrupting working rules, bloating prompts, or drifting into self-congratulatory nonsense.

## Trigger
Run after:
- Every 3–5 published episodes logged in `EPISODE_LEDGER.jsonl`, **or**
- A `MARKET_RADAR.md` refresh flags an expired/fatigued rule, **or**
- A `sabotage_caught: false` failure exposes a weak critic criterion.

## Mandatory 5-Check Promotion Gate
Before any entry in `CANDIDATE_RULES.md` can move into `LIVING_RUBRIC.json` (or `ricks-clips/`):

1. **Generalizability Check:** Does this rule help *unrelated future topics, cast roles, and settings*? If it only patches one episode's plot, **REJECT**.
2. **Evidence Grounding:** Is it backed by at least one of:
   - Real retention/audience mismatch in `EPISODE_LEDGER.jsonl`,
   - Explicit repeated creator preference in `TASTE_DNA.md`, or
   - Fresh dated evidence in `MARKET_RADAR.md`?
   Hunches without evidence stay `pending`.
3. **Rule Budget Check (`<= 15` active rules):** If `active_rules.length >= 15`, you MUST propose a weaker, overlapping, or expired rule to **retire or merge** in the same change.
4. **Golden Pair Regression Check:** Test the proposed rule against `GOLDEN_PAIRS.json` (once seeded with real pairs + sabotage clips). It must **improve or preserve** good-vs-bad discrimination with zero new false positives on creator-approved clips.
5. **Explicit Human Approval:** Present a short diff (Before → After + Why + Expected Effect) and wait for the creator's explicit yes. **Never silently mutate `LIVING_RUBRIC.json` or `ricks-clips/` docs.**

## Expiry & Rollback Rules
- **Freshness Audit:** On every run, list any rule in `LIVING_RUBRIC.json` past its `expiry_date`. Each expired rule must either be:
  - Re-validated with fresh evidence (extending `expiry_date` by `30–45` days), **or**
  - Moved to `retired_rules` with a short reason.
- **Rollback:** If a newly promoted rule correlates with worse retention or creator dissatisfaction across 2+ consecutive episodes, revert it immediately and log the lesson under `Archived / Rejected Proposals` in `CANDIDATE_RULES.md`.
