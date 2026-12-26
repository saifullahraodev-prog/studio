// Grampsake Short #1 timing: every cut sits on the music grid of "ELECTROSOULS" (HARDX, NX!ZE, HRXSTAL), measured 2026-12-26:
// 127.95 ~ 128 BPM, beat 0.469 s, bar 1.875 s. Track offset 5.68 s = a downbeat 18 bars before the drop (track 39.43 s),
// so in the Short: build 0-24.4 s, the song's near-silent break 24.4-33.75 s, the drop at 33.75 s.
// The song itself is NOT in our render (commercial track): the owner adds it in YouTube's Shorts editor from 0:05.7.
export const FPS = 60;
export const TRACK_OFFSET = 5.68;
export const HB = 0.9375; // half a bar, seconds
// beat lengths in half bars (sum 60 = 56.25 s)
export const UNITS = [3, 2, 3, 2, 3, 4, 3, 3, 3, 3, 5, 2, 6, 4, 4, 3, 3, 4];
export const STARTS = UNITS.reduce<number[]>((a, u, i) => [...a, i ? a[i - 1] + UNITS[i - 1] * HB : 0], []);
export const DUR_S = UNITS.map((u) => u * HB);
export const TOTAL_S = UNITS.reduce((a, b) => a + b, 0) * HB;
export const DROP_S = 33.75, BREAK_S = 24.375;
