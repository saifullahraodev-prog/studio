// Emotional Shorts · Day 4 ("FAST") · same song + beat grid as Day 3: one long hook scene, then cuts on the beat.
// Script: videos/2026-12-13-day04-fast/script.md. Song "ELECTROSOULS" from 0:30.00, drop at video 9.17 s (white flash),
// calm part at beat 60 (back to now: he breaks the tape), end at beat 66.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { BOLD, W, H } from "./kit";
import { AlarmClock } from "./day01-sets";
import { Stick } from "./day01-cast";
import { ClipCtx, useClip, win, clamp01, ease, la, lerp } from "./people";
import type { LegSet } from "./people";
import { Bubble, Cool, Defs, Motes, Plate, Pop, breathe } from "./day01";
import { CLUB, KID, KID2, Runner, SPEC_A, SPEC_B, VOLUNTEER, run, runCycle, runStride } from "./day04-cast";
import { Awl, Belt, Breath, Car, FastCaption, FinishTape, HangingShoes, IcePack, KidBike, MarathonFlyer, Medal, Pant, Shoe, ShoePair, SnowPrints, SoleHole, Splash } from "./day04-props";
import { HookSide, EndSide } from "./day04-hook";
import { BLUE } from "./day04-sets";
import { INKC } from "./day01-sets";
import { LifeCtx, OUT_FPS, antic, authorF, camEase, secF, sp, stag } from "./motion";
import { F_5K, F_HALL, F_HILL, F_PARK, F_RFLAT, F_STR, Set5K, SetFinishLine, SetHill, SetPark, SetRunFlat, SetRunHallway, SetRunStreet, hillY } from "./day04-sets";

/* ---------- beat grid (identical to Day 3) ---------- */
export const D4_DROP = 9.17, D4_BEAT = 0.49633;
const fr = secF;                                   // seconds -> author frames on the 60 fps grid
const beatF = (k: number) => fr(D4_DROP + k * D4_BEAT);

/* ---------- posing helpers ---------- */
type Pt = [number, number];
type Arm = [Pt, Pt];
const lp = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const elb = (h: Pt, k = 1): Pt => {
  const S: Pt = [0, -368], dx = h[0] - S[0], dy = h[1] - S[1], L = Math.hypot(dx, dy) || 1;
  const b = Math.sqrt(Math.max(0, 80 * 80 - (L / 2) ** 2)) * k;
  return [(S[0] + h[0]) / 2 - (dy / L) * b, (S[1] + h[1]) / 2 + (dx / L) * b];
};
const armTo = (h: Pt, k = 1): Arm => [elb(h, k), h];
const toL = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, off = 0): Pt => {
  const lx = ((w[0] - x) / s) * (flip ? -1 : 1), ly = (w[1] - G) / s - off;
  const a = (-lean * Math.PI) / 180, dx = lx, dy = ly + 214;
  return [dx * Math.cos(a) - dy * Math.sin(a), -214 + dx * Math.sin(a) + dy * Math.cos(a)];
};
const toW = (x: number, G: number, s: number, flip: boolean, lean: number, p: Pt, off = 0): Pt => {
  const a = (lean * Math.PI) / 180, dx = p[0], dy = p[1] + 214;
  const rx = dx * Math.cos(a) - dy * Math.sin(a), ry = -214 + dx * Math.sin(a) + dy * Math.cos(a);
  return [x + (flip ? -1 : 1) * rx * s, G + (ry + off) * s];
};
const reach = (x: number, G: number, s: number, flip: boolean, lean: number, w: Pt, k = 0.8, off = 0): Arm => armTo(toL(x, G, s, flip, lean, w, off), k);
const REST_F: Arm = [[6, -290], [8, -212]], REST_B: Arm = [[-6, -290], [-4, -212]];
const P: React.FC<any> = (p) => <Stick eye="open" {...p} />;
const mouthW = (x: number, G: number, s: number, lean = 0, flip = false): Pt => toW(x, G, s, flip, lean, [50, -425]);
const headW = (x: number, G: number, s: number, lean = 0, flip = false): Pt => toW(x, G, s, flip, lean, [4, -440]);
const CROSS = { armF: [[30, -296], [-14, -318]] as Arm, armB: [[-26, -298], [22, -326]] as Arm };
const CLAP = (k: number) => ({ armF: [[40, -300], [52 - 8 * k, -360]] as Arm, armB: [[30, -302], [58 + 8 * k, -364]] as Arm });
/** The runner mid-run. sp = cycle speed, effort 0..1. Bobs on each stride. */
const RunAt: React.FC<{ x: number; G: number; s: number; f: number; build: number; sp?: number; effort?: number; flip?: boolean; ph0?: number; [k: string]: any }> = ({ x, G, s, f, build, sp = 0.34, effort = 0.6, flip, ph0 = 0, ...rest }) => {
  const ph = f * sp + ph0, r = run(ph, effort), bob = -Math.abs(Math.sin(ph)) * 10 * s;
  return <Runner build={build} x={x} y={G + bob} s={s} flip={flip} legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={5 + 7 * effort} {...rest} />;
};
const Rider: React.FC<{ x: number; G: number; k: number; f: number; look: any }> = ({ x, G, k, f, look }) => (
  <g><KidBike x={x} y={G} s={1.05 * k} f={f} /><Stick x={x - 28 * k} y={G - 63 * k} s={0.55 * k} look={look} legs="sit" eye="open" tilt={-6} lean={14} armF={[[66, -300], [134, -250]]} armB={[[60, -300], [128, -254]]} /></g>
);
const Flat: React.FC<{ f: number; id: string; dark?: number; pd?: number }> = ({ f, id, dark = 0, pd = 0.1 }) => <Plate dark={pd}><SetRunFlat f={f} id={id} dark={dark} /></Plate>;
const Street: React.FC<{ f: number; id: string; look: "morning" | "rain" | "snow" | "dawn" }> = ({ f, id, look }) => <Plate dark={look === "snow" ? 0.1 : 0.04}><SetRunStreet f={f} id={id} look={look} /></Plate>;
const GSTR = 1740, SSTR = 1.85;

/* =========================================================================================
   HOOK · the marathon finish line. Two spectators; he comes down the road; freeze before the tape.
   ========================================================================================= */
const SAX = 90, SBX = 300, SG = 1990, SS = 2.0;
const TAPE_Y = 1640 - 214 * 1.6;
const runPath = (f: number) => { const u = Math.pow(clamp01(f / 255), 1.7); return { u, G: lerp(1050, 1640, u), s: lerp(0.2, 1.6, u), x: lerp(548, 560, u) }; };
const FrontRail: React.FC = () => (
  <g>
    {[0, 90, 180, 270, 360, 450].map((x) => <line key={x} x1={x} y1={1560} x2={x} y2={1780} stroke="#9aa0a6" strokeWidth={10} />)}
    {[1560, 1700].map((y) => <g key={y}><line x1={-20} y1={y} x2={480} y2={y} stroke="#121416" strokeWidth={20} /><line x1={-20} y1={y} x2={480} y2={y} stroke="#b4b9be" strokeWidth={12} /></g>)}
  </g>
);
/** Speech bubble: springs in (slight overshoot), eases out. */
const PopS: React.FC<{ f: number; a: number; b: number; c: number; d: number; cx: number; cy: number; children: React.ReactNode }> = ({ f, a, b, c, d, cx, cy, children }) => {
  const o = clamp01(win(f, a, b) * 1.4) * (1 - win(f, c, d)), sc = (0.86 + 0.14 * sp(f, a, b)) * (1 - 0.06 * win(f, c, d));
  return o <= 0 ? null : <g opacity={o} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>{children}</g>;
};
const LINE_A = ["LOOK AT", "HIM GO."], LINE_B = ["SOME PEOPLE ARE", "JUST BORN FAST."];
const clockAt = (sec: number) => `2:58:${String(Math.min(59, Math.floor(sec))).padStart(2, "0")}`;
const Hook: React.FC = () => {
  const { f } = useClip();
  const rf = Math.min(f, 258);                          // freeze on the song's silence
  const R = runPath(rf);
  const point = antic(f, 48, 60) * (1 - sp(f, 150, 166));
  return (
    <g>
      <Defs /><Plate dark={0.03}><SetFinishLine f={f} id="h1" clock={clockAt(30 + f / 30)} /></Plate>
      <RunAt x={R.x} G={R.G} s={R.s} f={rf} build={4} sp={0.36} effort={0.85} bib="1095" brow={-1} />
      <FinishTape x0={40} x1={1040} y={TAPE_Y} />
      <P x={SAX} y={SG} s={SS} look={SPEC_A} tilt={-4 - 4 * stag(f, 44, 56, 0)} armF={la(REST_F, reach(SAX, SG, SS, false, 0, [SAX + 300, 1110], 0.9), point)} />
      <P x={SBX} y={SG} s={SS} look={SPEC_B} eye="soft" tilt={-6 * sp(f, 120, 136)} lean={-2 * stag(f, 118, 130, 0)} {...CROSS} />
      <FrontRail />
      <PopS f={f} a={50} b={62} c={108} d={118} cx={260} cy={830}>
        <Bubble x={30} y={720} w={440} lines={LINE_A} tail={mouthW(SAX, SG, SS)} fs={48} />
      </PopS>
      <PopS f={f} a={120} b={132} c={214} d={226} cx={560} cy={760}>
        <Bubble x={200} y={640} w={700} lines={LINE_B} tail={mouthW(SBX, SG, SS)} fs={48} />
      </PopS>
    </g>
  );
};

/* =========================================================================================
   MONTAGE
   ========================================================================================= */
const BEDX = 300, BEDG = 1690, BEDS = 1.9;
/** DAY 1 · 5:00. Slumped on the edge of the bed, he slaps the alarm off, straightens up, then looks down at the new shoes. */
const M1Alarm: React.FC = () => {
  const { f } = useClip();
  const x = 220, G = BEDG, s = 1.6;
  const CK: Pt = [545, F_RFLAT - 176];                       // clock on the bedside table
  // two calm actions in one bar (owner 2026-12-14: "a little fast"): slap the alarm (~1 s), then look at the shoes (~1 s)
  const slap = antic(f, 7, 15, 0.18, 4) * (1 - sp(f, 20, 34));   // arm: pull back, slap, return
  const torso = stag(f, 3, 14, 0) * (1 - sp(f, 20, 36));       // torso leans toward the clock first, head follows
  const look = sp(f, 30, 48);                                   // then he looks down at the new shoes and stays
  const lean = 16 + 14 * torso + 6 * look;
  const tilt = 24 - 12 * torso + 2 * look;
  const knee: Pt = [x + 96 * s, G - 112 * s];
  const handF = la(reach(x, G, s, false, lean, knee, 0.8, 105), reach(x, G, s, false, lean, [CK[0] - 14, CK[1] - 60], 0.6, 105), clamp01(slap));
  return (
    <g>
      <Defs /><Flat f={f} id="m1" dark={0.6} pd={0.2} />
      <AlarmClock x={CK[0]} y={CK[1]} s={0.8} t="5:00" on={f >= 13 ? 0.18 : f % 10 < 6 ? 1 : 0.25} />
      <ShoePair x={560} y={F_RFLAT + 34} s={1.1} tag />
      <Runner build={0} shoe="#7d838a" x={x} y={G} s={s} legs="sit" eye={f < 12 ? "shut" : look > 0.4 ? "down" : "soft"} brow={0.4} lean={lean} tilt={tilt}
        armF={handF} armB={reach(x, G, s, false, lean, [knee[0] - 40, knee[1] + 6], 0.8, 105)} />
    </g>
  );
};
/** DAY 1 · first run. Two actions in one bar: a heavy jog in (~1 s), then he grabs the lamp post, bent over, panting (~1 s). */
const BENT: LegSet = { B: [[-4, -106], [-28, 0]], F: [[40, -100], [22, 0]], off: 9 };
const blendLegs = (a: LegSet, b: LegSet, k: number): LegSet => ({ B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], off: lerp(a.off, b.off, k) });
const M2Lamp: React.FC = () => {
  const { f } = useClip();
  const G = GSTR, s = SSTR, POST = 300;
  // he comes in from the right, running left toward the lamp post on the left of the street
  const X1 = 600;                                           // where he stops, an arm's length from the post
  const u = clamp01(f / 28), x = lerp(1280, X1, 1 - Math.pow(1 - u, 2));   // jog in, slowing to a stop
  const r = runCycle((1280 - x) / (runStride(0.3) * s), 0.3);
  const stop = sp(f, 22, 36);                               // run pose -> bent over
  const heave = Math.sin(f * 0.55) * stop;                  // panting
  const lean = lerp(r.lean, 30, stop) + 2 * heave;
  const post: Pt = [POST + 4, 1150];
  const knee: Pt = toW(x, G, s, true, 0, [40, -100]);
  const armF = la(r.armF, reach(x, G, s, true, lean, post, 0.6), stop);
  const armB = la(r.armB, reach(x, G, s, true, lean, [knee[0] + 6, knee[1] - 16], 0.8), stop);
  const h = headW(x, G + BENT.off * s * stop, s, lean, true);
  return (
    <g>
      <Defs /><Street f={f} id="m2" look="morning" />
      <Runner build={0} flip x={x} y={G} s={s} footRoll={stop < 0.5} legsCustom={blendLegs(r.legs, BENT, stop)} lean={lean} eye="shut" brow={1} tilt={4 + 6 * stop} armF={armF} armB={armB} />
      <g transform={`translate(${2 * (h[0] - 34)} 0) scale(-1 1)`}><Pant x={h[0] - 34} y={h[1] + 6} s={s * 0.8} k={stop > 0.3 ? (heave + 1) / 2 : 0.4} /></g>
    </g>
  );
};
/** DAY 6 · the CITY MARATHON flyer goes on the fridge, he circles the date with a blue marker, then lowers his hand so we read it. */
const M3Flyer: React.FC = () => {
  const { f } = useClip();
  const x = 740, G = 1700, s = 1.9;
  const put = sp(f, 2, 14), circ = win(f, 16, 38), done = sp(f, 40, 54);
  const fl: Pt = lp([900, 1180], [985, 1070], put);
  const date: Pt = [fl[0], fl[1] + 43];                                  // "OCT 12" on the flyer (s 0.7)
  const a = circ * Math.PI * 2;
  const tip: Pt = [date[0] + 46 * Math.cos(a), date[1] + 17 * Math.sin(a)];
  const lift: Pt = [0, -10 * sp(f, 12, 16) * (1 - sp(f, 16, 20))];      // small lift before the pen touches
  const handPen: Pt = [tip[0] - 50 + lift[0], tip[1] + 34 + lift[1]];   // fist holds the marker below-left of the tip
  const hand = lp(handPen, [handPen[0] - 70, handPen[1] + 180], done);
  const tipNow = lp(tip, [tip[0] - 70, tip[1] + 180], done);
  return (
    <g>
      <Defs /><Flat f={f} id="m3" />
      <MarathonFlyer x={fl[0]} y={fl[1]} s={0.7} r={lerp(-8, 2, put)} circle={circ} />
      <Runner build={0} x={x} y={G} s={s} eye="open" brow={-0.5 - 0.5 * done} tilt={-4 + 4 * done}
        armF={f < 12 ? REST_F : reach(x, G, s, false, 0, hand, 0.8)} armB={la(reach(x, G, s, false, 0, [fl[0] - 40, fl[1] - 10], 0.8), REST_B, sp(f, 14, 26))} />
      {f >= 12 && <g>
        <line x1={hand[0] - 6} y1={hand[1] + 4} x2={tipNow[0]} y2={tipNow[1]} stroke={INKC} strokeWidth={16} strokeLinecap="round" />
        <line x1={hand[0] - 6} y1={hand[1] + 4} x2={tipNow[0]} y2={tipNow[1]} stroke="#5c6268" strokeWidth={10} strokeLinecap="round" />
        <circle cx={tipNow[0]} cy={tipNow[1]} r={5} fill={BLUE} />
      </g>}
    </g>
  );
};
/** DAY 19 · rain: a car splashes him; he keeps going. */
/** A wave of puddle water thrown up by a wheel: rises over the runner's head (x0, top), curls toward him and crashes down. t 0..1. */
const Drench: React.FC<{ x0: number; top: number; t: number }> = ({ x0, top, t }) => {
  if (t <= 0 || t >= 1) return null;
  const k = Math.sin(Math.min(1, t * 1.7) * Math.PI / 2), fall = Math.max(0, t - 0.5) * 2;
  const y = lerp(1880, top, k) + fall * 420, B = 1880;
  const d = `M${x0 + 300},${B} C${x0 + 280},${y + 260} ${x0 + 150},${y} ${x0 - 40},${y + 10} Q${x0 - 210},${y + 30} ${x0 - 250},${y + 170}`
    + ` L${x0 - 170},${y + 130} Q${x0 - 60},${y + 110} ${x0 + 40},${y + 280} L${x0 + 60},${B} Z`;
  return (
    <g opacity={0.85 * (1 - Math.max(0, t - 0.65) * 2.8)}>
      <path d={d} fill="#cfdde8" opacity={0.75} stroke={INKC} strokeWidth={4} strokeLinejoin="round" />
      {Array.from({ length: 14 }).map((_, i) => { const u = (i * 37) % 100 / 100; return <circle key={i} cx={x0 - 260 + u * 520} cy={y - 30 - ((i * 53) % 90) + fall * (200 + u * 300)} r={8 + (i % 4) * 4} fill="#e8eef3" stroke={INKC} strokeWidth={2} />; })}
    </g>
  );
};
const M4Splash: React.FC = () => {
  // two actions in one bar: a car hits the puddle and drenches him (~1 s), he flinches, shakes it off and keeps jogging (~1 s)
  const { f } = useClip();
  const G = GSTR, s = SSTR, E = 0.45;
  const x = lerp(250, 560, f / 60);
  const r = runCycle((x - 250) / (runStride(E) * s), E);
  // real scale (owner 2026-12-14): a car is ~0.8x a person's height and ~2.5x as long, so it is bigger than him and passes fast
  const PX = 470, cs = 3.6;                                   // the puddle, on the road just ahead of him
  const cx = lerp(2400, -1500, (f - 14) / 24);                // car drives right -> left
  const hit = (f - 22.5) / 24;
  const flinch = sp(f, 23, 29) * (1 - sp(f, 34, 48));
  const lean = r.lean - 16 * flinch;
  const h = headW(x, G, s, lean);
  const shield: Arm = reach(x, G, s, false, lean, [h[0] + 30, h[1] + 20], 0.6);
  const armF = la(r.armF, shield, flinch);
  const drip = f > 26 ? clamp01((f - 26) / 6) : 0;
  return (
    <g>
      <Defs /><Street f={f} id="m4" look="rain" />
      <Runner build={1} x={x} y={G} s={s} footRoll legsCustom={r.legs} lean={lean} armF={armF} armB={r.armB}
        eye={flinch > 0.3 ? "shut" : f > 40 ? "open" : "down"} brow={f > 40 ? -0.6 : 1} tilt={-6 * flinch} />
      {drip > 0 && <g opacity={drip}>{Array.from({ length: 9 }).map((_, i) => {
        const ox = [-50, -20, 10, 40, -60, 30, -10, 55, -35][i] * s * 0.5, oy = [0, 30, 10, 40, 120, 140, 200, 230, 260][i];
        const t = ((f * 0.06 + i * 0.37) % 1);
        return <ellipse key={i} cx={h[0] + ox} cy={h[1] + oy + t * 260} rx={5} ry={9} fill="#cfdce6" stroke={INKC} strokeWidth={2} opacity={1 - t} />;
      })}</g>}
      <Drench x0={x} top={h[1] - 200} t={(f - 22) / 18} />{/* behind the car: the wave rises over the roof and crashes on him */}
      <Car x={cx} y={1900} s={cs} />
    </g>
  );
};
/** DAY 33 · park: two kids on bikes overtake him easily (half a bar). Real scale: a kid on a bike reaches his chest. */
const M5Bikes: React.FC = () => {
  const { f } = useClip();
  const G = 1730, s = 1.7, E = 0.5;
  const x = lerp(380, 480, f / 30);
  const r = runCycle((x - 380) / (runStride(E) * s) + 0.3, E);
  const k1 = 2.25, k2 = 2.15;
  const x1 = lerp(-500, 1500, f / 30), x2 = lerp(-900, 1150, f / 30);
  const pass = clamp01((x1 - x) / 500);
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetPark f={f} id="m5" /></Plate>
      <Runner build={1} x={x} y={G} s={s} footRoll legsCustom={r.legs} lean={r.lean} armF={r.armF} armB={r.armB}
        eye={pass > 0.2 ? "open" : "down"} brow={1} tilt={pass > 0.2 ? -6 : 0} />
      <Rider x={x2} G={1790} k={k2} f={f + 4} look={KID2} />
      <Rider x={x1} G={1800} k={k1} f={f} look={KID} />
    </g>
  );
};
/** DAY 34 · same path: he speeds up anyway. */
const M6Faster: React.FC = () => {
  // half a bar: jaw set, he pushes from a jog into a real run (effort 0.5 -> 0.95, stride and speed grow)
  const { f } = useClip();
  const G = 1730, s = 1.7;
  const eff = (t: number) => 0.5 + 0.45 * sp(t, 2, 22);
  const spd = (t: number) => lerp(5, 17, (eff(t) - 0.5) / 0.45);   // body units per author frame
  let x = 300, ph = 0.1;
  for (let t = 0; t < f; t += 0.5) { const v = spd(t) * 0.5; x += v; ph += v / (runStride(eff(t)) * s); }
  const E = eff(f), r = runCycle(ph, E);
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetPark f={f} id="m6" /></Plate>
      <Runner build={1} x={x} y={G} s={s} footRoll legsCustom={r.legs} lean={r.lean + 3 * E} armF={r.armF} armB={r.armB}
        eye="open" brow={-1} tilt={-4} />
    </g>
  );
};
/** DAY 70 · snow at night, breath clouds, footprints. */
const M7Snow: React.FC = () => {
  // one bar: he runs through the snow at night, steady now; a breath cloud on every other step, footprints stay where he landed
  const { f } = useClip();
  const G = GSTR, s = SSTR, E = 0.6, X0 = 220;
  const x = lerp(X0, 600, f / 60);
  const step = runStride(E) * s / 2;                          // ground covered per footfall
  const ph = (x - X0) / (runStride(E) * s) + 0.05;
  const r = runCycle(ph, E);
  const m = mouthW(x, G, s, r.lean);
  const prints: number[] = [];
  for (let px = X0 - 8 * step; px < x - 70; px += step) prints.push(px);
  return (
    <g>
      <Defs /><Street f={f} id="m7" look="snow" />
      {prints.map((px, i) => <ellipse key={i} cx={px} cy={G + 10 + (i % 2) * 16} rx={36} ry={9} fill="#5d6873" opacity={0.85} />)}
      <Runner build={1} x={x} y={G} s={s} footRoll legsCustom={r.legs} lean={r.lean} armF={r.armF} armB={r.armB} eye="open" brow={-0.4} />
      <Breath x={m[0]} y={m[1]} s={1.3} t={(ph * 2 % 2) / 2} />
    </g>
  );
};
/** DAY 120 · his first 5K: last in, the banner is already coming down. */
const STAND: LegSet = { B: [[-8, -106], [-14, 0]], F: [[8, -106], [14, 0]], off: 0 };
const M8Last: React.FC = () => {
  // two actions in one bar: a volunteer unties one end of the finish banner and it swings down to hang from the far pole,
  // while he jogs in last (~1 s); he slows to a stop past it, head down (~1 s). Real scale: the banner is ~2 m up, above his head.
  const { f } = useClip();
  const G = GSTR, s = SSTR, E = 0.3, X0 = -120, X1 = 520;
  const u = clamp01(f / 34), x = lerp(X0, X1, 1 - Math.pow(1 - u, 2));
  const r = runCycle((x - X0) / (runStride(E) * s), E);
  const stop = sp(f, 28, 42);
  const vx = 960, vG = 1730, vs = 1.8;
  const swing = f < 6 ? 0 : 84 * (1 - Math.exp(-(f - 6) / 7) * Math.cos((f - 6) / 4.2));   // falls, overshoots a little, settles
  // after untying, the arm swings out to the side and down (never across his face)
  const down = sp(f, 7, 20);
  const hand: Pt = down < 0.5 ? lp([936, 700], [1090, 1020], down * 2) : lp([1090, 1020], [1010, 1330], down * 2 - 1);
  return (
    <g>
      <Defs /><Plate dark={0.06}><Set5K f={f} id="m8" banner={0} /></Plate>
      <g transform={`translate(150 620) rotate(${swing})`}>
        <path d="M0,0 L780,0 L780,120 Q390,150 0,120 Z" fill="#c9cdd1" stroke={INKC} strokeWidth={5} strokeLinejoin="round" />
        <text x={390} y={92} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={74} letterSpacing={8} fill={INKC}>5K FUN RUN</text>
      </g>
      <P x={vx} y={vG} s={vs} look={VOLUNTEER} flip eye="soft" armF={reach(vx, vG, vs, true, 0, hand, 0.9)} armB={REST_B} />
      <Runner build={1} x={x} y={G} s={s} footRoll={stop < 0.5} legsCustom={blendLegs(r.legs, STAND, stop)} lean={lerp(r.lean, 6, stop)}
        armF={la(r.armF, REST_F, stop)} armB={la(r.armB, REST_B, stop)} eye="down" brow={1} tilt={10 * stop} />
    </g>
  );
};
/** DAY 180 · ice pack on the knee (close). */
const M9Ice: React.FC = () => {
  // half a bar, one action: he lowers the ice pack onto the sore knee, flinches at the cold, then settles, eyes shut
  const { f } = useClip();
  const press = clamp01(antic(f, 3, 10, 0.15, 3));
  const flinch = sp(f, 9, 13) * (1 - sp(f, 14, 28));
  const lean = 4 - 6 * flinch, tilt = 10 - 12 * flinch;
  const knee = toW(BEDX, BEDG, BEDS, false, lean, [106, -214], 105);
  const pk: Pt = [knee[0] + 4, knee[1] - 34 - 90 * (1 - press) - 6 * flinch];
  const cold = clamp01((f - 10) / 6) * (1 - clamp01((f - 26) / 6));
  return (
    <g>
      <Defs /><Flat f={f} id="m9" />
      <Runner build={1} x={BEDX} y={BEDG} s={BEDS} legs="sit" eye={f < 9 ? "down" : "shut"} brow={1} lean={lean} tilt={tilt}
        armF={reach(BEDX, BEDG, BEDS, false, lean, [pk[0] + 10, pk[1] - 6], 0.8, 105)} armB={reach(BEDX, BEDG, BEDS, false, lean, [pk[0] - 44, pk[1] + 4], 0.8, 105)} />
      <IcePack x={pk[0]} y={pk[1]} s={0.75} r={-8} />
      {cold > 0 && <g opacity={0.8 * cold} fill="none" stroke="#dfe9f1" strokeWidth={5} strokeLinecap="round">
        {[-40, 0, 40].map((ox, i) => { const y0 = pk[1] - 60 - (f - 10) * 2 - i * 6; return <path key={i} d={`M${pk[0] + ox},${y0} q10,-14 0,-28 q-10,-14 0,-28`} />; })}
      </g>}
    </g>
  );
};
/** DAY 181 · ties his laces anyway (close on the shoe). */
const M10Laces: React.FC = () => {
  // half a bar: bent right over the shoe he ties the laces (two loops), then tugs them tight
  const { f } = useClip();
  const lean = 52, tilt = 20;
  const knot: Pt = [BEDX + 118 * BEDS, BEDG - 36];
  const a = Math.min(f, 18) * 0.75, tug = clamp01(antic(f, 18, 25, 0.2, 3));
  const hF: Pt = f < 18 ? [knot[0] + 20 + Math.cos(a) * 22, knot[1] - 12 + Math.sin(a) * 14] : [knot[0] + 20 + 50 * tug, knot[1] - 14 - 26 * tug];
  const hB: Pt = f < 18 ? [knot[0] - 16, knot[1] - 8] : [knot[0] - 16 - 44 * tug, knot[1] - 12 - 22 * tug];
  return (
    <g>
      <Defs /><Flat f={f} id="m10" />
      <Runner build={1} x={BEDX} y={BEDG} s={BEDS} legs="sit" eye="down" brow={-0.6} lean={lean} tilt={tilt}
        armF={reach(BEDX, BEDG, BEDS, false, lean, hF, 0.9, 105)} armB={reach(BEDX, BEDG, BEDS, false, lean, hB, 0.9, 105)} />
      <path d={`M${knot[0]},${knot[1]} Q${(knot[0] + hF[0]) / 2},${knot[1] + 10} ${hF[0]},${hF[1]} M${knot[0]},${knot[1]} Q${(knot[0] + hB[0]) / 2},${knot[1] + 10} ${hB[0]},${hB[1]}`} fill="none" stroke="#f2f4f6" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
/** DAY 300 · top of the hill at sunrise, catching his breath, looking at the city. */
const M11Hill: React.FC = () => {
  // one bar: he runs up the last of the hill (~1 s), stops on top, hands on hips, chest heaving, looking out over the city
  const { f } = useClip();
  const s = 1.8, E = 0.75, X0 = 300, X1 = 700;
  const u = clamp01(f / 32), x = lerp(X0, X1, 1 - Math.pow(1 - u, 1.6));
  const G = x >= 560 ? F_HILL : hillY(x);
  const r = runCycle((x - X0) / (runStride(E) * s), E);
  const stop = sp(f, 28, 42);
  const heave = Math.sin(f * 0.5) * stop;
  const HIPF: Arm = [[34, -296], [34, -232]], HIPB: Arm = [[-30, -296], [-26, -232]];
  return (
    <g>
      <Defs /><Plate dark={0.02}><SetHill f={f} id="m11" /></Plate>
      <Runner build={2} x={x} y={G} s={s} footRoll={stop < 0.5} legsCustom={blendLegs(r.legs, STAND, stop)} lean={lerp(r.lean, 2 + 2 * heave, stop)}
        armF={la(r.armF, HIPF, stop)} armB={la(r.armB, HIPB, stop)} eye={stop > 0.5 ? "soft" : "open"} brow={-0.6} tilt={lerp(0, -8 + 2 * heave, stop)} />
    </g>
  );
};
/** DAY 420 · in the mirror: the old belt needs a new hole. */
const M12Belt: React.FC = () => {
  const { f } = useClip();
  const x = 540, G = 1700, s = 1.9;
  const punch = clamp01(antic(f, 22, 34, 0.25));
  const belt: Pt = [x + 100, G - 236 * s];
  return (
    <g>
      <Defs /><Flat f={f} id="m12" />
      <defs><clipPath id="m12mir"><rect x={712} y={920} width={156} height={700} rx={8} transform={`rotate(-3 700 ${F_RFLAT})`} /></clipPath></defs>
      <g clipPath="url(#m12mir)" opacity={0.42}><Runner build={2} x={800} y={G - 20} s={s * 0.92} flip eye="down" /></g>
      <Runner build={2} x={x} y={G} s={s} eye={f > 40 ? "open" : "down"} tilt={16 - 20 * sp(f, 40, 52)} lean={6}
        armF={reach(x, G, s, false, 6, [belt[0] - 40, belt[1] - 100 + punch * 80], 0.8)} armB={reach(x, G, s, false, 6, [belt[0] - 60, belt[1] + 6], 0.8)} />
      <Belt x={belt[0]} y={belt[1]} s={0.5} newHole={punch} />
      <Awl x={belt[0] - 20} y={belt[1] - 10 + (1 - punch) * -80} s={0.6} />
    </g>
  );
};
/** DAY 600 · the sole is worn through; the old pair goes on the hook. */
const M13Hook: React.FC = () => {
  // one bar: he shows the worn-through sole (~1 s), then lifts the pair by the laces and hangs it on the hook (~1 s)
  const { f } = useClip();
  const x = 380, G = 1700, s = 1.9;
  const show = sp(f, 2, 12);
  const carry = sp(f, 24, 38);
  const hold: Pt = [560, 1190 - show * 30];
  const hand: Pt = lp([600, 1110], [630, 1062], carry);
  const hung = f >= 38;
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetRunHallway f={f} id="m13" /></Plate>
      {f >= 22 && <HangingShoes x={hung ? 630 : hand[0]} y={hung ? 1060 : hand[1]} s={0.9} sway={hung ? Math.sin((f - 38) * 0.3) * 6 * (1 - win(f, 38, 60)) : 4} />}
      <Runner build={3} x={x} y={G} s={s} eye={f > 40 ? "soft" : "down"} tilt={f > 40 ? -4 : 10}
        armF={f < 22 ? reach(x, G, s, false, 0, hold, 0.8) : la(reach(x, G, s, false, 0, [hand[0], hand[1] + 8], 0.8), REST_F, sp(f, 40, 52))} armB={REST_B} />
      {f < 22 && <SoleHole x={590} y={1150 - show * 30} s={0.55} r={14} />}
    </g>
  );
};
/** DAY 750 · dawn: he leads the running club. */
const M14Club: React.FC = () => {
  // one bar: dawn, he leads the running club; everyone on the real run cycle, each on their own phase
  const { f } = useClip();
  const E = 0.75, x = lerp(560, 760, f / 60);
  const r = runCycle((x - 560) / (runStride(E) * SSTR) + 0.1, E);
  return (
    <g>
      <Defs /><Street f={f} id="m14" look="dawn" />
      {CLUB.map((L, i) => { const cx = x - 220 - i * 190, G = GSTR - 20 - i * 20, s = 1.55 - i * 0.08; const q = runCycle((x - 560) / (runStride(E) * s) + 0.35 + 0.27 * i, E);
        return <Stick key={i} x={cx} y={G} s={s} look={L} shorts tee dim={0.9} eye="open" footRoll legsCustom={q.legs} armF={q.armF} armB={q.armB} lean={q.lean} />; })}
      <Runner build={3} x={x} y={GSTR} s={SSTR} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} brow={-0.6} />
    </g>
  );
};
/** DAY 900 · pinning on the blue race bib (close). */
const M15Bib: React.FC = () => {
  // half a bar: he presses the last safety pin through the bib's corner, lets go and looks down at it
  const { f } = useClip();
  const x = 470, G = 1700, s = 1.9;
  const c = toW(x, G, s, false, 0, [8, -318]);
  const pin = clamp01(antic(f, 3, 11, 0.2, 3));
  const off = sp(f, 15, 26);
  const pF: Pt = [c[0] + 44 + 6 * pin, c[1] - 30 + 8 * pin];
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetRunHallway f={f} id="m15" /></Plate>
      <Runner build={4} x={x} y={G} s={s} eye="down" brow={-0.4 * off} tilt={22} bib="1095"
        armF={la(reach(x, G, s, false, 0, pF, 0.9), REST_F, off)} armB={REST_B} />
      {pin > 0.6 && <circle cx={c[0] + 44} cy={c[1] - 26} r={6} fill="#c9cdd1" stroke={INKC} strokeWidth={2} />}
    </g>
  );
};
/** DAY 1,000 · a medal goes over his head. */
const M16Medal: React.FC = () => {
  const { f } = useClip();
  const x = 430, G = GSTR, s = SSTR;
  const vx = 720, vs = 1.8;
  const k = Math.min(1, sp(f, 0, 16));
  const neck = toW(x, G, s, false, 0, [8, -392]);
  const m: Pt = lp([neck[0] + 120, neck[1] - 210], neck, k);
  return (
    <g>
      <Defs /><Street f={f} id="m16" look="morning" />
      <P x={vx} y={G} s={vs} look={VOLUNTEER} flip eye="soft" armF={k < 1 ? reach(vx, G, vs, true, 0, [m[0] + 30, m[1] - 10], 0.8) : la(reach(vx, G, vs, true, 0, [m[0] + 30, m[1]], 0.8), REST_F, sp(f, 18, 28))} armB={k < 1 ? reach(vx, G, vs, true, 0, [m[0] + 60, m[1]], 0.8) : REST_B} />
      <Runner build={4} x={x} y={G} s={s} eye={k > 0.8 ? "shut" : "soft"} tilt={-8} bib="1095" />
      <Medal x={m[0]} y={m[1]} s={0.85} len={70} n="10K" />
    </g>
  );
};
/** DAY 1,060 · the medal wall, the old shoes, and the flyer: the race is tomorrow (tick). */
const M17Wall: React.FC = () => {
  const { f } = useClip();
  const x = 700, G = 1700, s = 1.9;
  const tick = win(f, 16, 40);
  const pen: Pt = [905 + lerp(30, 90, tick), 900 + Math.sin(tick * 3.14) * -30];
  return (
    <g>
      <Defs /><Plate dark={0.04}><SetRunHallway f={f} id="m17" /></Plate>
      {[110, 175, 240, 305, 370, 435].map((mx, i) => <Medal key={i} x={mx} y={690} s={0.75} len={60 + (i % 2) * 18} r={(i % 3) - 1} n={["5K", "5K", "10K", "10K", "21K", "21K"][i]} />)}
      <HangingShoes x={630} y={1060} s={0.9} />
      <MarathonFlyer x={905} y={900} s={0.75} r={2} circle={1} tick={tick} />
      <Runner build={4} x={x} y={G} s={s} eye="open" tilt={-6}
        armF={tick > 0 && tick < 1 ? reach(x, G, s, false, 0, pen, 0.8) : la(REST_F, reach(x, G, s, false, 0, pen, 0.8), antic(f, 8, 18) * (1 - sp(f, 44, 56)))} />
    </g>
  );
};
/** Flashes (one beat each): the alarm · feet on the wet road · breath in the snow · the old shoes. */
const FlashAlarm: React.FC = () => <g><rect width={W} height={H} fill="#121518" /><AlarmClock x={540} y={1060} s={3} t="5:00" /></g>;
/** Flashes run in place on screen; the street scrolls under them (two tiles) so the feet never slide. */
const Scroll: React.FC<{ dx: number; children: (id: string) => React.ReactNode }> = ({ dx, children }) => {
  const o = ((dx % W) + W) % W;
  return <g><g transform={`translate(${-o} 0)`}>{children("a")}</g><g transform={`translate(${W - o} 0)`}>{children("b")}</g></g>;
};
const FlashFeet: React.FC = () => { const { f } = useClip(); const E = 0.9, ph = f / 11, r = runCycle(ph, E); return (<g><Defs /><Scroll dx={ph * runStride(E) * SSTR}>{(k) => <Street f={f} id={`x2${k}`} look="rain" />}</Scroll><Runner build={3} x={540} y={GSTR} s={SSTR} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} /></g>); };
const FlashBreath: React.FC = () => { const { f } = useClip(); const E = 0.7, ph = f / 13, r = runCycle(ph, E); const m = mouthW(540, GSTR, SSTR, r.lean); return (<g><Defs /><Scroll dx={ph * runStride(E) * SSTR * 0.5}>{(k) => <Street f={f} id={`x3${k}`} look="snow" />}</Scroll><Runner build={2} x={540} y={GSTR} s={SSTR} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} brow={-1} /><Breath x={m[0]} y={m[1]} s={1.4} t={(ph * 2 % 2) / 2} /></g>); };
const FlashShoes: React.FC = () => <g><rect width={W} height={H} fill="#4a4f55" /><rect x={430} y={600} width={220} height={36} rx={6} fill="#6b5a4a" stroke="#121416" strokeWidth={4} /><HangingShoes x={540} y={636} s={2.2} /></g>;

/* =========================================================================================
   END · back to now: he breaks the tape. Spectator B uncrosses his arms and claps.
   ========================================================================================= */
const End: React.FC = () => {
  const { f } = useClip();
  const t = ease(clamp01(f / 34));
  const G = lerp(1640, 1790, t), s = lerp(1.6, 1.8, t), x = 560;
  const broke = win(f, 4, 22);
  const body = stag(f, 6, 18, 0), head = stag(f, 6, 18, 1), up = antic(f, 10, 22, 0.15);
  const clap = sp(f, 34, 44);
  const k = (Math.sin(f * 0.7) + 1) / 2;
  const C = CLAP(k * clap);
  const B = { armF: la(CROSS.armF, C.armF, clap), armB: la(CROSS.armB, C.armB, clap) };
  return (
    <g>
      <Defs /><Plate dark={0.03}><SetFinishLine f={f} id="e1" clock="2:58:41" /></Plate>
      {f < 10
        ? <RunAt x={x} G={G} s={s} f={f + 258} build={4} sp={0.36} effort={0.85} bib="1095" brow={-1} />
        : <Runner build={4} x={x} y={G} s={s} bib="1095" eye="shut" tilt={-10 * head} lean={-4 * body} armF={la(REST_F, [[56, -424], [100, -496]], up)} armB={la(REST_B, [[-40, -432], [-62, -508]], up)} />}
      <FinishTape x0={40} x1={1040} y={TAPE_Y} broken={broke} f={f} push={f < 4 ? f * 8 : 0} />
      <P x={SAX} y={SG} s={SS} look={SPEC_A} eye="wide" tilt={-4} />
      <P x={SBX} y={SG} s={SS} look={SPEC_B} eye={clap > 0 ? "open" : "soft"} brow={clap > 0 ? 1 : undefined} {...B} />
      <FrontRail />
      <Motes seed={44} o={0.1} />
    </g>
  );
};

/* ---------- timeline ---------- */
type Key = [number, number, number, number];
type Shot = { el: React.FC; b0: number; b1: number; cam: Key[]; day: string; label: string; tr?: "cut" | "flash"; count?: [number, number] };
const OPEN_END = -1;
export const DAY04: Shot[] = [
  { el: HookSide, b0: OPEN_END, b1: 0, cam: [[0, 540, 960, 1.0]], day: "", label: "HOOK · side view (3 shots)" },   // camera lives inside HookSide
  { el: M1Alarm, b0: 0, b1: 4, cam: [[0, 390, 1400, 1.62], [60, 400, 1395, 1.54]], day: "DAY 1", label: "5:00 alarm · new shoes", tr: "flash" },
  { el: M2Lamp, b0: 4, b1: 8, cam: [[0, 470, 1360, 1.5], [60, 460, 1350, 1.56]], day: "DAY 1", label: "done at the first lamp post" },
  { el: M3Flyer, b0: 8, b1: 12, cam: [[0, 820, 1120, 1.5], [60, 830, 1120, 1.56]], day: "DAY 6", label: "the marathon flyer" },
  { el: M4Splash, b0: 12, b1: 16, cam: [[0, 520, 1320, 1.2], [60, 540, 1320, 1.25]], day: "DAY 19", label: "rain · splashed" },
  { el: M5Bikes, b0: 16, b1: 18, cam: [[0, 540, 1330, 1.3], [30, 540, 1330, 1.34]], day: "DAY 33", label: "kids overtake him" },
  { el: M6Faster, b0: 18, b1: 20, cam: [[0, 420, 1300, 1.45], [30, 640, 1300, 1.5]], day: "DAY 34", label: "he speeds up anyway" },
  { el: M7Snow, b0: 20, b1: 24, cam: [[0, 380, 1320, 1.4], [60, 600, 1320, 1.4]], day: "DAY 70", label: "snow at night" },
  { el: M8Last, b0: 24, b1: 28, cam: [[0, 560, 1190, 1.0], [60, 560, 1190, 1.04]], day: "DAY 120", label: "first 5K · last in" },
  { el: M9Ice, b0: 28, b1: 30, cam: [[0, 470, 1330, 1.7], [30, 470, 1330, 1.8]], day: "DAY 180", label: "ice pack" },
  { el: M10Laces, b0: 30, b1: 32, cam: [[0, 500, 1400, 1.6], [30, 500, 1400, 1.7]], day: "DAY 181", label: "laces up anyway" },
  { el: M11Hill, b0: 32, b1: 36, cam: [[0, 560, 1040, 1.35], [60, 640, 1040, 1.42]], day: "DAY 300", label: "top of the hill" },
  { el: M12Belt, b0: 36, b1: 40, cam: [[0, 660, 1110, 1.55], [60, 660, 1110, 1.62]], day: "DAY 420", label: "a new hole in the belt" },
  { el: M13Hook, b0: 40, b1: 44, cam: [[0, 520, 1240, 1.5], [60, 540, 1240, 1.55]], day: "DAY 600", label: "worn through · on the hook" },
  { el: M14Club, b0: 44, b1: 48, cam: [[0, 480, 1340, 1.25], [60, 580, 1340, 1.3]], day: "DAY 750", label: "leading the club" },
  { el: M15Bib, b0: 48, b1: 50, cam: [[0, 500, 1070, 1.8], [30, 500, 1070, 1.9]], day: "DAY 900", label: "the race bib" },
  { el: M16Medal, b0: 50, b1: 52, cam: [[0, 560, 1180, 1.6], [30, 560, 1180, 1.68]], day: "DAY 1,000", label: "a medal" },
  { el: M17Wall, b0: 52, b1: 56, cam: [[0, 560, 1100, 1.25], [60, 600, 1100, 1.3]], day: "DAY 1,060", label: "medals · old shoes · tomorrow" },
  { el: FlashAlarm, b0: 56, b1: 57, cam: [[0, 540, 1000, 1.0], [15, 540, 1000, 1.05]], day: "", label: "flash · the alarm", count: [1061, 1070] },
  { el: FlashFeet, b0: 57, b1: 58, cam: [[0, 560, 1690, 2.8], [15, 560, 1690, 3.0]], day: "", label: "flash · wet road", count: [1071, 1080] },
  { el: FlashBreath, b0: 58, b1: 59, cam: [[0, 600, 1060, 2.4], [15, 600, 1060, 2.5]], day: "", label: "flash · breath in snow", count: [1081, 1090] },
  { el: FlashShoes, b0: 59, b1: 60, cam: [[0, 540, 960, 1.0], [15, 540, 960, 1.05]], day: "", label: "flash · the old shoes", count: [1091, 1094] },
  { el: EndSide, b0: 60, b1: 66, cam: [[0, 540, 960, 1.0]], day: "DAY 1,095", label: "NOW · through the tape" },
];
const startF = (S: Shot) => (S.b0 === OPEN_END ? 0 : beatF(S.b0));
export const d4Dur = (i: number) => beatF(DAY04[i].b1) - startF(DAY04[i]);
export const D4_TOTAL = beatF(66);
export const D4_FRAMES = Math.round(D4_TOTAL * (OUT_FPS / 30));   // rendered frames at 60 fps
const camAt = (i: number, f: number): [number, number, number] => {
  const K = DAY04[i].cam;
  let k = 0;
  while (k < K.length - 1 && f > K[k + 1][0]) k++;
  const A = K[k], B = K[Math.min(k + 1, K.length - 1)];
  const t = B[0] === A[0] ? 1 : camEase(clamp01((f - A[0]) / (B[0] - A[0])));
  const punch = i > 0 ? 1 + 0.05 * (1 - win(f, 0, 7)) : 1;
  const z = lerp(A[3], B[3], t) * punch;
  const hw = W / (2 * z), hh = H / (2 * z);
  const x = Math.min(W - hw, Math.max(hw, lerp(A[1], B[1], t)));
  const y = Math.min(H - hh, Math.max(hh, lerp(A[2], B[2], t)));
  return [x, y, z];
};
const camT = (i: number, f: number) => { const [x, y, z] = camAt(i, f); return `translate(${W / 2} ${H / 2}) scale(${z}) translate(${-x} ${-y})`; };
const fmt = (n: number) => n.toLocaleString("en-US");
const Overlay: React.FC<{ i: number; f: number }> = ({ i, f }) => {
  const S = DAY04[i];
  if (i === 0) return <FastCaption o={win(f, 222, 246)} />;
  const day = S.count ? `DAY ${fmt(Math.round(lerp(S.count[0], S.count[1], clamp01(f / d4Dur(i)))))}` : S.day;
  const pop = 1 + 0.08 * (1 - win(f, 0, 6));
  return <g transform={`translate(540 272) scale(${pop}) translate(-540 -272)`}><FastCaption day={day} /></g>;
};
const Framed: React.FC<{ i: number; f: number; still?: boolean }> = ({ i, f, still = false }) => {
  const S = DAY04[i];
  return (
    <ClipCtx.Provider value={{ f, d: d4Dur(i), still }}>
      <LifeCtx.Provider value={{ on: true, f }}>
        <g transform={camT(i, f)}><S.el /></g><Overlay i={i} f={f} />
      </LifeCtx.Provider>
    </ClipCtx.Provider>
  );
};
export type Day04VideoProps = { audio?: string };
export const Day04Video: React.FC<Day04VideoProps> = ({ audio }) => {
  const frame = authorF(useCurrentFrame());       // rendered at 60 fps, authored in 30 fps units
  let i = 0;
  while (i < DAY04.length - 1 && frame >= beatF(DAY04[i].b1)) i++;
  const f = frame - startF(DAY04[i]), S = DAY04[i];
  const fade = win(frame, D4_TOTAL - 20, D4_TOTAL - 1);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
        <Framed i={i} f={f} />
        {S.tr === "flash" && <rect width={W} height={H} fill="#fff" opacity={1 - win(f, 0, 12)} />}
        {i === 0 && <rect width={W} height={H} fill="#fff" opacity={win(f, 268, 275) * 0.9} />}
        <rect width={W} height={H} fill="#000" opacity={fade} />
      </svg>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
export type Day04ShotProps = { shot: number; frame?: number };
export const Day04Shot: React.FC<Day04ShotProps> = ({ shot, frame }) => {
  const i = Math.max(0, Math.min(DAY04.length - 1, shot - 1));
  const f = frame ?? Math.round(d4Dur(i) * 0.6);
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><Framed i={i} f={f} still /></svg></AbsoluteFill>;
};
export const D4BW = 2040, D4BH = 2540;
const BOARD_F = [200, 40, 30, 40, 26, 16, 18, 40, 40, 20, 20, 40, 40, 20, 40, 20, 20, 40, 8, 8, 4, 8, 60];
export const Day04Board: React.FC = () => {
  const cw = 300, ch = 533, g = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D4BW} ${D4BH}`} width="100%" height="100%">
        <text x={g} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 4 · FAST · 23 shots on the beat · stills as framed in the video</text>
        {DAY04.map((S, i) => {
          const x = g + (i % 6) * (cw + 30), y = 80 + Math.floor(i / 6) * (ch + 80);
          const t0 = startF(S) / 30;
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><Framed i={i} f={BOARD_F[i]} still /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 30} fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#ccc">{i + 1} · {t0.toFixed(1)}s · {S.label}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const _d4 = { Cool, Shoe, F_5K, F_HALL, F_PARK, F_STR };
