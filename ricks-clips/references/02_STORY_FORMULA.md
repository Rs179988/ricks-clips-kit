# Stage 1 — Story Formula, 0–10s Hook Craft, Hinglish VO & VO-to-Screen Matrix (v5.0)

Authoritative scripting guide for **45–85 s** animated 3D story shorts.

## 1. The 0–10s Hook Scorecard (Draft 5 Hook Options, Pick the Sharpest)
Before locking the opening line, test **5 hook variations** internally and pick the strongest single sentence:
- **0–3s Spoken + Visual Hook:** ONE crisp sentence — no intro, no year dump, no *"Ek baar ki baat hai"* / *"Once upon a time"*. Lead with a **strange action**, **paradox fact**, or **high-stakes contradiction**. Never use misleading clickbait that triggers early exits.
- **NO Post-Hook Meta-Intros (STRICTLY BANNED):** Never follow the hook with momentum-killing meta-intros like *"Yeh kahani hai..."* or *"This is the story of..."*. Drop straight into Act 1 on a concrete time, location, or physical action beat.
- **4–10s Curiosity Bridge:** Immediately deepen the *"why/how?"* tension in sentence 2 so viewers crossing second 3 stay past second 10.

## 2. 5-Beat Story Arc, `<= 5s` Idle Cap & 80/20 Dialogue Budget
1. **Weird Action / Setup (0–10s):** Someone does something that looks absurd or risky — visibly staged on screen from frame 0.
2. **Escalation & Pushback (10–30s):** System/antagonist laughs, blocks, or underestimates them.
   - **Dialogue Budget:** Keep **80–85% Narrator / 15–20% Character Interjections** — max **2–3 character lines** per episode, strictly **3–9 words (`1.2–2.8s`)** each, tagged `[speak:who:protag|antag:LABEL]...[/speak]` in `script.txt`.
   - **Lead-in Cue:** Preceded by a 2–4 word narrator setup (*"Manager hanskar bola —"*), recorded inline in the user's single VO track.
3. **Mid-Video Dip Guard & Right-Layer Routing (30–50s):** Route abstract math, odds, rules, or penalty breakdowns to our dedicated **`MGX_EXPLAINER` layer (`src/engine/explainer/`)** — keep full-screen **`cutaway` `<= 18%` of runtime** (max `2–3` cutaways, NEVER chained during live courtroom/emotional drama!). Use sleek upper-band **`mode: 'overlay'`** cards over reacting 3D characters for itemized lists, timelines, and claim-vs-truth comparisons. Pair with a lighting/location shift (`hook` → `struggle`).
4. **The Turn / Proof (50–70s):** Concrete physical proof revealed in-world via readable close-up 3D props (never abstract wall-text swaps alone).
5. **Karmic Payoff Ending (Final 5–8s):** Last line = twist, punchline, or ironic callback ending **`0.3s` after the last word**. Zero *"Subscribe karo"*, zero goodbye, zero moral lecture.
- **Idle Cap (`<= 5s`):** Never leave a character standing idle without a tangible prop interaction, camera/action change, or location shift for more than **5 seconds**.

## 3. Hinglish Voiceover Writing Style (Indian Mobile Audience)
- **Conversational Hinglish:** Simple, punchy, everyday spoken Hinglish — short sentences built for natural breath rhythm and voiceover delivery.
- **Zero Fluff & Fact Discipline:** Cut filler transitions and repetitive lines. Never invent facts for real-story episodes; clearly separate real history from hypothetical "What If" scenarios.
- **Exact Concrete Details:** Use crisp numbers (*"300 baar"*, *"12 feet"*, *"19 saal"*) and rule-of-three escalation.
- **VO-to-Gender Consistency:** Note exact gender of every spoken role (*"manager boli"* = female, *"manager bola"* = male) so Stage 4 wardrobe matches 100%.

## 4. RULE 0 — Mandatory Stage 1 VO-to-Screen Matrix (`STOP GATE`)
- **Length:** **145–250 words** (`~45–75s` at `3.3–3.8 words/s`), minimal dead air (`<= 0.4s` pauses).
- **Mandatory Stage 1 Deliverable:**
  1. **Ready-to-Record VO Script** (with `[speak:who:role:LABEL]...[/speak]` markers, word count, and estimated duration; zero post-hook *"Yeh kahani hai..."* meta-intros).
  2. **Beat-by-Beat VO-to-Screen Matrix (every 3–6s beat):** Every beat MUST declare:
     - `Beat #` & `Trigger Line`
     - `LocationSetId` (distinct color-graded dressed micro-set with >= 4 silhouette details — never blank box/wall)
     - `CastAndVehicles` (every narrated role & vehicle — police, movers, judge, moving truck, police car)
     - `PhysicalVerbAction` & `Before -> Action -> After` State Change (`t ∈ [0..1]` animated motion — never replace with a text placard!)
     - `HandProp` / Kinetic 3D Prop (`KineticProps`) + `RigEmotionId` (16-pack) + `CameraIntentId` + `SFX`
  - **Coverage & Mute-Test Gate:** Matrix MUST achieve **`>= 80%`** literal VO-to-Screen coverage (`< 75%` = automatic P0 `VO_VISUAL_DISCONNECT`) and pass the **Mute Test** (on mute without captions, the audience still sees what happened).
- **STOP GATE:** Present the script + VO-to-Screen Matrix and **STOP**. Never generate fake TTS audio.
