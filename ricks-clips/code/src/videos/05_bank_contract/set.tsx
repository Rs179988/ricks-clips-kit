// SET — 05_bank_contract: Voronezh Street, Grand Bank, Hero Contract Arena, and Home/Bank/Court Interior.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {BankWorld, BankProps} from './bankSet';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_bank_contract/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({f, st, tod}) => (
  <>
    <BankWorld tod={tod} />
    <BankProps fx={st.fx} f={f} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
