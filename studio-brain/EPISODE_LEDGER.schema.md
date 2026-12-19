# `EPISODE_LEDGER.jsonl` — Append-Only Episode Calibration Log

Each line in [`EPISODE_LEDGER.jsonl`](EPISODE_LEDGER.jsonl) is a single JSON object recording one episode from **pre-flight hypothesis → blind audit → human taste verdict → published audience metrics → calibration takeaway**.

Never overwrite past rows. Append a new snapshot line (with the same `episode_id` and updated `stage`) when new metrics arrive.

## Schema Example

```json
{
  "episode_id": "12_example_story",
  "recorded_at": "2026-12-20",
  "stage": "pre_flight | blind_audit | human_review | post_publish",
  "rubric_version": "v1.0-seed",
  "hypotheses": [
    "Result-first frame 0 reduces 0-3s drop vs. setup-first opening"
  ],
  "blind_audit": {
    "blind_mp4_used": true,
    "captions_stripped": true,
    "audio_stripped": true,
    "sabotage_clip_id": "SAB-01",
    "sabotage_caught": true,
    "audit_valid": true,
    "literal_match_ratio": 0.88,
    "missed_beats": []
  },
  "anti_slop_score": null,
  "human_taste": {
    "verdict": "liked | mixed | disliked",
    "liked_moments": [],
    "disliked_moments": [],
    "generalizable_lesson": ""
  },
  "published_metrics": {
    "platform": "youtube_shorts | instagram_reels",
    "hours_since_upload": null,
    "views": null,
    "stayed_to_watch_pct": null,
    "avg_percentage_viewed": null,
    "avg_view_duration_s": null,
    "rewatch_or_loop_signal": null,
    "drop_timestamps_s": []
  },
  "calibration_delta": ""
}
```
