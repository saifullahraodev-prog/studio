// Unsaid Stories · SceneBeat grammar (owner brief 2026-12-15).
// Every shot is PLANNED as a beat before it is staged: how close we are (framing), how the camera behaves,
// how heavy the motion feels (tempo), what the eye should land on (propFocus), the accent colour and the sound idea.
// Pure TypeScript, no imports: Node runs it directly for the checker (node tools/beats-check.mjs <file>).

export type Framing = "WIDE" | "MED" | "CU";
export type CameraMove = "STATIC_DRIFT" | "SLOW_ZOOM" | "SHAKE_IMPACT";
export type Tempo = "DELIBERATE_SLOW" | "HEAVY_LOAD" | "BRISK_CUT";

export type SceneBeat = {
  id: string;                 // short name, e.g. "river-grab"
  seconds: number;            // planned length on screen
  framing: Framing;
  camera: CameraMove;
  tempo: Tempo;
  propFocus?: string;         // what the eye lands on ("her hand at the waterline", "the burn")
  accentColor?: string;       // hex, e.g. "#ff7a2e" for fire/scar
  audioNote?: string;         // the sound idea for this beat
  key?: boolean;              // an emotional or prop beat the story hinges on
  actions?: number;           // separate things that happen in this shot (default 1)
  impact?: number;            // SHAKE_IMPACT: author frame (30 fps) of the hit
  crowd?: { count: number; pace: "still" | "slow" | "rush" };  // background people in the shot
};

/** Starting zoom for each framing (1 = the whole 1080x1920 set). */
export const FRAMING_ZOOM: Record<Framing, number> = { WIDE: 1.0, MED: 1.2, CU: 1.55 };

/** Motion presets for each tempo. Author frames (30 fps). */
export const TEMPO = {
  DELIBERATE_SLOW: { dissolveIn: 12, walkPhase: 0.08, sag: 0, minSec: 1.2 },
  HEAVY_LOAD: { dissolveIn: 0, walkPhase: 0.11, sag: 10, minSec: 1.2 },  // carrying: slower steps, the body dips on each footfall
  BRISK_CUT: { dissolveIn: 0, walkPhase: 0.16, sag: 0, maxSec: 1.2 },
} as const;

type Key = [number, number, number, number];   // [author frame, cam x, cam y, zoom], as the shot tables use

/** Camera for a beat: keys, hand-held drift, impact shake, dissolve-in. `at` = what the camera looks at (set coords). */
export const camFor = (b: SceneBeat, at: [number, number], durF: number, to?: [number, number]) => {
  const z = FRAMING_ZOOM[b.framing], [x, y] = at, [x2, y2] = to ?? at;
  const t = TEMPO[b.tempo];
  let cam: Key[], drift = 0, shake: [number, number][] | undefined;
  if (b.camera === "SLOW_ZOOM") { cam = [[0, x, y, z], [durF, x2, y2, z * 1.14]]; drift = 6; }
  else if (b.camera === "SHAKE_IMPACT") {
    const hit = b.impact ?? Math.round(durF * 0.3);
    cam = [[0, x, y, z], [hit, x, y, z * 1.1], [durF, x2, y2, z * 1.2]];
    shake = [[hit, b.framing === "CU" ? 22 : 16]];
  } else { cam = [[0, x, y, z], [durF, x2, y2, z * 1.04]]; drift = 10; }
  return { cam, drift, shake, dis: t.dissolveIn || undefined };
};

/** Loaded walking (HEAVY_LOAD): stride phase + how far the body dips this frame. */
export const loadStep = (f: number, tempo: Tempo = "HEAVY_LOAD") => {
  const t = TEMPO[tempo], phase = f * t.walkPhase;
  return { phase, sag: t.sag * Math.abs(Math.sin(phase * Math.PI)) };
};

export type BeatProblem = { id: string; level: "error" | "warn"; msg: string };

/** The owner's staging rules, checked before the storyboard gate. */
export const checkBeats = (beats: SceneBeat[]): BeatProblem[] => {
  const out: BeatProblem[] = [];
  const add = (id: string, level: "error" | "warn", msg: string) => out.push({ id, level, msg });
  for (const b of beats) {
    if (b.crowd) {
      if (b.crowd.count > 2) add(b.id, "error", `crowd of ${b.crowd.count}: leave it out or keep at most 2 figures, so the white hero stays the centre`);
      if (b.crowd.pace === "rush") add(b.id, "error", "rushing crowd: background figures move slow and damped (no sprinting past the hero)");
    }
    if (b.key && b.framing !== "CU") add(b.id, "error", `key beat framed ${b.framing}: show it in a CU`);
    if (b.key && b.camera !== "SLOW_ZOOM" && b.tempo !== "DELIBERATE_SLOW")
      add(b.id, "error", "key beat needs SLOW_ZOOM or DELIBERATE_SLOW pacing");
    if ((b.actions ?? 1) > 2 && b.framing === "WIDE") add(b.id, "error", `${b.actions} actions in one WIDE shot: split into a WIDE + a CU beat`);
    else if ((b.actions ?? 1) > 2) add(b.id, "warn", `${b.actions} actions in one shot: max 2 reads clearly`);
    const t = TEMPO[b.tempo] as { minSec?: number; maxSec?: number };
    if (t.minSec && b.seconds < t.minSec) add(b.id, "warn", `${b.tempo} beat is only ${b.seconds.toFixed(2)} s (plan >= ${t.minSec} s)`);
    if (t.maxSec && b.seconds > t.maxSec) add(b.id, "warn", `BRISK_CUT beat runs ${b.seconds.toFixed(2)} s (plan <= ${t.maxSec} s)`);
    if (b.camera === "SHAKE_IMPACT" && b.impact === undefined) add(b.id, "warn", "SHAKE_IMPACT without an impact frame (defaults to 30% in)");
    if (b.accentColor && !/^#[0-9a-fA-F]{6}$/.test(b.accentColor)) add(b.id, "error", `accentColor "${b.accentColor}" is not a #rrggbb hex`);
  }
  return out;
};
