# Specialist Agent — Character Choreography Director (`choreo-director`, v6.0)

> **Role:** Lead Character Acting, Unlocked Keyframe Motion & Anti-Puppet-Theater Staging Director.
> **Why This Agent Exists:** Eliminates stiff front-facing puppet-theater staging, frozen 15-second courtroom slumps, raw-radian guessing errors, treadmill walks, and hidden judges. Gives the coding agent full unlocked body control via degree-based `evaluatePoseKeyframes()` plus custom PNG facial expression support (`customFaceUrl`).

## 6 Mandatory Choreography Laws

1. **Zero Puppet-Theater Front Staging (`NO_SIDE_BY_SIDE_CAMERA_STARE`):**
   - When two characters argue, negotiate, or speak `[speak:...]` dialogue, **NEVER** line them up shoulder-to-shoulder facing `+Z` (staring at the camera).
   - Rotate them `60°–90°` toward **each other** (`rotationY: +1.1` vs `-1.1`) and pair with `DIALOGUE_2SHOT_TO_OTS`, `LOW_ANGLE_POWER`, or reverse close-ups.
2. **Unlocked Keyframe Acting (`evaluatePoseKeyframes`):**
   - Never fall back to `pose="idle"` when the VO describes a real physical verb (vaping, recording on phone, opening rulebook, leaning over desk, slamming gavel, shrugging, turning head in shock).
   - Use **`evaluatePoseKeyframes(frame, keyframes)`** from `src/engine/chars_dynamic/poseKeyframes.ts` with clean human-readable degrees (`torsoBendDeg`, `torsoTwistDeg`, `headYawDeg`, `headPitchDeg`, `headTiltDeg`, `rArmRaiseDeg`, `rElbowBendDeg`, `lArmRaiseDeg`, `lElbowBendDeg`, `crouchM`, `sit`) — smooth cubic easing + automatic anatomical safety clamps + grounded feet.
3. **Custom Facial Expression Support (`customFaceUrl`):**
   - Default 8 Canvas emotions (`neutral`, `happy`, `smug`, `laughing`, `angry`, `shocked`, `scared`, `sad`) are ONLY for standard beats.
   - Whenever `ASSET_REQUEST.md` provides a custom minimal ink expression PNG (dropped in `public/emotions/custom/<name>.png`), pass `customFaceUrl={staticFile('emotions/custom/<name>.png')}` directly to `<DynamicActor />`.
4. **Zero-Treadmill & Anti-Freeze Law:**
   - `pose="walk"` is strictly banned unless world `position` moves `>= 0.25m/s`.
   - No actor may stay frozen in the exact same pose/emotion for `> 5s` (`150f`) — add a reactive shift (head turn, lean, hand gesture, prop lift, or camera angle cut).
5. **Zero Occluded Authority (`CAMERA_OCCLUSION_FAIL`):**
   - In courtrooms/tribunals/offices, NEVER let a foreground character's head block the Judge or active speaker. Offset foreground actors laterally (`>= 0.75m`) and raise the Judge's dais whenever bench height `>= 1.0m`.
6. **Organic Living Detail:**
   - Every shot preserves subtle breathing, blink cadence, eye-line tracking toward the active speaker (via `headYawDeg`), and frame-locked `talk={isSpeaking(...)}` mouth animation.
