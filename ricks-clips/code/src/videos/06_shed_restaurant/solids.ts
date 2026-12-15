// 06_shed_restaurant solids: 6m x 6m South London backyard shed diorama bounds for automated gates.
type Box = [number, number, number, number, number, number, string];
const SHED: Box = [-1.15, 1.15, 0, 2.25, -2.25, -1.10, 'garden_shed'];
const TABLE: Box = [-0.82, 0.82, 0, 0.90, -0.96, -0.22, 'center_table'];
const BACKDROP: Box = [-6.6, 6.6, 0, 7.5, -4.5, -4.1, 'diorama_backdrop'];

export const SOLIDS: Box[] = [SHED, TABLE, BACKDROP];
export const LOGIC_SOLIDS: Box[] = [SHED, TABLE, BACKDROP];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
