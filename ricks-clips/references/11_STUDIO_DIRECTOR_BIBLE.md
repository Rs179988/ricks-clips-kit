# `11_STUDIO_DIRECTOR_BIBLE.md` — 3D Studio Visual & Director Bible (v2.0)

This is the single source of truth for **character animation, facial expressions, dynamic wardrobe, 360° world-building, continuous camera direction, and retention craft** on branch `main-3`. Every new story MUST follow these rules.

---

## 1. Character Engine: `<RiggedActor />` + 34 Mixamo Clips
- **Master Rig (`public/rig/hero_rigged.glb`):** Single stylized matte-vinyl 3D humanoid (25-joint Mixamo skeleton, 1.645m tall, feet locked at `Y = 0.0`, 4 PBR material slots: `Mat_Skin`, `Mat_Shirt`, `Mat_Pants`, `Mat_Shoes`) packed with **34 named animations** (see `public/rig/animations_catalog.json`).
- **Import from `src/engine/chars_rigged`:**
  - `<RiggedActor />` clones the skeleton independently per character (multiple actors on screen with distinct palettes, fabrics, poses, and emotions).
  - Use `seqRigged(frame, beats)` for deterministic frame-locked cross-fade transitions (`blendFrames`) between actions — **never** jump-cut between 3 repetitive poses or flap stiff procedural arms.
- **Bone Sockets (Zero Floating Props):**
  - `headSlot` → `mixamorigHead`
  - `chestSlot` → `mixamorigSpine2`
  - `rightHandSlot` → `mixamorigRightHand`
  - `leftHandSlot` → `mixamorigLeftHand`
  - `hipSlot` → `mixamorigHips`
  - Every held object (ticket, phone, bowl, stamp, money stack, notepad, cloche) MUST be mounted in a hand socket or grounded on a physical surface — **floating props are banned**.

## 2. Face Engine: 58 Minimalist Kawaii Ink Expressions
- **Asset Pack (`public/emotions/*.png` + `emotions_catalog.json`):** 58 clean transparent `512×512` minimalist ink dot-eye expressions mounted onto `mixamorigHead` via strongly typed `RigEmotionId`.
- **Directing Faces:** Match facial emotion beats to every comedic, shocked, smug, crying, angry, or scheming turn in the voiceover. Pair `talking` / `sitting_talking` / `standing_arguing` / `yelling` with `isSpeaking(SPEAKER_SPANS, who, f)` so the speaking character's face and body lead the shot.

## 3. Dynamic Per-Story Cast & Modular Wardrobe (`wardrobe.tsx`)
- **NEVER lock or reuse characters across stories.** Every story gets a fresh, script-matched cast designed dynamically using `<RiggedActor />` + `wardrobe.tsx`:
  - **`HeadAddon`:** `hair_parted`, `hair_bun`, `hair_curly`, `hair_spiky`, `hat_chef`, `hat_bowler`, `hat_cap`, `glasses_round`, `glasses_square`, `monocle`, `mustache`.
  - **`ChestAddon`:** `suit_tie`, `airline_scarf_badge`, `apron_bib`, `coat_collar` (with subtle secondary sway).
  - **`HandProp`:** `ticket`, `phone`, `noodle_bowl`, `cloche`, `notepad`, `money_stack`, `stamp`.
  - Mix skin tones, shirt/pants/shoe palettes, fabric presets (`matte`, `denim`, `wool`, `suit`, `apron`), and scale tweaks so every role is instantly readable in silhouette.
- **VO-to-Gender Match Gate (MANDATORY):** If the Hindi/Hinglish voiceover says *"manager boli"* / *"ladki ne kaha"* / *"staff wali"*, the 3D character MUST visibly match (e.g., `hair_bun` + `airline_scarf_badge` + matching proportions). Zero gender/role mismatches.
- Never depict real politicians directly; use posters, ballots, documents, or text props.

## 4. 360° Living Worlds (`src/engine/world360`) — Zero Void Edges
- **Floating black-void diorama boxes are deprecated.** Every story MUST live inside a continuous 360° enclosed `<WorldShell />` so the camera can orbit, pan, and push freely without ever seeing an empty dark edge.
- **Built-in Presets (`WorldPreset`):**
  - `indoor_lounge` — Warm-vs-cool enclosed architectural interior (wood floor, paneled walls, warm brass accents, ceiling sconces, cool exterior ambiance).
  - `outdoor_twilight` — Full sky dome, distant skyline/horizon silhouette, twilight ground plane, streetlamp pools, `FogExp2` atmospheric depth.
  - `street_office` — Enclosed urban street / storefront / office block with warm interior window glow vs cool twilight exterior.
- **Always-On Ambient Life:** Layer `<FairyLights />`, `<AmbientSteam />`, and `<DustMotes />` (plus story-specific props) so every wide and medium shot feels alive and handcrafted.
- **Lighting & Tone:** Warm key vs cool fill + `AgX` tone mapping + `FogExp2` depth. Shift lighting subtly across the 3 acts (`hook` → `struggle` → `climax`).

## 5. Continuous Camera (`<SplineCamera />`) & Show-Don't-Tell Gate
- **Continuous 3D Choreography:** Use `<SplineCamera keyframes={...} drift={0.022} />` to glide smoothly between wide establishing shots, 3/4 orbits, over-the-shoulder dialogue, and macro prop close-ups — with subtle handheld micro-drift so no frame is ever frozen. Use `cut: true` on a keyframe ONLY for intentional punchy comedic hard-cuts or scene jumps.
- **Show-Don't-Tell Physical Prop Gate (Every 3–5s):** Never leave a character standing still talking for 8+ seconds. Every 3–5s beat MUST show a concrete physical action or world reaction (picking up an object, handing a ticket, stamping a document, eating noodles, typing furiously, slamming evidence).
- **In-World Cutaways & Clean Framing:** Keep explainer cutaways (`20–45s` retention dip guard) grounded inside the 3D world (macro desk/board/phone zoom or clean in-world spotlight) rather than disconnected dark void rings. Verify zero text/HUD clipping on 9:16 mobile safe zones.

## 6. Voiceover Interjections, SFX & Endings
- **80–85% Narrator / 15–20% Character Interjections:** Max 2–3 short character lines (`3–9 words`, `1.2–2.8s`) per 60–75s Short, tagged `[speak:<who>:protag|antag]...[/speak]` for inline single-track VO recording and `SPEAKER_SPANS` alignment (`#ffd454` protag / `#72e5ff` antag captions).
- **Normalized Foley & Meme SFX:** `0.30–0.85` volume band (`public/sfx/` + `meme/*`) synced with `sfxCameraPunch` and physical prop impacts.
- **Punchy Ending:** End with a **Role-Reversal Visual Mirror** or **Karmic Receipt Slam** `0.3s` after the final word — zero "Subscribe" or preachy moral filler.
