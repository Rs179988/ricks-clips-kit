// v3.0 RiggedActor & SplineCamera Quality Police Gates:
//   TREADMILL_WALK     (hard) walk_*/run_* beat > 0.5s (15f) with XZ displacement < 0.25m (unless inPlaceAllowed)
//   EMOTION_FLICKER    (hard) >= 3 emotion switches for an actor within any 3.0s (90f) window
//   CAMERA_TARGET_MISS (hard) active speaker (SPEAKER_SPANS) is not framed/tracked by cameraFocus
import * as storyStage from '@story/stage';
import * as timeline from '@story/timeline';
import type { RiggedBeat } from '../chars_rigged/types';
import { TOTAL } from '../core/clock';

export interface RiggedCameraFocus {
  startFrame: number;
  endFrame: number;
  focusActor?: string;
}

export interface RiggedManifest {
  actors: Record<string, (RiggedBeat & { inPlaceAllowed?: boolean })[]>;
  cameraFocus?: RiggedCameraFocus[];
}

export type RiggedIssue = { kind: 'TREADMILL_WALK' | 'EMOTION_FLICKER' | 'CAMERA_TARGET_MISS' | 'TOTEM_STACKING'; key: string; f: number; msg: string };

const LOCOMOTION_CLIPS = /^(walk_|run_)/;

export function riggedChecks(): RiggedIssue[] {
  const manifest = (storyStage as { RIGGED_MANIFEST?: RiggedManifest }).RIGGED_MANIFEST;
  if (!manifest) return [];
  const out: RiggedIssue[] = [];

  for (const [actorId, rawBeats] of Object.entries(manifest.actors || {})) {
    const beats = [...rawBeats].sort((a, b) => a.startFrame - b.startFrame);

    // 1. TREADMILL_WALK check
    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      if (!LOCOMOTION_CLIPS.test(b.action) || b.inPlaceAllowed) continue;
      const nextStart = i + 1 < beats.length ? beats[i + 1].startFrame : TOTAL;
      const durFrames = Math.max(0, nextStart - b.startFrame);
      if (durFrames <= 15) continue; // <= 0.5s micro-step allowed
      const dist =
        b.pos && b.toPos ? Math.hypot(b.toPos[0] - b.pos[0], b.toPos[2] - b.pos[2]) : 0;
      if (dist < 0.25) {
        out.push({
          kind: 'TREADMILL_WALK',
          key: `${actorId}@f${b.startFrame}`,
          f: b.startFrame,
          msg: `${actorId} plays ${b.action} for ${durFrames}f (${(durFrames / 30).toFixed(1)}s) with XZ move ${dist.toFixed(2)}m (< 0.25m). Add pos/toPos or inPlaceAllowed.`,
        });
      }
    }

    // 2. EMOTION_FLICKER check (>= 3 switches inside any 90-frame / 3.0s window)
    const switchFrames: number[] = [];
    let lastEmo: string | undefined;
    for (const b of beats) {
      if (b.emotion && b.emotion !== lastEmo) {
        if (lastEmo !== undefined) switchFrames.push(b.startFrame);
        lastEmo = b.emotion;
      }
    }
    for (let i = 0; i + 2 < switchFrames.length; i++) {
      if (switchFrames[i + 2] - switchFrames[i] <= 90) {
        out.push({
          kind: 'EMOTION_FLICKER',
          key: `${actorId}@f${switchFrames[i]}`,
          f: switchFrames[i],
          msg: `${actorId} switches emotions 3+ times inside 3.0s (f${switchFrames[i]}..f${switchFrames[i + 2]}). Hold each emotion >= 2-3s.`,
        });
        break;
      }
    }
  }

  // 3. CAMERA_TARGET_MISS check during active SPEAKER_SPANS
  const spans = (timeline as { SPEAKER_SPANS?: { who: string; startFrame: number; endFrame: number }[] }).SPEAKER_SPANS ?? [];
  const camFocus = manifest.cameraFocus ?? [];
  if (camFocus.length > 0 && spans.length > 0) {
    for (const sp of spans) {
      const mid = Math.round((sp.startFrame + sp.endFrame) / 2);
      const covering = camFocus.find((c) => mid >= c.startFrame && mid <= c.endFrame);
      if (!covering || (covering.focusActor && covering.focusActor !== sp.who)) {
        out.push({
          kind: 'CAMERA_TARGET_MISS',
          key: `speak:${sp.who}@f${sp.startFrame}`,
          f: sp.startFrame,
          msg: `Speaker "${sp.who}" (f${sp.startFrame}-f${sp.endFrame}) is not targeted by cameraFocus (got ${covering?.focusActor ?? 'none'}).`,
        });
      }
    }
  }


  // 4. TOTEM_STACKING check: simultaneous moving actors must maintain >= 0.65m lateral X separation
  const actorEntries = Object.entries(manifest.actors || {});
  const movingClips = /^(walk_|run_|prop_carry_box)/;
  for (let a = 0; a < actorEntries.length; a++) {
    for (let b = a + 1; b < actorEntries.length; b++) {
      const [idA, beatsA] = actorEntries[a];
      const [idB, beatsB] = actorEntries[b];
      for (const ba of beatsA) {
        if (!movingClips.test(ba.action) || !ba.pos || !ba.toPos) continue;
        for (const bb of beatsB) {
          if (!movingClips.test(bb.action) || !bb.pos || !bb.toPos) continue;
          if (Math.abs(ba.startFrame - bb.startFrame) <= 15) {
            const dxStart = Math.abs(ba.pos[0] - bb.pos[0]);
            const dxEnd = Math.abs(ba.toPos[0] - bb.toPos[0]);
            const dxMid = Math.abs((ba.pos[0] + ba.toPos[0]) * 0.5 - (bb.pos[0] + bb.toPos[0]) * 0.5);
            if (Math.min(dxStart, dxEnd, dxMid) < 0.65) {
              out.push({
                kind: 'TOTEM_STACKING',
                key: `${idA}+${idB}@f${ba.startFrame}`,
                f: ba.startFrame,
                msg: `${idA} & ${idB} move in same lane (min |dx|=${Math.min(dxStart, dxEnd, dxMid).toFixed(2)}m < 0.65m). Separate laterally to avoid head-stacking.`,
              });
            }
          }
        }
      }
    }
  }

  return out;
}
