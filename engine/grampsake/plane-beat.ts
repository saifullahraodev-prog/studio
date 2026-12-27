// Grampsake Short #3 "The Paper Plane" timing: same ELECTROSOULS grid and song start (0:15.1) as Short #2, cut finer for montages.
// build 0-15.0 s (16 half bars), the song's quiet break 15.0-24.375 s (10), the drop 24.375-47.8 s (25). 1 unit = half a bar = 0.9375 s.
export { FPS, TRACK_OFFSET, HB, BEAT, DROP_S, BREAK_S } from "./skate-beat";
import { HB } from "./skate-beat";
export const UNITS = [2, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, /* quiet */ 2, 1, 1, 2, 1, 1, 2, /* drop */ 2, 1, 2, 1, 2, 1, 1, 1, 2, 2, 3, 2, 2, 3];
export const STARTS = UNITS.reduce<number[]>((a, u, i) => [...a, i ? a[i - 1] + UNITS[i - 1] * HB : 0], []);
export const DUR_S = UNITS.map((u) => u * HB);
export const TOTAL_S = UNITS.reduce((a, b) => a + b, 0) * HB;
