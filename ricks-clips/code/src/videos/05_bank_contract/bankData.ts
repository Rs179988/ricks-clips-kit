// Pure layout & solid bounds for 05_bank_contract (Dmitry Agarkov vs Bank, Voronezh 2008-2013).
// All exterior zones stay inside x in [-38, +22] for full directional sun shadows;
// shared practical-lit interior sits at x = 34..43 (switching cleanly between home / bank / court).

export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];

// Zone 1: Voronezh Street & Apartment Porch (2008)
export const HOME_EXT = {x0: -36, x1: -24, h: 6.2};
export const MAILBOX: V3 = [-27.6, 0, 1.95];
export const CAL_EXT: V3 = [-33.2, 2.25, 0.14];

// Zone 2: Giant Neoclassical Bank Exterior
export const BANK_EXT = {x0: -18, x1: -6, h: 7.8};

// Zone 3: Hero Contract & 3-Clause Plaza Arena
export const ARENA = {x0: 1, x1: 18};
export const CONTRACT_BOARD: V3 = [9.5, 0, 0.2];
export const CLAUSE_1: V3 = [6.0, 2.35, 0.65];
export const CLAUSE_2: V3 = [9.5, 2.65, 0.65];
export const CLAUSE_3: V3 = [13.0, 2.35, 0.65];

// Zone 4: Practical-Lit Interior (Home Study / Bank Office / Voronezh Courtroom)
export const INT = {x0: 34, x1: 43, z1: 8.5, h: 4.6};
export const DESK: V3 = [38.5, 0, 2.45];
export const DESK_W = 2.4;
export const DESK_D = 0.9;
export const DESK_H = 0.85;
export const CAL_INT: V3 = [41.2, 2.3, 0.08];

export const TREES: V3[] = [
  [-37.5, 0, -1.6],
  [-21.2, 0, -1.8],
  [-3.2, 0, -2.0],
  [19.2, 0, -2.2],
];

export function bankSolids(): Box[] {
  const o: Box[] = [];
  o.push([HOME_EXT.x0, HOME_EXT.x1, 0, HOME_EXT.h, -6, 0.05, 'bldg russian home']);
  o.push([MAILBOX[0] - 0.35, MAILBOX[0] + 0.35, 0, 1.35, MAILBOX[2] - 0.25, MAILBOX[2] + 0.25, 'mailbox']);
  o.push([BANK_EXT.x0, BANK_EXT.x1, 0, BANK_EXT.h, -6, 0.05, 'bldg GRAND BANK']);
  o.push([CONTRACT_BOARD[0] - 1.55, CONTRACT_BOARD[0] + 1.55, 0, 3.35, CONTRACT_BOARD[2] - 0.2, CONTRACT_BOARD[2] + 0.2, 'contract easel']);
  o.push([INT.x0 - 0.2, INT.x1, 0, INT.h, -0.4, 0, 'int back wall']);
  o.push([INT.x0 - 0.2, INT.x0, 0, INT.h, -0.4, INT.z1, 'int left wall']);
  o.push([INT.x1, INT.x1 + 0.2, 0, INT.h, -0.4, INT.z1, 'int right wall']);
  o.push([DESK[0] - DESK_W / 2, DESK[0] + DESK_W / 2, 0, DESK_H, DESK[2] - DESK_D / 2, DESK[2] + DESK_D / 2, 'desk']);
  for (const t of TREES) {
    o.push([t[0] - 0.3, t[0] + 0.3, 0, 6, t[2] - 0.3, t[2] + 0.3, 'tree']);
  }
  return o;
}
