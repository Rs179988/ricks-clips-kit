// TEMPLATE set: Dastavez-Noir 6m x 6m modular tabletop diorama + EvidenceSlam3D (NO Azzamgarh/courtroom copy-pasting).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {DioramaPlinth, EvidenceSlam3D} from '../../engine/diorama';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 20);
const MAT_DESK = new THREE.MeshStandardMaterial({color: '#4f3b2c', roughness: 0.78, metalness: 0.05});
const MAT_FILE = new THREE.MeshStandardMaterial({color: '#e5a93c', roughness: 0.65, metalness: 0.08});
const MAT_STAMP = new THREE.MeshStandardMaterial({color: '#c4322a', roughness: 0.58, metalness: 0.1});

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f}) => (
  <>
    <DioramaPlinth size={6.0} floorColor="#2a2f3a" trimColor="#c79546" backdropColor="#151922" />
    {/* Story-specific desk prop on the diorama */}
    <group position={[0, 0, -0.65]}>
      <mesh geometry={BOX} material={MAT_DESK} position={[0, 0.42, 0]} scale={[1.55, 0.84, 0.68]} castShadow receiveShadow />
      <mesh geometry={BOX} material={MAT_FILE} position={[-0.35, 0.87, 0.06]} rotation={[0, 0.14, 0]} scale={[0.38, 0.05, 0.28]} castShadow />
      <mesh geometry={CYL} material={MAT_STAMP} position={[0.36, 0.90, 0.08]} scale={[0.06, 0.12, 0.06]} castShadow />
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
);
export const SetAfter: React.FC<P> = () => null;
