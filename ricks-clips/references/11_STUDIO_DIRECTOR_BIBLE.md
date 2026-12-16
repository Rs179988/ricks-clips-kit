# `11_STUDIO_DIRECTOR_BIBLE.md` — 3D Studio Visual & Director Bible (v3.0)

Single source of truth for **Stage 4 3D scene building**: characters, 16 clean emotions, skull-fitted wardrobe, 360° `<WorldShell />`, locked `<Stations />`, live-tracking `<SplineCamera />`, and visual direction.

---

## 0. THE 8 HARD BANS (STRICTLY FORBIDDEN IN v3.0)
1. **`NO_CCTV_FRONT_LOCK`:** Never hold a straight-on frontal Z-axis angle for more than 2 consecutive beats. Mix 3/4, OTS, macro prop CU, high wide, and crane pull-backs.
2. **`NO_VOID_CUTAWAY`:** Disconnected dark void cutaways (`<CutawayStage>`) are **BANNED**. Build every data/explainer beat **inside the 3D world** (translucent 3D X-ray, live floating 3D counter, or in-world screen).
3. **`NO_AIR_TALKING`:** Never leave an actor waving empty hands when the VO describes a physical action (*"phone uthaya"*, *"ticket dikhaya"*, *"khana khaya"*). Pair every spoken verb with a real `<HandProp />` + matching Mixamo clip.
4. **`NO_FLOATING_BILLBOARDS`:** Never slap giant pop-up boards behind characters' heads. Show in-world laptops, tickets, receipts, calendars, and expressions instead.
5. **`NO_EMPTY_VOID_STAGE`:** Floating `6m × 6m` plinths (`<DioramaPlinth />`) are **BANNED**. Always stage inside a 360° enclosed `<WorldShell />` with foreground, midground, and background depth.
6. **`NO_TREADMILL_WALK` *(enforced by `check_rigged.ts`)*:** Never play a locomotion clip (`loco_walk`, `loco_run`, `loco_sneak`, etc.) without actually translating the actor's XZ `pos` → `toPos` (`>= 0.05m` displacement) and rotating toward travel direction (`autoFaceMove: true`).
7. **`NO_EMOTION_FLICKER` *(enforced by `check_rigged.ts`)*:** Never rapidly flicker facial expressions (`< 12 frames` / `0.4s` between emotion changes inside a continuous beat). Hold emotions cleanly so the audience reads the reaction.
8. **`NO_BROKEN_STATION_ORIENTATION`:** Never manually guess chair/desk/laptop/actor coordinates so an actor types at the back of a laptop or sits inside a table. Always use locked `<Stations />` (`DeskStation`, `CounterStation`, `DiningStation`) and seat/place actors on their exported anchor coordinates.

---

## 1. Stage 4 Visual Storyboard Gate (Before Writing Scene Code)
Before editing `stage.ts`, `set.tsx`, or `takes.ts`, map out a concise **Beat-by-Beat Visual Storyboard** (every 3–6s beat):
- Active `<WorldShell />` preset & `<Stations />` layout
- Actor `pos` / `toPos` / `facingY`, `action` (Mixamo clip), `emotion` (16-pack), `HandProp`
- `CameraIntentId` + live `followActor` target + `roomBounds` clamp
- Exact `W('word')` trigger frame + SFX cue

---

## 2. Character Engine (`src/engine/chars_rigged`)
- **Master Rig (`public/rig/hero_rigged.glb`):** Stylized matte-vinyl 3D humanoid (25-joint Mixamo skeleton, 1.645m tall, feet at `Y = 0.0`, 4 PBR slots: `Mat_Skin`, `Mat_Shirt`, `Mat_Pants`, `Mat_Shoes`) with **34 named animations** (`public/rig/animations_catalog.json`).
- **Beat-Driven Motion (`seqRigged()`):** Every `RiggedBeat` supports optional `pos`, `toPos`, `facingY`, and `autoFaceMove` (`atan2` auto-facing whenever XZ displacement `> 0.05m`), plus deterministic `blendFrames` cross-fades.
- **5 Bone Sockets (Zero Floating Props):** `headSlot` (`mixamorigHead`), `chestSlot` (`mixamorigSpine2`), `rightHandSlot` (`mixamorigRightHand`), `leftHandSlot` (`mixamorigLeftHand`), `hipSlot` (`mixamorigHips`).
- **Suspense-Safe Face Rendering:** `EmotionFaceDecal` uses `@react-three/drei`'s `useTexture` (Remotion-safe, zero blank-frame texture pop-in) mounted on `mixamorigHead` (`y=0.175, z=0.219, scale=0.265`).

## 3. Face Engine: 16 Clean Minimalist Ink Emotions (`public/emotions/`)
Zero anime clutter (no heart-eyes, sparkle-spam, or blush stickers). Use strictly the **16 crisp `512×512` transparent RGBA PNGs** (`RigEmotionId`):
- **Core / Conversational:** `neutral`, `happy`, `smug`, `laughing`, `talking`, `thinking`
- **Doubt / Tension:** `confused`, `suspicious`, `worried`, `scared`, `shocked`, `deadpan`
- **Conflict / Payoff:** `angry`, `yelling`, `sad`, `exhausted`

*(Legacy emotion IDs from older episodes auto-map safely via `resolveEmotionId()` — new episodes MUST use only the 16 canonical IDs above.)*

## 4. Dynamic Per-Story Cast & Skull-Fitted Wardrobe (`wardrobe.tsx`)
- **NEVER reuse cast presets across stories.** Compose fresh characters per episode:
  - **`HeadAddon` (skull-fitted `+14mm` outer dome shells over measured `hero_rigged.glb` skull):** `hair_parted`, `hair_bun`, `hair_curly`, `hair_spiky`, `hat_chef`, `hat_bowler`, `hat_cap`, `glasses_round`, `glasses_square`, `monocle`, `mustache`.
  - **`ChestAddon`:** `suit_tie`, `airline_scarf_badge`, `apron_bib`, `coat_collar`.
  - **`HandProp`:** `ticket`, `phone`, `noodle_bowl`, `cloche`, `notepad`, `money_stack`, `stamp`.
  - **Custom GLB Addons:** Use `<CustomGlbAddon file="<name>.glb" />` (stored under `public/wardrobe/`) for story-specific hats, props, or accessories.
- **VO-to-Gender Match Gate:** If the VO says *"manager boli"* / *"ladki ne kaha"*, the actor's hair and wardrobe MUST visibly match. Never depict real politicians directly (use documents/posters/ballots).

## 5. 360° Living Worlds & Locked Stations (`src/engine/world360`)
- **Enclosed Worlds:** `<WorldShell preset="indoor_lounge" | "outdoor_twilight" | "street_office" />` + `<FairyLights />`, `<AmbientSteam />`, `<DustMotes />`.
- **Locked Furniture Prefabs (`Stations.tsx`):**
  - `<DeskStation />` — desk + chair + open laptop whose screen faces the seated actor cleanly (`seatAnchor` / `standAnchor`).
  - `<CounterStation />` — service/reception counter with clerk and visitor anchors facing each other.
  - `<DiningStation />` — table + chairs with aligned dining anchors.
- **Lighting & Post (`look.ts`):** Warm key vs cool fill + `ToneMappingMode.AGX` + `THREE.PCFShadowMap` + `HDRLoader` + `FogExp2`. Keep `LOOK_DOF = { cInfScale: 0 }` and `STORE_FX = false`. Shift mood across 3 acts (`hook` → `struggle` → `climax`).

## 6. Live-Tracking Catmull-Rom Camera (`SplineCamera.tsx`)
- **Pacing Filter:** Target **`12–18` camera shifts/min (`3–6s` per beat)** with `95%+` subtle camera life — zero 1–2s manic brain-rot cut spam.
- **Live Actor Tracking + Room Bounds Clamp:** Pass `followActor` + `getActorPose(frame)` so the camera tracks moving actors smoothly every frame, and pass `roomBounds` so splines never clip outside `<WorldShell />` walls.
- **3-Speed Grammar (`pace`):** `'action'` (`drift: 0.028`, `easeOutCubic`), `'story'` (`drift: 0.018`, `smoothstep`), `'calm'` (`drift: 0.007` — 3× slower for reactions, deadpan holds, X-ray beats, and karmic endings).
- **7 Word-Trigger Intents (`CAMERA_LEAD_FRAMES = 3` before `W('word')`):**
  `HOOK_ORBIT_PULLBACK`, `PROP_MACRO_CU`, `CONTEXT_HIGH_WIDE`, `DIALOGUE_2SHOT_TO_OTS`, `TWIST_CU_TO_PULLBACK`, `INWORLD_XRAY_HOLD`, `KARMIC_CALM_ENDING`.
- **Gate Manifest:** Export `RIGGED_MANIFEST` from `stage.ts` so `check_rigged.ts` enforces `TREADMILL_WALK`, `EMOTION_FLICKER`, and `CAMERA_TARGET_MISS` automatically on every `npm run gates`.
