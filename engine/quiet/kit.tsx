// "Quiet" test series: flat 2D cartoon kit (characters, props, bubble, grades).
// Test look v0.1 (not approved). Everything is a pure function of props -> any frame renders as a still.
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadPlex } from "@remotion/google-fonts/IBMPlexMono";
import React from "react";

export const { fontFamily: BOLD } = loadInter("normal", { weights: ["800"], subsets: ["latin"] });
export const { fontFamily: MONO } = loadPlex("normal", { weights: ["600"], subsets: ["latin"] });

export const W = 1080, H = 1920;
export const INK = "#1c1b22";
export const C = {
  skin: "#c98d62", skinSon: "#d49a6e",
  hoodie: "#4f7a63", jeans: "#3d4a63", cardigan: "#8a6a4a", shirt: "#d8cdb8", slacks: "#4b4540",
  overall: "#4a5a70", shirtYoung: "#7b8794", boots: "#3a2f28",
  cap: "#c8372d", capFaded: "#9e4a3e",
  hairSon: "#3b2a20", hairYoung: "#1f1a17", hairDad: "#b9b4aa",
  wall: "#2f4552", wallDark: "#223440", floor: "#5b3f2e", floorDark: "#46301f", wood: "#7a5536", woodDark: "#5c3f27",
  lamp: "#ffc46b", paper: "#f4efe6", screen: "#9fd3f0",
};

export const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type P = [number, number];
const pts = (a: P[]) => a.map((p) => p.join(",")).join(" ");

/** Thick outlined stroke (limbs, rope, rails). */
export const Limb: React.FC<{ p: P[]; w: number; c: string; o?: number }> = ({ p, w, c, o = 8 }) => (
  <g>
    <polyline points={pts(p)} fill="none" stroke={INK} strokeWidth={w + o} strokeLinecap="round" strokeLinejoin="round" />
    <polyline points={pts(p)} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const ln = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const LN = ln;

export type Who = "son" | "dad" | "young" | "worker" | "worker2";
export type Expr = "neutral" | "upset" | "sad" | "tired" | "soft" | "sleep";
export type Legs = "stand" | "walk" | "sit" | "pull" | "climb";
export type Arm = [P, P]; // elbow, hand (local, shoulder at 0,-320)

const LEGS: Record<Legs, { B: P[]; F: P[] }> = {
  stand: { B: [[-6, -90], [-8, 0]], F: [[10, -90], [12, 0]] },
  walk: { B: [[-22, -92], [-52, 0]], F: [[30, -96], [44, 0]] },
  climb: { B: [[-26, -84], [-58, 10]], F: [[40, -110], [48, -24]] },
  sit: { B: [[82, -180], [80, -90]], F: [[92, -182], [96, -90]] },
  pull: { B: [[-26, -92], [-40, 0]], F: [[48, -96], [92, 0]] },
};

const OUTFIT: Record<Who, { top: string; legs: string; hair: string; skin: string; shoe: string }> = {
  son: { top: C.hoodie, legs: C.jeans, hair: C.hairSon, skin: C.skinSon, shoe: "#e9e4da" },
  dad: { top: C.cardigan, legs: C.slacks, hair: C.hairDad, skin: C.skin, shoe: "#2e2723" },
  young: { top: C.overall, legs: C.overall, hair: C.hairYoung, skin: C.skin, shoe: C.boots },
  worker: { top: "#5d6650", legs: "#444a52", hair: "#2a2420", skin: "#b07a55", shoe: C.boots },
  worker2: { top: "#6b5a4a", legs: "#3e4650", hair: "#4a3b2e", skin: "#d1a07a", shoe: C.boots },
};

const Face: React.FC<{ e: Expr; who: Who; look: P }> = ({ e, who, look }) => {
  const [lx, ly] = look;
  const E1: P = [16, -398], E2: P = [42, -397];
  const eye = (p: P) =>
    e === "sleep" ? <path d={`M${p[0] - 7},${p[1]} Q${p[0]},${p[1] + 6} ${p[0] + 7},${p[1]}`} fill="none" {...ln} strokeWidth={3.5} />
      : e === "tired" ? <g><circle cx={p[0] + lx} cy={p[1] + 1 + ly} r={5} fill={INK} /><line x1={p[0] - 8} y1={p[1] - 3} x2={p[0] + 8} y2={p[1] - 3} {...ln} strokeWidth={3.5} /></g>
        : <circle cx={p[0] + lx} cy={p[1] + ly} r={5.5} fill={INK} />;
  const brow = (p: P, side: -1 | 1) => {
    const y = p[1] - 15;
    const tilt = e === "sad" || e === "soft" ? side * 5 : e === "upset" ? -side * 6 : e === "tired" ? side * 2 : 0;
    if (e === "sleep") return null;
    return <line x1={p[0] - 9} y1={y - tilt} x2={p[0] + 9} y2={y + tilt} {...ln} strokeWidth={4} />;
  };
  const m: P = [30, -368];
  const mouth =
    e === "upset" ? <ellipse cx={m[0]} cy={m[1]} rx={8} ry={6} fill="#6b2a2a" {...ln} strokeWidth={3} />
      : e === "sad" ? <path d={`M${m[0] - 8},${m[1] + 3} Q${m[0]},${m[1] - 4} ${m[0] + 8},${m[1] + 3}`} fill="none" {...ln} strokeWidth={3.5} />
        : e === "soft" ? <path d={`M${m[0] - 9},${m[1] - 2} Q${m[0]},${m[1] + 6} ${m[0] + 9},${m[1] - 2}`} fill="none" {...ln} strokeWidth={3.5} />
          : e === "sleep" ? <circle cx={m[0]} cy={m[1]} r={4} fill="none" {...ln} strokeWidth={3} />
            : <line x1={m[0] - 7} y1={m[1]} x2={m[0] + 7} y2={m[1]} {...ln} strokeWidth={3.5} />;
  return (
    <g>
      {eye(E1)}{eye(E2)}{brow(E1, -1)}{brow(E2, 1)}{mouth}
      {who === "dad" && (
        <g fill="none" {...ln} strokeWidth={3}>
          <circle cx={E1[0]} cy={E1[1]} r={13} /><circle cx={E2[0]} cy={E2[1]} r={13} />
          <line x1={E1[0] + 13} y1={E1[1]} x2={E2[0] - 13} y2={E2[1]} /><line x1={E1[0] - 13} y1={E1[1] - 2} x2={-30} y2={-402} />
        </g>
      )}
      {(who === "dad" || who === "worker") && (
        <g fill={INK} opacity={0.35}>{[[22, -358], [32, -355], [42, -358], [14, -362], [48, -364], [27, -350], [38, -350]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6} />)}</g>
      )}
    </g>
  );
};

const HAIR = "M-50,-386 C-60,-440 -12,-462 18,-458 C54,-455 68,-426 60,-394 C48,-414 28,-420 8,-416 C-12,-412 -32,-404 -50,-386 Z";
const Hair: React.FC<{ who: Who; c: string }> = ({ who, c }) => {
  if (who === "young" || who === "worker" || who === "worker2") return <path d="M-52,-380 C-56,-410 -44,-428 -30,-432 L-26,-396 Z" fill={c} {...ln} strokeWidth={3} />;
  if (who === "dad")
    return <g><path d="M-52,-372 C-60,-420 -36,-448 -6,-452 C-2,-440 -20,-420 -24,-396 C-30,-386 -42,-378 -52,-372 Z" fill={c} {...ln} strokeWidth={3} />
      <path d="M-4,-450 C20,-456 44,-446 52,-428" fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /></g>;
  return <g><path d={HAIR} fill={c} {...ln} strokeWidth={3.5} />
    <path d="M-30,-446 L-22,-472 L-8,-452 L6,-476 L16,-456 L34,-470 L36,-448" fill={c} {...ln} strokeWidth={3.5} /></g>;
};

export const Cap: React.FC<{ c?: string }> = ({ c = C.cap }) => (
  <g>
    <path d="M-56,-400 C-62,-452 -20,-474 10,-472 C46,-470 66,-444 62,-404 Z" fill={c} {...ln} strokeWidth={4} />
    <rect x={-60} y={-414} width={126} height={26} rx={10} fill={c} {...ln} strokeWidth={4} />
    {[-40, -20, 0, 20, 40].map((x) => <line key={x} x1={x} y1={-410} x2={x} y2={-392} stroke={INK} strokeWidth={2} opacity={0.4} />)}
    <circle cx={4} cy={-476} r={10} fill={c} {...ln} strokeWidth={3.5} />
  </g>
);

export type PersonProps = {
  x: number; y: number; s?: number; flip?: boolean; who: Who; expr?: Expr; look?: P;
  legs?: Legs; lean?: number; tilt?: number; armB?: Arm; armF?: Arm;
  holdF?: React.ReactNode; holdB?: React.ReactNode; onShoulder?: React.ReactNode; cap?: boolean; accentOnly?: boolean; capColor?: string;
};
const DEF_B: Arm = [[-10, -240], [-8, -170]], DEF_F: Arm = [[10, -240], [12, -170]];

/** A person in side view facing right (flip = facing left). Local ground = 0, about 480 units tall. */
export const Person: React.FC<PersonProps> = ({ x, y, s = 1, flip, who, expr = "neutral", look = [0, 0], legs = "stand", lean = 0, tilt = 0,
  armB = DEF_B, armF = DEF_F, holdF, holdB, onShoulder, cap = who === "young", accentOnly, capColor }) => {
  const o = OUTFIT[who];
  const sit = legs === "sit";
  const L = LEGS[legs];
  const hip: P = [0, -180];
  const sh: P = [0, -318];
  const arm = (a: Arm): P[] => [sh, a[0], a[1]];
  const head = (
    <g transform={`rotate(${tilt} 6 -360)`}>
      <circle cx={6} cy={-395} r={56} fill={o.skin} {...ln} />
      <circle cx={-12} cy={-388} r={11} fill={o.skin} {...ln} strokeWidth={3} />
      <Hair who={who} c={o.hair} />
      {cap && <Cap c={capColor} />}
      <Face e={expr} who={who} look={look} />
    </g>
  );
  const capOnly = <g transform={`rotate(${tilt} 6 -360)`}><Cap c={capColor} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(0 ${sit ? 90 : 0})`}>
      {accentOnly ? (
        <g transform={`rotate(${lean} 0 -180)`}>{capOnly}</g>
      ) : (
        <>
          <Limb p={[hip, ...L.B]} w={34} c={shade(o.legs)} />
          <ellipse cx={L.B[1][0] + 14} cy={L.B[1][1] - 6} rx={26} ry={13} fill={o.shoe} {...ln} />
          <g transform={`rotate(${lean} 0 -180)`}>
            <Limb p={arm(armB)} w={26} c={shade(o.top)} />
            <circle cx={armB[1][0]} cy={armB[1][1]} r={14} fill={o.skin} {...ln} />
            {holdB}
            <rect x={-44} y={-342} width={88} height={176} rx={34} fill={o.top} {...ln} />
            {who === "dad" && <path d="M8,-338 L26,-338 L22,-200 L14,-200 Z" fill={C.shirt} {...ln} strokeWidth={3} />}
            {who === "son" && <path d="M-40,-332 C-62,-330 -64,-300 -44,-290" fill="none" {...ln} strokeWidth={4} />}
            {who === "young" && <g><rect x={-30} y={-300} width={62} height={60} rx={8} fill="none" {...ln} strokeWidth={3} /><line x1={-30} y1={-336} x2={-26} y2={-300} {...ln} strokeWidth={3} /></g>}
          </g>
          <Limb p={[hip, ...L.F]} w={34} c={o.legs} />
          <ellipse cx={L.F[1][0] + 14} cy={L.F[1][1] - 6} rx={26} ry={13} fill={o.shoe} {...ln} />
          <g transform={`rotate(${lean} 0 -180)`}>
            <rect x={-6} y={-350} width={22} height={22} fill={o.skin} {...ln} strokeWidth={3} />
            {onShoulder}
            {head}
            <Limb p={arm(armF)} w={26} c={o.top} />
            <circle cx={armF[1][0]} cy={armF[1][1]} r={14} fill={o.skin} {...ln} />
            {holdF}
          </g>
        </>
      )}
    </g>
  );
};

/** Darker version of a hex colour (for the far-side limbs). */
export function shade(hex: string, k = 0.78) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
}

/* ---------------- props ---------------- */
export const Mug: React.FC<{ x: number; y: number; s?: number; steam?: boolean }> = ({ x, y, s = 1, steam = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M18,-38 C40,-38 40,-12 18,-12" fill="none" {...ln} strokeWidth={8} />
    <path d="M18,-38 C40,-38 40,-12 18,-12" fill="none" stroke="#e8e2d6" strokeWidth={3} />
    <rect x={-22} y={-50} width={44} height={52} rx={6} fill="#e8e2d6" {...ln} />
    <rect x={-22} y={-32} width={44} height={10} fill="#c8372d" opacity={0.0} />
    {steam && [[-8, 0], [8, 6]].map(([dx, d], i) => <path key={i} d={`M${dx},-60 C${dx - 10},${-75 - d} ${dx + 10},${-88 - d} ${dx},${-104 - d}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.45} />)}
  </g>
);

export const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; tail: P; fs?: number }> = ({ x, y, w, lines, tail, fs = 50 }) => {
  const h = lines.length * fs * 1.22 + 70;
  const cx = x + w / 2;
  const bx = Math.min(Math.max(tail[0], x + 60), x + w - 60);
  return (
    <g>
      <rect x={x + 6} y={y + 10} width={w} height={h} rx={34} fill="#000" opacity={0.25} />
      <path d={`M${bx - 30},${y + h - 4} L${tail[0]},${tail[1]} L${bx + 22},${y + h - 4} Z`} fill={C.paper} {...ln} strokeWidth={5} />
      <rect x={x} y={y} width={w} height={h} rx={34} fill={C.paper} {...ln} strokeWidth={5} />
      <rect x={bx - 26} y={y + h - 10} width={44} height={12} fill={C.paper} />
      {lines.map((t, i) => (
        <text key={i} x={cx} y={y + 35 + fs + i * fs * 1.22 - 6} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={fs} fill={INK} letterSpacing={1}>{t}</text>
      ))}
    </g>
  );
};

/** Static grain + vignette over the whole frame. */
export const Finish: React.FC<{ id: string; seed?: number; v?: number }> = ({ id, seed = 7, v = 0.55 }) => {
  const r = rng(seed);
  const d = Array.from({ length: 1800 }, () => ({ x: r() * W, y: r() * H, a: 0.03 + r() * 0.05, l: r() > 0.5 }));
  return (
    <g>
      <defs>
        <radialGradient id={`${id}vig`} cx="0.5" cy="0.48" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={v} /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}vig)`} />
      {d.map((p, i) => <rect key={i} x={p.x} y={p.y} width={3} height={3} fill={p.l ? "#fff" : "#000"} opacity={p.a} />)}
    </g>
  );
};

/** Flashback grade: everything inside goes cold grey-blue. */
export const Past: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs>
      <filter id={`${id}past`} colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0.06" />
        <feComponentTransfer><feFuncR type="linear" slope="0.86" intercept="0.02" /><feFuncG type="linear" slope="0.92" intercept="0.03" /><feFuncB type="linear" slope="1.0" intercept="0.07" /></feComponentTransfer>
      </filter>
    </defs>
    <g filter={`url(#${id}past)`}>{children}</g>
  </g>
);

export const YearTag: React.FC<{ t: string }> = ({ t }) => (
  <g>
    <rect x={70} y={230} width={200} height={70} rx={6} fill="#000" opacity={0.35} />
    <text x={170} y={280} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={44} fill="#e8edf2" letterSpacing={6}>{t}</text>
  </g>
);
