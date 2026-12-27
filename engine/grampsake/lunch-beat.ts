// Grampsake Short #4 "Two Sandwiches" timing: the same ELECTROSOULS grid and song start (0:15.1) as Shorts #2-#3.
// build 0-15.0 s (16 half bars), quiet 15.0-24.375 s (10), drop 24.375-47.8 s (25). 1 unit = half a bar = 0.9375 s.
export { FPS, TRACK_OFFSET, HB, BEAT, DROP_S, BREAK_S } from "./skate-beat";
import { HB } from "./skate-beat";
export const UNITS = [2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, /* quiet */ 2, 2, 2, 2, 2, /* drop */ 2, 3, 1, 1, 1, 1, 3, 3, 4, 2, 1, 3];
export const STARTS = UNITS.reduce<number[]>((a, u, i) => [...a, i ? a[i - 1] + UNITS[i - 1] * HB : 0], []);
export const DUR_S = UNITS.map((u) => u * HB);
export const TOTAL_S = UNITS.reduce((a, b) => a + b, 0) * HB;
