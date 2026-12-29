// Day 15 · TWO DOG TAGS · the shot table as SceneBeats (same order + timing as Day15_Pack_v1.md, beat grid 111.77 BPM).
// Check: node tools/beats-check.mjs engine/quiet/day15-beats.ts
import type { SceneBeat } from "./beats";

const RED = "#e0262f", FIRE = "#ff8a3c", BAR = 2.147268;

export const BEATS: SceneBeat[] = [
  { id: "hook-tags", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, accentColor: RED, propFocus: "the two tags lifted off his chest, the red thread", audioNote: "music build-up, tag clinks on the beat" },
  { id: "kitchen-cups", seconds: 2 * BAR, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "two cups, the pour", audioNote: "cup set down, tea pour on the beats" },
  { id: "isnt-mine", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, accentColor: RED, propFocus: "he turns the tag: T. MILLER", audioNote: "build-up" },
  { id: "nineteen", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, accentColor: RED, propFocus: "the stamped letters, steam becomes smoke", audioNote: "riser to the drop, white-out" },
  { id: "ramp-drop", seconds: BAR, framing: "MED", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 0, actions: 2, accentColor: FIRE, propFocus: "the ramp slams down, two soldiers", audioNote: "the drop, ramp slam, spray" },
  { id: "surf", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", accentColor: FIRE, propFocus: "wading through the surf", audioNote: "splash on every beat, gunfire" },
  { id: "near-miss", seconds: BAR, framing: "WIDE", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 0, actions: 2, accentColor: FIRE, propFocus: "sand column, both dive", audioNote: "explosion on b1" },
  { id: "stay-behind", seconds: BAR, framing: "CU", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", key: true, accentColor: RED, propFocus: "Tommy taps his tag: STAY BEHIND ME!", audioNote: "heavy" },
  { id: "sprint", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", propFocus: "sprint up the beach, camera tracks", audioNote: "heavy, footfalls" },
  { id: "hit", seconds: BAR, framing: "MED", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 0, actions: 2, accentColor: RED, propFocus: "Grandpa hit in the leg, slow-mo fall", audioNote: "impact, muffle" },
  { id: "low-pov", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", propFocus: "Tommy turns back for him", audioNote: "heavy" },
  { id: "drag", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "HEAVY_LOAD", accentColor: FIRE, propFocus: "dragged by the collar, furrow in the sand", audioNote: "a heavy pull on every beat" },
  { id: "blast-close", seconds: BAR, framing: "WIDE", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 0, actions: 2, accentColor: FIRE, propFocus: "flash, both thrown", audioNote: "explosion on b1" },
  { id: "to-crater", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "HEAVY_LOAD", accentColor: FIRE, propFocus: "over the crater lip", audioNote: "heavy" },
  { id: "cover", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "grabs his sleeve, shakes his head", audioNote: "heavy" },
  { id: "swap", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, accentColor: RED, propFocus: "the tag pressed into his fist: Give it back to me later.", audioNote: "heavy" },
  { id: "goes-back", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", propFocus: "Tommy runs into the smoke", audioNote: "heavy" },
  { id: "tommy-blast", seconds: BAR, framing: "CU", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 0, key: true, accentColor: FIRE, propFocus: "TOMMY!!", audioNote: "biggest explosion" },
  { id: "fist", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, accentColor: RED, propFocus: "the red-thread tag shaking in his fist", audioNote: "heavy, ending" },
  { id: "kitchen-now", seconds: BAR, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: RED, propFocus: "the hand opens on the tag, cup to the empty chair", audioNote: "music falls away" },
  { id: "still-waiting", seconds: 55 - 51.535, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: RED, propFocus: "chair pulled out, two cups steam", audioNote: "soft, fade" },
];
