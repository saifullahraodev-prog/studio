// Day 15 ("TWO DOG TAGS") scenes. Every shot is a function of VIDEO time t (seconds, the pack's beat clock), so the same code
// gives the storyboard stills (Day15Key) and the 60 fps motion test (Day15Hook, shots 1-2 with the music).
// Beat grid: 111.77 BPM, beat 0.536817 s, bar 2.147268 s; video 0 = a bar line, the drop at 17.178 s.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, Easing } from "remotion";
import { W, H } from "./kit";
import { LifeCtx, sp, camEase } from "./motion";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { reach, toWorld } from "./day08-motion";
import { Rifle11 } from "./day11-props";
import { CROUCH, KNEEL } from "./day11-cast";
import { runCycle, runStride } from "./day04-cast";
import type { Legs } from "./day08-cast";
import { HOLD_F, HOLD_B } from "./day13-cast";
import { Blast13 } from "./day13-sets";
import { SetKitchen15, KitchenLight15, KitchenTable15, SetCraft15, CraftLight15, craftPt15, craftScale15, SetBeach15, Sea15, BeachLight15, sand15, WATER15, BULB15, FIRE15, TABLE_TOP15 } from "./day15-sets";
import { Grandpa15, Kid15, YoungG15, Tommy15, TagPair15, DogTag15, BallChain15, Cup15, Teapot15, spoutAt15, Say15, THREAD } from "./day15-cast";

type P = [number, number]; type Arm = [P, P];
export const BEAT = 60 / 111.77, BAR = 4 * BEAT;
export const bt = (bar: number, beat = 1) => (bar - 1) * BAR + (beat - 1) * BEAT;   // video time of bar N, beat b (1-based)
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const ease = Easing.bezier(0.42, 0, 0.2, 1);                      // move: gentle start, settles INTO the beat
const seg = (t: number, a: number, b: number) => ease(c01((t - a) / (b - a)));
/** spring 0..1 that starts at time a (s) and settles over ~d s (channel spring, in 30 fps author units) */
const spT = (t: number, a: number, d = 0.6) => sp(t * 30, a * 30, (a + d) * 30);
/** a list of [time, point] keys -> eased point at t (holds outside) */
const keys = (t: number, k: [number, P][]): P => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) return lp(k[i - 1][1], k[i][1], seg(t, k[i - 1][0], k[i][0]));
  return k[k.length - 1][1];
};
/** keep a SideCam on a 1080x1920 screen-unit set */
const inSet = (c: { s: number; cx: number; cy: number }) => { const hw = W / 2 / c.s, hh = H / 2 / c.s; return { s: c.s, cx: Math.max(hw, Math.min(W - hw, c.cx)), cy: Math.max(hh, Math.min(H - hh, c.cy)) }; };
const keysN = (t: number, k: [number, number][]): number => keys(t, k.map(([a, v]) => [a, [v, 0]] as [number, P]))[0];
/** handheld drift: slow, small, never still (two incommensurate sines per axis) */
const drift = (t: number, a = 1): P => [a * (3.2 * Math.sin(t * 0.83) + 1.4 * Math.sin(t * 2.1 + 1)), a * (2.4 * Math.sin(t * 1.07 + 2) + 1.1 * Math.sin(t * 2.7))];
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">{children}</svg></AbsoluteFill>
);
const LitK: React.FC<{ id: string; s?: number; dir?: P; rim?: string; children: React.ReactNode }> = ({ id, s = 1, dir = [0.4, -1], rim = BULB15, children }) => (
  <Lit10 id={id} dir={dir} rim={rim} shade="#22304a" u={1 / s} rimS={0.55} shadeO={0.3} bloom={0.12}>{children}</Lit10>
);
/** draws `el` twice: whole (behind the table) and again clipped above the table top, so legs hide but arms rest ON it */
const AtTable: React.FC<{ id: string; el: React.ReactNode; back: React.ReactNode }> = ({ id, el, back }) => (
  <g>{el}{back}<defs><clipPath id={`${id}up`}><rect x={-500} y={-500} width={2200} height={TABLE_TOP15 - 6 + 500} /></clipPath></defs><g clipPath={`url(#${id}up)`}>{el}</g></g>
);

const GP: P = [318, 1643], KD: P = [772, 1612];          // seated Grandpa (faces right), the kid (faces left), s .72
const CUP_S = 0.4, POT_S = 0.5, POT_HOME: P = [392, TABLE_TOP15 + 4];
const CUP1_AT: P = [478, TABLE_TOP15 + 4], CUP2_FROM: P = [326, TABLE_TOP15 + 4], CUP2_AT: P = [552, TABLE_TOP15 + 4];
const lift = (p: P, h: number): P => [p[0], p[1] - h];
/** the pot's origin for pouring into a cup: spout tip just over that cup's rim */
const potFor = (cup: P, tilt: number): P => { const sp0 = spoutAt15(0, 0, POT_S, tilt); return [cup[0] - sp0[0] - 6, cup[1] - CUP_S * 62 - 18 - sp0[1]]; };
const potHandle = (o: P, tilt: number): P => { const a = (tilt * Math.PI) / 180, hx = -82 * POT_S, hy = -50 * POT_S; return [o[0] + hx * Math.cos(a) - hy * Math.sin(a), o[1] + hx * Math.sin(a) + hy * Math.cos(a)]; };
/* ===================================================== SHOT 1 · 0.00-4.29 · ECU: the two tags come out ===================================================== */
const S1_END = bt(3);
export const Shot1: React.FC<{ t: number }> = ({ t }) => {
  // MCU: Grandpa at the table, face in frame. His hand lifts the tags off his chest and holds them up to look at them.
  const [dx, dy] = drift(t, 1);
  const k = camEase(c01(t / S1_END)), cam = { s: lerp(3.0, 3.2, k), cx: 400 + dx / 3, cy: 1262 + dy / 3 };
  const rest: P = [GP[0] + 96, TABLE_TOP15 + 2], up: P = [GP[0] + 128, GP[1] - 292];
  // hand: rests on the table, then lifts (spring settles by beat 2), then a slow small breath-sway while he looks
  const kUp = spT(t, 0.2, 0.75), hand: P = [lerp(rest[0], up[0], kUp) + 3 * Math.sin(t * 1.1) * kUp, lerp(rest[1], up[1], kUp) + 4 * Math.sin(t * 1.4 + 1) * kUp];
  const lean = 5 + 3 * kUp, gBody = { x: GP[0], y: GP[1], s: 1, off: 105, lean };
  const armF = reach(gBody, hand, 1), armB = reach(gBody, [GP[0] + 92, TABLE_TOP15 + 2], 1);
  const neckL = toWorld(gBody, [-10, -372]), neckR = toWorld(gBody, [14, -370]);
  // the tags hang from his fingers and swing like a pendulum: kicked by the lift, period 2 beats, damped
  const ts = 0.75, A = 16 * Math.exp(-Math.max(0, t - ts) / 2.4);
  const sw = t < ts ? -10 * kUp : A * Math.sin((2 * Math.PI * (t - ts)) / (2 * BEAT));
  const f = t * 30, fade = c01(t / 0.25);
  return (
    <LifeCtx.Provider value={{ on: true, f }}>
      <SideCam {...inSet(cam)}>
        <SetKitchen15 f={f} id="s1k" table={false} />
        <AtTable id="s1a" back={<KitchenTable15 />} el={<LitK id="s1g" s={2.8}><Grandpa15 id="s1g" x={GP[0]} y={GP[1]} legs="sit" lean={lean} armF={armF} armB={armB} eye={kUp > 0.6 ? "down" : "open"} brow={0.6} tilt={lerp(0, 7, kUp)} tags={false} /></LitK>} />
        <Cup15 id="s1c1" x={CUP2_AT[0]} y={CUP2_AT[1]} s={CUP_S} fill={0} t={t} />
        {/* the chain from round his neck up to his fingers (both sides of the loop) */}
        <BallChain15 a={neckL} b={[hand[0] - 3, hand[1] + 2]} sag={18} d={3} r={1.1} />
        <BallChain15 a={neckR} b={[hand[0] + 3, hand[1] + 3]} sag={12} d={3} r={1.1} />
        <TagPair15 x={hand[0]} y={hand[1] + 8} s={0.46} a1={sw - 7} a2={sw * 0.85 + 7} id="s1tp" />
        <circle cx={hand[0]} cy={hand[1]} r={11} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
      </SideCam>
      <KitchenLight15 f={f} />
      <Say15 x={110} y={260} w={860} lines={["Grandpa…", "why do you wear TWO?"]} tail={[1000, 700]} k={spT(t, bt(2, 1), 0.5)} />
      {fade < 1 && <rect width={W} height={H} fill="#000" opacity={1 - fade} />}
    </LifeCtx.Provider>
  );
};

/* ===================================================== SHOT 2 · 4.29-8.59 · the kitchen: two cups ===================================================== */
/** a hand moving between two grips: eased, with a small lift arc in the middle (people never slide a hand flat) */
const arc = (a: P, b: P, u: number, h = 40): P => { const p = lp(a, b, u); return [p[0], p[1] - h * Math.sin(Math.PI * u)]; };
const grip = (c: P): P => lift(c, CUP_S * 40);
/** the smallest lean that lets a seated figure's arm reach w (so the hand never leaves the arm) */
const leanFor = (w: P, base = 4) => { for (let l = base; l < 40; l += 0.25) { const sh = toWorld({ x: GP[0], y: GP[1], s: 1, off: 105, lean: l }, [0, -368]); if (Math.hypot(w[0] - sh[0], w[1] - sh[1]) < 146) return l; } return 40; };
export const kitchenState = (t: number) => {
  const b1 = bt(3, 2), b2 = bt(3, 4), p1 = bt(4, 1), p2 = bt(4, 3), kidTurn = bt(4, 4), end = bt(5);
  // cup 1 is carried in and set down ON beat 2 of bar 3; cup 2 is already waiting on the table
  const cup1 = keys(t, [[S1_END, lift(CUP1_AT, 60)], [b1, CUP1_AT]]), cup2 = CUP2_AT;
  // the pot: hand arrives, lifts it (top of the lift ON beat 4), pours cup 1 on bar 4 beat 1, cup 2 on beat 3, puts it down
  const tReach0 = b1 + 0.14, tGrab = b1 + 0.62;
  const tilt = keysN(t, [[b2, 0], [p1 - 0.06, 40], [p1 + 0.55, 40], [p1 + 0.78, 16], [p2 - 0.06, 40], [p2 + 0.5, 40], [p2 + 0.78, 0]]);
  const pot = keys(t, [[tGrab, POT_HOME], [b2, lift(POT_HOME, 56)], [p1 - 0.06, potFor(CUP1_AT, 40)], [p1 + 0.6, potFor(CUP1_AT, 40)], [p2 - 0.06, potFor(CUP2_AT, 40)], [p2 + 0.55, potFor(CUP2_AT, 40)], [end - 0.45, lift(POT_HOME, 26)], [end - 0.15, POT_HOME]]);
  const pour1 = c01((t - p1) / 0.12) * c01((p1 + 0.62 - t) / 0.1), pour2 = c01((t - p2) / 0.12) * c01((p2 + 0.55 - t) / 0.1);
  const hand: P = t < tReach0 ? grip(cup1) : t < tGrab ? arc(grip(CUP1_AT), potHandle(POT_HOME, 0), seg(t, tReach0, tGrab), 46) : potHandle(pot, tilt);
  return { cup1, cup2, pot, tilt, pour1, pour2, hand, fill1: c01((t - p1 - 0.1) / 0.5), fill2: c01((t - p2 - 0.1) / 0.45), kidK: spT(t, kidTurn, 0.6) };
};
export const Shot2: React.FC<{ t: number; still?: boolean }> = ({ t }) => {
  const k = camEase(c01((t - S1_END) / (bt(5) - S1_END))), [dx, dy] = drift(t, 1);
  const cam = { s: lerp(1.36, 1.5, k), cx: lerp(560, 548, k) + dx / 1.3, cy: 1300 + dy / 1.3 };
  const st = kitchenState(t);
  const lean = [-0.12, -0.06, 0, 0.06, 0.12].reduce((m, d) => m + leanFor(kitchenState(t + d).hand) / 5, 0);
  const gBody = { x: GP[0], y: GP[1], s: 1, off: 105, lean };
  const armF: Arm = reach(gBody, st.hand, 1), armB: Arm = reach(gBody, [GP[0] + 96, TABLE_TOP15 + 2], 1);
  const kBody = { x: KD[0], y: KD[1], s: 0.72, off: 105, flip: true, lean: 6 };
  const kArmF = reach(kBody, [KD[0] - 70, TABLE_TOP15 + 2], 1), kArmB = reach(kBody, [KD[0] - 46, TABLE_TOP15 + 4], 1);
  const f = t * 30;
  return (
    <LifeCtx.Provider value={{ on: true, f }}>
      <SideCam {...inSet(cam)}>
        <SetKitchen15 f={f} id="s2k" table={false} />
        <AtTable id="s2a" back={<KitchenTable15 />} el={<g>
          <LitK id="s2g"><Grandpa15 id="s2g" x={GP[0]} y={GP[1]} legs="sit" lean={lean} armF={armF} armB={armB} eye="down" brow={0.5} tilt={4} /></LitK>
          <LitK id="s2c" dir={[-0.4, -1]}><Kid15 x={KD[0]} y={KD[1]} flip legs="sit" lean={6} tilt={lerp(0, -12, st.kidK)} armF={kArmF} armB={kArmB} eye={st.kidK > 0.5 ? "open" : "open"} /></LitK>
        </g>} />
        {/* on the table: the pot, the cups (drawn after the arms would hide the grip; the hand is redrawn over them) */}
        <Teapot15 x={st.pot[0]} y={st.pot[1]} s={POT_S} tilt={st.tilt} pour={Math.max(st.pour1, st.pour2)} to={st.pour1 > 0 ? lift(CUP1_AT, CUP_S * 62) : lift(CUP2_AT, CUP_S * 62)} />
        <Cup15 id="s2c1" x={st.cup1[0]} y={st.cup1[1]} s={CUP_S} fill={st.fill1} steam={c01((t - bt(4, 1) - 0.4) / 0.6)} t={t} />
        <Cup15 id="s2c2" x={st.cup2[0]} y={st.cup2[1]} s={CUP_S} fill={st.fill2} steam={c01((t - bt(4, 3) - 0.4) / 0.6)} t={t} />
        <circle cx={st.hand[0]} cy={st.hand[1]} r={11} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
      </SideCam>
      <KitchenLight15 f={f} />
    </LifeCtx.Provider>
  );
};

/* ===================================================== SHOT 3 · 8.59-12.88 · CU: "This one isn't mine." ===================================================== */
export const Shot3: React.FC<{ t: number }> = ({ t }) => {
  // CU: he holds the red-thread tag, back toward us, looking down at it. Bubble on bar 5 b3.
  // He turns it to show T. MILLER (the flip lands ON bar 6 b1), then the camera slowly pushes in to the tag.
  const t0 = bt(5), tTurn = bt(6), [dx, dy] = drift(t, 0.8);
  const gBody0 = { x: GP[0], y: GP[1], s: 1, off: 105, lean: 7 };
  // the turn: a quick wrist roll that starts a beat early and settles with a spring onto the beat
  const kT = spT(t, tTurn - 0.42, 0.62), turn = Math.cos(Math.PI * (1 - Math.min(1.08, kT)));
  const lift_ = 10 * kT, hand: P = [GP[0] + 122 + 4 * Math.sin(t * 1.1), GP[1] - 282 - lift_ + 4 * Math.sin(t * 1.4 + 1)];
  const armF = reach(gBody0, hand, 1), armB = reach(gBody0, [GP[0] + 92, TABLE_TOP15 + 2], 1);
  const neck = toWorld(gBody0, [6, -372]);
  // camera: slow push on his face, then (after the turn) drifts down and in to the tag
  const kZ = camEase(c01((t - t0) / (2 * BAR))), kIn = camEase(c01((t - tTurn - 0.1) / (bt(7) - tTurn)));
  const cam = { s: lerp(2.7, 2.95, kZ) + 2.6 * kIn, cx: lerp(392, hand[0] - 10, kIn) + dx / 3, cy: lerp(1262, hand[1] + 30, kIn) + dy / 3 };
  const f = t * 30;
  return (
    <LifeCtx.Provider value={{ on: true, f }}>
      <SideCam {...inSet(cam)}>
        <SetKitchen15 f={f} id="s3k" table={false} />
        <AtTable id="s3a" back={<KitchenTable15 />} el={<LitK id="s3g" s={2.8}><Grandpa15 id="s3g" x={GP[0]} y={GP[1]} legs="sit" lean={7} armF={armF} armB={armB} eye="down" brow={0.9} mouth="sad" tilt={8} tags={false} /></LitK>} />
        <Cup15 id="s3c1" x={CUP1_AT[0]} y={CUP1_AT[1]} s={CUP_S} fill={1} steam={1} t={t} /><Cup15 id="s3c2" x={CUP2_AT[0]} y={CUP2_AT[1]} s={CUP_S} fill={1} steam={1} t={t} />
        {/* chain from his neck to his fingers; his own tag (R. HAYES) hangs on the loop below */}
        <BallChain15 a={neck} b={[hand[0] - 2, hand[1] + 4]} sag={26} d={3} r={1.1} />
        <DogTag15 id="s3own" x={lerp(neck[0], hand[0], 0.55)} y={lerp(neck[1], hand[1], 0.55) + 22} s={0.28} r={6 * Math.sin(t * 1.3)} name="R. HAYES" num="31 204 771" turn={0.9} />
        <DogTag15 id="s3t" x={hand[0] - 2} y={hand[1] + 6} s={0.36} r={-4 + 3 * Math.sin(t * 1.6)} thread={1} name="T. MILLER" num="31 198 042" turn={turn} />
        <circle cx={hand[0]} cy={hand[1]} r={11} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
      </SideCam>
      <KitchenLight15 f={f} />
      <Say15 x={120} y={280} w={840} lines={["This one", "isn't mine."]} tail={[300, 760]} k={spT(t, bt(5, 3), 0.5) * c01((bt(6, 3) - t) / 0.25)} />
    </LifeCtx.Provider>
  );
};

export const S4_END = bt(9) - 0.14;
/* ===================================================== SHOT 4 · 12.88-17.18 · ECU: T. MILLER, steam becomes smoke ===================================================== */
export const Shot4: React.FC<{ t: number }> = ({ t }) => {
  // the tag hangs from the chain (his fingers just above frame), the kitchen soft behind; slow push into the letters.
  // The tea's steam drifts across and thickens into battle smoke, the grade drains cold; white-out from bar 8 b4 into the drop.
  const u = c01((t - bt(7)) / (bt(9) - bt(7))), zoom = 1 + 0.55 * camEase(u), [dx, dy] = drift(t, 1);
  const cold = c01((u - 0.3) / 0.55), sway = 3.5 * Math.sin(t * 1.25) + 1.5 * Math.sin(t * 2.3);
  const f = t * 30;
  return (
    <g>
      <g style={{ filter: `blur(9px) saturate(${1 - 0.75 * cold}) brightness(${1 - 0.25 * cold})` }} transform={`translate(${dx * 0.3} ${dy * 0.3})`}>
        <SideCam s={2.2} cx={470} cy={1260}><SetKitchen15 f={f} id="s4k" /></SideCam><KitchenLight15 f={f} />
      </g>
      <g transform={`translate(${540 + dx} ${1120 + dy}) scale(${zoom}) translate(-540 -1120)`}>
        <g transform={`rotate(${sway} 540 -80)`}>
          <BallChain15 a={[540, -80]} b={[540, 640]} d={20} r={7.5} />
          <DogTag15 id="s4t" x={540} y={640} s={6.2} r={0} thread={1} name="T. MILLER" num="31 198 042" />
        </g>
      </g>
      {/* steam from the cup (bottom right) drifting up and across, thickening into grey smoke as the grade goes cold */}
      <g>{Array.from({ length: 14 }).map((_, i) => { const ph = (t * 0.16 + i / 14) % 1, x = 1150 - ph * 1350, y = 1850 - ph * 1100 + 70 * Math.sin(i * 2.3 + t * 0.8), r = lerp(40, 260, ph) * (0.5 + cold * 1.3);
        return <circle key={i} cx={x} cy={y} r={r} fill={cold > 0.45 ? "#59606b" : "#ffffff"} opacity={(0.14 + 0.5 * cold) * Math.sin(ph * Math.PI)} style={{ filter: "blur(18px)" }} />; })}</g>
      <rect width={W} height={H} fill="#34507e" opacity={0.32 * cold} style={{ mixBlendMode: "multiply" }} />
      <Say15 x={170} y={240} w={740} lines={["We were nineteen."]} tail={[540, 470]} k={spT(t, bt(7), 0.5)} />
      <rect width={W} height={H} fill="#ffffff" opacity={c01((t - bt(8, 4)) / (S4_END - bt(8, 4))) ** 2} />
    </g>
  );
};

/* ===================================================== battle keyframes (stills for now) ===================================================== */
const SITG = { F: [[86, -282], [172, -200]] as [P, P], B: [[78, -276], [160, -198]] as [P, P], off: 194 };
/* ===================================================== SCENE 3 · the drop: ramp, surf, near miss ===================================================== */
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const READY: Legs = { F: [[46, -118], [40, 4]], B: [[-22, -112], [-46, 4]], off: 16 };      // knees soft, feet apart, weight forward
const llegs = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
/** decaying camera shake from a hit at `at` */
const shakeAt = (t: number, at: number, a: number, d = 0.4): P => { const k = t >= at ? Math.exp(-(t - at) / (d * 0.45)) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
const RIFLE = <Rifle11 x={64} y={-318} r={-7} />;
/** water thrown up where a foot hits the surface (lasts 0.45 s) */
const Splash: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  const u = t - at; if (u < 0 || u > 0.45) return null;
  const k = u / 0.45;
  return <g opacity={1 - k}>{Array.from({ length: 9 }).map((_, i) => { const a = -Math.PI / 2 + (i / 8 - 0.5) * 2.2, v = 260 + (i % 3) * 90;
    return <circle key={i} cx={x + Math.cos(a) * v * u * s} cy={y + (Math.sin(a) * v * u + 900 * u * u) * s} r={(9 - (i % 3) * 2) * s} fill="#e6f1f5" />; })}
    <ellipse cx={x} cy={y + 4} rx={(40 + 140 * k) * s} ry={10 * s} fill="none" stroke="#e6f1f5" strokeWidth={5 * s} /></g>;
};

/** SHOT 5 · the ramp falls inside the flash and SLAMS down on the drop (17.18); both brace, Tommy rises on b3, Grandpa on b4 */
export const Shot5: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, D = bt(9), z1 = 2.25, z2 = 1.85, p1 = craftPt15(-0.55, z1), p2 = craftPt15(0.45, z2), s1 = craftScale15(z1), s2 = craftScale15(z2);
  const ramp = t < D ? 0.45 + 0.55 * c01((t - S4_END) / (D - S4_END)) ** 2 : 1 - 0.05 * Math.exp(-(t - D) / 0.12) * Math.abs(Math.sin((t - D) * 22));
  const [sx, sy] = shakeAt(t, D, 20, 0.45), [dx, dy] = drift(t, 1.6);
  // the slam jolts both bodies down, then they settle (a damped bounce)
  const jolt = t < D ? 0 : 16 * Math.exp(-(t - D) / 0.16) * Math.cos((t - D) * 20);
  // rising: a small dip first (anticipation), then up into a ready stance leaning forward
  const rise = (at: number) => { const k = spT(t, at, 0.55), dip = c01((t - at + 0.12) / 0.12) * (1 - c01((t - at) / 0.15)); return { k, dip: 14 * dip }; };
  const rT = rise(bt(9, 3)), rG = rise(bt(9, 4));
  const fly = (t - D) / 0.9;
  return (
    <g transform={`translate(${sx + dx} ${sy + dy})`}>
      <SetCraft15 f={f} id="s5" ramp={ramp} />
      {/* the spray thrown up where the ramp hit the water */}
      {fly > 0 && fly < 1.3 && <g opacity={0.9 * (1 - fly / 1.3)}>{Array.from({ length: 30 }).map((_, i) => { const a = -Math.PI / 2 + (i / 29 - 0.5) * 2.6, u = fly + 0.08, v = 0.6 + (i % 5) * 0.12;
        return <circle key={i} cx={540 + Math.cos(a) * 340 * u * v} cy={1170 + Math.sin(a) * 300 * u * v + 380 * u * u} r={7 + (i % 4) * 4} fill="#eaf4f8" />; })}</g>}
      <LitK id="s5a" s={s1} rim={FIRE15} dir={[0.2, -1]}><YoungG15 id="s5a" x={p1[0]} y={p1[1] + (jolt * 0.8 + rG.dip) * s1} s={s1} face={rG.k > 0.3 ? "stern" : "fear"} legsCustom={llegs(CROUCH, READY, 0.45 * rG.k)} lean={lerp(10, 18, rG.k)} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} /></LitK>
      <LitK id="s5b" s={s2} rim={FIRE15} dir={[0.2, -1]}><Tommy15 id="s5b" x={p2[0]} y={p2[1] + (jolt + rT.dip) * s2} s={s2} face={rT.k > 0.3 ? "charge" : "stern"} legsCustom={llegs(CROUCH, READY, 0.45 * rT.k)} lean={lerp(16, 22, rT.k)} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} /></LitK>
      <CraftLight15 f={f} ramp={ramp} />
      {t < D + 0.2 && <rect width={W} height={H} fill="#ffffff" opacity={c01(1 - (t - S4_END) / 0.2)} />}
    </g>
  );
};

/** SHOT 6 · WIDE side-on: wading out of the surf, one footfall (and a splash) ON every beat */
const WADE_E = 0.55, WADE_V = runStride(WADE_E) / (2 * BEAT);
const wadeX = (t: number, x0: number) => x0 + WADE_V * (t - bt(10));
export const Shot6: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(10), [dx, dy] = drift(t, 2.2);
  const xT = wadeX(t, -560), xG = xT - 240;
  const rcT = runCycle((xT + 560) / runStride(WADE_E), WADE_E), rcG = runCycle((xG + 800) / runStride(WADE_E) + 0.12, WADE_E);
  const cam = { s: 0.95, cx: (xT + xG) / 2 + 150 + dx, cy: Math.min(WATER15, sand15(xT)) - 230 + dy };
  const steps = Array.from({ length: 5 }, (_, k) => T0 + k * BEAT);
  return (
    <g>
      <SideCam {...cam}>
        <SetBeach15 f={f} id="s6" />
        <Blast13 x={2300} y={sand15(2300)} k={(t - T0 - 0.35) / 1.6} s={0.8} seed={7} id="s6b" />
        <LitK id="s6g" s={0.95} rim={FIRE15} dir={[1, -0.6]}><YoungG15 id="s6g" x={xG} y={sand15(xG)} face="fear" lean={rcG.lean + 6} legsCustom={rcG.legs as unknown as Legs} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} /></LitK>
        <LitK id="s6t" s={0.95} rim={FIRE15} dir={[1, -0.6]}><Tommy15 id="s6t" x={xT} y={sand15(xT)} face="charge" lean={rcT.lean + 6} legsCustom={rcT.legs as unknown as Legs} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} /></LitK>
        <Sea15 f={f} o={0.86} />
        {/* the water pushed up round their waists, and a splash on each footfall */}
        {[xG, xT].map((x, i) => x < -40 && <ellipse key={i} cx={x + 30} cy={WATER15 + 2} rx={70} ry={9} fill="#e6f1f5" opacity={0.7} />)}
        {steps.map((at, k) => wadeX(at, -560) < 20 && <g key={k}><Splash x={wadeX(at, -560) + 60} y={WATER15} t={t} at={at} /><Splash x={wadeX(at + 0.12 * BEAT * 2, -800) + 60} y={WATER15} t={t} at={at + 0.12 * 2 * BEAT} s={0.8} /></g>)}
      </SideCam>
      <BeachLight15 f={f} />
    </g>
  );
};

/** SHOT 7 · a shell hits the sand ahead ON b1 (21.47): both dive and hit the sand ON b3 (22.55); Tommy lifts his head */
const RUN_E = 0.7, RUN_V = runStride(RUN_E) / (2 * BEAT);
export const Shot7: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(11), HIT = T0, LAND = bt(11, 3), [dx, dy] = drift(t, 2);
  const dive = (x0: number, t0: number, look: "g" | "t") => {
    const tRun = Math.min(t, t0), x = x0 + RUN_V * (tRun - T0), rc = runCycle((x - x0) / runStride(RUN_E) + (look === "g" ? 0.12 : 0), RUN_E);
    const u = c01((t - t0) / (LAND - t0)), e = u ** 1.6, land = t > LAND ? t - LAND : 0;
    const bounce = land > 0 ? 5 * Math.exp(-land / 0.08) * Math.sin(land * 40) : 0;
    return { x, y: sand15(x), on: t > t0, u, rot: 87 * e + bounce, fwd: 170 * Math.sin((u * Math.PI) / 2), up: 70 * Math.sin(u * Math.PI) - 24 * u, legs: llegs(rc.legs as unknown as Legs, STAND, c01(u * 2)), lean: lerp(rc.lean + 4, 0, c01(u * 2)), rc };
  };
  const T = dive(220, HIT + 0.3, "t"), G = dive(-20, HIT + 0.38, "g");
  const xB = 220 + RUN_V * 0.3 + 760;
  const [sx, sy] = shakeAt(t, HIT, 26, 0.5), [lx, ly] = shakeAt(t, LAND, 9, 0.25);
  const kPush = camEase(c01((t - LAND) / (bt(12) - LAND)));
  const cam = { s: lerp(0.92, 1.3, kPush), cx: lerp(T.x + 160, (T.x + G.x) / 2 + 170 + 260, kPush) + dx, cy: sand15(T.x) - lerp(250, 110, kPush) + dy };
  const look = spT(t, bt(11, 4) + 0.3, 0.5);
  const Fig = (D: ReturnType<typeof dive>, who: "g" | "t") => {
    const a = c01(D.u * 1.6), armF: [P, P] = [lp(HOLD_F[0] as P, [36, -430], a), lp(HOLD_F[1] as P, [52, -492], a)], armB: [P, P] = [lp(HOLD_B[0] as P, [18, -420], a), lp(HOLD_B[1] as P, [36, -480], a)];
    const rifle = <Rifle11 x={lerp(64, 44, a)} y={lerp(-318, -486, a)} r={-7 - 92 * a} />;
    const props = { x: D.x, y: D.y, legsCustom: D.legs, lean: D.lean, armF, armB, holdF: rifle, dirt: 0.3 + 0.4 * D.u };
    const el = who === "t" ? <Tommy15 id="s7t" {...props} face={D.on ? "fear" : "charge"} tilt={who === "t" ? -22 * look : 0} /> : <YoungG15 id="s7g" {...props} face="fear" />;
    return <g transform={`translate(${D.fwd} ${-D.up}) rotate(${D.rot} ${D.x} ${D.y})`}><LitK id={`s7${who}`} s={1} rim={FIRE15} dir={[1, -0.6]}>{el}</LitK></g>;
  };
  // sand thrown up by the shell, raining back down over them
  const rain = Array.from({ length: 40 }, (_, i) => { const r1 = (i * 0.618) % 1, r2 = (i * 0.371) % 1, t0 = HIT + 0.25 + r1 * 0.9, u = t - t0;
    return u > 0 && u < 0.7 ? <circle key={i} cx={xB - 900 + r2 * 1300 - u * 60} cy={sand15(xB) - 900 + 1700 * u * u + 300 * r1} r={6 + (i % 4) * 3} fill="#7a6346" opacity={0.85} /> : null; });
  return (
    <g transform={`translate(${sx + lx} ${sy + ly})`}>
      <SideCam {...cam}>
        <SetBeach15 f={f} id="s7" />
        <Blast13 x={xB} y={sand15(xB)} k={(t - HIT + 0.02) / 1.6} s={1.1} seed={3} id="s7b" />
        {Fig(G, "g")}{Fig(T, "t")}
        {/* the dust kicked up where they land */}
        {[T, G].map((D, i) => { const u = (t - LAND) / 0.6; return u > 0 && u < 1 && <g key={i} opacity={0.7 * (1 - u)}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={D.x + D.fwd + 120 + k * 90 + u * 40 * (k - 1.5)} cy={D.y - 20 - u * 50} r={30 + u * 60} fill="#c7a77b" />)}</g>; })}
        {rain}
      </SideCam>
      <BeachLight15 f={f} fire={1 + 1.6 * c01(1 - (t - HIT) / 0.6)} />
      {t > HIT && t < HIT + 0.25 && <rect width={W} height={H} fill="#fff3d6" opacity={0.75 * (1 - (t - HIT) / 0.25)} />}
    </g>
  );
};
/** SHOT 8 · CU behind a hedgehog: Tommy looks back, grins, taps his tag (taps ON b1 + the "and"), bubble ON b2 */
export const Shot8: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(12), tx = 170, ty = sand15(170), gx = tx - 210, [dx, dy] = drift(t, 1.6);
  const kZ = camEase(c01((t - T0) / BAR));
  const cam = { s: lerp(1.85, 2.05, kZ), cx: tx - 20 + dx / 1.9, cy: ty - 300 + dy / 1.9 };
  // Tommy's front hand leaves the rifle, taps the tag on his chest twice (on the beat, then the "and"), goes back
  const tb = { x: tx, y: ty, s: 1, off: CROUCH.off, lean: 8 };
  const tag = toWorld(tb, [16, -318]), away = toWorld(tb, [40, -300]), grip = toWorld(tb, HOLD_F[1] as P);
  const tap = (at: number) => { const u = (t - at + 0.1) / 0.2; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
  const kOut = spT(t, T0 - 0.25, 0.4) * (1 - spT(t, bt(12, 3) + 0.1, 0.5));
  const hand = lp(lp(grip, away, kOut), tag, kOut * Math.max(tap(T0), tap(T0 + BEAT / 2)));
  const armF = kOut > 0.02 ? reach(tb, hand, 1) : HOLD_F;
  const look = spT(t, T0 - 0.3, 0.45);
  const rifle = <Rifle11 x={64 + 10 * kOut} y={-318 + 46 * kOut} r={-7 + 22 * kOut} />;
  const g = { x: gx, y: sand15(gx), s: 1, off: CROUCH.off };
  return (
    <g>
      <SideCam {...cam}>
        <SetBeach15 f={f} id="s8" />
        <Blast13 x={tx + 900} y={sand15(tx + 900)} k={(t - T0 + 0.6) / 1.6} s={0.8} seed={9} id="s8b" />
        <LitK id="s8g" s={1.9} rim={FIRE15} dir={[1, -0.6]}><YoungG15 id="s8g" x={g.x} y={g.y + 3 * Math.sin(t * 7)} face="fear" legsCustom={CROUCH} lean={18 + 2 * Math.sin(t * 6)} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} dirt={0.5} /></LitK>
        <LitK id="s8t" s={1.9} rim={FIRE15} dir={[1, -0.6]}><Tommy15 id="s8t" x={tx} y={ty} face="charge" legsCustom={CROUCH} lean={8} tilt={-14 * look} armF={armF} armB={HOLD_B} holdF={rifle} dirt={0.6} /></LitK>
      </SideCam>
      <BeachLight15 f={f} />
      <Say15 x={170} y={330} w={740} lines={["STAY BEHIND ME!"]} tail={[620, 700]} k={spT(t, bt(12, 2), 0.45)} shout fs={60} />
    </g>
  );
};

/** SHOT 9 · SIDE TRACK: sprint up the beach, TWO footfalls per beat (runCycle effort 1), the camera tracks with them */
const SPR_V = runStride(1) / BEAT;                      // one stride cycle (two footfalls) per beat
const sprintX = (t: number, x0: number) => x0 + SPR_V * (t - bt(13));
export const Shot9: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(13), [dx, dy] = drift(t, 2.4);
  const xT = sprintX(t, 170), xG = xT - 300;
  const eff = 0.6 + 0.4 * c01((t - T0) / (1.5 * BEAT));   // effort eased in over 1.5 beats
  const ph = (t - T0) / BEAT, rcT = runCycle(ph, eff), rcG = runCycle(ph + 0.25, eff);
  const cam = { s: 1.1, cx: xT - 90 + dx, cy: sand15(xT) - 230 + dy };
  return (
    <g>
      <SideCam {...cam}>
        <SetBeach15 f={f} id="s9" />
        <Blast13 x={sprintX(bt(13, 3), 170) + 900} y={sand15(sprintX(bt(13, 3), 170) + 900)} k={(t - bt(13, 3)) / 1.6} s={0.9} seed={5} id="s9b" />
        <LitK id="s9g" s={1.1} rim={FIRE15} dir={[1, -0.6]}><YoungG15 id="s9g" x={xG} y={sand15(xG)} face="fear" lean={rcG.lean + 10} legsCustom={rcG.legs as unknown as Legs} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} dirt={0.5} /></LitK>
        <LitK id="s9t" s={1.1} rim={FIRE15} dir={[1, -0.6]}><Tommy15 id="s9t" x={xT} y={sand15(xT)} face="charge" lean={rcT.lean + 10} legsCustom={rcT.legs as unknown as Legs} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} dirt={0.6} /></LitK>
      </SideCam>
      <BeachLight15 f={f} />
    </g>
  );
};

/** SHOT 10 · HIT: Grandpa is hit in the leg ON b1 (27.92): ~0.2 s hit-stop, then 0.25x slow-mo through the fall, lands ON b4 (29.53) */
export const Shot10: React.FC<{ t: number }> = ({ t }) => {
  const T0 = bt(14), STOP = 0.2, LAND = bt(14, 4), FALL = (LAND - T0 - STOP) * 0.25;   // story seconds of falling
  // story time S: frozen through the hit-stop, quarter speed through the fall, normal after the landing
  const S = t < T0 ? t - T0 : t < T0 + STOP ? 0 : t < LAND ? (t - T0 - STOP) * 0.25 : FALL + (t - LAND);
  const f = (T0 + S) * 30, [dx, dy] = drift(t, 1.8);
  const run = (x0: number, off: number, until = 99) => { const s_ = Math.min(S, until), x = x0 + SPR_V * (s_ + (T0 - bt(13))), rc = runCycle((s_ + T0 - bt(13)) / BEAT + off, 1); return { x, rc }; };
  const T = run(170, 0), G = run(-130, 0.25, 0);
  const u = c01(S / FALL), e = u ** 1.5, land = S > FALL ? S - FALL : 0;
  const bounce = land > 0 ? 4 * Math.exp(-land / 0.09) * Math.sin(land * 38) : 0;
  const gx = G.x, gy = sand15(gx);
  const rot = 84 * e + bounce, fwd = 260 * Math.sin((u * Math.PI) / 2) + 60 * c01(land / 0.3), up = 40 * Math.sin(u * Math.PI) - 20 * u;
  const legs = llegs(G.rc.legs as unknown as Legs, STAND, c01(u * 1.5));
  // arms fly forward to break the fall; the rifle leaves his hands and tumbles ahead
  const a = c01(u * 1.4), armF: [P, P] = [lp(HOLD_F[0] as P, [40, -420], a), lp(HOLD_F[1] as P, [70, -470], a)], armB: [P, P] = [lp(HOLD_B[0] as P, [20, -410], a), lp(HOLD_B[1] as P, [50, -460], a)];
  const rX = gx + 160 + 520 * c01(S / (FALL + 0.25)), rY = sand15(rX) - 300 * Math.sin(Math.PI * c01(S / (FALL + 0.25))) - 10, rR = -7 + 260 * c01(S / (FALL + 0.25));
  const slow = t >= T0 && t < LAND + 0.15 ? 1 : 0;
  const kZ = camEase(c01((t - T0) / (LAND - T0)));
  const cam = { s: lerp(1.1, 1.3, kZ), cx: lerp(T.x - 90, gx + 430, kZ) + dx, cy: gy - lerp(230, 150, kZ) + dy };
  const [sx, sy] = shakeAt(t, T0, 18, 0.35), [lx, ly] = shakeAt(t, LAND, 10, 0.3);
  return (
    <g transform={`translate(${sx + lx} ${sy + ly})`}>
      <g style={{ filter: slow ? "saturate(0.7) contrast(1.05)" : undefined }}>
        <SideCam {...cam}>
          <SetBeach15 f={f} id="s10" />
          {T.x < 3560 && <LitK id="s10t" s={1.2} rim={FIRE15} dir={[1, -0.6]}><Tommy15 id="s10t" x={T.x} y={sand15(T.x)} face="charge" lean={T.rc.lean + 10} legsCustom={T.rc.legs as unknown as Legs} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} dirt={0.6} /></LitK>}
          <g transform={`translate(${rX} ${rY}) rotate(${rR})`}><Rifle11 x={0} y={0} s={0.95} /></g>
          <g transform={`translate(${fwd} ${-up}) rotate(${rot} ${gx} ${gy})`}>
            <LitK id="s10g" s={1} rim={FIRE15} dir={[1, -0.6]}><YoungG15 id="s10g" x={gx} y={gy} face={S > 0 ? "pain" : "fear"} lean={lerp(G.rc.lean + 10, 0, c01(u * 1.5))} legsCustom={legs} armF={armF} armB={armB} dirt={0.6} /></LitK>
            {/* the one red dab on his trouser leg */}
            {S > 0 && <path transform={`translate(${gx + 22} ${gy - 150})`} d="M-9,-6 q8,-10 17,-1 q8,8 1,15 q-9,7 -17,0 q-7,-6 -1,-14 Z" fill="#c8202a" stroke="#121416" strokeWidth={2.5} opacity={c01(S / 0.05)} />}
          </g>
          {/* dust where he lands */}
          {land > 0 && land < 0.7 && <g opacity={0.7 * (1 - land / 0.7)}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={gx + fwd + 100 + k * 100 + land * 50 * (k - 1.5)} cy={gy - 20 - land * 60} r={30 + land * 70} fill="#c7a77b" />)}</g>}
        </SideCam>
      </g>
      <BeachLight15 f={f} />
      {/* the hit: a white pop, then the world goes heavy (dark edges) through the slow-mo */}
      {t >= T0 && t < T0 + 0.18 && <rect width={W} height={H} fill="#ffffff" opacity={0.6 * (1 - (t - T0) / 0.18)} />}
      <rect width={W} height={H} fill="url(#s10v)" opacity={slow ? 0.75 : 0.75 * c01(1 - (t - LAND - 0.15) / 0.4)} />
      <defs><radialGradient id="s10v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.85} /></radialGradient></defs>
    </g>
  );
};

/** SHOT 11 · LOW POV from the sand (Grandpa's eyes): Tommy, far off, skids to a stop, turns back ON b2 and runs back, growing in frame */
export const Shot11: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(15), TURN = bt(15, 2), GO = TURN + 0.12, [dx, dy] = drift(t, 2.2);
  // Tommy in SCREEN space: far = small + high (near the horizon), near = big + low
  const HOR = 1150;
  const kNear = c01((t - GO) / (bt(16) - GO)), near = kNear ** 1.35;           // perspective: he grows faster as he gets close
  const sc = t < GO ? 0.34 : lerp(0.34, 1.35, near), x = t < GO ? 720 + 40 * c01((t - T0) / 0.35) : lerp(760, 360, near), y = lerp(HOR + 40, 1820, near);
  const facingBack = t >= TURN;
  const skid = t < TURN ? c01((t - T0 - 0.15) / (TURN - T0 - 0.15)) : 1;
  const rc = runCycle((t - T0) / BEAT, t < TURN ? 1 - 0.8 * skid : 1);
  const leanT = t < TURN ? lerp(rc.lean + 10, -12, skid) : rc.lean + 12;
  // his own hand reaching out of the bottom of frame on b3, trembling
  const kHand = spT(t, bt(15, 3), 0.7), hx = lerp(150, 330, kHand) + 4 * Math.sin(t * 19), hy = lerp(2050, 1560, kHand) + 3 * Math.cos(t * 17);
  return (
    <g transform={`translate(540 960) scale(1.1) rotate(-4) translate(-540 -960) translate(${dx} ${dy})`}>
      <SideCam s={0.45} cx={2900} cy={1014}><SetBeach15 f={f} id="s11" /></SideCam>
      <g transform={`translate(${x} ${y}) scale(${sc})`} style={{ filter: `blur(${(1 - near) * 1.6}px)` }}>
        <LitK id="s11t" s={sc} rim={FIRE15} dir={[1, -0.6]}><Tommy15 id="s11t" x={0} y={0} flip={facingBack} face={facingBack ? "shout" : "charge"} lean={leanT} legsCustom={rc.legs as unknown as Legs} armF={HOLD_F} armB={HOLD_B} holdF={RIFLE} dirt={0.6} /></LitK>
      </g>
      {/* sand right in front of his eyes: out of focus */}
      <ellipse cx={540} cy={2080} rx={900} ry={360} fill="#8f7451" style={{ filter: "blur(22px)" }} />
      <ellipse cx={980} cy={1980} rx={300} ry={160} fill="#a8875e" style={{ filter: "blur(16px)" }} />
      {/* his arm: sleeve up from the bottom, the hand reaching */}
      <path d={`M${hx - 160},2200 L${hx},${hy}`} stroke="#121416" strokeWidth={118} strokeLinecap="round" />
      <path d={`M${hx - 160},2200 L${hx},${hy}`} stroke="#5f6b45" strokeWidth={102} strokeLinecap="round" />
      <circle cx={hx + 6} cy={hy - 10} r={56} fill="#ffffff" stroke="#121416" strokeWidth={8} />
      <BeachLight15 f={f} />
      <rect x={-200} y={-200} width={1500} height={2400} fill="url(#s11v)" />
      <defs><radialGradient id="s11v" cx="0.5" cy="0.45" r="0.7"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></radialGradient></defs>
    </g>
  );
};

/** SHOT 12 · the drag: Tommy hauls him by the collar toward the crater, ONE heavy pull per beat (dip on each pull), a furrow behind */
const DRAG_X0 = 3090, DRAG_D = 62;
/** Grandpa's hip x while being dragged (pulls start ON each beat from bar 16, carry on through bar 18) */
const dragX = (t: number) => { const n = (t - bt(16)) / BEAT; if (n <= 0) return DRAG_X0; const k = Math.floor(n), u = n - k; return DRAG_X0 + DRAG_D * (k + 1 - (1 - c01(u / 0.42)) ** 2.4); };
const DragPair: React.FC<{ t: number; id: string; s: number; pullOn?: boolean; knock?: number; up?: number; gxOv?: number; leanOv?: number; txOv?: number; tLean?: number }> = ({ t, id, s: camS, pullOn = true, knock = 0, up = 1, gxOv, leanOv, txOv, tLean }) => {
  const gx = gxOv ?? dragX(t), gy = sand15(gx), n = Math.max(0, (t - bt(16)) / BEAT), u = n - Math.floor(n);
  const pull = pullOn ? Math.sin(Math.PI * c01(u / 0.42)) : 0;                    // 0..1..0 during each pull
  const gb = { x: gx, y: gy, s: 1, flip: true, lean: (leanOv ?? -48) - 30 * knock, off: SITG.off };
  const collar = toWorld(gb, [4, -378]);
  const tx = txOv ?? collar[0] + 150 + 30 * knock, tb = { x: tx, y: sand15(tx) + 10 * pull, s: 1, flip: true, lean: (tLean ?? 34) - 16 * pull, off: CROUCH.off };
  const hands = knock > 0.3 ? [toWorld(tb, [40, -300]), toWorld(tb, [30, -310])] : [collar, [collar[0] + 8, collar[1] + 4] as P];
  // knocked flat: Tommy goes over onto his back (away from the blast), then gets back up
  const rotT = 68 * knock;
  return (
    <g>
      <path d={`M${DRAG_X0 - 420},${sand15(DRAG_X0 - 420) + 4} L${Math.min(gx - 170, 3440)},${sand15(Math.min(gx - 170, 3440)) + 2}`} stroke="#8a6c48" strokeWidth={16} strokeLinecap="round" opacity={0.85} />
      <path d={`M${DRAG_X0 - 420},${sand15(DRAG_X0 - 420) - 3} L${Math.min(gx - 170, 3440)},${sand15(Math.min(gx - 170, 3440)) - 5}`} stroke="#d6b88a" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      <LitK id={`${id}g`} s={camS} rim={FIRE15} dir={[1, -0.6]}><YoungG15 id={`${id}g`} x={gx} y={gy} flip legsCustom={SITG} lean={gb.lean} face="pain" dirt={0.6}
        armF={reach(gb, toWorld(gb, [64, -170]), 1)} armB={[[-30, -330], [-70, -300 + 20 * pull]]} /></LitK>
      <path transform={`translate(${toWorld(gb, [44, -250])[0]} ${toWorld(gb, [44, -250])[1]})`} d="M-9,-6 q8,-10 17,-1 q8,8 1,15 q-9,7 -17,0 q-7,-6 -1,-14 Z" fill="#c8202a" stroke="#121416" strokeWidth={2.5} />
      <g transform={`rotate(${rotT} ${tx} ${sand15(tx)})`} opacity={up}>
        <LitK id={`${id}t`} s={camS} rim={FIRE15} dir={[1, -0.6]}><Tommy15 id={`${id}t`} x={tb.x} y={tb.y} flip lean={tb.lean - 30 * knock} legsCustom={llegs(CROUCH, STAND, 0.25 * pull + 0.6 * knock)} face={knock > 0.3 ? "pain" : "stern"} dirt={0.7}
          armF={reach(tb, hands[0], 1)} armB={reach(tb, hands[1], 1)} pin="FB" /></LitK>
      </g>
      {/* sand kicked up by his heels on each pull */}
      {pull > 0.2 && <g opacity={0.55 * pull}>{[0, 1, 2].map((k) => <circle key={k} cx={tx + 40 + k * 50} cy={sand15(tx) - 18 - k * 14 - 30 * u} r={16 + k * 8} fill="#c7a77b" />)}</g>}
    </g>
  );
};
export const Shot12: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, gx = dragX(t), gy = sand15(gx), [dx, dy] = drift(t, 1.4);
  return (
    <g>
      <SideCam s={1.2} cx={gx + 120 + dx} cy={gy - 250 + dy}>
        <SetBeach15 f={f} id="s12" />
        <DragPair t={t} id="s12" s={1.2} />
      </SideCam>
      <BeachLight15 f={f} />
    </g>
  );
};

/** SHOT 13 · BLAST: a shell lands close ON b1 (34.36): flash, both thrown, a wall of dust; Tommy back up ON b4 (35.97) */
export const Shot13: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, HIT = bt(17), UP = bt(17, 4), [dx, dy] = drift(t, 1.4);
  const tt = Math.min(t, HIT);                                                  // the drag stops at the blast
  const gx = dragX(tt), gy = sand15(gx), xB = gx - 520;
  const kDown = spT(t, HIT, 0.4), kUp = spT(t, UP - 0.45, 0.45), knock = t < HIT ? 0 : Math.max(0, kDown - kUp);
  const [sx, sy] = shakeAt(t, HIT, 34, 0.6);
  const dust = c01((t - HIT) / 0.25) * c01(1 - (t - HIT - 0.9) / 1.1);
  const kZ = camEase(c01((t - HIT) / BAR));
  return (
    <g transform={`translate(${sx} ${sy})`}>
      <SideCam s={lerp(1.05, 1.2, kZ)} cx={gx + 60 + dx} cy={gy - 260 + dy}>
        <SetBeach15 f={f} id="s13" />
        <Blast13 x={xB} y={sand15(xB)} k={(t - HIT + 0.02) / 1.6} s={1.5} seed={11} id="s13b" />
        <DragPair t={tt} id="s13" s={1.1} pullOn={t < HIT} knock={knock} />
        {/* debris + clods raining back down */}
        {Array.from({ length: 34 }, (_, i) => { const r1 = (i * 0.618) % 1, r2 = (i * 0.371) % 1, t0 = HIT + 0.2 + r1 * 1.1, u = t - t0;
          return u > 0 && u < 0.8 ? <circle key={i} cx={xB - 200 + r2 * 1100 + u * 80} cy={gy - 1000 + 1900 * u * u + 260 * r1} r={6 + (i % 4) * 4} fill="#6e5a40" /> : null; })}
      </SideCam>
      {/* the dust wall rolling over the frame */}
      <g opacity={0.8 * dust}>{Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-100 + i * 140 + 160 * (t - HIT)} cy={1200 + 260 * Math.sin(i * 1.7)} r={260 + 40 * (i % 3)} fill="#a98c66" style={{ filter: "blur(30px)" }} />)}</g>
      <BeachLight15 f={f} fire={1 + 2 * c01(1 - (t - HIT) / 0.5)} />
      {t >= HIT && t < HIT + 0.3 && <rect width={W} height={H} fill="#fff6e0" opacity={0.9 * (1 - (t - HIT) / 0.3)} />}
      <rect width={W} height={H} fill="url(#s13v)" opacity={c01(1 - (t - HIT - 0.4) / 1.2) * (t >= HIT ? 1 : 0)} />
      <defs><radialGradient id="s13v" cx="0.5" cy="0.5" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.8} /></radialGradient></defs>
    </g>
  );
};
/* ---------- in the crater: Grandpa sits against the slope (faces right), Tommy kneels facing him ---------- */
const CG_X = 3830, CT_X = 3985;
const RedDab: React.FC<{ p: P }> = ({ p }) => <path transform={`translate(${p[0]} ${p[1]})`} d="M-9,-6 q8,-10 17,-1 q8,8 1,15 q-9,7 -17,0 q-7,-6 -1,-14 Z" fill="#c8202a" stroke="#121416" strokeWidth={2.5} />;
type CraterP = { t: number; id: string; s: number; gLean?: number; tLean?: number; gTilt?: number; tTilt?: number; gArmF?: (gb: Body15) => [P, P]; tArmF?: (tb: Body15) => [P, P]; tArmB?: (tb: Body15) => [P, P];
  tLegs?: Legs; tagGone?: boolean; gFace?: "pain" | "fear" | "calm" | "shout"; tFace?: "calm" | "stern" | "shout" | "charge"; over?: (gb: Body15, tb: Body15) => React.ReactNode; breath?: number };
type Body15 = { x: number; y: number; s: number; flip?: boolean; off: number; lean: number };
const CraterPair: React.FC<CraterP> = ({ t, id, s: camS, gLean = 4, tLean = 10, gTilt = 0, tTilt = 0, gArmF, tArmF, tArmB, tLegs = KNEEL, tagGone, gFace = "pain", tFace = "calm", over, breath = 1 }) => {
  const by = breath * 4 * Math.sin(t * 5.2);                                   // hard breathing after the run
  const gb: Body15 = { x: CG_X, y: sand15(CG_X), s: 1, off: SITG.off, lean: gLean + 1.5 * Math.sin(t * 5.2) * breath };
  const tb: Body15 = { x: CT_X, y: sand15(CT_X), s: 1, flip: true, off: tLegs.off, lean: tLean + 2 * Math.sin(t * 5.2 + 1) * breath };
  const gA = gArmF ? gArmF(gb) : reach(gb, toWorld(gb, [64, -170]), 1);
  const tF = tArmF ? tArmF(tb) : reach(tb, toWorld(tb, [70, -214]), 1), tB = tArmB ? tArmB(tb) : reach(tb, toWorld(tb, [58, -206]), 1);
  return (
    <g>
      <LitK id={`${id}g`} s={camS} rim={FIRE15} dir={[-0.6, -1]}><YoungG15 id={`${id}g`} x={gb.x} y={gb.y + by * 0.3} legsCustom={SITG} lean={gb.lean} tilt={gTilt} face={gFace} dirt={0.6} armF={gA} armB={[[-10, -300], [10, -240]]} /></LitK>
      <RedDab p={toWorld(gb, [44, -250])} />
      <LitK id={`${id}t`} s={camS} rim={FIRE15} dir={[-0.6, -1]}><Tommy15 id={`${id}t`} x={tb.x} y={tb.y + by * 0.3} flip legsCustom={tLegs} lean={tb.lean} tilt={tTilt} face={tFace} dirt={0.7} tagGone={tagGone} armF={tF} armB={tB} pin="FB" /></LitK>
      {over?.(gb, tb)}
    </g>
  );
};

/** SHOT 14 · two more pulls (b1, b2), then he hauls him over the lip and they slide/drop into the crater, landing ON b3 */
export const Shot14: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(18), B2 = bt(18, 2), H0 = B2 + 0.25, LAND = bt(18, 3), [dx, dy] = drift(t, 1.4);
  const gEnd = dragX(B2 - BAR + 0.42 * BEAT);                               // where the second pull leaves him
  let body: React.ReactNode, camX: number;
  if (t < LAND) {
    const h = c01((t - H0) / (LAND - H0)), e = h ** 1.8;                     // over the lip: slow, then gravity takes them
    const gx = t < H0 ? dragX(t - BAR) : lerp(gEnd, CG_X, e);
    const tx = t < H0 ? undefined : lerp(dragX(H0 - BAR) + 205, CT_X, c01(h * 1.3) ** 1.4);
    body = <DragPair t={t - BAR} id="s14" s={1.1} pullOn={t < H0} gxOv={gx} leanOv={lerp(-48, -14, e)} txOv={tx} tLean={lerp(34, 18, e)} />;
    camX = gx + 140;
  } else {
    const k = spT(t, LAND, 0.45), land = t - LAND;
    body = <CraterPair t={t} id="s14c" s={1.1} gLean={lerp(-14, 4, k)} tLean={lerp(18, 10, k)} tLegs={llegs(CROUCH, KNEEL, k)} tFace="stern"
      tArmF={(tb) => reach(tb, lp(toWorld({ x: CG_X, y: sand15(CG_X), s: 1, off: SITG.off, lean: 4 }, [4, -378]), toWorld(tb, [70, -214]), k), 1)} />;
    camX = lerp(CG_X + 140 - (CG_X - gEnd) * 0, (CG_X + CT_X) / 2, camEase(c01(land / 0.9)));
    void land;
  }
  const [sx, sy] = shakeAt(t, LAND, 14, 0.3);
  const dust = (t - LAND) / 0.7;
  return (
    <g transform={`translate(${sx} ${sy})`}>
      <SideCam s={1.1} cx={camX + dx} cy={sand15(CG_X) - 300 + dy}>
        <SetBeach15 f={f} id="s14" />
        {body}
        {dust > 0 && dust < 1 && <g opacity={0.7 * (1 - dust)}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={CG_X - 80 + k * 70 + dust * 40 * (k - 2)} cy={sand15(CG_X) - 30 - dust * 70} r={30 + dust * 70} fill="#c7a77b" />)}</g>}
      </SideCam>
      <BeachLight15 f={f} />
    </g>
  );
};

/** SHOT 15 · CU in cover: Grandpa grabs Tommy's sleeve (b1), Tommy looks up over the lip at the beach (b2), Grandpa shakes his head: don't go (b3) */
export const Shot15: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(19), [dx, dy] = drift(t, 0.9);
  const kGrab = spT(t, T0 + 0.05, 0.45), kLook = spT(t, bt(19, 2), 0.5) * (1 - spT(t, bt(19, 4), 0.5));
  const shk = t > bt(19, 3) ? 9 * Math.sin((2 * Math.PI * (t - bt(19, 3))) / 0.3) * Math.exp(-(t - bt(19, 3)) / 0.5) : 0;
  const kZ = camEase(c01((t - T0) / BAR));
  const gy = sand15(CG_X);
  return (
    <g>
      <SideCam s={lerp(1.9, 2.1, kZ)} cx={(CG_X + CT_X) / 2 + dx / 2} cy={gy - 290 + dy / 2}>
        <SetBeach15 f={f} id="s15" />
        <Tracers15 t={t} />
        <CraterPair t={t} id="s15" s={2} gTilt={shk + 6 * kGrab} tTilt={-20 * kLook} tFace={kLook > 0.5 ? "stern" : "calm"} gFace="fear"
          gArmF={(gb) => { const tb = { x: CT_X, y: sand15(CT_X), s: 1, flip: true, off: KNEEL.off, lean: 10 }; const sleeve = toWorld(tb, [44, -270]); return reach(gb, lp(toWorld(gb, [64, -170]), sleeve, kGrab), 1); }}
          over={(gb) => kGrab > 0.6 ? <circle cx={toWorld(gb, [0, 0])[0] * 0 + lp(toWorld(gb, [64, -170]), toWorld({ x: CT_X, y: sand15(CT_X), s: 1, flip: true, off: KNEEL.off, lean: 10 }, [44, -270]), kGrab)[0]} cy={lp(toWorld(gb, [64, -170]), toWorld({ x: CT_X, y: sand15(CT_X), s: 1, flip: true, off: KNEEL.off, lean: 10 }, [44, -270]), kGrab)[1]} r={11} fill="#ffffff" stroke="#121416" strokeWidth={3.2} /> : null} />
      </SideCam>
      <BeachLight15 f={f} />
    </g>
  );
};
/** tracers streaking over the crater lip (the beach is still under fire) */
const Tracers15: React.FC<{ t: number }> = ({ t }) => (
  <g>{[0, 1, 2].map((i) => { const u = ((t * 1.3 + i * 0.37) % 1), y = sand15(CG_X) - 560 - i * 70; return <path key={i} d={`M${3400 + u * 1200},${y + u * 40} l90,4`} stroke="#ffe39a" strokeWidth={5} strokeLinecap="round" opacity={u < 0.8 ? 0.9 : 0} />; })}</g>
);

/** SHOT 16 · CU, DELIBERATE_SLOW: Tommy yanks his own tag off ON b1, presses it into Grandpa's fist ON b3. Bubble ON b4: "Give it back to me later." */
export const Shot16: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(20), YANK = T0, PRESS = bt(20, 3), [dx, dy] = drift(t, 0.7);
  const tbase = { x: CT_X, y: sand15(CT_X), s: 1, flip: true, off: KNEEL.off, lean: 10 };
  const gbase = { x: CG_X, y: sand15(CG_X), s: 1, off: SITG.off, lean: 4 };
  const chest = toWorld(tbase, [6, -332]), meet: P = [(CG_X + CT_X) / 2 - 10, sand15(CG_X) - 150];
  // Tommy's hand: to his chest (antic, before b1), YANK out and down ON b1, then across to Grandpa's hand, pressing ON b3
  const kTo = spT(t, YANK - 0.4, 0.3), kYank = spT(t, YANK, 0.25), kAcross = seg(t, YANK + 0.35, PRESS);
  const yankPt = toWorld(tbase, [70, -280]);
  const tHand: P = t < YANK ? lp(toWorld(tbase, [70, -214]), chest, kTo) : t < YANK + 0.35 ? lp(chest, yankPt, kYank) : lp(yankPt, [meet[0] + 10, meet[1] - 2], kAcross);
  // Grandpa's hand opens out to the middle as Tommy comes across, then closes round the tag
  const kOpen = seg(t, YANK + 0.5, PRESS - 0.05), gHand = lp(toWorld(gbase, [64, -170]), [meet[0] - 6, meet[1] + 4], kOpen);
  const held = t >= PRESS;
  const tagAt: P = held ? [gHand[0], gHand[1] + 4] : t >= YANK ? [tHand[0], tHand[1] + 4] : chest;
  const snap = (t - YANK) / 0.35;
  const kZ = camEase(c01((t - T0) / BAR));
  const kidCam = { s: lerp(2.0, 2.3, kZ), cx: lerp((CG_X + CT_X) / 2, meet[0] + 20, kZ) + dx / 2, cy: lerp(sand15(CG_X) - 290, meet[1] - 150, kZ) + dy / 2 };
  const squeeze = held ? 1 - 0.12 * Math.exp(-(t - PRESS) / 0.15) : 1;
  return (
    <g>
      <SideCam {...kidCam}>
        <SetBeach15 f={f} id="s16" />
        <Tracers15 t={t} />
        <CraterPair t={t} id="s16" s={2.2} breath={0.6} tagGone={t >= YANK} tFace="calm" gFace="pain" gTilt={4}
          tArmF={(tb) => reach(tb, tHand, 1)} gArmF={(gb) => reach(gb, gHand, 1)}
          over={() => <g>
            {t >= YANK && <g>
              <BallChain15 a={[tagAt[0] + 2, tagAt[1] - 2]} b={[tagAt[0] + 26, tagAt[1] + 40]} sag={10} d={3.2} r={1.3} />
              <DogTag15 id="s16tag" x={tagAt[0] - 4} y={tagAt[1]} s={0.36 * squeeze} r={held ? -20 : -12 + 20 * Math.sin(t * 9) * c01(1 - snap)} thread={1} name="T. MILLER" num="31 198 042" />
            </g>}
            {/* the chain snapping: a few balls flicking off */}
            {snap > 0 && snap < 1 && <g opacity={1 - snap}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={chest[0] + (k - 2) * 14 - 50 * snap} cy={chest[1] - 30 * snap + 120 * snap * snap + k * 3} r={1.6} fill="#d2d8dd" />)}</g>}
            <circle cx={tHand[0]} cy={tHand[1]} r={11} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
            {held && <circle cx={gHand[0]} cy={gHand[1]} r={11.5} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />}
          </g>} />
      </SideCam>
      <BeachLight15 f={f} />
      <Say15 x={110} y={300} w={860} lines={["Give it back", "to me later."]} tail={[760, 560]} k={spT(t, bt(20, 4), 0.5)} />
    </g>
  );
};
/** a screaming mouth over a figure's face (body coords), for anguish: tall dark oval, a tongue */
const Scream: React.FC<{ b: Body15; k?: number; at?: P }> = ({ b, k = 1, at = [20, -414] }) => { const p = toWorld(b, at); return k > 0 ? <g transform={`translate(${p[0]} ${p[1]})`}>
  <ellipse rx={9 * k} ry={14 * k} fill="#2a1a1c" stroke="#121416" strokeWidth={2.5} /><ellipse cy={7 * k} rx={6 * k} ry={4 * k} fill="#c8505a" /></g> : null; };
/** a bank of battle smoke (world units): soft grey puffs drifting slowly */
const SmokeBank: React.FC<{ x0: number; x1: number; y: number; t: number; o?: number; n?: number }> = ({ x0, x1, y, t, o = 0.85, n = 12 }) => (
  <g opacity={o}>{Array.from({ length: n }).map((_, i) => { const r1 = (i * 0.618) % 1, r2 = (i * 0.37) % 1, x = x0 + (x1 - x0) * ((r1 + t * 0.03) % 1);
    return <circle key={i} cx={x} cy={y - 120 - r2 * 360 + 20 * Math.sin(t * 0.6 + i)} r={170 + r2 * 160} fill={i % 3 ? "#5f646c" : "#777b80"} style={{ filter: "blur(26px)" }} />; })}</g>
);
/** SHOT 17 · Tommy climbs out (b1), runs back into the smoke toward the others, gone by b4. Grandpa reaches after him. */
export const Shot17: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(21), OUT = T0 + 0.85, GONE = bt(21, 4), [dx, dy] = drift(t, 1.2);
  // Tommy: up from the kneel, up the seaward slope (behind Grandpa), then sprinting left into the smoke
  const kUp = spT(t, T0 - 0.05, 0.35);
  const x = t < T0 + 0.25 ? CT_X : t < OUT ? lerp(CT_X, 3540, seg(t, T0 + 0.25, OUT)) : 3540 - 1400 * (t - OUT);
  const dist = Math.abs(CT_X - x), rc = runCycle(dist / runStride(0.9), t < OUT ? 0.6 : 1);
  const legsT = t < T0 + 0.25 ? llegs(KNEEL, CROUCH, kUp) : (rc.legs as unknown as Legs);
  const fade = c01(1 - (t - (GONE - 0.5)) / 0.5);
  // Grandpa turns to watch him go and reaches after him (b2), mouth open
  const kReach = spT(t, bt(21, 2), 0.5);
  const gb = { x: CG_X, y: sand15(CG_X), s: 1, flip: true, off: SITG.off, lean: 4 + 8 * kReach };
  const reachTo: P = [CG_X - 220, sand15(CG_X) - 330];
  const cam = { s: 1.15, cx: lerp(3880, 3560, camEase(c01((t - T0 - 0.4) / 1.4))) + dx, cy: sand15(CG_X) - 330 + dy };
  return (
    <g>
      <SideCam {...cam}>
        <SetBeach15 f={f} id="s17" />
        <Tracers15 t={t} />
        <g opacity={fade}>
          <LitK id="s17t" s={1.15} rim={FIRE15} dir={[-1, -0.6]}><Tommy15 id="s17t" x={x} y={sand15(x)} flip legsCustom={legsT} lean={t < OUT ? 14 : rc.lean + 12} face="stern" dirt={0.7} tagGone armF={HOLD_F} armB={HOLD_B} holdF={t >= T0 + 0.25 ? RIFLE : undefined} /></LitK>
        </g>
        <SmokeBank x0={2300} x1={3500} y={sand15(3300)} t={t} o={0.55 + 0.35 * c01((t - T0) / BAR)} />
        <LitK id="s17g" s={1.15} rim={FIRE15} dir={[-1, -0.6]}><YoungG15 id="s17g" x={gb.x} y={gb.y} flip legsCustom={SITG} lean={gb.lean} face={kReach > 0.4 ? "pain" : "fear"} dirt={0.6}
          armF={reach(gb, lp(toWorld(gb, [64, -170]), reachTo, kReach), 1)} armB={reach(gb, toWorld(gb, [20, -300]), 1)} /></LitK>
        <Scream b={gb} k={c01((kReach - 0.4) / 0.3)} />
        <RedDab p={toWorld(gb, [44, -250])} />
      </SideCam>
      <BeachLight15 f={f} />
    </g>
  );
};

/** SHOT 18 · THE BLAST where he went, ON b1 (45.09): white flash, wide; CUT to a CU of Grandpa ON b2 screaming "TOMMY!!" */
export const Shot18: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, HIT = bt(22), CU = bt(22, 2), xB = 2700, [dx, dy] = drift(t, 2.2);
  const [sx, sy] = shakeAt(t, HIT, 40, 0.7);
  const gb = { x: CG_X, y: sand15(CG_X), s: 1, flip: true, off: SITG.off, lean: -6 };
  if (t < CU) return (
    <g transform={`translate(${sx} ${sy})`}>
      <SideCam s={0.6} cx={3300 + dx} cy={sand15(3300) - 420 + dy}>
        <SetBeach15 f={f} id="s18w" />
        <SmokeBank x0={2300} x1={3500} y={sand15(3300)} t={t} o={0.8} />
        <Blast13 x={xB} y={sand15(xB)} k={(t - HIT + 0.03) / 1.6} s={2.4} seed={13} id="s18wb" />
        <LitK id="s18wg" s={0.6} rim={FIRE15} dir={[-1, -0.4]}><YoungG15 id="s18wg" x={gb.x} y={gb.y} flip legsCustom={SITG} lean={-6} face="fear" dirt={0.7} armF={reach(gb, [CG_X - 220, sand15(CG_X) - 330], 1)} armB={reach(gb, toWorld(gb, [20, -300]), 1)} /></LitK>
      </SideCam>
      <BeachLight15 f={f} fire={3} />
      {t >= HIT && <rect width={W} height={H} fill="#ffffff" opacity={c01(1 - (t - HIT) / 0.35) ** 0.7} />}
    </g>
  );
  const u = t - CU, kZ = camEase(c01(u / (bt(23) - CU)));
  const scream = 1 + 0.04 * Math.sin(t * 40) * Math.exp(-u / 0.8);
  const fist = toWorld(gb, [40, -300]);
  return (
    <g transform={`translate(${sx * 0.5} ${sy * 0.5})`}>
      <SideCam s={lerp(2.0, 2.25, kZ)} cx={CG_X - 40 + dx / 2} cy={sand15(CG_X) - 300 + dy / 2}>
        <SetBeach15 f={f} id="s18" />
        <SmokeBank x0={3000} x1={3700} y={sand15(3500)} t={t} o={0.5} n={8} />
        <g transform={`translate(${CG_X} ${sand15(CG_X) - 250}) scale(${scream}) translate(${-CG_X} ${-(sand15(CG_X) - 250)})`}>
          <LitK id="s18g" s={2} rim={FIRE15} dir={[-1, -0.4]}><YoungG15 id="s18g" x={gb.x} y={gb.y} flip legsCustom={SITG} lean={-6} face="pain" dirt={0.8}
            armF={reach(gb, [CG_X - 230, sand15(CG_X) - 360], 1)} armB={reach(gb, fist, 1)} /></LitK>
        </g>
        {/* his other fist, at his chest, closed round Tommy's tag (the red thread shows) */}
        <DogTag15 id="s18tag" x={fist[0] - 2} y={fist[1] + 6} s={0.26} r={8 + 6 * Math.sin(t * 23)} thread={1} name="T. MILLER" />
        <circle cx={fist[0]} cy={fist[1]} r={12} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
        <RedDab p={toWorld(gb, [44, -250])} />
        <g transform={`translate(${CG_X} ${sand15(CG_X) - 250}) scale(${scream}) translate(${-CG_X} ${-(sand15(CG_X) - 250)})`}><Scream b={gb} k={1.25} /></g>
        {/* debris still coming down */}
        {Array.from({ length: 16 }, (_, i) => { const r1 = (i * 0.618) % 1, r2 = (i * 0.37) % 1, uu = ((t - CU) * 0.9 + r1) % 1; return <circle key={i} cx={CG_X - 300 + r2 * 600} cy={sand15(CG_X) - 700 + 900 * uu * uu} r={3 + (i % 3) * 2} fill="#5a4a38" />; })}
      </SideCam>
      <BeachLight15 f={f} fire={1.8} />
      <rect width={W} height={H} fill={FIRE15} opacity={0.18} style={{ mixBlendMode: "screen" }} />
      <Say15 x={210} y={300} w={660} lines={["TOMMY!!"]} tail={[560, 700]} k={spT(t, CU + 0.05, 0.35)} shout fs={96} />
    </g>
  );
};

/** SHOT 19 · ECU, SLOW_ZOOM: the red-thread tag shaking in his fist, smoke rolling over the frame. Hold. */
export const Shot19: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(23), u = c01((t - T0) / BAR), zoom = 1 + 0.16 * camEase(u), [dx, dy] = drift(t, 0.8);
  const tr: P = [3.2 * Math.sin(t * 31) + 2 * Math.sin(t * 47), 2.6 * Math.cos(t * 37)];     // the tremble
  const FX = 560, FY = 900;
  const swing = 5 * Math.sin(t * 2.4) + 2.5 * Math.sin(t * 29);
  return (
    <g>
      {/* behind: the beach, out of focus, fire glow */}
      <g style={{ filter: "blur(10px) saturate(0.8)" }}><SideCam s={1.3} cx={3500} cy={sand15(3500) - 300}><SetBeach15 f={f} id="s19" /></SideCam><BeachLight15 f={f} fire={1.6} /></g>
      <g transform={`translate(${540 + dx} ${960 + dy}) scale(${zoom}) translate(-540 -960) translate(${tr[0]} ${tr[1]})`}>
        {/* his sleeve comes in from the left edge to the fist */}
        <path d={`M-160,1180 L${FX - 120},${FY + 20}`} stroke="#121416" strokeWidth={212} strokeLinecap="round" />
        <path d={`M-160,1180 L${FX - 120},${FY + 20}`} stroke="#5f6b45" strokeWidth={192} strokeLinecap="round" />
        <path d={`M40,1150 L${FX - 150},${FY + 40}`} stroke="#4e5838" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
        {/* the tag, hanging out of the bottom of the fist, the chain looping out between the fingers */}
        <BallChain15 a={[FX + 60, FY + 120]} b={[FX + 200, FY + 340]} sag={60} d={16} r={6} />
        <g transform={`rotate(${swing} ${FX + 20} ${FY + 112})`}><DogTag15 id="s19t" x={FX + 20} y={FY + 112} s={4.3} r={0} thread={1} name="T. MILLER" num="31 198 042" /></g>
        {/* the fist, knuckles toward us: four curled fingers in a row, the thumb folded across the front */}
        <g stroke="#121416" strokeWidth={10} strokeLinejoin="round">
          <rect x={FX - 180} y={FY - 110} width={360} height={240} rx={80} fill="#ffffff" />
          {[-135, -45, 45, 135].map((k) => <circle key={k} cx={FX + k} cy={FY - 100} r={50} fill="#ffffff" />)}
        </g>
        <rect x={FX - 172} y={FY - 102} width={344} height={120} fill="#ffffff" />
        {[-90, 0, 90].map((k) => <path key={k} d={`M${FX + k},${FY - 70} L${FX + k},${FY + 30}`} stroke="#121416" strokeWidth={8} strokeLinecap="round" />)}
        {[-135, -45, 45, 135].map((k) => <path key={`n${k}`} d={`M${FX + k - 22},${FY - 112} q22,-14 44,0`} stroke="#d7dbe0" strokeWidth={6} fill="none" strokeLinecap="round" />)}
        <rect x={FX - 175} y={FY + 22} width={250} height={78} rx={39} fill="#ffffff" stroke="#121416" strokeWidth={10} />
        <path d={`M${FX + 30},${FY + 40} q20,22 0,44`} stroke="#c9ced4" strokeWidth={6} fill="none" strokeLinecap="round" />
        <rect x={-200} y={-200} width={1500} height={2400} fill={FIRE15} opacity={0.1} style={{ mixBlendMode: "screen" }} />
      </g>
      {/* smoke rolling over the frame, thickening */}
      <g>{Array.from({ length: 12 }).map((_, i) => { const r1 = (i * 0.618) % 1, x = 1300 - ((t - T0) * 260 + r1 * 1700) % 1900, y = 300 + ((i * 0.37) % 1) * 1500;
        return <circle key={i} cx={x} cy={y} r={260 + 80 * (i % 3)} fill="#5c6068" opacity={(0.2 + 0.45 * u) * (i % 2 ? 0.8 : 1)} style={{ filter: "blur(40px)" }} />; })}</g>
      <rect width={W} height={H} fill="url(#s19v)" />
      <defs><radialGradient id="s19v" cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.75} /></radialGradient></defs>
    </g>
  );
};
/* ===================================================== SCENE 8 · the kitchen, now ===================================================== */
/** an old hand that can open: palm + four fingers that uncurl (k 0 = fist, 1 = open), thumb, all in screen units */
const OldHand: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  const fingers = [-66, -22, 22, 66];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#121416" strokeLinejoin="round">
      {fingers.map((fy, i) => { const a = lerp(168, -4 + i * 4, k), L = lerp(70, 128 - Math.abs(i - 1.5) * 10, k), rad = (a * Math.PI) / 180;
        const bx = 150, ex = bx + Math.cos(rad) * L, ey = fy + Math.sin(rad) * L * 0.35;
        return <g key={i}><path d={`M${bx},${fy} L${ex},${ey}`} strokeWidth={62} strokeLinecap="round" /><path d={`M${bx},${fy} L${ex},${ey}`} stroke="#ffffff" strokeWidth={46} strokeLinecap="round" /></g>; })}
      <rect x={-170} y={-120} width={330} height={240} rx={90} fill="#ffffff" strokeWidth={10} />
      {fingers.map((fy, i) => k < 0.55 && <path key={i} d={`M${120},${fy - 14} q30,14 0,28`} stroke="#c9ced4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - k / 0.55} />)}
      {/* the thumb: folded across the front, swinging up and out as he opens */}
      <g transform={`rotate(${lerp(0, -38, k)} -110 -60)`}><rect x={-150} y={-96} width={lerp(230, 190, k)} height={74} rx={37} fill="#ffffff" strokeWidth={10} /></g>
      {/* age: two soft creases on the back of the hand */}
      <path d="M-90,40 q40,-14 90,-4 M-80,74 q36,-10 80,-2" stroke="#d7dbe0" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** SHOT 20a · SMASH CUT (49.39, the music falls away): the same tag in the OLD hand (match cut on shot 19); the fist opens ON b2 */
const Shot20a: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(24), [dx, dy] = drift(t, 0.5);
  const k = seg(t, T0 + 0.18, bt(24, 2) - 0.02), FX = 560, FY = 900;
  const tr: P = [1.4 * Math.sin(t * 23) * (1 - k), 1.2 * Math.cos(t * 29) * (1 - k)];
  const swing = (1 - k) * (3 * Math.sin(t * 2.2)) ;
  const hang: P = [FX + 20, FY + 112], lie: P = [FX + 40, FY - 40];
  const tagP = lp(hang, lie, k), tagR = lerp(swing, -78, k);
  return (
    <g>
      <g style={{ filter: "blur(11px)" }}><SideCam s={2.2} cx={470} cy={1330}><SetKitchen15 f={f} id="s20a" /></SideCam><KitchenLight15 f={f} /></g>
      <g transform={`translate(${tr[0] + dx} ${tr[1] + dy})`}>
        {/* the cardigan sleeve, from the left edge (where the uniform sleeve was) */}
        <path d={`M-160,1180 L${FX - 120},${FY + 20}`} stroke="#121416" strokeWidth={212} strokeLinecap="round" />
        <path d={`M-160,1180 L${FX - 120},${FY + 20}`} stroke="#8a5a3c" strokeWidth={192} strokeLinecap="round" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-60 + i * 90},${1150 - i * 42} l60,-34`} stroke="#6e4529" strokeWidth={6} opacity={0.6} />)}
        {k < 0.5 && <BallChain15 a={[FX + 60, FY + 120]} b={[FX + 200, FY + 340]} sag={60} d={16} r={6} />}
        {k < 0.6 && <g transform={`rotate(${tagR} ${tagP[0]} ${tagP[1]})`}><DogTag15 id="s20at" x={tagP[0]} y={tagP[1]} s={4.3} thread={1} name="T. MILLER" num="31 198 042" /></g>}
        <OldHand x={FX} y={FY} k={k} />
        {k >= 0.6 && <g transform={`rotate(${tagR} ${tagP[0]} ${tagP[1]})`}><DogTag15 id="s20at2" x={tagP[0]} y={tagP[1]} s={4.3} thread={1} name="T. MILLER" num="31 198 042" /></g>}
        {k >= 0.5 && <BallChain15 a={[FX + 120, FY - 10]} b={[FX + 260, FY + 90]} sag={30} d={16} r={6} />}
        <rect x={-200} y={-200} width={1500} height={2400} fill={BULB15} opacity={0.1} style={{ mixBlendMode: "screen" }} />
      </g>
      <rect width={W} height={H} fill="url(#s20av)" />
      <defs><radialGradient id="s20av" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient></defs>
    </g>
  );
};
/** the last kitchen: his cup by him, the second cup + the tag at the empty chair */
const KC1: P = [404, TABLE_TOP15 + 4], KC2_FROM: P = [458, TABLE_TOP15 + 4], KC2: P = [566, TABLE_TOP15 + 4], KTAG: P = [514, TABLE_TOP15 - 1];
/** SHOT 20b · MED: he slides the second cup (the tag hanging from his fingers) across to the empty chair, landing ON b3 */
const Shot20b: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, B2 = bt(24, 2), B3 = bt(24, 3), [dx, dy] = drift(t, 0.8);
  const slide = seg(t, B2 + 0.1, B3), cup2 = lp(KC2_FROM, KC2, slide);
  const rest: P = [GP[0] + 130, TABLE_TOP15 + 2], onCup = (c: P): P => [c[0] - 22, c[1] - CUP_S * 34];
  const back = seg(t, B3 + 0.18, bt(24, 4) + 0.2);
  const hand: P = t < B2 + 0.1 ? lp(rest, onCup(KC2_FROM), seg(t, B2 - 0.05, B2 + 0.1)) : t < B3 + 0.18 ? onCup(cup2) : arc(onCup(KC2), rest, back, 30);
  const lean = [-0.1, 0, 0.1].reduce((m, d) => m + leanFor(t + d < B2 + 0.1 ? onCup(KC2_FROM) : t + d < B3 + 0.18 ? onCup(lp(KC2_FROM, KC2, seg(t + d, B2 + 0.1, B3))) : arc(onCup(KC2), rest, seg(t + d, B3 + 0.18, bt(24, 4) + 0.2), 30)) / 3, 0);
  const gBody = { x: GP[0], y: GP[1], s: 1, off: 105, lean };
  const tagHeld = t < B3 + 0.18;
  const kidLook = spT(t, bt(24, 4), 0.5);
  const kBody = { x: KD[0], y: KD[1], s: 0.72, off: 105, flip: true, lean: 6 };
  const cam = { s: 1.62, cx: 480 + dx / 1.6, cy: 1320 + dy / 1.6 };
  return (
    <LifeCtx.Provider value={{ on: true, f }}>
      <SideCam {...inSet(cam)}>
        <SetKitchen15 f={f} id="s20b" table={false} />
        <AtTable id="s20ba" back={<KitchenTable15 />} el={<g>
          <LitK id="s20bg"><Grandpa15 id="s20bg" x={GP[0]} y={GP[1]} legs="sit" lean={lean} armF={reach(gBody, hand, 1)} armB={reach(gBody, [GP[0] + 92, TABLE_TOP15 + 2], 1)} eye="down" brow={0.8} mouth="sad" tilt={6} tags={false} /></LitK>
          <LitK id="s20bk" dir={[-0.4, -1]}><Kid15 x={KD[0]} y={KD[1]} flip legs="sit" lean={6} tilt={lerp(0, -10, kidLook)} armF={reach(kBody, [KD[0] - 70, TABLE_TOP15 + 2], 1)} armB={reach(kBody, [KD[0] - 46, TABLE_TOP15 + 4], 1)} mouth="flat" /></LitK>
        </g>} />
        <Cup15 id="s20c1" x={KC1[0]} y={KC1[1]} s={CUP_S} fill={1} steam={1} t={t} />
        <Cup15 id="s20c2" x={cup2[0]} y={cup2[1]} s={CUP_S} fill={1} steam={1} t={t} />
        {tagHeld ? <g><BallChain15 a={[hand[0], hand[1] + 6]} b={[hand[0] + 16, hand[1] + 26]} sag={6} d={2.6} r={1} /><DogTag15 id="s20bt" x={hand[0] + 2} y={hand[1] + 8} s={0.2} r={-10 + 6 * Math.sin(t * 3)} thread={1} name="T. MILLER" /></g>
          : <TagOnTable />}
        <circle cx={hand[0]} cy={hand[1]} r={11} fill="#ffffff" stroke="#121416" strokeWidth={3.2} />
      </SideCam>
      <KitchenLight15 f={f} />
    </LifeCtx.Provider>
  );
};
const TagOnTable: React.FC = () => (
  <g><g transform={`translate(${KTAG[0]} ${KTAG[1]}) rotate(-84)`}><DogTag15 id="ktag" s={0.2} thread={1} name="T. MILLER" /></g>
    <BallChain15 a={[KTAG[0] - 2, KTAG[1] - 1]} b={[KTAG[0] - 40, KTAG[1]]} sag={2} d={2.6} r={1} /></g>
);
export const Shot20: React.FC<{ t: number }> = ({ t }) => t < bt(24, 2) ? <Shot20a t={t} /> : <Shot20b t={t} />;

/** SHOT 21 · WIDE, the last image: the kid pulls the empty chair out a little, ready (b1); "Still waiting to give it back." (b3); fade */
export const Shot21: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, T0 = bt(25), [dx, dy] = drift(t, 0.5);
  const kPull = spT(t, T0 - 0.05, 0.6), kStep = spT(t, T0 + 0.55, 0.6);
  const kx = 690 + 26 * kStep, ky = 1612;
  const kb = { x: kx, y: ky, s: 0.72, flip: true, lean: 4 - 4 * kStep };
  const rail: P = [540 + 60 + 30 * kPull, 1372 + 22 * kPull];
  const kHand = lp(rail, toWorld(kb, [30, -230]), kStep);
  const gBody = { x: GP[0], y: GP[1], s: 1, off: 105, lean: 6 };
  const kZ = camEase(c01((t - T0) / (55 - T0)));
  const cam = { s: lerp(1.34, 1.24, kZ), cx: 560 + dx, cy: 1290 + dy };
  const fade = c01((t - bt(26)) / (55 - bt(26))) ** 1.3;
  return (
    <LifeCtx.Provider value={{ on: true, f }}>
      <SideCam {...inSet(cam)}>
        <SetKitchen15 f={f} id="s21k" table={false} chairOut={kPull} />
        <AtTable id="s21a" back={<KitchenTable15 />} el={<g>
          <LitK id="s21c" dir={[-0.4, -1]}><Kid15 x={kb.x} y={kb.y} flip lean={kb.lean} tilt={-4 * kStep} armF={reach(kb, kHand, 1)} armB={[[-6, -300], [-4, -226]]} mouth="flat" brow={0.8} eye="soft" /></LitK>
          <LitK id="s21g"><Grandpa15 id="s21g" x={GP[0]} y={GP[1]} legs="sit" lean={6} armF={reach(gBody, [GP[0] + 130, TABLE_TOP15 + 2], 1)} armB={reach(gBody, [GP[0] + 92, TABLE_TOP15 + 2], 1)} eye="soft" brow={0.7} mouth="soft" tilt={lerp(2, 6, spT(t, bt(25, 3), 0.8))} tags={false} /></LitK>
        </g>} />
        <Cup15 id="s21c1" x={KC1[0]} y={KC1[1]} s={CUP_S} fill={1} steam={1} t={t} />
        <Cup15 id="s21c2" x={KC2[0]} y={KC2[1]} s={CUP_S} fill={1} steam={1} t={t} />
        <TagOnTable />
      </SideCam>
      <KitchenLight15 f={f} />
      <Say15 x={120} y={300} w={840} lines={["Still waiting", "to give it back."]} tail={[330, 760]} k={spT(t, bt(25, 3), 0.55)} />
      <rect width={W} height={H} fill="#000" opacity={fade} />
    </LifeCtx.Provider>
  );
};

/* ===================================================== compositions ===================================================== */
export const D15_KEYS: { t: number; el: React.FC<{ t: number }>; name: string }[] = [
  { t: 2.75, el: Shot1, name: "01 hook · why TWO?" },
  { t: 7.75, el: Shot2, name: "02 kitchen · the pour" },
  { t: 10.3, el: Shot3, name: "03 CU · isn't mine" },
  { t: 14.4, el: Shot4, name: "04 ECU · T. MILLER" },
  { t: 17.5, el: Shot5, name: "05 DROP · ramp down" },
  { t: 24.4, el: Shot8, name: "08 Tommy · STAY BEHIND ME" },
  { t: 33.0, el: Shot12, name: "12 the drag" },
  { t: 42.7, el: Shot16, name: "16 the swap" },
  { t: 46.2, el: Shot18, name: "18 TOMMY!!" },
  { t: 52.9, el: Shot21, name: "21 still waiting" },
];
export const Day15Key: React.FC<{ i: number }> = ({ i }) => { const K = D15_KEYS[i]; return <Svg><K.el t={K.t} /></Svg>; };
/** the opening at 60 fps with the music: shot 1 (0-4.29) cuts to shot 2 (4.29-8.59) on the bar line */
export const D15_HOOK_FRAMES = Math.round(bt(5) * 60);
export const Day15Hook: React.FC = () => {
  const t = useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < S1_END ? <Shot1 t={t} /> : <Shot2 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} /></AbsoluteFill>;
};
/** scene 2 (shots 3-4), 8.59-17.18 s, at 60 fps with the music in sync */
export const D15_S2_FRAMES = Math.round((bt(9) - bt(5)) * 60);
export const Day15Scene2: React.FC = () => {
  const t = bt(5) + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(7) ? <Shot3 t={t} /> : <Shot4 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(bt(5) * 60)} /></AbsoluteFill>;
};
/** scene 3 (shots 5-7): the ramp (falls inside the flash) -> surf -> near miss, at 60 fps with the music */
export const D15_S3_START = S4_END, D15_S3_FRAMES = Math.round((bt(12) - S4_END) * 60);
export const Day15Scene3: React.FC = () => {
  const t = D15_S3_START + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(10) ? <Shot5 t={t} /> : t < bt(11) ? <Shot6 t={t} /> : <Shot7 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(D15_S3_START * 60)} /></AbsoluteFill>;
};
/** scene 4 (shots 8-10): Tommy -> sprint -> the hit, at 60 fps with the music */
export const D15_S4_FRAMES = Math.round((bt(15) - bt(12)) * 60);
export const Day15Scene4: React.FC = () => {
  const t = bt(12) + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(13) ? <Shot8 t={t} /> : t < bt(14) ? <Shot9 t={t} /> : <Shot10 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(bt(12) * 60)} /></AbsoluteFill>;
};
/** scene 5 (shots 11-13): POV, the drag, the close blast, at 60 fps with the music */
export const D15_S5_FRAMES = Math.round((bt(18) - bt(15)) * 60);
export const Day15Scene5: React.FC = () => {
  const t = bt(15) + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(16) ? <Shot11 t={t} /> : t < bt(17) ? <Shot12 t={t} /> : <Shot13 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(bt(15) * 60)} /></AbsoluteFill>;
};
/** scene 6 (shots 14-16): into the crater, the sleeve, the swap, at 60 fps with the music */
export const D15_S6_FRAMES = Math.round((bt(21) - bt(18)) * 60);
export const Day15Scene6: React.FC = () => {
  const t = bt(18) + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(19) ? <Shot14 t={t} /> : t < bt(20) ? <Shot15 t={t} /> : <Shot16 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(bt(18) * 60)} /></AbsoluteFill>;
};
/** scene 7 (shots 17-19): he goes back, the blast, TOMMY!!, the fist, at 60 fps with the music */
export const D15_S7_FRAMES = Math.round((bt(24) - bt(21)) * 60);
export const Day15Scene7: React.FC = () => {
  const t = bt(21) + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(22) ? <Shot17 t={t} /> : t < bt(23) ? <Shot18 t={t} /> : <Shot19 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(bt(21) * 60)} /></AbsoluteFill>;
};
/** scene 8 (shots 20-21): the kitchen now, to the end (55.0 s), at 60 fps with the music */
export const D15_S8_FRAMES = Math.round((55 - bt(24)) * 60);
export const Day15Scene8: React.FC = () => {
  const t = bt(24) + useCurrentFrame() / 60;
  return <AbsoluteFill><Svg>{t < bt(25) ? <Shot20 t={t} /> : <Shot21 t={t} />}</Svg><Audio src={staticFile("quiet/day15/music.wav")} startFrom={Math.round(bt(24) * 60)} /></AbsoluteFill>;
};
/** THE WHOLE SHORT: 55.0 s at 60 fps, every shot on its bar line, the music once from 0 */
const D15_CUTS: [number, React.FC<{ t: number }>][] = [
  [S1_END, Shot1], [bt(5), Shot2], [bt(7), Shot3], [S4_END, Shot4], [bt(10), Shot5], [bt(11), Shot6], [bt(12), Shot7], [bt(13), Shot8],
  [bt(14), Shot9], [bt(15), Shot10], [bt(16), Shot11], [bt(17), Shot12], [bt(18), Shot13], [bt(19), Shot14], [bt(20), Shot15], [bt(21), Shot16],
  [bt(22), Shot17], [bt(23), Shot18], [bt(24), Shot19], [bt(25), Shot20], [99, Shot21],
];
export const D15_FULL_FRAMES = 55 * 60;
export const Day15Full: React.FC = () => {
  const t = useCurrentFrame() / 60, El = D15_CUTS.find(([end]) => t < end)![1];
  return <AbsoluteFill><Svg><El t={t} /></Svg><Audio src={staticFile("quiet/day15/music.wav")} /></AbsoluteFill>;
};
export const _d15 = { THREAD };
