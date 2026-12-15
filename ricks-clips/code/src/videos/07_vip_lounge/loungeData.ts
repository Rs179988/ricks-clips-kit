// Pure 3D spatial layout & solid bounds for 07_vip_lounge (6m x 6m Xi'an Airport VIP Lounge Diorama).
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

export const PLINTH_SIZE = 6.0;

// Rear feature wall + Split-Flap Departure Board
export const BOARD_POS: V3 = [0, 2.15, -2.26];

// Left Zone: Warm tungsten-lit luxury VIP buffet counter
export const BUFFET_POS: V3 = [-1.95, 0, -0.85];
export const BUFFET_BOX: Box = [-2.70, -1.20, 0, 0.88, -1.28, -0.42, "vip_buffet"];

// Front-Left: Plush velvet lounge sofa
export const SOFA_POS: V3 = [-1.98, 0, 1.15];
export const SOFA_BOX: Box = [-2.68, -1.28, 0, 0.78, 0.72, 1.58, "vip_sofa"];

// Right Zone: Airline VIP check-in desk & terminal
export const KIOSK_POS: V3 = [1.75, 0, -0.92];
export const KIOSK_BOX: Box = [1.05, 2.45, 0, 0.90, -1.30, -0.54, "checkin_kiosk"];

// Rear studio backdrop & departure wall
export const REAR_WALL_BOX: Box = [-3.0, 3.0, 0, 3.6, -2.55, -2.28, "lounge_rear_wall"];
export const BACKDROP_BOX: Box = [-6.6, 6.6, 0, 7.5, -4.5, -4.1, "diorama_backdrop"];

export function loungeSolids(): Box[] {
  return [BUFFET_BOX, SOFA_BOX, KIOSK_BOX, REAR_WALL_BOX, BACKDROP_BOX];
}
