# `voice_inbox/` — Stage 2 Raw Voiceover Drop Folder

Drop raw voiceover recordings (`.mp3`, `.wav`, `.mpeg`, `.m4a`) here for Stage 2.

- **Naming convention:** `<story_id>.mp3` or `<story_id>.wav` (example: `08_my_story.mp3`).
- **Stage 3 shortcut:**
  ```bash
  cd ricks-clips/code
  node scripts/transcribe_gemini.mjs --story <story_id> --lang hi-IN
  ```
- **Voice = Master Clock:** Never trim pauses or alter speed unless the user explicitly asks to run `voice-cleanup/SKILL.md`.
