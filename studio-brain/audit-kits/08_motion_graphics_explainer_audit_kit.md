# Audit Kit 08 — Motion Graphics & Explainer Cutaway (`--layer explainer_only`)

**Render Command:**
```bash
node scripts/render_rtx.mjs --video <story> --layer explainer_only
```
*(Isolated: renders `EXPLAINER_BEATS` from `@story/set` via `src/engine/explainer/` on a clean dark canvas — zero 3D world, zero captions, zero audio.)*

**Purpose:** Separate **concept explanation** from the **3D narrative simulation** — just like top documentary creators switch into a clean, dedicated motion-graphics / object-animation canvas when explaining math, rules, systems, timelines, or hidden mechanics.

> **Core Anti-Slop Law:** Stop cramming complex explanations, ratios, charts, and rules onto awkward 3D wall boards inside the character room. If a beat explains *how a system works*, **step out into a dedicated Explainer Layer**, visualize it cleanly, then **cut back** into the 3D acting world for human emotion and consequence.

## When to Trigger the Explainer Layer (Editorial Routing)
| Beat Intent | Correct Layer |
|---|---|
| Human drama, conflict, physical verb, emotion, payoff | **3D Narrative World** (`02`–`04` + `07` Camera) |
| Numbers, math, probability, loophole mechanics, money/data flow, timeline jumps, cause-effect systems | **Motion Graphics & Explainer Cutaway** (`08` — this kit) |
| Bridge / transition between worlds | **Camera/Graphic Match Cut** (e.g., object in hand morphs into clean diagram) |

## Binary Checklist
| ID | Check | Target | Severity if Fail |
|---|---|---|---|
| `MGX-01` | **Right-Layer Routing:** Complex explanations actually use a dedicated visual explainer plane rather than cramming text/signs into the 3D room | `PASS` | `P0` |
| `MGX-02` | **Instant Comprehension (1.5s Rule):** Each diagram, counter, flow, or object animation reads at a glance without pausing the video | `PASS` | `P0` |
| `MGX-03` | **Progressive Reveal (Not Wall-of-Text):** Elements animate in *sync with the spoken beat* (`step 1 → step 2 → highlight`), never dumping a full slide all at once | `PASS` | `P0` |
| `MGX-04` | **Kinetic Typography Craft:** Clean hierarchy (1 hero focal value/term + minimal label), purposeful easing/overshoot — zero generic bouncy preset spam | `PASS` | `P1` |
| `MGX-05` | **Visual Continuity & Palette:** Explainer canvas matches the episode's mood/palette and bridges smoothly into & out of the 3D world | `PASS` | `P1` |
| `MGX-06` | **Object/Icon Metaphor Accuracy:** Uses crisp animated visual metaphors (scales, splitting bars, gear teeth, routing arrows, timelines) rather than repetitive clipart | `PASS` | `P1` |
| `MGX-07` | **9:16 Safe Zones & Breathing Room:** Generous whitespace, readable phone-size stroke/font weight, zero collision with captions or right/bottom UI | `PASS` | `P0` |
| `MGX-08` | **Right-Time Cutaway Budget (`CUTAWAY_OVERUSE`):** Full-screen `cutaway` stays `<= 18%` of runtime (max `2–3` cutaways, NEVER chained back-to-back during courtroom/reaction drama). Use compact upper-band `overlay` mode so humans & judges remain visible underneath! | `PASS` | `P0` |

## Required Output
- `routing_audit`: list any beat that was wrongly crammed into the 3D world when it needed an Explainer Cutaway (and vice versa).
- `status`: `PASS | POLISH | FAIL`
- `defects[]`: `{id, mm:ss, element, exact_flaw, fix_action}`.
