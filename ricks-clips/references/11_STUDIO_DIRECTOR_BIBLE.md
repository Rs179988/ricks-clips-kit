# `11_STUDIO_DIRECTOR_BIBLE.md` — 3D Studio Visual & Director Bible (v2.1)

Single source of truth for **character animation, facial expressions, dynamic wardrobe, 360° world-building, word-locked Catmull-Rom camera direction, and retention craft** on branch `main-3` — calibrated against our 5-video `reverse-video` + `style-short` audit.

---

## 0. THE 5 HARD BANS (ANTI-PATTERNS FROM OLD PIPELINE — STRICTLY FORBIDDEN)
1. **`NO_CCTV_FRONT_LOCK`:** Never hold a straight-on frontal Z-axis angle for more than 2 consecutive beats. Mix 3/4, OTS, macro prop CU, high wide, and crane pull-backs.
2. **`NO_VOID_CUTAWAY`:** Disconnected dark void ring cutaways (`<CutawayStage>` dark void) are **BANNED**. Every explainer/data beat MUST happen **inside the 3D world** (translucent 3D X-ray, live floating 3D counter, or in-world tactical overlay).
3. **`NO_AIR_TALKING`:** Never leave a character waving empty hands while the VO describes a concrete action (*"phone bajne lage"*, *"khana khaya"*, *"ticket dikhaya"*). Match every spoken verb/noun with a real `<HandProp />` + Mixamo clip (`Talking On Phone`, `Typing`, `Sitting Idle`, etc.).
4. **`NO_FLOATING_BILLBOARDS`:** Never slap giant pop-up rectangular boards behind characters' heads to replace visual storytelling. Show in-world screens, printed tickets, calendars, and reactions instead.
5. **`NO_EMPTY_VOID_STAGE`:** Floating `6m × 6m` dark-void plinths are **BANNED**. Always stage inside a 360° enclosed `<WorldShell />` with foreground, midground, and background depth.

---

## 1. Character Engine: `<RiggedActor />` + 34 Mixamo Clips
- **Master Rig (`public/rig/hero_rigged.glb`):** Stylized matte-vinyl 3D humanoid (25-joint Mixamo skeleton, 1.645m tall, feet at `Y = 0.0`, 4 PBR slots: `Mat_Skin`, `Mat_Shirt`, `Mat_Pants`, `Mat_Shoes`) packed with **34 named animations** (`public/rig/animations_catalog.json`).
- **Import from `src/engine/chars_rigged`:** Clone independently per character via `<RiggedActor />` and use `seqRigged(frame, beats)` for deterministic frame-locked cross-fades (`blendFrames`).
- **5 Bone Sockets (Zero Floating Props):** `headSlot` (`mixamorigHead`), `chestSlot` (`mixamorigSpine2`), `rightHandSlot` (`mixamorigRightHand`), `leftHandSlot` (`mixamorigLeftHand`), `hipSlot` (`mixamorigHips`).

## 2. Face Engine: 58 Minimalist Kawaii Ink Expressions
- **Asset Pack (`public/emotions/*.png` + `emotions_catalog.json`):** 58 transparent `512×512` minimalist ink dot-eye expressions mounted onto `mixamorigHead` via strongly typed `RigEmotionId`.
- Pair `talking` / `sitting_talking` / `standing_arguing` / `yelling` with `isSpeaking(SPEAKER_SPANS, who, f)` so the speaking character's face and body lead the shot.

## 3. Dynamic Per-Story Cast & Modular Wardrobe (`wardrobe.tsx`)
- **NEVER lock or reuse characters across stories.** Compose every story's cast dynamically:
  - **`HeadAddon`:** `hair_parted`, `hair_bun`, `hair_curly`, `hair_spiky`, `hat_chef`, `hat_bowler`, `hat_cap`, `glasses_round`, `glasses_square`, `monocle`, `mustache`.
  - **`ChestAddon`:** `suit_tie`, `airline_scarf_badge`, `apron_bib`, `coat_collar`.
  - **`HandProp`:** `ticket`, `phone`, `noodle_bowl`, `cloche`, `notepad`, `money_stack`, `stamp`.
- **VO-to-Gender Match Gate (MANDATORY):** If Hindi/Hinglish VO says *"manager boli"* / *"ladki ne kaha"* / *"staff wali"*, the 3D character MUST visibly match (`hair_bun` + matching wardrobe).
- Never depict real politicians directly; use posters, ballots, or documents.

## 4. 360° Living Worlds (`src/engine/world360`)
- Use `<WorldShell preset="indoor_lounge" | "outdoor_twilight" | "street_office" />` + `<FairyLights />`, `<AmbientSteam />`, `<DustMotes />`.
- Warm key vs cool fill + `AgX` tone mapping + `FogExp2` depth, shifting mood cleanly across 3 acts (`hook` → `struggle` → `climax`).

## 5. Word-Locked Camera Grammar (`<SplineCamera />` + `buildCameraIntent`)
- **Pacing Filter (Calm Storytelling, Zero Brain-Rot Spam):** Target **`12–18` camera shifts/min (`3–6s` per story beat)** with **`95%+` subtle camera life** — NEVER copy 1–2s manic brain-rot cut spam.
- **3-Speed Camera Grammar (`pace`):**
  - `'action'` (`drift: 0.028`, `easeOutCubic`): hook reveals, chases, fast crane pull-backs.
  - `'story'` (`drift: 0.018`, `smoothstep`): standard `3–6s` Hindi storytelling glides.
  - `'calm'` (`drift: 0.007` — 3x slower): dialogue reactions, deadpan comedy holds, in-world X-ray data beats, and karmic endings.
- **7 Word-Trigger Camera Intents (Auto-lead `CAMERA_LEAD_FRAMES = 3` before `W('word')`):**
  - `HOOK_ORBIT_PULLBACK` (`0:00–0:05`): weird action tight orbit → crane pull-back revealing full stakes.
  - `PROP_MACRO_CU`: tight close-up on physical prop/lever/ticket/phone/food.
  - `CONTEXT_HIGH_WIDE`: *"You see / 2013..."* elevated wide placing hero in foreground & goal/threat in background.
  - `DIALOGUE_2SHOT_TO_OTS`: calm 2-shot setup → 3/4 push-in MCU on speaker → calm deadpan reaction on listener.
  - `TWIST_CU_TO_PULLBACK`: tight CU on twist trigger word → fast crane pull-back on physical payoff.
  - `INWORLD_XRAY_HOLD`: steady in-world 3D X-ray / live 3D counter (`0:30–0:50` retention dip guard).
  - `KARMIC_CALM_ENDING`: calm rival/irony reaction + slow crane pull-back (`0.3s` after last word, zero "Subscribe" filler).
- **Stage 1 Beat-Sheet Mandate:** Every 3–6s beat in the script beat sheet MUST specify its `CameraIntentId`, `RigActionId`, and `HandProp`.

## 6. Voiceover Interjections & SFX
- **80–85% Narrator / 15–20% Character Interjections:** Max 2–3 short lines (`3–9 words`, `1.2–2.8s`) tagged `[speak:<who>:protag|antag]...[/speak]` → `SPEAKER_SPANS` (`#ffd454` protag / `#72e5ff` antag).
- Normalized `0.30–0.85` Foley/meme SFX synced with `sfxCameraPunch` and physical prop impacts.
