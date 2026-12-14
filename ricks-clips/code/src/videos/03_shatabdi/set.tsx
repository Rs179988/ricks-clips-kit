// SET — 03_shatabdi: custom Punjab Field, Chaupal, District Court, Courtroom/Railway Office, and Ludhiana Junction + Swarna Shatabdi Express.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {ShatabdiWorld, ShatabdiProps} from './shatabdiSet';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '03_shatabdi/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => (
  <>
    <ShatabdiWorld tod={tod} />
    <ShatabdiProps fx={st.fx} f={f} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
