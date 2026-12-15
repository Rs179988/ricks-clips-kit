// 06_shed_restaurant v2.1 solids: 360° South London backyard shed & table bounds for automated gates.
type Box = [number, number, number, number, number, number, string];
const SHED: Box = [-1.25, 1.25, 0, 2.35, -2.85, -1.65, 'garden_shed'];
const TABLE: Box = [-0.95, 0.95, 0, 0.95, -1.05, -0.15, 'backyard_table'];
const MICRO: Box = [-2.65, -1.65, 0, 1.15, -1.75, -0.95, 'backstage_microwave'];
const FENCE: Box = [-7.0, 7.0, 0, 2.8, -5.7, -5.3, 'backyard_fence'];

export const SOLIDS: Box[] = [SHED, TABLE, MICRO, FENCE];
export const LOGIC_SOLIDS: Box[] = [SHED, TABLE, MICRO, FENCE];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
