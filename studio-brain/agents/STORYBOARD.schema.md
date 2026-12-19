# `STORYBOARD.md` Schema — Stage 3.5 Executable Blueprint

Every episode gets its own `ricks-clips/code/src/videos/<story>/STORYBOARD.md` **before** Stage 4 coding starts. Every Stage 4 engineer (`set.tsx`, `stage.ts`, `EXPLAINER_BEATS`, `sfx.ts`) implements **directly from this table** — zero improvised random visuals.

## Required Header
- **Episode ID:** `<story>`
- **VO Runtime / FPS:** `<seconds>s @ 30fps`
- **Rubric Version:** `<from LIVING_RUBRIC.json>`
- **Creative Thesis (1–2 lines):** What makes this episode visually *distinct* from the last 2 episodes?
- **Layer Split Target:** `3D_WORLD: __%` · `MGX_EXPLAINER: __%` · `HYBRID_BRIDGE: __%`
- **Hook Promise (0–3s):** Exact visual stake shown on frame 0 + viewer question opened.
- **Ending Payoff / Loop Strategy:** How the final 3s close the promise or connect back to frame 0.

## Beat-by-Beat Multi-Layer Table (Mandatory Columns)

| Beat | Time (`s`) / Frames | Exact VO Line | Retention Purpose | Layer | Visual Action (`Before → Action → After`) | Camera & Match-Cut | Hero Prop / Graphic Spec | Foley & BGM Cue | Open / Closed Question |
|---|---|---|---|---|---|---|---|---|---|
| `01_hook` | `0.0–3.2s` (`f0–96`) | `"..."` | `hook_shock` | `3D_WORLD` | `...` | `HOOK_ORBIT_PULLBACK` (from `CAMERA_MOTION_LIBRARY.md`) | `...` | `...` | Opens: `...` |

## Allowed `Layer` Values (Extensible)
- `3D_WORLD` — Characters, physical events, human emotion, environments
- `MGX_EXPLAINER` — Dedicated documentary motion-graphics cutaway (`stat_counter`, `ratio_compare`, `step_flow`, `timeline_span`, `split_contrast`)
- `HYBRID_BRIDGE` — Graphic or object match-cut bridging `3D_WORLD ↔ MGX_EXPLAINER`

## Pre-Code Acceptance Checks (Must All Pass Before Stage 4)
1. **Zero Random Visuals:** Every concrete VO noun/verb maps within `0.5s` to an explicit physical action or graphic element.
2. **No Single-Box Cram:** Abstract math, odds, rules, or system mechanics route to `MGX_EXPLAINER` instead of 3D wall boards.
3. **Re-Hook Cadence:** Open curiosity loop or visual twist appears at least every `7–10s`.
4. **Mute-Test Ready:** Reading only the `Visual Action` column tells the story cleanly without the `Exact VO Line` column.
5. **Foley Completeness:** Every physical impact/snap/slam has a synced sound cue named upfront (zero forgotten shutter-slam effects).
6. **Creator Sign-Off:** Explicitly approved by the user (`STATUS: APPROVED`).
