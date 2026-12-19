// v5.0 solids for 14_nestle_vape_fire checkers + zero gate waivers.
type Box = [number, number, number, number, number, number, string];
const DESK: Box = [-0.95, 0.95, 0, 0.95, -1.1, -0.25, 'tribunal_desk'];
const BACKDROP: Box = [-6.8, 6.8, 0, 7.6, -4.6, -4.1, 'hall_backdrop'];
export const SOLIDS: Box[] = [DESK, BACKDROP];
export const LOGIC_SOLIDS: Box[] = [DESK, BACKDROP];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
