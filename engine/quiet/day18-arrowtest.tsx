// Day 18 arrow test (bars 7-10 of the cut, video 14.38 -> 23.97, 60 fps): the volley, timed to the song.
//   bar 7  WIDE, low behind him: "LOOSE!" on b1 = the rows release, the arrow cloud rises and covers the sun, then HANGS in the
//          song's silences; on b3 he opens his arms, chin up.
//   bar 8  THE DROP, high angle: the arrows slam into a ring around him on every beat and half-beat (dust, camera kick).
//   bar 9  CU his face: calm; arrows rain past behind him; on b3 one flies right past his face (his beard moves).
//   bar 10 CU his feet: one more arrow stakes the ground on every beat, a ring round his sandals. Not one inside.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H, rng } from "./kit";
import { Contact } from "./day01-sets";
import { LifeCtx } from "./motion";
import { SetField18, FieldLight18, F_FD18, RIDGE_FD18, SetGround18, GroundLight18, CEN_GD18 } from "./day18-sets";
import { Arrow18, Stuck18, volley18 } from "./day18-props";
import { Old18, OldFront18, ArmyRow18 } from "./day18-cast";
import { reach, type Body } from "./day08-motion";
import { BEAT18, BAR18, at18 } from "./day18-beats";

type Pt = [number, number];
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
const eo = (v: number) => 1 - Math.pow(1 - cl(v), 3);
/** springy 0 -> 1 over d seconds from t0 (small overshoot), for limbs */
const spr = (t: number, t0: number, d = 0.35) => { const u = (t - t0) / d; if (u <= 0) return 0; if (u >= 2.2) return 1; return 1 - Math.exp(-4.2 * u) * Math.cos(5.2 * u); };
const DEG = 180 / Math.PI;
export const T0_18 = at18(7);
export const ARROW_TEST_FRAMES18 = Math.round(4 * BAR18 * 60);

/** camera: centre (x, y), zoom z, shake px */
const Cam: React.FC<{ x: number; y: number; z: number; shake?: number; t: number; children: React.ReactNode }> = ({ x, y, z, shake = 0, t, children }) => {
  const hw = W / 2 / z, hh = H / 2 / z, cx = cl(x, hw, W - hw), cy = cl(y, hh, H - hh);
  const sx = shake * Math.sin(t * 91), sy = shake * Math.cos(t * 77);
  return <g transform={`translate(${W / 2 + sx} ${H / 2 + sy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};

/* ---------- bar 7: LOOSE ---------- */
const VOLLEY_N = 420;
const volleyU = (r: number) => r < 0 ? 0 : r < 0.9 ? 0.47 * eo(r / 0.9) : 0.47 + 0.05 * cl((r - 0.9) / (BAR18 - 0.9));
export const ShotLoose: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const r = t - T0_18, rel = r < 0 ? 0 : 1, u = volleyU(r);
  const sun = 1 - 0.75 * sm((r - 0.25) / 0.9), open = spr(t, T0_18 + 2 * BEAT18 - 0.12, 0.4), chin = sm((r - 2 * BEAT18) / 0.6);
  const arrows = volley18(u, VOLLEY_N, 1807, [60, 1020, RIDGE_FD18 - 6], [540, F_FD18 + 30, 430, 90], 640, 0.3);
  const z = 1.18 + 0.08 * sm(r / BAR18);
  return <g>
    <Cam x={540} y={1180} z={z} t={t}>
      <SetField18 f={f} sun={sun} id="at18f" />
      {/* the archer rows on the ridge: full draw before the call, released on b1 */}
      {[[RIDGE_FD18 - 4, 0.085, 30, 11], [RIDGE_FD18 + 8, 0.095, 26, 12], [RIDGE_FD18 + 22, 0.105, 22, 13]].map(([y, s, n, sd]) =>
        <ArmyRow18 key={sd} x0={30} x1={1050} y={y} n={n} s={s} seed={sd} flip d={r < 0 ? 1 : cl(1 - r / 0.06)} aim={40} rim="#ffe0a0" banners={sd === 12 ? 3 : 0} f={f} />)}
      {/* the cloud of arrows going up */}
      {rel > 0 && arrows.map((a, i) => { if (!a.on) return null; const s = 0.16 + 0.2 * u, c = Math.cos(a.r / DEG), n = Math.sin(a.r / DEG); return <Arrow18 key={i} x={a.p[0] - c * 245 * s} y={a.p[1] - n * 245 * s} s={s} r={a.r} blur={u < 0.4 ? 1 : 0.3} dark />; })}
      <rect width={W} height={H} fill="#1a1020" opacity={0.28 * (1 - sun)} />
      <Contact x={540} y={F_FD18} w={200} o={0.5} />
      <OldFront18 x={540} y={F_FD18} s={1.0} open={open} chin={chin} back />
      <FieldLight18 sun={sun} />
    </Cam>
  </g>;
};

/* ---------- bar 8: THE DROP (high angle) ---------- */
type Hit = { tl: number; p: Pt; a: number; s: number };
const T1 = at18(8);
const IN_DIR: Pt = [-0.36, 0.93];                          // arrows come down from the upper right (the ridge side)
const dropHits = (() => {
  const r = rng(1808), out: Hit[] = [];
  for (let j = 0; j < 8; j++) {
    const k = j === 0 ? 9 : j % 2 ? 3 : 5;
    for (let q = 0; q < k; q++) {
      const th = r() * Math.PI * 2, rad = 170 + r() * 300;
      out.push({ tl: T1 + (j * BEAT18) / 2 + (r() - 0.5) * 0.04, p: [CEN_GD18[0] + Math.cos(th) * rad, CEN_GD18[1] + 120 + Math.sin(th) * rad * 0.82], a: 16 + r() * 10, s: 0.5 + r() * 0.12 });
    }
  }
  return out.sort((a, b) => a.p[1] - b.p[1]);
})();
const kick = (t: number, hits: number[], amp = 12) => hits.reduce((a, h) => a + (t >= h ? amp * Math.exp(-(t - h) * 14) : 0), 0);
export const ShotDrop: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const hitTimes = Array.from({ length: 8 }, (_, j) => T1 + (j * BEAT18) / 2);
  const shake = kick(t, hitTimes, j0(t) ? 16 : 10), z = 1.12 + 0.05 * sm((t - T1) / BAR18);
  const feet: Pt = [CEN_GD18[0], CEN_GD18[1] + 120];
  const rain = rng(18081);
  return <Cam x={540} y={1060} z={z} shake={shake} t={t}>
    <SetGround18 f={f} id="at18g" />
    {/* shadows racing in just before each arrow lands */}
    {dropHits.map((h, i) => { const dt = h.tl - t; return dt > 0 && dt < 0.3 ? <line key={`s${i}`} x1={h.p[0] - 60 + dt * 600} y1={h.p[1] + 10} x2={h.p[0] - 10 + dt * 600} y2={h.p[1] + 24} stroke="#000" strokeWidth={6} opacity={0.25 * (1 - dt / 0.3)} strokeLinecap="round" /> : null; })}
    {dropHits.filter((h) => h.p[1] < feet[1]).map((h, i) => <Stuck18 key={`b${i}`} x={h.p[0]} y={h.p[1]} s={h.s} a={h.a} t={t - h.tl} f={f} dark />)}
    <Contact x={feet[0]} y={feet[1]} w={150} o={0.55} />
    <OldFront18 x={feet[0]} y={feet[1]} s={0.62} open={1} chin={1} />
    {dropHits.filter((h) => h.p[1] >= feet[1]).map((h, i) => <Stuck18 key={`f${i}`} x={h.p[0]} y={h.p[1]} s={h.s} a={h.a} t={t - h.tl} f={f} dark />)}
    {/* the arrows in their last 0.2 s, falling steeply */}
    {dropHits.map((h, i) => { const dt = h.tl - t; if (dt <= 0 || dt > 0.2) return null; const L = dt * 5200, S = h.s * 1.25; const tail: Pt = [h.p[0] - IN_DIR[0] * (L + 245 * S), h.p[1] - IN_DIR[1] * (L + 245 * S)];
      return <Arrow18 key={`a${i}`} x={tail[0]} y={tail[1]} s={S} r={Math.atan2(IN_DIR[1], IN_DIR[0]) * DEG} blur={1.4} dark />; })}
    {/* more of the rain streaking through the frame */}
    {Array.from({ length: 50 }).map((_, i) => { const t0 = T1 - 0.2 + rain() * BAR18, x0 = rain() * 1300, dt = t - t0; if (dt < 0 || dt > 0.35) return null;
      return <Arrow18 key={`r${i}`} x={x0 + IN_DIR[0] * dt * 5200} y={-200 + IN_DIR[1] * dt * 5200} s={0.7} r={Math.atan2(IN_DIR[1], IN_DIR[0]) * DEG} blur={1.6} dark />; })}
    {/* the first slam: a ring of dust */}
    {t > T1 && t < T1 + 0.6 && <ellipse cx={feet[0]} cy={feet[1]} rx={200 + 500 * eo((t - T1) / 0.6)} ry={(200 + 500 * eo((t - T1) / 0.6)) * 0.8} fill="none" stroke="#e8c898" strokeWidth={40 * (1 - (t - T1) / 0.6)} opacity={0.5 * (1 - (t - T1) / 0.6)} />}
    <rect width={W} height={H} fill="#1a1020" opacity={0.16} />
    <GroundLight18 />
  </Cam>;
};
const j0 = (t: number) => t >= T1 && t < T1 + 0.1;

/* ---------- bar 9: CU his face ---------- */
const T2 = at18(9);
export const ShotFace: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const x = 520, y = F_FD18, b: Body = { x, y, s: 1, lean: -4 };
  const miss = T2 + 2 * BEAT18, dm = t - miss, flutter = dm > 0 ? -5 * Math.exp(-dm * 5) * Math.sin(dm * 30) : 0;
  const rain = rng(18091), DIR: Pt = [-0.5, 0.87];
  const behind = Array.from({ length: 34 }).map((_, i) => { const t0 = T2 - 0.3 + rain() * (BAR18 + 0.3), x0 = 300 + rain() * 900, dt = t - t0; return { dt, x0, k: 0.8 + rain() * 0.5, i }; });
  const kickT = behind.filter((a) => a.dt > 0.28 && a.dt < 0.33).length;
  return <Cam x={x + 30} y={y - 420} z={2.5 + 0.12 * sm((t - T2) / BAR18)} shake={kickT * 2 + (dm > 0 && dm < 0.2 ? 6 : 0)} t={t}>
    <SetField18 f={f} sun={0.25} id="at18c" />
    <rect width={W} height={H} fill="#1a1020" opacity={0.22} />
    {behind.map(({ dt, x0, k, i }) => dt > 0 && dt < 0.32 ? <Arrow18 key={i} x={x0 + DIR[0] * dt * 3000} y={y - 900 + DIR[1] * dt * 3000} s={k} r={Math.atan2(DIR[1], DIR[0]) * DEG} blur={1.5} dark /> : null)}
    <Old18 x={x} y={y} s={1} lean={-4} tilt={-6 + flutter} eye="open" mouth="flat" armour={false}
      armF={reach(b, [x + 150, y - 420], 1)} armB={reach(b, [x - 150, y - 430], -1)} />
    {/* the one that streaks down right in front of his nose, on b3 (a miss by a hand's width) */}
    {dm > -0.1 && dm < 0.06 && <Arrow18 x={x + 104 + 0.42 * (dm + 0.1) * 5200 * 0.12} y={y - 900 + (dm + 0.1) * 5200} s={1.05} r={84} blur={1.8} dark />}
    {dm > 0 && dm < 0.5 && [0, 1, 2].map((k) => <path key={k} d={`M${x + 96 + k * 16},${y - 520} q${6 - k * 4},90 ${2},${190}`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.6 * (1 - dm / 0.5)} strokeLinecap="round" />)}
    <FieldLight18 sun={0.3} />
  </Cam>;
};

/* ---------- bar 10: CU his feet, the ring ---------- */
const T3 = at18(10);
const RING: [number, number, number][] = [[-170, 10, 0], [190, -6, 1], [-260, -24, 2], [280, 22, 3], [-95, -44, 4], [130, 48, 5], [340, -30, 6], [-340, 36, 7]];
export const ShotFeet: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const x = 540, y = F_FD18, tl = (k: number) => T3 + (k * BEAT18) / 2, hits = RING.map(([, , k]) => tl(k));
  const DIR: Pt = [-0.42, 0.9];
  const old: [number, number, number][] = [[-420, -60, 8], [430, -70, -14], [-210, -90, 4], [240, -96, -10]];
  return <Cam x={x} y={y - 70} z={3.1} shake={kick(t, hits, 7)} t={t}>
    <SetField18 f={f} sun={0.25} id="at18d" />
    <rect width={W} height={H} fill="#1a1020" opacity={0.2} />
    {old.map(([dx, dy, a], i) => <Stuck18 key={`o${i}`} x={x + dx} y={y + dy} s={0.8} a={a} t={9} f={f} dark />)}
    {RING.filter(([, dy]) => dy < 0).map(([dx, dy, k]) => <Stuck18 key={k} x={x + dx} y={y + dy} s={0.95 + dy / 400} a={14 + (k % 3) * 5} t={t - tl(k)} f={f} dark />)}
    <Contact x={x} y={y} w={190} o={0.55} />
    <Old18 x={x} y={y} s={1} armour={false} />
    {RING.filter(([, dy]) => dy >= 0).map(([dx, dy, k]) => <Stuck18 key={k} x={x + dx} y={y + dy} s={0.95 + dy / 400} a={14 + (k % 3) * 5} t={t - tl(k)} f={f} dark />)}
    {RING.map(([dx, dy, k]) => { const dt = tl(k) - t; if (dt <= 0 || dt > 0.12) return null; const L = dt * 4000, s = 0.95 + dy / 400;
      return <Arrow18 key={`i${k}`} x={x + dx - DIR[0] * (L + 175 * s)} y={y + dy - DIR[1] * (L + 175 * s)} s={s} r={Math.atan2(DIR[1], DIR[0]) * DEG} blur={1.4} dark />; })}
    <FieldLight18 sun={0.3} />
  </Cam>;
};

export const ArrowTest18: React.FC = () => {
  const frame = useCurrentFrame(), t = T0_18 + frame / 60, f = frame / 2;
  const shot = t < T1 ? <ShotLoose t={t} f={f} /> : t < T2 ? <ShotDrop t={t} f={f} /> : t < T3 ? <ShotFace t={t} f={f} /> : <ShotFeet t={t} f={f} />;
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision">
    <LifeCtx.Provider value={{ on: true, f }}>{shot}</LifeCtx.Provider>
  </svg></AbsoluteFill>;
};
