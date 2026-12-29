// Day 16 · I WON'T LET GO · the shot table as SceneBeats (same order + timing as Day16_Pack_v1.md).
// Music: ELECTROSOULS (HARDX, NX!ZE, HRXSTAL), video 0 = song 29.985 s, 128 BPM, one bar = 1.875 s, 33 bars = 61.875 s.
// Check: node tools/beats-check.mjs engine/quiet/day16-beats.ts
import type { SceneBeat } from "./beats";

const RED = "#e0262f", BAR = 1.875;

export const BEATS: SceneBeat[] = [
  // ---- soft part (bars 1-5): the lesson
  { id: "hook-dont-let-go", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, accentColor: RED, propFocus: "small hands on the red grips, Dad's big hand on the seat", audioNote: "soft part, two bubbles on bar 2 b1 + b3" },
  { id: "park-run", seconds: 2 * BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: RED, propFocus: "Dad jogging beside the wobbling bike, hand on the seat", audioNote: "a pedal turn every 2 beats" },
  { id: "hand-opens", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "Dad's fingers open off the seat", audioNote: "riser into the drop" },
  // ---- drop (bar 6): the kid rides alone
  { id: "rides-alone", seconds: 2 * BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", impact: 0, actions: 2, accentColor: RED, propFocus: "the bike rides off alone, Dad stops, hands on knees", audioNote: "THE DROP, wheel whirr, leaves" },
  { id: "you-let-go", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: RED, propFocus: "the kid looks back, wobbles, grins: 'You let go!!'", audioNote: "loud part" },
  // ---- loud part (bars 9-21): THE YEARS, a fast montage (owner 2026-12-28: more montage, one cut per bar or per beat).
  // Every shot is another "letting go"; the boy keeps his blue + tuft so viewers track him growing.
  { id: "marks-3", seconds: BAR / 4, framing: "CU", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "kitchen door frame: a pencil mark over the small boy's head, '3'", audioNote: "pencil scratch ON b1" },
  { id: "marks-5", seconds: BAR / 4, framing: "CU", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "same frame, he's taller: '5'", audioNote: "scratch ON b2" },
  { id: "marks-7", seconds: BAR / 4, framing: "CU", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "taller again: '7'", audioNote: "scratch ON b3" },
  { id: "marks-10", seconds: BAR / 4, framing: "CU", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "taller again: '10'", audioNote: "scratch ON b4" },
  { id: "school-gate", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, propFocus: "Dad lets go of the small hand at the gate, the boy runs in", audioNote: "school bell, pigeons flutter up" },
  { id: "birthday", seconds: BAR, framing: "MED", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", impact: 0.5, actions: 2, propFocus: "kitchen table: the '7' cake, he blows the candles out ON b3, Dad cheers", audioNote: "blow + party horn on b3" },
  { id: "football", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", impact: 0, actions: 2, propFocus: "park: he scores past Dad in goal ON b1, the dog chases the ball", audioNote: "kick, dog bark, Dad 'whoa'" },
  { id: "kite", seconds: BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "BRISK_CUT", actions: 2, propFocus: "park: Dad lets go of the kite string, the kite soars, the boy holds on", audioNote: "wind whoosh" },
  { id: "driving", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, propFocus: "car driving at us: the teen at the wheel, Dad's hand lets go of the wheel", audioNote: "engine, indicator ticks on the beat" },
  { id: "garage-fix", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", impact: 0.5, actions: 2, propFocus: "garage: teen + Dad fixing a scooter, fist bump ON b3, the cat looks up", audioNote: "ratchet clicks on the beats" },
  { id: "graduation", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", impact: 0.5, actions: 2, propFocus: "the cap thrown ON b3, Dad clapping, pigeons scatter", audioNote: "cap whoosh, claps" },
  { id: "leaving", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "CU of the hug at the bus: Dad's hands let go of his son's back", audioNote: "bus doors hiss" },
  { id: "bike-hung-up", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: RED, propFocus: "older Dad hangs the little red bike on the hook, touches a red grip", audioNote: "hook clank" },
  { id: "marks-18", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "old Dad's fingers touch the top pencil mark '18', the hand starts to shake", audioNote: "the clock ticks" },
  { id: "mug-falls", seconds: BAR, framing: "CU", camera: "SHAKE_IMPACT", tempo: "HEAVY_LOAD", impact: 0, actions: 1, propFocus: "the mug drops and shatters ON b1, the cat bolts, fade", audioNote: "shatter on b1, music low-passed" },
  { id: "corridor-run", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "the grown son runs down the hospital corridor past the fish tank", audioNote: "running steps on the beats" },
  // ---- second soft part (bars 22-29): the rehab room
  { id: "rehab-bars", seconds: BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "old Dad gripping the parallel bars, the son in front of him", audioNote: "soft part, quiet room" },
  { id: "dad-dont-let-go", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "the son takes Dad's hands off the bars: 'Don't let go!'", audioNote: "bubble on bar 25 b1" },
  { id: "son-i-wont", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, propFocus: "the son: 'I won't.', walking backwards, Dad steps", audioNote: "a shuffle step every 2 beats" },
  { id: "hands-open-again", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "the son's fingers open (the mirror of shot 3)", audioNote: "riser into the loud part" },
  // ---- loud part returns (bar 30): Dad walks alone
  { id: "dad-walks", seconds: 2 * BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", impact: 0, actions: 2, propFocus: "Dad takes 4 steps alone, one every 2 beats; the son backs away beaming", audioNote: "THE RETURN, steps on the beats" },
  { id: "last-line", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: RED, propFocus: "CU of the son, tears + grin, Dad walking soft-focus behind: 'He lied to me once. I lied back.', fade", audioNote: "song fades out over the last bar" },
];
