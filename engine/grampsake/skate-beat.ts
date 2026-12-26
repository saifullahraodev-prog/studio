// Grampsake Short #2 "The lake kept his skate" timing on the ELECTROSOULS grid (same song as Short #1, 128 BPM, bar 1.875 s).
// The owner adds the song in YouTube's Shorts editor from 0:15.1 (13 bars before the track's drop at 39.43 s), so in the Short:
// build 0-15.0 s, the song's near-silent break 15.0-24.4 s, the drop at 24.375 s ("PULL!").
export const FPS = 60;
export const TRACK_OFFSET = 15.06;
export const HB = 0.9375; // half a bar, seconds
export const BEAT = 0.46875;
// beat lengths in half bars (sum 51 = 47.8 s)
export const UNITS = [2, 3, 2, 2, 3, 2, 2, 3, 5, 2, 5, 3, 3, 4, 3, 4, 3];
export const STARTS = UNITS.reduce<number[]>((a, u, i) => [...a, i ? a[i - 1] + UNITS[i - 1] * HB : 0], []);
export const DUR_S = UNITS.map((u) => u * HB);
export const TOTAL_S = UNITS.reduce((a, b) => a + b, 0) * HB;
export const DROP_S = 24.375, BREAK_S = 15.0;
