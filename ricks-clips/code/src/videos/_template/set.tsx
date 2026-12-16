// v3.0 TEMPLATE set: 360 WorldShell + locked <DeskStation /> + <RiggedActor /> + live-tracking <SplineCamera />.
// Zero DioramaPlinth, zero CutawayStage, zero manual blind lookAt coordinates.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { RiggedActor, seqRigged, HeadAddon, ChestAddon } from '../../engine/chars_rigged';
import {
  WorldShell,
  DustMotes,
  DeskStation,
  SplineCamera,
  buildCameraIntent,
  type CameraKeyframe,
  type RoomBounds,
} from '../../engine/world360';
import { PALETTES } from './cast';
import { HERO_BEATS, STAFF_BEATS, type Stage } from './stage';
import { SHOT_START as S } from './timeline';

export const AUDIO: { voice: string | null; bed: string | null } = { voice: null, bed: null };
export const useSetData = () => null;

const ROOM_BOUNDS: RoomBounds = { minX: -5.2, maxX: 5.2, minY: 0.4, maxY: 4.2, minZ: -4.5, maxZ: 5.5 };

const getHeroPose = (frame: number) => {
  const b = seqRigged(frame, HERO_BEATS);
  return { pos: b.position ?? ([0, 0, 0] as [number, number, number]), facingY: b.rotationY ?? 0 };
};

const getStaffPose = (frame: number) => {
  const b = seqRigged(frame, STAFF_BEATS);
  return { pos: b.position ?? ([1.5, 0, 0.4] as [number, number, number]), facingY: b.rotationY ?? -0.6 };
};

type P = { d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod };

export const SetBefore: React.FC<P> = ({ f }) => {
  const hero = seqRigged(f, HERO_BEATS);
  const staff = seqRigged(f, STAFF_BEATS);

  const camKeys: CameraKeyframe[] = useMemo(
    () => [
      ...buildCameraIntent({
        intent: 'HOOK_ORBIT_PULLBACK',
        triggerFrame: 0,
        durationFrames: Math.max(30, (S.quote ?? 90) - 5),
        target: [0, 1.35, 0.8],
        getActorPose: getHeroPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'DIALOGUE_2SHOT_TO_OTS',
        triggerFrame: S.quote ?? 90,
        durationFrames: Math.max(30, (S.ending ?? 180) - (S.quote ?? 90) - 5),
        target: [1.5, 1.35, 0.4],
        getActorPose: getStaffPose,
        cut: true,
      }),
      ...buildCameraIntent({
        intent: 'KARMIC_CALM_ENDING',
        triggerFrame: S.ending ?? 180,
        durationFrames: 90,
        target: [0, 1.35, 0.6],
        getActorPose: getHeroPose,
        cut: true,
      }),
    ],
    []
  );

  const isTypingAtDesk = hero.action === 'prop_typing';

  return (
    <>
      <WorldShell preset="indoor_lounge" />
      <DustMotes count={40} bounds={[8, 4, 8]} />
      <SplineCamera keyframes={camKeys} roomBounds={ROOM_BOUNDS} />

      {/* Locked DeskStation: laptop screen ALWAYS faces the seated actor */}
      <DeskStation position={[0, 0, -0.2]} rotationY={0}>
        {isTypingAtDesk ? (
          <RiggedActor
            action={hero.action}
            fromAction={hero.fromAction}
            blend={hero.blend}
            localFrame={hero.localFrame}
            emotion={hero.emotion}
            palette={PALETTES.hero}
            headSlot={<HeadAddon kind="hair_parted" color="#261c17" />}
            chestSlot={<ChestAddon kind="suit_tie" color="#2a4d8f" accent="#d9a441" />}
          />
        ) : null}
      </DeskStation>

      {!isTypingAtDesk ? (
        <RiggedActor
          position={hero.position ?? [0, 0, 0.6]}
          rotationY={hero.rotationY ?? 0}
          action={hero.action}
          fromAction={hero.fromAction}
          blend={hero.blend}
          localFrame={hero.localFrame}
          emotion={hero.emotion}
          palette={PALETTES.hero}
          headSlot={<HeadAddon kind="hair_parted" color="#261c17" />}
          chestSlot={<ChestAddon kind="suit_tie" color="#2a4d8f" accent="#d9a441" />}
        />
      ) : null}

      <RiggedActor
        position={staff.position ?? [1.5, 0, 0.4]}
        rotationY={staff.rotationY ?? -0.6}
        action={staff.action}
        fromAction={staff.fromAction}
        blend={staff.blend}
        localFrame={staff.localFrame}
        emotion={staff.emotion}
        palette={PALETTES.staff}
        headSlot={<HeadAddon kind="hair_bun" color="#221916" />}
        chestSlot={<ChestAddon kind="airline_scarf_badge" color="#c99b44" />}
      />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
