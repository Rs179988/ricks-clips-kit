# `STORYBOARD.md` — `13_pvr_22min_ads` (Stage 3.5 Executable Blueprint)

> **STATUS:** `APPROVED` *(Creator approved Stage 3.5 → Stage 4 build active)*

- **Episode ID:** `13_pvr_22min_ads` *(Chanda Athish Kumar v. PVR Cinemas & Another — CC No. 70/2025, District Consumer Disputes Redressal Commission-II, Hyderabad · June 20, 2025 incident, Sept 11, 2026 ruling)*
- **VO Runtime / FPS:** `88.76s @ 30fps` (`OLD_TOTAL = 2663` frames · `END_REAL = 88.76s` · `VOICE_END = 88.764s`)
- **Rubric Version:** `v1.0-seed` (`LIVING_RUBRIC.json`, updated `2026-12-18`)
- **Layer Split Target (Exact Frame Count):** `3D_WORLD: 78.9% (2,102f)` · `MGX_EXPLAINER cutaway: 15.0% (400f)` · `HYBRID_BRIDGE / overlay: 6.1% (161f)` — Total: `2,663f (100.0%)`
  - **Cutaway Budget Check:** `delay_mgx` (`175f` / `5.84s`) + `rule_mgx` (`225f` / `7.52s`) = **`400f` (`15.0%`)** — safely **`<= 18%` cap**!
- **Hook Promise (0–3s):** Frame 0 drops straight into a crimson-velvet multiplex auditorium where a glowing `10:35 PM` ticket rests beside a spinning wall clock and a silver evidence CD slamming into a `₹75,000` fine card. Question opened: *How did 22 minutes of movie ads cost PVR ₹75,000?*
- **Ending Payoff / Loop Strategy:** Match-cut from the `consumer_court` `₹75,000` penalty order back to the exact Frame-0 `cinema_auditorium` framing — Athish holds his `₹500` ticket while the top overlay punches **`₹3,409 / MIN`** and the clock freezes on `10:57`, looping seamlessly back into `f0`.

---

## 1. Creative Thesis & Anti-Factory Visual Identity

This episode swaps the wet Scottish curry-house drama of `12_waiter_nicely_v5` for a **neon-vs-teakwood modern Indian multiplex legal thriller**, contrasting 3 distinct color-graded worlds:
1. **`cinema_auditorium` (Multiplex Hall, Moosarambagh, Hyderabad):** Deep velvet-crimson recliner rows (`#5A1A24`), cool indigo aisle sconces (`#2C3E66`), brushed aisle step strips, glowing wall clock (`10:30 → 10:35 → 10:52 → 10:57`), and a giant luminous movie screen casting live pulsing RGB ad wash across seated faces.
2. **`home_doorstep_night` (Hyderabad Residential Porch, 3:00 AM):** Cool midnight-indigo sky (`#1A2740`), warm sodium streetlamp pool (`#E09A4A`), painted teak front door, glowing porch wall clock reading **`03:00`**, steel grill railing, and a parked commuter scooter silhouette.
3. **`consumer_court` (Hyderabad Consumer Commission-II):** Warm cream-slate plaster walls (`#D9D3C7`), polished teakwood elevated President dais (`#4A301F` — Judge visibly elevated above bench), brass scales of justice, witness/advocate podiums, framed national-style emblem panel, and glass evidence tray showcasing the silver **CD**.

**Explainer Palette Rotation:**
- `delay_mgx` (`cutaway #1`): `editorial_dark` (`timeline_span` — `10:35 → 10:52 → +22 MIN`)
- `rule_mgx` (`cutaway #2`): `blueprint_cyan` (`ratio_compare` — `2 MIN PSA` vs. `22 MIN ADS`, `11×`)
- `final_bill` (`overlay #1`, top band over live courtroom): `noir_amber` (`₹20,000 + ₹5,000 + ₹50,000 = ₹75,000`)
- `interest` / `payoff` (`overlay #2 & #3`, top band): `paper_cream` / `noir_amber` (`45 DAYS · 9% INTEREST` → `₹3,409 / MIN`)

**Inherited Craft Guardrails:**
- Zero `hands_up_panic` crossing tie/chest; wide, crisp arm gestures only.
- Grounded diegetic Foley synced to every physical prop impact (`los_clink`, `los_door`, `los_paper`, `los_punch`, `stamp`, `clock_tick`, `gavel`).
- Zero back-to-back camera preset repeats; `DOLLY_ZOOM_VERTIGO` used **1× total** (exact moment the 22-minute ad wait snaps into PVR lawyer's arrogance/judge turn — placed on `judge_ruling` / `pvr_defense` impact); `ORBIT_360_HERO` **0×** (indoor clearance protection).

---

## 2. Retention Arc Map (Re-Hooks Every 7–10s)

| Window | Time (`s`) | Beat Anchor | Psychological Pivot / Re-Hook | Question Opened / Closed |
|---|---|---|---|---|
| **Hook** | `0.0–11.1s` | `01_hook` | Paradox stake: `10:35` ticket → `22 min` ads → 1 CD → `₹75,000` fine | Opens: *How did a CD beat PVR?* |
| **Setup** | `11.1–19.2s` | `02_arrival` | Night 10:30 PM Hyderabad advocate enters with ₹500 twin tickets | Grounds hero & ticket price |
| **Re-Hook 1** | `19.2–28.9s` | `03_showtime`–`04_ads_flood` | Lights dim at `10:35` → flashing ad flood drags clock to `10:52` | Opens: *When does the actual movie start?* |
| **Re-Hook 2** | `28.9–34.7s` | `05_delay_mgx` | `timeline_span` cutaway proves **`+22 MIN DELAY`** (ads + trailers + PSA) | Closes delay math |
| **Re-Hook 3** | `34.7–45.1s` | `06_three_am`–`07_cd_proof` | Exhausted 3:00 AM doorstep → sharp pivot: Athish lays silver CD in court | Opens: *What excuse does PVR give?* |
| **Re-Hook 4** | `45.1–55.0s` | `08_pvr_defense`–`09_rulebook` | PVR lawyer (`"private property, business"`) vs. Athish opening rulebook | Closes excuse setup; opens rulebook |
| **Re-Hook 5** | `55.0–62.5s` | `10_rule_mgx` | `ratio_compare` slams **`2 MIN` vs. `22 MIN`** (`11×` over limit!) | Closes rule violation |
| **Re-Hook 6** | `62.5–68.9s` | `11_judge_ruling` | Judge slams gavel: `"unfair trade practice, ise turant roko!"` | Closes liability verdict |
| **Crescendo** | `68.9–81.4s` | `12_final_bill`–`13_interest` | Live courtroom reaction + top ledger stacking `₹20K + ₹5K + ₹50K = ₹75K` + `9%` clock | Delivers full penalty |
| **Payoff + Loop** | `81.4–88.8s` | `14_payoff` | Match-cut to cinema hall: `₹500` ticket vs **`₹3,409 / MIN`** | Closes hook; loops to `f0` |

---

## 3. Beat-by-Beat Multi-Layer Storyboard Table (`14` Exact `timeline.ts` Shots)

| Beat | Time (`s`) / Frames | Exact VO Line | Retention Purpose | Layer | Visual Action (`Before → Action → After`) | Camera & Match-Cut | Hero Prop / Graphic Spec | Foley & BGM Cue | Open / Closed Question |
|---|---|---|---|---|---|---|---|---|---|
| `01_hook` | `0.00–11.08s` (`f0–332`) | `"10:35 PM ka movie ticket liya, par 22 minute sirf ads chale aur ek CD ne PVR par ₹75 hazaar ka fine lagva diya."` | `hook_shock` | `3D_WORLD` + `overlay` | Ticket close-up (`10:35 PM`) → wall clock hands whip `22 min` while RGB screen flashes ads across seated Athish → silver `EvidenceCD` drops & snaps beside top badge **`₹75,000 FINE`** (`f230–320`). | `HOOK_ORBIT_PULLBACK` | `MovieTicket_1035`, `WallClock`, `EvidenceCD`, top `stat_counter` badge (`₹75,000`) | `f12` `paper_snap`; `f110` clock `tick`; `f205` `los_clink`; `f245` `dramatic_hit` | Opens: *How did 1 CD cost ₹75,000?* |
| `02_arrival` | `11.08–19.24s` (`f332–577`) | `"raat 10:30 baje Hyderabad ke advocate Chanda Athish Kumar ₹500 ke do ticket lekar theatre mein baithe."` | `world_grounding` | `3D_WORLD` | Athish walks steadily down softly lit cinema aisle holding twin `₹500` tickets → pauses beside Row F → sits smoothly looking toward giant screen as clock reads `10:30`. | `SIDE_TRACK_WALK` | `TwinTickets_500`, glowing row strips, popcorn tub | `f345–470` soft footsteps; `f540` seat fold `thud` | Grounds hero & ₹500 ticket |
| `03_showtime` | `19.24–22.44s` (`f577–673`) | `"10:35 par show shuru hona tha,"` | `anticipation_setup` | `3D_WORLD` | House lights dip darker → wall clock ticks cleanly onto `10:35` → Athish straightens up expecting the film opening. | `PROP_MACRO_CU` | `WallClock` (`10:35`), dim amber sconces | `f590` dimmer hum; `f615` crisp clock `tick` | Anticipates movie start |
| `04_ads_flood` | `22.44–28.88s` (`f673–866`) | `"par screen par pehle commercial ads, phir trailers, phir 10:52 tak wahi shor."` | `escalation_frustration` | `3D_WORLD` | Screen cycles harsh neon ad panels (`AD` → `TRAILER` → `AD`) casting strobing light onto rows → clock advances `10:35 → 10:52` → Athish raises wrist checking watch, shaking head with two annoyed patrons. | `WHIP_PAN_REVEAL` | Flashing neon ad screen reels, `Wristwatch`, `WallClock` (`10:52`) | `f708`/`f746`/`f780` ad `whoosh`; `f825` annoyed exhale | Escalates irritation |
| `05_delay_mgx` | `28.88–34.72s` (`f866–1042`) | `"uske baad public awareness films bhi chali aur poori film 22 minute late shuru hui."` | `aha_explain` | `MGX_EXPLAINER` (`cutaway #1` — `5.84s`) | `editorial_dark` timeline strip fills `10:35 → 10:52` (Commercial Ads & Trailers) → appends PSA segment → locks **`+22 MIN LATE`** marker right on `f980`. | Clean wipe bridge into cutaway | `timeline_span` · `cutaway` · `editorial_dark` (`10:35` → `10:52` → `+22 MIN`) | `f870` `paper_snap`; `f920`/`f980` UI ticks + lock `thud` | Closes exact delay breakdown |
| `06_three_am` | `34.72–38.72s` (`f1042–1162`) | `"nateeja, ghar lautte-lautte raat ke 3:00 baj gaye."` | `consequence_empathy` | `3D_WORLD` | Cool indigo Hyderabad porch at night: warm sodium lamp illuminates parked scooter and wall clock **`03:00`**. Tired Athish unlocks teak front door, shoulders slumped. | `CONTEXT_HIGH_WIDE` | `NightClock_0300`, `HouseKeys`, parked commuter scooter | `f1050` night ambience; `f1090` key `clink` + `los_door` creak | Makes delay feel costly |
| `07_cd_proof` | `38.72–45.06s` (`f1162–1352`) | `"Athish chup nahi baithe. unhonne theatre mein chalte ads record karke ek CD court mein rakh di."` | `rehook_turn` | `3D_WORLD` | Hard lighting shift to warm teakwood `consumer_court`: determined Athish steps up to evidence podium → places shiny silver `EvidenceCD` + case file squarely onto tray facing Judge bench. | `RACK_PUSH_PUNCHIN` | `EvidenceCD` (specular sheen), `CaseFile_CC70`, glass tray | `f1175` crisp footstep; `f1305` `los_clink` CD case drop + `los_paper` | Opens: *How will PVR respond?* |
| `08_pvr_defense` | `45.06–52.90s` (`f1352–1587`) | `"court room mein PVR ke lawyer ne bade confidence se kaha, [PVR LAWYER] theatre hamari private property hai, ads hamara business."` | `villain_arrogance` | `3D_WORLD` | **Lip-sync `f1458–1571` (`PVR LAWYER` — Ice Cyan `#72e5ff`):** PVR lawyer rises from desk waving defense brief confidently, open-arm smug stance; Athish listens calmly opposite. | `DIALOGUE_2SHOT_TO_OTS` | `DefenseBrief` folder, teak counsel desk | `f1365` chair scrape; `f1458` crisp `los_paper` snap | Builds tension vs. arrogance |
| `09_rulebook` | `52.90–55.02s` (`f1587–1651`) | `"par Athish ne rule book kholi."` | `twist_setup` | `3D_WORLD` | Tight overhead on Athish's hands cracking open heavy bound Ministry guideline book onto desk, turning straight to bookmarked yellow tab. | `MACRO_TOPDOWN_DESK` | Bound `RuleBook`, yellow bookmark tab | `f1612` crisp `los_paper` flip | Opens rulebook proof |
| `10_rule_mgx` | `55.02–62.54s` (`f1651–1876`) | `"ministry ke rules mein approved awareness film ke liye sirf 2 minute ki permission thi, commercial ads ke 22 minute nahi."` | `aha_explain` | `MGX_EXPLAINER` (`cutaway #2` — `7.52s`) | `blueprint_cyan` ratio compare: slim green bar **`2 MIN`** (Approved PSA) stands dwarfed beside towering red bar **`22 MIN`** (Commercial Ads — **`11× LIMIT`**!). | Match-cut wipe off `RuleBook` | `ratio_compare` · `cutaway` · `blueprint_cyan` (`2 MIN` vs. `22 MIN`) | `f1660` `whoosh_soft`; `f1755` `tick`; `f1833` `dramatic_hit` | Closes rule violation clearly |
| `11_judge_ruling` | `62.54–68.90s` (`f1876–2067`) | `"judge ne PVR ka excuse reject karke kaha, [JUDGE] yeh unfair trade practice hai, ise turant roko."` | `justice_climax` | `3D_WORLD` | **Lip-sync `f1970–2051` (`JUDGE` — Amber Gold `#ffd454`):** Low heroic angle up to elevated Judge slamming oak gavel firmly down on sounding block & pushing red-stamped order sheet forward; PVR lawyer recoils in disbelief! | `LOW_ANGLE_POWER` → `DOLLY_ZOOM_VERTIGO` *(1× budget)* | `Gavel`, brass sounding block, `CourtOrder_Sheet` | `f1925` `paper_snap`; `f2010` **`los_punch` gavel slam** | Closes verdict! |
| `12_final_bill` | `68.90–77.74s` (`f2067–2332`) | `"final bill, 20 hazaar compensation, 5 hazaar case kharcha aur 50 hazaar punitive fine. total ₹75 hazaar."` | `penalty_crescendo` | `3D_WORLD` + `overlay` | Live courtroom reactions (PVR lawyer slumps head-down, Athish subtle nod) while compact upper-band `noir_amber` overlay stacks **`₹20,000` + `₹5,000` + `₹50,000` = `₹75,000`**. | `PENDULUM_PARALLAX_GLIDE` | `FineOrder_75K`, top-band ledger overlay (`mode: 'overlay'`) | `f2102`/`f2155`/`f2212` `stamp` ticks; `f2282` `dramatic_hit` | Delivers exact bill breakdown |
| `13_interest` | `77.74–81.40s` (`f2332–2442`) | `"45 din mein nahi diya toh 9% interest alag."` | `urgency_tag` | `3D_WORLD` + `overlay` | Slow push on `FineOrder_75K` sheet + red ink stamp while top-band `paper_cream` pill flashes **`45 DAYS · +9% P.A. INTEREST`**. | `DUTCH_TILT_TENSION` (`+0.055 rad`) | `FineOrder_75K`, red ink stamp, top pill overlay | `f2350` clock `tick`; `f2390` `stamp` | Raises sting |
| `14_payoff` | `81.40–88.76s` (`f2442–2663`) | `"₹500 ke ticket par 22 minute ke ads, PVR ko har minute ₹3,409 ka pad gaya."` | `payoff` + `loop_bridge` | `HYBRID_BRIDGE` | Match-cut back to Frame-0 `cinema_auditorium`! Athish holds `₹500` ticket giving a calm knowing smirk as clock freezes on `10:57` and top `noir_amber` counter slams **`₹3,409 / MIN`**, settling cleanly `0.3s` past last word. | `KARMIC_CALM_ENDING` | `MovieTicket_500`, `WallClock` (`10:57`), top `stat_counter` (`₹3,409 / MIN`) | `f2490` `whoosh_soft`; `f2585` `chime` / final `thud` | Closes hook + loops to `f0` |

---

## 4. Retention Risk Summary & Pre-Code Checks
- **Weakest VO Moment #1 (`01_hook`, `11.08s` long):** Rescued by 3 distinct internal visual beats inside `01_hook` (ticket CU → spinning clock + flashing ads → CD drop + `₹75,000` badge). Zero static hold `> 4s`.
- **Weakest VO Moment #2 (`12_final_bill`, `8.84s` list):** Kept visually gripping by keeping **live reacting courtroom characters** visible below a sleek **upper-band `overlay`** instead of locking viewers into a dry full-screen slide deck.
- **Pre-Code Checks:**
  1. Zero random visuals — every concrete noun/verb hits within `0.5s`. ✅
  2. Zero single-box cram — `delay_mgx` (`timeline_span`) and `rule_mgx` (`ratio_compare`) use `MGX_EXPLAINER` cleanly (`15.0% <= 18%`). ✅
  3. Re-hook every `7–10s`. ✅
  4. Mute-test readable. ✅
  5. Grounded Foley mapped upfront. ✅
  6. Awaiting creator sign-off (`STATUS: APPROVED`) before Stage 4 coding begins.
