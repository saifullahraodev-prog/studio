// Day 17 · THE LAST DANCE · the 25 shots (one component per beat in day17-beats.ts, same order).
// Every shot takes t = seconds from its own start (60 fps render: t = frame / 60). Music grid: 120.2 BPM, BEAT17 0.49917 s.
// Every shot starts on a bar line, so the rock step (rockStep, phase from t) stays on the beat across cuts.
// Owner: characters BIG (close cameras), feet ON the floor with a contact shadow, one motivated light + rim per set.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { LifeCtx, sp } from "./motion";
import { Contact } from "./day01-sets";
import { Lit10 } from "./day10-keys";
import { reach, stand, toWorld, type Body } from "./day08-motion";
import { walkGait } from "./gait";
import { Say15 } from "./day15-cast";
import { Cat16, Dog16, Bird16 } from "./day16-life";
import { Walter17, Rose17, Nurse17, Girl17, holdPose, aloneHold, twirlPose, dipPose, rockStep, ArmOver17, WALTER17, WALTEROLD17, S_ROSE17, S_GIRL17, GAP17, type CouplePose, type RoseAge } from "./day17-cast";
import { Shoe17, YellowRose17, Umbrella17, AnnivCake17, Confetti17 } from "./day17-props";
import {
  SetCareRoom17, CareRoomLight17, F_CR17, ARM_CR17, PLAYER_CR17, SetHerRoom17, HerRoomLight17, F_HR17, SEAT_HR17, SetHall17, HallLight17, F_HA17,
  SetDanceHall17, DanceHallLight17, F_DH17, SetWedding17, WeddingLight17, F_WD17, ARCH_WD17, SetFlat17, FlatLight17, F_FK17, TOASTER_FK17,
  SetRain17, RainLight17, F_RN17, SetLiving17, LivingLight17, F_LV17, TABLE_LV17, SUN17, MORN17, LAMP17, COOL17,
} from "./day17-sets";
import { blendSP } from "./day17-dance";
import { BEATS, BEAT17, BAR17 } from "./day17-beats";

type P = [number, number];
type SP = CouplePose["w"];
type Cam = { s: number; cx: number; cy: number };
const B = BEAT17;
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const sm = (t: number, a: number, b: number) => { const k = c01((t - a) / (b - a)); return k * k * (3 - 2 * k); };
const spT = (t: number, a: number, d = 0.5) => sp(t * 30, a * 30, (a + d) * 30);
const ce = (k: number) => { const u = c01(k); return 1 - Math.pow(1 - u, 3); };          // camera ease-out
const drift = (t: number, a = 1): P => [a * (3.2 * Math.sin(t * 0.83) + 1.4 * Math.sin(t * 2.1 + 1)), a * (2.4 * Math.sin(t * 1.07 + 2) + 1.1 * Math.sin(t * 2.7))];
const clampCam = (c: Cam): Cam => { const hw = W / 2 / c.s, hh = H / 2 / c.s; return { s: c.s, cx: Math.max(hw, Math.min(W - hw, c.cx)), cy: Math.max(hh, Math.min(H - hh, c.cy)) }; };
const toScr = (c0: Cam, p: P): P => { const c = clampCam(c0); return [W / 2 + c.s * (p[0] - c.cx), H / 2 + c.s * (p[1] - c.cy)]; };
/** the shot camera: kept inside the set, drifting gently, optional shake */
const View: React.FC<{ c: Cam; t: number; dr?: number; shake?: number; children: React.ReactNode }> = ({ c: c0, t, dr = 1, shake = 0, children }) => {
  const d = drift(t, dr), sh: P = shake > 0 ? [shake * Math.sin(t * 91), shake * Math.cos(t * 77)] : [0, 0];
  const m = (Math.abs(d[0]) + Math.abs(d[1]) + 2 * shake + 4) / c0.s, c = clampCam({ ...c0, s: c0.s });
  const hw = W / 2 / c.s + m, hh = H / 2 / c.s + m, cx = Math.max(hw, Math.min(W - hw, c.cx)), cy = Math.max(hh, Math.min(H - hh, c.cy));
  return <g transform={`translate(${W / 2} ${H / 2}) scale(${c.s}) translate(${-(cx - (d[0] + sh[0]) / c.s)} ${-(cy - (d[1] + sh[1]) / c.s)})`}>{children}</g>;
};
/** rim + soft shade from the set's one light (dir points TO the light) */
const Lt: React.FC<{ id: string; dir: P; rim: string; s?: number; children: React.ReactNode }> = ({ id, dir, rim, s = 1, children }) => (
  <Lit10 id={id} dir={dir} rim={rim} shade="#22304a" u={1 / s} rimS={0.55} shadeO={0.26} bloom={0.14}>{children}</Lit10>
);
const Sh: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 170 }) => <Contact x={x} y={y} w={w} o={0.5} />;
const Black: React.FC<{ o: number; c?: string }> = ({ o, c = "#000" }) => (o > 0 ? <rect width={W} height={H} fill={c} opacity={c01(o)} /> : null);
const FONT = "Inter, Arial, sans-serif";
/** the two last lines (big white words, top of the frame) */
const Lines: React.FC<{ a: number; b: number }> = ({ a, b }) => (
  <g textAnchor="middle" fontFamily={FONT} fontWeight={900} fill="#fff" stroke="#121416" strokeWidth={12} paintOrder="stroke">
    <text x={540} y={400} fontSize={74} opacity={a} transform={`translate(0 ${20 * (1 - a)})`}>She forgot my name.</text>
    <text x={540} y={510} fontSize={74} opacity={b} transform={`translate(0 ${20 * (1 - b)})`}>She never forgot the steps.</text>
  </g>
);

/* ---------- light directions per set ---------- */
const L_CR: P = [1, -0.6], L_HR: P = [-1, -0.5], L_HA: P = [-0.3, -1], L_DH: P = [0, -1], L_WD: P = [-1, -1], L_FK: P = [0, -1], L_RN: P = [-0.35, -1], L_LV: P = [-1, -0.4];

/* ---------- sitting in the (chair-sized) armchairs ---------- */
const ARMS = 0.62, SIT_OFF = 74;                    // armchair drawn at 0.62: seat top ~155 px, the hips sink into the cushion
const HANG_F: [P, P] = [[20, -290], [24, -212]], HANG_B: [[number, number], [number, number]] = [[-10, -290], [-16, -212]];
/** seated in an armchair at (x, floor y); flip = facing left. Hands on the lap. */
const sitP = (x: number, y: number, s = 1, flip = false): SP => {
  const d = flip ? -1 : 1, b: Body = { x, y, s, flip, off: SIT_OFF };
  return { x, y, s, flip, legsCustom: stand(b, [x + d * 112 * s, y], [x + d * 98 * s, y]), armF: reach(b, [x + d * 96 * s, y - 150 * s], 1), armB: reach(b, [x + d * 80 * s, y - 156 * s], 1) };
};
/** standing still, feet apart a little */
const standP = (x: number, y: number, s = 1, flip = false, lean = 0): SP => {
  const d = flip ? -1 : 1, b: Body = { x, y, s, flip, lean };
  return { x, y, s, flip, lean, legsCustom: stand(b, [x + d * 18 * s, y], [x - d * 16 * s, y]), armF: HANG_F, armB: HANG_B };
};
/** sit (k 0) -> stand (k 1): forward and up, a lean forward in the middle (the push off the seat) */
const riseP = (a: SP, b: SP, k: number): SP => { const e = sm(k, 0, 1), m = blendSP(a, b, e); return { ...m, y: lerp(a.y, b.y, e), lean: (m.lean ?? 0) + 26 * Math.sin(Math.PI * e) }; };
const bodyOf = (p: SP): Body => ({ x: p.x, y: p.y, s: p.s ?? 1, flip: p.flip, lean: p.lean, off: (p.legsCustom as { off?: number } | undefined)?.off ?? 0 });

/* ---------- walking at a set pace (feet locked: x from the gait) ---------- */
const CYC = walkGait(1, { stride: 0.8 }).x - walkGait(0, { stride: 0.8 }).x;
/** walking at v px/s from x0 (dir -1 = left), slowing to a stop at tStop over dec s; returns the Stick props + x */
const walkAt = (t: number, x0: number, y: number, v: number, dir: 1 | -1, tStop = 99, dec = 0.8, s = 1, look?: { lean?: number }) => {
  const u = Math.max(0, t - tStop), tt = Math.min(t, tStop) + (u < dec ? u - (u * u) / (2 * dec) : dec / 2);
  const cyc = (tt * v) / (CYC * s), g = walkGait(cyc, { stride: 0.8, lean: look?.lean ?? 3 }), x = x0 + dir * g.x * s;
  const still = c01(u / dec);
  return { x, p: { x, y, s, flip: dir < 0, legsCustom: g.legs, lean: g.lean * (1 - still), armF: g.armF, armB: g.armB, footAngleF: g.footAngleF * (1 - still), footAngleB: g.footAngleB * (1 - still), tilt: g.headTilt } as SP };
};

/** where her feet are in the hold (for the ghost shoes): world points of a Stick's custom legs */
const feetOf = (p: SP): [P, P] => {
  const L = p.legsCustom!, s = p.s ?? 1, d = p.flip ? -s : s, off = L.off ?? 0;
  const w = (q: P): P => [p.x + d * q[0], p.y + s * (q[1] + off)];
  return [w((L.F as [P, P])[1]), w((L.B as [P, P])[1])];
};

/* ---------- a couple, drawn in the right order (her, then him, his near arm over her) ---------- */
const Couple: React.FC<{ p: CouplePose; old?: boolean; age?: RoseAge; mw?: string; mr?: string; ew?: string; er?: string; cs?: number; flare?: number; swing?: number; over?: boolean }> = ({ p, old, age = old ? "old" : "young", mw = "smile", mr = "smile", ew = "soft", er = "soft", cs = 1, flare = 0, swing = 0, over = true }) => (
  <g>
    <Sh x={p.wx} y={p.w.y} /><Sh x={p.rx} y={p.r.y} w={150} />
    <Walter17 old={old} {...p.w} mouth={mw as never} eye={ew as never} />
    <g transform={cs !== 1 ? `translate(${p.rx} 0) scale(${cs} 1) translate(${-p.rx} 0)` : undefined}><Rose17 age={age} {...p.r} mouth={mr as never} eye={er as never} flare={flare} swing={swing} /></g>
    {over && Math.abs(cs - 1) < 0.001 && <ArmOver17 p={p.w} top={(old ? WALTEROLD17 : WALTER17).top} />}
  </g>
);
const blendC = (a: CouplePose, b: CouplePose, k: number): CouplePose => ({ w: blendSP(a.w, b.w, k), r: blendSP(a.r, b.r, k), wx: lerp(a.wx, b.wx, k), rx: lerp(a.rx, b.rx, k) });
/** a twirl inside a shot: u from a 0..1 curve, eased in and out of the hold */
const twirlIn = (cx: number, y: number, u: number, k: number, hold: CouplePose) => {
  const tp = twirlPose(cx, y, 1, u);
  return { pose: blendC(hold, tp, k), cs: 1 + (tp.cs - 1) * k, flare: tp.flare * k, swing: -24 * Math.sin(u * Math.PI * 2) * k };
};

/* ================= PART A · the care home ================= */
const YC = F_CR17 + 60;                                       // his room: standing floor line
const ARMX = ARM_CR17[0] + 6;
// 1 · the needle drops ON the crash: his hand lowers the tonearm, the record turns
const S1: React.FC<{ t: number }> = ({ t }) => {
  const arm = lerp(0.55, 1, sm(t, 0, 0.14)), c: Cam = { s: lerp(3.3, 3.7, ce(t / 2)), cx: PLAYER_CR17[0] - 10, cy: PLAYER_CR17[1] - 110 };
  const head: P = [PLAYER_CR17[0] + lerp(108, 4, arm) * 0.75 + 12, PLAYER_CR17[1] + lerp(-192, -108, arm) * 0.75 + 6];
  const away = sm(t, 0.45, 1.3), hand: P = [head[0] + 220 * away, head[1] - 260 * away], elbow: P = [hand[0] + 110, hand[1] - 120];
  return <g><View c={c} t={t} dr={0.4}>
    <SetCareRoom17 f={t * 30} arm={arm} armS={ARMS} />
    <Lt id="s1" dir={L_CR} rim={SUN17} s={3.4}><g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <polyline points={`${elbow[0] + 140},${elbow[1] - 160} ${elbow.join(",")} ${hand.join(",")}`} stroke="#121416" strokeWidth={21.4} />
      <polyline points={`${elbow[0] + 140},${elbow[1] - 160} ${elbow.join(",")} ${hand.join(",")}`} stroke={WALTEROLD17.top} strokeWidth={15} />
      <circle cx={hand[0]} cy={hand[1]} r={11} fill="#fff" stroke="#121416" strokeWidth={6.4} /></g></Lt>
    <CareRoomLight17 /></View></g>;
};
// 2 · 3:00 on the clock; he stands, bows to the empty chair, holds out his hand ON b3
const S2: React.FC<{ t: number }> = ({ t }) => {
  const c: Cam = { s: 1.55, cx: 560, cy: lerp(560, 1290, ce((t - 0.4) / 0.75)) };
  const up = riseP(sitP(ARMX, F_CR17), standP(486, YC), (t - 0.45) / 0.5), bow = sm(t, 0.95, 1.2) - sm(t, 1.35, 1.6);
  const hand = spT(t, 3 * B - 0.1, 0.45), w: SP = { ...up, lean: (up.lean ?? 0) + 22 * bow };
  const wb = bodyOf(w), armF = t > 1.35 ? reach(wb, [lerp(w.x + 30, w.x + 140, hand), lerp(YC - 230, YC - 300, hand)], 1) : w.armF;
  return <View c={c} t={t} dr={0.6}>
    <SetCareRoom17 f={t * 30} armS={ARMS} />
    <Lt id="s2" dir={L_CR} rim={SUN17} s={1.55}><g>{t > 0.6 && <Sh x={w.x} y={w.y} />}<Walter17 old {...w} armF={armF} mouth="smile" eye="soft" tilt={t < 0.45 ? -10 : 0} /></g></Lt>
    <CareRoomLight17 /></View>;
};
// 3 · he dances with nobody, a step on every beat; the nurse walks into the doorway and stops
const S3: React.FC<{ t: number }> = ({ t }) => {
  const w = aloneHold(540, YC, 1, t), n = walkAt(t, -80, F_CR17 + 40, 150, 1, 1.6, 0.7, 0.98);
  return <View c={{ s: 1.3, cx: 440, cy: 1330 }} t={t}>
    <SetCareRoom17 f={t * 30} armS={ARMS} />
    <Lt id="s3a" dir={L_CR} rim={SUN17} s={1.3}><g><Sh x={n.x} y={F_CR17 + 40} w={150} /><Nurse17 {...n.p} mouth={t > 2.2 ? "o" : "flat"} brow={t > 2.2 ? 0.4 : undefined} /></g></Lt>
    <Lt id="s3b" dir={L_CR} rim={SUN17} s={1.3}><g><Sh x={w.x} y={YC} /><Walter17 old {...w} mouth="smile" eye="shut" /></g></Lt>
    <CareRoomLight17 /></View>;
};
// 4 · the nurse, puzzled: "Every day at 3…"
const S4: React.FC<{ t: number }> = ({ t }) => {
  const nx = 150, ny = F_CR17 + 40, c: Cam = { s: lerp(2.5, 2.8, ce(t / 2)), cx: nx + 90, cy: ny - 400 }, w = aloneHold(540, YC, 1, t);
  const n = standP(nx, ny, 0.98), nb = bodyOf(n), mouth: P = toScr(c, [nx + 30, ny - 395]);
  return <g><View c={c} t={t} dr={0.4}>
    <SetCareRoom17 f={t * 30} armS={ARMS} />
    <g opacity={0.9}><Walter17 old {...w} mouth="smile" eye="shut" /></g>
    <Lt id="s4" dir={L_CR} rim={SUN17} s={2.6}><Nurse17 {...n} armF={reach(nb, [nx + 40, ny - 330], 1)} tilt={6} mouth={t < 0.9 ? "o" : "flat"} brow={0.5} /></Lt>
    <CareRoomLight17 /></View>
    <Say15 x={170} y={300} w={720} lines={["Every day at 3…"]} tail={[mouth[0] + 40, mouth[1] - 60]} k={spT(t, 0.1, 0.3)} fs={62} />
  </g>;
};
// 5 · his brown slippers step; a faint pair of red shoes steps with them (where she would be)
const S5: React.FC<{ t: number }> = ({ t }) => {
  const cx = 540, w = aloneHold(cx, YC, 1, t), r = holdPose(cx, YC, 1, t, { old: true }).r, [fF, fB] = feetOf(r), g = 0.62 * sm(t, 0.15, 0.9);
  return <View c={{ s: lerp(3.1, 3.4, ce(t / 2)), cx: cx + 20, cy: YC - 110 }} t={t} dr={0.4}>
    <SetCareRoom17 f={t * 30} armS={ARMS} />
    <Lt id="s5" dir={L_CR} rim={SUN17} s={3.2}><g><Sh x={w.x} y={YC} /><Walter17 old {...w} mouth="smile" eye="shut" /></g></Lt>
    {g > 0 && <g>{[fB, fF].map((q, i) => <Shoe17 key={i} x={q[0] + 10 * (i ? 1 : -1)} y={q[1]} s={0.7} kind="heel" ghost={g} flip f={t * 30} />)}</g>}
    <CareRoomLight17 /></View>;
};
// 6 · he dips the empty air, eyes closed, smiling; push in to his face, white flash on the last beat
const S6: React.FC<{ t: number }> = ({ t }) => {
  const cx = 560, k = sm(t, 0, 2 * B) - sm(t, 6 * B, 7.6 * B), w = dipPose(cx, YC, 1, k).w, wx = w.x;
  const c: Cam = { s: lerp(1.9, 3.4, ce(t / 3.8)), cx: lerp(wx + 40, wx + 30, t / 4), cy: lerp(YC - 290, YC - 440, ce(t / 3.8)) };
  return <g><View c={c} t={t} dr={0.5}>
    <SetCareRoom17 f={t * 30} armS={ARMS} />
    <Lt id="s6" dir={L_CR} rim={SUN17} s={2.5}><g><Sh x={wx} y={YC} /><Walter17 old {...w} mouth="smile" eye="shut" /></g></Lt>
    <CareRoomLight17 /></View>
    <Black o={sm(t, 7 * B, 8 * B) * 0.95} c="#fffdf6" />
  </g>;
};

/* ================= PART B · fifty years, one cut per bar ================= */
const YD = F_DH17 + 260;
// 7 · the 1975 dance hall: he holds out his hand ON b1; she takes it ON b3
const S7: React.FC<{ t: number }> = ({ t }) => {
  const h = spT(t, 0, 0.45), step = sm(t, 0.35, 2 * B), take = spT(t, 2 * B - 0.12, 0.35);
  const wx = 440, rx = lerp(700, 610, step), join: P = [lerp(wx + 40, wx + 96, h), lerp(YD - 230, YD - 300, h)];
  const wb: Body = { x: wx, y: YD, s: 1, lean: 4 }, rp = t < 0.35 ? standP(rx, YD, S_ROSE17, true) : walkAt(t - 0.35, 700, YD, 140, -1, 0.5, 0.25, S_ROSE17).p;
  const rb = bodyOf({ ...rp, x: rx }), rArm = take > 0 ? reach(rb, [lerp(rx - 40, join[0] + 8, take), lerp(YD - 230, join[1] + 4, take)], 1) : rp.armF;
  return <View c={{ s: 1.35, cx: 540, cy: YD - 330 }} t={t}>
    <SetDanceHall17 f={t * 30} id="s7h" />
    <Lt id="s7a" dir={L_DH} rim="#fff3d6" s={1.35}><g><Sh x={rx} y={YD} w={150} /><Rose17 {...rp} x={rx} armF={rArm} mouth={take > 0.5 ? "grin" : "smile"} eye="soft" /></g></Lt>
    <Lt id="s7b" dir={L_DH} rim="#fff3d6" s={1.35}><g><Sh x={wx} y={YD} /><Walter17 {...standP(wx, YD)} lean={4 + 8 * h * (1 - take)} armF={reach(wb, join, 1)} mouth="grin" eye="soft" /></g></Lt>
    <DanceHallLight17 /></View>;
};
// 8 · the first twirl: one turn landing ON b3, a second starts ON b4; cut mid-spin
const S8: React.FC<{ t: number }> = ({ t }) => {
  const cx = 540, hold = holdPose(cx, YD, 1, t);
  const u = sm(t, 0, 2 * B);
  const u2 = t >= 3 * B ? (t - 3 * B) / (2 * B) : 0, k = t < 1.3 ? Math.min(1, t / 0.12 + 0.6) * (1 - sm(t, 2 * B, 2 * B + 0.3)) : sm(t, 3 * B - 0.2, 3 * B);
  const d = twirlIn(cx, YD, t < 1.3 ? u : u2, c01(k), hold);
  return <View c={{ s: 1.7, cx, cy: YD - 300 }} t={t} dr={0.8}>
    <SetDanceHall17 f={t * 30} id="s8h" />
    <Lt id="s8" dir={L_DH} rim="#fff3d6" s={1.7}><Couple p={d.pose} mw="grin" mr="laugh" er="shut" cs={d.cs} flare={d.flare} swing={d.swing} /></Lt>
    <DanceHallLight17 /></View>;
};
const YW = F_WD17 + 60;
// 9 · the spin ends at the wedding (match cut), back into the hold; confetti + doves ON b3
const S9: React.FC<{ t: number }> = ({ t }) => {
  const cx = 540, hold = holdPose(cx, YW, 1, t), u = 0.5 + 0.5 * c01(t / B), k = 1 - sm(t, B, B + 0.3);
  const d = twirlIn(cx, YW, u, k, hold), ct = t - 2 * B;
  return <View c={{ s: 1.6, cx, cy: YW - 330 }} t={t} dr={0.8}>
    <SetWedding17 f={t * 30} id="s9w" />
    <Lt id="s9" dir={L_WD} rim={MORN17} s={1.6}><Couple p={d.pose} age="wed" mw="grin" mr="laugh" er={t < 0.6 ? "shut" : "soft"} cs={d.cs} flare={d.flare} swing={d.swing} /></Lt>
    {ct > 0 && [0, 1, 2].map((i) => <Bird16 key={i} x={ARCH_WD17.x - 80 + i * 90 + ct * (60 + i * 40)} y={ARCH_WD17.top + 40 - ct * (220 + i * 50)} f={t * 30} s={1.3} ph={i * 2} c="#fbfbf6" />)}
    {ct > 0 && <Confetti17 x={cx} y={YW - 760} t={ct} n={46} spread={560} />}
    <WeddingLight17 /></View>;
};
const YK = F_FK17 + 100;
// 10 · the first tiny kitchen: dancing while cooking, the toast pops ON b3, smoke; the puppy bounces on the beats
const S10: React.FC<{ t: number }> = ({ t }) => {
  const cx = 480, p = holdPose(cx, YK, 1, t), pop = spT(t, 2 * B, 0.3), hop = Math.abs(Math.sin((Math.PI * t) / B));
  const smoke = c01((t - 2 * B) / 1.0);
  return <View c={{ s: 1.45, cx: 560, cy: 1400 }} t={t} shake={pop > 0 && pop < 0.9 ? 3 * (1 - pop) : 0}>
    <SetFlat17 f={t * 30} id="s10k" toast={pop} />
    {smoke > 0 && [0, 1, 2].map((i) => <circle key={i} cx={TOASTER_FK17[0] + Math.sin(t * 3 + i) * 12} cy={TOASTER_FK17[1] - 120 - smoke * (60 + i * 60)} r={22 + i * 10 + smoke * 12} fill="#e8e8e8" opacity={0.6 * (1 - smoke * 0.6)} />)}
    <Lt id="s10" dir={L_FK} rim={LAMP17} s={1.45}><Couple p={p} mw={pop > 0.2 ? "o" : "smile"} mr={pop > 0.2 ? "laugh" : "smile"} er={pop > 0.2 ? "shut" : "soft"} /></Lt>
    <Sh x={820} y={YK} w={140} /><Dog16 x={820} y={YK - 40 * hop} f={t * 30} s={0.9} flip />
    <FlatLight17 /></View>;
};
const YR = F_RN17 + 90;
// 11 · night rain under the street lamp: he throws the umbrella away ON b1; splashes at their feet on every beat
const S11: React.FC<{ t: number }> = ({ t }) => {
  const cx = 600, hold = holdPose(cx, YR, 1, t), k = sm(t, 0.08, 0.5), wb: Body = { x: hold.w.x, y: YR, s: 1, lean: 4 };
  const up: SP = { ...hold.w, armF: reach(wb, [hold.w.x + 40, YR - 560], 1) }, w = blendSP(up, hold.w, k);
  const fl = c01((t - 0.06) / 1.4), ux = hold.w.x + 40 - 520 * fl, uy = YR - 600 - 420 * fl + 520 * fl * fl;
  const bt = (t % B) / B, sp1 = feetOf(hold.w), sp2 = feetOf(hold.r);
  return <View c={{ s: 1.35, cx: 540, cy: 1360 }} t={t}>
    <SetRain17 f={t * 30} id="s11r" />
    {t > 0.3 && [sp1[0], sp2[0]].map((q, i) => <ellipse key={i} cx={q[0]} cy={YR + 4} rx={30 + 80 * bt} ry={6 + 16 * bt} fill="none" stroke="#cfe3f4" strokeWidth={4} opacity={0.8 * (1 - bt)} />)}
    <Lt id="s11" dir={L_RN} rim="#ffe2a8" s={1.35}><Couple p={{ ...hold, w }} mw="grin" mr="laugh" er="shut" /></Lt>
    <Umbrella17 x={ux} y={uy} s={0.9} open={1} spin={t < 0.06 ? 0 : -300 * fl} />
    <RainLight17 /></View>;
};
const YL = F_LV17 + 70;
// 12 · the living room, the same record player: their little girl dances standing on his feet; Rose claps on the beats
const S12: React.FC<{ t: number }> = ({ t }) => {
  const rs = rockStep(t, 1, 16), wx = 470 + rs.X, gx = wx + 70, gy = YL - 18;
  const wb: Body = { x: wx, y: YL, s: 1, lean: 8 }, gs = S_GIRL17, gb: Body = { x: gx, y: gy, s: gs, flip: true };
  const hands: P = [wx + 62, YL - 280];
  const w: SP = { x: wx, y: YL, s: 1, lean: 8, legsCustom: stand(wb, [wx + 34 + rs.lead * 0.3, YL], [wx - 20 + rs.trail * 0.3, YL]), armF: reach(wb, hands, 1), armB: reach(wb, [hands[0] + 4, hands[1] - 6], 1), pin: "FB" };
  const g: SP = { x: gx, y: gy, s: gs, flip: true, legsCustom: stand(gb, [gx - 8 * gs, gy], [gx + 26 * gs, gy]), armF: reach(gb, hands, 1), armB: reach(gb, [hands[0] + 4, hands[1] - 6], 1), pin: "FB" };
  const rx = 860, rb: Body = { x: rx, y: YL, s: S_ROSE17, flip: true }, clap = Math.pow(Math.abs(Math.cos((Math.PI * t) / B)), 6), gap = 46 * (1 - clap);
  const rp: SP = { ...standP(rx, YL, S_ROSE17, true), armF: reach(rb, [rx - 70 - gap / 2, YL - 300], 1), armB: reach(rb, [rx - 70 + gap / 2, YL - 304], 1) };
  return <View c={{ s: 1.4, cx: 640, cy: 1360 }} t={t}>
    <SetLiving17 f={t * 30} id="s12l" />
    <Lt id="s12a" dir={L_LV} rim={LAMP17} s={1.4}><g><Sh x={rx} y={YL} w={150} /><Rose17 {...rp} mouth="laugh" eye="shut" /></g></Lt>
    <Lt id="s12b" dir={L_LV} rim={LAMP17} s={1.4}><g><Sh x={wx + 30} y={YL} w={190} /><Walter17 {...w} mouth="grin" eye="soft" /><Girl17 {...g} mouth="laugh" eye="shut" /></g></Lt>
    <LivingLight17 /></View>;
};
// 13 / 14 · flashes: the '25' cake, then the '50' cake, the same dip
const Cake: React.FC<{ t: number; n: 25 | 50 }> = ({ t, n }) => {
  const cx = 560, old = n === 50, k = n === 25 ? sm(t, 0, 0.35) : 0.85 + 0.15 * sm(t, 0, 0.4), d = dipPose(cx, YL, 1, k);
  return <View c={{ s: 1.9, cx: cx + 10, cy: YL - 330 }} t={t} dr={0.5}>
    <SetLiving17 f={t * 30} id={`c${n}l`} />
    <Lt id={`c${n}`} dir={L_LV} rim={LAMP17} s={1.9}><Couple p={d} old={old} mw="grin" mr="laugh" er="shut" /></Lt>
    <AnnivCake17 x={TABLE_LV17[0] - 120} y={TABLE_LV17[1] - 140} s={0.9} n={n} f={t * 30} />
    <LivingLight17 /></View>;
};
// 15 · old Rose stops mid-step and looks at her hand, lost
const S15: React.FC<{ t: number }> = ({ t }) => {
  const cx = 500, hold = holdPose(cx, YL, 1, Math.min(t, B), { old: true }), k = sm(t, B, B + 0.6);
  const rx = hold.rx + 60 * k, rb: Body = { x: rx, y: YL, s: S_ROSE17, flip: true, lean: -4 * k };
  const lost: SP = { ...standP(rx, YL, S_ROSE17, true, -4 * k), armF: reach(rb, [rx - 70, YL - 380], 1), armB: HANG_B };
  const r = blendSP(hold.r, lost, k), wb = bodyOf(hold.w);
  const w: SP = blendSP(hold.w, { ...hold.w, armF: reach(wb, [hold.wx + 90, YL - 300], 1), armB: reach(wb, [hold.wx + 100, YL - 360], 1) }, k);
  return <View c={{ s: lerp(2.0, 2.35, ce(t / 2)), cx: lerp(cx + 40, rx - 10, k), cy: YL - 340 }} t={t} dr={0.4}>
    <SetLiving17 f={t * 30} id="s15l" />
    <Lt id="s15" dir={L_LV} rim={LAMP17} s={2.2}><g>
      <Sh x={hold.wx} y={YL} /><Sh x={rx} y={YL} w={150} />
      <Walter17 old {...w} mouth={k > 0.5 ? "flat" : "smile"} eye={k > 0.3 ? "soft" : "shut"} brow={k > 0.5 ? 0.6 : undefined} />
      <Rose17 age="old" {...r} mouth={k > 0.4 ? "flat" : "smile"} eye={k > 0.3 ? undefined : "shut"} brow={k > 0.4 ? 1 : undefined} tilt={8 * k} />
      {k < 0.5 && <ArmOver17 p={w} top={WALTEROLD17.top} />}</g></Lt>
    <LivingLight17 /></View>;
};

/* ================= PART C · the room next door ================= */
const YH = F_HR17 + 60, SEATX = SEAT_HR17[0] - 6;
// 16 · ON the crash: old Rose in her chair by the window; Walter comes in smiling with a yellow rose
const S16: React.FC<{ t: number }> = ({ t }) => {
  const m = walkAt(t, 1000, YH, 190, -1, 1.5, 0.6), wb = bodyOf(m.p), hand: P = [m.x - 70, YH - 300];
  return <View c={{ s: 1.3, cx: 640, cy: 1330 }} t={t}>
    <SetHerRoom17 f={t * 30} id="s16h" armS={ARMS} />
    <Lt id="s16a" dir={L_HR} rim={COOL17} s={1.3}><Rose17 age="old" {...sitP(SEATX, F_HR17, S_ROSE17, true)} mouth="flat" eye="soft" /></Lt>
    <Lt id="s16b" dir={L_HR} rim={COOL17} s={1.3}><g><Sh x={m.x} y={YH} /><Walter17 old {...m.p} armF={reach(wb, hand, 1)} mouth="grin" eye="soft" /><YellowRose17 x={hand[0]} y={hand[1]} s={0.8} r={-30} /></g></Lt>
    <HerRoomLight17 /></View>;
};
// 17 · she looks at him, polite and blank: "Who are you?" ON b1
const S17: React.FC<{ t: number }> = ({ t }) => {
  const r = sitP(SEATX, F_HR17, S_ROSE17, false), c: Cam = { s: lerp(2.7, 3.0, ce(t / 2)), cx: SEATX + 60, cy: F_HR17 - 380 };
  const mouth = toScr(c, [SEATX + 30 * S_ROSE17, F_HR17 + (SIT_OFF - 395) * S_ROSE17]);
  return <g><View c={c} t={t} dr={0.4}>
    <SetHerRoom17 f={t * 30} id="s17h" armS={ARMS} />
    <Lt id="s17" dir={L_HR} rim={COOL17} s={2.8}><Rose17 age="old" {...r} mouth="flat" eye="wide" tilt={-4} /></Lt>
    <HerRoomLight17 /></View>
    <Say15 x={200} y={300} w={680} lines={["Who are you?"]} tail={[mouth[0] + 40, mouth[1] - 150]} k={spT(t, 0.05, 0.3)} fs={66} />
  </g>;
};
// 18 · his smile fades; he lowers the flower
const S18: React.FC<{ t: number }> = ({ t }) => {
  const wx = 700, p = standP(wx, YH, 1, true), wb = bodyOf(p), f = sm(t, 0.4, 1.3), low = sm(t, 1.0, 1.8);
  const hand: P = [lerp(wx - 70, wx - 40, low), lerp(YH - 300, YH - 210, low)];
  const mouth = f < 0.35 ? "smile" : f < 0.75 ? "flat" : "sad";
  return <View c={{ s: lerp(2.6, 2.9, ce(t / 2)), cx: wx - 40, cy: YH - 400 }} t={t} dr={0.4}>
    <SetHerRoom17 f={t * 30} id="s18h" armS={ARMS} />
    <Lt id="s18" dir={L_HR} rim={COOL17} s={2.7}><g><Walter17 old {...p} armF={reach(wb, hand, 1)} mouth={mouth} eye="soft" brow={f > 0.4 ? f : undefined} tilt={6 * low} />
      <YellowRose17 x={hand[0]} y={hand[1]} s={0.8} r={lerp(-30, -130, low)} droop={low} /></g></Lt>
    <HerRoomLight17 /></View>;
};
// 19 · back in his room: he sits, the record still spinning, the flower on the cabinet; the cat climbs onto his lap
const S19: React.FC<{ t: number }> = ({ t }) => {
  const w = sitP(ARMX, F_CR17), wb = bodyOf(w), j = c01((t - 0.9) / 0.45);
  const cx = t < 0.9 ? lerp(760, 600, t / 0.9) : lerp(600, ARMX + 70, j), cy = t < 0.9 ? F_CR17 + 30 : lerp(F_CR17 + 30, F_CR17 - 140, j) - 120 * Math.sin(Math.PI * j);
  const stroke = t > 1.4 ? Math.sin((t - 1.4) * 4) * 14 : 0;
  return <View c={{ s: 1.55, cx: 580, cy: 1330 }} t={t}>
    <SetCareRoom17 f={t * 30} cat={false} armS={ARMS} />
    <YellowRose17 x={PLAYER_CR17[0] - 120} y={F_CR17 - 356} s={0.8} r={-84} />
    <Lt id="s19" dir={L_CR} rim={SUN17} s={1.55}><g>
      <Walter17 old {...w} armF={t > 1.4 ? reach(wb, [ARMX + 70 + stroke, F_CR17 - 190], 1) : w.armF} mouth="sad" eye="soft" brow={1} tilt={6} />
      <Cat16 x={cx} y={cy} f={t * 30} s={0.62} c="#9aa3ad" flip={t > 0.9 ? false : true} /></g></Lt>
    <CareRoomLight17 /></View>;
};

/* ================= PART D · the music reaches her ================= */
const YA = F_HA17 + 40, DOORX = 530;
/** music notes drifting out of his open door */
const Notes: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g>{Array.from({ length: 6 }).map((_, i) => { const u = ((t * 0.32 + i / 6) % 1), nx = x + 140 * u + 40 * Math.sin(i * 2 + t), ny = y - 260 * u - i * 10;
    return <g key={i} transform={`translate(${nx} ${ny}) rotate(${12 * Math.sin(t * 2 + i)}) scale(${0.9 + 0.2 * (i % 2)})`} opacity={0.75 * Math.sin(Math.PI * u)}>
      <ellipse cx={0} cy={0} rx={14} ry={10} fill="#7a5230" transform="rotate(-20)" /><path d="M12,-4 L12,-52 Q26,-44 30,-30" stroke="#7a5230" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}</g>
);
// 20 · the nurse walks Rose past his open door; the music spills out; Rose stops
const S20: React.FC<{ t: number }> = ({ t }) => {
  const r = walkAt(t, 1060, YA, 200, -1, 2.55, 0.6, S_ROSE17), n = walkAt(t, 990, YA, 200, -1, 2.85, 0.6, 0.98);
  const turn = t > 3.3, look = sm(t, 2.9, 3.3);
  return <View c={{ s: lerp(1.2, 1.5, ce(t / 4)), cx: lerp(700, DOORX + 30, ce(t / 3.5)), cy: lerp(1300, 1340, t / 4) }} t={t} dr={0.6}>
    <SetHall17 f={t * 30} id="s20h" />
    <Notes t={t} x={DOORX - 60} y={1250} />
    <Lt id="s20a" dir={L_HA} rim={SUN17} s={1.3}><g><Sh x={n.x} y={YA} w={150} /><Nurse17 {...n.p} flip={!turn} mouth={look > 0.5 ? "o" : "flat"} /></g></Lt>
    <Lt id="s20b" dir={L_HA} rim={SUN17} s={1.3}><g><Sh x={r.x} y={YA} w={150} /><Rose17 age="old" {...r.p} mouth="flat" eye={t > 2.3 ? "wide" : "soft"} tilt={t > 2.3 ? -6 * sm(t, 2.3, 2.8) : r.p.tilt} /></g></Lt>
    <HallLight17 /></View>;
};
// 21 · her red slippers tap on the beat, then do the step (the mirror of shot 5)
const S21: React.FC<{ t: number }> = ({ t }) => {
  const rx = DOORX - 6, s = S_ROSE17, rb: Body = { x: rx, y: YA, s, flip: true };
  const ph = (t % B) / B, tap = t < 2 * B ? 16 * Math.sin(Math.PI * c01((ph - 0.55) / 0.45)) : 0;
  const rs = rockStep(t, 1, 12), dance = sm(t, 2 * B - 0.2, 2 * B);
  const F: P = [rx - 24 * s - dance * rs.lead, YA - tap - dance * rs.liftLead], Bk: P = [rx + 22 * s - dance * rs.trail, YA - dance * rs.liftTrail];
  const p: SP = { x: rx - dance * rs.X, y: YA, s, flip: true, legsCustom: stand({ ...rb, x: rx - dance * rs.X }, F, Bk), armF: HANG_F, armB: HANG_B };
  return <View c={{ s: lerp(3.0, 3.3, ce(t / 2)), cx: rx, cy: YA - 40 }} t={t} dr={0.4}>
    <SetHall17 f={t * 30} id="s21h" />
    <Notes t={t + 4} x={DOORX - 60} y={1250} />
    <Lt id="s21" dir={L_HA} rim={SUN17} s={3.1}><g><Sh x={rx} y={YA} w={150} /><Rose17 age="old" {...p} mouth="smile" eye="shut" /></g></Lt>
    <HallLight17 /></View>;
};
// 22 · Rose in his room holds out her hand (his gesture from shots 2 and 7); he looks up, the cat jumps off his lap
const S22: React.FC<{ t: number }> = ({ t }) => {
  const w = sitP(ARMX, F_CR17), rx = 660, rb: Body = { x: rx, y: YC, s: S_ROSE17, flip: true }, h = spT(t, 0.15, 0.6), look = sm(t, 0.5, 0.9);
  const j = c01((t - 0.8) / 0.4), catX = lerp(ARMX + 70, ARMX + 230, j), catY = lerp(F_CR17 - 140, F_CR17 + 30, j) - 90 * Math.sin(Math.PI * j);
  const hand: P = [lerp(rx - 40, rx - 150, h), lerp(YC - 230, YC - 320, h)];
  return <View c={{ s: lerp(1.95, 2.15, ce(t / 2)), cx: 530, cy: 1330 }} t={t} dr={0.4}>
    <SetCareRoom17 f={t * 30} cat={false} armS={ARMS} />
    <Lt id="s22" dir={L_CR} rim={SUN17} s={2}><g>
      <Walter17 old {...w} mouth={look > 0.5 ? "o" : "sad"} eye={look > 0.5 ? "wide" : "soft"} brow={look > 0.5 ? 0.3 : 1} tilt={6 - 16 * look} />
      <Cat16 x={catX} y={catY} f={t * 30} s={0.62} c="#9aa3ad" />
      <Sh x={rx} y={YC} w={150} /><Rose17 age="old" {...standP(rx, YC, S_ROSE17, true)} armF={reach(rb, hand, 1)} mouth="smile" eye="soft" /></g></Lt>
    <CareRoomLight17 /></View>;
};

/* ================= PART E · the last dance ================= */
// 23 · he takes her hand and stands; they sway; the nurse in the doorway, hand over her mouth
const S23: React.FC<{ t: number }> = ({ t }) => {
  const cx = 560, hold = holdPose(cx, YC, 1, t, { old: true }), k = sm(t, 0.95, 1.4);
  const up = riseP(sitP(ARMX, F_CR17), standP(hold.wx - 6, YC), (t - 0.15) / 0.7), ub = bodyOf(up), hand: P = [lerp(560, cx + 4, k), lerp(YC - 320, YC - 384, k)];
  const w0: SP = { ...up, armB: reach(ub, hand, 1) }, rb: Body = { x: 660, y: YC, s: S_ROSE17, flip: true };
  const r0: SP = { ...standP(660, YC, S_ROSE17, true), armB: reach(rb, [hand[0] + 6, hand[1] + 4], 1), pin: "B" };
  const p: CouplePose = { w: { ...blendSP(w0, hold.w, k), y: lerp(up.y, YC, k) }, r: blendSP(r0, hold.r, k), wx: lerp(up.x, hold.wx, k), rx: lerp(660, hold.rx, k) };
  const nb: Body = { x: 160, y: F_CR17 + 40, s: 0.98 };
  return <View c={{ s: lerp(1.45, 1.6, ce(t / 2)), cx: 430, cy: 1330 }} t={t}>
    <SetCareRoom17 f={t * 30} cat={false} armS={ARMS} />
    <Lt id="s23a" dir={L_CR} rim={SUN17} s={1.5}><g><Sh x={160} y={F_CR17 + 40} w={150} /><Nurse17 {...standP(160, F_CR17 + 40, 0.98)} armF={reach(nb, [196, F_CR17 + 40 - 392], 1)} mouth="flat" brow={1} /></g></Lt>
    <Lt id="s23b" dir={L_CR} rim={SUN17} s={1.5}><Couple p={p} old mw="smile" mr="smile" ew={k > 0.5 ? "shut" : "soft"} er={k > 0.5 ? "shut" : "soft"} over={k > 0.6} /></Lt>
    <CareRoomLight17 /></View>;
};
// 24 · the twirl ON the crash, red slippers flash; "She forgot my name." ON b1, "She never forgot the steps." ON b3
const S24: React.FC<{ t: number }> = ({ t }) => {
  const cx = 560, hold = holdPose(cx, YC, 1, t, { old: true }), u = sm(t, 0, 2 * B), k = 1 - sm(t, 2 * B, 2 * B + 0.35);
  const d = twirlIn(cx, YC, u, Math.min(1, t / 0.08 + 0.5) * k, hold), glow = Math.sin(Math.PI * c01(t / (2 * B)));
  return <g><View c={{ s: 1.3, cx: 540, cy: 1320 }} t={t}>
    <SetCareRoom17 f={t * 30} cat={false} armS={ARMS} />
    {glow > 0 && <ellipse cx={d.pose.rx} cy={YC} rx={90} ry={18} fill="#e0262f" opacity={0.3 * glow} />}
    <Lt id="s24" dir={L_CR} rim={SUN17} s={1.3}><Couple p={d.pose} old mw="grin" mr="laugh" ew="shut" er="shut" cs={d.cs} flare={d.flare * 0.7} /></Lt>
    <CareRoomLight17 /></View>
    <Lines a={spT(t, 0.1, 0.5)} b={spT(t, 2 * B, 0.5)} /></g>;
};
// 25 · cheek to cheek, eyes closed, both lines on screen; fade to black with the song
const S25: React.FC<{ t: number }> = ({ t }) => {
  const cx = 560, p = holdPose(cx, YC, 1, t, { old: true });
  return <g><View c={{ s: lerp(2.3, 2.7, ce(t / 2)), cx: cx + 10, cy: YC - 400 }} t={t} dr={0.4}>
    <SetCareRoom17 f={t * 30} cat={false} armS={ARMS} />
    <Lt id="s25" dir={L_CR} rim={SUN17} s={2.5}><Couple p={p} old mw="smile" mr="smile" ew="shut" er="shut" /></Lt>
    <CareRoomLight17 /></View>
    <Lines a={1} b={1} /><Black o={sm(t, 0.6, 1.95)} /></g>;
};

/* ======================= table + compositions ======================= */
export const SHOTS17: React.FC<{ t: number }>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12,
  ({ t }) => <Cake t={t} n={25} />, ({ t }) => <Cake t={t} n={50} />, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25];
/** the storyboard moment of each shot (s from the shot start) */
export const STORY_T17 = [0.3, 1.6, 2.6, 1.0, 1.2, 2.2, 1.2, 0.5, 1.2, 1.1, 0.3, 1.0, 0.6, 0.6, 1.6, 1.4, 0.8, 1.6, 1.7, 2.9, 1.4, 1.2, 1.6, 1.2, 0.5];
export const Day17Shot: React.FC<{ i: number; t?: number; label?: boolean }> = ({ i, t: t0, label }) => {
  const frame = useCurrentFrame(), t = t0 ?? frame / 60, S = SHOTS17[i], b = BEATS[i];
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: true, f: t * 30 }}><S t={t} /></LifeCtx.Provider>
      {label && <g><rect x={24} y={1790} width={700} height={78} rx={18} fill="#000" opacity={0.6} /><text x={48} y={1844} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#fff">{`${i + 1} · ${b.id} · ${b.framing}`}</text></g>}
    </svg></AbsoluteFill>
  );
};
export const shotStart17 = (i: number) => BEATS.slice(0, i).reduce((s, b) => s + b.seconds, 0);
export const sceneFrames17 = (a: number, b: number) => Math.round((shotStart17(b) - shotStart17(a)) * 60);
/** a run of shots [a, b) cut back to back on the beat grid (60 fps) */
export const Day17Scene: React.FC<{ a: number; b: number }> = ({ a, b }) => {
  const frame = useCurrentFrame(), t = frame / 60 + shotStart17(a);
  let i = a; while (i < b - 1 && t >= shotStart17(i + 1) - 1e-6) i++;
  return <Day17Shot i={i} t={t - shotStart17(i)} />;
};
export const BAR = BAR17, GAP = GAP17;
