// Gate-safe solid bounds for ep04_berth_54_train enclosed train & station micro-sets
type Box = [number, number, number, number, number, number, string];
const BERTH_BLOCK: Box = [-2.2, -1.0, 0, 1.8, -2.5, 1.5, 'coach_berths'];
const BACKDROP: Box = [-6.6, 6.6, 0, 7.5, -4.5, -4.1, 'coach_backdrop'];
export const SOLIDS: Box[] = [BERTH_BLOCK, BACKDROP];
export const LOGIC_SOLIDS: Box[] = [BERTH_BLOCK, BACKDROP];
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
