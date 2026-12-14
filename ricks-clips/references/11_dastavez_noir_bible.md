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

1. **MANDATORY Custom Cast (`src/videos/<story>/cast.ts`):**
   - Every new story MUST define its own characters via `registerStoryCast(castMap)` in `src/videos/<story>/cast.ts` and import it at the top of `stage.ts`.
   - Reuse of `02_mritak`'s cast (`lalbihari`, `chacha`, `babu`, `patni`, `gramin1–6`) in unrelated stories is **BANNED**.

2. **MANDATORY Fresh World Per Story (`DioramaPlinth` + Custom Script Props):**
   - Every new story MUST build its own custom `6 m × 6 m` modular tabletop diorama plinth(s) (`<DioramaPlinth />` from `engine/diorama`) and floating 3D evidence vignette matched directly to the script (e.g., kirana counter + digital weighing scale, Ludhiana railway platform + coach nose, bank counter grille, post-office desk).
   - Blindly importing `<Azamgarh />` (`engine/kits/india/azamgarh`) or copying a generic district courtroom when the story is not set there is **BANNED**.
   - Avoid coplanar z-fighting faces on all custom diorama props (keep decal offset `>= 0.004 m`, cache every `CanvasTexture` by full dynamic state key).

---

## 3. Kinetic Evidence & Audio-Visual Punch

- **`EvidenceSlam3D` (`src/engine/diorama/index.tsx`):** Drop dramatic 3D world-space stat/verdict plaques (`"15/16"`, `"₹20 → ₹15,000"`, `"19 YEARS"`) synchronized to `atFrame` on reveal/twist beats.
- **`sfxCameraPunch(frame, SFX)` (`src/engine/camera/sfxPunch.ts`):** Automatically applies a crisp `2–4` frame FOV micro-punch (`+1.5°` to `+3.0°` spring decay) on high-impact / meme SFX cues (`impact`, `dramatic_hit`, `vine_boom`, `stamp_slam`, `record_scratch`, `crowd_gasp`, `cash_register`, `meme/*`, or `v >= 0.60`), without altering camera position so `CAMFACE` & `SNAP` gates never fail.
- **SFX Tiers (`0.30–0.85` allowed):** Foley/UI `0.35–0.55`, impacts/meme stings `0.60–0.85`, optional background tension/noir bed `AUDIO.bed` at `-28 to -32 LUFS`. Custom user memes live in `public/sfx/meme/` (`'meme/<name>'`).
