# `11_STUDIO_DIRECTOR_BIBLE.md` — Hybrid 3D + Explainer Director Bible (v5.0)

Single source of truth for **Stage 4 scene building**: RULE 0 literal VO-to-Screen coverage, **Hard Bans (`ZERO 2D flat posters`)**, single unified **`<DynamicActor />`** engine (`bodyBuild`, `headScale`, `customJoints`, `poseProgress`), **`ExplainerLayer` (`cutaway <= 18%` + live `overlay`)**, **free CC0 Asset Hub (`asset_hub.mjs`: Poly Haven PBR, Iconify SVGs, Lots of Sounds SFX)**, and **18-move `<SplineCamera />`**.

---

## 0. RULE 0 — VO-to-Screen Literal Kill-Switch, Mute-Test & Kinetic State Rule
- **Mandatory Stage 4 VO-to-Screen Matrix (Before Writing Scene Code):** Map every 3–6s beat to `LocationSetId`, `CastAndVehicles`, `PhysicalVerbAction`, `HandProp`, `RigEmotionId`, `CameraIntentId`, and `SFX`.
- **0.5s Literal Fulfillment:** Every narrated location, vehicle (moving truck, police car), cast role (police, movers, judge), and physical verb MUST visibly happen on screen within `0.5s`.
- **The Mute-Test Rule (Zero Signboard Theater):** Every beat MUST make sense on **mute with captions off**. NEVER replace a narrated event (*"dukaan band kar di"*, *"lottery band ho gayi"*, *"tickets khareede"*, *"hazaaron tickets chhaantta"*, *"saare rules check kiye"*) with a flat text placard (`CLOSED`, `10 HRS/DAY`, `OPEN LOOPHOLE!`). Build the physical event!
- **Mandatory `Before -> Action -> After` (`t ∈ [0..1]`) Delta:** Any shot lasting `>= 2.5s` MUST visibly animate geometry/props/characters changing state (shutter closing, cash piles rising, coins cascading down tiers, magnifier sweeping + rubber stamp slamming, sorted stacks growing as clock hands spin).
- **Environment Dressing Minimum (Zero Blank-Box Facades):** Never represent a shop, kitchen, HQ, or street with `1 cube + 1 rectangle door`. Mount at least 4 recognizable silhouette details per location (`DressedStorefrontStreet3D`, `DressedStoreInterior3D`, or custom awnings/windows/shelves/furniture/streetlights).
- **Coverage Threshold:** Target **`>= 80%`** literal VO-to-Screen coverage; **`< 75%`** = **AUTOMATIC P0 FAIL (`VO_VISUAL_DISCONNECT`)**.
- **Anti-Band-Aid Mandate:** Never ship a 1-room cosmetic patch when narrated locations, vehicles, cast roles, or physical actions are missing. Build the actual micro-sets, vehicles, and roles required by the voiceover.

---

## 1. THE 13 HARD BANS (STRICTLY FORBIDDEN IN v5.0)
1. **`NO_CCTV_FRONT_LOCK`:** Never hold a straight-on frontal Z-axis angle for more than 2 consecutive beats. Mix 3/4, lateral OTS, macro prop CU, high wide, crane boom-up, and crane pull-backs.
2. **`NO_EXPLAINER_SPAM`:** Full-screen `MGX_EXPLAINER` `cutaway` beats stay **`<= 18%` of runtime** (max `2–3` per episode, NEVER chained during live courtroom/emotional reactions). Use compact upper-band **`mode: 'overlay'`** cards so live reacting humans stay visible underneath!
3. **`NO_AIR_TALKING`:** Never leave an actor waving empty hands when the VO describes a physical action (*"plates la rahe the"*, *"phone uthaya"*, *"order patka"*). Pair every spoken verb with a real prop + choreographed `poseProgress` / `customJoints` animation.
4. **`NO_2D_FLAT_POSTERS`:** Never slap flat 2D wall posters or giant pop-up text placards behind characters as a crutch for world storytelling or narrated verbs. Use real **Poly Haven PBR textured surfaces**, modeled props, physical actions, and clean `MGX_EXPLAINER` cards when concepts need explanation.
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

## 2. Unified Character Engine (`src/engine/chars_dynamic` + `choreo-director`)
- **Single Primary Engine (`<DynamicActor />`, `src/engine/chars_dynamic`):** World-aligned articulated 3D character rig — **zero legacy `RiggedActor` Mixamo conflicts!** Every episode defines distinct cast silhouettes via:
  - **`bodyBuild`:** `'slim' | 'average' | 'broad' | 'stout'` (real torso/shoulder width scaling)
  - **`headScale`:** age/personality proportion multiplier
  - **`customJoints`:** full unrestricted FK joint overrides driven by **`choreo-director`** (`studio-brain/agents/choreo-director.md`) so new scripts never stay trapped inside fixed poses!
  - **`poseProgress` (`0..1`):** one-shot `anticipation → impact → hold` curves (zero robotic `frame % N` loops!)
  - **Zero-Treadmill Law:** `walk`/`run` strictly require real floor displacement (`enforced by check_episode_craft.mjs`)
  - **Mandatory `talk={isSpeaking(SPEAKER_SPANS, '<id>', f)}`** syllable lip-sync during `[speak:...]` spans.
- **Single-Source QA Rule (`SCENE_QA` + `SCENE_QA.beats`):** Export `SCENE_QA: SplineSceneQaManifest` from `stage.ts` so `check_spline_scene.ts` + `check_episode_craft.mjs` validate framing, lip-sync, zero treadmill, and cutaway budget automatically.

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

## 5. Multi-Set 360° Worlds, Kinetic Props & 9:16-Safe Signage (`src/engine/world360`)
- **Enclosed Worlds (`WorldShell.tsx` & `KineticProps.tsx`):** `<WorldShell preset="indoor_lounge" | "outdoor_twilight" | "street_office" />` plus richly dressed retail/work rigs (`DressedStorefrontStreet3D`, `DressedStoreInterior3D`, `KineticSortingTable3D`, `EvidenceAuditDesk3D`, `TicketExchangeCounter3D`, `KineticShutterBooth3D`, `TierFlowCascade3D`, `KineticGearLoophole3D`). Never place floating `<DustMotes />` indoors.
- **Locked Furniture Prefabs (`Stations.tsx`):** `<DeskStation />`, `<CounterStation />`, `<DiningStation />` (ensures zero knee/desk clipping; open-apron tables stay clear of `sit_idle` / `sit_work_hands` legs).
- **9:16-Safe Signage & Anti-Placard Ratio (`SignBoard.tsx`, `StoryCard3D.tsx`):** Reserve `StampBadge3D`/`WoodenSign3D` strictly for crisp punchline context on **`<= 45%`** of beats (`CARD_OVERUSE_RATIO`) — never stack `>= 2` placards without real hero 3D props (`SIGNBOARD_CRUTCH`). Register every active badge in `SCENE_QA.cards` and declare every shot's `focalBounds` / `heroProps` / `hasStateChange` in `SCENE_QA.beats`.
- **No Unused Helper Files:** Every macro/prop component built for an episode (e.g. `MacroInserts_*.tsx`) must actually be mounted in `set.tsx` or removed.
- **Lighting & Post (`look.ts`):** Warm key vs cool fill + `ToneMappingMode.AGX` + `THREE.PCFShadowMap` + `HDRLoader` + `FogExp2`. Keep `LOOK_DOF = { cInfScale: 0 }` and `STORE_FX = false`.

## 6. Shoulder-Safe Live-Tracking Camera (`SplineCamera.tsx`)
- **Pacing Filter:** Target **`12–18` camera shifts/min (`3–6s` per beat)** with `95%+` subtle camera life — zero 1–2s manic cut spam.
- **Zero Occlusion OTS (`CAMERA_OCCLUSION_FAIL`):** Pass `side: 'left' | 'right'` on `DIALOGUE_2SHOT_TO_OTS` and `INWORLD_XRAY_HOLD` so cameras stay `+0.45m` to `+0.55m` laterally outside foreground shoulders and NEVER sweep behind a non-target head.
- **Two-Plane Action → Dialogue Punch:** When a beat pairs foreground physical action (e.g., movers lifting furniture) with a background reaction, stage an unobstructed two-plane medium shot first, then cut to a clean close-up for the dialogue punch.
- **Camera Angle Diversity (`buildCameraIntent` + `FRONTAL_LOCK_STREAK`):** Never hand-code 3+ straight-on Z-axis frontal shots in a row. Mix `HOOK_ORBIT_PULLBACK`, `MACRO_TOPDOWN_DESK`, `LOW_ANGLE_POWER`, `SIDE_TRACK_WALK`, `DIALOGUE_2SHOT_TO_OTS` (`side: 'left' | 'right'`), `TWIST_CU_TO_PULLBACK`, and `KARMIC_CALM_ENDING`.
- **Gate Manifests:** Export `SCENE_QA` (for `SplineCamera` + `DynamicActor` + `StoryCard3D` scenes) from `stage.ts` so `gates` and `check_episode_craft.mjs` validate every story automatically.
