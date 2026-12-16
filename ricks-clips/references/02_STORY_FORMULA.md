# Stage 1 — Story Formula, 0–10s Hook Craft & Hinglish VO Rules

Authoritative scripting guide for **45–85 s** animated 3D story shorts.

## 1. The 0–10s Hook Scorecard (Draft 5 Hook Options, Pick the Sharpest)
Before locking the opening line, test **5 hook variations** internally and pick the strongest single sentence:
- **0–3s Spoken + Visual Hook:** ONE crisp sentence — no intro, no year dump, no *"Ek baar ki baat hai"* / *"Once upon a time"*. Lead with a **strange action** (*"Usne 300 baar apni flight cancel karwayi — sirf free khaane ke liye."*), a **paradox fact**, or a **high-stakes contradiction**. Never use misleading clickbait that triggers early exits.
- **4–10s Curiosity Bridge:** Immediately deepen the *"why/how?"* tension in sentence 2 so viewers crossing second 3 stay past second 10.

## 2. 5-Beat Story Arc & 80/20 Dialogue Budget
1. **Weird Action / Setup (0–10s):** Someone does something that looks absurd or risky.
2. **Escalation & Pushback (10–30s):** System/antagonist laughs, blocks, or underestimates them.
   - **Dialogue Budget:** Keep **80–85% Narrator / 15–20% Character Interjections** — max **2–3 character lines** per episode, strictly **3–9 words (`1.2–2.8s`)** each.
   - **Lead-in Cue:** Preceded by a 2–4 word narrator cue (*"Manager hanskar boli —"*, *"Clerk chillaya —"*), recorded inline in the user's single VO track and tagged `[speak:who:protag|antag:LABEL]...[/speak]` in `script.txt`.
3. **Mid-Video Dip Guard (30–50s):** Insert **1 mandatory `4–7s` In-World 3D X-Ray / Live 3D Counter** beat (`INWORLD_XRAY_HOLD`) showing the math, loophole, or hidden mechanism **inside the 3D scene** (never a disconnected dark void cutaway). Pair with a lighting mood shift (`hook` → `struggle`).
4. **The Turn / Proof (50–70s):** *"Asli khel yahan shuru hua..."* / *"You see..."* — concrete physical proof revealed in-world.
5. **Karmic Payoff Ending (Final 5–8s):** Last line = twist, punchline, or ironic callback ending **`0.3s` after the last word**. Zero *"Subscribe karo"*, zero goodbye, zero preachy moral lecture. Choose:
   - **Role-Reversal Mirror:** Final 2–3s mirrors opening camera framing with the antagonist stuck in the dilemma.
   - **Karmic Calm Receipt:** Calm pull-back (`KARMIC_CALM_ENDING`) holding protagonist's smug/calm look beside the physical proof.

## 3. Hinglish Voiceover Writing Style (Indian Mobile Audience)
- **Conversational Hinglish:** Simple, punchy, everyday spoken Hinglish — short sentences built for natural breath rhythm and voiceover delivery.
- **Zero Fluff & Fact Discipline:** Cut filler transitions and repetitive lines. Never invent facts for real-story episodes; clearly separate real history from hypothetical "What If" scenarios.
- **Exact Concrete Details:** Use crisp numbers (*"300 baar"*, *"12 feet"*, *"19 saal"*) and rule-of-three escalation (*"Pehla mahina nikla. Phir doosra. Phir poora saal."*).
- **Script Formatting for Recording:** Write the ready-to-record VO script cleanly (Devanagari Hindi + English nouns/brand terms when requested for comfortable reading, or Roman Hinglish as requested by the user) — remember on-screen captions are ALWAYS **Roman Hindi** (`09_VOICEOVER_CAPTIONS_SFX.md`).
- **VO-to-Gender Consistency:** Note the exact gender of every spoken role (*"manager boli"* = female character) so Stage 4 wardrobe matches 100%.

## 4. Pace, Length & Stage 1 Output Contract (`STOP GATE`)
- **Length:** **145–250 words** (`~45–75s` at `3.3–3.8 words/s`), minimal dead air (`<= 0.4s` pauses).
- **Mandatory Stage 1 Deliverable:**
  1. **Ready-to-Record VO Script** (with `[speak:who:role:LABEL]...[/speak]` markers, word count, and estimated duration).
  2. **Director Beat Sheet (3–6s per beat):** Every beat MUST specify: `Beat #`, `Line / Trigger Word`, `CameraIntentId` (from `11_STUDIO_DIRECTOR_BIBLE.md`), `RigActionId`, `RigEmotionId` (from the 16-emotion pack), `HandProp`, and `SFX`.
- **STOP GATE:** Present the script + beat sheet and **STOP**. Never generate fake TTS audio.
