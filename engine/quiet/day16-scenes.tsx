// Day 16 · I WON'T LET GO · the 27 shots (one component per beat in day16-beats.ts, same order).
// Every shot takes t = seconds from its own start (60 fps render: t = frame / 60). Music grid: 128 BPM, BEAT 0.46875 s.
// Park shots 1-5 share ONE continuous clock (parkT) so Dad, the bike and the camera carry over across the cuts;
// rehab shots 24-26 share rehabT the same way.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { LifeCtx, sp } from "./motion";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { reach, toWorld } from "./day08-motion";
import { walkGait } from "./gait";
import { runCycle, runStride } from "./day04-cast";
import { KNEEL } from "./day11-cast";
import { Say15 } from "./day15-cast";
import { Dog16, Cat16, Flock16 } from "./day16-life";
import { Dad16, Son16, Rider16, riderOn16, S_KID16, type Mouth16 } from "./day16-cast";
import { Bike16K, BikeHung16, Mug16, Cake16, Cap16, Backpack16, Football16, Jumper16, Kite16, Scooter16, Ratchet16, Pencil16, Suitcase16 } from "./day16-props";
import {
  SetPark16, ParkLight16, G16, SetSchool16, SchoolLight16, F_SC16, SetCar16, CarCrew16, CarFront16, CAR16_CAM, CarLight16, CAR_HANDS16, CAR_HANDS_LESSON16, rim16,
  SetLawn16, LawnLight16, SetBusStop16, BusLight16, SetGarage16, GarageLight16, HOOK16, SetKitchen16, KitchenLight16, F_KI16, TABLE16, MARKS16, COUNTER16,
  SetCorridor16, CorridorLight16, G16C, SetRehab16, ParallelBars16, RehabLight16, RAIL16,
} from "./day16-sets";
import { BEATS } from "./day16-beats";

type P = [number, number];
type Arm = [P, P];
type Cam = { s: number; cx: number; cy: number };
export const BEAT16 = 0.46875, BAR16 = 1.875;
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const la = (a: Arm, b: Arm, k: number): Arm => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const spT = (t: number, a: number, d = 0.5) => sp(t * 30, a * 30, (a + d) * 30);       // spring 0..1 from a over d s
const sm = (t: number, a: number, b: number) => { const k = c01((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const drift = (t: number, a = 1): P => [a * (3.2 * Math.sin(t * 0.83) + 1.4 * Math.sin(t * 2.1 + 1)), a * (2.4 * Math.sin(t * 1.07 + 2) + 1.1 * Math.sin(t * 2.7))];
const toScr = (c: Cam, p: P): P => [W / 2 + c.s * (p[0] - c.cx), H / 2 + c.s * (p[1] - c.cy)];
/** camera: drift (in screen px) + an optional impact shake */
const View: React.FC<{ c: Cam; t: number; dr?: number; shake?: number; bound?: boolean; children: React.ReactNode }> = ({ c: c0, t, dr = 1, shake = 0, bound, children }) => {
  const d = drift(t, dr), sh: P = shake > 0 ? [shake * Math.sin(t * 91), shake * Math.cos(t * 77)] : [0, 0];
  const m = (Math.abs(d[0]) + Math.abs(d[1]) + 2 * shake + 4) / c0.s, hw = W / 2 / c0.s + m, hh = H / 2 / c0.s + m;
  const c = bound ? { s: c0.s, cx: Math.max(hw, Math.min(W - hw, c0.cx)), cy: Math.max(hh, Math.min(H - hh, c0.cy)) } : c0;
  return <SideCam s={c.s} cx={c.cx - (d[0] + sh[0]) / c.s} cy={c.cy - (d[1] + sh[1]) / c.s}>{children}</SideCam>;
};
/** rim + soft shade from the set's light (dir points TO the light) */
const Lt: React.FC<{ id: string; dir: P; rim: string; s?: number; children: React.ReactNode }> = ({ id, dir, rim, s = 1, children }) => (
  <Lit10 id={id} dir={dir} rim={rim} shade="#22304a" u={1 / s} rimS={0.55} shadeO={0.28} bloom={0.14}>{children}</Lit10>
);
const SUN: P = [-1, -0.35], SUNC = "#ffd59a", DAYC = "#fff3d6", HOSPC = "#eaf6ff";
const bub = (t: number, at: number) => spT(t, at, 0.3);
const Black: React.FC<{ o: number }> = ({ o }) => (o > 0 ? <rect width={W} height={H} fill="#000" opacity={c01(o)} /> : null);

/* ======================= PARK: one clock for shots 1-5 ======================= */
const DX0 = 640, KW = 0.85;                                      // Dad's start x, walk cycles per second
const CYC_X = walkGait(1, { stride: 1.05 }).x - walkGait(0, { stride: 1.05 }).x;
const VW = CYC_X * KW;                                           // Dad's average walking speed (world px / s)
const LET = 8.15, STOP = 1.3, BS = 1.0;                         // when his fingers open, how long he takes to stop
const parkState = (T: number) => {
  const u = Math.max(0, T - LET);
  const tw = KW * (Math.min(T, LET) + (u < STOP ? u - (u * u) / (2 * STOP) : STOP / 2));
  const w = walkGait(tw, { stride: 1.05, lean: 6 });
  const dadX = DX0 + w.x;
  // the bike: Dad's pace while he holds on, then the kid speeds up (to 1.7x) once he is free
  const A = 90, VX = 0.4 * VW, ua = VX / A;
  const extra = u <= 0 ? 0 : u < ua ? (A * u * u) / 2 : (VX * ua) / 2 + VX * (u - ua);
  const bx = DX0 + 150 + VW * T + extra;
  const dist = bx - DX0;
  const spin = (dist / (62 * BS)) * (180 / Math.PI), crank = spin * 0.55;
  const wob = u <= 0 ? 2.2 * Math.sin(T * 3.1) : 3.2 * Math.sin(T * 4) * Math.exp(-u * 1.2);
  const seatBack: P = [bx - 86 * BS, G16 - 184 * BS];
  return { w, tw, dadX, bx, spin, crank, wob, seatBack, u };
};
/** Dad in the park: hand on the saddle (k = 1) -> letting go -> walking -> stopped, hands on knees (rest 0..1) */
const ParkDad: React.FC<{ T: number; hold: number; rest: number; mouth?: Mouth16 }> = ({ T, hold, rest, mouth = "smile" }) => {
  const st = parkState(T), w = st.w;
  const body = { x: st.dadX, y: G16, s: 1, lean: w.lean, off: w.legs.off };
  const onSeat = reach(body, [st.seatBack[0] - 4, st.seatBack[1] + 6], 1);
  let armF = la(w.armF, onSeat, hold), armB = w.armB, legs = w.legs, lean = w.lean;
  if (rest > 0) {
    const KNEES = { F: [[30, -100], [12, 0]] as Arm, B: [[8, -102], [-14, 0]] as Arm, off: 8 };
    const bR = { x: st.dadX, y: G16, s: 1, lean: 30, off: 8 };
    const kneeW = (k: P): P => [st.dadX + k[0], G16 + k[1] + 8 - 18];
    legs = { F: [lp(legs.F[0], KNEES.F[0], rest), lp(legs.F[1], KNEES.F[1], rest)], B: [lp(legs.B[0], KNEES.B[0], rest), lp(legs.B[1], KNEES.B[1], rest)], off: lerp(legs.off, KNEES.off, rest) };
    armF = la(armF, reach(bR, kneeW(KNEES.F[0]), 1), rest); armB = la(armB, reach(bR, kneeW(KNEES.B[0]), 1), rest); lean = lerp(lean, 30, rest);
  }
  return <Dad16 x={st.dadX} y={G16} lean={lean} legsCustom={legs} armF={armF} armB={armB} footAngleF={rest > 0 ? undefined : w.footAngleF} footAngleB={rest > 0 ? undefined : w.footAngleB}
    tilt={w.headTilt} mouth={mouth} eye={rest > 0.5 ? "soft" : "open"} brow={0.3} pin={hold > 0.5 ? "F" : undefined} />;
};
const ParkKid: React.FC<{ T: number; mouth?: Mouth16; eye?: "open" | "wide" | "soft"; brow?: number }> = ({ T, mouth = "o", eye = "wide", brow = 1 }) => {
  const st = parkState(T);
  return <Rider16 bx={st.bx} by={G16} bs={BS} crank={st.crank} spin={st.spin} lean={st.wob} mouth={mouth} eye={eye} brow={brow} />;
};
const kidHead = (T: number): P => { const st = parkState(T), r = riderOn16(st.bx, G16, BS, st.crank); return [r.x + 10, G16 + r.s * (-440 + r.legsCustom.off)]; };
const Park: React.FC<{ T: number; c: Cam; t: number; dr?: number; children: React.ReactNode }> = ({ T, c, t, dr, children }) => (
  <g><View c={c} t={t} dr={dr}><SetPark16 f={T * 30} /><Lt id={`pk${Math.round(c.s * 100)}`} dir={SUN} rim={SUNC} s={c.s}>{children}</Lt></View><ParkLight16 /></g>
);

// 1 · hook: CU, "Don't let go!" (bar 2 b1) / "I won't." (bar 2 b3)
const S1: React.FC<{ t: number }> = ({ t }) => {
  const T = t, st = parkState(T), c: Cam = { s: lerp(1.9, 2.25, sm(t, 0, 3.75)), cx: st.bx - 70, cy: G16 - 250 };
  const kh = toScr(c, kidHead(T)), dh = toScr(c, [st.dadX + 6, G16 - 440]);
  return <g>
    <Park T={T} c={c} t={t}><ParkDad T={T} hold={1} rest={0} mouth={t > 2.8 ? "smile" : "flat"} /><ParkKid T={T} /></Park>
    <Say15 x={Math.min(560, kh[0] - 80)} y={kh[1] - 420} w={470} lines={["Don't", "let go!"]} tail={[kh[0], kh[1] - 70]} k={bub(t, BAR16)} shout />
    <Say15 x={Math.max(40, dh[0] - 330)} y={dh[1] - 330} w={330} lines={["I won't."]} tail={[dh[0] + 10, dh[1] - 60]} k={bub(t, BAR16 + 2 * BEAT16)} />
  </g>;
};
// 2 · park-run: WIDE, Dad jogs beside the wobbling bike, the park alive around them
const S2: React.FC<{ t: number }> = ({ t }) => {
  const T = 2 * BAR16 + t, st = parkState(T), c: Cam = { s: 0.95, cx: st.bx - 60, cy: 1290 };
  return <Park T={T} c={c} t={t} dr={0.6}><ParkDad T={T} hold={1} rest={0} /><ParkKid T={T} mouth="grin" eye="soft" brow={0.4} /></Park>;
};
// 3 · hand-opens: CU on the saddle, his fingers open and the hand falls away (fingers open at LET)
const S3: React.FC<{ t: number }> = ({ t }) => {
  const T = 4 * BAR16 + t, st = parkState(T), hold = 1 - spT(T, LET, 0.6);
  const c: Cam = { s: lerp(2.5, 2.8, sm(t, 0, 1.875)), cx: st.seatBack[0] - 30, cy: st.seatBack[1] + 10 };
  return <Park T={T} c={c} t={t} dr={0.5}><ParkDad T={T} hold={hold} rest={0} /><ParkKid T={T} mouth="grin" eye="soft" brow={0.3} /></Park>;
};
// 4 · the drop: WIDE, the bike rides off alone, Dad slows, stops, hands on his knees
const S4: React.FC<{ t: number }> = ({ t }) => {
  const T = 5 * BAR16 + t, st = parkState(T), stop = parkState(LET + STOP);
  const c: Cam = { s: 0.74, cx: (stop.dadX + st.bx) / 2 + 40, cy: 1250 };
  return <Park T={T} c={c} t={t} dr={0.8}><ParkDad T={T} hold={0} rest={spT(T, LET + STOP - 0.2, 0.8)} mouth="laugh" /><ParkKid T={T} mouth="grin" eye="soft" brow={0.1} /></Park>;
};
// 5 · "You let go!!": CU on the kid, still riding
const S5: React.FC<{ t: number }> = ({ t }) => {
  const T = 7 * BAR16 + t, st = parkState(T), c: Cam = { s: lerp(1.9, 2.1, sm(t, 0, 1.875)), cx: st.bx + 10, cy: G16 - 280 };
  const kh = toScr(c, kidHead(T));
  return <g><Park T={T} c={c} t={t}><ParkKid T={T} mouth={t > 0.2 ? "laugh" : "o"} eye={t > 0.2 ? "soft" : "wide"} brow={0.2} /></Park>
    <Say15 x={kh[0] - 380} y={kh[1] - 430} w={470} lines={["You", "let go!!"]} tail={[kh[0] - 20, kh[1] - 80]} k={bub(t, 0.12)} shout /></g>;
};

/* ======================= MONTAGE ======================= */
// 6-9 · the pencil marks on the kitchen door frame: 3, 5, 7, 10 (a new mark ON every beat)
const KID_S = [0.56, 0.69, 0.79, 0.9];
const Marks: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const [, my] = MARKS16[k], s = KID_S[k];
  const c: Cam = { s: 1.85 + 0.04 * t, cx: 300, cy: my + 170 };
  const dad = { x: 330, y: F_KI16 + 20, s: 1, flip: true, lean: 10 };
  const tip: P = [92 + 6 * Math.sin(t * 40) * (t < 0.3 ? 1 : 0), my];
  const arm = reach(dad, [tip[0] + 64, tip[1] + 2], 1), hand = toWorld(dad, arm[1]);
  return <g><View bound c={c} t={t} dr={0.5}><SetKitchen16 f={t * 30} marks={k + 1} cat={false} />
    <Lt id={`mk${k}`} dir={[0.6, -1]} rim={DAYC} s={c.s}>
      <Son16 age="kid" x={112 + 40 * s} y={F_KI16 + 20} s={s} mouth="grin" eye="soft" brow={0.2} armF={[[6, -290], [10, -212]]} armB={[[-6, -290], [-8, -212]]} />
      <Dad16 x={dad.x} y={dad.y} flip lean={10} mouth="smile" eye="soft" armF={arm} armB={[[-8, -290], [-14, -212]]} pin="F" />
      <Pencil16 x={tip[0]} y={tip[1]} s={0.5} r={-4} />
      <circle cx={hand[0]} cy={hand[1]} r={11} fill="#fff" stroke="#121416" strokeWidth={4} />
    </Lt></View><KitchenLight16 /></g>;
};
// 10 · school gate: Dad lets go of the small hand, the boy runs up the path with his backpack
const S10: React.FC<{ t: number }> = ({ t }) => {
  const Y = 1720, dad = { x: 380, y: Y, s: 1, lean: 8 }, go = spT(t, 0.25, 0.3);
  const k = sm(t, 0.35, 1.875), s = lerp(S_KID16, 0.42, k), kx = lerp(500, 640, k), ky = lerp(Y, F_SC16 - 60, k);
  const r = runCycle(t * 2.2, 0.75), held: P = [dad.x + 66, Y - 238];
  const kid = { x: kx, y: ky, s };
  const kidArm: Arm = la(reach(kid, held, 1), r.armB, go);
  const dadArm: Arm = la(reach(dad, held, 1), [[40, -420], [70, -500]], spT(t, 0.6, 0.5));
  return <g><View bound c={{ s: 1, cx: 540, cy: 960 }} t={t} dr={0.7}><SetSchool16 f={t * 30} />
    <Lt id="sg" dir={[0.6, -1]} rim={DAYC}>
      <Dad16 x={dad.x} y={Y} lean={8} mouth="smile" eye="soft" brow={0.5} armF={dadArm} armB={[[-10, -290], [-16, -212]]} />
      <Son16 age="kid" x={kx} y={ky} s={s} legsCustom={go > 0.5 ? r.legs : undefined} lean={go * r.lean} armF={la([[10, -290], [14, -212]], r.armF, go)} armB={kidArm} mouth="grin" eye="soft" />
      <Backpack16 x={kx - 34 * s} y={ky - 230 * s} s={0.55 * s} />
    </Lt></View><SchoolLight16 /></g>;
};
// 11 · birthday: the "7" cake, he blows the candles out ON b3, Dad cheers
const S11: React.FC<{ t: number }> = ({ t }) => {
  const top = TABLE16[1] - 230, blow = 2 * BEAT16, out = spT(t, blow, 0.35), cheer = spT(t, blow + 0.1, 0.4);
  const c: Cam = { s: lerp(1.25, 1.4, sm(t, 0, 1.875)), cx: 760, cy: 1420 };
  return <g><View bound c={c} t={t} dr={0.6} shake={t > blow && t < blow + 0.2 ? 5 : 0}><SetKitchen16 f={t * 30} marks={3} cat={false} />
    <Lt id="bd" dir={[0, -1]} rim={DAYC} s={c.s}>
      <Dad16 x={1000} y={1720} flip mouth={cheer > 0.3 ? "laugh" : "smile"} eye={cheer > 0.3 ? "shut" : "soft"} armF={la([[-8, -290], [-14, -212]], [[30, -430], [52, -520]], cheer)} armB={la([[8, -290], [12, -212]], [[-20, -430], [-40, -520]], cheer)} />
      <Son16 age="kid" x={520} y={1720} s={0.78} lean={lerp(4, 16, sm(t, 0.4, blow))} mouth={t > blow - 0.15 && t < blow + 0.3 ? "o" : "grin"} eye="soft" brow={0.2} armF={[[30, -300], [70, -250]]} armB={[[20, -300], [60, -250]]} />
    </Lt>
    <Cake16 x={800} y={top + 2} s={0.5} out={out} f={t * 30} />
  </View><KitchenLight16 /></g>;
};
// 12 · football: he scores ON b1 past Dad in goal, the dog chases the ball
const S12: React.FC<{ t: number }> = ({ t }) => {
  const kx = 2260, ks = 0.74, gx = 2860, c: Cam = { s: 1.0, cx: 2580, cy: 1330 };
  const kick = c01(t / 0.3), back = sm(t, 0.3, 0.7);
  const legF: Arm = t < 0.3 ? lp([40, -120], [70, -170], kick) as unknown as Arm : [lp([70, -170], [8, -108], back), lp([60, -150], [10, 0], back)];
  const legs = { F: (t < 0.3 ? [lp([40, -120], [60, -150], kick), lp([100, -70], [120, -150], kick)] : legF) as Arm, B: [[-6, -108], [-12, 0]] as Arm, off: 0 };
  const bt = c01(t / 0.55), ball: P = t < 0.55 ? [lerp(kx + 80, gx + 40, bt), G16 + 20 - 40 * Math.sin(Math.PI * bt)] : [gx + 40 + 300 * (1 - Math.exp(-(t - 0.55) * 1.6)), G16 + 20];
  const dive = spT(t, 0.28, 0.4), cheer = spT(t, 0.7, 0.4);
  const dogX = lerp(2520, ball[0] - 90, sm(t, 0.15, 1.6));
  return <Park T={30 + t} c={c} t={t} dr={0.7}>
    <Jumper16 x={gx - 130} y={G16 + 6} s={0.8} c="#3f8fd6" /><Jumper16 x={gx + 150} y={G16 + 6} s={0.8} c="#f2c230" />
    <Dad16 x={gx} y={G16} flip lean={dive * 32} legsCustom={{ F: [[24, -100], [30, 0]], B: [[-8, -100], [-26, 0]], off: 10 * dive }} mouth="o" eye="wide" brow={0.8}
      armF={la([[-10, -300], [-20, -230]], [[60, -300], [120, -260]], dive)} armB={la([[10, -300], [20, -230]], [[50, -290], [110, -240]], dive)} />
    <Son16 age="kid" x={kx} y={G16} s={ks} legsCustom={legs} lean={t < 0.4 ? -8 : 0} mouth={cheer > 0.3 ? "laugh" : "grin"} eye="soft" brow={0.1}
      armF={la([[40, -330], [60, -260]], [[30, -430], [52, -520]], cheer)} armB={la([[-50, -330], [-80, -280]], [[-20, -430], [-40, -520]], cheer)} />
    <Football16 x={ball[0]} y={ball[1] - 30} s={0.6} roll={ball[0] * 1.2} />
    <Dog16 x={dogX} y={G16 + 110} f={t * 60} s={0.8} c="#d9a35e" />
  </Park>;
};
// 13 · kite: Dad lets go of the string, the kite soars, the boy holds on
const S13: React.FC<{ t: number }> = ({ t }) => {
  const dx = 900, kx = 1060, ks = 0.8, rel = spT(t, 0.5, 0.4), c: Cam = { s: lerp(0.86, 0.94, sm(t, 0, 1.875)), cx: 1180, cy: 1100 };
  const kid = { x: kx, y: G16, s: ks }, dad = { x: dx, y: G16, s: 1 };
  const hold: P = [kx + 60, G16 - 330 * ks - 40];
  const kite: P = [lerp(1560, 1700, sm(t, 0.4, 1.875)), lerp(640, 420, sm(t, 0.4, 1.875))];
  return <Park T={40 + t} c={c} t={t} dr={0.6}>
    <Kite16 x={kite[0]} y={kite[1]} s={0.75} f={t * 30} hold={hold} r={10} />
    <Dad16 x={dx} y={G16} mouth={rel > 0.5 ? "laugh" : "smile"} eye={rel > 0.5 ? "shut" : "soft"} armF={la(reach(dad, [hold[0] - 10, hold[1] + 8], 1), [[30, -430], [52, -520]], rel)} armB={[[-10, -290], [-16, -212]]} />
    <Son16 age="kid" x={kx} y={G16} s={ks} lean={-6} mouth="grin" eye="soft" brow={0.2} armF={reach(kid, hold, 1)} armB={reach(kid, [hold[0] - 6, hold[1] + 14], 1)} pin="FB" />
  </Park>;
};
// 14 · driving: the teen at the wheel, Dad's hand comes off the wheel to his lap
const S14: React.FC<{ t: number }> = ({ t }) => {
  const k = spT(t, 0.55, 0.6), hands = { ...CAR_HANDS16, dadL: lp(CAR_HANDS_LESSON16.dadL, CAR_HANDS16.dadL, k), teenL: lp(rim16(-62), rim16(-58), 0.5 + 0.5 * Math.sin(t * 3)) };
  return <g><View c={CAR16_CAM} t={t} dr={1.2}><SetCar16 f={t * 30} /><CarCrew16 hands={hands} /><CarFront16 f={t * 30} hands={hands} /></View><CarLight16 /></g>;
};
// 15 · garage: teen + Dad fix the scooter, ratchet clicks, fist bump ON b3
const S15: React.FC<{ t: number }> = ({ t }) => {
  const Y = 1720, sx = 560, bump = spT(t, 2 * BEAT16 - 0.15, 0.3), c: Cam = { s: 1.2, cx: 560, cy: 1430 };
  const teen = { x: 520, y: Y, s: 0.9, lean: lerp(16, 4, bump), off: KNEEL.off }, dad = { x: 790, y: Y, s: 1, flip: true, lean: lerp(14, 6, bump) };
  const bolt: P = [sx + 96 * 0.9, Y - 120 * 0.9], meet: P = [660, Y - 360];
  const ratchetArm = reach(teen, lp([bolt[0] - 8, bolt[1]], [bolt[0] - 8, bolt[1]], 0), 1);
  const tArmF = la(ratchetArm, reach(teen, [meet[0] - 14, meet[1]], 1), bump), dArmF = la(reach(dad, [sx + 115 * 0.9, Y - 300 * 0.9], 1), reach(dad, [meet[0] + 14, meet[1]], 1), bump);
  const rh = toWorld(teen, ratchetArm[1]), rot = -30 + 25 * Math.sin(t * 13.4) * (1 - bump);
  return <g><View bound c={c} t={t} dr={0.6}><SetGarage16 f={t * 30} can={false} />
    <Lt id="gf" dir={[-0.4, -1]} rim="#ffd89a" s={c.s}>
      <Son16 age="teen" x={teen.x} y={Y} lean={teen.lean} legsCustom={KNEEL} mouth={bump > 0.4 ? "grin" : "flat"} eye="soft" brow={0.3} armF={tArmF} armB={reach(teen, [sx + 20, Y - 46], 1)} pin="FB" />
      <Scooter16 x={sx} y={Y} s={0.9} />
      {bump < 0.5 && <Ratchet16 x={rh[0]} y={rh[1]} s={0.55} r={rot} />}
      <Dad16 x={dad.x} y={Y} flip lean={dad.lean} mouth={bump > 0.4 ? "laugh" : "smile"} eye="soft" armF={dArmF} armB={[[-8, -290], [-14, -212]]} pin="F" />
      {bump > 0.6 && bump < 0.98 && <circle cx={meet[0]} cy={meet[1]} r={30 + 60 * (bump - 0.6)} fill="none" stroke="#fff6d0" strokeWidth={6} opacity={(1 - bump) * 2} />}
    </Lt></View><GarageLight16 f={t * 30} /></g>;
};
// 16 · graduation: the cap thrown ON b3, Dad clapping, pigeons scatter
const S16: React.FC<{ t: number }> = ({ t }) => {
  const Y = 1760, sx = 420, toss = 2 * BEAT16, k = c01((t - toss) / 0.9), arm = spT(t, toss - 0.25, 0.3);
  const capP: P = t < toss ? [sx + 8, Y - 470] : [sx + 40 + 180 * k, Y - 470 - 1100 * k + 600 * k * k];
  const clap = 1 - Math.abs(Math.sin((t * Math.PI) / (BEAT16 / 2)));   // 0 = hands together, a clap every half beat
  return <g><View bound c={{ s: 1, cx: 540, cy: 960 }} t={t} dr={0.8}><SetLawn16 f={t * 30} />
    <Lt id="gr" dir={[0.5, -1]} rim={DAYC}>
      <Dad16 x={760} y={Y} flip mouth="laugh" eye="shut" brow={0.2} armF={[[46, -300], [84, -352 + 22 * clap]]} armB={[[40, -296], [78, -330 - 22 * clap]]} />
      <Son16 x={sx} y={Y} mouth="grin" eye="soft" armF={la([[20, -290], [24, -212]], [[30, -440], [50, -520]], arm)} armB={[[-10, -290], [-16, -212]]} />
    </Lt>
    <Cap16 x={capP[0]} y={capP[1]} s={0.42} spin={t < toss ? 0 : 400 * k} f={t * 30} />
    {t > toss && <Flock16 x={300} y={1200 - (t - toss) * 300} f={(t - toss) * 30} n={6} s={0.8} />}
  </View><LawnLight16 /></g>;
};
// 17 · leaving: CU of the hug at the bus, Dad's hands let go of his son's back
const S17: React.FC<{ t: number }> = ({ t }) => {
  const Y = 1760, dx = 470, sx = 590, off = spT(t, 0.75, 0.9);
  const dad = { x: dx, y: Y, s: 1, lean: 5 }, son = { x: sx, y: Y, s: 1, flip: true, lean: 5 };
  const back: P = [sx + 40, Y - 330];
  const c: Cam = { s: lerp(1.7, 1.9, sm(t, 0, 1.875)), cx: 530, cy: 1340 };
  return <g><View bound c={c} t={t} dr={0.5}><SetBusStop16 f={t * 30} bus={1} />
    <Lt id="lv" dir={[0, -1]} rim="#e9eef4" s={c.s}>
      <Suitcase16 x={720} y={Y + 10} s={0.8} />
      <Son16 x={sx} y={Y} flip lean={5} tilt={-16} mouth="sad" eye="shut" brow={0.9} armF={reach(son, [dx - 30, Y - 330], 1)} armB={reach(son, [dx - 36, Y - 300], 1)} />
      <Dad16 x={dx} y={Y} lean={5} tilt={-16} mouth="smile" eye="shut" brow={0.7} tear={off} armF={la(reach(dad, back, 1), [[20, -290], [24, -212]], off)} armB={la(reach(dad, [back[0] - 4, back[1] - 30], 1), [[-10, -290], [-16, -212]], off)} />
    </Lt></View><BusLight16 /></g>;
};
// 18 · the bike hung up: CU, older Dad touches a red grip, the bike still swaying on the hook
const S18: React.FC<{ t: number }> = ({ t }) => {
  const bs = 0.75, swing = 5 * Math.cos(t * 3) * Math.exp(-t * 0.9), grip: P = [HOOK16[0] + 138 * bs, HOOK16[1] + 202 * bs];
  const dad = { x: 800, y: 1566, s: 1, flip: true, lean: -4 }, touch = spT(t, 0.4, 0.6);
  const c: Cam = { s: lerp(1.45, 1.6, sm(t, 0, 1.875)), cx: 720, cy: 1120 };
  return <g><View bound c={c} t={t} dr={0.5}><SetGarage16 f={t * 30} />
    <g transform={`translate(${2 * HOOK16[0]} 0) scale(-1 1)`}><BikeHung16 x={HOOK16[0]} y={HOOK16[1]} s={bs} swing={swing} /></g>
    <Lt id="bh" dir={[-0.4, -1]} rim="#ffd89a" s={c.s}>
      <Dad16 old x={dad.x} y={dad.y} flip lean={-4} tilt={-14} mouth="flat" eye="soft" brow={0.6} armF={la([[8, -290], [14, -212]], reach(dad, grip, -1), touch)} armB={[[-8, -290], [-14, -212]]} pin="F" />
    </Lt></View><GarageLight16 f={t * 30} /></g>;
};
// 19 · marks-18: old Dad's fingers on the top mark "18", the hand starts to shake
const S19: React.FC<{ t: number }> = ({ t }) => {
  const [, my] = MARKS16[6], dad = { x: 300, y: F_KI16 + 30, s: 1, flip: true, lean: 6 }, shake = sm(t, 0.6, 1.6);
  const c: Cam = { s: lerp(1.6, 1.85, sm(t, 0, 1.875)), cx: 360, cy: my + 120 };
  const finger: P = [100 + shake * 4 * Math.sin(t * 52), my + 6 + shake * 3 * Math.cos(t * 47)];
  return <g><View bound c={c} t={t} dr={0.4}><SetKitchen16 f={t * 30} marks={7} />
    <Lt id="m18" dir={[0.6, -1]} rim={DAYC} s={c.s}><Dad16 old x={dad.x} y={dad.y} flip lean={6} mouth="flat" eye="soft" brow={0.8} armF={reach(dad, finger, 1)} armB={[[-8, -290], [-14, -212]]} pin="F" /></Lt>
  </View><KitchenLight16 /></g>;
};
// 20 · the mug falls: it hits the floor and shatters (just after b1), the cat bolts, fade to black
const S20: React.FC<{ t: number }> = ({ t }) => {
  const HIT = 0.14, Yf = 1760, dad = { x: 360, y: Yf, s: 1, lean: 4 };
  const hand: P = [452 + 3 * Math.sin(t * 50), 1470 - 10 * sm(t, 0, 0.3)];
  const my = t < HIT ? lerp(hand[1] + 20, Yf, (t / HIT) ** 2) : Yf, shat = c01((t - HIT) / 0.9);
  const c: Cam = { s: 1.6, cx: 540, cy: 1560 };
  return <g><View bound c={c} t={t} dr={0.4} shake={t > HIT && t < HIT + 0.3 ? 14 * (1 - (t - HIT) / 0.3) : 0}><SetKitchen16 f={t * 30} marks={7} cat={false} />
    <Lt id="mg" dir={[0, -1]} rim={DAYC} s={c.s}>
      <Dad16 old x={dad.x} y={Yf} lean={4} tilt={8 * sm(t, HIT, HIT + 0.4)} mouth="o" eye={t < HIT ? "open" : "down"} brow={1} armF={reach(dad, hand, 1)} armB={reach(dad, [hand[0] - 30, hand[1] + 20], 1)} />
    </Lt>
    <Mug16 x={hand[0] + 10} y={my} s={0.7} shatter={t < HIT ? 0 : 0.02 + shat} tilt={t < HIT ? 60 * t / HIT : 0} steam={0} />
  </View><KitchenLight16 /><Black o={sm(t, 1.1, 1.85)} /></g>;
};
// 21 · corridor-run: the grown son runs down the hospital corridor past the fish tank
const S21: React.FC<{ t: number }> = ({ t }) => {
  const eff = 0.9, s = 1, x = 1900 + runStride(eff) * t * 1.6 * s, r = runCycle(t * 1.6, eff);
  const c: Cam = { s: 0.8, cx: x + 120, cy: 1200 };
  return <g><View c={c} t={t} dr={1}><SetCorridor16 f={t * 30} />
    <Lt id="cr" dir={[0, -1]} rim={HOSPC} s={c.s}><Son16 x={x} y={G16C} legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} mouth="sad" eye="open" brow={1} /></Lt>
  </View><CorridorLight16 /></g>;
};

/* ======================= REHAB: one clock for shots 24-26 ======================= */
const RF = RAIL16.foot;
const RCYC = walkGait(1, { stride: 0.18 }).x - walkGait(0, { stride: 0.18 }).x;
const rehab = (TR: number) => {
  const tw = TR / 1.875, wd = walkGait(tw, { stride: 0.18, lean: 7, armSwing: 0 }), ws = walkGait(-tw, { stride: 0.18, lean: 2, armSwing: 0 });
  const K = 70 / RCYC, dadX = 260 + wd.x * K, sonX = 480 - ws.x * K;   // tiny shuffle steps: ~70 px per 2-step cycle
  return { wd, ws, dadX, sonX, meet: [(dadX + sonX) / 2, RF - 270] as P };
};
const Rehab: React.FC<{ c: Cam; t: number; dr?: number; children: React.ReactNode }> = ({ c, t, dr = 0.5, children }) => (
  <g><View bound c={c} t={t} dr={dr}><SetRehab16 f={t * 30} /><Lt id={`rh${Math.round(c.s * 100)}`} dir={[0, -1]} rim={DAYC} s={c.s}>{children}</Lt><ParallelBars16 layer="near" /></View><RehabLight16 /></g>
);
// 22 · rehab-bars: old Dad gripping the bars, his son in front of him
const S22: React.FC<{ t: number }> = ({ t }) => {
  const dad = { x: 260, y: RF, s: 1, lean: 8 }, tr = 1.4 * Math.sin(t * 31);
  const c: Cam = { s: lerp(1.0, 1.15, sm(t, 0, 1.875)), cx: 520, cy: 1380 };
  return <Rehab c={c} t={t}>
    <Dad16 old x={dad.x} y={RF} lean={8} mouth="flat" eye="open" brow={0.9} legsCustom={{ F: [[22, -108], [26, 0]], B: [[-8, -108], [-18, 0]], off: 0 }}
      armF={reach(dad, [dad.x + 70, RAIL16.near - 6 + tr], 1)} armB={reach(dad, [dad.x + 50, RAIL16.far - 6], 1)} pin="FB" />
    <Son16 x={540} y={RF} flip mouth="smile" eye="soft" brow={0.7} armF={[[40, -310], [96, -280]]} armB={[[30, -310], [86, -290]]} />
  </Rehab>;
};
// 23 · "Don't let go!": the son takes Dad's hands off the bars and holds them
const S23: React.FC<{ t: number }> = ({ t }) => {
  const dad = { x: 260, y: RF, s: 1, lean: 8 }, son = { x: 480, y: RF, s: 1, flip: true }, k = spT(t, 0.4, 1.0), meet: P = [370, RF - 270];
  const tr = 1.6 * Math.sin(t * 31);
  const c: Cam = { s: lerp(1.5, 1.7, sm(t, 0, 3.75)), cx: 370, cy: 1300 };
  const dh = toScr(c, [dad.x + 10, RF - 470]);
  return <g><Rehab c={c} t={t}>
    <Dad16 old x={dad.x} y={RF} lean={8} mouth={t > BAR16 - 0.1 ? "o" : "flat"} eye="wide" brow={1}
      armF={la(reach(dad, [dad.x + 70, RAIL16.near - 6 + tr], 1), reach(dad, [meet[0] - 8, meet[1] + tr], 1), k)} armB={la(reach(dad, [dad.x + 50, RAIL16.far - 6], 1), reach(dad, [meet[0] - 14, meet[1] + 12 + tr], 1), k)} pin="FB" />
    <Son16 x={son.x} y={RF} flip mouth="smile" eye="soft" brow={0.6} armF={la([[40, -310], [96, -280]], reach(son, [meet[0] + 6, meet[1] + 4], 1), k)} armB={la([[30, -310], [86, -290]], reach(son, [meet[0] + 2, meet[1] + 16], 1), k)} pin="FB" />
  </Rehab>
    <Say15 x={40} y={dh[1] - 470} w={480} lines={["Don't", "let go!"]} tail={[dh[0] + 20, dh[1] - 40]} k={bub(t, BAR16)} shout /></g>;
};
/** both walking: Dad forward, the son backwards in front, hands held (sep = how far the son's hands have let go) */
const Walkers: React.FC<{ TR: number; t: number; sep: number; sonMouth?: Mouth16; dadMouth?: Mouth16; tear?: number }> = ({ TR, t, sep, sonMouth = "smile", dadMouth = "flat", tear = 0 }) => {
  const r = rehab(TR), tr = 1.6 * Math.sin(t * 31);
  const dad = { x: r.dadX, y: RF, s: 1, lean: r.wd.lean, off: r.wd.legs.off }, son = { x: r.sonX, y: RF, s: 1, flip: true, lean: r.ws.lean, off: r.ws.legs.off };
  const dh: P = [r.meet[0] - 10, RF - 315 + tr], sh: P = lp(dh, [r.sonX - 60, RF - 250], sep);
  return <g>
    <Dad16 old x={r.dadX} y={RF} legsCustom={r.wd.legs} lean={r.wd.lean} footAngleF={r.wd.footAngleF} footAngleB={r.wd.footAngleB} mouth={dadMouth} eye="open" brow={0.9}
      armF={reach(dad, dh, 1)} armB={reach(dad, [dh[0] - 6, dh[1] + 14], 1)} pin="FB" />
    <Son16 x={r.sonX} y={RF} flip legsCustom={r.ws.legs} lean={r.ws.lean} mouth={sonMouth} eye="soft" brow={0.6} tear={tear}
      armF={reach(son, [sh[0] + 6, sh[1] + 2], 1)} armB={reach(son, [sh[0] + 2, sh[1] + 14], 1)} pin="FB" />
  </g>;
};
// 24 · "I won't.": walking backwards, Dad steps (a shuffle every 2 beats)
const S24: React.FC<{ t: number }> = ({ t }) => {
  const r = rehab(t), c: Cam = { s: lerp(1.45, 1.6, sm(t, 0, 1.875)), cx: r.meet[0], cy: 1300 };
  const sh = toScr(c, [r.sonX, RF - 470]);
  return <g><Rehab c={c} t={t}><Walkers TR={t} t={t} sep={0} /></Rehab>
    <Say15 x={Math.min(600, sh[0] - 100)} y={sh[1] - 330} w={380} lines={["I won't."]} tail={[sh[0], sh[1] - 50]} k={bub(t, 0.25)} /></g>;
};
// 25 · the son's fingers open (the mirror of shot 3): CU on the hands
const S25: React.FC<{ t: number }> = ({ t }) => {
  const TR = BAR16 + t, r = rehab(TR), sep = spT(t, 1.6, 1.2);
  const c: Cam = { s: lerp(2.3, 2.6, sm(t, 0, 3.75)), cx: r.meet[0] + 10, cy: RF - 330 };
  return <Rehab c={c} t={t} dr={0.4}><Walkers TR={TR} t={t} sep={sep} /></Rehab>;
};
// 26 · the return: Dad walks alone, a step every 2 beats; the son backs away, beaming
const S26: React.FC<{ t: number }> = ({ t }) => {
  const TR = 3 * BAR16 + t, r = rehab(TR), c: Cam = { s: 1.15, cx: r.dadX + 150, cy: 1380 };
  const dad = { x: r.dadX, y: RF, s: 1, lean: r.wd.lean, off: r.wd.legs.off };
  const tr = 2 * Math.sin(t * 29);
  return <Rehab c={c} t={t} dr={0.8}>
    <Dad16 old x={r.dadX} y={RF} legsCustom={r.wd.legs} lean={r.wd.lean} footAngleF={r.wd.footAngleF} footAngleB={r.wd.footAngleB} mouth={t > 1.2 ? "laugh" : "o"} eye={t > 1.2 ? "shut" : "wide"} brow={0.4}
      armF={reach(dad, [r.dadX + 120, RF - 300 + tr], 1)} armB={reach(dad, [r.dadX + 100, RF - 290 - tr], 1)} />
    <Son16 x={r.sonX + 60 * sm(t, 0, 2)} y={RF} flip legsCustom={r.ws.legs} lean={r.ws.lean} mouth="grin" eye="soft" brow={0.9} tear={1} armF={[[40, -330], [100, -360]]} armB={[[30, -330], [90, -350]]} />
  </Rehab>;
};
// 27 · last line: the son in CU, tears + grin, Dad walking soft behind; the line lands, fade out
const S27: React.FC<{ t: number }> = ({ t }) => {
  const TR = 5 * BAR16 + t, r = rehab(TR), c: Cam = { s: 1.25, cx: r.dadX + 120, cy: 1360 };
  const dad = { x: r.dadX, y: RF, s: 1, lean: r.wd.lean, off: r.wd.legs.off };
  const l1 = spT(t, 0.2, 0.5), l2 = spT(t, 4 * BEAT16 + 0.2, 0.5);
  return <g>
    <View bound c={c} t={t} dr={0.4}><SetRehab16 f={t * 30} />
      <g filter="url(#d16blur)"><Dad16 old x={r.dadX} y={RF} legsCustom={r.wd.legs} lean={r.wd.lean} mouth="smile" eye="soft" armF={reach(dad, [r.dadX + 120, RF - 300], 1)} armB={reach(dad, [r.dadX + 100, RF - 290], 1)} /></g>
      <ParallelBars16 layer="near" /></View>
    <defs><filter id="d16blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={5} /></filter></defs>
    <RehabLight16 />
    <Lt id="ll" dir={[0, -1]} rim={DAYC} s={2.1}><Son16 x={900 + drift(t, 2)[0]} y={2380} s={2.6} flip mouth="grin" eye="soft" brow={0.9} tear={1} armF={[[20, -290], [24, -212]]} armB={[[-10, -290], [-16, -212]]} /></Lt>
    <g textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fill="#fff" stroke="#121416" strokeWidth={12} paintOrder="stroke">
      <text x={540} y={430} fontSize={74} opacity={l1} transform={`translate(0 ${20 * (1 - l1)})`}>He lied to me once.</text>
      <text x={540} y={540} fontSize={92} opacity={l2} transform={`translate(0 ${20 * (1 - l2)})`}>I lied back.</text>
    </g>
    <Black o={sm(t, 3.0, 3.75)} />
  </g>;
};

/* ======================= table + compositions ======================= */
export const SHOTS16: React.FC<{ t: number }>[] = [S1, S2, S3, S4, S5,
  ({ t }) => <Marks t={t} k={0} />, ({ t }) => <Marks t={t} k={1} />, ({ t }) => <Marks t={t} k={2} />, ({ t }) => <Marks t={t} k={3} />,
  S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27];
/** the storyboard moment of each shot (s from the shot start) */
export const STORY_T16 = [2.95, 1.6, 0.75, 1.7, 0.6, 0.3, 0.3, 0.3, 0.3, 0.9, 1.0, 0.45, 1.2, 1.4, 1.0, 1.3, 1.3, 1.2, 1.3, 0.4, 0.9, 2.0, 2.6, 0.9, 2.9, 2.2, 2.7];
export const Day16Shot: React.FC<{ i: number; t?: number; label?: boolean }> = ({ i, t: t0, label }) => {
  const frame = useCurrentFrame(), t = t0 ?? frame / 60, S = SHOTS16[i], b = BEATS[i];
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: true, f: t * 30 }}><S t={t} /></LifeCtx.Provider>
      {label && <g><rect x={24} y={24} width={560} height={78} rx={18} fill="#000" opacity={0.6} /><text x={48} y={78} fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={40} fill="#fff">{`${i + 1} · ${b.id} · ${b.framing}`}</text></g>}
    </svg></AbsoluteFill>
  );
};

/** a run of shots [a, b) cut back to back on the beat grid (60 fps); scene 1 = shots 0-4, the bike lesson */
export const shotStart16 = (i: number) => BEATS.slice(0, i).reduce((s, b) => s + b.seconds, 0);
export const sceneFrames16 = (a: number, b: number) => Math.round((shotStart16(b) - shotStart16(a)) * 60);
export const Day16Scene: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const frame = useCurrentFrame(), t = frame / 60 + shotStart16(a);
  let i = a; while (i < b - 1 && t >= shotStart16(i + 1) - 1e-6) i++;
  return <Day16Shot i={i} t={t - shotStart16(i)} />;
};
