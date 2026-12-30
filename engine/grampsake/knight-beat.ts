// Grampsake Short #8 "The Tin Knight": the owner's song "X-COOL! (Instrumental Ultra Slowed)", cut 0:20.204-0:55.38 (48 beats).
// Measured 2026-12-30: 81.88 BPM (beat 0.733 s). Full energy to song 0:31.6 (Short 0:11.4), energy drop, the bass falls out at
// song 0:34.3 (Short 0:14.1), near-silence song 0:36.5-0:37.0 (Short 0:16.3-0:16.8), the beat slams back at song 0:37.06 (Short 0:16.85).
// 1 unit = 1 beat.
export const FPS = 60;
export const BEAT = 60 / 81.88;
export const HB = BEAT;
export const SONG_AT = 20.204;
export const UNITS = [3, 3, /* 1968 */ 2, 2, 2, 2, 2, /* drop */ 2, 2, 2, 1, /* back */ 2, 2, 2, 3, 2, 2, /* today */ 3, 3, 3, 3];
export const DUR_S = UNITS.map((u) => u * HB);
export const STARTS = DUR_S.reduce<number[]>((a, d, i) => [...a, i ? a[i - 1] + DUR_S[i - 1] : 0], []);
export const TOTAL_S = DUR_S.reduce((a, b) => a + b, 0);
export const ACT_I = 2, DIP_I = 7, FALL_I = 10, BACK_I = 11, TODAY_I = 17;
export const BACK_S = STARTS[BACK_I];
