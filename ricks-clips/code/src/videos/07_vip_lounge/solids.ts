// 07_vip_lounge v2.1 solids: 360° enclosed VIP lounge bounds (desk, sofa, buffet, walls).
type Box = [number, number, number, number, number, number, string];
const DESK: Box = [-1.4, 1.4, 0, 1.05, -2.25, -1.35, 'vip_checkin_desk'];
const SOFA: Box = [1.55, 3.35, 0, 0.92, -0.45, 0.95, 'vip_luxury_sofa'];
const BUFFET: Box = [-3.65, -1.75, 0, 0.95, -0.65, 1.15, 'vip_noodle_buffet'];
const BACK_WALL: Box = [-9.0, 9.0, 0, 6.5, -6.2, -5.85, 'lounge_back_wall'];

export const SOLIDS: Box[] = [DESK, SOFA, BUFFET, BACK_WALL];
export const LOGIC_SOLIDS: Box[] = [DESK, SOFA, BUFFET, BACK_WALL];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
