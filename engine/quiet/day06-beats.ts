// Day 6 · TREADMILL · the shot plan as SceneBeats (owner approved 2026-12-16). Check: node tools/beats-check.mjs engine/quiet/day06-beats.ts
// Three stacked lanes, side view: OBSESSION (white, top), DISCIPLINE (light gray, middle), MOTIVATION (dark gray, bottom).
// The three runners are the cast, not a background crowd. Hard cuts at 5, 14 and 24 s; beats 4 and 6 continue the shot before them.
import type { SceneBeat } from "./beats";

const HEAT = "#ff7a2e";

export const BEATS: SceneBeat[] = [
  { id: "the-burst", seconds: 5, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, propFocus: "MOTIVATION sprinting ahead, its counter racing", audioNote: "three belts whir up, ELECTROSOULS build" },
  { id: "fade-and-hold", seconds: 9, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "MOTIVATION's counter freezing at 2.4 while DISCIPLINE's keeps ticking", audioNote: "his belt winds down, pitch drops" },
  { id: "the-toll", seconds: 5, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, accentColor: HEAT, propFocus: "OBSESSION's shoes: strain marks, wobbling stride", audioNote: "ragged breath, scuffing shoe, music thins" },
  { id: "toll-wide", seconds: 5, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: HEAT, propFocus: "DISCIPLINE steady, MOTIVATION sitting on his deck", audioNote: "belt hum, breath" },
  { id: "collapse", seconds: 6, framing: "CU", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 24, key: true, accentColor: HEAT, propFocus: "his legs give out; he drags himself on the moving belt", audioNote: "half a second of silence, the thud, only the belt and his breath" },
  { id: "payoff", seconds: 6, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: HEAT, propFocus: "the three counters; OBSESSION still crawling, highest miles", audioNote: "music returns and resolves" },
];
