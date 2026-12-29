// Day 18 · NOT ONE ARROW · music grid (measured on the kick drum, not by ear).
// Song: ilyhiryu "smezir_2 (Slowed)", 100.1 BPM: one beat = 0.5993 s, one bar = 2.3972 s. Song bar lines: 0.142 + k * BAR.
// Video 0 = song 2.539 s (a bar line), 22 bars = 52.74 s. The song stutters into silence at video ~13.5-16.8, the DROP is
// video 16.78 (bar 8), a cymbal at 26.37 (bar 12). The shot table (SceneBeats) is added at the storyboard gate.
export const BEAT18 = 0.5993, BAR18 = 4 * BEAT18;
export const SONG0_18 = 2.539;
/** video time of bar b (1-based), beat k (1..4) */
export const at18 = (bar: number, beat = 1) => (bar - 1) * BAR18 + (beat - 1) * BEAT18;
export const DROP18 = at18(8), CYMBAL18 = at18(12);

// ---------------- the shot table (same order + timing as Day18_Pack_v1.md), one shot per bar ----------------
// Check: node tools/beats-check.mjs engine/quiet/day18-beats.ts
// The two armies are dark silhouette ROWS on the ridge (set dressing that only moves as whole rows: draw, drop, kneel),
// never separate running figures, so the white hero stays the centre. Animated figures: the old man, the boy, the general,
// the young archer (never more than 2 in one shot besides the hero).
import type { SceneBeat } from "./beats";
const GREEN = "#2fb05a";                  // the village scarf: the only green in the video
const BAR = BAR18;
export const BEATS: SceneBeat[] = [
  // ---- the build (bars 1-6, 0-14.4 s)
  { id: "two-armies", seconds: BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 1, propFocus: "dawn: a small ragged line below, a wall of dark archers on the ridge against the gold sun", audioNote: "wind, banners" },
  { id: "boy-shaking", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: GREEN, propFocus: "the boy's hands shake on the big shield; the helmet slips on b3: 'We're all going to die.'", audioNote: "voice boy_1" },
  { id: "archers-call", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "the general on his rock raises his sword b1, shouts b3: 'ARCHERS!'", audioNote: "voice general_1" },
  { id: "rows-draw", seconds: BAR, framing: "WIDE", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", impact: 54, actions: 2, propFocus: "the bows are drawn one row per beat; a string creaks back on b4", audioNote: "string creak on each beat" },
  { id: "drops-sword", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "the old man steps out past the boy; sword into the dirt b1, armour b3", audioNote: "two thuds" },
  { id: "stay-behind", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: GREEN, propFocus: "the boy grabs his sleeve; he takes the hand off gently: 'Stay behind me.'", audioNote: "voice old_1" },
  // ---- the silence + the drop (bars 7-11)
  { id: "loose", seconds: BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "'LOOSE!' b1: the arrow cloud covers the sun and hangs in the silences; he opens his arms b3", audioNote: "voice general_2, volley whoosh, then silence" },
  { id: "the-drop", seconds: BAR, framing: "WIDE", camera: "SHAKE_IMPACT", tempo: "HEAVY_LOAD", impact: 0, actions: 1, propFocus: "THE DROP: arrows slam into a ring around him on every beat and half-beat", audioNote: "thunks on the beats" },
  { id: "calm-face", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "his face, calm; one arrow streaks past his nose on b3", audioNote: "fly-by" },
  { id: "ring-feet", seconds: BAR, framing: "CU", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", key: true, impact: 0, actions: 1, propFocus: "the arrows stake a perfect ring round his sandals, one more each beat", audioNote: "thunks" },
  { id: "again", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "the boy peeks over the shield, jaw drops; the general shouts b3: 'AGAIN!'", audioNote: "voice general_3" },
  // ---- the cymbal, the reveal (bars 12-16)
  { id: "fire-walk", seconds: BAR, framing: "WIDE", camera: "SHAKE_IMPACT", tempo: "HEAVY_LOAD", impact: 0, actions: 2, propFocus: "ON the cymbal: fire arrows; he walks forward one step per beat, arms open, the burning rain splits round him", audioNote: "fire whoosh, steps" },
  { id: "archer-shakes", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: GREEN, propFocus: "the young archer's hands shake on the drawn string; the green scarf", audioNote: "heartbeat" },
  { id: "aim-true", seconds: BAR, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 1, propFocus: "flashback, sepia: the village range, he fixes a child's elbow on the bow: 'Aim true.'", audioNote: "voice old_2" },
  { id: "open-heart", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, accentColor: GREEN, propFocus: "hand on the child's chest; ties the green scarf b3: 'But never at an open heart.'", audioNote: "voice old_3" },
  { id: "lowers-bow", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: GREEN, propFocus: "white flash back: 'SHOOT HIM!' b1; the young archer lowers his bow b3", audioNote: "voice general_4" },
  // ---- the payoff (bars 17-22)
  { id: "domino", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 1, accentColor: GREEN, propFocus: "row by row, one row per beat, the bows drop; green scarves in the rows", audioNote: "bows clatter on the beats" },
  { id: "general-draws", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "the general rips a bow from an archer b1, aims at the old man b3", audioNote: "creak" },
  { id: "bow-split", seconds: BAR, framing: "CU", camera: "SHAKE_IMPACT", tempo: "DELIBERATE_SLOW", key: true, impact: 0, actions: 1, propFocus: "THWACK b1: the young archer's arrow splits the general's bow, short slow-mo", audioNote: "crack" },
  { id: "army-kneels", seconds: BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "the whole army kneels, one row per beat; he slowly lowers his arms", audioNote: "armour clanks" },
  { id: "didnt-miss", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 2, accentColor: GREEN, propFocus: "the boy runs up: 'How did they all miss?' b1 / the old man smiles: 'They didn't miss.' b3", audioNote: "voices boy_2, old_4" },
  { id: "the-ring", seconds: BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 1, propFocus: "pull up over the field: the ring of arrows; 'He taught every one of them.'; fade", audioNote: "song fades" },
];
