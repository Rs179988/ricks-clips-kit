# `11_STUDIO_DIRECTOR_BIBLE.md` — 3D Studio Visual & Director Bible (v3.1)

Single source of truth for **Stage 4 3D scene building**: RULE 0 VO-to-Screen literal coverage, **13 Hard Bans**, multi-set `<WorldShell />`, `<RiggedActor />`, 16 clean emotions, skull-fitted wardrobe, locked `<Stations />`, 9:16-safe `<SignBoard />`, and shoulder-safe `<SplineCamera />`.

---

## 0. RULE 0 — VO-to-Screen Literal Kill-Switch & Anti-Band-Aid Mandate
- **Mandatory Stage 4 VO-to-Screen Matrix (Before Writing Scene Code):** Map every 3–6s beat to `LocationSetId`, `CastAndVehicles`, `PhysicalVerbAction`, `HandProp`, `RigEmotionId`, `CameraIntentId`, and `SFX`.
- **0.5s Literal Fulfillment:** Every narrated location, vehicle (moving truck, police car), cast role (police, movers, judge), and physical verb MUST visibly happen on screen within `0.5s`.
- **Coverage Threshold:** Target **`>= 80%`** literal VO-to-Screen coverage; **`< 75%`** = **AUTOMATIC P0 FAIL (`VO_VISUAL_DISCONNECT`)**.
- **Anti-Band-Aid Mandate:** Never ship a 1-room cosmetic patch when narrated locations, vehicles, cast roles, or physical actions are missing. Build the actual micro-sets, vehicles, and roles required by the voiceover.

---

## 1. THE 13 HARD BANS (STRICTLY FORBIDDEN IN v3.1)
1. **`NO_CCTV_FRONT_LOCK`:** Never hold a straight-on frontal Z-axis angle for more than 2 consecutive beats. Mix 3/4, lateral OTS, macro prop CU, high wide, and crane pull-backs.
2. **`NO_VOID_CUTAWAY`:** Disconnected dark void cutaways (`<CutawayStage>`) are **BANNED**. Build every data/explainer beat **inside the 3D world** (in-world 3D X-ray, live 3D counter, or readable physical prop).
3. **`NO_AIR_TALKING`:** Never leave an actor waving empty hands when the VO describes a physical action (*"phone uthaya"*, *"ticket dikhaya"*, *"order patka"*). Pair every spoken verb with a real prop + matching Mixamo clip.
4. **`NO_FLOATING_BILLBOARDS`:** Never slap giant pop-up boards behind characters' heads to replace visual storytelling. Use tangible in-world props, documents, screens, and expressions instead.
5. **`NO_EMPTY_VOID_STAGE`:** Require full vertical camera-frustum enclosure on every beat — **4 full-height walls + ceiling/windows indoors**, or **complete skybox + road/facade outdoors**. Remove stray floating white dust/star-dot particle emitters (`<DustMotes />`) from indoor rooms so enclosed sets never read like outer space.
6. **`NO_TREADMILL_WALK` *(enforced by `check_rigged.ts`)*:** Never play a locomotion clip (`walk_*`/`run_*`) without translating XZ `pos` → `toPos` (`>= 0.25m` displacement) and rotating along travel direction (`autoFaceMove: true`).
7. **`NO_EMOTION_FLICKER` *(enforced by `check_rigged.ts`)*:** Hold emotions cleanly (`>= 12f` per expression, `< 3` switches per `3.0s`) AND strictly match facial intent to spoken emotion (e.g. panic = `scared` or `shocked`, **never** `angry`).
8. **`NO_BROKEN_STATION_ORIENTATION`:** Never guess chair/desk/laptop/counter coordinates manually. Always use locked `<Stations />` (`DeskStation`, `CounterStation`, `DiningStation`) so screens and actors face properly.
9. **`NO_MONO_GREY_BOX`:** Every narrated location MUST have its own distinct, color-graded micro-set (warm home, civic bank interior, courtroom, outdoor street/curb). Never reuse a single dull grey box for multi-location stories.
10. **`NO_AIMLESS_PACING_FILLER`:** Ban random walking, looping idle fidgets, or face-cycling disconnected from the VO. Give every narrated role clear visual identity (police uniform/cap/badge, mover high-vis gear, judge robe/gavel, bank suit). Cap idle standing without prop/location change at `<= 5s`.
11. **`NO_TINY_PLACEHOLDER_BLOBS`:** Ban unreadable `2–3 cm` sticks, tiny grey cubes, or abstract blobs for critical story items (legal orders, cheques, deeds, furniture, or vehicles). Build readable-scale 3D props and recognizable vehicle/furniture silhouettes.
12. **`NO_9_16_SIGNAGE_CROP`:** Clamp every `<SignBoard />` (`width <= 1.85m`, `12%` horizontal padding) and diegetic text element inside the central `80%` horizontal width of the 9:16 vertical frame — and keep faces, key props, and text out of mobile UI overlays (**bottom `20%`** caption/title bar and **right `15%`** action icons).
13. **`NO_TOTEM_STACKING` *(enforced by `check_rigged.ts`)*:** Enforce `>= 0.75m` lateral separation on multi-actor walks and staging paths so trailing actors never stack behind a lead character's head, and verify collar/tie/wardrobe Z-depth so accessories never clip through character torsos during close-ups.

---

## 2. Character Engine (`src/engine/chars_rigged`)
- **Master Rig (`public/rig/hero_rigged.glb`):** Stylized matte-vinyl 3D humanoid (25-joint Mixamo skeleton, 1.645m tall, feet at `Y = 0.0`, 4 PBR slots: `Mat_Skin`, `Mat_Shirt`, `Mat_Pants`, `Mat_Shoes`) with **34 named animations** (`public/rig/animations_catalog.json`).
- **Beat-Driven Motion (`seqRigged()`):** Every `RiggedBeat` supports `pos`, `toPos`, `facingY`, and `autoFaceMove` (`atan2` auto-facing when XZ displacement `> 0.05m`), plus deterministic `blendFrames` cross-fades.
- **5 Bone Sockets (Zero Floating Props):** `headSlot` (`mixamorigHead`), `chestSlot` (`mixamorigSpine2`), `rightHandSlot` (`mixamorigRightHand`), `leftHandSlot` (`mixamorigLeftHand`), `hipSlot` (`mixamorigHips`).
- **Suspense-Safe Face Rendering:** `EmotionFaceDecal` uses `@react-three/drei`'s `useTexture` mounted on `mixamorigHead` (`y=0.175, z=0.219, scale=0.265`).

## 3. Face Engine: 16 Clean Minimalist Ink Emotions (`public/emotions/`)
Zero anime clutter. Use strictly the **16 crisp `512×512` transparent RGBA PNGs** (`RigEmotionId`):
- **Core / Conversational:** `neutral`, `happy`, `smug`, `laughing`, `talking`, `thinking`
- **Doubt / Tension:** `confused`, `suspicious`, `worried`, `scared`, `shocked`, `deadpan`
- **Conflict / Payoff:** `angry`, `yelling`, `sad`, `exhausted`

## 4. Dynamic Per-Story Cast & Skull-Fitted Wardrobe (`wardrobe.tsx`)
- **NEVER reuse cast presets across stories.** Give every narrated role clear visual identity:
  - **`HeadAddon` (`+14mm` skull-fitted dome shells):** `hair_parted`, `hair_bun`, `hair_curly`, `hair_spiky`, `hat_chef`, `hat_bowler`, `hat_cap`, `glasses_round`, `glasses_square`, `monocle`, `mustache`.
  - **`ChestAddon` (`+24mm` chest clearance — zero torso clipping):** `suit_tie`, `airline_scarf_badge`, `apron_bib`, `coat_collar`.
  - **`HandProp`:** `ticket`, `phone`, `noodle_bowl`, `cloche`, `notepad`, `money_stack`, `stamp`, plus custom readable-scale 3D props / `<CustomGlbAddon file="<name>.glb" />` (`public/wardrobe/`).
- **VO-to-Gender Match Gate:** Match hair/wardrobe strictly to Hindi/Hinglish VO gender cues. Never depict real politicians directly.

## 5. Multi-Set 360° Worlds, Locked Stations & 9:16-Safe SignBoard (`src/engine/world360`)
- **Enclosed Worlds (`WorldShell.tsx`):** `<WorldShell preset="indoor_lounge" | "outdoor_twilight" | "street_office" />` with customizable `wallColor`, `floorColor`, `accentColor` (indoor presets are 4-wall + ceiling enclosed with `dust = false` by default). Stage distinct color-graded micro-sets whenever the narration changes location.
- **Locked Furniture Prefabs (`Stations.tsx`):** `<DeskStation />`, `<CounterStation />`, `<DiningStation />`.
- **9:16-Safe Signage (`SignBoard.tsx`):** `<SignBoard />` clamps `width <= 1.85m` with `12%` horizontal padding + auto-fit font so edge letters never clip.
- **Lighting & Post (`look.ts`):** Warm key vs cool fill + `ToneMappingMode.AGX` + `THREE.PCFShadowMap` + `HDRLoader` + `FogExp2`. Keep `LOOK_DOF = { cInfScale: 0 }` and `STORE_FX = false`.

## 6. Shoulder-Safe Live-Tracking Camera (`SplineCamera.tsx`)
- **Pacing Filter:** Target **`12–18` camera shifts/min (`3–6s` per beat)** with `95%+` subtle camera life — zero 1–2s manic cut spam.
- **Zero Occlusion OTS (`CAMERA_OCCLUSION_FAIL`):** Pass `side: 'left' | 'right'` on `DIALOGUE_2SHOT_TO_OTS` and `INWORLD_XRAY_HOLD` so cameras stay `+0.45m` to `+0.55m` laterally outside foreground shoulders and NEVER sweep behind a non-target head.
- **Two-Plane Action → Dialogue Punch:** When a beat pairs foreground physical action (e.g., movers lifting furniture) with a background reaction, stage an unobstructed two-plane medium shot first, then cut to a clean close-up for the dialogue punch.
- **Gate Manifest:** Export `RIGGED_MANIFEST` from `stage.ts` so `check_rigged.ts` enforces `TREADMILL_WALK`, `EMOTION_FLICKER`, `CAMERA_TARGET_MISS`, `TOTEM_STACKING`, and `CAMERA_OCCLUSION_FAIL` automatically.
