// Day 1 cast: simple stickman-style people (big round head, soft dot eyes, thin outlined limbs, plain clothes).
// Same pose API and local coordinates as Fig (people.tsx): side view facing right, ground = 0, shoulder (0,-372),
// hip (0,-212), sit offset 105, arms = [elbow, hand], so shots can swap Fig -> Stick without re-staging.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, W } from "./kit";
import { LegSet, Look, tone, walk } from "./people";

const INKC = "#121416";
type Pt = [number, number];
type Arm = [Pt, Pt];
const pts = (a: Pt[]) => a.map((p) => p.join(",")).join(" ");

const LEGS: Record<"stand" | "walk" | "sit" | "lounge", LegSet> = {
  stand: { B: [[-12, -108], [-20, 0]], F: [[10, -108], [16, 0]], off: 0 },
  walk: { B: [[-18, -110], [-44, 0]], F: [[26, -112], [40, 0]], off: 0 },
  sit: { B: [[98, -214], [96, -105]], F: [[106, -214], [112, -105]], off: 105 },
  lounge: { B: [[100, -200], [140, -105]], F: [[108, -202], [156, -105]], off: 105 },
};
const SH: Pt = [0, -368], HIP: Pt = [0, -214];

/** Thin outlined limb (two segments). */
/** Ends a leg inside the shoe: pulls the last point back toward the knee so the round cap never shows under the foot. */
const tuck = (b: Pt, c: Pt, d: number): Pt => { const dx = b[0] - c[0], dy = b[1] - c[1], L = Math.hypot(dx, dy) || 1; return [c[0] + dx / L * d, c[1] + dy / L * d]; };
const Limb: React.FC<{ a: Pt; b: Pt; c: Pt; w: number; col: string; ink: number; foot?: boolean }> = ({ a, b, c: c0, w, col, ink, foot }) => {
  const c = foot ? tuck(b, c0, 22) : c0;
  return (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={pts([a, b, c])} stroke={INKC} strokeWidth={w + ink * 2} />
    <polyline points={pts([a, b, c])} stroke={col} strokeWidth={w} />
  </g>
  );
};

export type Eye = "open" | "soft" | "down" | "shut" | "wide";
export type StickProps = {
  x: number; y: number; s?: number; flip?: boolean; look: Look; legs?: "stand" | "walk" | "sit" | "lounge"; lean?: number; tilt?: number;
  armB?: Arm; armF?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; dim?: number; shadow?: boolean; legsCustom?: LegSet;
  eye?: Eye; ink?: number; worn?: boolean;
  /** Eyebrows, only drawn when set: 1 = sad/hurt (inner ends up), -1 = frustrated (inner ends down). */ brow?: number;
  /** One tear sliding down the cheek, 0..1 = its progress. */ tear?: number;
};

const HAIR: Record<string, string> = {
  short: "M-38,-438 C-40,-478 -6,-492 24,-486 C40,-482 50,-470 50,-458 C34,-468 14,-470 0,-466 C-14,-462 -26,-452 -34,-430 Z",
  messy: "M-40,-432 C-46,-470 -20,-494 8,-490 L14,-500 L22,-488 L34,-494 L36,-480 C46,-476 52,-466 50,-456 C36,-466 18,-468 2,-464 C-12,-460 -24,-448 -32,-428 Z",
  grey: "M-38,-436 C-40,-470 -14,-486 14,-484 C0,-474 -12,-462 -20,-446 C-26,-438 -32,-432 -38,-436 Z",
};

/** Shoe. worn = sole peeling off at the toe with a hole. Origin = heel bottom, pointing right. */
export const Shoe: React.FC<{ x: number; y: number; c: string; worn?: boolean; ink: number; open?: number }> = ({ x, y, c, worn, ink, open = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    {worn ? (
      <g>
        <path d={`M-10,-2 L28,-2 L44,${4 + 4 * open} Q50,${8 + 4 * open} 42,${10 + 4 * open} L-12,4 Z`} fill="#2a2d31" stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />
        <path d="M-12,-2 C-14,-20 6,-24 22,-20 C34,-16 44,-10 44,-4 L-12,-2 Z" fill={c} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />
        <circle cx={6} cy={-12} r={3.5} fill={INKC} />
        <path d="M14,-20 q6,-10 14,-6" fill="none" stroke={INKC} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    ) : (
      <path d="M-12,0 C-14,-20 6,-24 22,-20 C36,-16 46,-10 46,-2 L46,0 Z" fill={c} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />
    )}
  </g>
);

export const Stick: React.FC<StickProps> = ({ x, y, s = 1, flip, look, legs = "stand", lean = 0, tilt = 0,
  armB = [[-6, -290], [-4, -212]], armF = [[6, -290], [8, -212]], holdF, holdB, dim = 1, shadow = false, legsCustom, eye = "open", ink = 3.2, worn, brow, tear }) => {
  const L = legsCustom ?? LEGS[legs];
  const back = (c: string) => tone(c, 0.82 * dim), front = (c: string) => tone(c, dim);
  const st = { stroke: INKC, strokeWidth: ink * 2, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };
  const R = `rotate(${lean} 0 -214)`;
  const hand = (p: Pt, c: string) => <circle cx={p[0]} cy={p[1]} r={11} fill={c} {...st} />;
  const ex = 0, hy = -440;
  const eyes = () => {
    const e1: Pt = [24, hy - 4], e2: Pt = [44, hy - 2];
    const k = brow ?? 0;
    const brows = brow === undefined ? null : (
      <g stroke={INKC} strokeWidth={4.2} strokeLinecap="round" fill="none">
        <path d={`M${e1[0] - 8},${e1[1] - 15 + k * 2} L${e1[0] + 6},${e1[1] - 17 - k * 7}`} />
        <path d={`M${e2[0] - 5},${e2[1] - 17 - k * 7} L${e2[0] + 8},${e2[1] - 15 + k * 2}`} />
      </g>
    );
    const drop = tear && tear > 0 ? (() => { const ty = e1[1] + 10 + tear * 42; return (
      <path d={`M${e1[0]},${ty - 10} Q${e1[0] + 7},${ty + 2} ${e1[0]},${ty + 5} Q${e1[0] - 7},${ty + 2} ${e1[0]},${ty - 10} Z`} fill="#bfe0ff" stroke={INKC} strokeWidth={2} opacity={tear > 0.85 ? (1 - tear) / 0.15 : 1} />); })() : null;
    if (eye === "shut") return <g>{brows}<g fill="none" stroke={INKC} strokeWidth={3.5} strokeLinecap="round"><path d={`M${e1[0] - 6},${e1[1]} q6,5 12,0`} /><path d={`M${e2[0] - 5},${e2[1]} q5,5 10,0`} /></g>{drop}</g>;
    const dy = eye === "down" ? 7 : eye === "soft" ? 3 : 0, ry = eye === "wide" ? 8 : eye === "down" ? 4.5 : eye === "soft" ? 5.5 : 6.5;
    return (
      <g>
        <ellipse cx={e1[0] + ex} cy={e1[1] + dy} rx={4.6} ry={ry} fill={INKC} />
        <ellipse cx={e2[0] + ex} cy={e2[1] + dy} rx={4} ry={ry * 0.92} fill={INKC} />
        {brows}{drop}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow && legs !== "sit" && legs !== "lounge" && <ellipse cx={6} cy={2} rx={46} ry={6} fill="#000" opacity={0.25} />}
      <g transform={`translate(0 ${L.off})`}>
        {/* back leg + shoe */}
        <Limb foot a={HIP} b={L.B[0]} c={L.B[1]} w={18} col={back(look.bottom)} ink={ink} />
        <Shoe x={L.B[1][0]} y={L.B[1][1]} c={back(look.shoe)} worn={worn} ink={ink} />
        <g transform={R}>
          {/* back arm */}
          <Limb a={SH} b={armB[0]} c={armB[1]} w={15} col={back(look.top)} ink={ink} />
          {hand(armB[1], back(look.skin))}
          {holdB}
          {/* neck + body */}
          <line x1={2} y1={-372} x2={4} y2={-404} stroke={INKC} strokeWidth={14 + ink * 2} strokeLinecap="round" />
          <line x1={2} y1={-372} x2={4} y2={-404} stroke={front(look.skin)} strokeWidth={14} strokeLinecap="round" />
          <path d="M-24,-386 Q0,-396 26,-386 L24,-236 Q0,-226 -22,-236 Z" fill={front(look.top)} {...st} />
          <path d="M-22,-246 L24,-246 L24,-208 Q0,-200 -22,-208 Z" fill={front(look.bottom)} {...st} />
        </g>
        {/* front leg + shoe */}
        <Limb foot a={HIP} b={L.F[0]} c={L.F[1]} w={18} col={front(look.bottom)} ink={ink} />
        <Shoe x={L.F[1][0]} y={L.F[1][1]} c={front(look.shoe)} worn={worn} ink={ink} />
        <g transform={R}>
          {/* head */}
          <g transform={`rotate(${tilt} 4 -400)`}>
            <circle cx={4} cy={hy} r={46} fill={front(look.skin)} {...st} />
            {HAIR[look.style] && <path d={HAIR[look.style]} fill={front(look.hair)} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />}
            {eyes()}
          </g>
          {/* front arm */}
          <Limb a={SH} b={armF[0]} c={armF[1]} w={15} col={front(look.top)} ink={ink} />
          {hand(armF[1], front(look.skin))}
          {holdF}
        </g>
      </g>
    </g>
  );
};

/* ---------- character sheet ---------- */
const HERO: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };
const SON: Look = { skin: "#b8bdc2", hair: "#3e4349", style: "messy", top: "#6B7178", bottom: "#4a4f55", shoe: "#8d939a" };
export const CS_W = 2000, CS_H = 900;
export const Day01CastSheet: React.FC = () => {
  const w = walk(1.2, 0.7);
  const cell = (i: number, label: string, el: React.ReactNode) => (
    <g key={i}>
      <rect x={30 + i * 390} y={90} width={360} height={680} rx={16} fill="#2a2e33" />
      <g transform={`translate(${30 + i * 390 + 180} 720)`}>{el}</g>
      <text x={30 + i * 390 + 180} y={810} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ccc">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${CS_W} ${CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 1 cast · stickman style (Dad = white, Son = slate)</text>
        {cell(0, "Dad · standing", <Stick x={-10} y={0} s={1.2} look={HERO} />)}
        {cell(1, "Dad · walking, broken shoes", <Stick x={-20} y={0} s={1.2} look={HERO} legsCustom={w.legs} armF={w.armF} armB={w.armB} worn eye="down" />)}
        {cell(2, "Dad · tired, sitting", <Stick x={-60} y={0} s={1.2} look={HERO} legs="sit" lean={14} tilt={16} eye="shut" armF={[[60, -290], [104, -240]]} />)}
        {cell(3, "Son · head in hands", <Stick x={60} y={0} s={1.2} flip look={SON} legs="sit" lean={22} tilt={24} eye="down" armF={[[86, -316], [40, -404]]} armB={[[78, -320], [30, -412]]} />)}
        {cell(4, "Son · looking up", <Stick x={60} y={0} s={1.2} flip look={SON} legs="sit" lean={4} eye="soft" armF={[[70, -300], [124, -306]]} />)}
      </svg>
    </AbsoluteFill>
  );
};
export const _w = W;
