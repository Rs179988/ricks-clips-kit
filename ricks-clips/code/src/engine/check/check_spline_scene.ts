// Dynamic SplineCamera, DynamicActor, StoryCard3D & VO-to-Screen Physical Storytelling Gates (v4.2).
// Prevents:
//   CARD_9_16_CROP       (hard) StoryCard3D / SignBoard extends outside 9:16 horizontal safe zone or hits bottom UI
//   ACTOR_9_16_CROP      (hard) DynamicActor head extends outside 9:16 horizontal safe zone or top/bottom UI
//   CARD_OVERLAP         (hard) Two StoryCard3D / SignBoard items overlap on screen
//   CARD_ACTOR_OCCL      (hard) A foreground actor blocks a StoryCard3D / SignBoard placed behind them
//   FRONTAL_LOCK_STREAK  (hard) 3+ consecutive shots locked to straight-on frontal Z-axis camera angle
//   DYNAMIC_TALK_MISSING (hard with SCENE_QA, warn legacy) SPEAKER_SPANS exist but DynamicActor has no `talk=`
//   SIGNBOARD_CRUTCH     (hard with SCENE_QA.beats) Beat replaces physical action with floating/wall text signs alone
//   STATIC_DEAD_SHOT     (hard with SCENE_QA.beats) Beat >= 2.5s lacks any animated 3D state change (`hasStateChange`)
//   BEAT_COVERAGE_GAP    (hard with SCENE_QA.beats) VO timeline lacks >= 85% beat staging or has > 3s unstaged gap
//   CARD_OVERUSE_RATIO   (hard with SCENE_QA.beats) > 45% of beats rely on floating/wall text cards
//   HERO_PROP_TINY       (hard with SCENE_QA.beats) Beat focal prop occupies < 8% width & < 7% height or clips offscreen
//   SCENE_QA_MISSING     (warn) DynamicActor + SplineCamera scene does not export SCENE_QA from stage.ts
//   BEATS_QA_MISSING     (warn) SCENE_QA lacks `beats` physical storytelling manifest
import * as fs from 'fs';
import * as path from 'path';
import * as THREE from 'three';
import * as storyStage from '@story/stage';
import * as timeline from '@story/timeline';
import { TOTAL } from '../core/clock';
import { ASPECT } from '../camera/camera';
import {
  evaluateSplineCamera,
  type CameraKeyframe,
  type RoomBounds,
} from '../world360/SplineCamera';

export interface QaCardBox {
  id: string;
  startFrame: number;
  endFrame: number;
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height: number;
  scale?: number;
}

export interface QaActorEntry {
  id: string;
  startFrame: number;
  endFrame: number;
  position: [number, number, number] | ((frame: number) => [number, number, number]);
  scale?: number;
  talk?: boolean | ((frame: number) => boolean);
}

export interface QaShotBeat {
  id: string;
  startFrame: number;
  endFrame: number;
  voSummary: string;
  location: string;
  visualAction: string;
  hasStateChange: boolean;
  heroProps: string[];
  focalBounds?: { center: [number, number, number]; halfSize: [number, number, number] };
}

export interface SplineSceneQaManifest {
  cameraKeyframes: CameraKeyframe[];
  roomBounds?: RoomBounds;
  cards?: QaCardBox[];
  actors?: QaActorEntry[];
  beats?: QaShotBeat[];
}

export type SplineQaIssue = {
  kind:
    | 'CARD_9_16_CROP'
    | 'ACTOR_9_16_CROP'
    | 'CARD_OVERLAP'
    | 'CARD_ACTOR_OCCL'
    | 'FRONTAL_LOCK_STREAK'
    | 'DYNAMIC_TALK_MISSING'
    | 'LEGACY_TALK_MISSING'
    | 'SCENE_QA_MISSING'
    | 'SIGNBOARD_CRUTCH'
    | 'STATIC_DEAD_SHOT'
    | 'BEAT_COVERAGE_GAP'
    | 'CARD_OVERUSE_RATIO'
    | 'HERO_PROP_TINY'
    | 'BEATS_QA_MISSING';
  key: string;
  f: number;
  msg: string;
};

type Rect2D = { minX: number; maxX: number; minY: number; maxY: number; depth: number };

function projectBoxRect(
  cam: THREE.PerspectiveCamera,
  pos: [number, number, number],
  halfW: number,
  halfH: number,
  rot: [number, number, number] = [0, 0, 0]
): Rect2D | null {
  const euler = new THREE.Euler(rot[0], rot[1], rot[2], 'XYZ');
  const center = new THREE.Vector3(...pos);
  const fw = new THREE.Vector3();
  cam.getWorldDirection(fw);
  const depth = center.clone().sub(cam.position).dot(fw);
  if (depth <= 0.1) return null;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const sx of [-halfW, halfW]) {
    for (const sy of [-halfH, halfH]) {
      const p = new THREE.Vector3(sx, sy, 0).applyEuler(euler).add(center).project(cam);
      if (p.z >= 1) return null;
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
  }
  return { minX, maxX, minY, maxY, depth };
}

function overlapRatio(a: Rect2D, b: Rect2D): number {
  const ix = Math.max(0, Math.min(a.maxX, b.maxX) - Math.max(a.minX, b.minX));
  const iy = Math.max(0, Math.min(a.maxY, b.maxY) - Math.max(a.minY, b.minY));
  const inter = ix * iy;
  if (inter <= 0) return 0;
  const areaA = Math.max(1e-5, (a.maxX - a.minX) * (a.maxY - a.minY));
  const areaB = Math.max(1e-5, (b.maxX - b.minX) * (b.maxY - b.minY));
  return inter / Math.min(areaA, areaB);
}

function rectOverlapOnTarget(target: Rect2D, occluder: Rect2D): number {
  const ix = Math.max(0, Math.min(target.maxX, occluder.maxX) - Math.max(target.minX, occluder.minX));
  const iy = Math.max(0, Math.min(target.maxY, occluder.maxY) - Math.max(target.minY, occluder.minY));
  const areaT = Math.max(1e-5, (target.maxX - target.minX) * (target.maxY - target.minY));
  return (ix * iy) / areaT;
}

export function splineSceneChecks(): SplineQaIssue[] {
  const out: SplineQaIssue[] = [];
  const manifest = (storyStage as { SCENE_QA?: SplineSceneQaManifest }).SCENE_QA;
  const spans =
    (timeline as { SPEAKER_SPANS?: { who: string; startFrame: number; endFrame: number }[] })
      .SPEAKER_SPANS ?? [];

  if (!manifest) {
    // Legacy DynamicActor check via source inspection (warning only so pre-v4.1 videos stay green).
    const videoId = process.env.VIDEO;
    if (videoId) {
      const setPath = path.resolve(process.cwd(), 'src', 'videos', videoId, 'set.tsx');
      if (fs.existsSync(setPath)) {
        const src = fs.readFileSync(setPath, 'utf8');
        if (src.includes('DynamicActor') && src.includes('SplineCamera')) {
          out.push({
            kind: 'SCENE_QA_MISSING',
            key: `qa:${videoId}`,
            f: 0,
            msg: `DynamicActor + SplineCamera scene lacks SCENE_QA export in stage.ts (9:16 card crop/overlap & frontal-lock checks skipped).`,
          });
          if (spans.length > 0 && !/\btalk\s*=/.test(src)) {
            out.push({
              kind: 'LEGACY_TALK_MISSING',
              key: `talk:${videoId}`,
              f: spans[0].startFrame,
              msg: `SPEAKER_SPANS has ${spans.length} dialogue span(s) but <DynamicActor> in set.tsx has no talk={isSpeaking(...)} prop.`,
            });
          }
        }
      }
    }
    return out;
  }

  const sortedKeys = [...manifest.cameraKeyframes].sort((a, b) => a.frame - b.frame);
  const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
  const cards = manifest.cards ?? [];
  const actors = manifest.actors ?? [];

  // 1. Check 9:16 card crop, card-on-card overlap, and foreground actor occlusion every 3 frames
  const seenCrop = new Set<string>();
  const seenOverlap = new Set<string>();
  const seenOccl = new Set<string>();

  for (let f = 0; f < TOTAL; f += 3) {
    const sample = evaluateSplineCamera(sortedKeys, f, 0, manifest.roomBounds);
    if (!sample) continue;
    cam.position.set(...sample.pos);
    cam.up.set(0, 1, 0);
    cam.lookAt(...sample.lookAt);
    if (sample.roll !== 0) cam.rotateZ(sample.roll);
    cam.fov = sample.fov;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);

    const activeCards = cards.filter((c) => f >= c.startFrame && f <= c.endFrame);
    const activeActors = actors.filter((a) => f >= a.startFrame && f <= a.endFrame);

    const cardRects: { card: QaCardBox; rect: Rect2D }[] = [];
    for (const c of activeCards) {
      const sc = c.scale ?? 1;
      const r = projectBoxRect(cam, c.position, (c.width * sc) / 2, (c.height * sc) / 2, c.rotation);
      if (!r) continue;
      cardRects.push({ card: c, rect: r });

      if (!seenCrop.has(c.id)) {
        if (r.minX < -0.92 || r.maxX > 0.92 || r.minY < -0.60 || r.maxY > 0.94) {
          seenCrop.add(c.id);
          out.push({
            kind: 'CARD_9_16_CROP',
            key: `crop:${c.id}`,
            f,
            msg: `Card "${c.id}" clips 9:16 safe frame (x=[${r.minX.toFixed(2)}, ${r.maxX.toFixed(2)}], y=[${r.minY.toFixed(2)}, ${r.maxY.toFixed(2)}]). Keep inside x[-0.90..0.90], y[-0.58..0.92].`,
          });
        }
      }
    }

    for (let i = 0; i < cardRects.length; i++) {
      for (let j = i + 1; j < cardRects.length; j++) {
        const pairKey = `${cardRects[i].card.id}+${cardRects[j].card.id}`;
        if (seenOverlap.has(pairKey)) continue;
        const ov = overlapRatio(cardRects[i].rect, cardRects[j].rect);
        if (ov > 0.12) {
          seenOverlap.add(pairKey);
          out.push({
            kind: 'CARD_OVERLAP',
            key: `ov:${pairKey}`,
            f,
            msg: `Cards "${cardRects[i].card.id}" and "${cardRects[j].card.id}" overlap ${(ov * 100).toFixed(0)}% on screen.`,
          });
        }
      }
    }

    for (const a of activeActors) {
      const pos = typeof a.position === 'function' ? a.position(f) : a.position;
      const sc = a.scale ?? 1;
      const headRect = projectBoxRect(cam, [pos[0], pos[1] + 1.46 * sc, pos[2]], 0.25 * sc, 0.26 * sc);
      if (headRect) {
        const hk = `head:${a.id}@${a.startFrame}`;
        if (!seenCrop.has(hk) && (headRect.minX < -0.94 || headRect.maxX > 0.94 || headRect.maxY > 0.96 || headRect.minY < -0.60)) {
          seenCrop.add(hk);
          out.push({
            kind: 'ACTOR_9_16_CROP',
            key: `acrop:${a.id}@f${a.startFrame}`,
            f,
            msg: `Actor "${a.id}" head clips 9:16 frame (x=[${headRect.minX.toFixed(2)}, ${headRect.maxX.toFixed(2)}], y=[${headRect.minY.toFixed(2)}, ${headRect.maxY.toFixed(2)}]). Keep head inside x[-0.92..0.92].`,
          });
        }
      }
      const actorRect = projectBoxRect(cam, [pos[0], pos[1] + 0.95 * sc, pos[2]], 0.30 * sc, 0.72 * sc);
      if (!actorRect) continue;
      for (const { card, rect } of cardRects) {
        const k = `${a.id}->${card.id}`;
        if (seenOccl.has(k)) continue;
        if (rect.depth > actorRect.depth + 0.15 && rectOverlapOnTarget(rect, actorRect) > 0.20) {
          seenOccl.add(k);
          out.push({
            kind: 'CARD_ACTOR_OCCL',
            key: `occl:${k}`,
            f,
            msg: `Actor "${a.id}" blocks >20% of "${card.id}" behind them.`,
          });
        }
      }
    }
  }

  // 2. Check NO_CCTV_FRONT_LOCK: 3+ consecutive cut-separated shots straight-on Z-axis
  const cutStarts = sortedKeys.filter((k, idx) => idx === 0 || k.cut);
  let frontalStreak = 0;
  for (let i = 0; i < cutStarts.length; i++) {
    const k = cutStarts[i];
    const nextFrame = i + 1 < cutStarts.length ? cutStarts[i + 1].frame - 1 : TOTAL;
    const midF = Math.round((k.frame + Math.max(k.frame, nextFrame)) * 0.5);
    const s = evaluateSplineCamera(sortedKeys, midF, 0, manifest.roomBounds);
    if (!s) continue;
    const dx = s.pos[0] - s.lookAt[0];
    const dy = s.pos[1] - s.lookAt[1];
    const dz = s.pos[2] - s.lookAt[2];
    const horiz = Math.hypot(dx, dz);
    const dist = Math.hypot(dx, dy, dz);
    const lateralRatio = horiz > 0.01 ? Math.abs(dx) / horiz : 0;
    const pitchRatio = dist > 0.01 ? Math.abs(dy) / dist : 0;
    const isFrontal = lateralRatio < 0.22 && pitchRatio < 0.22;
    frontalStreak = isFrontal ? frontalStreak + 1 : 0;
    if (frontalStreak >= 3) {
      out.push({
        kind: 'FRONTAL_LOCK_STREAK',
        key: `frontal@f${k.frame}`,
        f: k.frame,
        msg: `${frontalStreak} consecutive straight-on frontal Z-axis shots ending at f${k.frame}. Mix 3/4, lateral OTS, macro top-down, or low/high angles.`,
      });
      break;
    }
  }

  // 3. Verify SPEAKER_SPANS have lip-sync (`talk`) wired on at least one active actor
  for (const sp of spans) {
    const mid = Math.round((sp.startFrame + sp.endFrame) * 0.5);
    const hasTalk = actors.some((a) => {
      if (mid < a.startFrame || mid > a.endFrame || a.talk === undefined) return false;
      return typeof a.talk === 'function' ? a.talk(mid) : a.talk;
    });
    if (!hasTalk) {
      out.push({
        kind: 'DYNAMIC_TALK_MISSING',
        key: `talk:${sp.who}@f${sp.startFrame}`,
        f: sp.startFrame,
        msg: `Speaker "${sp.who}" speaks at f${sp.startFrame}-f${sp.endFrame} without active talk={isSpeaking(...)} in SCENE_QA.actors.`,
      });
    }
  }

  // 4. Verify physical visual storytelling (`SCENE_QA.beats`) vs signboard crutch & static shots
  const beats = manifest.beats;
  if (!beats || beats.length === 0) {
    out.push({
      kind: 'BEATS_QA_MISSING',
      key: `beats:${process.env.VIDEO ?? 'story'}`,
      f: 0,
      msg: `SCENE_QA lacks "beats" manifest — physical VO-to-Screen staging, state changes, and anti-signboard checks skipped.`,
    });
    return out;
  }

  const covered = new Uint8Array(Math.max(1, TOTAL));
  let beatsWithCards = 0;

  for (const b of beats) {
    const dur = Math.max(0, b.endFrame - b.startFrame + 1);
    const midF = Math.round((b.startFrame + b.endFrame) * 0.5);
    for (let f = Math.max(0, b.startFrame); f <= Math.min(TOTAL - 1, b.endFrame); f++) {
      covered[f] = 1;
    }

    const meaningfulProps = b.heroProps.filter((p) => p.trim().length > 0);
    if (meaningfulProps.length === 0) {
      out.push({
        kind: 'SIGNBOARD_CRUTCH',
        key: `noprop:${b.id}`,
        f: b.startFrame,
        msg: `Beat "${b.id}" ("${b.voSummary}") declares zero physical 3D heroProps — cannot rely on empty room or bare text placards.`,
      });
    }

    const beatCards = cards.filter((c) => c.startFrame <= b.endFrame && c.endFrame >= b.startFrame);
    if (beatCards.length > 0) beatsWithCards++;
    if (beatCards.length >= 2 && meaningfulProps.length < 2) {
      out.push({
        kind: 'SIGNBOARD_CRUTCH',
        key: `multicard:${b.id}`,
        f: b.startFrame,
        msg: `Beat "${b.id}" stacks ${beatCards.length} text cards (${beatCards.map((c) => c.id).join(', ')}) with only ${meaningfulProps.length} physical prop(s).`,
      });
    }

    if (dur >= 75 && !b.hasStateChange) {
      out.push({
        kind: 'STATIC_DEAD_SHOT',
        key: `dead:${b.id}`,
        f: b.startFrame,
        msg: `Beat "${b.id}" lasts ${(dur / 30).toFixed(1)}s with hasStateChange=false — shots >= 2.5s must animate a visible Before->Action->After change.`,
      });
    }

    if (b.focalBounds) {
      const s = evaluateSplineCamera(sortedKeys, midF, 0, manifest.roomBounds);
      if (s) {
        cam.position.set(...s.pos);
        cam.up.set(0, 1, 0);
        cam.lookAt(...s.lookAt);
        if (s.roll !== 0) cam.rotateZ(s.roll);
        cam.fov = s.fov;
        cam.updateProjectionMatrix();
        cam.updateMatrixWorld(true);

        const [cx, cy, cz] = b.focalBounds.center;
        const [hx, hy, hz] = b.focalBounds.halfSize;
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, inFront = true;
        for (const sx of [-hx, hx]) {
          for (const sy of [-hy, hy]) {
            for (const sz of [-hz, hz]) {
              const p = new THREE.Vector3(cx + sx, cy + sy, cz + sz).project(cam);
              if (p.z >= 1) inFront = false;
              minX = Math.min(minX, p.x);
              maxX = Math.max(maxX, p.x);
              minY = Math.min(minY, p.y);
              maxY = Math.max(maxY, p.y);
            }
          }
        }
        const wNdc = inFront ? maxX - minX : 0;
        const hNdc = inFront ? maxY - minY : 0;
        if (!inFront || maxX < -0.95 || minX > 0.95 || (wNdc < 0.16 && hNdc < 0.14)) {
          out.push({
            kind: 'HERO_PROP_TINY',
            key: `tiny:${b.id}`,
            f: midF,
            msg: `Beat "${b.id}" focalBounds is tiny or offscreen (w=${(wNdc * 50).toFixed(1)}%, h=${(hNdc * 50).toFixed(1)}%). Frame the story prop visibly.`,
          });
        }
      }
    }
  }

  let coveredCount = 0;
  let maxGap = 0;
  let curGap = 0;
  for (let f = 0; f < TOTAL; f++) {
    if (covered[f]) {
      coveredCount++;
      curGap = 0;
    } else {
      curGap++;
      if (curGap > maxGap) maxGap = curGap;
    }
  }
  const covRatio = TOTAL > 0 ? coveredCount / TOTAL : 1;
  if (covRatio < 0.85 || maxGap > 90) {
    out.push({
      kind: 'BEAT_COVERAGE_GAP',
      key: `cov:${process.env.VIDEO ?? 'story'}`,
      f: 0,
      msg: `SCENE_QA.beats covers ${(covRatio * 100).toFixed(0)}% of frames (maxGap=${maxGap}f). Require >= 85% and maxGap <= 90f.`,
    });
  }

  if (beats.length >= 4 && beatsWithCards / beats.length > 0.45) {
    out.push({
      kind: 'CARD_OVERUSE_RATIO',
      key: `cardratio:${process.env.VIDEO ?? 'story'}`,
      f: 0,
      msg: `${beatsWithCards}/${beats.length} beats (${((beatsWithCards / beats.length) * 100).toFixed(0)}%) rely on floating/wall text cards (limit <= 45%). Replace placards with physical props & kinetic actions.`,
    });
  }

  return out;
}
