// Stickbelievable vertical Short (1080x1920): beats from public/stick/<slug>/timeline.json (tools/stick_build.py),
// art per beat from the story file, a moving camera (push-ins, focus shifts, whip-pans, shakes, handheld drift),
// live 2-4 word captions in the upper-middle with key words in the accent colour, and the mixed sound.
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Easing, staticFile, useCurrentFrame } from "remotion";
import { fontFamily } from "../shipguy/scenes";
import { ACCENT, INK, PAPER } from "./char";
import { cl, ez, MORGAN_SHOTS, SW, SH } from "./morgan";
import { COOVER_SHOTS } from "./coover";
import { ANDERSON_SHOTS } from "./anderson";
import { GRAHAM_SHOTS } from "./graham";
import { SPENCER_SHOTS, SPENCER_CAMS, SPENCER_KEYS } from "./spencer";
import { COCHRANE_SHOTS, COCHRANE_CAMS, COCHRANE_KEYS } from "./cochrane";
import { BENE_SHOTS, BENE_CAMS, BENE_KEYS } from "./benedictus";
import { GOODYEAR_SHOTS, GOODYEAR_CAMS, GOODYEAR_KEYS } from "./goodyear";
import { GREATBATCH_SHOTS, GREATBATCH_CAMS, GREATBATCH_KEYS } from "./greatbatch";
import { BENZ_SHOTS, BENZ_CAMS, BENZ_KEYS } from "./benz-shots";
import { OTIS_SHOTS, OTIS_CAMS, OTIS_KEYS } from "./otis";
import { SACC_SHOTS, SACC_CAMS, SACC_KEYS } from "./saccharin";
import { SHEET_SHOTS, SHEET_CAMS, SHEET_KEYS } from "./char-sheet";
import { DESIGN14_SHOTS, DESIGN14_CAMS, DESIGN14_KEYS } from "./design14";
import { SLINKY_SHOTS, SLINKY_CAMS, SLINKY_KEYS } from "./slinky";
import { DASSLER_SHOTS, DASSLER_CAMS, DASSLER_KEYS } from "./dassler";
import { COFFEE_SHOTS, COFFEE_CAMS, COFFEE_KEYS } from "./coffee";
import { TACOMA_SHOTS, TACOMA_CAMS, TACOMA_KEYS } from "./tacoma";
import { SULLIVAN_SHOTS, SULLIVAN_CAMS, SULLIVAN_KEYS } from "./sullivan";
import { LARRY_SHOTS, LARRY_CAMS, LARRY_KEYS } from "./larry";
import { JESSOP_SHOTS, JESSOP_CAMS, JESSOP_KEYS } from "./jessop";
import { GARBO_PROPS } from "./garbo-props";
import { GARBO_SHOTS, GARBO_CAMS, GARBO_KEYS } from "./garbo";
import { EMU_PROPS } from "./emu-props";
import { EMU_SHOTS, EMU_CAMS, EMU_KEYS } from "./emu";
import { APOLLO_PROPS } from "./apollo-props";
import { APOLLO_SHOTS, APOLLO_CAMS, APOLLO_KEYS } from "./apollo";
import { TEFLON_PROPS } from "./teflon-props";
import { FORSSMANN_PROPS } from "./forssmann-props";
import { FORSSMANN_SHOTS, FORSSMANN_CAMS, FORSSMANN_KEYS } from "./forssmann";
import { WINDMILL_PROPS } from "./windmill-props";
import { WINDMILL_SHOTS, WINDMILL_CAMS, WINDMILL_KEYS } from "./windmill";
import { SULLY_PROPS } from "./sully-props";
import { KINGFISHER_PROPS } from "./kingfisher-props";
import { KINGFISHER_COVER } from "./kingfisher-ink";
import { SULLY_SHOTS, SULLY_CAMS, SULLY_KEYS } from "./sully";
import { KINGFISHER_SHOTS, KINGFISHER_CAMS, KINGFISHER_KEYS } from "./kingfisher-ink";
import { DOSS_COVER, DOSS_SHOTS, DOSS_CAMS, DOSS_KEYS } from "./doss-ink";
import { TEFLON_SHOTS, TEFLON_CAMS, TEFLON_KEYS } from "./teflon";
import { CamCtx, Grade, Light } from "./cine";
// lightTo/lightAt (Short #20 loop): the shot's colour grade cross-fades into another preset between u = lightAt[0]..[1]
// (so a loop dissolve into shot 1 also takes on shot 1's grade). Opt-in; other videos unchanged.
const SHOTS: Record<string, { fn: React.FC<{ t: number; d: number }>; light?: Light; lightTo?: Light; lightAt?: [number, number] }[]> = { "garrett-morgan": MORGAN_SHOTS, "harry-coover": COOVER_SHOTS, "mary-anderson": ANDERSON_SHOTS, "bette-graham": GRAHAM_SHOTS, "percy-spencer": SPENCER_SHOTS, "josephine-cochrane": COCHRANE_SHOTS, "safety-glass": BENE_SHOTS, goodyear: GOODYEAR_SHOTS, greatbatch: GREATBATCH_SHOTS, "bertha-benz": BENZ_SHOTS, otis: OTIS_SHOTS, saccharin: SACC_SHOTS, sheet: SHEET_SHOTS, design14: DESIGN14_SHOTS, slinky: SLINKY_SHOTS, dassler: DASSLER_SHOTS, coffee: COFFEE_SHOTS, tacoma: TACOMA_SHOTS, sullivan: SULLIVAN_SHOTS, larry: LARRY_SHOTS, jessop: JESSOP_SHOTS, "garbo-props": GARBO_PROPS, garbo: GARBO_SHOTS, "emu-props": EMU_PROPS, emu: EMU_SHOTS, "apollo-props": APOLLO_PROPS, apollo13: APOLLO_SHOTS, "teflon-props": TEFLON_PROPS, teflon: TEFLON_SHOTS, "forssmann-props": FORSSMANN_PROPS, forssmann: FORSSMANN_SHOTS, "windmill-props": WINDMILL_PROPS, windmill: WINDMILL_SHOTS, "sully-props": SULLY_PROPS, sully: SULLY_SHOTS, "kingfisher-props": KINGFISHER_PROPS, kingfisher: KINGFISHER_SHOTS, "kingfisher-cover": KINGFISHER_COVER, doss: DOSS_SHOTS, "doss-cover": DOSS_COVER };
import { PaperBg } from "./Sheet";

type Word = { w: string; s: number; e: number };
type Beat = { i: number; start: number; end: number; from: number; dur: number; words: Word[] };
export type StickShortProps = { slug: string; beats?: Beat[]; fps?: number };

export const calcStickShort: CalculateMetadataFunction<StickShortProps> = async ({ props }) => {
  const tl = await (await fetch(staticFile(`stick/${props.slug}/timeline.json`))).json();
  return { durationInFrames: tl.frames, fps: tl.fps, props: { ...props, beats: tl.beats, fps: tl.fps } };
};

// camera per beat: focus at start -> end, zoom start -> end, whip-pan in, shake window [from, to] in frames
// shakeU / punch are fractions of the beat (independent of the voice timing); punch = quick zoom kick on an emphasised word
// v5: kf = camera keyframes [u, x, y, zoom] (eased between keys: push to a face on the word, pull back, ...);
//     foc = focus keyframes [u, focusDistance] (rack focus; Lyr layers in the shot blur by distance from it, more when zoomed)
export type Cam = { f0: [number, number]; f1?: [number, number]; z0: number; z1: number; whip?: boolean; shake?: [number, number]; shakeU?: [number, number]; punch?: number[];
  kf?: [number, number, number, number][]; foc?: [number, number][];
  // v7 (Short #7): the camera LOOKS AT (x, y) (real pans at any zoom), smoother easing, optional 5th key value = roll (degrees),
  // hits = impact moments (fractions of the beat): zoom kick + decaying shake + roll jolt; motion blur from camera speed
  v7?: boolean; kr?: [number, number, number, number, number][]; hits?: number[]; whips?: number[];
  // v8 (Short #8): the camera glides THROUGH its keys on one smooth curve (monotone cubic, no overshoot) and only eases at the
  // start/end of a shot and at cuts (two keys < 0.004 apart); whip-pans overshoot a little and settle
  v8?: boolean;
  // smooth (Short #15, owner: "camera movements more smoother"): calmer handheld, hits become a soft eased push-in (no shake,
  // no roll jolt), whips are a short eased slide with motion blur instead of a 360 px snap
  smooth?: boolean;
  // glide (2026-12-15, slow-zoom anchor shots): a two-key move follows the bezier(0.25, 0.1, 0.25, 1) curve (quick, soft start,
  // long gentle settle) instead of a symmetric ease
  glide?: boolean;
  // cleanCuts (Short #20, owner: smoother): a hard cut inside a shot (keys < 0.006 apart) gets NO motion blur; before, the blur read
  // the cut as a huge camera move and smeared 2-3 frames. Old videos leave it off and render unchanged.
  cleanCuts?: boolean;
  // Short #28 (owner: "natural, realistic camera"): hand = handheld strength (default 0.55 smooth / 1), jolts = beat fractions
  // of a real camera bump (a blast nearby): damped shake + small zoom kick + roll, also on smooth cameras. Opt-in.
  // mb = motion-blur strength (default 1; a tracking shot that follows its subject wants little)
  hand?: number; jolts?: number[]; mb?: number };
const GLIDE = Easing.bezier(0.25, 0.1, 0.25, 1.0);
// monotone cubic (PCHIP) through the keys of one cut segment; slopes 0 at the segment ends (ease in/out there only)
const pchip = (ks: number[][], u: number): number[] => {
  const n = ks.length, xs = ks.map((k) => k[0]);
  if (n === 1 || u <= xs[0]) return ks[0].slice(1);
  if (u >= xs[n - 1]) return ks[n - 1].slice(1);
  let i = 0; while (i < n - 2 && u > xs[i + 1]) i++;
  const h = xs[i + 1] - xs[i], s = (u - xs[i]) / h, h00 = 2 * s ** 3 - 3 * s ** 2 + 1, h10 = s ** 3 - 2 * s ** 2 + s, h01 = -2 * s ** 3 + 3 * s ** 2, h11 = s ** 3 - s ** 2;
  return ks[0].slice(1).map((_, j) => {
    const y = (k: number) => ks[k][j + 1], dl = (k: number) => (y(k + 1) - y(k)) / (xs[k + 1] - xs[k]);
    const m = (k: number) => { if (k === 0 || k === n - 1) return 0; const a = dl(k - 1), b = dl(k); if (a * b <= 0) return 0;
      const h0 = xs[k] - xs[k - 1], h1 = xs[k + 1] - xs[k], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / a + w2 / b); };
    return h00 * y(i) + h10 * h * m(i) + h01 * y(i + 1) + h11 * h * m(i + 1);
  });
};
const keyAtS = (ks: number[][], u: number, glide = false): number[] => {
  const segs: number[][][] = [[ks[0]]];
  for (let i = 1; i < ks.length; i++) { if (ks[i][0] - ks[i - 1][0] < 0.004) segs.push([ks[i]]); else segs[segs.length - 1].push(ks[i]); }
  let sg = segs[0]; for (const g of segs) if (u >= g[0][0]) sg = g;
  if (glide && sg.length === 2) { const e = GLIDE(Math.max(0, Math.min(1, (u - sg[0][0]) / (sg[1][0] - sg[0][0])))); return sg[0].slice(1).map((v, j) => v + (sg[1][j + 1] - v) * e); }
  return pchip(sg, u);
};
const ez5 = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * k * (k * (k * 6 - 15) + 10); };
const keyAt5 = (ks: number[][], u: number): number[] => {
  if (u <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (u <= ks[i][0]) { const a = ks[i - 1], b = ks[i], k = ez5((u - a[0]) / Math.max(1e-6, b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k); }
  return ks[ks.length - 1].slice(1);
};
const keyAt = <T extends number[]>(ks: T[], u: number): number[] => {
  if (u <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (u <= ks[i][0]) { const a = ks[i - 1], b = ks[i], k = ez((u - a[0]) / Math.max(1e-6, b[0] - a[0])); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k); }
  return ks[ks.length - 1].slice(1);
};
const CAMS: Record<string, Cam[]> = {
  "safety-glass": BENE_CAMS,
  goodyear: GOODYEAR_CAMS,
  greatbatch: GREATBATCH_CAMS,
  "bertha-benz": BENZ_CAMS,
  otis: OTIS_CAMS,
  saccharin: SACC_CAMS,
  slinky: SLINKY_CAMS,
  dassler: DASSLER_CAMS,
  coffee: COFFEE_CAMS,
  tacoma: TACOMA_CAMS, sullivan: SULLIVAN_CAMS, larry: LARRY_CAMS, jessop: JESSOP_CAMS, garbo: GARBO_CAMS, emu: EMU_CAMS, apollo13: APOLLO_CAMS, teflon: TEFLON_CAMS, forssmann: FORSSMANN_CAMS, windmill: WINDMILL_CAMS, sully: SULLY_CAMS, kingfisher: KINGFISHER_CAMS, doss: DOSS_CAMS,
  sheet: SHEET_CAMS, design14: DESIGN14_CAMS,
  "percy-spencer": SPENCER_CAMS,
  "josephine-cochrane": COCHRANE_CAMS,
  "garrett-morgan": [
    { f0: [540, 1350], z0: 1.0, z1: 1.14, shake: [13, 40] },
    { f0: [420, 1150], z0: 1.12, z1: 1.0 },
    { f0: [520, 1080], z0: 1.0, z1: 1.12 },
    { f0: [540, 900], f1: [540, 760], z0: 1.0, z1: 1.1, whip: true },
    { f0: [540, 1050], z0: 1.08, z1: 1.0 },
    { f0: [420, 1050], f1: [760, 760], z0: 1.0, z1: 1.14, whip: true },
    { f0: [420, 1100], f1: [700, 1250], z0: 1.0, z1: 1.14, whip: true },
    { f0: [540, 1000], z0: 1.0, z1: 1.1, whip: true },
    { f0: [240, 760], f1: [560, 1200], z0: 1.18, z1: 1.0, whip: true },
    { f0: [560, 1150], z0: 1.0, z1: 1.12, whip: true },
    { f0: [540, 940], f1: [720, 1060], z0: 1.0, z1: 1.16, whip: true },
    { f0: [540, 1000], f1: [800, 1050], z0: 1.0, z1: 1.16, whip: true },
    { f0: [540, 1250], z0: 1.08, z1: 1.0, whip: true, shake: [24, 40] },
    { f0: [540, 1150], f1: [690, 700], z0: 1.0, z1: 1.12, whip: true },
  ],
  "harry-coover": [
    { f0: [540, 1100], f1: [560, 1000], z0: 1.0, z1: 1.12 },
    { f0: [560, 1000], f1: [640, 900], z0: 1.0, z1: 1.12, whip: true },
    { f0: [500, 1150], f1: [560, 1100], z0: 1.04, z1: 1.18, whip: true },
    { f0: [640, 900], f1: [420, 1000], z0: 1.1, z1: 1.0, whip: true },
    { f0: [540, 1000], f1: [760, 950], z0: 1.0, z1: 1.12, whip: true },
    { f0: [600, 1000], f1: [580, 1050], z0: 1.0, z1: 1.15, whip: true },
    { f0: [600, 1050], z0: 1.05, z1: 1.15, whip: true, shake: [58, 78] },
    { f0: [540, 1100], f1: [540, 850], z0: 1.0, z1: 1.08, whip: true },
    { f0: [540, 960], z0: 1.1, z1: 1.0, whip: true },
    { f0: [480, 950], f1: [480, 880], z0: 1.0, z1: 1.15, whip: true },
    { f0: [520, 1150], f1: [560, 1150], z0: 1.0, z1: 1.12, whip: true },
    { f0: [450, 1000], f1: [600, 950], z0: 1.0, z1: 1.12, whip: true },
    { f0: [520, 1100], f1: [520, 1000], z0: 1.0, z1: 1.1, whip: true },
  ],
  "mary-anderson": [
    { f0: [700, 1100], f1: [820, 1080], z0: 1.0, z1: 1.14 },
    { f0: [540, 1000], f1: [680, 1250], z0: 1.0, z1: 1.1, whip: true },
    { f0: [540, 1200], f1: [540, 1350], z0: 1.0, z1: 1.1, whip: true },
    { f0: [540, 950], f1: [540, 900], z0: 1.0, z1: 1.08, whip: true },
    { f0: [540, 1300], f1: [540, 1000], z0: 1.05, z1: 1.0, whip: true },
    { f0: [520, 1100], f1: [700, 950], z0: 1.0, z1: 1.12, whip: true },
    { f0: [520, 1400], f1: [540, 1300], z0: 1.0, z1: 1.1, whip: true },
    { f0: [540, 1200], z0: 1.1, z1: 1.0, whip: true },
    { f0: [540, 1100], f1: [540, 1400], z0: 1.0, z1: 1.1, whip: true },
    { f0: [540, 1250], z0: 1.0, z1: 1.12, whip: true },
    { f0: [540, 1000], z0: 1.1, z1: 1.0, whip: true },
    { f0: [540, 1000], f1: [560, 1000], z0: 1.0, z1: 1.08, whip: true },
  ],
  // Short #4: beat 1 starts exactly where beat 15 ends (same focus, zoom 1, no whip) so the loop is invisible
  "bette-graham": [
    { f0: [540, 960], f1: [540, 1050], z0: 1.0, z1: 1.1, shakeU: [0.73, 0.84], punch: [0.5, 0.73, 0.88] },
    { f0: [540, 1100], f1: [520, 1200], z0: 1.0, z1: 1.12, whip: true, punch: [0.62] },
    { f0: [540, 1100], f1: [600, 1200], z0: 1.0, z1: 1.08, punch: [0.2] },
    { f0: [540, 1300], f1: [560, 1100], z0: 1.0, z1: 1.1, whip: true, punch: [0.4, 0.62] },
    { f0: [560, 1300], f1: [640, 1350], z0: 1.0, z1: 1.16, whip: true },
    { f0: [400, 1200], f1: [540, 1100], z0: 1.0, z1: 1.1, whip: true, punch: [0.5, 0.68] },
    { f0: [520, 1250], f1: [600, 1150], z0: 1.0, z1: 1.14, whip: true, shakeU: [0.35, 0.42], punch: [0.7] },
    { f0: [560, 1400], f1: [540, 1300], z0: 1.0, z1: 1.1, whip: true, punch: [0.48] },
    { f0: [600, 950], f1: [560, 1300], z0: 1.0, z1: 1.1, whip: true, punch: [0.26, 0.4, 0.5] },
    { f0: [540, 1300], f1: [540, 1250], z0: 1.0, z1: 1.1, whip: true, shakeU: [0.6, 0.7], punch: [0.44] },
    { f0: [540, 1400], f1: [560, 1250], z0: 1.0, z1: 1.1, whip: true, punch: [0.28] },
    { f0: [540, 1300], f1: [560, 1300], z0: 1.0, z1: 1.1, whip: true, shakeU: [0.62, 0.72], punch: [0.5, 0.62, 0.75] },
    { f0: [540, 1500], f1: [540, 1100], z0: 1.0, z1: 1.1, whip: true, punch: [0.3] },
    { f0: [540, 1400], f1: [540, 1300], z0: 1.0, z1: 1.12, whip: true, punch: [0.5, 0.72] },
    { f0: [540, 960], z0: 1.0, z1: 1.0, whip: true },
  ],
};
// words to light up in the accent colour, per beat
const KEYS: Record<string, string[][]> = {
  "safety-glass": BENE_KEYS,
  goodyear: GOODYEAR_KEYS,
  greatbatch: GREATBATCH_KEYS,
  "bertha-benz": BENZ_KEYS,
  otis: OTIS_KEYS,
  saccharin: SACC_KEYS,
  slinky: SLINKY_KEYS,
  dassler: DASSLER_KEYS,
  coffee: COFFEE_KEYS,
  tacoma: TACOMA_KEYS, sullivan: SULLIVAN_KEYS, larry: LARRY_KEYS, jessop: JESSOP_KEYS, garbo: GARBO_KEYS, emu: EMU_KEYS, apollo13: APOLLO_KEYS, teflon: TEFLON_KEYS, forssmann: FORSSMANN_KEYS, windmill: WINDMILL_KEYS, sully: SULLY_KEYS, kingfisher: KINGFISHER_KEYS, doss: DOSS_KEYS,
  sheet: SHEET_KEYS, design14: DESIGN14_KEYS,
  "percy-spencer": SPENCER_KEYS,
  "josephine-cochrane": COCHRANE_KEYS,
  "garrett-morgan": [["exploded", "1916"], ["two", "rescue"], ["never"], ["gas", "head", "height"], ["nobody"], ["garrett", "morgan", "sixth"],
    ["elephants", "trunks"], ["hood", "tube", "floor"], ["pajamas", "police"], ["smoke", "alive"], ["not", "him"], ["black", "white", "actor", "assistant"],
    ["traffic", "signal", "stopped", "everyone"], ["yellow", "stop", "go"]],
  "harry-coover": [["superglue", "accident", "twice"], ["harry", "coover", "gun", "sights"], ["hopeless", "sticks", "everything"], ["shelf", "forgets"],
    ["nine", "jet"], ["fred", "joyner", "prisms"], ["stuck", "good"], ["seconds", "heat", "clamps"], ["eastman"],
    ["tv", "host", "single", "drop"], ["medics", "vietnam", "wounds"], ["doctors", "stitches"], ["shelved", "national", "medal", "technology"]],
  "mary-anderson": [["again", "hand"], ["mary", "anderson"], ["rubber", "blade", "lever"], ["sweeps", "seat"], ["laughed"], ["crash"],
    ["canada", "no", "commercial", "value"], ["nobody", "drawer"], ["single", "cent"], ["every", "car"], ["hall", "fame"],     ["windshield", "lever"]],
  "bette-graham": [["wrong", "name", "fired"], ["mistake", "out", "secret"], ["rewind", "bette", "graham", "single", "mom"], ["electric", "wrong", "smeared"],
    ["every", "single", "typo", "whole", "page"], ["holiday", "windows", "erase", "paint", "over"], ["white", "paint", "blender"], ["nail", "polish", "bottle"],
    ["one", "dab", "gone", "five", "years", "secret"], ["secretaries", "everyone", "bottle"], ["mistake", "out", "son", "garage", "dollar"],
    ["busy", "company's", "fired", "best", "mistake"], ["liquid", "paper", "twenty-five", "million"], ["gillette", "forty-seven", "half", "million"], ["dallas"]],
};

type Chunk = { words: Word[]; s: number; beat: number };
const chunks = (beats: Beat[]): Chunk[] => {
  const out: Chunk[] = [];
  beats.forEach((b, bi) => {
    let cur: Word[] = [];
    b.words.forEach((w, k) => {
      const prev = cur[cur.length - 1];
      if (cur.length && (cur.length >= 3 || /[.,?!:;]$/.test(prev.w) || w.s - prev.e > 0.3)) { out.push({ words: cur, s: cur[0].s, beat: bi }); cur = []; }
      cur.push(w);
      if (k === b.words.length - 1) out.push({ words: cur, s: cur[0].s, beat: bi });
    });
  });
  return out;
};

const Caption: React.FC<{ ch: Chunk; t: number; keys: string[]; dark?: boolean; clear?: boolean }> = ({ ch, t, keys, dark, clear }) => {
  const clean = (w: string) => w.replace(/[^A-Za-z0-9']/g, "").toLowerCase();
  const txt = ch.words.map((w) => w.w.replace(/[.,;:]$/, "").toUpperCase()).join(" ");
  const size = Math.min(104, 940 / (txt.length * 0.62));
  const k = ez(t / 4);
  return (
    <g transform={`translate(${SW / 2} 470) scale(${0.82 + 0.18 * k})`} opacity={k}>
      {!clear && <ellipse cx={0} cy={-size * 0.34} rx={Math.min(560, txt.length * size * 0.36 + 60)} ry={size * 0.95} fill={dark ? INK : PAPER} opacity={0.55} filter="url(#capGlow)" />}
      <text x={0} y={0} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" stroke={INK} strokeWidth={size * 0.16} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={1.5}>
        {ch.words.map((w, i) => {
          const c = clean(w.w), hot = keys.includes(c) || /\d/.test(c);
          return <tspan key={i} fill={hot ? (c === "yellow" ? "#F2B705" : ACCENT.scarf) : PAPER}>{w.w.replace(/[.,;:]$/, "").toUpperCase()}{i < ch.words.length - 1 ? " " : ""}</tspan>;
        })}
      </text>
    </g>
  );
};

// the camera for beat bi at local time t (frame f of the whole video, N = total frames for the periodic drift; N = 0: no drift)
const camAt = (slug: string, bi: number, t: number, d: number, f: number, N: number) => {
  const cam = (CAMS[slug] ?? [])[bi] ?? { f0: [540, 1000], z0: 1, z1: 1.08 } as Cam;
  if (cam.v7) return camV7(cam, t, d, f, N);
  const u = t / d, k = ez(u), f1 = cam.f1 ?? cam.f0;
  let fx = cam.f0[0] + (f1[0] - cam.f0[0]) * k, fy = cam.f0[1] + (f1[1] - cam.f0[1]) * k, z = cam.z0 + (cam.z1 - cam.z0) * k;
  if (cam.kf) [fx, fy, z] = keyAt(cam.kf, u);
  const focus = cam.foc ? keyAt(cam.foc, u)[0] : 0;
  (cam.punch ?? []).forEach((p) => { const q = (t - p * d) / 8; if (q >= 0 && q < 1) z += 0.07 * Math.sin(q * Math.PI) * (1 - q * 0.5); });
  let dx = 0, dy = 0;
  if (N > 0) { const per = (w: number) => (2 * Math.PI * Math.max(1, Math.round((N * w) / (2 * Math.PI)))) / N;
    dx = Math.sin(f * per(0.05)) * 7 + Math.sin(f * per(0.13)) * 3; dy = Math.cos(f * per(0.043)) * 6 - 6; }
  const shk = cam.shake ?? (cam.shakeU ? [cam.shakeU[0] * d, cam.shakeU[1] * d] : undefined);
  if (shk && t >= shk[0] && t <= shk[1]) { const a = 1 - (t - shk[0]) / (shk[1] - shk[0]); dx += Math.sin(t * 2.7) * 22 * a; dy += Math.cos(t * 3.1) * 16 * a; }
  const wk = cam.whip && t < 7 ? 1 - ez(t / 7) : 0;
  dx += wk * 320;
  return { fx, fy, z, dx, dy, wk, focus, roll: 0, v7: false };
};
const camV7 = (cam: Cam, t: number, d: number, f: number, N: number) => {
  const u = t / d, ks = cam.kr ?? (cam.kf ?? [[0, cam.f0[0], cam.f0[1], cam.z0], [1, (cam.f1 ?? cam.f0)[0], (cam.f1 ?? cam.f0)[1], cam.z1]]).map((k) => [...k, 0]);
  let [fx, fy, z, roll] = cam.v8 ? keyAtS(ks, u, cam.glide) : keyAt5(ks, u);
  const focus = cam.foc ? keyAt5(cam.foc, u)[0] : 0;
  let dx = 0, dy = 0;
  if (N > 0) { const per = (w: number) => (2 * Math.PI * Math.max(1, Math.round((N * w) / (2 * Math.PI)))) / N;
    const hh = cam.hand ?? (cam.smooth ? 0.55 : 1);
    dx = (Math.sin(f * per(0.05)) * 6 + Math.sin(f * per(0.13)) * 2.5) * hh; dy = (Math.cos(f * per(0.043)) * 5 - 5) * hh; roll += Math.sin(f * per(0.031)) * 0.35 * hh; }
  if (cam.smooth) (cam.hits ?? []).forEach((h) => { const q = (t - h * d + 4) / 36; if (q >= 0 && q < 1) z += 0.045 * Math.sin(Math.PI * Math.pow(q, 0.6)); });
  else (cam.hits ?? []).forEach((h) => { const q = (t - h * d) / 30; if (q >= 0 && q < 1) { const e = Math.exp(-q * 5);
    z += 0.075 * e; dx += Math.sin(q * 46) * 30 * e; dy += Math.cos(q * 53) * 22 * e; roll += Math.sin(q * 38) * 1.6 * e; } });
  (cam.jolts ?? []).forEach((h) => { const q = (t - h * d) / 26; if (q >= 0 && q < 1) { const e = Math.exp(-q * 4.2) * (1 - q);
    z += 0.028 * e; dx += Math.sin(q * 36) * 15 * e; dy += Math.cos(q * 43) * 12 * e; roll += Math.sin(q * 29) * 0.8 * e; } });
  (cam.punch ?? []).forEach((p) => { const q = (t - p * d) / 10; if (q >= 0 && q < 1) z += 0.06 * Math.sin(q * Math.PI) * (1 - q * 0.4); });
  const shk = cam.shakeU ? [cam.shakeU[0] * d, cam.shakeU[1] * d] : undefined;
  if (shk && t >= shk[0] && t <= shk[1]) { const a = 1 - (t - shk[0]) / (shk[1] - shk[0]); dx += Math.sin(t * 2.7) * 16 * a; dy += Math.cos(t * 3.1) * 12 * a; }
  let wk = cam.whip && t < 6 ? 1 - ez5(t / 6) : 0;
  (cam.whips ?? []).forEach((w) => { const q = t - w * d; if (q >= 0 && q < 6) wk = Math.max(wk, 1 - ez5(q / 6)); });
  dx += wk * (cam.smooth ? 150 : 360);
  if (cam.v8 && !cam.smooth) [...(cam.whip ? [0] : []), ...(cam.whips ?? [])].forEach((w) => { const q = t - w * d - 6; if (q >= 0 && q < 10) dx -= Math.sin((q / 10) * Math.PI) * 18 * (1 - q / 10); });
  return { fx, fy, z, dx, dy, wk, focus, roll, v7: true };
};
// the scene transform of a camera state (v7: look-at camera with roll; older: zoom about an anchor point)
type CamState = ReturnType<typeof camV7>;
const camTf = (c: CamState) => c.v7
  ? `translate(${c.dx} ${c.dy}) rotate(${c.roll} ${SW / 2} ${SH / 2}) translate(${SW / 2} ${SH / 2}) scale(${c.z}) translate(${-c.fx} ${-c.fy})`
  : `translate(${c.dx} ${c.dy}) translate(${c.fx} ${c.fy}) scale(${c.z}) translate(${-c.fx} ${-c.fy})`;
// screen position of the world point under the screen centre: its speed between frames drives the motion blur
const blurOf = (a: CamState, b: CamState) => {
  const pt = (c: CamState) => { const wx = 540, wy = 960; return [SW / 2 + c.z * (wx - c.fx) + c.dx, SH / 2 + c.z * (wy - c.fy) + c.dy]; };
  const p = pt(a), q = pt(b), vz = Math.abs(a.z - b.z) * 900;
  return [Math.min(22, Math.abs(p[0] - q[0]) * 0.32 + vz * 0.12), Math.min(22, Math.abs(p[1] - q[1]) * 0.32 + vz * 0.12)];
};

// storyboard still: one beat of a story at time t of an assumed beat length d (no timeline needed), through the camera
export const StickBeat: React.FC<{ slug: string; i: number; t: number; d?: number }> = ({ slug, i, t, d = 150 }) => {
  const sh = (SHOTS[slug] ?? MORGAN_SHOTS)[i], Shot = sh.fn;
  const c: CamState = CAMS[slug]?.[i]?.kf || CAMS[slug]?.[i]?.v7 ? camAt(slug, i, t, d, t, 0) : { fx: 540, fy: 960, z: 1, dx: 0, dy: 0, wk: 0, focus: 0, roll: 0, v7: false };
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
        <PaperBg w={SW} h={SH} />
        <g transform={camTf(c)}>
          <CamCtx.Provider value={{ focus: c.focus, zoom: c.z, par: c.v7, fx: c.fx, fy: c.fy }}><Shot t={t} d={d} /></CamCtx.Provider>
        </g>
        {sh.light ? <Grade l={sh.light} t={t} /> : <rect width={SW} height={SH} fill="url(#vign)" />}
      </svg>
    </AbsoluteFill>
  );
};

export const StickShort: React.FC<StickShortProps> = ({ slug, beats = [], fps = 30 }) => {
  const f = useCurrentFrame();
  if (!beats.length) return null;
  let bi = beats.findIndex((b) => f >= b.from && f < b.from + b.dur);
  if (bi < 0) bi = beats.length - 1;
  // 60 fps (2026-12-15): all shot, camera and caption motion is written in 30-fps time units; at 60 fps each unit is
  // sampled twice (k = 0.5), so motion is twice as fluid with the same timing. Old 30-fps videos: k = 1, unchanged.
  const k = 30 / fps, b = beats[bi], t = (f - b.from) * k, d = b.dur * k;
  const shots = SHOTS[slug] ?? MORGAN_SHOTS;
  const cur = shots[Math.min(bi, shots.length - 1)], Shot = cur.fn;
  // handheld drift is periodic over the whole video so the last frame matches the first (seamless loop)
  const N = beats[beats.length - 1].from + beats[beats.length - 1].dur;
  const cs = camAt(slug, bi, t, d, f * k, N * k), { fx, fy, z, wk, focus } = cs;
  const camPrev = cs.v7 && t >= 1 ? camAt(slug, bi, t - 1, d, (f - 1 / k) * k, N * k) : null;
  const cutNow = !!(CAMS[slug]?.[bi] as Cam | undefined)?.cleanCuts && !!camPrev && (Math.abs(cs.fx - camPrev.fx) + Math.abs(cs.fy - camPrev.fy) > 60 || Math.abs(cs.z - camPrev.z) > 0.06);
  const mbK = (CAMS[slug]?.[bi] as Cam | undefined)?.mb ?? 1, mb = camPrev && !cutNow ? blurOf(cs, camPrev).map((v) => v * mbK) : [0, 0], mbOn = mb[0] + mb[1] > 1.2;
  const cap = chunks(beats).filter((c) => c.s <= f / fps + 0.02).pop();
  const capT = cap ? (f - Math.round(cap.s * fps)) * k : 0;
  const keys = (KEYS[slug] ?? [])[cap?.beat ?? 0] ?? [];
  const showCap = cap && f / fps < (beats[cap.beat].words[beats[cap.beat].words.length - 1].e + 0.6);
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
        <defs><filter id="capGlow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation={22} /></filter><filter id="whip" x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation={`${wk * 26 + mb[0]} ${mb[1]}`} /></filter></defs>
        <PaperBg w={SW} h={SH} />
        <g filter={wk > 0.02 || mbOn ? "url(#whip)" : undefined}>
          <g transform={camTf(cs)}>
            <rect x={-200} y={-200} width={SW + 400} height={SH + 400} fill={PAPER} />
            <PaperBg w={SW} h={SH} />
            <CamCtx.Provider value={{ focus, zoom: z, par: cs.v7, fx, fy }}><Shot t={t} d={d} /></CamCtx.Provider>
          </g>
        </g>
        {cur.light && cur.lightTo && cur.lightAt ? (() => { const q = Math.max(0, Math.min(1, (t / d - cur.lightAt![0]) / (cur.lightAt![1] - cur.lightAt![0]))), m = q * q * (3 - 2 * q);
          return <><g opacity={1 - m}><Grade l={cur.light!} t={f * k} /></g>{m > 0 && <g opacity={m}><Grade l={cur.lightTo!} t={f * k} /></g>}</>; })()
          : cur.light ? <Grade l={cur.light} t={f * k} /> : <rect width={SW} height={SH} fill="url(#vign)" />}
        {showCap && cap && <Caption clear={shots[bi].light === "bright"} ch={cap} t={capT} keys={keys} dark={slug === "garrett-morgan" && cap.beat === 8} />}
      </svg>
      <Audio src={staticFile(`stick/${slug}/mix.wav`)} />
    </AbsoluteFill>
  );
};
export { cl };
