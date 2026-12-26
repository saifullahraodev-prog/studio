// CAMERA + MOVEMENT LAB (owner 2026-12-27: "fights look weak", "small acting"; wants dramatic angles + camera moves).
// A ~30 s test reel on the Day 12 cast and corridor. Every shot is labelled so the owner can rate it; approved tools
// become the kit for Day 13+.
//   1 low angle (hero towers)     2 high angle (beaten guard looks small)   3 power punch (anticipation, smear, impact frame, whip-back)
//   4 tracking with depth         5 whip pan                                 6 orbit around a fight (2.5D layers)
//   7 dutch tilt + handheld       8 grief acting                              9 rage acting
// Dramatic angles: the flat 2D shot is tipped in real 3D with CSS perspective (rotateX), so verticals converge like a
// real low / high camera. The orbit stacks the set, the fighters and a foreground pillar as cards at different depths.
// f = frame in 30 fps units (compositions render at 60), T = seconds.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { walk } from "./people";
import { SetCorridor12, F12, RIM12 } from "./day12-sets";
import { Hero12, Guard12, Pistol12, Collar12, AIM1_F, AIM1_B } from "./day12-cast";

type P = [number, number]; type Arm = [P, P]; type Legs = { F: [P, P]; B: [P, P]; off: number }; type Cam = { s: number; cx: number; cy: number };
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const seg = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const la = (a: Arm, b: Arm, k: number): Arm => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const ll = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const cl = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
/** springy settle: 0 -> 1 with an overshoot (for snaps and follow-through) */
const spring = (u: number, over = 0.25) => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.cos(u * Math.PI * 1.5) * Math.exp(-u * 4) * (1 + over) + 0 * over;
const shake = (t: number, at: number, a: number, d = 0.3): P => { const k = t >= at ? Math.max(0, 1 - (t - at) / d) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
/** handheld drift: smooth, never repeating quickly */
const hand = (t: number, a: number): P => [a * (Math.sin(t * 1.7) * 0.6 + Math.sin(t * 3.3 + 1) * 0.3 + Math.sin(t * 7.1 + 2) * 0.1), a * (Math.sin(t * 1.3 + 4) * 0.6 + Math.sin(t * 2.9 + 3) * 0.3 + Math.sin(t * 6.7) * 0.1)];
const warp = (t: number, k: [number, number][]) => { for (let i = 1; i < k.length; i++) if (t <= k[i][0] || i === k.length - 1) { const [a0, b0] = k[i - 1], [a1, b1] = k[i]; return b0 + (b1 - b0) * ((t - a0) / (a1 - a0)); } return t; };
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const WIDE: Legs = { F: [[46, -104], [70, 4]], B: [[-40, -102], [-66, 4]], off: 8 };
const LUNGE: Legs = { F: [[80, -96], [110, 4]], B: [[-40, -100], [-100, 0]], off: 16 };
const KNEEL: Legs = { F: [[96, -196], [72, -100]], B: [[-30, -104], [-122, -96]], off: 100 };
const LitC: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.5]} {...RIM12} u={1 / s} rimS={0.55} shadeO={0.4} bloom={0.16}>{children}</Lit10>;
const Contact: React.FC<{ x: number; w?: number; o?: number }> = ({ x, w = 80, o = 0.5 }) => <ellipse cx={x} cy={F12 + 6} rx={w} ry={w * 0.16} fill="#050407" opacity={o} />;
const Impact: React.FC<{ x: number; y: number; t: number; at: number; s?: number }> = ({ x, y, t, at, s = 1 }) => {
  const u = (t - at) / 0.18; if (u < 0 || u > 1) return null;
  return <g opacity={1 - u} transform={`translate(${x} ${y}) scale(${s})`}><circle r={20 + 90 * u} fill="none" stroke="#fff6ff" strokeWidth={8 * (1 - u) + 1} /><circle r={22 * (1 - u)} fill="#fff" />
    {Array.from({ length: 12 }).map((_, i) => { const a = (i * 30 + 15 * (i % 2)) * Math.PI / 180, r0 = 30 + 50 * u, r1 = r0 + (i % 2 ? 50 : 90) * (1 - u * 0.5); return <line key={i} x1={r0 * Math.cos(a)} y1={r0 * Math.sin(a)} x2={r1 * Math.cos(a)} y2={r1 * Math.sin(a)} stroke="#fff6ff" strokeWidth={i % 2 ? 4 : 7} strokeLinecap="round" />; })}</g>;
};

/* ---------------- the 3D camera: tip the flat shot (low / high / dutch), and depth-stacked cards for the orbit ---------------- */
const PERSP = 1500;
const Persp: React.FC<{ rx?: number; ry?: number; rz?: number; sc?: number; oy?: number; children: React.ReactNode }> = ({ rx = 0, ry = 0, rz = 0, sc = 1, oy = 50, children }) => (
  <AbsoluteFill style={{ background: "#000", perspective: `${PERSP}px`, perspectiveOrigin: `50% ${oy}%`, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `50% ${oy}%`, transform: `rotateZ(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${sc})` }}>{children}</div>
  </AbsoluteFill>
);
/** a card at depth z (negative = farther); scaled so it still fills the frame face-on */
const Card: React.FC<{ z?: number; children: React.ReactNode }> = ({ z = 0, children }) => (
  <div style={{ position: "absolute", inset: 0, transform: `translateZ(${z}px) scale(${(PERSP - z) / PERSP})` }}>
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" style={{ overflow: "visible" }}>{children}</svg>
  </div>
);
const Flat: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
const Label: React.FC<{ n: number; text: string; f: number }> = ({ n, text, f }) => (
  <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 70, opacity: Math.min(1, f / 6) }}>
    <div style={{ fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 44, color: "#fff", background: "rgba(0,0,0,0.6)", padding: "12px 30px", borderRadius: 40, letterSpacing: 1 }}>{n} · {text}</div>
  </AbsoluteFill>
);
const Dark: React.FC<{ o: number }> = ({ o }) => o > 0 ? <rect x={-2000} y={-2000} width={W + 4000} height={H + 4000} fill="#000" opacity={o} /> : null;

/* ================= 1 LOW ANGLE: he towers. The camera sits at his knees and looks up; slow push; the neon stutters on ================= */
const S1 = 3.5;
const LowAngle: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1640;
  const cam = cl({ s: 1.45, cx: HX + 30, cy: F12 - 170 }, { s: 1.8, cx: HX + 30, cy: F12 - 210 }, sm(seg(T, 0, S1)));
  const look = sm(seg(T, 1.3, 2.1)), dark = T < 0.08 ? 0.9 : T < 0.14 ? 0.3 : T < 0.22 ? 0.8 : 0.5 * (1 - sm(seg(T, 0.22, 0.6)));
  return (
    <Persp rx={26} sc={1.5} oy={92}>
      <Card><SideCam {...cam}><SetCorridor12 f={f} />
        <Contact x={HX} w={90} />
        <LitC id="la" s={cam.s}><Hero12 x={HX} y={F12} face="cold" tilt={lerp(-4, 14, look)} eye={look > 0.5 ? "down" : "open"} lean={lerp(-2, 2, look)}
          armF={[[20, -300], [28, -224]]} armB={[[-10, -300], [-16, -222]]} holdF={<Pistol12 x={30} y={-222} r={90} />} /></LitC>
      </SideCam><Dark o={dark} /></Card>
    </Persp>
  );
};

/* ================= 2 HIGH ANGLE: the beaten guard on his knees, looking up; the camera looks down on him and pulls away ================= */
const S2 = 3.0;
const HighAngle: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, GX = 2460, k = sm(seg(T, 0, S2));
  const cam = cl({ s: 1.45, cx: GX - 10, cy: F12 - 250 }, { s: 1.05, cx: GX - 60, cy: F12 - 300 }, k);
  const shadow = sm(seg(T, 0.6, 2.2)), tremble = Math.sin(T * 40) * 1.2;
  return (
    <Persp rx={-18} sc={1.34} oy={10}>
      <Card><SideCam {...cam}><SetCorridor12 f={f} />
        {/* his shadow creeps over the guard from the left */}
        <path d={`M${GX - 900},${F12 + 8} L${GX - 900 + 820 * shadow},${F12 + 8} L${GX - 900 + 760 * shadow},${F12 - 520 * shadow} L${GX - 900},${F12 - 560 * shadow} Z`} fill="#000" opacity={0.45} />
        <Contact x={GX} w={110} />
        <LitC id="ha" s={cam.s}><Guard12 x={GX} y={F12} flip face="fear" blood={1} tilt={-22 + tremble * 0.5} legsCustom={KNEEL as never} lean={-6}
          armF={[[30, -300], [50 + tremble, -250]]} armB={[[-20, -300], [-40, -240]]} /></LitC>
        {/* the hero's legs at frame left: he stands over him */}
        <LitC id="hh" s={cam.s}><Hero12 x={GX - 330} y={F12} face="cold" armF={[[20, -300], [28, -224]]} holdF={<Pistol12 x={30} y={-222} r={90} />} /></LitC>
      </SideCam></Card>
    </Persp>
  );
};

/* ================= 3 POWER PUNCH: wind-up (anticipation), a 2-frame strike with a smear, hit-stop, impact frame, the guard whips back ================= */
const S3 = 3.8;
const PUNCH_W: [number, number][] = [[0, 0], [1.1, 1.0], [1.18, 1.08], [1.36, 1.08], [2.6, 1.5], [3.8, 2.6]];
const PowerPunch: React.FC<{ f: number }> = ({ f }) => {
  const R = f / 30, T = warp(R, PUNCH_W), HX = 1520, HIT = 1.08;
  // him: guard up -> coil back (0.55-1.0) -> strike (1.0-1.08) -> follow through, settle
  const coil = sm(seg(T, 0.55, 1.0)), strike = seg(T, 1.0, 1.08), after = seg(T, 1.08, 1.6);
  const READY: Arm = [[40, -350], [70, -400]], BACK: Arm = [[-30, -350], [-6, -400]], OUT: Arm = [[86, -378], [168, -392]];
  let armF = la(READY, BACK, coil), lean = lerp(4, -14, coil), legs = ll(WIDE, WIDE, 0), hx = HX;
  if (T >= 1.0) { armF = la(BACK, OUT, strike); lean = lerp(-14, 22, strike); legs = ll(WIDE, LUNGE, strike); hx = HX + 40 * strike; }
  if (T >= HIT) { lean = 22 + 8 * Math.sin(Math.PI * c01(after * 1.4)) * (1 - after) - 12 * sm(seg(T, 1.4, 2.2)); legs = ll(LUNGE, WIDE, sm(seg(T, 1.6, 2.3))); hx = HX + 40;
    armF = la(OUT, READY, sm(seg(T, 1.5, 2.1))); }
  const armB: Arm = [[30, -340], [60, -392]];
  // the guard: steps in, then the hit snaps his head, lifts him, throws him back; he lands and slides
  const gStep = sm(seg(T, 0, 0.5)), fly = seg(T, HIT, 1.75), land = seg(T, 1.75, 2.4);
  const GX0 = HX + 260 - 30 * gStep; let gx = GX0, gRot = 0, gLift = 0, gTilt = 0, gLean = 0;
  if (T >= HIT) { gTilt = -42 * spring(seg(T, HIT, HIT + 0.35), 0.3) * (1 - 0.6 * land); gLean = -30 * sm(seg(T, HIT, HIT + 0.12));
    gx = GX0 + 420 * (1 - (1 - fly) ** 2) + 120 * sm(land); gRot = 80 * fly ** 1.4; gLift = -110 * Math.sin(Math.PI * fly); }
  const fist: P = [hx + 168 + 6, F12 - 392 - 6];
  // camera: slow push during the coil, a punch-in on the hit, then follow the body
  let cam = cl({ s: 1.25, cx: HX + 130, cy: F12 - 330 }, { s: 1.45, cx: HX + 140, cy: F12 - 350 }, coil);
  cam = cl(cam, { s: 1.75, cx: fist[0], cy: fist[1] + 30 }, sm(seg(T, HIT - 0.01, HIT)) * (1 - sm(seg(T, HIT + 0.05, 1.5))));
  cam = cl(cam, { s: 1.0, cx: (hx + gx) / 2 + 120, cy: F12 - 300 }, sm(seg(T, 1.12, 1.45)));
  const sk = shake(R, 1.18, 30, 0.45);
  const impactFrame = R >= 1.18 && R < 1.18 + 2 / 60 ? 1 : R >= 1.18 + 2 / 60 && R < 1.18 + 4 / 60 ? 2 : 0;
  const pv = gx + 40;
  return (
    <AbsoluteFill style={{ background: "#000" }}><Flat>
      <g transform={`translate(${sk[0]} ${sk[1]})`}><SideCam {...cam}><SetCorridor12 f={f} />
        {/* speed lines behind the strike */}
        {T >= 0.98 && T < 1.2 && <g opacity={1 - seg(T, 1.08, 1.2)}>{[-40, -10, 20, 50].map((dy, i) => <line key={i} x1={hx - 60 - i * 30} y1={F12 - 392 + dy} x2={fist[0] - 40} y2={F12 - 392 + dy * 0.4} stroke="#ffffff" strokeWidth={4 - i * 0.6} opacity={0.7} strokeLinecap="round" />)}</g>}
        <Contact x={hx} w={90} /><Contact x={gx + 200 * fly} w={lerp(80, 170, fly)} o={0.5 * (1 - 0.6 * Math.sin(Math.PI * fly))} />
        <g transform={`translate(0 ${gLift}) rotate(${gRot} ${pv} ${F12})`}>
          <LitC id="pg" s={cam.s}><Guard12 x={gx} y={F12} flip face={T >= HIT ? "pain" : "fury"} blood={T >= HIT ? 1 : 0} tilt={gTilt} lean={gLean}
            legsCustom={(T >= HIT ? ll(WIDE, STAND, fly) : WIDE) as never} armF={T >= HIT ? [[40, -360], [70, -460]] : [[40, -350], [70, -400]]} armB={T >= HIT ? [[-20, -360], [-50, -450]] : [[30, -340], [60, -392]]} /></LitC>
        </g>
        {/* the smear: the fist's path in one bright stroke, two frames */}
        {strike > 0 && strike < 1 || (T >= HIT && T < HIT + 0.02) ? <path d={`M${hx + 10},${F12 - 400} Q${hx + 90},${F12 - 420} ${fist[0]},${fist[1]} L${fist[0]},${fist[1] + 22} Q${hx + 90},${F12 - 384} ${hx + 10},${F12 - 384} Z`} fill="#fdf0ff" opacity={0.55} /> : null}
        <LitC id="ph" s={cam.s}><Hero12 x={hx} y={F12} face="fury" lean={lean} legsCustom={legs as never} armF={armF} armB={armB} /></LitC>
        <Impact x={fist[0] + 10} y={fist[1]} t={R} at={1.18} s={1.4} />
        {/* blood flies off the hit */}
        {R >= 1.36 && R < 1.9 && [[1, -0.7], [1.4, -0.2], [0.9, 0.2]].map(([vx, vy], i) => { const u = (T - HIT) * 2.2; return <circle key={i} cx={fist[0] + 30 + vx * 260 * u} cy={fist[1] + vy * 160 * u + 400 * u * u} r={7 - i} fill="#c41e24" />; })}
      </SideCam></g>
      {/* the impact frame: one frame white, one frame black, the hit burst through both */}
      {impactFrame === 1 && <rect width={W} height={H} fill="#fff" opacity={0.85} />}
      {impactFrame === 2 && <rect width={W} height={H} fill="#000" opacity={0.7} />}
    </Flat></AbsoluteFill>
  );
};

/* ================= 4 TRACKING WITH DEPTH: the camera walks with him; near pillars rush past out of focus, the corridor slides slower ================= */
const S4 = 3.5;
const Tracking: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, hx = 700 + 300 * T, w = walk(T * 7.2, 0.9);
  const cam: Cam = { s: 1.1, cx: hx + 80, cy: F12 - 330 }, hh = hand(T, 5);
  const NEAR = 1.9, GAP = 900;   // near layer moves 1.9x the camera speed
  return (
    <AbsoluteFill style={{ background: "#000" }}><Flat>
      <defs><filter id="nearblur" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation="14 4" /></filter></defs>
      <g transform={`translate(${hh[0]} ${hh[1]})`}><SideCam {...cam}><SetCorridor12 f={f} />
        <Contact x={hx} w={90} />
        <LitC id="tk" s={cam.s}><Hero12 x={hx} y={F12 - 4 * Math.abs(Math.sin(T * 7.2))} face="cold" legsCustom={w.legs as never} armF={w.armF} armB={w.armB} /></LitC>
      </SideCam>
        {/* the near layer: dark pillars and a hanging lamp, between us and him */}
        <g filter="url(#nearblur)">{Array.from({ length: 4 }).map((_, i) => { const x = ((i * GAP - cam.cx * NEAR) % (GAP * 3) + GAP * 3) % (GAP * 3) - 400; return <g key={i}>
          <rect x={x} y={-100} width={210} height={H + 200} fill="#0a0810" /><rect x={x + 170} y={-100} width={14} height={H + 200} fill="#ff4fa8" opacity={0.35} /></g>; })}</g>
      </g>
    </Flat></AbsoluteFill>
  );
};

/* ================= 5 WHIP PAN: hold on his eyes, then the camera snaps to the guard with motion blur and a settle ================= */
const S5 = 2.4;
const WHIP_A: Cam = { s: 2.3, cx: 1540 + 40, cy: F12 - 430 }, WHIP_B: Cam = { s: 1.6, cx: 2420, cy: F12 - 380 };
const whipK = (T: number) => { const u = seg(T, 0.9, 1.12); const e = u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; return e + (T > 1.12 ? 0.04 * Math.sin((T - 1.12) * 22) * Math.exp(-(T - 1.12) * 9) : 0); };
const WhipPan: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, k = whipK(T), cam = cl(WHIP_A, WHIP_B, k), v = Math.abs(whipK(T + 1 / 60) - whipK(T)) * 60;   // pan speed (frames of travel / s)
  const blur = Math.min(60, v * 18), turn = T > 1.2, gun = sm(seg(T, 1.3, 1.7));
  return (
    <AbsoluteFill style={{ background: "#000" }}><Flat>
      <defs><filter id="whip" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation={`${blur} 0`} /></filter></defs>
      <g filter={blur > 0.5 ? "url(#whip)" : undefined}><SideCam {...cam}><SetCorridor12 f={f} />
        <LitC id="wh" s={cam.s}><Hero12 x={1540} y={F12} face="cold" eye={T > 0.5 ? "open" : "down"} tilt={T > 0.5 ? -2 : 6} /></LitC>
        <Contact x={2400} w={80} />
        <LitC id="wg" s={cam.s}><Guard12 x={2400} y={F12} flip={turn} face={turn ? "fear" : "calm"} armF={la([[20, -300], [28, -224]], AIM1_F, gun)} armB={la([[-10, -300], [-16, -222]], AIM1_B, gun)}
          holdF={gun > 0.2 ? <Pistol12 x={lerp(28, 118, gun)} y={lerp(-224, -372, gun)} /> : undefined} /></LitC>
      </SideCam></g>
      {blur > 4 && <g opacity={Math.min(0.5, blur / 80)}>{[300, 620, 980, 1340, 1700].map((y, i) => <line key={i} x1={-50} y1={y} x2={W + 50} y2={y + 6} stroke="#ffffff" strokeWidth={3} />)}</g>}
    </Flat></AbsoluteFill>
  );
};

/* ================= 6 ORBIT: the camera swings round the fight. Three cards at three depths (set, fighters, a near pillar) ================= */
const S6 = 3.6;
const Orbit: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, a = lerp(-26, 26, sm(seg(T, 0, S6))), HX = 1500, GX = 1720;
  const p1 = seg(T, 0.7, 0.82), p2 = seg(T, 1.9, 2.02);
  const jab = (u: number) => Math.sin(Math.PI * c01(u * 1.6));
  const armF = la([[40, -350], [70, -400]], [[86, -378], [168, -392]], Math.max(jab(p1), 0)), armB = la([[30, -340], [60, -392]], [[70, -320], [150, -300]], jab(p2));
  const hitG = (T > 0.8 && T < 1.2 ? Math.sin(Math.PI * seg(T, 0.8, 1.2)) : 0) + (T > 2.0 && T < 2.5 ? Math.sin(Math.PI * seg(T, 2.0, 2.5)) : 0);
  const cam: Cam = { s: 1.35, cx: (HX + GX) / 2 + 20, cy: F12 - 340 };
  return (
    <Persp ry={a} sc={1.22} oy={50}>
      <Card z={-700}><SideCam {...cam}><SetCorridor12 f={f} /></SideCam></Card>
      <Card z={0}><SideCam {...cam}>
        <Contact x={HX} w={90} /><Contact x={GX} w={90} />
        <LitC id="og" s={cam.s}><Guard12 x={GX + 30 * hitG} y={F12} flip face={hitG > 0.2 ? "pain" : "fury"} lean={-18 * hitG} tilt={-20 * hitG} legsCustom={WIDE as never} armF={[[40, -350], [70, -400]]} armB={[[30, -340], [60, -392]]} /></LitC>
        <LitC id="oh" s={cam.s}><Hero12 x={HX} y={F12} face="fury" lean={6 + 14 * Math.max(jab(p1), jab(p2))} legsCustom={WIDE as never} armF={armF} armB={armB} /></LitC>
        <Impact x={GX - 60} y={F12 - 392} t={T} at={0.8} /><Impact x={GX - 40} y={F12 - 300} t={T} at={2.0} />
      </SideCam></Card>
      <Card z={380}><defs><filter id="oblur"><feGaussianBlur stdDeviation="10" /></filter></defs>
        <g filter="url(#oblur)"><rect x={-120} y={-200} width={230} height={H + 400} fill="#08060c" /><rect x={100} y={-200} width={12} height={H + 400} fill="#4fd8ff" opacity={0.4} /></g></Card>
    </Persp>
  );
};

/* ================= 7 DUTCH TILT + HANDHELD: the world is off-balance; he waits, pistol up; the light buzzes ================= */
const S7 = 2.8;
const Dutch: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1580, hh = hand(T, 9), rz = 9 + 3 * sm(seg(T, 0, S7)) + 0.6 * Math.sin(T * 2.3);
  const cam = cl({ s: 1.45, cx: HX + 150, cy: F12 - 380 }, { s: 1.7, cx: HX + 130, cy: F12 - 390 }, sm(seg(T, 0, S7)));
  const buzz = (Math.sin(T * 47) > 0.92 ? 0.35 : 0) + (T > 1.6 && T < 1.68 ? 0.6 : 0), br = Math.sin(T * 5) * 1.5;
  return (
    <Persp rz={rz} sc={1.3}>
      <Card><g transform={`translate(${hh[0]} ${hh[1]})`}><SideCam {...cam}><SetCorridor12 f={f} />
        <Contact x={HX} w={90} />
        <LitC id="dt" s={cam.s}><Hero12 x={HX} y={F12} face="cold" lean={2 + br * 0.3} armF={[AIM1_F[0], [AIM1_F[1][0], AIM1_F[1][1] + br]]} armB={AIM1_B} holdF={<Pistol12 x={AIM1_F[1][0]} y={AIM1_F[1][1] + br} />} /></LitC>
      </SideCam><Dark o={buzz} /></g></Card>
    </Persp>
  );
};

/* ================= 8 GRIEF: on his knees, the collar to his chest; the head sinks, a hand covers his face, the shoulders break in sobs ================= */
const S8 = 4.6;
const Grief: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1600;
  const sink = sm(seg(T, 0.2, 1.2)), cover = sm(seg(T, 1.1, 1.9));
  // sobs: three bursts, each three quick catches of breath that lift the shoulders, deeper each time
  const sob = [1.9, 2.75, 3.6].reduce((a, at, n) => { const u = T - at; if (u < 0 || u > 0.7) return a; return a + (0.6 + 0.25 * n) * Math.abs(Math.sin(u * Math.PI * 4.3)) * (1 - u / 0.7); }, 0);
  const cam = cl({ s: 1.55, cx: HX + 40, cy: F12 - 300 }, { s: 1.95, cx: HX + 40, cy: F12 - 330 }, sm(seg(T, 0, S8)));
  const FACE_HAND: Arm = [[54, -378], [52, -432]];
  const armF = la([[30, -310], [60, -290]], FACE_HAND, cover), armB: Arm = [[20, -330], [24, -356]];
  return (
    <Persp rx={-9} sc={1.18} oy={20}>
      <Card><SideCam {...cam}><SetCorridor12 f={f} />
        <Contact x={HX} w={120} />
        <g transform={`translate(0 ${-8 * sob})`}>
          <LitC id="gr" s={cam.s}><Hero12 x={HX} y={F12 + 8 * sob} face="pain" eye={sink > 0.5 ? "shut" : "down"} tear={sm(seg(T, 0.8, 2.4))}
            tilt={lerp(0, 20, sink) + 4 * sob} lean={lerp(0, 16, sink) + 5 * sob} legsCustom={KNEEL as never} armF={armF} armB={armB}
            holdB={<Collar12 x={24} y={-356} />} /></LitC>
        </g>
      </SideCam></Card>
    </Persp>
  );
};

/* ================= 9 RAGE: the fist shakes, the chest heaves faster, the head lifts slowly; the camera creeps in from below ================= */
const S9 = 4.2;
const Rage: React.FC<{ f: number }> = ({ f }) => {
  const T = f / 30, HX = 1600, build = sm(seg(T, 0, 3.0)), lift = sm(seg(T, 1.4, 3.0));
  const trem = (2 + 7 * build) * Math.sin(T * 70) * Math.sin(T * 13 + 1), rate = 3 + 6 * build, heave = Math.sin(T * rate) * (2 + 5 * build);
  const cam = cl({ s: 1.8, cx: HX + 30, cy: F12 - 360 }, { s: 2.45, cx: HX + 30, cy: F12 - 400 }, sm(seg(T, 0, S9)));
  const snap = T > 3.2 ? shake(T, 3.2, 10, 0.3) : [0, 0];
  return (
    <Persp rx={11} sc={1.24} oy={85}>
      <Card><g transform={`translate(${snap[0]} ${snap[1]})`}><SideCam {...cam}><SetCorridor12 f={f} />
        <LitC id="rg" s={cam.s}><Hero12 x={HX} y={F12 - heave * 0.4} face={lift > 0.6 ? "fury" : "cold"} eye={lift < 0.3 ? "down" : "open"}
          tilt={lerp(16, -3, lift)} lean={lerp(8, 1, lift) + heave * 0.25}
          armF={[[24, -300], [34 + trem * 0.4, -226 + trem]]} armB={[[-10, -300], [-16 - trem * 0.3, -224 + trem * 0.6]]} /></LitC>
      </SideCam></g></Card>
    </Persp>
  );
};

/* ================= the reel ================= */
export const LAB: { id: string; title: string; secs: number; el: React.FC<{ f: number }> }[] = [
  { id: "low", title: "LOW ANGLE", secs: S1, el: LowAngle },
  { id: "high", title: "HIGH ANGLE", secs: S2, el: HighAngle },
  { id: "punch", title: "POWER PUNCH", secs: S3, el: PowerPunch },
  { id: "track", title: "TRACKING + DEPTH", secs: S4, el: Tracking },
  { id: "whip", title: "WHIP PAN", secs: S5, el: WhipPan },
  { id: "orbit", title: "ORBIT", secs: S6, el: Orbit },
  { id: "dutch", title: "DUTCH TILT + HANDHELD", secs: S7, el: Dutch },
  { id: "grief", title: "GRIEF", secs: S8, el: Grief },
  { id: "rage", title: "RAGE", secs: S9, el: Rage },
];
const GAP_S = 0.25;
export const LAB_FRAMES = Math.round(LAB.reduce((a, s) => a + s.secs + GAP_S, 0) * 60);
const One: React.FC<{ i: number; label?: boolean }> = ({ i, label = true }) => { const f = useCurrentFrame() / 2, S = LAB[i]; return <AbsoluteFill><S.el f={f} />{label && <Label n={i + 1} text={S.title} f={f} />}</AbsoluteFill>; };
export const LabShot: React.FC<{ i: number }> = ({ i }) => <One i={i} />;
export const LabReel: React.FC = () => {
  let at = 0;
  return <AbsoluteFill style={{ background: "#000" }}>{LAB.map((s, i) => { const from = Math.round(at * 60); at += s.secs + GAP_S; return <Sequence key={s.id} from={from} durationInFrames={Math.round(s.secs * 60)}><One i={i} /></Sequence>; })}</AbsoluteFill>;
};
