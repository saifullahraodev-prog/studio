// Grampsake Short #4 "Two Sandwiches" timing on the ELECTROSOULS grid (128 BPM, 1 unit = half a bar = 0.9375 s).
// v3 (owner 2026-12-30: voices + the song baked in): shots 1 and 2 got one more unit each so the kid's question and Grandpa's answer
// fit, so the song now starts one bar earlier, at 0:13.185 (was 0:15.06): build 0-16.875 s, the song's quiet break 16.875-26.25 s,
// the drop at 26.25 s on "HALF IS ENOUGH." (the track's drop at 39.43 s). 53 units = 49.7 s.
export { FPS, HB, BEAT } from "./skate-beat";
import { HB } from "./skate-beat";
export const TRACK_OFFSET = 15.06 - 2 * HB;
export const UNITS = [3, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, /* quiet */ 2, 2, 2, 2, 2, /* drop */ 2, 3, 1, 1, 1, 1, 3, 3, 4, 2, 1, 3];
export const STARTS = UNITS.reduce<number[]>((a, u, i) => [...a, i ? a[i - 1] + UNITS[i - 1] * HB : 0], []);
export const DUR_S = UNITS.map((u) => u * HB);
export const TOTAL_S = UNITS.reduce((a, b) => a + b, 0) * HB;
export const BREAK_S = STARTS[13], DROP_S = STARTS[18];
