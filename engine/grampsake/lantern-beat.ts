// Grampsake Short #9 "The Storm Lantern" (videos/2027-01-04-gs-storm-lantern/script.md): the owner's song
// "Zericxxn, vultury - MALEMO (Slowed)". Measured 2026-12-31: 98.00 BPM (beat 0.6122 s), first beat 0.020 s; the strong hit of every
// bar falls on its 2nd beat (song beats 1, 5, 9 ... = Short beats 1, 5, 9 ...). Song sections (song beat numbers):
//   0-47 groove | 48-63 breakdown (bass out) | 64 DROP, 64-111 groove | 112-119 quiet breakdown | 120-127 build | 128 one-beat gap | 129 SLAM, groove | 158+ outro.
// The cut, one splice on a bar line (groove -> breakdown, exactly like the song's own change at beat 111 -> 112):
//   Short beats 0-51  = song beats 32-83   (song 0:19.61-0:51.45)
//   Short beats 52-93 = song beats 112-153 (song 1:08.59-1:34.31, faded over the last beat)
// So: the choice sits in the breakdown, Rosie's kick lands on the DROP (Short beat 32), the flame dies in the quiet breakdown,
// the children shout through the build, "HERE!" falls in the one-beat gap (Short beat 68) and the beat slams back as he rows to her (69).
// 1 unit = 1 beat. 33 shots.
export const FPS = 60;
export const BPM = 98.0;
export const BEAT = 60 / BPM;
export const HB = BEAT;
export const SONG_T0 = 0.02;                       // song time of song beat 0
export const SEGMENTS: [number, number, number][] = [ // [short beat from, song beat from, number of beats]
  [0, 32, 52], [52, 112, 42]];
export const songTime = (shortBeat: number) => { const s = shortBeat < 52 ? SEGMENTS[0] : SEGMENTS[1]; return SONG_T0 + (s[1] + shortBeat - s[0]) * BEAT; };
export const UNITS = [
  /* hook, today */ 3, 3,
  /* montage A, the flood (1962) */ 2, 1.5, 1.5, 2, 2, 1,
  /* the choice: breakdown; the kick lands on the drop (shot 7 starts at beat 28, shove at beat 32) */ 3, 5, 4, 6, 4,
  /* montage B, the rescue: groove */ 2, 2, 1.5, 1.5, 2, 2, 3,
  /* the light goes out: quiet breakdown, build, one-beat gap ("HERE!") */ 3, 2, 3, 4, 4, 1,
  /* SLAM: rowing to her voice, dawn */ 3, 4, 4, 2,
  /* today */ 3, 5, 3];
export const DUR_S = UNITS.map((u) => u * HB);
export const STARTS = DUR_S.reduce<number[]>((a, d, i) => [...a, i ? a[i - 1] + DUR_S[i - 1] : 0], []);
export const TOTAL_S = DUR_S.reduce((a, b) => a + b, 0);
// section starts (shot indices, 0-based)
export const FLOOD_I = 2, CHOICE_I = 8, KICK_I = 11, RESCUE_I = 13, OUT_I = 20, GAP_I = 25, DAWN_I = 26, TODAY_I = 30;
export const DROP_B = 32, GAP_B = 68, SLAM_B = 69;   // Short beats of the drop, the gap and the slam
export const PART = (i: number) => (i >= TODAY_I ? "TODAY" : i >= DAWN_I ? "SLAM / DAWN" : i >= GAP_I ? "GAP" : i >= OUT_I ? "LIGHT OUT" : i >= RESCUE_I ? "DROP / RESCUE" : i >= CHOICE_I ? "BREAKDOWN" : "GROOVE");
