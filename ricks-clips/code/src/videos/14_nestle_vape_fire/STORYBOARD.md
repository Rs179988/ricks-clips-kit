# `STORYBOARD.md` — `14_nestle_vape_fire` (Stage 3.5 Executable Blueprint)

> **STATUS:** `APPROVED` *(Creator approved Stage 3.5 → Stage 4 build active)*

- **Episode ID:** `14_nestle_vape_fire` *(Mr Luke Billings v Nestlé UK Ltd — UK Employment Tribunal, March 2026 ruling; Oct 2023 incident, Staffordshire, UK)*
- **VO Runtime / FPS:** `90.12s @ 30fps` (`OLD_TOTAL = 2704` frames · `END_REAL = 90.12s` · `VOICE_END = 90.122s`)
- **Rubric Version:** `v1.0-seed` (`LIVING_RUBRIC.json`, updated `2026-12-18`)
- **Layer Split Target (Exact Frame Count):** `3D_WORLD: 77.5% (2,095f)` · `MGX_EXPLAINER cutaway: 16.2% (439f)` · `HYBRID_BRIDGE / overlay: 6.3% (170f)` — Total: `2,704f (100.0%)`
  - **Cutaway Budget Check:** `comparator_mgx` cutaway (`f1200–1393` = `193f` / `6.43s`) + `payout_mgx` cutaway (`f2263–2509` = `246f` / `8.20s`) = **`439f` (`16.2%`)** — safely **`<= 18%` cap**!
- **Hook Promise (0–3s):** Frame 0 opens on the Nestlé factory floor beside a disabled toilet door curling faint vapor haze as a crimson fire-alarm beacon flashes, halting a stainless steel conveyor belt while a top-band badge slams **`£22,216 / Rs.27L`**. Question opened: *How did vaping in a toilet cost Nestlé ₹27 lakh?*
- **Ending Payoff / Loop Strategy:** Match-cut from the UK tribunal courtroom straight back to Frame 0's quiet factory floor — the halted conveyor sits motionless under a calm amber lamp with the **open Rulebook (blank clause)** resting beside the **`Rs.27 LAKH`** badge.

---

## 1. Creative Thesis & Anti-Factory Visual Identity

Swaps the neon-crimson multiplex of `13_pvr_22min_ads` for a **cold-industrial steel vs. oxblood-mahogany UK corporate drama** across 3 distinct enclosed micro-sets:
1. **`factory_floor` (Nestlé Staffordshire Plant):** Cool industrial slate-concrete floor (`#334155`), brushed stainless conveyor belt with biscuit/chocolate cartons, yellow safety hazard line, glowing red fire-alarm strobe beacon, and a clearly marked **disabled toilet door** with drifting translucent vapor puff.
2. **`hr_room` (Factory HR Disciplinary Office):** Muted charcoal-grey acoustic walls (`#1F2937`), frosted glass door, conference table with CCTV monitor screen showing `"CORRIDOR CAM 04"`, manila disciplinary file, and cold fluorescent overhead pool.
3. **`uk_tribunal` (UK Employment Tribunal):** Solemn oxblood-burgundy wainscoting (`#3A1419`), polished mahogany elevated judge bench (`y = 0.56` — Judge clearly elevated above desk!), brass UK-style emblem panel, animated oak gavel + sounding block, and bound **Company Rulebook** opening onto a **blank gross-misconduct page**.

**Explainer Palette Rotation:**
- `01_hook` (`overlay #1`): `noir_amber` (`stat_counter`: `Rs.27 LAKH`)
- `07_comparator_mgx` (`cutaway #1`, `f1200–1393`): `editorial_dark` (`split_contrast`: `Washbag in Fire Hose → Sorry → WARNING` vs. `Toilet Vape → Denied → FIRED`)
- `12_unfair_blame` (`overlay #2`): `paper_cream` (`stat_counter`: `-50% BLAME CUT`)
- `13_payout_mgx` (`cutaway #2`, `f2263–2509`): `blueprint_cyan` (`ratio_compare`: `Full Award` vs. `Final 50% Payout — £22,216 / Rs.27L`)

---

## 2. Beat-by-Beat Multi-Layer Storyboard Table (`14` Exact `timeline.ts` Shots)

| Beat | Time (`s`) / Frames | Exact VO Line | Retention Purpose | Layer | Visual Action (`Before → Action → After`) | Camera | Hero Prop / Graphic Spec | Foley & BGM Cue |
|---|---|---|---|---|---|---|---|---|
| `01_hook` | `0.00–8.40s` (`f0–252`) | `"toilet mein vape se poori Nestle factory band ho gayi, phir bhi company ko us worker ko Rs.27 lakh dene pade."` | `hook_shock` | `3D_WORLD` + `overlay` | Vapor drifts out of disabled toilet door → red alarm beacon flashes halting conveyor → top `noir_amber` badge slams **`Rs.27 LAKH`**. | Low 3/4 pullback (`f0–115`) → angled push (`f115–251`) | `AlarmBeacon`, `VapeCloud`, `ConveyorBelt`, top `stat_counter` | `f10` alarm pulse; `f72` brake thud; `f174` `dramatic_hit` |
| `02_setup` | `8.40–15.84s` (`f252–475`) | `"UK ke Staffordshire plant mein technical operator Luke Billings 11 saal se bina kisi daag ke kaam kar rahe the."` | `world_grounding` | `3D_WORLD` | Luke walks along clean running conveyor checking stainless gauge panel holding `2012–2023` clipboard. | Angled side track | `Clipboard_11Yrs`, running conveyor | `f265` soft footsteps + hum |
| `03_alarm_evac` | `15.84–23.44s` (`f475–703`) | `"October 2023 mein disabled toilet ka fire alarm baja, saara staff bahar bhaga aur production line ruk gayi."` | `inciting_event` | `3D_WORLD` | Disabled toilet alarm turns bright red → 2 coworkers hustle briskly toward exit → conveyor belt freezes dead. | Whip pan across factory | `DisabledToiletDoor`, `AlarmBeacon` | `f520` siren tick; `f630` brisk footsteps; `f672` belt halt `thud` |
| `04_cctv_check` | `23.44–28.20s` (`f703–846`) | `"CCTV check hua toh company ko shak tha ki Luke ne andar vape kiya hai."` | `escalation` | `3D_WORLD` | Cut to cool slate `hr_room`: HR officer points up at glowing `CCTV CAM 04` wall monitor; Luke sits opposite tense. | Right 3/4 OTS | `CCTV_Monitor`, `InterviewFile` | `f710` monitor beep + `paper_snap` |
| `05_denial` | `28.20–34.04s` (`f846–1021`) | `"Luke pehle mana karte rahe, phir bole sirf weekend par ghar mein kabhi-kabhi."` | `tension_turn` | `3D_WORLD` | Luke shakes head raising open palms in denial, then lowers posture slightly admitting occasional weekend use. | Left 3/4 counter-angle | `InterviewFile` | `f860` fabric rustle; `f940` sigh/soft thud |
| `06_hr_pivot` | `34.04–37.00s` (`f1021–1110`) | `"par asal kahani HR room mein palat gayi."` | `rehook` | `3D_WORLD` | Tight angled push across HR desk as HR officer pulls comparator folder squarely forward. | Angled push-in | `ComparatorFile` | `f1030` `slide` + `paper_snap` |
| `07_comparator_mgx` | `37.00–46.44s` (`f1110–1393`) | `"company ke ek aur worker ne fire hose cabinet mein apna bag rakhkar safety todi thi, par usne sorry bol diya toh sirf warning milkar bach gaya."` | `aha_explain` | `3D_WORLD` (`f1110–1199`) → `MGX_EXPLAINER` (`cutaway #1` `f1200–1393`, `6.43s`) | Opens on HR officer sliding second file → cuts cleanly to `editorial_dark` `split_contrast`: **Colleague (`Fire-Hose Bag → Sorry → WARNING`)** vs. **Luke (`Toilet Vape → No Sorry → FIRED`)**. | Calm hold behind cutaway | `split_contrast` · `editorial_dark` | `f1205` `whoosh_soft`; `f1300` `stamp_slam` |
| `08_hr_quote` | `46.44–52.12s` (`f1393–1564`) | `"disciplinary officer ne khud maana [HR OFFICER] agar Luke sorry bol deta toh hum use nahi nikalte"` | `villain_admission` | `3D_WORLD` | **Lip-sync `f1462–1563` (`HR OFFICER` — Ice Cyan `#72e5ff`):** HR officer leans forward gesturing arrogantly over open folder; Luke listens stone-faced. | Wide right 3/4 OTS | `DisciplinarySheet` | `f1405` chair scrape; `f1462` `los_paper` |
| `09_tribunal_turn` | `52.12–56.10s` (`f1564–1683`) | `"aur yahi baat UK tribunal mein Nestle ke khilaaf chali gayi."` | `act2_turn` | `3D_WORLD` | Lighting shift to oxblood-mahogany `uk_tribunal`: elevated Judge turns page skeptically facing Luke and stunned HR officer. | Wide establishing 3/4 | `uk_tribunal`, `EvidenceFolder` | `f1570` `los_door` + `low_hum` |
| `10_rulebook_gap` | `56.10–61.12s` (`f1683–1834`) | `"rule book mein kahin clear nahi likha tha ki toilet mein vaping gross misconduct hai."` | `loophole_proof` | `3D_WORLD` | Bound `RulebookProp` flips open on tribunal desk displaying a glaring blank page highlighted in yellow tab. | Elevated left 3/4 | `RulebookProp` (blank clause) | `f1695` `los_paper` flip |
| `11_judge_quote` | `61.12–66.64s` (`f1834–1999`) | `"judge ne seedha decision sunaya, [JUDGE] sorry na bolna koi gross misconduct nahi hota."` | `justice_climax` | `3D_WORLD` | **Lip-sync `f1901–1984` (`JUDGE` — Amber Gold `#ffd454`):** Judge slams oak gavel onto brass block; HR officer recoils in shock! | Low-angle right 3/4 | `Gavel`, `FineOrderProp` | `f1930` **`los_punch` gavel slam** |
| `12_unfair_blame` | `66.64–75.44s` (`f1999–2263`) | `"firing unfair prove hui. haalaanki tribunal ne maana Luke bhi aadhe zimmedar the, isliye pay out 50% kaat diya."` | `karma_twist` | `3D_WORLD` + `overlay` | Live reacting tribunal (HR slumped, Luke reflective) beneath compact `paper_cream` top pill **`-50% BLAME CUT`**. | Slow angled left 3/4 | Top `stat_counter` overlay | `f2020` `stamp`; `f2205` `dramatic_hit` |
| `13_payout_mgx` | `75.44–83.64s` (`f2263–2509`) | `"phir bhi 50% cut hone ke baad unhein 22,216 pound lagbhag Rs.27 lakh mile."` | `payoff_math` | `MGX_EXPLAINER` (`cutaway #2` `f2263–2509`, `8.20s`) | `blueprint_cyan` `ratio_compare` bars: **`Before 50% Cut (£44,433)`** vs. **`Final Payout (£22,216 · Rs.27L)`**. | Calm hold behind cutaway | `ratio_compare` · `blueprint_cyan` | `f2270` `whoosh_soft`; `f2365` `cash` |
| `14_payoff` | `83.64–90.12s` (`f2509–2704`) | `"ek baat yaad rakhna, factory mein galti se zyada mehenga boss ka rule book adhoora rehna padta hai."` | `payoff` + `loop_bridge` | `3D_WORLD` | Match-cut back to quiet `factory_floor`: halted conveyor holds open blank-clause `RulebookProp` beside calm Luke. | `KARMIC_CALM_ENDING` | `RulebookProp`, `AlarmBeacon` | `f2525` `whoosh_soft`; `f2665` `chime_up` |

---

## 3. Pre-Code Verification
- **Cutaway Budget:** **`16.2%` (`439f / 2704f`)** — safely **`<= 18%` cap**!
- **Mute Test:** Alarm + vapor → conveyor stops → staff flee → CCTV room → `Warning vs Fired` split → blank rulebook → gavel slam → `50% cut` bar → quiet factory loop. 100% readable on mute!
- **Next Gate:** Awaiting creator sign-off (`approve`) before Stage 4 code build.
