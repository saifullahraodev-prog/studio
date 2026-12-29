// Grampsake Short #7 "The Victory Cup": the owner's song "smezir_2 (Slowed)" (ilyhiryu), cut 0:03.028-0:59.24 (47 units; shots 1, 2 and 26 have 3 so the kid's and Grandpa's lines fit).
// Measured 2026-12-29: 100.35 BPM (beat 0.598 s, bar 2.39 s). Filtered build to the drop at song 0:19.77 (Short 0:16.74);
// full energy after that. The bomb lands at Short 0:43.06: the music cuts to silence, comes back muffled at 0:47.8.
// 1 unit = half a bar = 2 beats = 1.196 s.
export const FPS = 60;
export const BEAT = 60 / 100.35;
export const HB = 2 * BEAT;
export const SONG_AT = 3.028;
export const UNITS = [3, 3, 2, 1, 2, 1, 2, /* drop */ 1, 1, 2, 1, 1, 2, 2, 2, 2, /* drone */ 2, 2, 2, 1, 1, /* bomb */ 2, 2, 2, 2, 3];
export const DUR_S = UNITS.map((u) => u * HB);
export const STARTS = DUR_S.reduce<number[]>((a, d, i) => [...a, i ? a[i - 1] + DUR_S[i - 1] : 0], []);
export const TOTAL_S = DUR_S.reduce((a, b) => a + b, 0);
export const DROP_I = 7, DRONE_I = 16, BOMB_I = 21, BACK_I = 23;
export const DROP_S = STARTS[DROP_I], BOMB_S = STARTS[BOMB_I], BACK_S = STARTS[BACK_I];
