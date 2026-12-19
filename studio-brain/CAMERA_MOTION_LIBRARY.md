# Camera Motion Library — 18 Motivated Shot Animations (`SplineCamera.tsx`)

> **Core Rule:** Never drop random camera moves onto a shot just to keep the frame "moving." Every beat in `STORYBOARD.md` picks **one exact preset ID** from this executable library (`buildCameraIntent({ intent: '...' })`) strictly based on **what emotion, reveal, or focus the viewer needs right at that second.**

All 18 IDs below exist as real TypeScript presets inside [`../ricks-clips/code/src/engine/world360/SplineCamera.tsx`](../ricks-clips/code/src/engine/world360/SplineCamera.tsx).

---

## 1. Hook, Showcase & Scale Reveals
| Intent ID | Motion Feel | Use ONLY When | Avoid When | Typical Foley |
|---|---|---|---|---|
| `HOOK_ORBIT_PULLBACK` | Low 3/4 action curve pulling back to wide | Opening 0–3s stakes/anomaly reveal | Slow dialogue explanations | `whoosh` |
| `FULL_ORBIT_180` | Smooth 180° lateral arc around subject | Introducing a hero object, machine, or key location | Fast text reading or back-to-back beats | `whoosh_soft` |
| `ORBIT_360_HERO` | Full 360° 5-point centerpiece orbit | Jaw-drop climax, grand prize, hero triumph | Inside narrow walls without clearance or >1× per episode | `riser` → `chime_up` |
| `CRANE_BOOM_UP_REVEAL` | Low close-up booming upward into high wide | Showing sudden scale (piles, crowds, chaos, big room) | Intimate whispered quotes | `riser` |
| `CONTEXT_HIGH_WIDE` | Elevated wide sweeping across space | Establishing a brand-new location/geography | Emotional reaction moments | `whoosh_soft` |

## 2. Shock, Suspense, Loophole & Twist Moves
| Intent ID | Motion Feel | Use ONLY When | Avoid When | Typical Foley |
|---|---|---|---|---|
| `DOLLY_ZOOM_VERTIGO` | Push in + widening FOV (scale warp) | Sudden realization, trap sprung, panic twist | Calm setup beats (loses punch if overused — max 1×/video) | `dramatic_hit` |
| `DUTCH_TILT_TENSION` | Creeping push-in + subtle roll (`±0.075 rad`) | Suspicion, rule-breaking, loophole, investigation | Happy/neutral payoffs | `low_hum` / `tick` |
| `RACK_PUSH_PUNCHIN` | Fast tight compression push-in | Hard punchline, key reveal word, sudden number | Continuous panning scenes | `thud` / `ding` |
| `WHIP_PAN_REVEAL` | Snappy lateral snap from A → B | Fast cause-to-effect jump or comic reaction reveal | Multi-second reading holds | `whoosh` |
| `TWIST_CU_TO_PULLBACK` | Tight face CU exploding outward to wide | Showing the hidden reality behind someone's reaction | Quiet endings | `dramatic_hit` |

## 3. Dialogue, Acting, Objects & Explanation Holds
| Intent ID | Motion Feel | Use ONLY When | Avoid When | Typical Foley |
|---|---|---|---|---|
| `DIALOGUE_2SHOT_TO_OTS` | Single-side lateral push into OTS | Two-character conversation / confrontation | Crossing the 180° line through a listener's head | `whoosh_soft` |
| `SIDE_TRACK_WALK` | Lateral side tracking matching actor walk | Walking/journeying past dressed storefront/street | Stationary standing beats | `footsteps` |
| `PENDULUM_PARALLAX_GLIDE` | Gentle left↔right depth arc | Keeping calm explanations/reaction holds visually alive | Action impacts | *(bed only)* |
| `PROP_MACRO_CU` | Tight 28–30° macro close-up | Reading brochure, checking ticket, key hand prop | Full-body choreography | `paper_snap` |
| `MACRO_TOPDOWN_DESK` | Elevated tabletop macro | Sorting tickets, stamping ledger, inspecting evidence | Wide street actions | `stamp` / `paper_snap` |
| `LOW_ANGLE_POWER` | Below-eye upward heroic/threat angle | Authority figure, villain reveal, boss/judge entry | Vulnerable/defeated beats | `thud` |
| `INWORLD_XRAY_HOLD` | Offset lateral hold clearing sightline | Short in-world prop/board callout beside actor | Heavy abstract math (use `MGX_EXPLAINER` instead!) | `ding` |
| `KARMIC_CALM_ENDING` | Gentle slow pullback settling calm | Final payoff / ironic triumph / seamless end beat | Mid-video action | `cash` / soft chord |

---

## Anti-Spam Usage Rules (Non-Negotiable)
1. **No Back-to-Back Repeat:** Never use the same `CameraIntentId` on two consecutive beats unless intentionally echoing a motif.
2. **Hero Move Budget:** `ORBIT_360_HERO` and `DOLLY_ZOOM_VERTIGO` stay **max 1× each per episode** so they hit hard instead of feeling like preset spam.
3. **Room-Clearance Check:** Before calling `FULL_ORBIT_180` or `ORBIT_360_HERO` indoors, verify `roomBounds` leaves clearance behind the subject so walls never clip the lens!
4. **Match the Story Need:** If the beat has pure abstract math/rules, prefer `MGX_EXPLAINER` cutaway instead of wrestling the camera around a 3D wall board.
