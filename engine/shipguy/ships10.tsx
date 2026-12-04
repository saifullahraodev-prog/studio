// The Ship Guy: a natural trireme for the Salamis remake (owner 2026-12-03: "the ship visual need to look natural",
// then "still lacks the real feel" + "the ship animation is wiggly"). Side view, bow to the right, origin = middle of the
// waterline, length ~1000. Long, low, curved sheer; shaded hull (light along the top, dark to the waterline); planking;
// catheads at the bow; a rail with hung shields and a few armed marines (simple silhouettes, not beads); three banks of oars
// rowing at a real pace (~2 s a stroke); a steering oar; the ship sits IN the sea with a reflection, foam and a wake.
// Motion is deliberately calm: tiny slow bob, almost no roll.
import React from "react";
import { INK } from "./art";

const PAL = {
  gr: { top: "#5a4232", hull: "#2e221a", hullD: "#1c1410", trim: "#a83a28", trim2: "#e0d2b0", deck: "#7a5c3c", sh: ["#b8432f", "#2f6fb0", "#c9a23a", "#3a3430", "#4f8a5b"], mar: "#c98a3a" },
  pe: { top: "#9a7048", hull: "#6e4c2e", hullD: "#4e3420", trim: "#2a5f9a", trim2: "#e0b13a", deck: "#a8845a", sh: ["#e0b13a", "#2f6fb0", "#e8dcc0"], mar: "#e8dcc0" },
};

export const Trireme2: React.FC<{ t: number; side?: "gr" | "pe"; sea?: string; oars?: number; sail?: number; crew?: boolean; wake?: boolean; seed?: number }> = ({ t, side = "gr", sea = "#2f6f96", oars = 1, sail = 0, crew = true, wake = true, seed = 0 }) => {
  const c = PAL[side];
  const id = `t2${side}${seed}`;
  const st = Math.sin(t * 0.105 + seed); // one stroke ~2 s
  const bob = Math.sin(t * 0.03 + seed) * 1.2, roll = Math.sin(t * 0.022 + seed * 2) * 0.15;
  const tall = side === "pe";
  const top = tall ? -118 : -84;
  const sheer = `M-470 ${top - 40} Q -300 ${top + 6} 0 ${top + 14} Q 300 ${top + 10} 440 ${top - 22}`;
  const hullPath = `M-470 ${top - 40} Q -300 ${top + 6} 0 ${top + 14} Q 300 ${top + 10} 440 ${top - 22} L 470 ${top + 4} L 478 -16 L 500 6 L 470 30 Q 0 54 -430 34 Q -500 10 -500 -40 Q -500 ${top - 10} -470 ${top - 40} Z`;
  const oarX = (i: number, r: number) => -300 + i * 38 + r * 13;
  const N = 18;
  return (
    <g transform={`translate(0 ${bob}) rotate(${roll})`}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.top} /><stop offset="0.45" stopColor={c.hull} /><stop offset="1" stopColor={c.hullD} /></linearGradient>
      </defs>
      <defs><clipPath id={`${id}c`}><rect x={-760} y={-700} width={1520} height={714} /></clipPath></defs>
      {/* reflection on the water (drawn first, under everything) */}
      <path d={hullPath} transform="translate(0 28) scale(1 -0.3)" fill={c.hullD} opacity={0.2} />
      <g clipPath={`url(#${id}c)`}>
      {/* far-side oars, dark and soft behind the hull */}
      {oars > 0 && Array.from({ length: N }).map((_, i) => {
        const x = oarX(i, 0) + 10, a = 0.5 + st * 0.26;
        return <line key={`f${i}`} x1={x} y1={top + 36} x2={x - Math.sin(a) * 200} y2={30} stroke="#2a1e14" strokeWidth={4} opacity={0.5 * oars} />;
      })}
      {sail > 0 && <g opacity={sail}>
        <line x1={-20} y1={top + 10} x2={-20} y2={top - 330 * sail} stroke="#4a3220" strokeWidth={12} />
        <line x1={-180} y1={top - 320 * sail} x2={140} y2={top - 320 * sail} stroke="#4a3220" strokeWidth={9} />
        <line x1={-20} y1={top - 330 * sail} x2={-460} y2={top - 60} stroke="#3a2a1a" strokeWidth={2.5} opacity={0.7} />
        <line x1={-20} y1={top - 330 * sail} x2={440} y2={top - 30} stroke="#3a2a1a" strokeWidth={2.5} opacity={0.7} />
        <path d={`M-170 ${top - 314 * sail} Q -20 ${top - 280 * sail} 130 ${top - 314 * sail} L 118 ${top - 60} Q -20 ${top - 36} -158 ${top - 60} Z`} fill="#ece2c6" stroke={INK} strokeWidth={5} />
        <path d={`M-160 ${top - 230 * sail} Q -20 ${top - 210 * sail} 124 ${top - 230 * sail}`} stroke="#c9bb98" strokeWidth={3} fill="none" />
        {side === "gr" && <path d={`M-150 ${top - 170 * sail} L 112 ${top - 170 * sail}`} stroke={c.trim} strokeWidth={14} opacity={0.85} />}
      </g>}
      {/* the hull, shaded */}
      <path d={hullPath} fill={`url(#${id}g)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[0.3, 0.52, 0.74].map((k, i) => <path key={i} d={`M-490 ${top - 30 + (40 - top) * k * 0.8} Q 0 ${top + 22 + (40 - top) * k} 470 ${top - 12 + (40 - top) * k * 0.85}`} stroke="#000" strokeWidth={3} fill="none" opacity={0.25} />)}
      <path d={sheer} transform="translate(0 4)" stroke="#fff" strokeWidth={3} fill="none" opacity={0.18} />
      <path d={sheer} transform="translate(0 16)" stroke={c.trim} strokeWidth={11} fill="none" />
      <path d={sheer} transform="translate(0 28)" stroke={c.trim2} strokeWidth={3.5} fill="none" opacity={0.8} />
      {/* outrigger with oar ports */}
      <path d={`M-340 ${top + 2} Q 0 ${top + 22} 360 ${top + 6} L 360 ${top + 26} Q 0 ${top + 42} -340 ${top + 22} Z`} fill={c.deck} stroke={INK} strokeWidth={4} />
      {/* near-side oars: three banks, same angle, the stroke together */}
      {oars > 0 && [2, 1, 0].map((r) => Array.from({ length: N }).map((_, i) => {
        const x = oarX(i, r), y0 = top + 30 + r * 15, a = 0.5 + st * 0.28 - r * 0.03;
        const len = 200 - r * 26;
        const x2 = x - Math.sin(a) * len, y2 = y0 + Math.cos(a) * len;
        return <g key={`${r}-${i}`} opacity={oars}>
          <line x1={x} y1={y0} x2={x2} y2={Math.min(y2, 36)} stroke={r === 0 ? "#c4a070" : r === 1 ? "#9a7a52" : "#7a5c3c"} strokeWidth={r === 0 ? 5 : 4} />
          {r === 0 && <circle cx={x} cy={y0} r={3.5} fill="#140e0a" />}
        </g>;
      }))}
      {/* stern: curling fan (aphlaston) and the steering oar */}
      <path d={`M-470 ${top - 40} Q -540 ${top - 90} -510 ${top - 150} Q -480 ${top - 180} -470 ${top - 140} Q -500 ${top - 110} -470 ${top - 80}`} fill="none" stroke={c.hull} strokeWidth={20} strokeLinecap="round" />
      <path d={`M-470 ${top - 40} Q -540 ${top - 90} -510 ${top - 150} Q -480 ${top - 180} -470 ${top - 140}`} fill="none" stroke={c.top} strokeWidth={5} opacity={0.6} />
      <line x1={-430} y1={top - 6} x2={-520} y2={44} stroke="#7a5c3c" strokeWidth={9} />
      <path d="M-526 30 L -510 52 L -530 60 Z" fill="#7a5c3c" />
      {/* bow: stem post, cathead beam, painted eye, bronze ram */}
      <path d={`M440 ${top - 22} Q 470 ${top - 56} 458 ${top - 80}`} stroke={c.hull} strokeWidth={13} fill="none" strokeLinecap="round" />
      <rect x={392} y={top + 2} width={44} height={12} rx={3} fill={c.top} stroke={INK} strokeWidth={3} />
      <g transform={`translate(424 ${top + 32})`}><ellipse rx={20} ry={11} fill="#efe9dc" stroke={INK} strokeWidth={3} /><circle r={7} fill={side === "gr" ? "#2f6fb0" : "#b8432f"} /><circle r={3} fill={INK} /></g>
      <path d="M476 -14 L 566 2 L 476 18 Z" fill="#b8803a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M484 -6 L 548 2 L 484 10" fill="none" stroke="#e8b870" strokeWidth={3} />
      {/* deck: shields hung along the rail, a few marines standing (helmet, body, spear) */}
      {crew && <g>
        {Array.from({ length: tall ? 13 : 9 }).map((_, i) => { const x = -300 + i * (tall ? 48 : 70); const y = top + 6 + (x * x) / 90000 * -6; return <circle key={`s${i}`} cx={x} cy={y} r={tall ? 15 : 13} fill={c.sh[i % c.sh.length]} stroke={INK} strokeWidth={3} />; })}
        {(tall ? [-240, -120, 0, 120, 240] : [-200, -40, 120, 260]).map((x, i) => {
          const y = top + 2;
          return <g key={`m${i}`}>
            <line x1={x + 9} y1={y - 8} x2={x + 14 + (i % 2) * 6} y2={y - 92} stroke="#5a4028" strokeWidth={3} />
            <path d={`M${x - 10} ${y - 6} L ${x - 8} ${y - 36} L ${x + 8} ${y - 36} L ${x + 10} ${y - 6} Z`} fill={i % 2 ? "#a8432f" : "#d8c8a0"} stroke={INK} strokeWidth={2.5} />
            <circle cx={x} cy={y - 46} r={10} fill="#efe9dc" stroke={INK} strokeWidth={2.5} />
            <path d={`M${x - 11} ${y - 48} Q ${x} ${y - 66} ${x + 11} ${y - 48} Z`} fill={c.mar} stroke={INK} strokeWidth={2} />
          </g>;
        })}
        <g><circle cx={-440} cy={top - 50} r={9} fill="#efe9dc" stroke={INK} strokeWidth={2.5} /><path d={`M-448 ${top - 42} L -446 ${top - 18} L -432 ${top - 18} L -432 ${top - 42} Z`} fill="#d8c8a0" stroke={INK} strokeWidth={2} /></g>
      </g>}
      </g>
      <path d={`M-600 14 ${Array.from({ length: 16 }).map((_, i) => `Q ${-560 + i * 76} ${11 + Math.sin(t * 0.04 + i) * 2} ${-524 + i * 76} 14`).join(" ")}`} stroke="#e8f6fc" strokeWidth={4} fill="none" opacity={0.75} />
      {/* splashes where the blades are in the water (strongest on the pull) */}
      {oars > 0 && Array.from({ length: N }).map((_, i) => { const x = oarX(i, 0) - Math.sin(0.5 + st * 0.28) * 175; const k = Math.max(0, -st); return <ellipse key={i} cx={x} cy={16} rx={9 + k * 7} ry={2.5 + k * 2.5} fill="#e8f6fc" opacity={0.65 * oars} />; })}
      {wake && <g>
        <path d="M498 14 Q 540 0 590 14 Q 540 8 498 14 Z" fill="#e8f6fc" opacity={0.85} />
        <path d="M-480 18 Q -700 26 -920 18" stroke="#e8f6fc" strokeWidth={5} opacity={0.45} fill="none" />
        <path d="M-480 28 Q -680 42 -880 36" stroke="#e8f6fc" strokeWidth={3} opacity={0.3} fill="none" />
      </g>}
    </g>
  );
};
