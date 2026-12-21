// Day 9 ("BLINDFOLD") motion tests, one numbered review clip (owner 2026-12-21: arms tie the band, white sweeps down,
// dot eyes once the band is off). Walk = one step per beat of ELECTROSOULS (128 BPM): a full 2-step cycle = 0.9375 s.
//   1 crowd march   2 the machine ties a band   3 the hero lifts his band   4 freeing someone   5 gray -> white
//   6 person 3 puts the band back on and falls   7 people walking off the side of the block
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { BOLD, H, W, rng } from "./kit";
import { HeroRimLight } from "./lighting";
import { CrowdView, LooseBand, Walker, WalkerProps, crowd, ik9, toTorso9, toWorld9 } from "./day09-cast";
import { ARCH_W, ARCH_X, Arch, FACE_X, HallLight9, HZ_PLAT, PlateauLight9, RED9, SPOT, STAND_HALL, SetHall, SetPlateau, SetSide, SideLight9, TOP_SIDE, edgeX } from "./day09-sets";

type P = [number, number];
const c01 = (v: number) => Math.max(0, Math.min(1, v)), sm = (v: number) => { const k = c01(v); return k * k * (3 - 2 * k); }, lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const CYCLE = 0.9375;                                   // seconds per 2-step walk cycle (a step on every beat)
const wt = (sec: number) => sec / CYCLE;
/** bring a value in over [a, b] seconds with a soft spring-like overshoot */
const ease = (t: number, a: number, b: number) => { const u = c01((t - a) / (b - a)); return 1 - Math.pow(1 - u, 3) * Math.cos(u * 2.2); };

const Bloom: React.FC<{ k?: number; children: React.ReactNode }> = ({ k = 0.55, children }) => (
  <g><defs><filter id="m9bloom" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation={9} result="b1" /><feGaussianBlur in="SourceGraphic" stdDeviation={26} result="b2" /><feMerge><feMergeNode in="b2" /><feMergeNode in="b1" /></feMerge></filter></defs>
    {children}<g style={{ mixBlendMode: "screen" }} opacity={k} filter="url(#m9bloom)">{children}</g></g>
);
/** one figure with its contact shadow, rim and (for white ones) glow */
const Lit: React.FC<{ p: WalkerProps; glow?: number; id: string }> = ({ p, glow = 0, id }) => {
  const s = p.s ?? 1, draw = <Walker {...p} />;
  const ft = toWorld9(p, [0, 0]);
  return <g>{!p.rot && <ellipse cx={ft[0] + 10 * s} cy={p.y + 3} rx={70 * s} ry={9 * s} fill="#000" opacity={0.5} />}
    <HeroRimLight id={id} color={SPOT} dir={[0, -1]} strength={0.3 + 0.4 * glow} width={5} ink={4}>{glow > 0 ? <Bloom k={0.55 * glow}>{draw}</Bloom> : draw}</HeroRimLight></g>;
};
/** zoom the whole set about a world point */
const Zoom: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) => <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;

/* ---------- 1) the crowd marches ---------- */
const MARCH = crowd({ seed: 21, rows: 14, yFar: HZ_PLAT + 20, yNear: 1820, sFar: 0.07, sNear: 0.7, xL: () => -700, xR: (y) => edgeX(y) - 240, gap: 66 });
const T1: React.FC<{ t: number; f: number }> = ({ t, f }) => (
  <g><SetPlateau f={f} id="m1" /><HeroRimLight id="m1c" color={SPOT} dir={[0, -1]} strength={0.3} width={4} ink={3}><CrowdView people={MARCH} t0={wt(t)} travel /></HeroRimLight><PlateauLight9 f={f} /></g>
);

/* ---------- 2) the machine ties a band ---------- */
const S2 = 0.8, X_IN = 160;
const T2: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  // walks in (1.25 s), stops under the arch, arms come down (1.3-1.75), wrap (1.75-2.0), clunk + flash, arms up, walks on (2.35-)
  const arrive = 1.25, go = 2.35;
  const tw = t < arrive ? t : t < go ? arrive : arrive + (t - go);
  const still = t < arrive - 0.2 ? 0 : t < go ? sm((t - (arrive - 0.2)) / 0.3) : 1 - sm((t - go) / 0.25);
  const base: WalkerProps = { x: 0, y: STAND_HALL, s: S2, t: wt(tw), travel: true };
  const g0 = toWorld9(base, [0, -214]);                              // where the travel has carried him
  const xFix = ARCH_X - (toWorld9({ ...base, t: wt(arrive) }, [0, -214])[0]);
  const me: WalkerProps = { ...base, x: xFix, still, band: t > 2.0 };
  const head = toWorld9(me, [6, -432]);
  const down = ease(t, 1.3, 1.75) * (1 - sm((t - 2.05) / 0.3)), wrap = sm((t - 1.75) / 0.25), flash = t > 2.0 ? Math.exp(-(t - 2.0) * 6) : 0;
  const top = STAND_HALL - 720, hw = ARCH_W / 2;
  const arm = (sd: 1 | -1) => {                                      // pivot under the beam, folds out flat, swings in to the head
    const pv: P = [ARCH_X + sd * (hw - 34), top + 10], tip: P = [head[0] + sd * 52 * S2, head[1] - 8], rest: P = [pv[0] + sd * 10, pv[1] + 40];
    const e: P = [lerp(rest[0], tip[0], down), lerp(rest[1], tip[1], down)], mid: P = [(pv[0] + e[0]) / 2 + sd * 40 * down, (pv[1] + e[1]) / 2];
    return <g key={sd}><path d={`M${pv} L${mid} L${e}`} stroke="#0c0e10" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${pv} L${mid} L${e}`} stroke="#4a515a" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={pv[0]} cy={pv[1]} r={13} fill="#22262b" stroke="#0c0e10" strokeWidth={4} /><circle cx={mid[0]} cy={mid[1]} r={9} fill="#22262b" stroke="#0c0e10" strokeWidth={3} />
      <path d={`M${e[0]},${e[1]} l${-sd * 14},${-10} M${e[0]},${e[1]} l${-sd * 14},${10}`} stroke="#0c0e10" strokeWidth={7} strokeLinecap="round" /></g>;
  };
  // the band carried between the two grippers until it wraps
  const tipL: P = [lerp(ARCH_X - hw + 44, head[0] - 52 * S2, down), lerp(top + 50, head[1] - 8, down)], tipR: P = [lerp(ARCH_X + hw - 44, head[0] + 52 * S2, down), lerp(top + 50, head[1] - 8, down)];
  void g0;
  return (
    <Zoom cx={ARCH_X} cy={STAND_HALL - 420} z={1.45}><SetHall f={f} id="m2" />
      <Lit id="m2p" p={me} />
      {t > 1.2 && t < 2.0 && <path d={`M${tipL} Q${(tipL[0] + tipR[0]) / 2},${tipL[1] + 26 * (1 - wrap)} ${tipR}`} stroke={RED9} strokeWidth={20 * S2} fill="none" strokeLinecap="round" opacity={1 - wrap} />}
      {[-1, 1].map((sd) => arm(sd as 1 | -1))}
      <g opacity={1}><Arch f={f + flash * 40} on={1 + flash} /></g>
      {flash > 0 && <rect width={W} height={H} fill={RED9} opacity={0.18 * flash} style={{ mixBlendMode: "screen" }} />}
      <HallLight9 f={f} /></Zoom>
  );
};

/* ---------- 3) the hero lifts his band (close) ---------- */
const BEHIND = crowd({ seed: 23, rows: 6, yFar: 1500, yNear: 1690, sFar: 0.5, sNear: 0.66, xL: () => -500, xR: () => W + 300, gap: 70, fadeFar: 0.6 });
const T3: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const stop = 0.6, tw = Math.min(t, stop + 0.3);
  const still = sm((t - stop) / 0.35);
  const base: WalkerProps = { x: 0, y: 1760, s: 0.72, t: wt(tw), travel: true, hero: true };
  const xFix = 470 - toWorld9({ ...base, t: wt(stop + 0.3) }, [0, -214])[0];
  const reachK = ease(t, 0.9, 1.35) * (1 - sm((t - 2.15) / 0.4)), up = sm((t - 1.35) / 0.4);
  const handT: P = [52 + 4 * up, -446 - 30 * up];
  const me: WalkerProps = { ...base, x: xFix, still, armF: ik9(handT, 1), armK: reachK, bandUp: up, eyes: up > 0.6 ? 1 + 0.5 * sm((t - 1.75) / 0.3) : 0 };
  const z = lerp(1.6, 2.2, sm((t - 0.4) / 2.2));
  const head = toWorld9(me, [6, -432]);
  return (
    <Zoom cx={head[0] + 20} cy={head[1] + 120} z={z}>
      <SetPlateau f={f} id="m3" />
      <HeroRimLight id="m3c" color={SPOT} dir={[0, -1]} strength={0.3} width={4} ink={3}><g style={{ filter: "blur(2px)" }}><CrowdView people={BEHIND} t0={wt(t)} travel /></g></HeroRimLight>
      <Lit id="m3h" p={me} glow={1} />
      <PlateauLight9 f={f} />
    </Zoom>
  );
};

/* ---------- 4) freeing someone + 5) gray -> white (same two people) ---------- */
const PX = 640, PY = 1740, PS = 0.74;
const pair = (t: number) => {
  const other: WalkerProps = { x: PX, y: PY, s: PS, pose: "stand" };
  const oHead = toWorld9(other, [6, -432]);
  const hero: WalkerProps = { x: PX - 150, y: PY, s: PS, pose: "stand", hero: true, eyes: 1 };
  return { other, oHead, hero };
};
const T4: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const { other, oHead, hero } = pair(t);
  // reach (0.2-0.7), grip, pull up and back (0.8-1.3), let go (1.45), the band falls to the floor (lands ~2.0)
  const reach = ease(t, 0.2, 0.7), pull = sm((t - 0.8) / 0.5), drop = t - 1.45;
  const grip: P = [oHead[0] - 30 * PS, oHead[1] - 6 * PS];
  const hand: P = [grip[0] - 80 * pull * PS, grip[1] - 70 * pull * PS + (drop > 0 ? 30 * sm(drop / 0.3) * PS : 0)];
  const tgt = toTorso9(hero, hand), armF = ik9(tgt, 1);
  const off = t > 0.8;
  let band: React.ReactNode = null;
  if (off && drop < 0) band = <LooseBand x={hand[0]} y={hand[1]} s={PS} r={20 + 30 * pull} open={pull} />;
  else if (drop >= 0) { const tl = Math.min(drop, 0.55), y = hand[1] + 2600 * tl * tl, land = drop > 0.55; band = <LooseBand x={hand[0] + 60 * tl} y={land ? PY - 6 : Math.min(PY - 6, y)} s={PS} r={land ? 2 : 20 + 300 * tl} open={land ? 1.6 : 1} />; }
  const look = sm((t - 1.6) / 0.4);
  return (
    <Zoom cx={PX - 60} cy={PY - 260} z={2.0}>
      <SetPlateau f={f} id="m4" />
      <HeroRimLight id="m4c" color={SPOT} dir={[0, -1]} strength={0.3} width={4} ink={3}><g style={{ filter: "blur(2px)" }}><CrowdView people={BEHIND} t0={wt(t)} travel /></g></HeroRimLight>
      <Lit id="m4o" p={{ ...other, band: !off, eyes: off ? 1 + 0.4 * look : 0, leanAdd: -3 * look }} />
      <Lit id="m4h" p={{ ...hero, armF, armK: reach * (1 - sm((t - 1.9) / 0.4)) }} glow={1} />
      {band}
      <PlateauLight9 f={f} />
    </Zoom>
  );
};
const T5: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const { other, hero } = pair(t);
  const k = sm((t - 0.2) / 0.55), glow = sm((t - 0.5) / 0.5);
  return (
    <Zoom cx={PX - 60} cy={PY - 260} z={2.0}>
      <SetPlateau f={f} id="m5" />
      <HeroRimLight id="m5c" color={SPOT} dir={[0, -1]} strength={0.3} width={4} ink={3}><g style={{ filter: "blur(2px)" }}><CrowdView people={BEHIND} t0={wt(t)} travel /></g></HeroRimLight>
      <LooseBand x={PX - 200} y={PY - 6} s={PS} r={2} open={1.6} />
      <Lit id="m5o" p={{ ...other, band: false, eyes: 1.4, whiteK: k, leanAdd: -3 }} glow={glow} />
      <Lit id="m5h" p={hero} glow={1} />
      <PlateauLight9 f={f} />
    </Zoom>
  );
};

/* ---------- 6) person 3: band pushed up, sees, pulls it back down, gray again, walks off the edge ---------- */
const S6 = 0.31;
const T6: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const x0 = FACE_X - 230, y = TOP_SIDE + 30;
  // 0-0.9 sees (white, eyes wide), steps back and trembles; 1.0-1.5 hand pulls the band down; 1.5-2.0 gray from the feet up;
  // 2.1 turns to the edge and walks; ~3.5 steps off; falls into the dark
  const back = sm((t - 0.2) / 0.5), pullDn = sm((t - 1.05) / 0.4), gray = sm((t - 1.5) / 0.5);
  const walkT = Math.max(0, t - 2.1), offT = 1.45, fallT = walkT - offT;
  const hero: WalkerProps = { x: x0 - 150, y, s: S6, pose: "stand", hero: true, eyes: 1 };
  let me: WalkerProps, rotK = 0;
  if (t < 2.1) {
    const reachK = ease(t, 0.9, 1.15) * (1 - sm((t - 1.6) / 0.35));
    me = { x: x0 - 30 * back * S6, y, s: S6, pose: "stand", eyes: pullDn < 0.5 ? 1.5 : 0, bandUp: 1 - pullDn, armF: ik9([52, -446 - 30 * (1 - pullDn)], 1), armK: reachK,
      whiteK: 1 - gray, sweepUp: false, leanAdd: -6 * back, tremble: t < 1.05 ? 0.8 : 0 };
  } else if (fallT < 0) {
    const still = 1 - sm(walkT / 0.25);
    me = { x: x0 - 30 * S6, y, s: S6, t: wt(walkT), travel: true, still };
  } else {
    const q: WalkerProps = { x: x0 - 30 * S6, y, s: S6, t: wt(offT), travel: true };
    const start = toWorld9(q, [0, 0]);
    rotK = sm(fallT / 0.6);
    me = { x: start[0] + 140 * fallT, y: start[1] + 2200 * fallT * fallT, s: S6, pose: fallT > 0.12 ? "fall" : "stand", rot: 70 * rotK + 120 * fallT, fade: c01(fallT / 1.1) };
  }
  const z = 3.0, follow = fallT > 0 ? sm(fallT / 0.9) : 0;
  return (
    <Zoom cx={lerp(x0 - 40, FACE_X + 130, follow)} cy={lerp(TOP_SIDE - 40, TOP_SIDE + 420, follow)} z={z}>
      <SetSide f={f} id="m6" />
      <Lit id="m6h" p={hero} glow={1} />
      <Lit id="m6p" p={me} glow={t < 2.1 ? 1 - gray : 0} />
      <SideLight9 f={f} />
    </Zoom>
  );
};

/* ---------- 7) people walk off the side of the block and tumble down its face ---------- */
const LINE = Array.from({ length: 30 }, (_, i) => { const r = rng(40 + i); return { x: -60 + i * 34 + r() * 14, row: i % 3, ph: r() }; });
const T7: React.FC<{ t: number; f: number }> = ({ t, f }) => {
  const s = 0.31;
  const people = LINE.map((L, i) => {
    const y = TOP_SIDE + 4 + L.row * 12, base: WalkerProps = { x: L.x, y, s: s * (0.95 + L.row * 0.04), t: L.ph + wt(t), travel: true, fade: 0.3 - L.row * 0.1 };
    const hip = toWorld9(base, [0, 0]);
    if (hip[0] < FACE_X - 20) return <Walker key={i} {...base} />;
    // when did he pass the lip? (search back in time)
    let te = t; for (let k = 0; k < 40; k++) { const tt = t - k * 0.05; if (toWorld9({ ...base, t: L.ph + wt(tt) }, [0, 0])[0] < FACE_X - 20) { te = tt; break; } }
    const ft = t - te, at = toWorld9({ ...base, t: L.ph + wt(te) }, [0, 0]);
    return <Walker key={i} x={at[0] + 30 + 120 * ft} y={at[1] + 2000 * ft * ft} s={base.s} pose={ft > 0.1 ? "fall" : "stand"} rot={60 * sm(ft / 0.5) + 160 * ft} fade={c01(0.3 + ft / 1.0)} fogC="#0b0d0f" />;
  });
  return <g><SetSide f={f} id="m7" />{people}<SideLight9 f={f} /></g>;
};

/* ---------- the numbered review clip ---------- */
export const D9M: { name: string; el: React.FC<{ t: number; f: number }>; sec: number }[] = [
  { name: "1 · Crowd march (a step on every beat)", el: T1, sec: 4 },
  { name: "2 · The machine ties the band", el: T2, sec: 3.6 },
  { name: "3 · He lifts his band", el: T3, sec: 3 },
  { name: "4 · Pulling a band off", el: T4, sec: 3 },
  { name: "5 · Gray to white", el: T5, sec: 1.6 },
  { name: "6 · Person 3 puts it back on", el: T6, sec: 5 },
  { name: "7 · Walking off the side", el: T7, sec: 3.5 },
];
export const D9M_FRAMES = Math.round(D9M.reduce((a, m) => a + m.sec, 0) * 60);
const Label: React.FC<{ s: string }> = ({ s }) => (
  <g><rect x={60} y={150} width={960} height={92} rx={20} fill="#000" opacity={0.55} /><text x={540} y={212} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={50} fill="#fff">{s}</text></g>
);
export const Day09Motion: React.FC<{ only?: number }> = ({ only }) => {
  const f = useCurrentFrame();
  let start = 0;
  const list = only === undefined || only < 0 ? D9M : [D9M[only]];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {list.map((m, i) => { const from = start, d = Math.round(m.sec * 60); start += d; const M = m.el;
        return <Sequence key={i} from={from} durationInFrames={d} layout="none"><AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision"><M t={(f - from) / 60} f={f} /><Label s={m.name} /></svg></AbsoluteFill></Sequence>; })}
    </AbsoluteFill>
  );
};
