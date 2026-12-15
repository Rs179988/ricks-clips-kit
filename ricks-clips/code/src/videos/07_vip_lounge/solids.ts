// SOLIDS for automated gates — 07_vip_lounge (zero waivers).
import {loungeSolids, type Box} from "./loungeData";

export const SOLIDS: Box[] = loungeSolids();
export const LOGIC_SOLIDS: Box[] = loungeSolids();
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
