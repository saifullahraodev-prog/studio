// Day 9 ("BLINDFOLD") background sets, v2 (owner 2026-12-21: "see the difference in the concept, adapt to it").
// The world is a huge flat stone BLOCK standing in a dark void: the crowd walks along its top, the edge is the block's
// side, people fall down its face. Night, overcast fog, dark charcoal; RED is everywhere as the system's colour
// (machine rings, wall strips, the exit gate, beacons on the far city) and later the blindfolds. The hero is the only white.
// Scale: a person at s = 1 is ~490 px tall (~1.75 m). Each set = <SetX/> (under figures) + <XLight9/> (over them):
//   hall    = three overhead spotlights (cold cones) + the machine's red rings and the red wall strip
//   exit    = the red glow of the gate slats on the left, cold overcast sky glow at the horizon
//   plateau = cold sky glow at the far horizon (ground level, the block's edge runs away on the right)
//   side    = the same sky glow from behind the city; the block face takes almost none
//   high    = a cold wash from above; the far end of the block catches the red of the city
import React from "react";
import { AbsoluteFill } from "remotion";
import { rng, W, H } from "./kit";
import { Light, Vignette, ink } from "./day01-sets";
import { HeroRimLight, MotivatedLight } from "./lighting";
import { crowd, CrowdPerson, CrowdView, Walker } from "./day09-cast";

type P = { f?: number; id?: string };
type Pt = [number, number];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
export const SPOT = "#e4ecf8", SKY9 = "#b9c4d2", RED9 = "#ff3434";

/* ---------- shared pieces ---------- */
export const Fog: React.FC<{ id: string; f: number; y0: number; y1: number; n?: number; o?: number; c?: string; seed?: number; big?: number; x0?: number; x1?: number }> = ({ id, f, y0, y1, n = 9, o = 0.22, c = "#8e99a6", seed = 9, big = 1, x0 = -300, x1 = W + 300 }) => {
  const r = rng(seed), span = x1 - x0;
  const banks = Array.from({ length: n }, () => ({ x: r() * span, y: y0 + r() * (y1 - y0), w: (260 + r() * 360) * big, h: (40 + r() * 70) * big, v: 0.15 + r() * 0.35, a: 0.5 + r() * 0.5 }));
  return (
    <g>
      <defs><filter id={`${id}fb`} x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation={34 * big} /></filter></defs>
      <g filter={`url(#${id}fb)`}>{banks.map((b, i) => <ellipse key={i} cx={x0 + ((b.x + f * b.v) % span)} cy={b.y} rx={b.w} ry={b.h} fill={c} opacity={o * b.a} />)}</g>
    </g>
  );
};
const Cone: React.FC<{ id: string; x: number; y0: number; y1: number; top?: number; bot?: number; o?: number; c?: string }> = ({ id, x, y0, y1, top = 30, bot = 300, o = 0.16, c = SPOT }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs><Grad id={`${id}cg`} stops={[[0, c, o], [0.7, c, o * 0.45], [1, c, 0]]} /><filter id={`${id}cf`} x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation={18} /></filter></defs>
    <path d={`M${x - top},${y0} L${x + top},${y0} L${x + bot},${y1} L${x - bot},${y1} Z`} fill={`url(#${id}cg)`} filter={`url(#${id}cf)`} />
    <ellipse cx={x} cy={y1 + 10} rx={bot * 0.95} ry={bot * 0.13} fill={c} opacity={o * 1.1} filter={`url(#${id}cf)`} />
  </g>
);
const Dust: React.FC<{ f: number; x0: number; x1: number; y0: number; y1: number; n?: number; seed?: number }> = ({ f, x0, x1, y0, y1, n = 40, seed = 77 }) => {
  const r = rng(seed), h = y1 - y0;
  return <g style={{ mixBlendMode: "screen" }}>{Array.from({ length: n }).map((_, i) => {
    const x = x0 + r() * (x1 - x0), y = r() * h, s = 1.4 + r() * 2.4, v = 0.2 + r() * 0.5, p = r() * 6.28;
    return <circle key={i} cx={x + 12 * Math.sin(f * 0.02 + p)} cy={y0 + ((((y - f * v) % h) + h) % h)} r={s} fill="#eef3ff" opacity={0.14 + 0.12 * Math.sin(f * 0.05 + p)} />;
  })}</g>;
};
/** a small red light with a soft glow (beacons, strips) */
export const RedDot: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 5, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 3.4} fill={RED9} opacity={0.18} /><circle cx={x} cy={y} r={r} fill={RED9} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.4} fill="#ffd2d2" opacity={0.8} /></g>
);
/** an overcast night sky: near black at the top, a cold glow band at the horizon */
const Sky: React.FC<{ id: string; hz: number }> = ({ id, hz }) => (
  <g><defs><Grad id={`${id}sk`} stops={[[0, "#08090c"], [hz * 0.55, "#1b2027"], [hz, "#4a535d"], [Math.min(1, hz + 0.02), "#2a3037"], [1, "#2a3037"]]} /></defs><rect width={W} height={H} fill={`url(#${id}sk)`} /></g>
);
/** the far city: dark towers in the fog, a few red beacons on the roofs and a scatter of dim windows */
export const FarCity: React.FC<{ y: number; h: number; seed: number; c: string; x0?: number; x1?: number; f?: number; beacons?: number; tower?: number }> = ({ y, h, seed, c, x0 = -20, x1 = W + 20, f = 0, beacons = 0.35, tower }) => {
  const r = rng(seed), out: React.ReactNode[] = [];
  for (let x = x0; x < x1;) {
    const bw = 30 + r() * 80, bh = h * (0.25 + r() * 0.75), k = out.length, blink = 0.6 + 0.4 * Math.sin(f * 0.1 + k);
    const hasB = r() < beacons;
    out.push(<g key={k}><rect x={x} y={y - bh} width={bw} height={bh + 2} fill={c} />
      {Array.from({ length: 6 }).map((_, j) => r() < 0.4 ? <rect key={j} x={x + 6 + r() * (bw - 14)} y={y - bh + 10 + r() * (bh - 20)} width={4} height={5} fill="#8d97a3" opacity={0.35} /> : null)}
      {hasB && <RedDot x={x + bw / 2} y={y - bh - 6} r={4} o={blink} />}</g>);
    x += bw + 2 + r() * 10;
  }
  return (
    <g>{out}
      {tower !== undefined && <g><rect x={tower - 34} y={y - h * 2.6} width={68} height={h * 2.6} fill={c} /><rect x={tower - 22} y={y - h * 2.6 - 60} width={44} height={60} fill={c} /><rect x={tower - 3} y={y - h * 2.6 - 130} width={6} height={70} fill={c} /><RedDot x={tower} y={y - h * 2.6 - 134} r={6} o={0.6 + 0.4 * Math.sin(f * 0.08)} />
        {Array.from({ length: 10 }).map((_, j) => <rect key={j} x={tower - 20 + (j % 2) * 26} y={y - h * 2.4 + j * 34} width={6} height={8} fill="#8d97a3" opacity={0.3} />)}</g>}
    </g>
  );
};

/* ---------- 1) THE MACHINE HALL: deep hall of floor tracks, the machine with its red rings, a red strip down the right wall ---------- */
export const F_HALL = 1320, STAND_HALL = 1640, ARCH_X = 640, ARCH_W = 250, ARCH_H = 720;
export const HALL_LAMPS = [200, ARCH_X, 980];
const VP_HALL: Pt = [560, 900];
/** the machine: a tall housing over the lane, three red rings stepping down its face, pipes, a red light bar. Arms are props. */
export const Arch: React.FC<{ f?: number; x?: number; y?: number; on?: number }> = ({ f = 0, x = ARCH_X, y = STAND_HALL, on = 1 }) => {
  const hw = ARCH_W / 2, top = y - ARCH_H, pul = (i: number) => on * (0.75 + 0.25 * Math.sin(f * 0.18 - i * 0.7));
  return (
    <g>
      {/* the housing above, a peaked tower going up into the dark */}
      <path d={`M${x - hw - 70},${top - 110} L${x - hw - 70},${top - 520} L${x},${top - 640} L${x + hw + 70},${top - 520} L${x + hw + 70},${top - 110} Z`} fill="#262b31" {...ink(6)} />
      <path d={`M${x - hw - 50},${top - 500} L${x},${top - 610} L${x + hw + 50},${top - 500}`} stroke="#3a4048" strokeWidth={8} fill="none" />
      <rect x={x - 70} y={top - 470} width={140} height={110} rx={8} fill="#1a1e22" {...ink(4)} />
      {/* the three red rings, stepping down the left face */}
      {[0, 1, 2].map((i) => { const cx = x - hw - 110 + i * 64, cy = top - 330 + i * 70, rr = 34 - i * 4;
        return <g key={i}><circle cx={cx} cy={cy} r={rr + 16} fill="#1b1e22" {...ink(4)} /><circle cx={cx} cy={cy} r={rr * 2.2} fill={RED9} opacity={0.12 * pul(i)} /><circle cx={cx} cy={cy} r={rr} fill="none" stroke={RED9} strokeWidth={11} opacity={pul(i)} /><circle cx={cx} cy={cy} r={rr * 0.35} fill="#ffd2d2" opacity={0.7 * pul(i)} /></g>; })}
      {/* pipes from the housing down beside the posts */}
      {[[-hw - 50, 14], [hw + 44, 12], [hw + 66, 8]].map(([dx, w], i) => <path key={i} d={`M${x + dx},${top - 110} L${x + dx},${top + 120} Q${x + dx},${top + 150} ${x + dx + (dx < 0 ? -30 : 30)},${top + 150} L${x + dx + (dx < 0 ? -30 : 30)},${y - 20}`} stroke="#121417" strokeWidth={w + 6} fill="none" />)}
      {[[-hw - 50, 14], [hw + 44, 12], [hw + 66, 8]].map(([dx, w], i) => <path key={`p${i}`} d={`M${x + dx},${top - 110} L${x + dx},${top + 120} Q${x + dx},${top + 150} ${x + dx + (dx < 0 ? -30 : 30)},${top + 150} L${x + dx + (dx < 0 ? -30 : 30)},${y - 20}`} stroke="#3c434b" strokeWidth={w} fill="none" />)}
      {/* posts */}
      {[-1, 1].map((sd) => <g key={sd}>
        <rect x={x + sd * hw - 30} y={top} width={60} height={ARCH_H} fill="#2c3137" {...ink(5)} />
        <rect x={x + sd * hw - 18} y={top + 20} width={10} height={ARCH_H - 40} fill="#474d54" opacity={0.7} />
        {[0.25, 0.5, 0.75].map((k) => <rect key={k} x={x + sd * hw - 30} y={top + ARCH_H * k} width={60} height={8} fill="#1a1d21" />)}
        <rect x={x + sd * hw - 46} y={y - 26} width={92} height={26} fill="#22262b" {...ink(4)} />
      </g>)}
      {/* the beam + red light bar */}
      <rect x={x - hw - 60} y={top - 120} width={ARCH_W + 120} height={120} rx={10} fill="#23272c" {...ink(6)} />
      <rect x={x - hw - 30} y={top - 66} width={ARCH_W + 60} height={34} rx={8} fill="#140a0b" {...ink(3)} />
      {Array.from({ length: 7 }).map((_, i) => { const lx = x - hw - 6 + i * ((ARCH_W + 12) / 6);
        return <g key={i}><circle cx={lx} cy={top - 49} r={11} fill={RED9} opacity={pul(i)} /><circle cx={lx - 3} cy={top - 52} r={4} fill="#ffd0d0" opacity={pul(i) * 0.8} /></g>; })}
      <rect x={x - hw + 30} y={top} width={ARCH_W - 60} height={16} fill="#121417" />
    </g>
  );
};
export const SetHall: React.FC<P> = ({ f = 0, id = "hl" }) => {
  const atY = (x: number, y: number): Pt => [VP_HALL[0] + (x - VP_HALL[0]) * (y - VP_HALL[1]) / (H - VP_HALL[1]), y];
  return (
    <g>
      <rect width={W} height={H} fill="#0b0d10" />
      <defs><Grad id={`${id}wl`} stops={[[0, "#0c0e11"], [0.6, "#171b20"], [1, "#1e2328"]]} /></defs>
      <rect y={0} width={W} height={F_HALL} fill={`url(#${id}wl)`} />
      {/* the right wall in perspective: slatted panels, the red strip running away along it */}
      <path d={`M${W},0 L${W},${H} L${VP_HALL[0] + 330},${F_HALL} L${VP_HALL[0] + 330},${360} Z`} fill="#1c2026" />
      {Array.from({ length: 16 }).map((_, i) => { const u = i / 15, x = VP_HALL[0] + 330 + (W - VP_HALL[0] - 330) * u * u; return <line key={i} x1={x} y1={360 * (1 - u * u)} x2={x} y2={F_HALL + (H - F_HALL) * u * u} stroke="#0f1215" strokeWidth={3 + 6 * u} />; })}
      {Array.from({ length: 18 }).map((_, i) => { const u = (i + 1) / 18, x = VP_HALL[0] + 330 + (W - VP_HALL[0] - 330) * u * u, yy = 760 - 420 * u * u; return <RedDot key={i} x={x} y={yy} r={3 + 6 * u * u} o={0.6 + 0.4 * Math.sin(f * 0.15 - i * 0.5)} />; })}
      {/* the far wall: rows of the line fading into the dark */}
      <rect x={0} y={760} width={VP_HALL[0] + 330} height={F_HALL - 760} fill="#13161a" opacity={0.6} />
      {/* ceiling + lamp housings */}
      <rect y={0} width={W} height={150} fill="#07080a" />
      {HALL_LAMPS.map((x) => <g key={x}><rect x={x - 6} y={150} width={12} height={40} fill="#0c0e10" /><path d={`M${x - 52},226 L${x - 34},186 L${x + 34},186 L${x + 52},226 Z`} fill="#1d2126" {...ink(4)} /></g>)}
      {/* the floor: dark, ribbed with the tracks the line moves along */}
      <defs><Grad id={`${id}fl`} stops={[[0, "#14171b"], [1, "#272c32"]]} /></defs>
      <rect y={F_HALL} width={W} height={H - F_HALL} fill={`url(#${id}fl)`} />
      {Array.from({ length: 14 }).map((_, i) => { const u = (i + 1) / 14, y = F_HALL + (H - F_HALL) * u * u; return <g key={i}><rect x={0} y={y} width={W} height={4 + 14 * u} fill="#33393f" /><rect x={0} y={y + 4 + 14 * u} width={W} height={2 + 3 * u} fill="#0b0d0f" />{Array.from({ length: 8 }).map((_, k) => <circle key={k} cx={(k + 0.5 + (i % 2) * 0.5) * (W / 8)} cy={y + 2 + 7 * u} r={1.5 + 3 * u} fill="#0a0c0e" opacity={0.8} />)}</g>; })}
      {Array.from({ length: 10 }).map((_, i) => { const x = -400 + i * 210; const [xa] = atY(x, F_HALL); return <line key={i} x1={xa} y1={F_HALL} x2={x} y2={H} stroke="#0d0f12" strokeWidth={3} opacity={0.5} />; })}
      <Arch f={f} />
      <Light id={`${id}rd`} x={ARCH_X} y={STAND_HALL + 6} rx={300} ry={70} c={RED9} o={0.3} />
      <Vignette id={id} v={0.7} />
    </g>
  );
};
export const HallLight9: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    {HALL_LAMPS.map((x, i) => <Cone key={x} id={`hc${i}`} x={x} y0={222} y1={STAND_HALL + 20} bot={x === ARCH_X ? 330 : 280} o={x === ARCH_X ? 0.18 : 0.13} />)}
    {HALL_LAMPS.map((x, i) => <MotivatedLight key={x} id={`hl${i}`} x={x} y={230} color={SPOT} core={16} pool={150} intensity={0.85} />)}
    <MotivatedLight id="hlred" x={ARCH_X - 120} y={STAND_HALL - ARCH_H - 280} color={RED9} core={0.01} pool={300} intensity={0.45} flicker={0.5 + 0.5 * Math.sin(f * 0.18)} />
    <Dust f={f} x0={60} x1={1040} y0={240} y1={STAND_HALL} n={44} />
  </g>
);

/* ---------- 2) THE EXIT: the hall's side wall on the left, its gate of red-lit slats; the block top runs off to the far city ---------- */
export const HZ_EXIT = 900, F_EXIT = 1700;
export const SetExit: React.FC<P> = ({ f = 0, id = "ex" }) => {
  const wallX = 420;                                          // where the wall meets the horizon line
  const topAt = (x: number) => 440 + (HZ_EXIT - 40 - 440) * (x / wallX), botAt = (x: number) => H + 40 - (H + 40 - HZ_EXIT - 20) * (x / wallX);
  return (
    <g>
      <Sky id={id} hz={HZ_EXIT / H} />
      <Fog id={`${id}f0`} f={f} y0={620} y1={880} n={8} o={0.2} seed={3} />
      <FarCity y={HZ_EXIT} h={190} seed={41} c="#1b2128" x0={wallX - 20} f={f} tower={560} />
      <FarCity y={HZ_EXIT + 4} h={90} seed={57} c="#252c34" x0={wallX - 20} f={f} beacons={0.2} />
      <Fog id={`${id}f1`} f={f * 1.3} y0={HZ_EXIT - 70} y1={HZ_EXIT + 30} n={10} o={0.3} seed={5} x0={200} />
      {/* the block top: flat, dark charcoal, faint seams toward the horizon */}
      <defs><Grad id={`${id}gd`} stops={[[0, "#30363d"], [0.3, "#22272d"], [1, "#121417"]]} /></defs>
      <rect y={HZ_EXIT} width={W} height={H - HZ_EXIT} fill={`url(#${id}gd)`} />
      {Array.from({ length: 12 }).map((_, i) => { const u = (i + 1) / 12; return <line key={i} x1={0} y1={HZ_EXIT + (H - HZ_EXIT) * u * u} x2={W} y2={HZ_EXIT + (H - HZ_EXIT) * u * u} stroke="#0e1013" strokeWidth={2 + 3 * u} opacity={0.5} />; })}
      {/* red light spilling from the gate onto the floor */}
      <Light id={`${id}rf`} x={240} y={1560} rx={520} ry={260} c={RED9} o={0.32} />
      {/* the wall in perspective */}
      <path d={`M-20,${topAt(-20)} L${wallX},${topAt(wallX)} L${wallX},${botAt(wallX)} L-20,${botAt(-20)} Z`} fill="#15181c" {...ink(5)} />
      <path d={`M-20,${topAt(-20) - 40} L${wallX},${topAt(wallX) - 6} L${wallX},${topAt(wallX)} L-20,${topAt(-20)} Z`} fill="#22272d" />
      {/* the red strip along the top edge */}
      {Array.from({ length: 22 }).map((_, i) => { const x = wallX - (wallX + 20) * Math.pow(i / 21, 1.3); return <RedDot key={i} x={x} y={topAt(x) + 18} r={2 + 4 * (1 - x / wallX)} o={0.6 + 0.4 * Math.sin(f * 0.15 + i * 0.4)} />; })}
      {/* the gate: tall red-lit slats */}
      {Array.from({ length: 9 }).map((_, i) => { const xa = 10 + i * 38 * (1 - i * 0.045), xb = xa + 22 * (1 - i * 0.07), t = topAt(xa) + 120, b = botAt(xa) - 40;
        return <g key={i}><rect x={xa} y={t} width={xb - xa} height={b - t} fill={RED9} opacity={0.75} /><rect x={xa + 2} y={t} width={(xb - xa) * 0.35} height={b - t} fill="#ffb0b0" opacity={0.35} /></g>; })}
      <Fog id={`${id}f2`} f={f * 0.8} y0={HZ_EXIT + 40} y1={HZ_EXIT + 240} n={8} o={0.12} seed={8} x0={300} />
      <Vignette id={id} v={0.6} />
    </g>
  );
};
export const ExitLight9: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <MotivatedLight id="exr" x={150} y={1300} color={RED9} core={0.01} pool={560} intensity={0.4} flicker={0.4 + 0.3 * Math.sin(f * 0.2)} />
    <MotivatedLight id="exs" x={760} y={HZ_EXIT - 40} color={SKY9} core={0.01} pool={520} intensity={0.2} />
  </g>
);

/* ---------- 3) THE PLATEAU: ground level on the block top; its edge runs away on the right, the void and fog beyond ---------- */
export const HZ_PLAT = 960;
export const edgeX = (y: number) => 760 + (1040 - 760) * (y - HZ_PLAT) / (H - HZ_PLAT);   // the block's right edge at height y
export const SetPlateau: React.FC<P> = ({ f = 0, id = "pl" }) => (
  <g>
    <Sky id={id} hz={HZ_PLAT / H} />
    <Fog id={`${id}f0`} f={f} y0={640} y1={940} n={8} o={0.2} seed={13} />
    <FarCity y={HZ_PLAT} h={220} seed={71} c="#1b2128" x1={760} f={f} tower={210} />
    <FarCity y={HZ_PLAT + 4} h={110} seed={73} c="#252c34" x1={760} f={f} beacons={0.2} />
    {/* the void on the right: fog at the horizon, then black */}
    <defs><Grad id={`${id}vd`} stops={[[0, "#3c444d"], [0.12, "#1a1f25"], [0.5, "#08090b"], [1, "#000"]]} /></defs>
    <path d={`M700,${HZ_PLAT - 30} L${W + 20},${HZ_PLAT - 30} L${W + 20},${H} L700,${H} Z`} fill={`url(#${id}vd)`} />
    <Fog id={`${id}fv`} f={f * 0.7} y0={HZ_PLAT - 60} y1={HZ_PLAT + 200} n={7} o={0.2} seed={15} x0={600} />
    {/* the block top */}
    <defs><Grad id={`${id}gd`} stops={[[0, "#30363d"], [0.3, "#22272d"], [1, "#121417"]]} /></defs>
    <path d={`M-20,${HZ_PLAT} L${edgeX(HZ_PLAT)},${HZ_PLAT} L${edgeX(H)},${H} L-20,${H} Z`} fill={`url(#${id}gd)`} />
    {Array.from({ length: 12 }).map((_, i) => { const u = (i + 1) / 12, y = HZ_PLAT + (H - HZ_PLAT) * u * u; return <line key={i} x1={-20} y1={y} x2={edgeX(y)} y2={y} stroke="#0e1013" strokeWidth={2 + 3 * u} opacity={0.5} />; })}
    {/* the side face of the block, just visible past the edge */}
    <path d={`M${edgeX(HZ_PLAT)},${HZ_PLAT} L${edgeX(H)},${H} L${edgeX(H) + 120},${H} L${edgeX(HZ_PLAT) + 8},${HZ_PLAT + 14} Z`} fill="#0f1114" />
    <line x1={edgeX(HZ_PLAT)} y1={HZ_PLAT} x2={edgeX(H)} y2={H} stroke="#6f7a86" strokeWidth={3} opacity={0.7} />
    <Vignette id={id} v={0.6} />
  </g>
);
export const PlateauLight9: React.FC<{ f?: number }> = () => (
  <g><MotivatedLight id="pls" x={420} y={HZ_PLAT - 40} color={SKY9} core={0.01} pool={620} intensity={0.22} /></g>
);

/* ---------- 4) THE SIDE: the block seen from the side, a flat top, a sheer face down into the dark; the city behind ---------- */
export const TOP_SIDE = 1040, FACE_X = 800;                  // the walking line on top, the block's right face
export const SetSide: React.FC<P> = ({ f = 0, id = "sd" }) => (
  <g>
    <Sky id={id} hz={0.5} />
    <Fog id={`${id}f0`} f={f} y0={760} y1={1000} n={9} o={0.22} seed={23} />
    <FarCity y={TOP_SIDE - 10} h={330} seed={81} c="#181d23" x1={FACE_X} f={f} beacons={0.45} />
    <FarCity y={TOP_SIDE - 6} h={170} seed={83} c="#22282f" x1={FACE_X} f={f} beacons={0.25} />
    <Fog id={`${id}fr`} f={f * 0.9} y0={920} y1={1160} n={7} o={0.22} seed={27} x0={FACE_X - 100} />
    {/* the void right of the block */}
    <defs><Grad id={`${id}vd`} stops={[[0, "#323a43"], [0.25, "#161a1f"], [1, "#030405"]]} /></defs>
    <rect x={FACE_X} y={980} width={W - FACE_X + 20} height={H} fill={`url(#${id}vd)`} />
    {/* the block: thin lit top, huge dark face */}
    <defs><Grad id={`${id}fc`} stops={[[0, "#22272d"], [0.35, "#15181c"], [1, "#07080a"]]} /><Grad id={`${id}rs`} stops={[[0, "#14171b"], [1, "#040506"]]} /></defs>
    <path d={`M-20,${TOP_SIDE + 34} L${FACE_X - 40},${TOP_SIDE + 34} L${FACE_X - 40},${H + 20} L-20,${H + 20} Z`} fill={`url(#${id}fc)`} />
    <path d={`M${FACE_X - 40},${TOP_SIDE + 34} L${FACE_X},${TOP_SIDE} L${FACE_X},${H + 20} L${FACE_X - 40},${H + 20} Z`} fill={`url(#${id}rs)`} />
    <path d={`M-20,${TOP_SIDE} L${FACE_X},${TOP_SIDE} L${FACE_X - 40},${TOP_SIDE + 34} L-20,${TOP_SIDE + 34} Z`} fill="#3a424b" />
    <line x1={-20} y1={TOP_SIDE} x2={FACE_X} y2={TOP_SIDE} stroke="#8592a0" strokeWidth={3} opacity={0.6} />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={-20} y1={TOP_SIDE + 160 + i * 120} x2={FACE_X - 40} y2={TOP_SIDE + 160 + i * 120} stroke="#0b0d10" strokeWidth={3} opacity={0.4} />)}
    <Fog id={`${id}fb`} f={f * 1.2} y0={1500} y1={H} n={6} o={0.1} seed={29} big={1.4} x0={FACE_X - 200} />
    <Vignette id={id} v={0.6} />
  </g>
);
export const SideLight9: React.FC<{ f?: number }> = () => (
  <g><MotivatedLight id="sds" x={520} y={920} color={SKY9} core={0.01} pool={620} intensity={0.22} /></g>
);

/* ---------- 5) THE HIGH VIEW: the whole block from far above, its top running away to the right, black void all around ---------- */
export const SetHigh: React.FC<P> = ({ f = 0, id = "hg" }) => (
  <g>
    <rect width={W} height={H} fill="#030405" />
    <Fog id={`${id}f0`} f={f} y0={60} y1={300} n={6} o={0.14} seed={33} c="#4a3a44" />
    <defs><Grad id={`${id}tp`} x2={0.5} y2={1} stops={[[0, "#3b2a33"], [0.25, "#2c2a31"], [1, "#24282e"]]} /><Grad id={`${id}sd`} stops={[[0, "#14161a"], [1, "#07080a"]]} /></defs>
    {/* top surface */}
    <path d={`M-60,70 L${W - 20},150 L640,${H + 30} L-60,${H + 30} Z`} fill={`url(#${id}tp)`} />
    {/* the side face below the right edge */}
    <path d={`M${W - 20},150 L640,${H + 30} L760,${H + 30} L${W + 20},200 Z`} fill={`url(#${id}sd)`} />
    <line x1={W - 20} y1={150} x2={640} y2={H + 30} stroke="#6f7a86" strokeWidth={3} opacity={0.5} />
    <Vignette id={id} v={0.55} />
  </g>
);
export const HighLight9: React.FC<{ f?: number }> = () => (
  <g><MotivatedLight id="hgs" x={460} y={1100} color={SKY9} core={0.01} pool={760} intensity={0.16} /><MotivatedLight id="hgr" x={420} y={120} color={RED9} core={0.01} pool={420} intensity={0.14} /></g>
);

/* ---------- the cast on each set (reference style, day09-cast.tsx) ---------- */
const FOG9 = "#262c33";
/** the hero drawn with his rim + glow */
const HeroAt: React.FC<{ x: number; y: number; s: number; t: number; band?: boolean; rim: Pt; flip?: boolean }> = ({ x, y, s, t, band = true, rim, flip }) => {
  const draw = () => <Walker x={x} y={y} s={s} t={t} hero band={band} flip={flip} />;
  return <g><ellipse cx={x + 10 * s} cy={y + 3} rx={70 * s} ry={9 * s} fill="#000" opacity={0.55} />
    <HeroRimLight id={`hero${Math.round(x)}`} color={SPOT} dir={rim} strength={0.7} width={5} ink={4}>{draw()}</HeroRimLight>
    <g style={{ mixBlendMode: "screen" }} opacity={0.55} filter="url(#d9bloom)">{draw()}</g></g>;
};
/** a crowd with one soft rim light on its whole silhouette */
const LitCrowd: React.FC<{ id: string; people: CrowdPerson[]; rim: Pt; fogC?: string }> = ({ id, people, rim, fogC = FOG9 }) => (
  <HeroRimLight id={id} color={SPOT} dir={rim} strength={0.3} width={4} ink={3}><CrowdView people={people} fogC={fogC} /></HeroRimLight>
);
const BloomDef: React.FC = () => <defs><filter id="d9bloom" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur in="SourceGraphic" stdDeviation={9} result="b1" /><feGaussianBlur in="SourceGraphic" stdDeviation={26} result="b2" /><feMerge><feMergeNode in="b2" /><feMergeNode in="b1" /></feMerge></filter></defs>;

// hall: three queues in depth, all walking right toward the machine; bands only past the machine
const HallCast: React.FC = () => {
  const far = crowd({ seed: 3, rows: 4, yFar: 1380, yNear: 1530, sFar: 0.3, sNear: 0.55, xL: () => -40, xR: () => W + 40, gap: 120, fadeFar: 0.6, bandAt: (x) => x > ARCH_X + 40 });
  const near = crowd({ seed: 4, rows: 1, yFar: STAND_HALL, yNear: STAND_HALL, sFar: 0.8, sNear: 0.8, xL: () => -40, xR: () => W + 40, gap: 170, bandAt: (x) => x > ARCH_X + 60,
    skip: (x) => Math.abs(x - (ARCH_X - 150)) < 110 || Math.abs(x - ARCH_X) < 90 });
  return <g><LitCrowd id="hlc0" people={far} rim={[0, -1]} /><LitCrowd id="hlc1" people={near} rim={[0, -1]} /><HeroAt x={ARCH_X - 150} y={STAND_HALL} s={0.8} t={0.3} band={false} rim={[0, -1]} /></g>;
};
// exit: the crowd pours out of the red gate and walks away to the right, packed
const ExitCast: React.FC = () => {
  const ppl = crowd({ seed: 7, rows: 17, yFar: HZ_EXIT + 30, yNear: F_EXIT + 60, sFar: 0.07, sNear: 0.64, xL: (y) => 380 - 300 * (y - HZ_EXIT) / (H - HZ_EXIT), xR: () => W + 40, gap: 64, skip: (x, y) => y > F_EXIT - 20 && Math.abs(x - 300) < 80 });
  return <g><LitCrowd id="exc" people={ppl} rim={[-1, -0.3]} /><HeroAt x={300} y={F_EXIT + 50} s={0.66} t={0.55} rim={[-1, -0.3]} /></g>;
};
// on the block: everyone walking right toward the edge
const PlateauCast: React.FC = () => {
  const ppl = crowd({ seed: 9, rows: 17, yFar: HZ_PLAT + 20, yNear: 1800, sFar: 0.07, sNear: 0.68, xL: () => -60, xR: (y) => edgeX(y) - 30, gap: 64, skip: (x, y) => y > 1720 && Math.abs(x - 430) < 90 });
  return <g><LitCrowd id="plc" people={ppl} rim={[0, -1]} /><HeroAt x={430} y={1790} s={0.68} t={0.2} rim={[0, -1]} /></g>;
};
// side: a packed line several deep on the thin top, walking right; a few falling down the face
const SideCast: React.FC = () => {
  const ppl = crowd({ seed: 13, rows: 4, yFar: TOP_SIDE + 2, yNear: TOP_SIDE + 30, sFar: 0.27, sNear: 0.31, xL: () => -30, xR: () => FACE_X - 30, gap: 62, fadeFar: 0.4, skip: (x, y) => y > TOP_SIDE + 22 && Math.abs(x - 80) < 40 });
  const falling = [[835, 1130, 40], [870, 1330, 95], [850, 1560, 160], [900, 1780, 230]].map(([x, y, r], i) => <Walker key={i} x={x} y={y} s={0.3} pose="fall" rot={r} fade={0.25 + i * 0.12} fogC="#0c0e10" />);
  return <g><LitCrowd id="sdc" people={ppl} rim={[0, -1]} />{falling}<HeroAt x={80} y={TOP_SIDE + 30} s={0.31} t={0.6} rim={[0, -1]} /></g>;
};
// high view: thousands of tiny heads, each with its red band
const HighCast: React.FC = () => {
  const r = rng(11), dots: React.ReactNode[] = [];
  for (let i = 0; i < 2600; i++) {
    const v = r(), y = 90 + v * (H - 60), xr = (W - 20) + (640 - (W - 20)) * (y - 150) / (H + 30 - 150), x = -40 + r() * (xr + 40), k = 0.3 + 0.9 * v;
    if (x > xr - 12) continue;
    dots.push(<g key={i}><line x1={x} y1={y} x2={x - 1} y2={y + 10 * k} stroke="#4f5763" strokeWidth={2.2 * k} /><circle cx={x} cy={y - 1} r={2.6 * k} fill="#8f97a2" /><line x1={x - 2.6 * k} y1={y - 1} x2={x + 2.6 * k} y2={y - 1} stroke={RED9} strokeWidth={1.6 * k} /></g>);
  }
  return <g>{dots}<circle cx={360} cy={1500} r={6} fill="#fff" /><circle cx={360} cy={1500} r={22} fill="#fff" opacity={0.3} /></g>;
};

/* ---------- boards ---------- */
const SETS: { el: React.FC<{ f: number; id: string; cast: boolean }>; name: string }[] = [
  { el: (p) => <g><SetHall {...p} />{p.cast && <HallCast />}<HallLight9 f={p.f} /></g>, name: "1 · The machine hall" },
  { el: (p) => <g><SetExit {...p} />{p.cast && <ExitCast />}<ExitLight9 f={p.f} /></g>, name: "2 · The exit gate" },
  { el: (p) => <g><SetPlateau {...p} />{p.cast && <PlateauCast />}<PlateauLight9 f={p.f} /></g>, name: "3 · On the block" },
  { el: (p) => <g><SetSide {...p} />{p.cast && <SideCast />}<SideLight9 f={p.f} /></g>, name: "4 · The block from the side" },
  { el: (p) => <g><SetHigh {...p} />{p.cast && <HighCast />}<HighLight9 f={p.f} /></g>, name: "5 · High view" },
];
export const Day09SetFull: React.FC<{ i: number; cast?: boolean }> = ({ i, cast = true }) => {
  const S = SETS[i];
  return <AbsoluteFill style={{ background: "#000" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision" textRendering="geometricPrecision"><BloomDef /><S.el f={30} id={`d9f${i}`} cast={cast} /></svg></AbsoluteFill>;
};
export const DAY09_SET_NAMES = SETS.map((s) => s.name);
