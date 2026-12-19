// TEMPLATE timeline demonstrating SPEAKER_SPANS + 3-act v3.0 structure.
// Generated for real stories by src/engine/tools/timeline.py.
export const FPS = 30;
export const OLD_TOTAL = 180;
export const WORDS: [string, number, number][] = [
  ['This', 0.2, 0.5], ['file', 0.5, 0.8], ['proves', 0.8, 1.15], ['it.', 1.15, 1.55],
  ['Staff', 1.65, 2.0], ['snaps', 2.0, 2.25], ['back,', 2.25, 2.48],
  ['Prove', 2.55, 2.88], ['it', 2.88, 3.15], ['right', 3.15, 3.52], ['now!', 3.52, 3.95],
  ['Fifteen', 4.15, 4.55], ['versus', 4.55, 5.05], ['sixteen.', 5.05, 5.65],
];
export const CAPS: [number, number][] = [
  [0, 1], [2, 3], [4, 6],
  [7, 8], [9, 10],
  [11, 12], [13, 13],
];
export const CAP_SPEAKERS: (number | null)[] = [null, null, null, 0, 0, null, null];
export const SPEAKER_SPANS: {who: string; role?: 'protag' | 'antag' | 'other'; label?: string; startFrame: number; endFrame: number}[] = [
  {who: 'staff', role: 'antag', label: 'STAFF', startFrame: 77, endFrame: 118},
];
export const SHOT_START: Record<string, number> = {intro: 0, quote: 75, ending: 120};
export const SHOT_REAL: Record<string, number> = {intro: 0, quote: 2.5, ending: 4.0};
export const WORDS_REAL = WORDS;
export const END_REAL = 6.0;
export const VOICE_END = 6.0;
export const WARP: [number, number][] = [[0, 0], [6.0, 6.0]];
export const warp = (t: number) => t;
