// Day 4 ("FAST", the runner) background sets, in the Day 1-3 look: gradient skies/walls, ink outlines,
// perspective floors, soft light pools, vignette. 1080x1920, empty of people.
// Accent colour for this episode: BLUE only (his shoes, the bib, the finish tape: all props). Sets stay gray.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO, rng, W, H } from "./kit";
import { Baseboard, Bed, Contact, Floor, INKC, Light, NightCity, Vignette, WARM, ink } from "./day01-sets";

export const BLUE = "#2f8cff", BLUE2 = "#7db6ff", BLUE_D = "#1c5fb8";

type Pt = [number, number];
const lp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const Rain: React.FC<{ f: number; F: number; n?: number; o?: number; seed?: number }> = ({ f, F, n = 150, o = 0.35, seed = 91 }) => {
  const r = rng(seed);
  const drops = Array.from({ length: n }, () => ({ x: r() * (W + 300), y: r() * H, l: 40 + r() * 60 }));
  return (
    <g>
      <g stroke="#cdd6e0" strokeWidth={3} opacity={o}>{drops.map((q, i) => { const y = (q.y + f * 42) % H; const x = q.x - (y / H) * 240; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + q.l} />; })}</g>
      {Array.from({ length: 10 }).map((_, i) => { const k = ((f + i * 9) % 30) / 30; const rr = rng(i * 7 + seed); const x = rr() * W, y = F + 30 + rr() * 280; return <ellipse key={i} cx={x} cy={y} rx={6 + k * 22} ry={2 + k * 5} fill="none" stroke="#cdd6e0" strokeWidth={2} opacity={0.4 * (1 - k)} />; })}
    </g>
  );
};
export const Snow: React.FC<{ f: number; n?: number; o?: number; seed?: number }> = ({ f, n = 120, o = 0.8, seed = 17 }) => {
  const r = rng(seed);
  const fl = Array.from({ length: n }, () => ({ x: r() * W, y: r() * H, s: 3 + r() * 6, v: 3 + r() * 4, ph: r() * 6 }));
  return <g fill="#f2f4f6" opacity={o}>{fl.map((q, i) => { const y = (q.y + f * q.v) % H; return <circle key={i} cx={q.x + Math.sin(f * 0.05 + q.ph) * 18} cy={y} r={q.s} />; })}</g>;
};
/** Street lamp. Origin = foot. */
const Lamp: React.FC<{ x: number; y: number; h?: number; id: string; on?: number; s?: number }> = ({ x, y, h = 900, id, on = 0, s = 1 }) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-9} y={-h} width={18} height={h} fill="#3a4047" {...ink(4)} />
      <path d={`M-9,${-h + 10} Q-9,${-h - 40} 40,${-h - 40} L70,${-h - 40}`} fill="none" stroke="#3a4047" strokeWidth={14} />
      <path d={`M48,${-h - 50} L96,${-h - 50} L88,${-h - 22} L56,${-h - 22} Z`} fill="#4a5057" {...ink(4)} />
      {on > 0 && <ellipse cx={72} cy={-h - 20} rx={22} ry={6} fill="#fff3dc" />}
    </g>
    {on > 0 && <Light id={id} x={x + 72 * s} y={y - (h - 120) * s} rx={330 * s} ry={420 * s} c="#fff3dc" o={0.35 * on} />}
    <Contact x={x} y={y} w={70 * s} />
  </g>
);
/** Metal crowd barrier panel. Origin = foot-centre. */
const Barrier: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-150} width={220} height={130} fill="none" stroke="#9aa0a6" strokeWidth={10} />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={-80 + i * 27} y1={-150} x2={-80 + i * 27} y2={-20} stroke="#9aa0a6" strokeWidth={5} />)}
    <rect x={-110} y={-150} width={220} height={130} fill="none" {...ink(3)} strokeWidth={3} />
    <path d="M-100,-20 L-120,0 M-100,-20 L-80,0 M100,-20 L80,0 M100,-20 L120,0" stroke="#7a8086" strokeWidth={8} strokeLinecap="round" />
  </g>
);
/** Continuous crowd fence in perspective, foot line from near (a) to far (b), height h0 near -> h1 far. */
const Fence: React.FC<{ a: Pt; b: Pt; h0: number; h1: number; n?: number }> = ({ a, b, h0, h1, n = 26 }) => {
  const at = (t: number) => { const p = lp(a, b, t); return { x: p[0], y: p[1], h: h0 + (h1 - h0) * t }; };
  const T = Array.from({ length: n + 1 }, (_, i) => Math.pow(i / n, 0.75));
  const rail = (k: number) => T.map((t) => { const q = at(t); return `${q.x},${q.y - q.h * k}`; }).join(" ");
  const A = at(0), B = at(1);
  return (
    <g>
      <polygon points={`${A.x},${A.y - A.h} ${B.x},${B.y - B.h} ${B.x},${B.y - B.h * 0.12} ${A.x},${A.y - A.h * 0.12}`} fill="#c9cdd1" opacity={0.16} />
      {T.map((t, i) => { const q = at(t); return <line key={i} x1={q.x} y1={q.y - q.h * 0.12} x2={q.x} y2={q.y - q.h} stroke="#9aa0a6" strokeWidth={Math.max(2, 7 * (q.h / h0))} />; })}
      {[1, 0.12].map((k, i) => <polyline key={i} points={rail(k)} fill="none" stroke={INKC} strokeWidth={14} strokeLinejoin="round" />)}
      {[1, 0.12].map((k, i) => <polyline key={`b${i}`} points={rail(k)} fill="none" stroke="#b4b9be" strokeWidth={8} strokeLinejoin="round" />)}
    </g>
  );
};
/** A row of crowd silhouettes behind a barrier line, from near (a) to far (b). */
const CrowdRow: React.FC<{ a: Pt; b: Pt; n: number; s0: number; s1: number; seed: number; c?: string }> = ({ a, b, n, s0, s1, seed, c = "#5c6268" }) => {
  const r = rng(seed);
  const ps = Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return { p: lp(a, b, t), s: s0 + (s1 - s0) * t, dy: r() * 30, sh: 0.8 + r() * 0.3, cc: r() }; }).reverse();
  return (
    <g>{ps.map((q, i) => (
      <g key={i} transform={`translate(${q.p[0]} ${q.p[1] - q.dy * q.s}) scale(${q.s})`}>
        <rect x={-34} y={-300 * q.sh} width={68} height={300 * q.sh} rx={26} fill={q.cc > 0.5 ? c : "#4f555b"} {...ink(4)} />
        <circle cx={0} cy={-300 * q.sh - 34} r={36} fill={q.cc > 0.7 ? "#9aa0a6" : "#868c92"} {...ink(4)} />
        {q.cc > 0.6 && <path d={`M-30,${-300 * q.sh + 40} L-58,${-300 * q.sh - 40}`} stroke={q.cc > 0.5 ? c : "#4f555b"} strokeWidth={20} strokeLinecap="round" />}
      </g>
    ))}</g>
  );
};
/** Building wall seen in perspective (left or right side of a street receding to vp). */
const SideWall: React.FC<{ near: number; far: number; top0: number; top1: number; bot0: number; bot1: number; c: string; win: string; cols: number; rows: number; lit?: number; seed?: number }> = ({ near, far, top0, top1, bot0, bot1, c, win, cols, rows, lit = 0, seed = 3 }) => {
  const r = rng(seed);
  const P = (u: number, v: number): Pt => { const x = near + (far - near) * u; const t = top0 + (top1 - top0) * u, b = bot0 + (bot1 - bot0) * u; return [x, t + (b - t) * v]; };
  const quad = (u0: number, u1: number, v0: number, v1: number) => [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].map((p) => p.join(",")).join(" ");
  return (
    <g>
      <polygon points={quad(0, 1, 0, 1)} fill={c} {...ink(5)} />
      {Array.from({ length: cols * rows }).map((_, k) => { const i = k % cols, j = Math.floor(k / cols); const u0 = (i + 0.2) / cols, u1 = (i + 0.75) / cols, v0 = 0.06 + j * (0.78 / rows), v1 = v0 + 0.5 * (0.78 / rows); return <polygon key={k} points={quad(u0, u1, v0, v1)} fill={lit && r() < lit ? "#5a4a33" : win} {...ink(3)} />; })}
    </g>
  );
};

/* ---------- 1) The city marathon finish line (hook + ending). The road comes straight at the camera. ---------- */
export const F_FIN = 1660;
export const SetFinishLine: React.FC<{ f?: number; id?: string; clock?: string }> = ({ f = 0, id = "fn", clock = "2:58:36" }) => {
  const F = F_FIN, VP: Pt = [540, 1010];
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#8796a6"], [0.7, "#c9d0d6"], [1, "#dfe3e6"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* far city */}
      <g opacity={0.55}>{[[360, 700, 90], [450, 620, 70], [520, 760, 60], [580, 660, 90], [670, 720, 70]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={VP[1] - y + 10} fill="#9aa5b0" />)}</g>
      {/* side buildings in perspective */}
      <SideWall near={-40} far={440} top0={120} top1={760} bot0={1560} bot1={1030} c="#5c636a" win="#7d8b98" cols={4} rows={6} seed={4} />
      <SideWall near={1120} far={640} top0={180} top1={780} bot0={1560} bot1={1030} c="#545b62" win="#7d8b98" cols={4} rows={6} seed={8} />
      {/* pavements + road */}
      <polygon points={`-200,${H} 1280,${H} ${VP[0] + 70},${VP[1] + 20} ${VP[0] - 70},${VP[1] + 20}`} fill="#7a8086" />
      <polygon points={`40,${H} 1040,${H} ${VP[0] + 40},${VP[1] + 20} ${VP[0] - 40},${VP[1] + 20}`} fill="#4a5057" {...ink(4)} />
      {Array.from({ length: 9 }).map((_, i) => { const t0 = Math.pow(i / 9, 1.8), t1 = Math.pow((i + 0.45) / 9, 1.8); const y0 = VP[1] + 20 + (H - VP[1] - 20) * t0, y1 = VP[1] + 20 + (H - VP[1] - 20) * t1; const w0 = 3 + 14 * t0, w1 = 3 + 14 * t1; return <polygon key={i} points={`${540 - w0},${y0} ${540 + w0},${y0} ${540 + w1},${y1} ${540 - w1},${y1}`} fill="#d8dcdf" opacity={0.75} />; })}
      {/* crowd + barriers along both sides, receding */}
      <CrowdRow a={[110, 1530]} b={[430, 1050]} n={12} s0={0.95} s1={0.2} seed={11} />
      <CrowdRow a={[970, 1530]} b={[650, 1050]} n={12} s0={0.95} s1={0.2} seed={12} c="#646a71" />
      <Fence a={[160, 1640]} b={[470, 1040]} h0={170} h1={34} />
      <Fence a={[920, 1640]} b={[610, 1040]} h0={170} h1={34} />
      {/* finish line on the road */}
      <polygon points={`70,${F + 20} 1010,${F + 20} 1020,${F + 52} 60,${F + 52}`} fill="#f2f4f6" />
      {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={70 + i * 39.2} y={F + 20 + (i % 2) * 16} width={39.2} height={16} fill={INKC} opacity={0.85} />)}
      {/* gantry: two posts, banner, race clock */}
      {[40, 1040].map((x, i) => <g key={i}><rect x={x - 22} y={480} width={44} height={F + 30 - 480} fill="#3a4047" {...ink(5)} /><Contact x={x} y={F + 30} w={110} /></g>)}
      <rect x={20} y={470} width={1040} height={190} rx={8} fill="#2a2f34" {...ink(6)} />
      <text x={540} y={605} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={120} letterSpacing={24} fill="#f2f4f6">FINISH</text>
      <rect x={370} y={672} width={340} height={104} rx={10} fill="#16191c" {...ink(5)} />
      <text x={540} y={748} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={66} fill="#e8ecf0">{clock}</text>
      <line x1={410} y1={660} x2={410} y2={672} stroke={INKC} strokeWidth={8} /><line x1={670} y1={660} x2={670} y2={672} stroke={INKC} strokeWidth={8} />
      <Light id={`${id}sun`} x={240} y={260} rx={900} ry={900} c="#fff6e4" o={0.22} />
      <Vignette id={id} v={0.4} />
    </g>
  );
};

/* ---------- 2) His flat at night: bed, window, standing mirror, fridge ---------- */
export const F_RFLAT = 1660;
export const SetRunFlat: React.FC<{ f?: number; id?: string; dark?: number }> = ({ f = 0, id = "rf", dark = 0 }) => {
  const F = F_RFLAT;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#24282c"], [0.6, "#33383d"], [1, "#2d3236"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={i * 100 + 40} y={0} width={3} height={F} fill="#fff" opacity={0.025} />)}
      {/* window */}
      <rect x={70} y={560} width={300} height={360} fill="#10151b" />
      <NightCity x={70} y={720} w={300} h={200} seed={52} lit={0.14} />
      <rect x={70} y={560} width={300} height={360} fill="none" stroke="#4a5057" strokeWidth={14} /><line x1={220} y1={560} x2={220} y2={920} stroke="#4a5057" strokeWidth={8} />
      <rect x={56} y={920} width={328} height={18} fill="#5c6268" {...ink(4)} />
      <Bed x={250} y={F} w={380} />
      {/* small bedside table */}
      <rect x={470} y={F - 160} width={150} height={160} fill="#3a3f45" {...ink(4)} /><rect x={460} y={F - 176} width={170} height={20} fill="#4a5057" {...ink(4)} />
      {/* standing mirror */}
      <g transform={`translate(700 ${F}) rotate(-3)`}>
        <rect x={-6} y={-760} width={192} height={760} rx={14} fill="#4a5057" {...ink(5)} />
        <rect x={12} y={-740} width={156} height={700} rx={8} fill="#7d8b98" opacity={0.85} />
        <path d="M30,-720 L150,-560 M30,-600 L130,-470" stroke="#fff" strokeWidth={8} opacity={0.18} />
      </g>
      {/* fridge (flyer goes on it) */}
      <rect x={890} y={900} width={190} height={F - 900} rx={12} fill="#5c6268" {...ink(5)} />
      <line x1={890} y1={1160} x2={1080} y2={1160} stroke={INKC} strokeWidth={4} />
      <rect x={908} y={1000} width={10} height={90} rx={5} fill="#9aa0a6" /><rect x={908} y={1200} width={10} height={120} rx={5} fill="#9aa0a6" />
      {/* ceiling lamp */}
      <line x1={560} y1={0} x2={560} y2={420} stroke="#0e1012" strokeWidth={4} />
      <path d="M500,470 L620,470 L590,420 L530,420 Z" fill="#5c6268" {...ink(4)} />
      <Light id={`${id}b`} x={560} y={1000} rx={620} ry={820} c="#f3efe6" o={0.24 * (1 - dark)} />
      <Baseboard F={F} c="#2a2e32" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#3a3632" c2="#2e2b28" seam="#201e1c" />
      {dark > 0 && <rect width={W} height={H} fill="#0a0e14" opacity={0.5 * dark} />}
      <Vignette id={id} v={0.6} />
    </g>
  );
};

/* ---------- 3) Hallway by the front door: hooks, the medal wall ---------- */
export const F_HALL = 1660;
export const SetRunHallway: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rh" }) => {
  const F = F_HALL;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#4a4f55"], [0.6, "#5a6066"], [1, "#52585e"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      <rect y={F - 520} width={W} height={10} fill="#6b7178" {...ink(3)} />
      {/* medal board (medals are props) */}
      <rect x={60} y={640} width={420} height={340} rx={8} fill="#3e444a" {...ink(5)} />
      <rect x={60} y={640} width={420} height={30} fill="#2f3439" />
      {/* hook rail (old shoes hang here) */}
      <rect x={520} y={980} width={220} height={36} rx={6} fill="#6b5a4a" {...ink(4)} />
      {[560, 630, 700].map((x, i) => <path key={i} d={`M${x},1016 L${x},1052 Q${x},1072 ${x + 18},1066`} fill="none" stroke="#9aa0a6" strokeWidth={8} strokeLinecap="round" />)}
      {/* front door */}
      <rect x={770} y={640} width={270} height={F - 640} fill="#3a3f45" {...ink(6)} />
      <rect x={800} y={680} width={210} height={360} rx={6} fill="#33383d" {...ink(3)} /><rect x={800} y={1080} width={210} height={460} rx={6} fill="#33383d" {...ink(3)} />
      <circle cx={1000} cy={1180} r={14} fill="#c9cdd1" {...ink(3)} />
      <circle cx={905} cy={760} r={8} fill="#1a1d20" />
      {/* shoe mat */}
      <rect x={760} y={F - 6} width={290} height={30} rx={6} fill="#2a2e32" {...ink(3)} />
      {/* ceiling light */}
      <ellipse cx={540} cy={70} rx={90} ry={22} fill="#e8ecf0" {...ink(4)} />
      <Light id={`${id}c`} x={540} y={700} rx={700} ry={900} c="#f3efe6" o={0.24} />
      <Light id={`${id}d`} x={120} y={300} rx={500} ry={600} c="#fff6e4" o={0.1} />
      <Baseboard F={F} c="#3a3f45" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#5a4f45" c2="#4a4139" seam="#3a332c" />
      <Vignette id={id} v={0.5} />
    </g>
  );
};

/* ---------- 4) City street, side-on (he runs left/right). look: morning / rain / snow (night) / dawn ---------- */
export const F_STR = 1640;
export type StreetLook = "morning" | "rain" | "snow" | "dawn";
export const SetRunStreet: React.FC<{ f?: number; id?: string; look?: StreetLook }> = ({ f = 0, id = "rs", look = "morning" }) => {
  const F = F_STR, night = look === "snow", wet = look === "rain";
  const sky: [number, string][] = night ? [[0, "#0d1116"], [1, "#222a33"]] : wet ? [[0, "#2a3038"], [1, "#4a525a"]] : look === "dawn" ? [[0, "#6f7c8c"], [0.6, "#c8c2bd"], [1, "#e6d9cc"]] : [[0, "#8a99a9"], [1, "#d5dade"]];
  const fac = night ? "#2a3037" : wet ? "#3e444a" : "#5c636a";
  const winC = night ? "#14181c" : wet ? "#2e343a" : "#7d8b98";
  const r = rng(23);
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={sky} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {look === "dawn" && <Light id={`${id}dw`} x={820} y={1000} rx={900} ry={500} c="#ffe2c2" o={0.35} />}
      {night ? <NightCity x={0} y={300} w={W} h={420} seed={9} lit={0.1} /> : <g opacity={0.45}>{[[0, 420, 200], [190, 340, 160], [520, 380, 240], [820, 300, 260]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={600} fill={wet ? "#3a4047" : "#9aa5b0"} />)}</g>}
      {/* building row */}
      {[[-20, 640, 380], [360, 560, 360], [720, 680, 380]].map(([x, y, w], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={F - y} fill={fac} {...ink(5)} />
          {Array.from({ length: 6 }).map((_, j) => { const cx = x + 50 + (j % 2) * (w / 2), cy = y + 60 + Math.floor(j / 2) * 190; const lit = night && r() < 0.35; return <rect key={j} x={cx} y={cy} width={w / 2 - 90} height={120} fill={lit ? "#5a4a33" : winC} {...ink(3)} />; })}
          <rect x={x + w / 2 - 70} y={F - 260} width={140} height={260} fill={night ? "#1d2126" : "#3a3f45"} {...ink(4)} />
        </g>
      ))}
      {/* pavement + curb + road */}
      <Floor id={id} F={F} vp={[540, 900]} c1={night ? "#8f989f" : wet ? "#2a3038" : "#7a8086"} c2={night ? "#7d868d" : wet ? "#21262c" : "#6b7178"} seam={night ? "#6b7178" : wet ? "#181c20" : "#5c6268"} n={12} />
      <rect x={0} y={1800} width={W} height={20} fill={night ? "#d8dde2" : wet ? "#3a4047" : "#9aa0a6"} {...ink(4)} />
      <rect x={0} y={1820} width={W} height={H - 1820} fill={night ? "#1d2126" : wet ? "#15181c" : "#3a3f45"} />
      {!night && Array.from({ length: 5 }).map((_, i) => <rect key={i} x={i * 260 + 60} y={1870} width={140} height={10} fill="#d8dcdf" opacity={0.45} />)}
      {night && <g>{/* snow on ledges, the curb and the road edge */}
        {[[-20, 640, 380], [360, 560, 360], [720, 680, 380]].map(([x, y, w], i) => <rect key={i} x={x} y={y - 12} width={w} height={16} rx={8} fill="#e8ecf0" />)}
        <path d={`M0,1822 Q270,1840 540,1828 T1080,1830 L1080,1850 L0,1850 Z`} fill="#c9d0d6" opacity={0.6} />
      </g>}
      <Lamp x={300} y={1720} h={980} id={`${id}l1`} on={night ? 1 : look === "dawn" ? 0.5 : 0} />
      {wet && <g><path d={`M0,${F + 40} L${W},${F + 40} L${W},${F + 220} L0,${F + 260} Z`} fill="#8fa3b3" opacity={0.06} /><Rain f={f} F={F} /></g>}
      {night && <Snow f={f} />}
      {look === "dawn" && <rect width={W} height={H} fill="#e8b98a" opacity={0.08} />}
      {look === "morning" && <Light id={`${id}sun`} x={250} y={350} rx={900} ry={900} c="#fff6e4" o={0.22} />}
      {night && <rect width={W} height={H} fill="#0a0d12" opacity={0.18} />}
      <Vignette id={id} v={night ? 0.62 : wet ? 0.6 : 0.42} />
    </g>
  );
};

/* ---------- 5) Park path (kids on bikes pass him) ---------- */
export const F_PARK = 1640;
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#7d8a80" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16,0 L-10,-420 L10,-420 L16,0 Z" fill="#4a4440" {...ink(4)} />
    <path d="M0,-300 L-70,-380 M0,-340 L60,-420" stroke="#4a4440" strokeWidth={14} strokeLinecap="round" />
    <circle cx={-60} cy={-470} r={110} fill={c} {...ink(4)} /><circle cx={60} cy={-500} r={120} fill={c} {...ink(4)} /><circle cx={0} cy={-580} r={120} fill={c} {...ink(4)} />
    <Contact x={0} y={0} w={120} />
  </g>
);
export const SetPark: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "pk" }) => {
  const F = F_PARK;
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#93a2b1"], [1, "#dde2e5"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <g opacity={0.5}>{[80, 260, 470, 700, 900, 1060].map((x, i) => <circle key={i} cx={x} cy={1120 - (i % 2) * 40} r={150} fill="#9aa59c" />)}</g>
      <rect y={1150} width={W} height={F - 1150} fill="#7f8a80" />
      {Array.from({ length: 40 }).map((_, i) => { const r = rng(i + 70); const x = r() * W, y = 1180 + r() * (F - 1200); return <path key={i} d={`M${x},${y} l-6,-14 M${x},${y} l4,-16 M${x},${y} l10,-10`} stroke="#6f7a70" strokeWidth={3} />; })}
      <Tree x={130} y={1300} s={1.05} />
      <Tree x={870} y={1260} s={0.95} c="#76837a" />
      {/* bench */}
      <g transform="translate(540 1290)"><rect x={-130} y={-80} width={260} height={18} fill="#6b5a4a" {...ink(3)} /><rect x={-130} y={-130} width={260} height={16} fill="#6b5a4a" {...ink(3)} /><rect x={-110} y={-62} width={14} height={62} fill="#3a3f45" /><rect x={96} y={-62} width={14} height={62} fill="#3a3f45" /></g>
      {/* path */}
      <Floor id={id} F={F} vp={[540, 900]} c1="#a49a8c" c2="#938a7d" seam="#7f776c" n={10} />
      <rect y={1800} width={W} height={H - 1800} fill="#76827a" />
      <rect y={1796} width={W} height={10} fill="#6b5a4a" opacity={0.6} />
      <Light id={`${id}sun`} x={900} y={300} rx={900} ry={900} c="#fff6e4" o={0.22} />
      <Vignette id={id} v={0.42} />
    </g>
  );
};

/* ---------- 6) Hill top at sunrise, the city below ---------- */
export const F_HILL = 1520;          // ground height at the crest (x 560-1080)
export const hillY = (x: number) => (x >= 560 ? F_HILL : F_HILL + Math.pow((560 - x) / 560, 1.6) * 420);
export const SetHill: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "hl" }) => {
  const pts = Array.from({ length: 23 }, (_, i) => { const x = i * 50 - 20; return `${x},${hillY(x)}`; }).join(" ");
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#4f5c6c"], [0.45, "#9ea4ab"], [0.7, "#e7d6c4"], [1, "#f1e4d6"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <circle cx={300} cy={1150} r={90} fill="#fff4e2" />
      <Light id={`${id}sn`} x={300} y={1150} rx={800} ry={600} c="#ffe6c8" o={0.5} />
      {/* city far below */}
      <g opacity={0.7}>{Array.from({ length: 18 }).map((_, i) => { const r = rng(i + 3); const w = 40 + r() * 50, h = 60 + r() * 180; return <rect key={i} x={i * 62 - 10} y={1300 - h} width={w} height={h + 400} fill="#7b828a" />; })}</g>
      <rect y={1280} width={W} height={H - 1280} fill="#8c8f94" opacity={0.5} />
      {/* the hill */}
      <polygon points={`-20,${H} ${pts} 1100,${F_HILL} 1100,${H}`} fill="#6f7870" {...ink(5)} />
      {Array.from({ length: 36 }).map((_, i) => { const r = rng(i + 140); const x = r() * W, y = hillY(x) + 30 + r() * 300; return <path key={i} d={`M${x},${y} l-6,-14 M${x},${y} l4,-16`} stroke="#5f675f" strokeWidth={3} />; })}
      {/* dirt path up the slope */}
      <path d={`M-20,${hillY(-20) + 80} Q300,${hillY(300) + 30} 600,${F_HILL + 14} L1100,${F_HILL + 14}`} fill="none" stroke="#a49a8c" strokeWidth={34} strokeLinecap="round" opacity={0.8} />
      {/* bench-rock at the top */}
      <path d="M760,1522 Q770,1440 860,1440 Q950,1440 960,1522 Z" fill="#8a8f94" {...ink(4)} />
      <Vignette id={id} v={0.38} />
    </g>
  );
};

/* ---------- 7) His first 5K: small arch, cones, empty street. banner = 1 up .. 0 folded away ---------- */
export const F_5K = 1640;
export const Set5K: React.FC<{ f?: number; id?: string; banner?: number }> = ({ f = 0, id = "fk", banner = 1 }) => {
  const F = F_5K, sag = (1 - banner);
  return (
    <g>
      <SetRunStreet f={f} id={`${id}s`} look="dawn" />
      {/* two poles + banner */}
      {[150, 930].map((x, i) => <g key={i}><rect x={x - 12} y={600} width={24} height={F + 20 - 600} fill="#5c6268" {...ink(4)} /><Contact x={x} y={F + 20} w={70} /></g>)}
      {banner > 0.02 && <g transform={`translate(0 ${sag * 300})`}>
        <path d={`M150,620 L930,620 L930,${740 - sag * 80} Q540,${780 + sag * 160} 150,${740 - sag * 80} Z`} fill="#c9cdd1" {...ink(5)} />
        <text x={540} y={712} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={74} letterSpacing={8} fill={INKC} opacity={banner}>5K FUN RUN</text>
      </g>}
      {/* cones, paper cups, a bin */}
      {[[260, 1720], [430, 1760], [690, 1750], [860, 1715]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-26,0 L-8,-70 L8,-70 L26,0 Z" fill="#c9cdd1" {...ink(3)} /><rect x={-18} y={-44} width={36} height={12} fill="#f2f4f6" /><rect x={-34} y={-6} width={68} height={10} fill="#9aa0a6" {...ink(3)} /></g>)}
      {[[520, 1690, 20], [580, 1705, -70], [340, 1700, 80]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-10,-14 L10,-14 L7,14 L-7,14 Z" fill="#f2f4f6" {...ink(2)} /></g>)}
      <rect width={W} height={H} fill="#1a2028" opacity={0.08} />
    </g>
  );
};

/* ---------- board ---------- */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string }[] = [
  { el: (p) => <SetFinishLine {...p} />, name: "HOOK + END · marathon finish" },
  { el: (p) => <SetRunFlat {...p} />, name: "DAY 1–420 · his flat" },
  { el: (p) => <SetRunHallway {...p} />, name: "DAY 600 · 1,060 · hallway" },
  { el: (p) => <SetRunStreet {...p} look="morning" />, name: "DAY 1 · street, first run" },
  { el: (p) => <SetRunStreet {...p} look="rain" />, name: "DAY 19 · street, rain" },
  { el: (p) => <SetRunStreet {...p} look="snow" />, name: "DAY 70 · street, snow night" },
  { el: (p) => <SetRunStreet {...p} look="dawn" />, name: "DAY 750 · street, dawn" },
  { el: (p) => <SetPark {...p} />, name: "DAY 33–34 · park path" },
  { el: (p) => <SetHill {...p} />, name: "DAY 300 · hill, sunrise" },
  { el: (p) => <Set5K {...p} banner={0.35} />, name: "DAY 120 · first 5K, packing up" },
];
export const D4SB_W = 2260, D4SB_H = 1660;
export const Day04SetsBoard: React.FC = () => {
  const cw = 380, ch = 676, gx = 40;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D4SB_W} ${D4SB_H}`} width="100%" height="100%">
        <text x={gx} y={56} fontFamily={BOLD} fontWeight={800} fontSize={36} fill="#eee">Day 4 · FAST · Step 1 · background sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const col = i % 5, row = Math.floor(i / 5);
          const x = gx + col * (cw + 60), y = 110 + row * (ch + 90);
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`d4b${i}`} /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke={BLUE_D} strokeWidth={4} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={23} fill="#ddd">{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
/** One set at full size (for close-up checks). */
export const Day04SetFull: React.FC<{ i: number }> = ({ i }) => {
  const S = SETS[i];
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><S.el f={30} id={`d4f${i}`} /></svg></AbsoluteFill>;
};
export const _d4 = { WARM };
