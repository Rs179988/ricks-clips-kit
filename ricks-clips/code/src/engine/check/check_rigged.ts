// v3.2 RiggedActor & SplineCamera Quality Police Gates:
//   TREADMILL_WALK        (hard) walk_*/run_* beat > 0.5s (15f) with XZ displacement < 0.25m (unless inPlaceAllowed)
//   EMOTION_FLICKER       (hard) >= 3 emotion switches for an actor within any 3.0s (90f) window
//   CAMERA_TARGET_MISS    (hard) active speaker (SPEAKER_SPANS) is not framed/tracked by cameraFocus
//   TOTEM_STACKING        (hard) simultaneous moving actors with < 0.75m lateral X separation (Ban #13)
//   CAMERA_OCCLUSION_FAIL (hard) non-target foreground actor/head blocks >30% of frame / sightline to focused actor,
//                                or OTS lateralOffset < 0.45m (unless allowOccluded)
//   ACTOR_OBSTACLE_CLIP   (hard) actor walks through or stands inside a registered vehicle/desk/wall obstacle AABB
import * as storyStage from '@story/stage';
import * as timeline from '@story/timeline';
import type { RiggedBeat } from '../chars_rigged/types';
import { TOTAL } from '../core/clock';

export interface RiggedCameraFocus {
  startFrame: number;
  endFrame: number;
  focusActor?: string;
  /** Optional world camera position [x, y, z] for sightline occlusion verification */
  camPos?: [number, number, number];
  /** Optional lateral OTS shoulder offset in meters (must be >= 0.45m when isOts is true) */
  lateralOffset?: number;
  isOts?: boolean;
  allowOccluded?: boolean;
}

export interface ObstacleBoxXZ {
  id: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  /** Optional active frame window [startFrame, endFrame] for multi-set episodes */
  startFrame?: number;
  endFrame?: number;
  /** Optional actor IDs exempt from this box (e.g., driver inside vehicle) */
  ignoreActors?: string[];
}

export interface RiggedManifest {
  actors: Record<string, (RiggedBeat & { inPlaceAllowed?: boolean })[]>;
  cameraFocus?: RiggedCameraFocus[];
  /** Optional v3.2 obstacle AABBs (trucks, cars, counters, walls) preventing aar-paar actor clipping */
  obstacles?: ObstacleBoxXZ[];
}

export type RiggedIssue = {
  kind:
    | 'TREADMILL_WALK'
    | 'EMOTION_FLICKER'
    | 'CAMERA_TARGET_MISS'
    | 'TOTEM_STACKING'
    | 'CAMERA_OCCLUSION_FAIL'
    | 'ACTOR_OBSTACLE_CLIP';
  key: string;
  f: number;
  msg: string;
};

const LOCOMOTION_CLIPS = /^(walk_|run_)/;

function sampleActorXZ(beats: RiggedBeat[], frame: number): [number, number] | null {
  if (!beats.length) return null;
  const sorted = [...beats].sort((a, b) => a.startFrame - b.startFrame);
  if (frame < sorted[0].startFrame) return null;
  let idx = 0;
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].startFrame <= frame) idx = i;
  }
  const b = sorted[idx];
  if (!b.pos) return null;
  if (!b.toPos) return [b.pos[0], b.pos[2]];
  const nextStart = idx + 1 < sorted.length ? sorted[idx + 1].startFrame : TOTAL;
  const dur = Math.max(1, nextStart - b.startFrame);
  const t = Math.min(1, Math.max(0, (frame - b.startFrame) / dur));
  return [b.pos[0] + (b.toPos[0] - b.pos[0]) * t, b.pos[2] + (b.toPos[2] - b.pos[2]) * t];
}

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
      if (durFrames <= 15) continue;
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
          msg: `${actorId} switches emotions 3+ times inside 3.0s (f${switchFrames[i]}..f${switchFrames[i + 2]}). Hold each emotion >= 12f.`,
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

  // 4. TOTEM_STACKING check (Ban #13): simultaneous moving actors must maintain >= 0.75m lateral X separation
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
            const minDx = Math.min(dxStart, dxEnd, dxMid);
            if (minDx < 0.75) {
              out.push({
                kind: 'TOTEM_STACKING',
                key: `${idA}+${idB}@f${ba.startFrame}`,
                f: ba.startFrame,
                msg: `${idA} & ${idB} move in same lane (min |dx|=${minDx.toFixed(2)}m < 0.75m). Separate laterally >= 0.75m to prevent head-stacking.`,
              });
            }
          }
        }
      }
    }
  }

  // 5. CAMERA_OCCLUSION_FAIL check
  for (const cf of camFocus) {
    if (cf.allowOccluded) continue;
    if (cf.isOts && cf.lateralOffset !== undefined && Math.abs(cf.lateralOffset) < 0.45) {
      out.push({
        kind: 'CAMERA_OCCLUSION_FAIL',
        key: `ots:${cf.focusActor ?? 'cam'}@f${cf.startFrame}`,
        f: cf.startFrame,
        msg: `OTS camera lateralOffset ${cf.lateralOffset.toFixed(2)}m < 0.45m; offset +0.45m to +0.55m outside foreground shoulder.`,
      });
    }
    if (cf.camPos && cf.focusActor && manifest.actors[cf.focusActor]) {
      const mid = Math.round((cf.startFrame + cf.endFrame) / 2);
      const targetXZ = sampleActorXZ(manifest.actors[cf.focusActor], mid);
      if (!targetXZ) continue;
      const cx = cf.camPos[0], cz = cf.camPos[2];
      const vx = targetXZ[0] - cx, vz = targetXZ[1] - cz;
      const segLenSq = vx * vx + vz * vz;
      if (segLenSq < 0.25) continue;
      const segLen = Math.sqrt(segLenSq);
      for (const [otherId, otherBeats] of actorEntries) {
        if (otherId === cf.focusActor) continue;
        const otherXZ = sampleActorXZ(otherBeats, mid);
        if (!otherXZ) continue;
        const ox = otherXZ[0] - cx, oz = otherXZ[1] - cz;
        const proj = (ox * vx + oz * vz) / segLenSq;
        if (proj > 0.12 && proj < 0.88) {
          const perpDist = Math.abs(ox * vz - oz * vx) / segLen;
          if (perpDist < 0.42) {
            out.push({
              kind: 'CAMERA_OCCLUSION_FAIL',
              key: `occl:${otherId}->${cf.focusActor}@f${mid}`,
              f: mid,
              msg: `Foreground actor "${otherId}" blocks sightline to "${cf.focusActor}" (perp=${perpDist.toFixed(2)}m < 0.42m, >30% frame occlusion). Offset camera laterally +0.45m..+0.55m.`,
            });
          }
        }
      }
    }
  }

  // 6. ACTOR_OBSTACLE_CLIP check (v3.2): prevent actors from walking through trucks/cars/desks/walls
  const obstacles = manifest.obstacles ?? [];
  const actorRadius = 0.26;
  for (const obs of obstacles) {
    const fStart = obs.startFrame ?? 0;
    const fEnd = obs.endFrame ?? TOTAL;
    const ignore = new Set(obs.ignoreActors ?? []);
    for (const [actorId, beats] of actorEntries) {
      if (ignore.has(actorId)) continue;
      for (let f = fStart; f <= fEnd; f += 10) {
        const pt = sampleActorXZ(beats, f);
        if (!pt) continue;
        const [x, z] = pt;
        if (
          x > obs.minX - actorRadius &&
          x < obs.maxX + actorRadius &&
          z > obs.minZ - actorRadius &&
          z < obs.maxZ + actorRadius
        ) {
          out.push({
            kind: 'ACTOR_OBSTACLE_CLIP',
            key: `clip:${actorId}@${obs.id}@f${f}`,
            f,
            msg: `Actor "${actorId}" clips inside obstacle "${obs.id}" at f${f} (x=${x.toFixed(2)}, z=${z.toFixed(2)}). Reroute path outside obstacle bounds.`,
          });
          break;
        }
      }
    }
  }

  return out;
}
