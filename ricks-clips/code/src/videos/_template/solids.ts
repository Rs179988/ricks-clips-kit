// TEMPLATE solids for the checkers + gate waivers (custom 6m x 6m Dastavez-Noir tabletop diorama).
type Box = [number, number, number, number, number, number, string];
const DESK: Box = [-0.85, 0.85, 0, 0.92, -1.05, -0.25, 'diorama_desk'];
const BACKDROP: Box = [-6.6, 6.6, 0, 7.5, -4.5, -4.1, 'diorama_backdrop'];
export const SOLIDS: Box[] = [DESK, BACKDROP];
export const LOGIC_SOLIDS: Box[] = [DESK, BACKDROP];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
