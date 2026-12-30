// Grampsake Short #8 "The Tin Knight" v2 (script-v2.md): the owner's song "X-COOL! (Instrumental Ultra Slowed)", cut 0:20.204-1:18.83 (80 beats, 58.6 s).
// Measured 2026-12-30: 81.88 BPM (beat 0.733 s). Full energy to Short 0:11.4 (beat 15.6), dip, near-silence beats 22.4-23,
// the beat slams back at beat 23 (Short 0:16.85); second near-silence beats 52.6-57.7 (Short 0:38.5-0:42.3), back at beat 58 (Short 0:42.5).
// 1 unit = 1 beat. 39 shots (montage micro-beats are their own shots).
export const FPS = 60;
export const BEAT = 60 / 81.88;
export const HB = BEAT;
export const SONG_AT = 20.204;
export const UNITS = [
  /* hook */ 3, 3,
  /* montage A 1968 street */ 1, 1, 1, 1,
  /* montage B inside */ 1, 1, 2, 1, 1,
  /* dip: street, gift, 40 years later, the coil */ 2, 2.5, 2, 0.5,
  /* SLAM BACK, montage C */ 1, 1, 1, 1,
  /* door, down */ 3, 2,
  /* montage D the call */ 1.5, 1, 1, 1.5,
  /* rescue */ 3, 4, 4, 4.5,
  /* silence: recognition */ 2.5, 3,
  /* back: out */ 3, 3, 3,
  /* today */ 3, 2, 3, 3, 2];
export const DUR_S = UNITS.map((u) => u * HB);
export const STARTS = DUR_S.reduce<number[]>((a, d, i) => [...a, i ? a[i - 1] + DUR_S[i - 1] : 0], []);
export const TOTAL_S = DUR_S.reduce((a, b) => a + b, 0);
// section starts (shot indices, 0-based)
export const ACT_I = 2, DIP_I = 11, COIL_I = 14, BACK_I = 15, SIL_I = 29, OUT_I = 31, TODAY_I = 34;
export const BACK_S = STARTS[BACK_I];
// short labels for the storyboard strip
export const PART = (i: number) => (i >= TODAY_I ? "TODAY" : i >= OUT_I ? "BEAT BACK" : i >= SIL_I ? "SILENCE" : i >= BACK_I ? "SLAM BACK" : i >= COIL_I ? "NEAR-SILENCE" : i >= DIP_I ? "DIP" : "FULL");
