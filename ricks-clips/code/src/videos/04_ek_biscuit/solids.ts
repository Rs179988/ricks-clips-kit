// SOLIDS for the checkers - "04_ek_biscuit" (Azamgarh/Chennai India kit) + zero waivers.
import {indiaSolids} from '../../engine/kits/india/indiaData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...indiaSolids()];
export const LOGIC_SOLIDS: Box[] = indiaSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
