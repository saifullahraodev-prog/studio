// Grampsake Short #5 "The Harmonica" timing on the owner's track PULSE (music/PULSE.mp3), baked into the Short from song 0:00.
// Measured 2026-12-28: 145 BPM (beat 0.414 s), first beat 0.054 s, riser 12 bars, the bass drop at 19.918 s, bass cut-out at 53.64 s.
// 1 unit = half a bar = 2 beats = 0.8276 s. The first shot also carries the 0.054 s lead-in.
export const FPS = 60;
export const BEAT = 60 / 145;
export const HB = 2 * BEAT;
export const LEAD = 0.054;
export const UNITS = [2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, /* drop */ 2, 3, 2, 2, 2, 2, 2, 2, 4, 4, 6, 3, 2, 4.75];
export const DUR_S = UNITS.map((u, i) => u * HB + (i === 0 ? LEAD : 0));
export const STARTS = DUR_S.reduce<number[]>((a, d, i) => [...a, i ? a[i - 1] + DUR_S[i - 1] : 0], []);
export const TOTAL_S = DUR_S.reduce((a, b) => a + b, 0);
export const DROP_S = LEAD + 24 * HB; // 19.918
export const BREAK_S = DROP_S; // (no quiet break inside the Short: the riser is the tension)
export const TRACK_OFFSET = 0;
export const DROP_I = 17;
