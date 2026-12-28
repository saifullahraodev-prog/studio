// Grampsake Short #6 "The Luggage Tag": the owner's song "Amour plastique" (VIDEOCLUB) from 1:43.503, 115.9 BPM.
// 1 unit = half a bar = 2 beats. Song sections (relative): verse 0-14.5, chorus 14.5-31.1, fill 31.1, quiet 39.3, lift 47.6, end 53.83.
export const FPS = 60;
export const BEAT = 0.5176;
export const HB = 2 * BEAT;
export const SONG_AT = 103.503;
export const UNITS = [2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2];
export const DUR_S = UNITS.map((u) => u * HB);
export const STARTS = DUR_S.reduce<number[]>((a, d, i) => [...a, i ? a[i - 1] + DUR_S[i - 1] : 0], []);
export const TOTAL_S = DUR_S.reduce((a, b) => a + b, 0);
export const CHORUS_I = 7, FILL_I = 17, QUIET_I = 21, LIFT_I = 25;
