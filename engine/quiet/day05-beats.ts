// Day 5 · SCARS · the shot table written as SceneBeats (same order + timing as DAY05 in day05.tsx).
// Check: node tools/beats-check.mjs engine/quiet/day05-beats.ts
// Owner 2026-12-15: Day 5 stays as shipped (the checker flags 5 shots); the rules apply from Day 6 on.
import type { SceneBeat } from "./beats";

const FIRE = "#ff7a2e";

export const BEATS: SceneBeat[] = [
  { id: "hook", seconds: 5, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, propFocus: "the teen's line, Grandpa's face", audioNote: "clock tick, soft sob under the line, music low" },
  { id: "river-wide", seconds: 1.8, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", accentColor: FIRE, propFocus: "the burning village behind them", audioNote: "river flow, far fire" },
  { id: "river-grab", seconds: 2.2, framing: "CU", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 20, key: true, actions: 2, propFocus: "her hand at the waterline", accentColor: FIRE, audioNote: "splash under, splash on the grab, splash out" },
  { id: "river-bank", seconds: 2, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", accentColor: FIRE, propFocus: "the hug, looking back at the glow", audioNote: "panting" },
  { id: "fire-gate", seconds: 2.9, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, crowd: { count: 2, pace: "slow" }, accentColor: FIRE, propFocus: "the doorway, smoke building", audioNote: "fire roar, two jogging workers, whoosh into the flare" },
  { id: "fire-carry", seconds: 1.3, framing: "MED", camera: "STATIC_DRIFT", tempo: "HEAVY_LOAD", accentColor: FIRE, propFocus: "his friend over his shoulders", audioNote: "slow heavy steps, panting" },
  { id: "fire-knees", seconds: 0.9, framing: "MED", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 9, actions: 2, accentColor: FIRE, propFocus: "he drops, lifts his hand", audioNote: "thud, sigh" },
  { id: "fire-burn", seconds: 0.9, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, accentColor: FIRE, propFocus: "the fresh burn, smoking", audioNote: "close crackle" },
  { id: "flood-room", seconds: 2.5, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "the baby lifted above the water", audioNote: "rushing water, wading, baby cry" },
  { id: "flood-roof", seconds: 2.5, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", propFocus: "the family huddled in the rain", audioNote: "heavy rain, thunder on the flash" },
  { id: "flood-photo", seconds: 2, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, propFocus: "the soaked family photo", audioNote: "drizzle, paper wipe" },
  { id: "m-1979-car", seconds: 0.71, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", propFocus: "asleep in the car", audioNote: "rain on the roof" },
  { id: "m-1980-queue", seconds: 0.72, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", crowd: { count: 3, pace: "still" }, propFocus: "the bandaged hand in the queue", audioNote: "snow steps" },
  { id: "m-1983-bricks", seconds: 0.71, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", propFocus: "the brick on the wall", audioNote: "trowel clank" },
  { id: "m-1988-shift", seconds: 0.71, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", propFocus: "the WORKS gate at night", audioNote: "footsteps" },
  { id: "m-1995-church", seconds: 0.71, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", propFocus: "the bride on his arm", audioNote: "church bell" },
  { id: "m-2008-hospital", seconds: 0.72, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", propFocus: "her hand in his", audioNote: "heart monitor" },
  { id: "m-2009-grave", seconds: 1.3, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, propFocus: "alone under the umbrella", audioNote: "rain on the umbrella" },
  { id: "m-2010-newborn", seconds: 0.71, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", propFocus: "the newborn (the teen)", audioNote: "baby coo" },
  { id: "m-2026-now", seconds: 0.71, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", propFocus: "back in the room", audioNote: "clock" },
  { id: "reply-sit", seconds: 2.2, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "he sits, takes the teen's hand", audioNote: "music eases out, chair creak" },
  { id: "reply-scar", seconds: 1.8, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, accentColor: FIRE, propFocus: "the sleeve slides back: the scar", audioNote: "cloth" },
  { id: "reply-line", seconds: 3, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, propFocus: "I'VE GOT TIME", audioNote: "pop, quiet room, sigh" },
];
