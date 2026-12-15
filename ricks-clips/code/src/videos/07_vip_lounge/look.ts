// LOOK — 07_vip_lounge: Dastavez-Noir 3-Act Lighting Moods (hook / struggle / climax), zero ink outlines.
import type {Tod} from "../../engine/look/look";

export const TOD: [number, Tod][] = [[0, "day"]];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.4, 0] as [number, number, number],
  lampPt: [0, 2.35, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const NOIR = true;

export const NOIR_MOOD: Record<string, "hook" | "struggle" | "climax"> = {
  hook: "hook",
  setup: "hook",
  lounge: "hook",
  trick: "hook",
  quote1: "hook",
  cutaway_loophole: "struggle",
  loop300: "struggle",
  caught: "struggle",
  quote2: "struggle",
  confront: "struggle",
  twist: "climax",
  quote3: "climax",
  settle: "climax",
  receipt: "climax",
};
