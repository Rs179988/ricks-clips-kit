// SET — 07_vip_lounge: Dastavez-Noir 6m Xi'an Airport VIP Lounge Diorama + EvidenceSlam3D + CutawayStage.
import React from "react";
import * as THREE from "three";
import type {Tod} from "../../engine/look/look";
import {DioramaPlinth, EvidenceSlam3D, CutawayStage} from "../../engine/diorama";
import {SHOT_START} from "./timeline";
import {LoungeWorld, CutawayLoopholeProps} from "./loungeSet";
import type {Stage} from "./stage";

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: "07_vip_lounge/voice.wav",
  bed: null,
};

export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const CUTAWAY_CALLOUTS = [
  ["1 GOLD TICKET", "FREE VIP LOUNGE ACCESS"],
  ["FREE VIP BUFFET", "5-STAR MEALS EVERY DAY"],
  ["RESCHEDULE +1 DAY", "REPEAT x 300 LOOPS"],
  ["0 EXTRA FEES", "ZERO LIMIT · 100% LEGAL"],
];

export const SetBefore: React.FC<P> = ({f, st}) => {
  const [cutCallout, cutSub] = CUTAWAY_CALLOUTS[Math.min(3, Math.max(0, st.fx.cutawayStage))] ?? CUTAWAY_CALLOUTS[0];
  return (
    <>
      <DioramaPlinth
        size={6.0}
        floorColor="#212632"
        trimColor="#d4a043"
        backdropColor="#10141c"
        warmLampPos={[1.8, 4.1, 2.8]}
        tealRimPos={[-2.6, 2.9, -3.0]}
      />
      {!st.isCutaway && (
        <>
          <LoungeWorld fx={st.fx} f={f} />
          {st.fx.activeSlam && (
            <EvidenceSlam3D
              key={st.fx.activeSlam.id}
              kicker={st.fx.activeSlam.kicker}
              text={st.fx.activeSlam.text}
              sub={st.fx.activeSlam.sub}
              atFrame={st.fx.activeSlam.atFrame}
              frame={f}
              position={st.fx.activeSlam.pos}
              scale={st.fx.activeSlam.scale ?? 0.84}
              tone={st.fx.activeSlam.tone}
            />
          )}
        </>
      )}
      <CutawayStage
        active={st.isCutaway}
        frame={f}
        atFrame={SHOT_START.cutaway_loophole}
        callout={cutCallout}
        sublabel={cutSub}
        arrows={true}
        accentColor="#e5a93c"
        ringColor="#4db6c8"
        position={[0, 1.38, -0.55]}
        scale={1.02}
      >
        <CutawayLoopholeProps stage={st.fx.cutawayStage} f={f} />
      </CutawayStage>
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
