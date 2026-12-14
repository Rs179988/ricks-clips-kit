// TEMPLATE set: Dastavez-Noir 6m diorama + dressed oak/brass counter + EvidenceSlam3D + CutawayStage diagram beat.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {DioramaPlinth, EvidenceSlam3D, CutawayStage} from '../../engine/diorama';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const SPH = new THREE.SphereGeometry(1, 16, 12);

const MAT_DESK_BODY = new THREE.MeshStandardMaterial({color: '#2e221b', roughness: 0.82, metalness: 0.06});
const MAT_DESK_TOP = new THREE.MeshStandardMaterial({color: '#734b2e', roughness: 0.62, metalness: 0.08});
const MAT_BRASS = new THREE.MeshStandardMaterial({color: '#cfa042', roughness: 0.34, metalness: 0.45});
const MAT_MANILA = new THREE.MeshStandardMaterial({color: '#dfbe7a', roughness: 0.82, metalness: 0.03});
const MAT_MANILA_ALT = new THREE.MeshStandardMaterial({color: '#ebd7a4', roughness: 0.84, metalness: 0.03});
const MAT_RIBBON = new THREE.MeshStandardMaterial({color: '#b82e28', roughness: 0.72, metalness: 0.05});
const MAT_LAMP_SHADE = new THREE.MeshStandardMaterial({color: '#1c6346', roughness: 0.42, metalness: 0.14});
const MAT_BULB = new THREE.MeshStandardMaterial({color: '#ffe8b0', emissive: '#ffbf60', emissiveIntensity: 1.6, roughness: 0.25});

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st}) => (
  <>
    <DioramaPlinth size={6.0} floorColor="#2a2f3a" trimColor="#c79546" backdropColor="#151922" />
    {!st.isCutaway && (
      <>
        <group position={[0, 0, -0.65]}>
          <mesh geometry={BOX} material={MAT_DESK_BODY} position={[0, 0.39, 0]} scale={[1.48, 0.78, 0.62]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_DESK_TOP} position={[0, 0.81, 0]} scale={[1.60, 0.06, 0.72]} castShadow receiveShadow />
          <mesh geometry={BOX} material={MAT_BRASS} position={[0, 0.775, 0]} scale={[1.62, 0.022, 0.74]} castShadow receiveShadow />

          <group position={[-0.44, 0.84, 0.08]}>
            <mesh geometry={BOX} material={MAT_MANILA} position={[0, 0.018, 0]} rotation={[0, 0.08, 0]} scale={[0.34, 0.034, 0.24]} castShadow receiveShadow />
            <mesh geometry={BOX} material={MAT_MANILA_ALT} position={[0.015, 0.052, -0.01]} rotation={[0, -0.14, 0]} scale={[0.33, 0.032, 0.23]} castShadow receiveShadow />
            <mesh geometry={BOX} material={MAT_MANILA} position={[-0.01, 0.084, 0.01]} rotation={[0, 0.22, 0]} scale={[0.31, 0.028, 0.22]} castShadow receiveShadow />
            <mesh geometry={BOX} material={MAT_RIBBON} position={[-0.01, 0.085, 0.01]} rotation={[0, 0.22, 0]} scale={[0.03, 0.034, 0.23]} />
          </group>

          <mesh geometry={CYL} material={MAT_RIBBON} position={[0.05, 0.895, 0.14]} scale={[0.048, 0.11, 0.048]} castShadow />
          <mesh geometry={CYL} material={MAT_BRASS} position={[0.05, 0.85, 0.14]} scale={[0.062, 0.022, 0.062]} castShadow />

          <group position={[0.50, 0.84, -0.02]}>
            <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.018, 0]} scale={[0.09, 0.034, 0.09]} castShadow />
            <mesh geometry={CYL} material={MAT_BRASS} position={[0, 0.14, -0.02]} rotation={[0.12, 0, 0]} scale={[0.016, 0.24, 0.016]} castShadow />
            <mesh geometry={CYL} material={MAT_LAMP_SHADE} position={[0, 0.25, 0.03]} rotation={[0.18, 0, Math.PI / 2]} scale={[0.072, 0.21, 0.072]} castShadow />
            <mesh geometry={SPH} material={MAT_BULB} position={[0, 0.215, 0.035]} scale={[0.024, 0.02, 0.024]} />
          </group>
        </group>

        <EvidenceSlam3D
          kicker="EXHIBIT #01"
          text="15 / 16"
          sub="DASTAVEZ-NOIR DIORAMA"
          atFrame={24}
          frame={f}
          position={[0, 1.66, -0.58]}
          scale={0.84}
          tone="gold"
        />
      </>
    )}

    <CutawayStage
      active={st.isCutaway}
      frame={f}
      atFrame={120}
      callout="15 vs 16"
      sublabel="SHORTFALL PROOF"
      arrows={true}
      position={[0, 1.35, -0.55]}
      scale={1.0}
    >
      <mesh geometry={CYL} material={MAT_MANILA} position={[-0.25, 0, 0]} scale={[0.24, 0.05, 0.24]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={CYL} material={MAT_BRASS} position={[0.25, 0, 0]} scale={[0.24, 0.05, 0.24]} rotation={[Math.PI / 2, 0, 0]} />
    </CutawayStage>
  </>
);
export const SetAfter: React.FC<P> = () => null;
