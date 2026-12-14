// SOLIDS for the checkers — 05_bank_contract
import {bankSolids} from './bankData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...bankSolids()];
export const LOGIC_SOLIDS: Box[] = bankSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
