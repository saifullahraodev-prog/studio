// Day 6 · TREADMILL · the lane set (owner approved plan 2026-12-16).
// The 1080x1920 frame holds three stacked lanes of 640 px. Each lane: a real-scale treadmill in side view facing right
// (belt 1.5 m, deck 0.2 m high, console 1.35 m, handrails 1.0 m), a small lane label top-left and the mile badge top-right.
// Scale: a runner is a Stick at s = 0.95 (480 units = 1.75 m), so 1 m = 260 px.
import React from "react";
import { BOLD, MONO } from "./kit";

export const LANE_H = 640, LANE_W = 1080;
export const LANE_S = 0.95;                         // runner scale
export const PX_M = 274 * LANE_S;                   // pixels per metre at that scale
export const FLOOR_Y = 600;                         // floor line inside a lane
export const DECK_X0 = 250, DECK_X1 = DECK_X0 + 1.9 * PX_M;  // whole treadmill base, 1.9 m long
export const BELT_Y = FLOOR_Y - 0.2 * PX_M;         // belt surface: the runner's feet stand here
export const RUN_X = DECK_X0 + 0.42 * (DECK_X1 - DECK_X0);   // where the runner's hip sits on the belt
export const BG = "#1E2024", FLOOR = "#141418";

export type LaneLook = { name: string; color: string };
export const LANES: LaneLook[] = [
  { name: "OBSESSION", color: "#FFFFFF" },
  { name: "DISCIPLINE", color: "#b8bdc2" },
  { name: "MOTIVATION", color: "#6B7178" },
];

const FRAME = "#3a3e45", FRAME_D = "#2c2f35", BELT = "#25282d", SLAT = "#454a52", INK = "#0e0f11";

/** The treadmill. belt = metres the belt surface has travelled (the slats slide back by that much). */
export const Treadmill: React.FC<{ belt: number; front?: boolean; screen?: string; id?: string }> = ({ belt, front, screen = "#6b7178", id = "t" }) => {
  const x0 = DECK_X0, x1 = DECK_X1, top = BELT_Y, h = FLOOR_Y - BELT_Y;
  const bx0 = x0 + 30, bx1 = x1 - 60, GAP = 0.16 * PX_M, sh = ((belt * PX_M) % GAP + GAP) % GAP;
  const upX = x1 - 40, conY = FLOOR_Y - 1.35 * PX_M, railY = FLOOR_Y - 1.0 * PX_M;
  if (front) {
    // near-side handrail: drawn over the runner
    return <g>
      <path d={`M${upX - 20},${railY} L${upX - 0.62 * PX_M},${railY + 6}`} stroke="#5a6068" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${upX - 0.62 * PX_M},${railY + 6} l-4,10`} stroke="#5a6068" strokeWidth={9} strokeLinecap="round" />
    </g>;
  }
  return (
    <g>
      {/* rear feet + base */}
      <rect x={x0 + 6} y={FLOOR_Y - 8} width={26} height={8} rx={3} fill={FRAME_D} />
      <rect x={x1 - 50} y={FLOOR_Y - 8} width={30} height={8} rx={3} fill={FRAME_D} />
      {/* upright + console (front, right) */}
      <path d={`M${upX},${top + 4} L${upX + 34},${conY + 40}`} stroke={FRAME} strokeWidth={26} strokeLinecap="round" />
      <g transform={`translate(${upX + 34} ${conY + 22}) rotate(-24)`}>
        <rect x={-58} y={-26} width={116} height={52} rx={12} fill={FRAME} stroke={INK} strokeWidth={4} />
        <rect x={-40} y={-15} width={80} height={28} rx={5} fill="#16181b" />
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-32 + k * 14} y={6 - (6 + k * 3)} width={9} height={6 + k * 3} rx={1.5} fill={screen} opacity={0.75} />)}
      </g>
      {/* far-side handrail (behind the runner) */}
      <path d={`M${upX + 10},${railY - 8} L${upX - 0.6 * PX_M},${railY - 2} l-4,10`} fill="none" stroke="#2f3238" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      {/* deck */}
      <rect x={x0} y={top} width={x1 - x0} height={h - 8} rx={14} fill={FRAME} stroke={INK} strokeWidth={4} />
      {/* belt with moving slats */}
      <clipPath id={`belt-${id}`}><rect x={bx0} y={top - 2} width={bx1 - bx0} height={12} /></clipPath>
      <rect x={bx0} y={top - 2} width={bx1 - bx0} height={12} fill={BELT} />
      <g clipPath={`url(#belt-${id})`}>
        {Array.from({ length: Math.ceil((bx1 - bx0) / GAP) + 2 }).map((_, k) => {
          const x = bx0 + k * GAP - sh;
          return <rect key={k} x={x} y={top - 1} width={GAP * 0.42} height={4} fill={SLAT} />;
        })}
      </g>
      {/* rollers */}
      <circle cx={bx0} cy={top + 12} r={11} fill={FRAME_D} stroke={INK} strokeWidth={3} />
      <circle cx={bx1} cy={top + 12} r={11} fill={FRAME_D} stroke={INK} strokeWidth={3} />
      <rect x={x0 + 40} y={top + 26} width={x1 - x0 - 120} height={4} rx={2} fill="#000" opacity={0.2} />
    </g>
  );
};

/** Lane background, label and mile badge. Children = what stands on the treadmill. */
/** Lane label (top-left) + mile badge (top-right). Drawn by Lane, or on its own over a moving camera (screen-fixed). */
export const LaneUi: React.FC<{ y: number; i: number; miles: number }> = ({ y, i, miles }) => {
  const L = LANES[i];
  return (
    <g transform={`translate(0 ${y})`}>
      <text x={44} y={66} fontFamily={BOLD} fontWeight={800} fontSize={30} letterSpacing={6} fill={L.color} opacity={0.9}>{L.name}</text>
      <rect x={44} y={80} width={46} height={4} rx={2} fill={L.color} opacity={0.6} />
      <g transform="translate(1036 30)">
        <rect x={-200} y={0} width={200} height={62} rx={14} fill="#121316" stroke={L.color} strokeOpacity={0.35} strokeWidth={2} />
        <text x={-66} y={43} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={34} fill={L.color}>{miles.toFixed(1)}</text>
        <text x={-56} y={43} textAnchor="start" fontFamily={MONO} fontWeight={600} fontSize={20} fill={L.color} opacity={0.7}>MI</text>
      </g>
    </g>
  );
};
export const Lane: React.FC<{ y: number; i: number; miles: number; children?: React.ReactNode; over?: React.ReactNode; ui?: boolean; divider?: boolean }> = ({ y, i, miles, children, over, ui = true, divider = true }) => {
  const L = LANES[i];
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={0} y={0} width={LANE_W} height={LANE_H} fill={BG} />
      <rect x={0} y={FLOOR_Y} width={LANE_W} height={LANE_H - FLOOR_Y} fill={FLOOR} />
      {children}
      {ui && <LaneUi y={0} i={i} miles={miles} />}
      {over}
      {divider && i < 2 && <rect x={0} y={LANE_H - 2} width={LANE_W} height={4} fill="#2e3138" />}
    </g>
  );
};

/* ---------- set check sheet: the three lanes with the runners mid-stride (approval still) ---------- */
