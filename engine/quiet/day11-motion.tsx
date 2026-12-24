// Day 11 ("COME HOME") motion tests, silent, 30 fps timing (rendered at 60). f = frame in 30 fps units, t = seconds.
//   1 letter   insert: the envelope comes up from his pocket, he tears it, the ultrasound slides out; cut to her line
//   2 lockin   in the crater: photo into the chest pocket, magazine slap, bolt, a nod, he climbs out
//   3 charge   the field: run + fire on the beat, into cover at the tank, two shots, *click*, an enemy, the rifle butt
//   4 grenade  sprint to the sandbags under the tower (teammate's rounds hit the tower), pin, throw, the tower blows
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, H } from "./kit";
import { Light, Vignette } from "./day01-sets";
import { SideCam } from "./day10-sets";
import { Lit10 } from "./day10-keys";
import { runCycle, runStride } from "./day04-cast";
import { Tracer, ShellBurst } from "./day08-props";
import { SetCrater, CraterLight11, SetFieldCharge, FieldLight11, Flames, Tracers, groundAt, TOWER_X, BAGS_X, CRATER_X, TANK_X, FIRE11 } from "./day11-sets";
import { Envelope, Letter, Ultrasound, Rifle11, Magazine, Grenade, GrenadePin } from "./day11-props";
import { Hero11, Enemy11, CROUCH, AIM_F, AIM_B, THROW_F, THROW_B, RifleReversed, type Face11 } from "./day11-cast";

type P = [number, number]; type Arm = [P, P]; type Legs = { F: [P, P]; B: [P, P]; off: number }; type Cam = { s: number; cx: number; cy: number };
const INK = "#121416";
const c01 = (v: number) => Math.max(0, Math.min(1, v));
const sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); };
const io = (v: number) => { const k = c01(v); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const seg = (t: number, a: number, b: number) => c01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lp = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const la = (a: Arm, b: Arm, k: number): Arm => [lp(a[0], b[0], k), lp(a[1], b[1], k)];
const ll = (a: Legs, b: Legs, k: number): Legs => ({ F: [lp(a.F[0], b.F[0], k), lp(a.F[1], b.F[1], k)], B: [lp(a.B[0], b.B[0], k), lp(a.B[1], b.B[1], k)], off: lerp(a.off, b.off, k) });
const rot = (v: P, deg: number): P => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const lc = (a: Cam, b: Cam, k: number): Cam => ({ s: lerp(a.s, b.s, k), cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k) });
const flash = (t: number, at: number, d = 0.09) => (t >= at && t < at + d ? 1 - (t - at) / d : 0);
const shake = (t: number, at: number, a: number, d = 0.45): P => { const k = t >= at ? Math.max(0, 1 - (t - at) / d) : 0; return [a * k * Math.sin(t * 93), a * k * Math.cos(t * 71)]; };
/** an elbow for a hand: halfway from the shoulder, pushed down/out */
const arm = (hand: P, sh: P = [8, -372], bend = 34): Arm => { const m = lp(sh, hand, 0.5), d = [hand[0] - sh[0], hand[1] - sh[1]], n = Math.hypot(d[0], d[1]) || 1; return [[m[0] + (d[1] / n) * bend * -1 * -1, m[1] + Math.abs(d[0] / n) * bend], hand]; };
const STAND: Legs = { F: [[16, -106], [22, 4]], B: [[-10, -106], [-20, 4]], off: 0 };
const WIDE: Legs = { F: [[40, -106], [62, 4]], B: [[-30, -106], [-50, 4]], off: 8 };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">{children}</svg></AbsoluteFill>;
const NIGHT = { rim: "#ffae6a", shade: "#1d2c4a" };
const Lit: React.FC<{ id: string; s: number; children: React.ReactNode }> = ({ id, s, children }) => <Lit10 id={id} dir={[1, -0.5]} {...NIGHT} u={1 / s} rimS={0.4} shadeO={0.35} bloom={0.14}>{children}</Lit10>;
const Contact: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 110, o = 0.45 }) => <ellipse cx={x} cy={y + 4} rx={w} ry={w * 0.14} fill="#07080a" opacity={o} />;

/* ================= 1 · the letter (insert, screen units) ================= */
/** his hand, big: a white mitt with a thumb (the cast's round hands, close up) */
const Mitt: React.FC<{ x: number; y: number; r?: number; s?: number; thumb?: number }> = ({ x, y, r = 0, s = 1, thumb = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-50,30 Q-90,110 -110,220 L10,230 Q20,120 40,40" fill="#8d9287" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={0} cy={0} rx={58 + 0 * thumb} ry={52} fill="#ffffff" stroke={INK} strokeWidth={6} />
  </g>
);
const Tremble = (t: number, a = 5, seed = 0): P => [a * (Math.sin(t * 7.1 + seed) + 0.5 * Math.sin(t * 17.3 + 2 * seed)), a * (Math.sin(t * 6.3 + 1 + seed) + 0.5 * Math.sin(t * 13.7 + seed))];
const InsertBg: React.FC<{ f: number; flick: number }> = ({ f, flick }) => (
  <g>
    <g style={{ filter: "blur(10px)" }}><SideCam s={1.5} cx={640} cy={1400}><SetCrater f={f} id="i1" /></SideCam></g>
    <rect width={W} height={H} fill="#0a0e16" opacity={0.42} />
    {/* his knees, out of focus at the bottom */}
    <g style={{ filter: "blur(6px)" }}><ellipse cx={250} cy={1960} rx={330} ry={210} fill="#5d6159" /><ellipse cx={860} cy={1990} rx={330} ry={200} fill="#565a52" /></g>
    <Light id="i1fl" x={1000} y={760} rx={900} ry={900} c={FIRE11} o={0.18 + 0.05 * Math.sin(f * 0.6) + 0.25 * flick} />
  </g>
);
const LetterShot: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  if (t >= 3.7) {
    // cut: the letter in both hands, her line writes itself on; the photo pinned under his left thumb
    const u = t - 3.7, k = io(seg(u, 0, 0.5)), tr = Tremble(t, 3, 2), s = lerp(15.5, 16.5, sm(u / 2.6));
    const line = seg(u, 0.5, 1.9), cx = 540 + tr[0], cy = 980 + tr[1] + (1 - k) * 60;
    return (
      <Svg><InsertBg f={f} flick={flash(t, 5.6, 0.25)} />
        <g transform={`translate(${cx} ${cy}) rotate(-2)`}>
          <Letter x={0} y={0} s={s} line={line} />
          <Ultrasound x={-200} y={420} s={9} r={-14} />
          <Mitt x={-330} y={420} r={20} s={1.15} /><Mitt x={330} y={360} r={-30} s={1.15} />
        </g>
        <Vignette id="i1v" v={0.55} />
      </Svg>
    );
  }
  const rise = io(seg(t, 0, 0.9)), tr = Tremble(t, 4);
  const ec: P = [540 + tr[0], lerp(2300, 1180, rise) + tr[1]], er = lerp(-10, -3, rise);
  const open = t > 1.3 ? 1 : 0;
  // the photo: pinched by the right hand, drawn up out of the envelope, then laid in the left palm
  const up = io(seg(t, 1.6, 2.3)), lay = io(seg(t, 2.4, 3.1));
  const pin: P = add(ec, rot([0, -40 - 420 * up], er)), palm: P = [470 + tr[0], 900 + tr[1]];
  const ph = lp(pin, palm, lay), phr = lerp(er, -12, lay), phs = lerp(13, 15, lay);
  const envDrop = io(seg(t, 2.4, 3.1));          // the envelope sinks away as the photo comes to him
  const ecd: P = [ec[0] + 160 * envDrop, ec[1] + 900 * envDrop];
  const lh = add(ecd, rot([-300, 90], er)), rhTear: P = add(ec, rot([250, -210], er));
  const rh: P = t < 0.9 ? add(ec, rot([300, 100], er)) : t < 1.6 ? lp(add(ec, rot([300, 100], er)), rhTear, io(seg(t, 0.9, 1.2))) : lp(rhTear, add(pin, [40, -120]), io(seg(t, 1.6, 1.8)));
  const strip = seg(t, 1.3, 2.2);
  return (
    <Svg><InsertBg f={f} flick={flash(t, 1.95, 0.3)} />
      {t < 3.5 && <g>
        {lay < 0.02 && <g transform={`translate(${ph[0]} ${ph[1]}) rotate(${phr})`}><Ultrasound x={0} y={0} s={phs} /></g>}
        <Envelope x={ecd[0]} y={ecd[1]} s={14} r={er + 25 * envDrop} open={open} peek={false} />
        {lay >= 0.02 && <g transform={`translate(${ph[0]} ${ph[1]}) rotate(${phr})`}><Ultrasound x={0} y={0} s={phs} /></g>}
        {strip > 0 && strip < 1 && <g transform={`translate(${rhTear[0] + 260 * strip} ${rhTear[1] - 300 * strip + 700 * strip * strip}) rotate(${strip * 260})`}><path d="M-120,-8 L-60,-14 L0,-6 L60,-14 L120,-8 L120,8 L-120,8 Z" fill="#f3ead8" stroke={INK} strokeWidth={4} /></g>}
        {lay < 0.5 && <Mitt x={lh[0]} y={lh[1]} r={er + 30} s={1.1} />}
        {lay >= 0.5 && <Mitt x={palm[0] - 40} y={palm[1] + 170} r={-10} s={1.15} thumb={1} />}
        <Mitt x={rh[0]} y={rh[1]} r={er - 40} s={1.1} />
      </g>}
      <Vignette id="i1v" v={0.55} />
    </Svg>
  );
};

/* ================= 2 · lock in + climb out (crater, screen units) ================= */
const PORT_R = -50;                                    // rifle across the chest, muzzle up-right
const GRIP: P = [60, -305];
const onRifle = (v: P): P => add(GRIP, rot(v, PORT_R));
const LockIn: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, S = 1.25;
  // photo into the pocket, a tap, magazine, bolt, a nod
  const toPocket = io(seg(t, 0.15, 0.7)), tucked = t > 0.7;
  const tap = t > 0.8 && t < 1.1 ? Math.sin(seg(t, 0.8, 1.1) * Math.PI * 2) * 6 : 0;
  const fHand: P = t < 0.15 ? [56, -326] : t < 1.15 ? (t < 0.75 ? lp([56, -326], [22, -350], toPocket) : [22, -348 + tap]) : lp([22, -348], GRIP, io(seg(t, 1.15, 1.35)));
  const magD = t < 1.55 ? 70 : t < 1.65 ? lerp(70, 0, seg(t, 1.55, 1.65)) : 0, seated = t >= 1.65;
  const magAt = add(onRifle([29, 0]), rot([0, magD], PORT_R));
  const rest: P = [30, -236];
  const bolt0 = onRifle([-10, -36]), boltBack = add(bolt0, rot([-22, 0], PORT_R)), guard = onRifle([100, -10]);
  const bHand: P = t < 1.2 ? rest : t < 1.55 ? lp(rest, add(magAt, rot([0, 30], PORT_R)), io(seg(t, 1.2, 1.5))) : t < 1.8 ? add(magAt, rot([0, 30], PORT_R))
    : t < 1.95 ? lp(add(onRifle([29, 30]), [0, 0]), bolt0, io(seg(t, 1.8, 1.95))) : t < 2.1 ? lp(bolt0, boltBack, seg(t, 1.95, 2.05)) : t < 2.3 ? lp(boltBack, bolt0, seg(t, 2.15, 2.22)) : lp(bolt0, guard, io(seg(t, 2.3, 2.6)));
  const boltOpen = t > 2.0 && t < 2.2;
  const nod = t > 2.55 && t < 3.0 ? Math.sin(seg(t, 2.55, 3.0) * Math.PI) * 9 : 0;
  // climb: up the lit far wall and over the lip
  const cu = seg(t, 2.95, 4.2), path: P[] = [[560, 1655], [740, 1655], [822, 1500], [868, 1300], [930, 1110], [1000, 1062], [1120, 1040]];
  const nS = path.length - 1, seg4 = Math.min(nS - 0.001, cu * nS), i = Math.floor(seg4), pos = lp(path[i], path[i + 1], seg4 - i);
  const climbing = cu > 0, rc = runCycle(cu * 5.2, 0.6);
  const legs = climbing ? ll(CROUCH as Legs, rc.legs as Legs, sm(cu * 4)) : (CROUCH as Legs);
  const lean = climbing ? lerp(-8, 26, sm(cu * 3)) : -8;
  const cam = lc(lc(lc({ s: 1.9, cx: 640, cy: 1360 }, { s: 1.75, cx: 690, cy: 1330 }, sm(t / 2.5)), { s: 1.2, cx: 640, cy: 1260 }, io(seg(t, 2.7, 3.5))), { s: 1.2, cx: 640, cy: 1060 }, io(seg(t, 3.5, 4.3)));
  const sk = shake(t, 1.62, 6, 0.25);
  const face: Face11 = "locked";
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><SetCrater f={f} id="c2" />
      <Contact x={pos[0] + 20} y={pos[1]} w={120 * S} o={climbing ? 0.45 * (1 - sm(cu * 6)) : 0.45} />
      <Lit id="c2h" s={cam.s / S}><g transform={`translate(${pos[0]} ${pos[1]}) scale(${S}) translate(${-pos[0]} ${-pos[1]})`}>
        <Hero11 x={pos[0]} y={pos[1]} face={face} t={t} lean={lean} tilt={nod} photo={tucked} legsCustom={legs} footRoll={climbing}
          armF={arm(fHand, [10, -372], 30)} armB={arm(bHand, [0, -372], 36)}
          holdF={t < 0.7 ? <Ultrasound x={fHand[0]} y={fHand[1] - 8} s={1} r={-8} /> : undefined}
          holdM={<g><Rifle11 x={GRIP[0]} y={GRIP[1]} r={PORT_R} mag={seated} empty={boltOpen} />{!seated && t > 1.2 && <Magazine x={magAt[0]} y={magAt[1]} r={PORT_R} />}</g>} />
      </g></Lit>
    </SideCam><CraterLight11 f={f} /></g></Svg>
  );
};

/* ================= 3 · the charge (field world, SideCam) ================= */
const TOWER_AIMPT: P = [TOWER_X - 150, groundAt(TOWER_X) - 1270];
const aimDeg = (x: number, y: number, hand: P) => (Math.atan2(TOWER_AIMPT[1] - (y + hand[1]), TOWER_AIMPT[0] - (x + hand[0])) * 180) / Math.PI;
/** his rifle with its own shot: the tracer rides the barrel line (drawn in the rifle's frame) */
const Gun: React.FC<{ at: P; r: number; fire: number; shotK: number; empty?: boolean }> = ({ at, r, fire, shotK, empty }) => (
  <g><Rifle11 x={at[0]} y={at[1]} r={r} fire={fire} empty={empty} mag={!empty} />
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${r})`}><Tracer a={[214, -13]} b={[3400, -13]} k={shotK} len={0.1} /></g></g>
);
const SHOTS_RUN = [0.12, 0.59, 1.06], SHOTS_COVER = [2.55, 3.02], CLICK = 3.5;
const shotK = (t: number, list: number[]) => { for (const a of list) if (t >= a && t < a + 0.32) return (t - a) / 0.32 + 0.02; return 0; };
const fireK = (t: number, list: number[]) => Math.max(0, ...list.map((a) => flash(t, a, 0.08)));
const Charge: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30;
  const X0 = 520, XC = 1030, st = runStride(0.85), V = 330;
  const runT = Math.min(t, 1.55), x = t < 1.55 ? X0 + V * runT : lerp(X0 + V * 1.55, XC, io(seg(t, 1.55, 1.95)));
  const stepOut = io(seg(t, 3.85, 4.15)), hx = x + 130 * stepOut, hy = groundAt(hx);
  const running = t < 1.75, rc = runCycle(((X0 + V * runT) - X0) / st, 0.85);
  const legs = running ? ll(rc.legs as Legs, WIDE, sm(seg(t, 1.45, 1.75))) : t < 3.85 ? WIDE : ll(WIDE, { F: [[60, -110], [96, 4]], B: [[-36, -100], [-70, 4]], off: 14 }, stepOut);
  const lean = running ? lerp(rc.lean, 14, sm(seg(t, 1.45, 1.75))) : t < 3.85 ? 14 : lerp(14, 22, stepOut);
  // arms: rifle at the shoulder while running; on the tank deck it is raised; then reversed for the butt
  const deck = io(seg(t, 1.7, 2.1)), hand: P = lp([64, -318], [70, -392], deck);
  const r = aimDeg(hx, hy, hand) - lean * 0.6;
  const aF: Arm = la(AIM_F, [[44, -360], [70, -392]], deck), aB: Arm = la(AIM_B, [[60, -380], [140, -410]], deck);
  const empty = t >= CLICK;
  const flip = t >= 3.85;                                                            // he spins the rifle round
  const jab = t < 4.1 ? 0 : t < 4.22 ? seg(t, 4.1, 4.22) : 1 - 0.6 * seg(t, 4.3, 4.7);
  const buttF: Arm = [[50, -300], [lerp(60, 120, jab), -330]], buttB: Arm = [[20, -310], [lerp(-10, 40, jab), -320]];
  // the enemy: runs in from the right on the near side of the tank, takes the butt at 4.22, goes down backwards
  const ex = t < 3.45 ? 2500 : t < 4.15 ? lerp(2500, hx + 230, io(seg(t, 3.45, 4.15))) : hx + 230 + 120 * sm(seg(t, 4.22, 4.7)), ey = groundAt(ex);
  const erc = runCycle(t * 2.6, 0.85), fall = sm(seg(t, 4.22, 4.75)) * 86;
  const eAim = t < 4.22;
  // the tower gun follows him; once he is in cover it chews the tank
  const towerAim: P = t < 1.75 ? [hx - 60, hy - 30] : [TANK_X - 300, groundAt(TANK_X) - 420];
  const camX = lerp(hx + 200, hx + 230, deck), cam: Cam = { s: 0.92, cx: lerp(camX, Math.max(camX, 1300), sm(seg(t, 3.2, 3.9))), cy: 1230 };
  const sk = add(shake(t, 4.22, 22, 0.4), add(shake(t, SHOTS_COVER[0], 4, 0.15), shake(t, SHOTS_COVER[1], 4, 0.15)));
  const face: Face11 = t < 3.5 || t > 3.85 ? "shout" : "locked";
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><SetFieldCharge f={f} id="c3" aim={towerAim} />
      {t > 2.0 && t < 3.6 && <Tracers a={[TOWER_X - 400, groundAt(TOWER_X) - 1300]} b={[TANK_X - 500, groundAt(TANK_X) - 400]} f={f} n={3} w={7} seed={21} hit="metal" />}
      <Contact x={hx + 20} y={hy} /><Contact x={ex - 20} y={ey} o={0.4} />
      {/* the enemy */}
      {t > 3.45 && <Lit id="c3e" s={cam.s}><g transform={`rotate(${fall} ${ex} ${ey})`}>
        <Enemy11 x={ex} y={ey} flip lean={fall > 0 ? 0 : erc.lean} legsCustom={(fall > 0 ? STAND : erc.legs) as never} footRoll={fall === 0}
          armF={eAim ? AIM_F : [[20, -330], [50, -400]]} armB={eAim ? AIM_B : [[-20, -340], [-60, -400]]} holdF={eAim ? <Rifle11 x={64} y={-318} r={-7} /> : undefined} />
      </g>{t > 4.6 && <g opacity={0.6 * (1 - seg(t, 4.6, 5.4))}>{[0, 1, 2, 3].map((k) => <circle key={k} cx={ex + 160 + k * 70} cy={ey - 20 - 60 * seg(t, 4.6, 5.4) - k * 6} r={30 + 40 * seg(t, 4.6, 5.4)} fill="#4a4c50" />)}</g>}</Lit>}
      {/* him */}
      <Lit id="c3h" s={cam.s}>
        <Hero11 x={hx} y={hy} face={face} t={t} photo lean={lean} legsCustom={legs as never} footRoll={running}
          armF={flip ? buttF : aF} armB={flip ? buttB : aB}
          holdF={flip ? <RifleReversed x={buttF[1][0]} y={buttF[1][1]} r={-4} /> : <Gun at={hand} r={r} fire={fireK(t, [...SHOTS_RUN, ...SHOTS_COVER])} shotK={shotK(t, [...SHOTS_RUN, ...SHOTS_COVER])} empty={empty} />} />
      </Lit>
      {t > 4.22 && t < 4.5 && <g opacity={1 - seg(t, 4.22, 4.5)}>{[0, 1, 2, 3, 4].map((k) => { const a = -80 + k * 40; const p0 = add([hx + 250, hy - 330], rot([60, 0], a)), p1 = add([hx + 250, hy - 330], rot([120, 0], a)); return <path key={k} d={`M${p0[0]},${p0[1]} L${p1[0]},${p1[1]}`} stroke="#fff3c8" strokeWidth={10} strokeLinecap="round" />; })}</g>}
    </SideCam><FieldLight11 f={f} />
      {t >= CLICK && t < CLICK + 0.35 && <text x={420} y={760} fontFamily="Inter" fontWeight={800} fontSize={64} fill="#ffffff" opacity={1 - seg(t, CLICK, CLICK + 0.35)} transform={`rotate(-8 420 760)`}>click</text>}
    </g></Svg>
  );
};

/* ================= 4 · the grenade (field world, SideCam) ================= */
const PLATFORM: P = [TOWER_X - 60, groundAt(TOWER_X) - 1170];
const GrenadeShot: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 30, st = runStride(0.9), V = 520, X0 = 2640, XB = 3180;
  const runEnd = (XB - X0) / V;                                                   // ~1.04 s
  const x = t < runEnd ? X0 + V * t : XB, y = groundAt(x);
  const rc = runCycle((Math.min(t, runEnd) * V) / st, 0.9);
  const down = sm(seg(t, runEnd - 0.1, runEnd + 0.25)), up = io(seg(t, 2.0, 2.4)), duck = io(seg(t, 2.85, 3.2)), peek = io(seg(t, 4.4, 4.9));
  const crouchK = t < 2.0 ? down : t < 2.85 ? 1 - up : t < 4.4 ? duck : duck * (1 - 0.6 * peek);
  const legs = t < runEnd ? (rc.legs as Legs) : ll(STAND, CROUCH as Legs, crouchK);
  const lean = t < runEnd ? rc.lean : lerp(-6, 4, crouchK);
  // hands: run (rifle slung = not drawn), pin pull at the chest, cock, whip, release at 2.62
  const pull = io(seg(t, 1.45, 1.75));
  const chestF: P = [52, -300], chestB: P = [40, -296];
  const cock = io(seg(t, 2.05, 2.45)), whip = io(seg(t, 2.5, 2.64));
  const throwEnd: Arm = [[70, -380], [130, -420]];
  const aF: Arm = t < runEnd ? rc.armF : t < 2.05 ? arm(chestF) : t < 2.5 ? la(arm(chestF), THROW_F, cock) : la(THROW_F, throwEnd, whip);
  const aB: Arm = t < runEnd ? rc.armB : t < 1.45 ? arm(chestB) : t < 2.05 ? arm(lp(chestB, [-40, -250], pull)) : la(arm([-40, -250]), THROW_B, cock);
  const released = t >= 2.62;
  // the grenade's flight: a lob up to the platform, landing at 3.5
  const h0: P = [x + 130, y - 420 + 300 * 0], gk = seg(t, 2.62, 3.5);
  const gp: P = [lerp(h0[0], PLATFORM[0], gk), lerp(h0[1], PLATFORM[1], gk) - 520 * Math.sin(Math.PI * gk)];
  const BOOM = 3.55, boomT = t - BOOM, ruined = t >= BOOM + 0.05;
  // camera: on him, then pans with the grenade to the tower
  const cam = lc({ s: 0.64, cx: x + 300, cy: 1180 }, { s: 0.36, cx: 3650, cy: 900 }, io(seg(t, 2.6, 3.4)));
  const sk = shake(t, BOOM, 40, 0.7);
  const towerAim: P = t < runEnd ? [x - 260, y + 10] : [BAGS_X - 120, groundAt(BAGS_X) - 230];
  const face: Face11 = "locked";
  return (
    <Svg><g transform={`translate(${sk[0]} ${sk[1]}) translate(540 960) scale(1.04) translate(-540 -960)`}><SideCam {...cam}><SetFieldCharge f={f} id="c4" aim={towerAim} ruined={ruined} guns={t < BOOM} />
      {/* his teammate's covering fire from off-screen left, sparking on the tower's sandbags */}
      {t < BOOM && <Tracers a={[1900, groundAt(1900) - 340]} b={[TOWER_X - 280, groundAt(TOWER_X) - 1180]} f={f + 7} n={4} w={6} seed={31} hit="dirt" />}
      <Contact x={x + 20} y={y} o={0.45} />
      <Lit id="c4h" s={cam.s}>
        <Hero11 x={x} y={y} face={face} t={t} photo lean={lean} legsCustom={legs as never} footRoll={t < runEnd} armF={aF} armB={aB}
          holdF={!released && t > runEnd ? <Grenade x={aF[1][0]} y={aF[1][1] - 6} s={1} pin={t < 1.6} /> : undefined}
          holdB={t >= 1.6 && t < 2.5 ? <GrenadePin x={aB[1][0] - 4} y={aB[1][1] - 6} /> : undefined} />
      </Lit>
      {released && t < BOOM && <Grenade x={gp[0]} y={gp[1]} s={2.4} r={gk * 900} pin={false} lever={seg(t, 2.64, 3.0)} />}
      {/* the blast in the platform: flash, burst, logs and bags thrown, then the ruin burns */}
      {boomT > 0 && <g>
        <ShellBurst x={PLATFORM[0]} y={PLATFORM[1] + 60} t={boomT * 0.8} s={3.2} seed={9} />
        {[[-1, 0.9], [1, 1.2], [-0.4, 1.4], [0.7, 0.8], [0.2, 1.6]].map(([dx, v], i) => { const tt = boomT; const px = PLATFORM[0] + dx * 900 * tt, py = PLATFORM[1] - 1400 * v * tt + 2200 * tt * tt; return py < groundAt(px) ? <rect key={i} x={px - 70} y={py - 14} width={140} height={28} rx={8} fill={i % 2 ? "#4a4038" : "#63676b"} stroke={INK} strokeWidth={5} transform={`rotate(${tt * 400 * (i % 2 ? 1 : -1)} ${px} ${py})`} /> : null; })}
        <Flames x={TOWER_X - 60} y={groundAt(TOWER_X) - 60} w={520} h={420 * sm(boomT / 0.6)} f={f} seed={5} />
        <Light id="c4b" x={PLATFORM[0]} y={PLATFORM[1]} rx={1600} ry={1400} c={FIRE11} o={0.6 * Math.exp(-boomT * 1.2) + 0.2} />
      </g>}
    </SideCam><FieldLight11 f={f} />
      {boomT > 0 && boomT < 0.35 && <rect width={W} height={H} fill="#fff6e0" opacity={0.9 * (1 - boomT / 0.35)} />}
    </g></Svg>
  );
};

export const D11M: { id: string; frames: number; el: React.FC<{ f: number }> }[] = [
  { id: "letter", frames: 186, el: LetterShot },
  { id: "lockin", frames: 132, el: LockIn },
  { id: "charge", frames: 165, el: Charge },
  { id: "grenade", frames: 165, el: GrenadeShot },
];
export const Day11Motion: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame() / 2; const M = D11M[i]; return <M.el f={f} />; };
// keep the unused-import checker quiet for helpers kept for the storyboard
void CRATER_X;
