// Pure layout & solid bounds for 03_shatabdi (Sampuran Singh — Ludhiana, 2007-2017).
// No Three/React imports: shared by shatabdiSet.tsx, solids.ts, stage.ts, takes.ts, and look.ts.
// World zones (all exterior sets inside x in [-40, +30] so directional shadows cover every shot):
//   Field (Katana Gaon):   x = -40..-26  (z = -5..9)
//   Chaupal Street:        x = -24..-14  (z = -6..9)
//   District Court Ext.:   x = -12..-2   (z = -6..9)
//   Ludhiana Junction:     x = 4..28     (platform y=0 at z=0..8; track bed z=-4.2..-0.2; Shatabdi at z=-2.1)
//   Interior (Court/Rail): x = 34..43    (z = 0..8.5, shared practical-lit interior)

export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string]; // x0,x1,y0,y1,z0,z1,name

// Zone 1: Katana Village Field
export const FIELD = {x0: -40, x1: -26, z0: -5, z1: 9};
export const HUT: V3 = [-37.5, 0, -2.0];
export const STONE: V3 = [-34.6, 0, 2.0];
export const MILESTONE: V3 = [-29.2, 0, 2.5];
export const ACQ_BOARD: V3 = [-31.8, 0, 0.8];
export const MONEY_L: V3 = [-36.4, 0, 2.2];
export const MONEY_R: V3 = [-31.6, 0, 2.2];
export const CAL_FIELD: V3 = [-35.6, 2.05, -0.35];

// Zone 2: Chaupal & Chai Street
export const CHAUPAL_SHOPS = [
  {x0: -24, x1: -19.2, h: 4.1, wall: '#e9c27a', trim: '#f6eedc', door: -21.6, sign: 'KISAN SEVA', signBg: '#2f6f73', signFg: '#fbf3e0', awn: '#2f6f73'},
  {x0: -19.2, x1: -14.2, h: 3.9, wall: '#a9cfae', trim: '#f4ead6', door: -16.8, sign: 'CHAI DHABA', signBg: '#b2391f', signFg: '#fbf3e0', awn: '#c8432a'},
];
export const BENCH: V3 = [-16.6, 0, 1.35];

// Zone 3: District Court Exterior
export const COURT_EXT = {x0: -12, x1: -2, h: 7.4};
export const CAL_COURT: V3 = [-3.3, 2.45, 0.14];

// Zone 4: Ludhiana Junction Platform & Swarna Shatabdi Express
export const PLAT = {x0: 4, x1: 28, z0: 0, z1: 8.5};
export const TRACK_Z = -2.1;
export const TRAIN_STOP_X = 16.0; // locomotive front around x=20.6, body spans x=11.4..20.6, coaches extend to x=-8..+11
export const STATION_BOARD: V3 = [10.4, 0, 0.45]; // iconic yellow LUDHIANA JUNCTION board on platform edge left of action
export const STATION_CLOCK: V3 = [17.5, 3.65, -0.35];

// Zone 5: Interior (Courtroom / Railway Office)
export const INT = {x0: 34, x1: 43, z1: 8.5, h: 4.5};
export const DESK: V3 = [38.5, 0, 2.4]; // main judge bench / railway desk
export const DESK_W = 2.4;
export const DESK_D = 0.9;
export const DESK_H = 0.85;
export const CAL_INT: V3 = [41.2, 2.25, 0.08];
export const FAN_INT: V3 = [38.5, 3.75, 2.5];

export const TREES: V3[] = [
  [-39.2, 0, 1.8],
  [-26.6, 0, -2.6],
  [-13.0, 0, -1.6],
  [-0.8, 0, -2.0],
  [3.0, 0, -4.8],
  [28.8, 0, -4.5],
];

export function shatabdiSolids(): Box[] {
  const o: Box[] = [];
  // Field
  o.push([HUT[0] - 1.7, HUT[0] + 1.7, 0, 3.1, HUT[2] - 1.5, HUT[2] + 1.5, 'hut']);
  o.push([STONE[0] - 0.25, STONE[0] + 0.25, 0, 0.72, STONE[2] - 0.16, STONE[2] + 0.16, 'stone']);
  o.push([MILESTONE[0] - 0.3, MILESTONE[0] + 0.3, 0, 0.96, MILESTONE[2] - 0.18, MILESTONE[2] + 0.18, 'milestone']);
  // Chaupal shops
  for (const s of CHAUPAL_SHOPS) {
    o.push([s.x0, s.x1, 0, s.h, -6, 0.05, 'bldg ' + s.sign]);
  }
  // District Court exterior
  o.push([COURT_EXT.x0, COURT_EXT.x1, 0, COURT_EXT.h, -6, 0.05, 'bldg DISTRICT COURT']);
  // Station back wall across tracks & yellow board
  o.push([PLAT.x0, PLAT.x1, 0, 5.2, -5.8, -5.2, 'station back wall']);
  o.push([STATION_BOARD[0] - 1.45, STATION_BOARD[0] + 1.45, 0, 2.35, STATION_BOARD[2] - 0.12, STATION_BOARD[2] + 0.12, 'station board']);
  // Interior room walls & desk
  o.push([INT.x0 - 0.2, INT.x1, 0, INT.h, -0.4, 0, 'interior back wall']);
  o.push([INT.x0 - 0.2, INT.x0, 0, INT.h, -0.4, INT.z1, 'interior left wall']);
  o.push([INT.x1, INT.x1 + 0.2, 0, INT.h, -0.4, INT.z1, 'interior right wall']);
  o.push([DESK[0] - DESK_W / 2, DESK[0] + DESK_W / 2, 0, DESK_H, DESK[2] - DESK_D / 2, DESK[2] + DESK_D / 2, 'desk']);
  // Trees
  for (const t of TREES) {
    o.push([t[0] - 0.3, t[0] + 0.3, 0, 6, t[2] - 0.3, t[2] + 0.3, 'tree']);
  }
  return o;
}
