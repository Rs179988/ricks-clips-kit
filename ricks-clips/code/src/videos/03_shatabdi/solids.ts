// SOLIDS for the checkers — 03_shatabdi (Sampuran Singh / Ludhiana Shatabdi Express)
import {shatabdiSolids} from './shatabdiData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...shatabdiSolids()];
export const LOGIC_SOLIDS: Box[] = shatabdiSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
