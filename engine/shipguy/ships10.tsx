// The Ship Guy: a more natural trireme for the Salamis remake (owner 2026-12-03: "the ship visual need to look natural").
// Side view, bow to the right, origin = middle of the waterline, length ~1000. Curved sheer (rising to stern and bow), a curling
// stern ornament, planking, three banks of oars that dip INTO the water with splashes, a steering oar, marines on deck,
// and the ship sits IN the sea: water laps over the lower hull, foam at the waterline, a bow wave and a wake.
import React from "react";
import { INK } from "./art";

const PAL = {
  gr: { hull: "#3a2a20", hullD: "#241a14", plank: "#4e3a2c", trim: "#b8432f", trim2: "#e8dcc0", deck: "#8a6a44", sh: ["#b8432f", "#2f6fb0", "#e0b13a", "#2a2420", "#4f8a5b"] },
  pe: { hull: "#7a5634", hullD: "#5a3e24", plank: "#8e6a44", trim: "#2f6fb0", trim2: "#e0b13a", deck: "#a8845a", sh: ["#e0b13a", "#2f6fb0"] },
};

export const Trireme2: React.FC<{ t: number; side?: "gr" | "pe"; sea?: string; oars?: number; sail?: number; crew?: boolean; wake?: boolean; seed?: number }> = ({ t, side = "gr", sea = "#2f6f96", oars = 1, sail = 0, crew = true, wake = true, seed = 0 }) => {
  const c = PAL[side];
  const st = Math.sin(t * 0.35 + seed); // oar stroke
  const bob = Math.sin(t * 0.06 + seed) * 3, roll = Math.sin(t * 0.045 + seed * 2) * 0.6;
  const tall = side === "pe";
  const top = tall ? -124 : -86; // height of the side (Persian-side ships have higher decks)
  // sheer line: high at the stern, dips amidships, rises to the bow
  const sheer = `M-470 ${top - 40} Q -300 ${top + 6} 0 ${top + 14} Q 300 ${top + 10} 440 ${top - 22}`;
  const hullPath = `M-470 ${top - 40} Q -300 ${top + 6} 0 ${top + 14} Q 300 ${top + 10} 440 ${top - 22} L 470 ${top + 4} L 478 -16 L 500 6 L 470 30 Q 0 54 -430 34 Q -500 10 -500 -40 Q -500 ${top - 10} -470 ${top - 40} Z`;
  const banks = [0, 1, 2];
  return (
    <g transform={`translate(0 ${bob}) rotate(${roll})`}>
      {/* far-side oars (darker, behind the hull) */}
      {oars > 0 && Array.from({ length: 22 }).map((_, i) => {
        const x = -330 + i * 34, a = 0.5 + st * 0.28;
        return <line key={`f${i}`} x1={x} y1={top + 40} x2={x - Math.sin(a) * 210} y2={34} stroke="#3a2a1a" strokeWidth={5} opacity={0.6 * oars} />;
      })}
      {/* sail (raised for travel) */}
      {sail > 0 && <g opacity={sail}>
        <line x1={-20} y1={top + 10} x2={-20} y2={top - 330 * sail} stroke="#5a3a22" strokeWidth={12} />
        <line x1={-180} y1={top - 320 * sail} x2={140} y2={top - 320 * sail} stroke="#5a3a22" strokeWidth={9} />
        <path d={`M-170 ${top - 314 * sail} Q -20 ${top - 280 * sail} 130 ${top - 314 * sail} L 118 ${top - 60} Q -20 ${top - 30} -158 ${top - 60} Z`} fill="#efe6cc" stroke={INK} strokeWidth={5} />
        {side === "gr" && <path d={`M-150 ${top - 200 * sail} L 110 ${top - 200 * sail}`} stroke={c.trim} strokeWidth={14} opacity={0.85} />}
      </g>}
      {/* the hull */}
      <path d={hullPath} fill={c.hull} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* planking following the curve */}
      {[0.28, 0.5, 0.72].map((k, i) => <path key={i} d={`M-490 ${top - 30 + (40 - top) * k * 0.8} Q 0 ${top + 22 + (40 - top) * k} 470 ${top - 12 + (40 - top) * k * 0.85}`} stroke={c.hullD} strokeWidth={4} fill="none" opacity={0.8} />)}
      {/* wales: painted stripes along the sheer */}
      <path d={sheer} transform="translate(0 16)" stroke={c.trim} strokeWidth={12} fill="none" />
      <path d={sheer} transform="translate(0 30)" stroke={c.trim2} strokeWidth={4} fill="none" opacity={0.85} />
      {/* outrigger box for the top rowers, with oar ports */}
      <path d={`M-340 ${top + 2} Q 0 ${top + 22} 360 ${top + 6} L 360 ${top + 28} Q 0 ${top + 44} -340 ${top + 24} Z`} fill={c.deck} stroke={INK} strokeWidth={4} />
      {/* near-side oars: three banks, ends dipping into the water */}
      {oars > 0 && banks.map((r) => Array.from({ length: 16 }).map((_, i) => {
        const x = -300 + i * 42 + r * 14, y0 = top + 30 + r * 16, a = 0.5 + st * 0.3 - r * 0.04;
        const len = 190 - r * 24;
        const x2 = x - Math.sin(a) * len, y2 = y0 + Math.cos(a) * len;
        return <g key={`${r}-${i}`} opacity={oars}>
          <line x1={x} y1={y0} x2={x2} y2={Math.min(y2, 40)} stroke={r === 0 ? "#c9a06a" : "#8a6a44"} strokeWidth={r === 0 ? 6 : 4} opacity={r === 0 ? 1 : 0.55} />
          {r === 0 && <circle cx={x} cy={y0} r={4} fill="#1a120c" />}
        </g>;
      }))}
      {/* stern ornament: the curling fan (aphlaston) + steering oar */}
      <path d={`M-470 ${top - 40} Q -540 ${top - 90} -510 ${top - 150} Q -480 ${top - 180} -470 ${top - 140} Q -500 ${top - 110} -470 ${top - 80}`} fill="none" stroke={c.hull} strokeWidth={22} strokeLinecap="round" />
      <path d={`M-470 ${top - 40} Q -540 ${top - 90} -510 ${top - 150} Q -480 ${top - 180} -470 ${top - 140} Q -500 ${top - 110} -470 ${top - 80}`} fill="none" stroke={INK} strokeWidth={4} opacity={0.6} />
      <line x1={-420} y1={top - 10} x2={-520} y2={50} stroke="#8a6a3a" strokeWidth={10} />
      {/* bow: stem post, painted eye, bronze ram at the waterline */}
      <path d={`M440 ${top - 22} Q 470 ${top - 60} 456 ${top - 86}`} stroke={c.hull} strokeWidth={14} fill="none" strokeLinecap="round" />
      <g transform={`translate(420 ${top + 28})`}><ellipse rx={22} ry={12} fill="#f4f1e6" stroke={INK} strokeWidth={3} /><circle r={8} fill={side === "gr" ? "#2f6fb0" : "#b8432f"} /><circle r={3.5} fill={INK} /></g>
      <path d="M476 -14 L 566 2 L 476 18 Z" fill="#c98a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M490 -2 L 548 2" stroke="#f2c27a" strokeWidth={3} />
      {/* deck: marines and the helmsman, shields on the rail */}
      {crew && <g>
        {Array.from({ length: tall ? 10 : 6 }).map((_, i) => {
          const x = -260 + i * (tall ? 62 : 90), y = top + 4 - (Math.abs(x) < 200 ? 0 : 4);
          return <g key={i}>
            <circle cx={x} cy={y - 26} r={13} fill="#f6f5f2" stroke={INK} strokeWidth={3} />
            <path d={`M${x - 13} ${y - 30} Q ${x} ${y - 50} ${x + 13} ${y - 30} Z`} fill={tall ? "#e8dcc0" : "#c98a3a"} stroke={INK} strokeWidth={2} />
            {(i % 2 === 0 || tall) && <line x1={x + 10} y1={y - 10} x2={x + 16} y2={y - 90} stroke="#6a4a2a" strokeWidth={3} />}
            <circle cx={x} cy={y - 2} r={16} fill={c.sh[i % c.sh.length]} stroke={INK} strokeWidth={3} />
          </g>;
        })}
      </g>}
      {/* the sea laps over the lower hull */}
      <rect x={-640} y={10} width={1280} height={80} fill={sea} opacity={0.92} />
      <path d={`M-600 12 ${Array.from({ length: 16 }).map((_, i) => `Q ${-560 + i * 76} ${8 + Math.sin(t * 0.2 + i) * 4} ${-524 + i * 76} 12`).join(" ")}`} stroke="#e8f6fc" strokeWidth={5} fill="none" opacity={0.8} />
      {/* oar splashes */}
      {oars > 0 && Array.from({ length: 16 }).map((_, i) => { const x = -300 + i * 42 - Math.sin(0.5 + st * 0.3) * 170; const k = Math.max(0, -st); return <ellipse key={i} cx={x} cy={14} rx={10 + k * 8} ry={3 + k * 3} fill="#e8f6fc" opacity={0.7 * oars} />; })}
      {wake && <g>
        <path d={`M500 12 Q 560 ${-14 + Math.sin(t * 0.3) * 4} 600 12`} fill="#e8f6fc" opacity={0.85} />
        <path d="M-480 16 Q -700 24 -900 16" stroke="#e8f6fc" strokeWidth={6} opacity={0.5} fill="none" />
        <path d="M-480 26 Q -680 40 -860 34" stroke="#e8f6fc" strokeWidth={4} opacity={0.35} fill="none" />
      </g>}
      {/* the hull's darker shadow on the water */}
      <ellipse cx={0} cy={40} rx={520} ry={14} fill="#0e2a3a" opacity={0.25} />
    </g>
  );
};
