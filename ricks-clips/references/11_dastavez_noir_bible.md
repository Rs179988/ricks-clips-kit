# `11_dastavez_noir_bible.md` — Signature Visual & Production Bible ("Dastavez-Noir" 1+2 Hybrid)

This bible defines the visual and structural standard for every new episode in `ricks-clips-kit`.
No copycat white-ball stick figures, no heavy cartoon ink outlines, and no lazy town/courtroom recycling.

---

## 1. Visual Signature: "Dastavez-Noir" (Tactile Clay Diorama + Evidence Spotlight)

- **Characters (`engine/chars/rig.tsx` + `charparts.ts`):**
  - Sculpted **3D matte-vinyl / clay-terracotta characters** (`MeshStandardMaterial`, `roughness: 0.72–0.86`, `metalness: 0.04–0.12`, `castShadow`, `receiveShadow`) rendered under `ToneMappingMode.AGX` and `THREE.PCFShadowMap`.
  - **BANNED:** Flat `#fdf9f6` white-ball faces, thick `#241726` cartoon ink outlines, and thin dark stick limbs (`LIMB`).
  - **MANDATORY:** Warm diverse skin tones, sculpted 3D capsule arms/legs/shoes, tailored 3D outfits (`kurta`, `suit`, `uniform`, `advocate`, `saree`, `casual`, `apron`), sculpted hair/turban/cap/helmet, physical 3D glasses/mustaches, and curved 3D expression decals (`16` `Expr` states + lip-sync visemes).

- **Lighting & Surround Contrast:**
  - Warm tungsten/directional **key light** illuminating hero characters and central evidence, paired with a cool **teal/cyan rim light** on a **desaturated charcoal / deep slate** surrounding plinth (`#141820`–`#282d38`).
  - Story clues, banknotes/rupees, official seals, contracts, and hero props pop intentionally in **vivid gold (`#e5a93c`), crimson (`#c4322a`), or emerald (`#1d7a52`)**.
  - Set `export const NOIR = true;` in `src/videos/<story>/look.ts` (and `export const STORE_FX = false;`) for pure outline-free 3D diorama rendering.

---

## 2. Hard Rules — Custom Cast & Fresh World Per Story

1. **MANDATORY Custom Story-Matched Cast (`src/videos/<story>/cast.ts`):**
   - Every new story MUST define its own bespoke characters with story-matched wardrobe, headgear, and props via `registerStoryCast(castMap)` in `src/videos/<story>/cast.ts` and import it at the top of `stage.ts`.
   - Reuse of `02_mritak`'s cast (`lalbihari`, `chacha`, `babu`, `patni`, `gramin1–6`) or generic mismatched outfits in unrelated stories is **BANNED**.
   - **Narrator + Character Interjections (`80–85% / 15–20%`):** Max `2–3` character quotes (`3–9` words each) voiced inline in single `voice.wav`, tagged via `[speak:who:role:LABEL]...[/speak]` in `script.txt`, driven by `talk={isSpeaking(SPEAKER_SPANS, who, f)}` in `MCU`/`CU` framing with `'manic'` spiral eyes / peak `Expr` and Amber Gold / Ice Cyan speaker caption badges.

2. **MANDATORY Fresh World Per Story (`DioramaPlinth` + Custom Script Props):**
   - Every new story MUST build its own custom `6 m × 6 m` modular tabletop diorama plinth(s) (`<DioramaPlinth />` from `engine/diorama`) and floating 3D evidence vignette matched directly to the script (e.g., kirana counter + digital weighing scale, Ludhiana railway platform + coach nose, bank counter grille, post-office desk).
   - Blindly importing `<Azamgarh />` (`engine/kits/india/azamgarh`) or repeating a generic district courtroom when the story is not set there is **BANNED**.
   - Avoid coplanar z-fighting faces on all custom diorama props (keep decal offset `>= 0.004 m`, cache every `CanvasTexture` by full dynamic state key).

---

## 3. Mid-Video Retention, 3-Act Lighting, Cutaways & Endings

- **Mid-Video 20–45 s Dip Guard (`<CutawayStage>`):** Include **1 mandatory `4–7 s` `<CutawayStage>` beat** (`engine/diorama/index.tsx`) isolating dark-radial explainer props, converging arrows, and large loophole/math stats (`15 vs 16`, `"₹20 → ₹15,000"`) clear of the main diorama.
- **3-Act Dastavez-Noir Lighting (`NOIR_MOOD` in `look.ts`):** Map shots cleanly across `'hook'` (crisp tungsten key), `'struggle'` (moody low-key + strong cool teal rim `#5ec4db` on dark `#0e121a` slate), and `'climax'` (high-contrast golden spotlight + vivid `<EvidenceSlam3D />`).
- **`EvidenceSlam3D` & `sfxCameraPunch`:** Sync spring-recoil evidence plaques and `+1.5°..+3.0°` FOV camera punches to `vine_boom`, `record_scratch`, `stamp_slam`, `dramatic_hit`, and `meme/*` cues (`0.30–0.85` tier; optional `-30 LUFS` `AUDIO.bed` automatically ducks for `0.25 s` right before impact hits).
- **Ending Rule:** End **`0.3 s` after the last spoken word** with a **Role-Reversal Visual Mirror** (final `2–3 s` mirroring frame `0:00` on the defeated antagonist) or a **Karmic Receipt Slam** (zero `"Subscribe"` or filler moral tags).
