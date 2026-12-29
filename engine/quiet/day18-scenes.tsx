// Day 18 · NOT ONE ARROW · the 22 shots (one per bar, same order as BEATS in day18-beats.ts).
// Every shot takes t = seconds from its own start (60 fps render). b(k) = beat k of the bar (1..4), BEAT18 = 0.5993 s.
// Screen direction: OUR side is LEFT, the ENEMY is RIGHT in side shots; in the wide Field shots the enemy ridge is ahead.
// Owner rules: characters big (close cameras), feet on the ground + contact shadow, one motivated light + rim per set.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, rng } from "./kit";
import { LifeCtx } from "./motion";
import { Contact } from "./day01-sets";
import { Lit10 } from "./day10-keys";
import { reach, stand, toWorld, type Body } from "./day08-motion";
import { Say15 } from "./day15-cast";
import { SetField18, FieldLight18, F_FD18, RIDGE_FD18, SetRidge18, RidgeLight18, F_RG18, ROCK_RG18, ROCK_TOP18, FAR_RG18,
  SetGround18, GroundLight18, CEN_GD18, SetVillage18, VillageLight18, F_VL18, TARGET_VL18, Sepia18, SUN18 } from "./day18-sets";
import { Arrow18, Stuck18, Sword18, Armour18, Longbow18, Scarf18, volley18 } from "./day18-props";
import { backWalk18, Old18, OldFront18, Boy18, General18, Archer18, ArmyRow18, drawPose, BowFor18, S_GEN18, S_KID18 } from "./day18-cast";
import { ShotLoose, ShotDrop, ShotFace, ShotFeet } from "./day18-arrowtest";
import { BEATS, BEAT18, BAR18, at18 } from "./day18-beats";

type P = [number, number];
const B = BEAT18, b = (k: number) => (k - 1) * B;
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, c: number, k: number) => a + (c - a) * k;
const sm = (t: number, a: number, c: number) => { const k = c01((t - a) / (c - a)); return k * k * (3 - 2 * k); };
const eo = (v: number) => 1 - Math.pow(1 - c01(v), 3);
/** springy 0 -> 1 from t0 over ~d s (a little overshoot), for limbs and props */
const spr = (t: number, t0: number, d = 0.35) => { const u = (t - t0) / d; if (u <= 0) return 0; if (u >= 2.2) return 1; return 1 - Math.exp(-4.2 * u) * Math.cos(5.2 * u); };
const DEG = 180 / Math.PI;
const FONT = "Inter, Arial, sans-serif";

/** camera: centre (x, y), zoom z (clamped inside the set), gentle hand-held drift, shake px */
const Cam: React.FC<{ x: number; y: number; z: number; t: number; shake?: number; dr?: number; children: React.ReactNode }> = ({ x, y, z, t, shake = 0, dr = 1, children }) => {
  const m = (8 * dr + 2 * shake) / z, hw = W / 2 / z + m, hh = H / 2 / z + m, cx = Math.max(hw, Math.min(W - hw, x)), cy = Math.max(hh, Math.min(H - hh, y));
  const dx = dr * (3.2 * Math.sin(t * 0.83) + 1.4 * Math.sin(t * 2.1 + 1)) + shake * Math.sin(t * 91), dy = dr * (2.4 * Math.sin(t * 1.07 + 2) + 1.1 * Math.sin(t * 2.7)) + shake * Math.cos(t * 77);
  return <g transform={`translate(${W / 2 + dx} ${H / 2 + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};
/** where a world point lands on screen under the same camera (no drift): for bubble tails */
const scr = (x: number, y: number, z: number, p: P): P => { const hw = W / 2 / z, hh = H / 2 / z, cx = Math.max(hw, Math.min(W - hw, x)), cy = Math.max(hh, Math.min(H - hh, y)); return [W / 2 + z * (p[0] - cx), H / 2 + z * (p[1] - cy)]; };
const Lt: React.FC<{ id: string; dir: P; rim?: string; s?: number; children: React.ReactNode }> = ({ id, dir, rim = SUN18, s = 1, children }) => (
  <Lit10 id={id} dir={dir} rim={rim} shade="#3a2440" u={1 / s} rimS={0.6} shadeO={0.24} bloom={0.16}>{children}</Lit10>
);
const Sh: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 170 }) => <Contact x={x} y={y} w={w} o={0.5} />;
const Fill: React.FC<{ o: number; c?: string }> = ({ o, c = "#000" }) => (o > 0.001 ? <rect width={W} height={H} fill={c} opacity={c01(o)} /> : null);
const Dim: React.FC<{ o?: number }> = ({ o = 0.2 }) => <rect width={W} height={H} fill="#1a1020" opacity={o} />;
const L_FD: P = [0, -1], L_RG: P = [0.2, 1], L_VL: P = [-1, -0.6];
/** a bubble that springs in at t0 (screen coords) */
const Say: React.FC<{ t: number; t0: number; x: number; y: number; w: number; lines: string[]; tail: P; shout?: boolean; fs?: number; out?: number }> = ({ t, t0, x, y, w, lines, tail, shout, fs = 60, out = 99 }) => (
  <Say15 x={x} y={y} w={w} lines={lines} tail={tail} k={spr(t, t0, 0.22) * (1 - sm(t, out, out + 0.2))} fs={fs} shout={shout} />
);

/* ---------- shared dressing ---------- */
/** the enemy rows on the ridge (Field view), facing us; d / up / drop / kneel per row (array, front row last) */
const RidgeRows: React.FC<{ f: number; d?: number[]; up?: number[]; drop?: number[]; kneel?: number[]; banners?: boolean; scarf?: boolean }> = ({ f, d = [0, 0, 0, 0], up = [0, 0, 0, 0], drop = [0, 0, 0, 0], kneel = [0, 0, 0, 0], banners = true, scarf }) => (
  <g>{[[RIDGE_FD18 - 6, 0.08, 34, 11], [RIDGE_FD18 + 6, 0.09, 30, 12], [RIDGE_FD18 + 20, 0.1, 26, 13], [RIDGE_FD18 + 36, 0.112, 22, 14]].map(([y, s, n, sd], i) =>
    <ArmyRow18 key={sd} x0={20} x1={1060} y={y} n={n} s={s} seed={sd} flip d={d[i]} up={up[i] || d[i] > 0 ? Math.max(up[i], d[i] > 0 ? 1 : 0) : 0} drop={drop[i]} kneel={kneel[i]} aim={40} rim="#ffe0a0" banners={banners && i === 1 ? 3 : 0} scarfEvery={scarf ? 2 : 0} f={f} />)}</g>
);
/** the arrows already stuck in the field (Field view) round the old man's spot, all leaning back toward the ridge */
const fieldStuck = (() => { const r = rng(1890), out: { x: number; y: number; s: number; a: number }[] = [];
  for (let i = 0; i < 70; i++) { const th = r() * Math.PI * 2, rad = 150 + r() * 420, y = F_FD18 + 20 + Math.sin(th) * rad * 0.22; out.push({ x: 540 + Math.cos(th) * rad, y, s: 0.28 + 0.5 * (y - 1300) / 600, a: -10 + r() * 20 }); }
  return out.sort((a, c) => a.y - c.y); })();
const FieldStuck: React.FC<{ f: number; n?: number; front?: boolean; back?: boolean; fire?: boolean }> = ({ f, n = 70, front = true, back = true, fire }) => (
  <g>{fieldStuck.slice(0, n).filter((a) => (a.y < F_FD18 ? back : front)).map((a, i) => <Stuck18 key={i} x={a.x} y={a.y} s={a.s} a={a.a} t={9} f={f + i} dark fire={fire && i % 3 === 0} />)}</g>
);
/** our people (a few dark-brown villagers seen from behind at the bottom of the wide shot): set dressing */
const OurRow: React.FC<{ f: number }> = ({ f }) => <ArmyRow18 x0={60} x1={1020} y={1900} n={5} s={0.46} seed={77} c="#4a3a30" up={0} rim="#ffd98a" f={f} />;

/** true size of a grown man whose feet are at ground y, per set (same perspective as the heroes: s 1 on the hero line) */
const pF = (y: number) => (y - 856) / 744, pR = (y: number) => (y - 1000) / 640, pV = (y: number) => (y - 1150) / 550;
/** village folk standing behind our heroes (side shots: they face the enemy, +x); seed picks the faces */
const Folk: React.FC<{ y: number; x0?: number; x1?: number; n?: number; s?: number; seed?: number; kneel?: number }> = ({ y, x0 = -40, x1 = 1120, n = 7, s = pF(y), seed = 81, kneel = 0 }) =>
  <ArmyRow18 x0={x0} x1={x1} y={y} n={n} s={s} seed={seed} c="#4a3a30" up={0} kneel={kneel} rim="#ffd98a" />;
/** a few crows wheeling in the sky */
const Crows: React.FC<{ t: number; x?: number; y?: number; n?: number; sc?: number }> = ({ t, x = 540, y = 600, n = 5, sc = 1 }) => (
  <g fill="none" stroke="#2a2024" strokeWidth={5 * sc} strokeLinecap="round">{Array.from({ length: n }).map((_, i) => {
    const a = t * 0.5 + i * 1.3, px = x + Math.cos(a) * (160 + 40 * i) * sc, py = y + Math.sin(a * 1.3) * 50 * sc + i * 16 * sc, fl = 10 * sc * Math.sin(t * 9 + i * 2);
    return <path key={i} d={`M${px - 18 * sc},${py - fl} Q${px - 8 * sc},${py - 6 * sc} ${px},${py} Q${px + 8 * sc},${py - 6 * sc} ${px + 18 * sc},${py - fl}`} />; })}</g>
);
/** drifting dust haze low over the field */
const Haze: React.FC<{ t: number; y: number; o?: number }> = ({ t, y, o = 0.25 }) => (
  <g opacity={o}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 340 + t * 30) % 1500) - 200} cy={y + (i % 2) * 30} rx={300} ry={40} fill="#f3d9a6" />)}</g>
);

/* ======================= the shots ======================= */
// 1 · two armies at dawn
const S1: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, z = 1.45 + 0.15 * sm(t, 0, BAR18);
  return <Cam x={540} y={1150} z={z} t={t}>
    <SetField18 f={f} id="s1" /><Crows t={t} y={700} /><RidgeRows f={f} /><Haze t={t} y={1050} />
    <Folk y={1560} n={7} seed={71} /><Folk y={1700} x0={-60} x1={1140} n={6} seed={72} /><FieldLight18 />
  </Cam>;
};
// 2 · the boy, shaking: "We're all going to die."
const S2: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, x = 470 + 2.5 * Math.sin(t * 61), y = F_FD18 + 40, s = 1.0;
  const slip = 0.6 * spr(t, b(3) - 0.05, 0.25) * (1 - sm(t, b(4) - 0.05, b(4) + 0.25)) + 0.12 * sm(t, b(4), b(4) + 0.3);
  const z = 2.3 + 0.2 * sm(t, 0, BAR18), cx = 500, cy = y - 360;
  const head = toWorld({ x, y, s }, [40, -420]);
  return <g><Cam x={cx} y={cy} z={z} t={t}>
    <SetField18 f={f} id="s2" /><RidgeRows f={f} /><Crows t={t} y={980} sc={0.6} /><Dim o={0.06} />
    <Folk y={1440} x0={80} x1={1000} n={5} seed={83} />
    <Sh x={x} y={y} w={150} />
    <Lt id="s2l" dir={L_FD} s={z}><Boy18 x={x} y={y} s={s} mouth="sad" eye="open" brow={-0.7} slip={slip} f={f} /></Lt>
    <FieldLight18 />
  </Cam>
    <Say t={t} t0={0.15} x={150} y={250} w={780} lines={["We're all going to die."]} tail={scr(cx, cy, z, head)} fs={58} />
  </g>;
};
// 3 · the general on his rock: "ARCHERS!"
const S3: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, x = ROCK_RG18[0] + 20, y = ROCK_TOP18 + 30, s = S_GEN18, bd: Body = { x, y, s, flip: true };
  const up = spr(t, b(1) - 0.1, 0.3), hand = toWorld(bd, [lerp(-30, -70, up), lerp(-230, -520, up)]);
  const z = 1.75, cx = 420, cy = 1080, mouth = t > b(3) - 0.05 ? "laugh" : "flat";
  return <g><Cam x={cx} y={cy} z={z} t={t}>
    <SetRidge18 f={f} id="s3" />
    <ArmyRow18 x0={500} x1={1100} y={F_RG18 - 200} n={5} s={pR(F_RG18 - 200)} seed={30} flip up={0} banners={2} f={f} />
    <ArmyRow18 x0={560} x1={1100} y={F_RG18 - 120} n={4} s={pR(F_RG18 - 120)} seed={31} flip up={0} f={f} />
    <ArmyRow18 x0={640} x1={1160} y={F_RG18 + 40} n={3} s={pR(F_RG18 + 40)} seed={32} flip up={0} f={f} />
    <Lt id="s3l" dir={L_RG} s={z}><General18 x={x} y={y} s={s} flip mouth={mouth as "flat"} eye="open" f={f} armB={reach(bd, hand, -1)} /></Lt>
    <Sword18 x={hand[0]} y={hand[1]} s={s} r={lerp(-150, 10, up)} dark glint={sm(t, b(2), b(2) + 0.2) * (1 - sm(t, b(2) + 0.3, b(2) + 0.6))} />
    <RidgeLight18 />
  </Cam>
    <Say t={t} t0={b(3) - 0.05} x={30} y={150} w={500} lines={["ARCHERS!"]} tail={scr(cx, cy, z, toWorld(bd, [64, -424]))} shout fs={80} />
  </g>;
};
// 4 · the bows drawn row by row, one row per beat
const S4: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, d = [0, 1, 2, 3].map((k) => Math.min(1, spr(t, b(4 - k) - 0.15, 0.3)));
  const shake = t > b(4) ? 7 * Math.exp(-(t - b(4)) * 8) : 0, z = 3.2 + 0.25 * sm(t, 0, BAR18);
  // on the ridge: four rows of archers, back row first, each row raises + draws on its beat
  const rows: [number, number, number][] = [[1330, 7, 61], [1430, 6, 62], [1540, 5, 63], [1660, 4, 64]];
  return <Cam x={540} y={1180} z={1.15 + 0.08 * sm(t, 0, BAR18)} t={t} shake={shake}>
    <SetRidge18 f={f} id="s4" />
    {rows.map(([y, n, sd], k) => <ArmyRow18 key={sd} x0={-40} x1={1120} y={y} n={n} s={pR(y)} seed={sd} flip d={d[3 - k]} up={d[3 - k] > 0 ? 1 : 0} aim={24} banners={k === 0 ? 2 : 0} f={f} />)}
    <RidgeLight18 />
  </Cam>;
};
// 5 · he steps out, drops the sword (b1) and the armour (b3)
const S5: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, ox = 560, y = F_FD18 + 40, bo: Body = { x: ox, y, s: 1 };
  const sw = c01((t - 0.05) / 0.28), ar = c01((t - b(3) + 0.15) / 0.3), off = t > b(3) - 0.15;
  const swHand = toWorld(bo, [30, -214]), swY = lerp(swHand[1] + 10, y + 10, sw * sw);
  const arY = lerp(y - 320, y + 12, ar * ar);
  const z = 1.7, cx = 500, cy = y - 300;
  return <Cam x={cx} y={cy} z={z} t={t}>
    <SetField18 f={f} id="s5" /><RidgeRows f={f} /><Folk y={1440} x0={0} x1={1080} n={5} seed={85} />
    <Sh x={330} y={y + 30} w={130} />
    <Lt id="s5b" dir={L_FD} s={z}><Boy18 x={330} y={y + 30} s={0.8} mouth="sad" brow={-0.5} f={f} /></Lt>
    {/* the sword: falls out of his hand, sticks in the dirt */}
    <Sword18 x={swHand[0] + 20 * sw} y={swY} s={0.95} r={lerp(180, 168, sw)} stuck={sw >= 1 ? 50 : 0} />
    {/* the vest: off over his head and down into the dirt */}
    {off && <Armour18 x={ox + 70 * ar} y={arY} s={0.8} r={-10 * ar} dropped={ar >= 1} />}
    <Sh x={ox} y={y} w={170} />
    <Lt id="s5o" dir={L_FD} s={z}><Old18 x={ox} y={y} s={1} armour={!off} mouth="flat" eye="soft" lean={2}
      armF={off ? reach(bo, toWorld(bo, [lerp(70, 20, ar), lerp(-470, -230, ar)]), 1) : sw < 1 ? reach(bo, swHand, 1) : undefined} /></Lt>
    <FieldLight18 />
  </Cam>;
};
// 6 · the boy grabs his sleeve: "Stay behind me."
const S6: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, y = F_FD18 + 40, ox = 590, bx = 400, bo: Body = { x: ox, y, s: 1, flip: true }, bb: Body = { x: bx, y, s: 0.8 };
  const sleeve = toWorld(bo, [20, -300]), off = spr(t, b(2), 0.3);
  const boyHand: P = [lerp(sleeve[0], bx + 70, off), lerp(sleeve[1], y - 250, off)];
  const z = 2.1 + 0.15 * sm(t, 0, BAR18), cx = 500, cy = y - 340;
  return <g><Cam x={cx} y={cy} z={z} t={t}>
    <SetField18 f={f} id="s6" /><RidgeRows f={f} /><Dim o={0.06} /><Folk y={1440} x0={60} x1={1020} n={5} seed={86} />
    <Sh x={bx} y={y} w={130} /><Sh x={ox} y={y} w={160} />
    <Lt id="s6b" dir={L_FD} s={z}><Boy18 x={bx} y={y} s={0.8} mouth="sad" brow={-0.8} eye="open" f={f} shield={false} armF={reach(bb, boyHand, 1)} /></Lt>
    <Lt id="s6o" dir={L_FD} s={z}><Old18 x={ox} y={y} s={1} flip armour={false} mouth="smile" eye="soft" tilt={6} armF={reach(bo, [boyHand[0] + 6, boyHand[1] - 4], 1)} /></Lt>
    <FieldLight18 />
  </Cam>
    <Say t={t} t0={b(2) + 0.3} x={200} y={250} w={680} lines={["Stay behind me."]} tail={scr(cx, cy, z, toWorld(bo, [40, -420]))} fs={62} />
  </g>;
};
// 7-10 · the volley, the drop, the face, the feet (the approved arrow test)
const S7: React.FC<{ t: number }> = ({ t }) => <g><ShotLoose t={at18(7) + t} f={t * 30} />
  <Say t={t} t0={0} x={190} y={230} w={700} lines={["LOOSE!"]} tail={[540, 640]} shout fs={86} out={B * 1.6} /></g>;
const S8: React.FC<{ t: number }> = ({ t }) => <ShotDrop t={at18(8) + t} f={t * 30} />;
const S9: React.FC<{ t: number }> = ({ t }) => <ShotFace t={at18(9) + t} f={t * 30} />;
const S10: React.FC<{ t: number }> = ({ t }) => <ShotFeet t={at18(10) + t} f={t * 30} />;
// 11 · the boy peeks over the shield; "AGAIN!"
const S11: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, x = 440, y = F_FD18 + 60, rise = sm(t, 0.1, 0.7), z = 2.0, cx = 520, cy = y - 330;
  return <g><Cam x={cx} y={cy} z={z} t={t}>
    <SetField18 f={f} sun={0.35} id="s11" /><Dim o={0.12} /><RidgeRows f={f} />
    <FieldStuck f={f} back front={false} />
    <Folk y={1470} x0={60} x1={1040} n={5} seed={87} kneel={1} />
    <FieldStuck f={f} back={false} />
    <Sh x={x} y={y} w={140} />
    <Lt id="s11b" dir={L_FD} s={z}><Boy18 x={x} y={y + 30 * (1 - rise)} s={0.95} mouth="o" eye="open" brow={-0.9} slip={0.1} f={f} /></Lt>
    <FieldLight18 sun={0.4} />
  </Cam>
    <Say t={t} t0={b(3) - 0.05} x={300} y={230} w={640} lines={["AGAIN!"]} tail={[1000, 560]} shout fs={84} />
  </g>;
};
// 12 · the cymbal: fire arrows, he walks forward one step per beat
const S12: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, w = backWalk18(t, B, 540, F_FD18, 30, (y) => pF(y + 40)), yy = w.y, s = w.s;
  const u = 0.55 + 0.45 * c01(t / 1.3), arr = volley18(u, 160, 1812, [60, 1020, RIDGE_FD18 - 6], [540, F_FD18 - 110, 440, 95], 640, 0.4);
  const flash = 1 - sm(t, 0, 0.25), shake = 12 * Math.exp(-t * 6);
  return <g><Cam x={540} y={1200} z={1.25 + 0.06 * sm(t, 0, BAR18)} t={t} shake={shake}>
    <SetField18 f={f} sun={0.3} id="s12" /><Dim o={0.2} /><RidgeRows f={f} />
    <FieldStuck f={f} back front={false} fire />
    {arr.map((a, i) => a.landed ? <Stuck18 key={i} x={a.land[0]} y={a.land[1]} s={0.3 + 0.4 * (a.land[1] - 1300) / 600} a={-a.lean * 0.3} t={(u - a.tLand) * 3} fire dark f={f + i} /> : a.on && <Arrow18 key={i} x={a.p[0] - Math.cos(a.r / DEG) * 60} y={a.p[1] - Math.sin(a.r / DEG) * 60} s={0.3} r={a.r} blur={1.2} fire f={f + i} dark />)}
    <Sh x={w.x} y={yy} w={190 * s} />
    <Lt id="s12o" dir={L_FD} s={1.3}><OldFront18 x={w.x} y={yy} s={s} open={1} chin={0.3} back gait={w} /></Lt>
    <FieldStuck f={f} back={false} fire />
    <FieldLight18 sun={0.35} />
  </Cam><Fill o={flash * 0.8} c="#fff" /></g>;
};
// 13 · the young archer's hands shake; the green scarf
const S13: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, x = 640, y = F_RG18 - 20, s = 1, sh = 2.4 * Math.sin(t * 55) + 1.2 * Math.sin(t * 83);
  const dp = drawPose(x, y + sh * 0.2, s, 0.96, { flip: true, aim: 4 });
  const beat = (t % B) / B, pulse = 1 + 0.02 * Math.exp(-beat * 8);
  const z = (2.5 + 0.25 * sm(t, 0, BAR18)) * pulse, cx = 560, cy = y - 400;
  const sweat = (t * 0.8) % 1;
  return <Cam x={cx} y={cy} z={z} t={t}>
    <SetRidge18 f={f} id="s13" /><Dim o={0.1} />
    <Lt id="s13a" dir={L_RG} s={z}><Archer18 {...dp.p} armB={reach({ x, y, s, flip: true, lean: -3 }, [dp.nock[0] + sh, dp.nock[1] + sh * 0.5], -1)} mouth="sad" eye="down" brow={-0.6} f={f} /></Lt>
    <BowFor18 dp={{ ...dp, nockAt: dp.nockAt - sh * 0.4 }} d={0.96} s={0.82} f={f} />
    <path d={`M${x - 42},${y - 470 + sweat * 40} q4,7 0,11 q-4,-4 0,-11 Z`} fill="#cfe4f7" stroke="#121416" strokeWidth={1.6} opacity={1 - sweat} />
    <RidgeLight18 />
  </Cam>;
};
// 14 · flashback: "Aim true."
const KIDX = 470, OLDX = 330;
const S14: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, y = F_VL18 + 120, kd = drawPose(KIDX, y, S_KID18, 0.55 + 0.1 * sm(t, b(2), b(3)), { aim: 6 });
  const elbow = kd.p.armB![0], kb: Body = { x: KIDX, y, s: S_KID18, lean: -3 };
  const eW = toWorld(kb, elbow as P), fix = spr(t, b(2), 0.4), ob: Body = { x: OLDX, y, s: 1, lean: 10 };
  const z = 1.85 + 0.15 * sm(t, 0, BAR18), cx = 470, cy = y - 330;
  return <g><Sepia18 id="sep14" /><g filter="url(#sep14)"><Cam x={cx} y={cy} z={z} t={t}>
    <SetVillage18 f={f} id="s14" />
    <Folk y={y - 110} x0={600} x1={1100} n={3} s={pV(y - 110)} seed={94} />
    <Sh x={OLDX} y={y} w={160} /><Sh x={KIDX} y={y} w={100} />
    <Lt id="s14o" dir={L_VL} rim="#ffe8c0" s={z}><Old18 young x={OLDX} y={y} s={1} lean={10} mouth="smile" eye="soft" armF={reach(ob, [eW[0] - 4, eW[1] + 8 - 20 * (1 - fix)], 1)} /></Lt>
    <Lt id="s14k" dir={L_VL} rim="#ffe8c0" s={z}><Archer18 kid scarf={false} {...kd.p} mouth="grin" eye="open" f={f} /></Lt>
    <BowFor18 dp={kd} d={0.6} s={0.5} f={f} />
    <VillageLight18 />
  </Cam></g>
    <Say t={t} t0={b(2) + 0.2} x={220} y={250} w={640} lines={["Aim true."]} tail={scr(cx, cy, z, toWorld(ob, [40, -420]))} fs={64} />
  </g>;
};
// 15 · flashback: his hand on the child's chest; the scarf tied on b3: "But never at an open heart."
const S15: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, y = F_VL18 + 120, kx = 440, ox = 620, ob: Body = { x: ox, y, s: 1, flip: true, lean: 22 }, kb: Body = { x: kx, y, s: S_KID18 };
  const chest = toWorld(kb, [30, -320]), touch = spr(t, 0.2, 0.4), tie = spr(t, b(3) - 0.1, 0.35);
  const neck = toWorld(kb, [8, -388]);
  const z = 2.3 + 0.2 * sm(t, 0, BAR18), cx = 520, cy = y - 300;
  return <g><Sepia18 id="sep15" /><Cam x={cx} y={cy} z={z} t={t}>
    <g filter="url(#sep15)">
      <SetVillage18 f={f} id="s15" />
      <Folk y={y - 110} x0={-60} x1={300} n={2} s={pV(y - 110)} seed={95} />
      <Sh x={ox} y={y} w={160} /><Sh x={kx} y={y} w={100} />
      <Lt id="s15k" dir={L_VL} rim="#ffe8c0" s={z}><Archer18 kid scarf={false} x={kx} y={y} s={S_KID18} mouth="flat" eye="open" quiver={false} f={f} /></Lt>
      <Lt id="s15o" dir={L_VL} rim="#ffe8c0" s={z}><Old18 young x={ox} y={y} s={1} flip lean={22} mouth="smile" eye="soft" legsCustom={stand(ob, [ox - 60, y], [ox + 50, y])}
        armF={reach(ob, [lerp(chest[0] + 60, chest[0] + 4, touch), lerp(chest[1] + 40, chest[1], touch)], 1)} armB={reach(ob, toWorld(ob, [40, -260]), 1)} /></Lt>
      <VillageLight18 />
    </g>
    {/* the scarf stays in COLOUR inside the flashback */}
    {tie > 0.01 && <g transform={`translate(${neck[0]} ${neck[1]}) scale(${0.3 + 0.7 * tie}) translate(${-neck[0]} ${-neck[1]})`}><Scarf18 x={neck[0]} y={neck[1]} s={0.75 * S_KID18} f={f} /></g>}
  </Cam>
    <Say t={t} t0={0.35} x={140} y={230} w={800} lines={["But never at", "an open heart."]} tail={scr(cx, cy, z, toWorld(ob, [40, -420]))} fs={60} />
  </g>;
};
// 16 · back to now: "SHOOT HIM!" (b1); the young archer lowers his bow (b3)
const S16: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, x = 520, y = F_RG18 - 20, s = 1, low = spr(t, b(3) - 0.1, 0.5), ab: Body = { x, y, s, flip: true, lean: -3 };
  const dp = drawPose(x, y, s, 1 - c01(low * 1.4), { flip: true, aim: 4 });
  const lowGrip: P = [x - 70, y - 230], grip: P = [lerp(dp.grip[0], lowGrip[0], low), lerp(dp.grip[1], lowGrip[1], low)];
  const gx = 860, gy = F_RG18 + 10, gb: Body = { x: gx, y: gy, s: S_GEN18, flip: true };
  const z = 1.6, cx = 640, cy = y - 360;
  return <g><Cam x={cx} y={cy} z={z} t={t}>
    <SetRidge18 f={f} id="s16" />
    <ArmyRow18 x0={150} x1={1100} y={y - 180} n={5} s={pR(y - 180)} seed={92} flip d={0.9 * (1 - sm(t, b(3), b(4) + 0.3))} up={1 - sm(t, b(3) + 0.2, b(4) + 0.4)} aim={4} f={f} />
    <Sh x={gx} y={gy} w={170} />
    <Lt id="s16g" dir={L_RG} s={z}><General18 x={gx} y={gy} s={S_GEN18} flip mouth={t > b(1) - 0.05 && t < b(3) ? "laugh" : "flat"} eye="open" f={f} armF={reach(gb, toWorld(gb, [150, -420]), 1)} /></Lt>
    <Sh x={x} y={y} w={160} />
    <Lt id="s16a" dir={L_RG} s={z}><Archer18 {...dp.p} armF={reach(ab, grip, 1)} armB={low > 0.3 ? reach(ab, [x - 30, y - 230], -1) : dp.p.armB} mouth="flat" eye="open" f={f} /></Lt>
    <Longbow18 x={grip[0]} y={grip[1]} s={0.82} r={lerp(dp.bowR, 110, low)} draw={1 - c01(low * 1.4)} nockAt={low > 0.3 ? undefined : dp.nockAt} arrow={low < 0.3} />
    <RidgeLight18 />
  </Cam>
    <Fill o={1 - sm(t, 0, 0.25)} c="#fff" />
    <Say t={t} t0={0.05} x={260} y={230} w={720} lines={["SHOOT HIM!"]} tail={scr(cx, cy, z, toWorld(gb, [40, -420]))} shout fs={80} out={b(3)} />
  </g>;
};
// 17 · the domino: the bows drop row by row, back row first; green scarves in the rows
const S17: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, rows: [number, number, number, number][] = [[1250, pR(1250), 7, 41], [1370, pR(1370), 6, 42], [1520, pR(1520), 5, 43], [1700, pR(1700), 4, 44]];
  const z = 1.08 + 0.06 * sm(t, 0, BAR18);
  return <Cam x={540} y={1150} z={z} t={t}>
    <SetRidge18 f={f} id="s17" />
    {/* far away on the plain: him, arms open, in his ring */}
    <OldFront18 x={540} y={FAR_RG18 + 40} s={0.12} open={1} chin={0.5} />
    {rows.map(([y, s, n, sd], k) => <ArmyRow18 key={sd} x0={-20} x1={1100} y={y} n={n} s={s} seed={sd} flip d={0} up={1} drop={spr(t, b(k + 1) - 0.08, 0.35)} aim={4} scarfEvery={2} f={f} />)}
    <RidgeLight18 />
  </Cam>;
};
// 18 · the general rips a bow from an archer (b1) and aims (b3)
const S18: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, gx = 600, gy = F_RG18, rip = t > b(1) + 0.1, aimK = spr(t, b(3) - 0.2, 0.4);
  const dp = drawPose(gx, gy, S_GEN18, aimK, { flip: true, aim: 3 });
  const z = 1.7, cx = 600, cy = gy - 380;
  return <Cam x={cx} y={cy} z={z} t={t}>
    <SetRidge18 f={f} id="s18" />
    <ArmyRow18 x0={120} x1={1100} y={gy - 160} n={5} s={pR(gy - 160)} seed={93} flip up={0} drop={1} f={f} />
    <ArmyRow18 x0={780} x1={1100} y={gy + 30} n={2} s={pR(gy + 30)} seed={51} flip up={rip ? 0 : 1} drop={rip ? 1 : 0} f={f} />
    <Sh x={gx} y={gy} w={180} />
    <Lt id="s18g" dir={L_RG} s={z}><General18 {...dp.p} s={S_GEN18} mouth="flat" eye="open" brow={1} f={f} armB={aimK > 0.05 ? dp.p.armB : reach({ x: gx, y: gy, s: S_GEN18, flip: true }, [gx + 40, gy - 230], -1)} /></Lt>
    {rip && <BowFor18 dp={dp} d={aimK} s={0.78} dark />}
    <RidgeLight18 />
  </Cam>;
};
// 19 · THWACK: the young archer's arrow splits the general's bow (slow-mo)
const S19: React.FC<{ t: number }> = ({ t }) => {
  const tt = t < 0.12 ? t : 0.12 + (t - 0.12) * 0.3;                  // slow-mo after the hit
  const f = tt * 30, gx = 600, gy = F_RG18, dp = drawPose(gx, gy, S_GEN18, 0.95, { flip: true, aim: 3 });
  const split = c01((tt - 0.1) / 0.45), back = eo((tt - 0.1) / 0.6), gb: Body = { x: gx + 40 * back, y: gy, s: S_GEN18, flip: true, lean: -12 * back };
  const inA = c01(tt / 0.1), ax = lerp(dp.grip[0] - 700, dp.grip[0] + 20, inA);
  const z = 3.0, cx = dp.grip[0] + 80, cy = dp.grip[1] + 30, shake = t > 0.1 ? 16 * Math.exp(-(t - 0.1) * 5) : 0;
  return <g><Cam x={cx} y={cy} z={z} t={t} shake={shake}>
    <SetRidge18 f={f} id="s19" /><Dim o={0.08} />
    <Lt id="s19g" dir={L_RG} s={z}><General18 x={gx + 40 * back} y={gy} s={S_GEN18} flip lean={-12 * back} mouth={split > 0 ? "o" : "flat"} eye="open" brow={1} f={f}
      armF={reach(gb, [dp.grip[0] + 40 * back, dp.grip[1] + 20 * back], 1)} armB={reach(gb, [dp.nock[0] + 50 * back, dp.nock[1] + 30 * back], -1)} legsCustom={stand(gb, [gx - 30, gy], [gx + 50 + 30 * back, gy])} /></Lt>
    <BowFor18 dp={dp} d={split > 0 ? 0 : 0.95} s={0.78} split={split} dark />
    {split <= 0 && <Arrow18 x={ax - 245} y={dp.grip[1] - 10} s={1} r={0} blur={1.6} />}
    {split > 0 && back < 0.6 && <Arrow18 x={dp.grip[0] + 30 + 200 * back} y={dp.grip[1] - 60 - 1400 * back} s={1} r={-70} blur={1.4} />}
    {split > 0 && split < 1 && <circle cx={dp.grip[0]} cy={dp.grip[1]} r={30 + 160 * split} fill="none" stroke="#fff" strokeWidth={14 * (1 - split)} opacity={0.8 * (1 - split)} />}
    <RidgeLight18 />
  </Cam><Fill o={t > 0.1 && t < 0.16 ? 0.6 : 0} c="#fff" /></g>;
};
// 20 · the whole army kneels, one row per beat; he lowers his arms; the sun comes back
const S20: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, kn = [0, 1, 2, 3].map((k) => spr(t, b(k + 1) - 0.1, 0.4)), sun = 0.35 + 0.65 * sm(t, 0, BAR18);
  return <Cam x={540} y={1120} z={1.55 + 0.12 * sm(t, 0, BAR18)} t={t}>
    <SetField18 f={f} sun={sun} id="s20" /><Dim o={0.15 * (1 - sun)} />
    <RidgeRows f={f} drop={[1, 1, 1, 1]} kneel={kn} scarf />
    <FieldStuck f={f} front={false} />
    <Sh x={540} y={F_FD18} w={190} />
    <Lt id="s20o" dir={L_FD} s={1.2}><OldFront18 x={540} y={F_FD18} s={1} open={1 - sm(t, b(2), b(4) + 0.4)} chin={0.3 * (1 - sm(t, b(2), b(4)))} back /></Lt>
    <FieldStuck f={f} back={false} />
    <Folk y={1900} x0={-200} x1={240} n={2} seed={88} /><Folk y={1900} x0={840} x1={1280} n={2} seed={98} />
    <FieldLight18 sun={sun} />
  </Cam>;
};
// 21 · "How did they all miss?" (b1) / "They didn't miss." (b3)
const S21: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, y = F_FD18 + 50, ox = 640, run = eo(t / (b(2) - 0.05)), bx = lerp(150, 430, run), hop = 18 * Math.abs(Math.sin(t * 12)) * (1 - run);
  const ob: Body = { x: ox, y, s: 1, flip: true }, z = 2.0, cx = 540, cy = y - 330;
  return <g><Cam x={cx} y={cy} z={z} t={t}>
    <SetField18 f={f} sun={0.9} id="s21" /><RidgeRows f={f} drop={[1, 1, 1, 1]} kneel={[1, 1, 1, 1]} scarf />
    <FieldStuck f={f} />
    <Folk y={1420} x0={-120} x1={240} n={2} seed={89} /><Folk y={1420} x0={860} x1={1200} n={2} seed={99} />
    <Sh x={bx} y={y} w={120} /><Sh x={ox} y={y} w={160} />
    <Lt id="s21b" dir={L_FD} s={z}><Boy18 x={bx} y={y - hop} s={0.8} shield={false} mouth="o" eye="open" brow={-0.8} f={f} lean={8 * (1 - run)} /></Lt>
    <Lt id="s21o" dir={L_FD} s={z}><Old18 x={ox} y={y} s={1} flip armour={false} mouth={t > b(3) - 0.1 ? "smile" : "flat"} eye="soft" tilt={-4} /></Lt>
    <FieldLight18 sun={0.9} />
  </Cam>
    <Say t={t} t0={b(1) + 0.35} x={100} y={230} w={760} lines={["How did they all miss?"]} tail={scr(cx, cy, z, toWorld({ x: bx, y, s: 0.8 }, [40, -420]))} fs={56} out={b(3) - 0.15} />
    <Say t={t} t0={b(3)} x={240} y={260} w={700} lines={["They didn't miss."]} tail={scr(cx, cy, z, toWorld(ob, [40, -420]))} fs={64} />
  </g>;
};
// 22 · pull up over the field: the ring; "He taught every one of them."; fade
const ringStuck = (() => { const r = rng(1822), out: { p: P; s: number; a: number }[] = [];
  for (let i = 0; i < 150; i++) { const th = r() * Math.PI * 2, rad = 200 + r() * 520; out.push({ p: [CEN_GD18[0] + Math.cos(th) * rad, CEN_GD18[1] + 120 + Math.sin(th) * rad * 0.82], s: 0.5 + r() * 0.12, a: 16 + r() * 10 }); }
  return out.sort((a, c) => a.p[1] - c.p[1]); })();
const S22: React.FC<{ t: number }> = ({ t }) => {
  const f = t * 30, z = lerp(1.7, 1.0, eo(t / BAR18)), feet: P = [CEN_GD18[0], CEN_GD18[1] + 120];
  const txt = sm(t, 0.35, 0.9);
  return <g><Cam x={540} y={1100} z={z} t={t}>
    <SetGround18 f={f} id="s22" />
    {ringStuck.filter((a) => a.p[1] < feet[1]).map((a, i) => <Stuck18 key={i} x={a.p[0]} y={a.p[1]} s={a.s} a={a.a} t={9} dark />)}
    <Sh x={feet[0]} y={feet[1]} w={150} /><Sh x={feet[0] - 90} y={feet[1] + 10} w={100} />
    <OldFront18 x={feet[0]} y={feet[1]} s={0.62} open={0} chin={0.4} />
    <Boy18 x={feet[0] - 90} y={feet[1] + 10} s={0.5} shield={false} mouth="smile" f={f} />
    {ringStuck.filter((a) => a.p[1] >= feet[1]).map((a, i) => <Stuck18 key={i} x={a.p[0]} y={a.p[1]} s={a.s} a={a.a} t={9} dark />)}
    <GroundLight18 />
  </Cam>
    <g textAnchor="middle" fontFamily={FONT} fontWeight={900} fill="#fff" stroke="#121416" strokeWidth={12} paintOrder="stroke" opacity={txt}>
      <text x={540} y={400} fontSize={76} transform={`translate(0 ${20 * (1 - txt)})`}>He taught</text>
      <text x={540} y={500} fontSize={76} transform={`translate(0 ${20 * (1 - txt)})`}>every one of them.</text>
    </g>
    <Fill o={sm(t, BAR18 - 0.9, BAR18 - 0.05)} />
  </g>;
};

/* ======================= table + compositions ======================= */
export const SHOTS18: React.FC<{ t: number }>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22];
/** the storyboard moment of each shot (s from the shot start) */
export const STORY_T18 = [1.6, 1.4, 1.5, 2.0, 1.4, 1.6, 1.5, 0.9, 1.25, 2.2, 1.6, 0.9, 1.4, 1.6, 1.7, 1.6, 1.6, 1.8, 0.3, 2.1, 1.8, 1.4];
export const Day18Shot: React.FC<{ i: number; t?: number; label?: boolean }> = ({ i, t: t0, label }) => {
  const frame = useCurrentFrame(), t = t0 ?? frame / 60, S = SHOTS18[i], bt = BEATS[i];
  return (
    <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
      <LifeCtx.Provider value={{ on: true, f: t * 30 }}><S t={t} /></LifeCtx.Provider>
      {label && <g><rect x={24} y={1790} width={760} height={78} rx={18} fill="#000" opacity={0.6} /><text x={48} y={1844} fontFamily={FONT} fontWeight={800} fontSize={40} fill="#fff">{`${i + 1} · ${bt.id} · ${bt.framing}`}</text></g>}
    </svg></AbsoluteFill>
  );
};
export const shotStart18 = (i: number) => BEATS.slice(0, i).reduce((s, x) => s + x.seconds, 0);
export const sceneFrames18 = (a: number, c: number) => Math.round((shotStart18(c) - shotStart18(a)) * 60);
/** a run of shots [a, c) cut back to back on the beat grid (60 fps) */
export const Day18Scene: React.FC<{ a: number; b: number }> = ({ a, b: c }) => {
  const frame = useCurrentFrame(), t = frame / 60 + shotStart18(a);
  let i = a; while (i < c - 1 && t >= shotStart18(i + 1) - 1e-6) i++;
  return <Day18Shot i={i} t={t - shotStart18(i)} />;
};
