// Day 17 · THE LAST DANCE · the shot table as SceneBeats (same order + timing as Day17_Pack_v1.md).
// Music: VIDEOCLUB "Amour plastique", video 0 = song 102.4234 s (1:42.42, on a crash), 120.2 BPM (measured),
// one beat = 0.49917 s, one bar = 1.99667 s, 27 bars = 53.91 s. Song fades out over the last bar.
// Check: node tools/beats-check.mjs engine/quiet/day17-beats.ts
import type { SceneBeat } from "./beats";

const RED = "#e0262f";                    // her shoes (young) and slippers (old): the only red in the video
export const BEAT17 = 60 / 120.2, BAR17 = 4 * BEAT17;
const BAR = BAR17;

export const BEATS: SceneBeat[] = [
  // ---- part A (bars 1-8, 0-16 s): the care home, he dances alone
  { id: "needle-drop", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "the needle drops on the spinning record ON the crash", audioNote: "crash at 0, vinyl crackle" },
  { id: "three-oclock", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "clock at 3:00; old Walter stands, bows to the empty chair, holds out his hand on b3", audioNote: "clock chime" },
  { id: "dances-alone", seconds: 2 * BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, crowd: { count: 1, pace: "still" }, propFocus: "he dances with nobody, a sway step on every beat; the nurse stops in the doorway, the cat watches from the bed", audioNote: "slipper shuffles on the beats" },
  { id: "nurse-whisper", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 1, propFocus: "the nurse, puzzled: 'Every day at 3…'", audioNote: "bubble pop" },
  { id: "ghost-shoes", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: RED, propFocus: "his brown slippers step; a faint pair of red shoes steps with them", audioNote: "soft shimmer" },
  { id: "dip-the-air", seconds: 2 * BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "he dips empty air, eyes closed, smiling; push in to his eyes, white flash on the last beat", audioNote: "riser into the bright part" },
  // ---- part B (bars 9-16, 16-32 s): 50 years of dancing, one cut per bar, the moves match across the cuts
  { id: "dance-hall-1975", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, accentColor: RED, propFocus: "glitter ball; young Walter holds out his hand; young Rose (red shoes) takes it on b3", audioNote: "crowd murmur low, whoosh" },
  { id: "first-twirl", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, accentColor: RED, propFocus: "she spins under his arm ON b1, red shoes flash; cut mid-spin", audioNote: "whoosh on b1" },
  { id: "wedding", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, accentColor: RED, propFocus: "the spin ends at the wedding, her veil flies; confetti + doves on b3", audioNote: "bells, doves" },
  { id: "kitchen-toast", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", impact: 45, actions: 2, propFocus: "tiny kitchen: they dance while cooking, the toast pops ON b3, smoke; the puppy bounces", audioNote: "toaster pop, yap" },
  { id: "rain-lamp", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, accentColor: RED, propFocus: "night rain under a street lamp: he throws the umbrella away on b1, puddle splashes on the beats", audioNote: "rain, splashes" },
  { id: "girl-on-feet", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 2, propFocus: "living room, the same record player: a little girl dances standing on his feet, Rose claps on the beats", audioNote: "kid giggle, claps" },
  { id: "cake-25", seconds: BAR / 2, framing: "CU", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "flash: a '25' cake, the same dip", audioNote: "hit on b1" },
  { id: "cake-50", seconds: BAR / 2, framing: "CU", camera: "STATIC_DRIFT", tempo: "BRISK_CUT", actions: 1, propFocus: "flash: a '50' cake, both grey now, the same dip", audioNote: "hit on b3" },
  { id: "first-sign", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: RED, propFocus: "old Rose stops mid-step and looks at her hand, lost", audioNote: "the music thins for a beat" },
  // ---- part C (bars 17-20, 32-40 s): the crash, the room next door
  { id: "room-next-door", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, accentColor: RED, propFocus: "ON the crash: old Rose in a chair by the window, red slippers; Walter comes in smiling with a flower", audioNote: "crash, door creak" },
  { id: "who-are-you", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "Rose looks at him, polite and blank: 'Who are you?' on b1", audioNote: "bubble pop" },
  { id: "smile-fades", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "his smile fades, he lowers the flower; she turns back to the window", audioNote: "" },
  { id: "alone-again", seconds: BAR, framing: "MED", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", actions: 2, propFocus: "back in his room: he sits, the record still spinning, the flower on the table; the cat climbs onto his lap", audioNote: "cat purr" },
  // ---- part D (bars 21-24, 40-48 s): the calm part, the music reaches her
  { id: "corridor-stop", seconds: 2 * BAR, framing: "WIDE", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, crowd: { count: 1, pace: "slow" }, propFocus: "the nurse walks Rose past his open door; the music spills out; Rose stops", audioNote: "slow footsteps, the song from the room" },
  { id: "slippers-tap", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, accentColor: RED, propFocus: "her red slippers tap on the beat, then do the step (the mirror of shot 5)", audioNote: "taps on the beats" },
  { id: "her-hand", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "Rose in his doorway holds out her hand (his gesture from shots 2 and 7); he looks up, the cat jumps off", audioNote: "" },
  // ---- part E (bars 25-27, 48-54 s): the lift, the last dance
  { id: "takes-it", seconds: BAR, framing: "MED", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", actions: 2, crowd: { count: 1, pace: "still" }, propFocus: "he takes her hand and stands, they sway; the nurse in the doorway, hand over her mouth", audioNote: "the lift" },
  { id: "last-twirl", seconds: BAR, framing: "WIDE", camera: "STATIC_DRIFT", tempo: "DELIBERATE_SLOW", impact: 0, actions: 1, accentColor: RED, propFocus: "the twirl ON the crash, red slippers flash; 'She forgot my name.' on b1, 'She never forgot the steps.' on b3", audioNote: "crash" },
  { id: "cheek-to-cheek", seconds: BAR, framing: "CU", camera: "SLOW_ZOOM", tempo: "DELIBERATE_SLOW", key: true, actions: 1, propFocus: "cheek to cheek, eyes closed, both lines on screen; fade to black", audioNote: "song fades out over the last bar" },
];
