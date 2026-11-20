// The Ship Guy: age-of-sail kit (video #6, Bellerophon 1815). Same ink-outline HD style as ships_hd.tsx.
// Every side-view ship: local units, waterline y=0, bow to the RIGHT, design length 1000 (bowsprit reaches past it),
// scaled to `w` px. Frame-driven only (t for flags / sails / lights).
import React from "react";
import { INK } from "./art";
import { fontFamily } from "./scenes";

export const rndS = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const O = (w = 3) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const OCHRE = "#d9a441", HULLB = "#23211f", SAIL = "#f1ead6", SAIL_D = "#d9cfb4", WOOD = "#8a5a32", WOOD_D = "#6a4224";
export const GOLD = "#e0b13a", NAVY1815 = "#1f2c4c", REDCOAT = "#c0392b", FR_BLUE = "#2b4aa0";

// ------------------------------------------------------------------ flags
export type FlagKind = "uk" | "fr" | "dk" | "white" | "none";
export const Flag: React.FC<{ kind: FlagKind; x: number; y: number; w?: number; h?: number; t: number; dir?: 1 | -1 }> = ({ kind, x, y, w = 70, h = 46, t, dir = -1 }) => {
  if (kind === "none") return null;
  const id = `fl-${kind}-${Math.round(x)}-${Math.round(y)}`;
  // waving: a wavy right edge, drawn as a clip of a flat flag
  const wave = (k: number) => Math.sin(t * 0.25 + k * 3) * 4;
  const d = `M0 0 Q ${w * 0.5} ${wave(0)} ${w} ${wave(1)} L ${w} ${h + wave(1)} Q ${w * 0.5} ${h + wave(0)} 0 ${h} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {kind === "uk" && <g>
          <rect width={w} height={h + 10} fill="#c8102e" />
          <rect width={w * 0.48} height={h * 0.52} fill="#012169" />
          <path d={`M0 0 L ${w * 0.48} ${h * 0.52} M ${w * 0.48} 0 L 0 ${h * 0.52}`} stroke="#fff" strokeWidth={5} />
          <path d={`M${w * 0.24} 0 V ${h * 0.52} M0 ${h * 0.26} H ${w * 0.48}`} stroke="#fff" strokeWidth={7} />
          <path d={`M${w * 0.24} 0 V ${h * 0.52} M0 ${h * 0.26} H ${w * 0.48}`} stroke="#c8102e" strokeWidth={3.5} />
        </g>}
        {kind === "fr" && <g><rect width={w / 3} height={h + 10} fill={FR_BLUE} /><rect x={w / 3} width={w / 3} height={h + 10} fill="#fff" /><rect x={(2 * w) / 3} width={w / 3} height={h + 10} fill="#d23a33" /></g>}
        {kind === "dk" && <g><rect width={w} height={h + 10} fill="#c8102e" /><rect x={w * 0.3} width={9} height={h + 10} fill="#fff" /><rect y={h * 0.42} width={w} height={8} fill="#fff" /></g>}
        {kind === "white" && <rect width={w} height={h + 10} fill="#fbfbf6" />}
      </g>
      <path d={d} fill="none" {...O(2.5)} />
    </g>
  );
};

// ------------------------------------------------------------------ the parametric sailing ship (side view)
export type ShipKind = "74" | "120" | "frigate" | "brig" | "sloop";
export type SailShipProps = {
  w: number; t?: number; kind?: ShipKind;
  sails?: "full" | "furled" | "none"; guns?: boolean; flag?: FlagKind; night?: boolean;
  /** 0..1 per mast (aft -> fore): how far it has fallen */
  fall?: number[]; damage?: number; hulk?: boolean; faces?: number; slack?: number;
};
type MastSpec = { x: number; h: number; yard: number };
const SPEC: Record<ShipKind, { decks: number; ports: number; masts: MastSpec[]; hull: string; band: string; sheerUp: number }> = {
  "74": { decks: 2, ports: 14, hull: HULLB, band: OCHRE, sheerUp: 0, masts: [{ x: 250, h: 640, yard: 0.7 }, { x: 520, h: 820, yard: 1 }, { x: 760, h: 760, yard: 0.9 }] },
  "120": { decks: 3, ports: 15, hull: "#2a2422", band: "#b8432f", sheerUp: 60, masts: [{ x: 250, h: 700, yard: 0.75 }, { x: 520, h: 900, yard: 1.05 }, { x: 760, h: 820, yard: 0.95 }] },
  frigate: { decks: 1, ports: 13, hull: "#1e2430", band: "#e6dcc0", sheerUp: -40, masts: [{ x: 250, h: 620, yard: 0.7 }, { x: 520, h: 780, yard: 0.95 }, { x: 760, h: 720, yard: 0.85 }] },
  brig: { decks: 1, ports: 7, hull: "#23211f", band: "#e6dcc0", sheerUp: -70, masts: [{ x: 380, h: 640, yard: 0.9 }, { x: 700, h: 600, yard: 0.85 }] },
  sloop: { decks: 0, ports: 0, hull: "#5b3d22", band: "#c94a3a", sheerUp: -90, masts: [{ x: 560, h: 560, yard: 0.75 }] },
};

const Sail: React.FC<{ x: number; y1: number; y2: number; hw1: number; hw2: number; t: number; furled: boolean; id: string; seed: number }> = ({ x, y1, y2, hw1, hw2, t, furled, id, seed }) => {
  if (furled) return <path d={`M${x - hw1} ${y1 + 4} Q ${x} ${y1 + 14} ${x + hw1} ${y1 + 4}`} stroke={SAIL_D} strokeWidth={9} fill="none" strokeLinecap="round" />;
  const b = 18 + Math.sin(t * 0.06 + seed) * 4; // billow
  const d = `M${x - hw1} ${y1} L ${x + hw1} ${y1} Q ${x + hw2 + b * 0.4} ${(y1 + y2) / 2} ${x + hw2} ${y2} Q ${x} ${y2 + b} ${x - hw2} ${y2} Q ${x - hw2 - b * 0.4} ${(y1 + y2) / 2} ${x - hw1} ${y1} Z`;
  return (
    <g>
      <path d={d} fill={`url(#${id})`} {...O(2.5)} />
      {[-0.5, 0, 0.5].map((k) => <path key={k} d={`M${x + hw1 * k} ${y1 + 3} Q ${x + hw1 * k * 1.06} ${(y1 + y2) / 2} ${x + hw2 * k} ${y2 + b * 0.6}`} stroke="#b9ad8e" strokeWidth={1.4} fill="none" opacity={0.7} />)}
      <path d={`M${x - hw1 + 4} ${y1 + (y2 - y1) * 0.3} Q ${x} ${y1 + (y2 - y1) * 0.3 + 6} ${x + hw1 - 4} ${y1 + (y2 - y1) * 0.3}`} stroke="#b9ad8e" strokeWidth={1.2} fill="none" opacity={0.6} />
    </g>
  );
};

export const SailShip: React.FC<SailShipProps> = ({ w, t = 0, kind = "74", sails = "full", guns = false, flag = "uk", night = false, fall = [], damage = 0, hulk = false, faces = 0, slack = 0 }) => {
  const S = SPEC[kind];
  const sid = `ss${kind}${sails}${hulk ? "h" : ""}${Math.round(w)}`;
  const deckY = -150 - S.sheerUp;
  const sternTop = deckY - 85, bowTop = deckY - 20;
  const keel = 60;
  const hull = `M30 ${sternTop} L 62 40 Q 72 ${keel} 112 ${keel} L 890 ${keel} Q 950 ${keel - 5} 975 -60 Q 986 ${(bowTop - 60) / 2} 990 ${bowTop} L 940 ${bowTop - 2} Q 620 ${deckY + 18} 320 ${deckY - 6} Q 130 ${deckY - 30} 30 ${sternTop} Z`;
  const portRows = S.decks === 0 ? [] : Array.from({ length: S.decks }).map((_, i) => -38 - i * (S.decks === 3 ? 44 : 56));
  const portY = (row: number) => portRows[row];
  const sternX = 34;
  return (
    <g transform={`scale(${w / 1000})`}>
      <defs>
        <linearGradient id={`${sid}-sail`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={SAIL_D} /><stop offset="0.45" stopColor={SAIL} /><stop offset="1" stopColor="#e6dcc1" /></linearGradient>
        <linearGradient id={`${sid}-hull`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a332c" /><stop offset="0.5" stopColor={S.hull} /><stop offset="1" stopColor="#141210" /></linearGradient>
        <clipPath id={`${sid}-hc`}><path d={hull} /></clipPath>
      </defs>
      {/* bowsprit + jib boom */}
      {!hulk && kind !== "sloop" && <line x1={950} y1={bowTop - 4} x2={1190} y2={bowTop - 150} stroke={WOOD_D} strokeWidth={14} strokeLinecap="round" />}
      {kind === "sloop" && <line x1={960} y1={bowTop} x2={1110} y2={bowTop - 40} stroke={WOOD_D} strokeWidth={10} strokeLinecap="round" />}
      {/* masts, yards, sails, rigging (drawn behind the hull) */}
      {!hulk && S.masts.map((m, i) => {
        const k = Math.min(1, Math.max(0, fall[i] ?? 0));
        if (k >= 1) return <g key={i}><rect x={m.x - 9} y={deckY - 40} width={18} height={40} fill={WOOD} {...O(2.5)} /><path d={`M${m.x - 9} ${deckY - 40} l 6 -10 l 5 8 l 7 -12 l 0 14`} fill={WOOD} {...O(2)} /></g>;
        const top = deckY - m.h * (1 - slack * 0.0);
        const lv = [0.36, 0.64, 0.86].map((q) => deckY - m.h * q);
        const hw = [150, 120, 80].map((v) => v * m.yard * (kind === "brig" ? 0.9 : kind === "sloop" ? 0.9 : 1));
        const furled = sails !== "full";
        return (
          <g key={i} transform={k > 0 ? `rotate(${k * 78 * (i % 2 ? 1 : -1)} ${m.x} ${deckY}) translate(0 ${k * k * 120})` : undefined} opacity={1 - Math.max(0, k - 0.7) * 2}>
            {/* shrouds */}
            {[-1, 1].map((sd) => <g key={sd} opacity={0.55}>{[0, 1, 2, 3].map((j) => <line key={j} x1={m.x + sd * (34 + j * 9)} y1={deckY + 6} x2={m.x + sd * 6} y2={lv[1] + 10} stroke={INK} strokeWidth={1.4} />)}</g>)}
            <path d={`M${m.x - 10} ${deckY} L ${m.x - 6} ${top} L ${m.x + 6} ${top} L ${m.x + 10} ${deckY} Z`} fill={WOOD} {...O(2.5)} />
            {[lv[0] + 16, lv[1] + 12].map((y, j) => <rect key={j} x={m.x - 26} y={y} width={52} height={7} fill={WOOD_D} {...O(1.5)} />)}
            {kind !== "sloop" && sails !== "none" && [0, 1, 2].map((j) => {
              const y1 = lv[j], y2 = j === 0 ? deckY - 30 : lv[j - 1] - 2;
              return <g key={j}>
                <line x1={m.x - hw[j] - 8} y1={y1} x2={m.x + hw[j] + 8} y2={y1} stroke={WOOD_D} strokeWidth={6} strokeLinecap="round" />
                <Sail x={m.x} y1={y1} y2={y2} hw1={hw[j]} hw2={j === 0 ? hw[j] * 1.08 : hw[j - 1] * 0.96} t={t} furled={furled} id={`${sid}-sail`} seed={i * 3 + j} />
              </g>;
            })}
            {kind === "sloop" && sails !== "none" && (furled
              ? <line x1={m.x} y1={deckY - 30} x2={m.x - 300} y2={deckY - 24} stroke={SAIL_D} strokeWidth={10} strokeLinecap="round" />
              : <path d={`M${m.x - 4} ${top + 20} L ${m.x - 4} ${deckY - 26} L ${m.x - 300} ${deckY - 24} Q ${m.x - 150} ${(top + deckY) / 2} ${m.x - 4} ${top + 20} Z`} fill={`url(#${sid}-sail)`} {...O(2.5)} />)}
            {/* spanker on the aftmost mast */}
            {i === 0 && kind !== "sloop" && sails === "full" && <path d={`M${m.x - 6} ${lv[0] + 20} L ${m.x - 6} ${deckY - 20} L ${m.x - 180} ${deckY - 30} L ${m.x - 150} ${lv[0] + 40} Z`} fill={`url(#${sid}-sail)`} {...O(2.5)} />}
            <circle cx={m.x} cy={top - 4} r={5} fill={WOOD_D} />
          </g>
        );
      })}
      {/* stays + jibs */}
      {!hulk && kind !== "sloop" && (fall[S.masts.length - 1] ?? 0) === 0 && (() => {
        const f = S.masts[S.masts.length - 1], fTop = deckY - f.h * 0.86;
        return <g>
          <line x1={f.x} y1={fTop} x2={1150} y2={bowTop - 128} stroke={INK} strokeWidth={1.6} opacity={0.7} />
          {S.masts.slice(0, -1).map((m, i) => <line key={i} x1={m.x} y1={deckY - m.h * 0.86} x2={S.masts[i + 1].x} y2={deckY - 20} stroke={INK} strokeWidth={1.4} opacity={0.55} />)}
          {sails === "full" && <path d={`M${f.x + 8} ${deckY - f.h * 0.6} L 1120 ${bowTop - 110} L ${f.x + 60} ${deckY - 26} Z`} fill={`url(#${sid}-sail)`} {...O(2.5)} />}
          {sails === "full" && <path d={`M${f.x + 6} ${fTop + 10} L 1170 ${bowTop - 140} L ${f.x + 120} ${deckY - f.h * 0.45} Z`} fill={`url(#${sid}-sail)`} {...O(2.5)} />}
        </g>;
      })()}
      {/* hull */}
      <path d={hull} fill={`url(#${sid}-hull)`} />
      <g clipPath={`url(#${sid}-hc)`}>
        {portRows.map((y, r) => <rect key={r} x={0} y={y - 18} width={1000} height={34} fill={S.band} />)}
        {portRows.map((y, r) => <line key={`l${r}`} x1={0} y1={y + 16} x2={1000} y2={y + 16} stroke="#000" strokeOpacity={0.25} strokeWidth={2} />)}
        {/* planks */}
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={-10 - i * 18} x2={1000} y2={-14 - i * 18} stroke="#000" strokeOpacity={0.12} strokeWidth={1.2} />)}
        {/* copper bottom */}
        <rect x={0} y={4} width={1000} height={keel} fill="#b87a3e" />
        {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={i * 26} y1={4} x2={i * 26} y2={keel} stroke="#8e5a2a" strokeWidth={1} opacity={0.6} />)}
        <rect x={0} y={deckY - 30} width={1000} height={10} fill="#fff" opacity={0.08} />
        {damage > 0 && Array.from({ length: Math.round(damage * 14) }).map((_, i) => <g key={i}><circle cx={140 + rndS(i) * 760} cy={-30 - rndS(i + 9) * 90} r={7 + rndS(i + 3) * 8} fill="#0d0b0a" /><path d={`M${140 + rndS(i) * 760 - 10} ${-30 - rndS(i + 9) * 90} l 20 -6`} stroke="#c9b48a" strokeWidth={2} /></g>)}
      </g>
      {/* gun ports */}
      {portRows.map((y, r) => {
        const n = S.ports - (r === S.decks - 1 && S.decks > 1 ? 2 : 0);
        const x0 = kind === "brig" ? 260 : 150, x1 = kind === "brig" ? 860 : 900;
        return Array.from({ length: n }).map((_, i) => {
          const x = x0 + (i * (x1 - x0)) / Math.max(1, n - 1);
          const open = guns && !hulk;
          const face = faces > 0 && rndS(i * 7 + r) < faces;
          return <g key={`${r}-${i}`}>
            {hulk ? <g><rect x={x - 10} y={y - 9} width={20} height={18} fill="#14100d" {...O(1.5)} />{[-4, 1, 6].map((dx) => <line key={dx} x1={x + dx - 1} y1={y - 9} x2={x + dx - 1} y2={y + 9} stroke="#8a8f94" strokeWidth={2} />)}</g>
              : open ? <g><rect x={x - 11} y={y - 10} width={22} height={20} fill="#3a120e" {...O(1.5)} /><rect x={x - 11} y={y - 26} width={22} height={14} fill="#b8322a" {...O(1.5)} transform={`rotate(-12 ${x - 11} ${y - 12})`} /><rect x={x - 5} y={y - 4} width={22} height={8} rx={3} fill="#2a2a2e" {...O(1.5)} /></g>
                : <rect x={x - 11} y={y - 10} width={22} height={20} fill={face ? "#3a120e" : "#141210"} {...O(1.5)} />}
            {face && <g><circle cx={x} cy={y - 1} r={8} fill="#f6f2e8" stroke={INK} strokeWidth={1.5} /><circle cx={x - 2.5} cy={y - 2} r={1.3} fill={INK} /><circle cx={x + 2.5} cy={y - 2} r={1.3} fill={INK} /></g>}
          </g>;
        });
      })}
      {/* quarterdeck rail + hammock nettings */}
      <path d={`M${sternX} ${sternTop} Q 130 ${deckY - 32} 330 ${deckY - 8} Q 620 ${deckY + 16} 940 ${bowTop - 4}`} fill="none" stroke="#5b4630" strokeWidth={7} />
      {/* stern quarter gallery */}
      {kind !== "sloop" && <g>
        <path d={`M${sternX + 18} ${sternTop + 18} Q ${sternX + 110} ${sternTop + 10} ${sternX + 120} ${sternTop + 60} L ${sternX + 112} ${sternTop + 112} Q ${sternX + 60} ${sternTop + 130} ${sternX + 26} ${sternTop + 116} Z`} fill={kind === "74" ? "#2f2a25" : "#2a2422"} {...O(2.5)} />
        {[0, 1].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={sternX + 36 + c * 24} y={sternTop + 30 + r * 40} width={16} height={26} rx={2} fill={night ? "#ffd27a" : "#9fb5c4"} {...O(1.2)} />))}
        <path d={`M${sternX + 18} ${sternTop + 18} Q ${sternX + 110} ${sternTop + 10} ${sternX + 120} ${sternTop + 60}`} fill="none" stroke={GOLD} strokeWidth={4} />
      </g>}
      {/* figurehead */}
      {kind !== "sloop" && !hulk && <g transform={`translate(984 ${bowTop + 18})`}><path d="M0 0 q 18 -6 22 -22 q 6 -12 -4 -20 q -10 -4 -14 6 q -8 18 -4 36 Z" fill={kind === "120" ? "#e8e2d2" : GOLD} {...O(2)} /></g>}
      {/* hulk: no masts, roof sheds, laundry */}
      {hulk && <g>
        <path d={`M120 ${deckY - 20} L 120 ${deckY - 90} L 880 ${deckY - 70} L 880 ${deckY - 4} Z`} fill="#6f6658" {...O(3)} />
        <path d={`M100 ${deckY - 86} L 500 ${deckY - 150} L 900 ${deckY - 66}`} fill="#4f4a42" {...O(3)} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={240 + i * 160} y={deckY - 70} width={26} height={30} fill="#2a2622" {...O(1.5)} />)}
        <line x1={300} y1={deckY - 130} x2={300} y2={deckY - 220} {...O(3)} />
      </g>}
      {/* ensign */}
      {!hulk && <g>
        <line x1={sternX - 6} y1={sternTop + 6} x2={sternX - 22} y2={sternTop - 110} stroke={WOOD_D} strokeWidth={5} />
        <Flag kind={flag} x={sternX - 20} y={sternTop - 108} w={kind === "sloop" ? 60 : 90} h={kind === "sloop" ? 40 : 58} t={t} />
      </g>}
      {/* night: lit stern + lanterns */}
      {night && !hulk && <g>
        <circle cx={sternX + 30} cy={sternTop - 6} r={8} fill="#ffd27a" /><circle cx={sternX + 30} cy={sternTop - 6} r={30} fill="#ffd27a" opacity={0.25} />
      </g>}
    </g>
  );
};

// ------------------------------------------------------------------ stern view (for the name shot + the farewell)
export const SternView: React.FC<{ w: number; name: string; t: number; night?: boolean; paint?: number; newName?: string }> = ({ w, name, t, night = false, paint = 0, newName }) => {
  const s = w / 600;
  return (
    <g transform={`scale(${s})`}>
      <path d="M-300 -520 Q 0 -560 300 -520 L 250 0 Q 0 40 -250 0 Z" fill="#2c2621" {...O(5)} />
      {/* galleries */}
      {[-430, -300].map((y, r) => (
        <g key={r}>
          <path d={`M-262 ${y + 70} Q 0 ${y + 100} 262 ${y + 70}`} stroke={GOLD} strokeWidth={8} fill="none" />
          {Array.from({ length: 8 }).map((_, i) => {
            const x = -230 + i * 62;
            return <g key={i}><rect x={x} y={y} width={44} height={62} rx={4} fill={night ? "#ffd27a" : "#8fa7b8"} {...O(3)} /><line x1={x + 22} y1={y} x2={x + 22} y2={y + 62} stroke={INK} strokeWidth={2} /><line x1={x} y1={y + 31} x2={x + 44} y2={y + 31} stroke={INK} strokeWidth={2} /></g>;
          })}
          <path d={`M-262 ${y - 8} Q 0 ${y + 22} 262 ${y - 8}`} stroke={GOLD} strokeWidth={6} fill="none" />
        </g>
      ))}
      {/* name board */}
      <path d="M-240 -190 Q 0 -160 240 -190 L 236 -120 Q 0 -92 -236 -120 Z" fill="#1d1a17" {...O(3)} />
      <text x={0} y={-130} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={52} fill={GOLD} letterSpacing={6} opacity={1 - paint}>{name}</text>
      {paint > 0 && <path d={`M-236 -160 h ${472 * Math.min(1, paint * 1.2)}`} stroke="#1d1a17" strokeWidth={60} />}
      {newName && paint >= 1 && <text x={0} y={-130} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={52} fill="#e8e2d2" letterSpacing={6}>{newName}</text>}
      {/* rudder + carvings */}
      <rect x={-16} y={-110} width={32} height={140} fill={WOOD_D} {...O(3)} />
      <path d="M-300 -520 Q 0 -600 300 -520" stroke={GOLD} strokeWidth={10} fill="none" />
      <circle cx={0} cy={-560} r={28} fill={GOLD} {...O(3)} />
      {[-1, 1].map((sd) => <circle key={sd} cx={sd * 240} cy={-560} r={16} fill="#ffd27a" opacity={night ? 1 : 0.5} {...O(2)} />)}
      <Flag kind="uk" x={-70} y={-760} w={140} h={90} t={t} dir={1} />
      <line x1={-72} y1={-560} x2={-72} y2={-770} stroke={WOOD_D} strokeWidth={8} />
    </g>
  );
};

// ------------------------------------------------------------------ small boats + people
export type HatKind = "top" | "bonnet" | "round" | "bicorne" | "cap" | "shako" | "none";
/** tiny crowd person (head + shoulders), for boats and crowds; local origin = bottom of shoulders */
export const Mini: React.FC<{ x: number; y: number; s?: number; hat?: HatKind; coat?: string; t?: number; wave?: boolean; seed?: number }> = ({ x, y, s = 1, hat = "top", coat = "#3a4a66", t = 0, wave = false, seed = 0 }) => {
  const bob = Math.sin(t * 0.2 + seed) * 1.5;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <path d="M-14 0 Q -14 -20 0 -20 Q 14 -20 14 0 Z" fill={coat} {...O(2)} />
      <circle cx={0} cy={-30} r={11} fill="#f6f2e8" {...O(2)} />
      <circle cx={-3.5} cy={-31} r={1.4} fill={INK} /><circle cx={3.5} cy={-31} r={1.4} fill={INK} />
      {hat === "top" && <g><rect x={-9} y={-58} width={18} height={20} fill="#1d1d22" /><rect x={-14} y={-40} width={28} height={4} fill="#1d1d22" /></g>}
      {hat === "bonnet" && <path d="M-14 -28 Q -14 -46 0 -46 Q 16 -46 15 -26 Q 6 -38 -14 -28 Z" fill={["#e8c27a", "#c98ab0", "#9ec3d6", "#f2efe6"][seed % 4]} {...O(1.5)} />}
      {hat === "round" && <g><rect x={-9} y={-48} width={18} height={10} rx={3} fill="#2a2a2e" /><rect x={-14} y={-40} width={28} height={4} fill="#2a2a2e" /></g>}
      {hat === "cap" && <path d="M-11 -36 Q 0 -48 11 -36 Z" fill="#c94a3a" />}
      {hat === "bicorne" && <path d="M-18 -36 Q 0 -60 18 -36 Q 0 -42 -18 -36 Z" fill="#1d1d22" />}
      {hat === "shako" && <rect x={-9} y={-56} width={18} height={18} fill="#1d1d22" />}
      {wave && <line x1={12} y1={-12} x2={22 + Math.sin(t * 0.5 + seed) * 6} y2={-44} stroke={INK} strokeWidth={3} strokeLinecap="round" />}
      {wave && <rect x={18 + Math.sin(t * 0.5 + seed) * 6} y={-56} width={12} height={10} fill="#fff" {...O(1)} />}
    </g>
  );
};
const CROWD_HATS: HatKind[] = ["top", "bonnet", "top", "round", "bonnet", "cap"];
const COATS = ["#3a4a66", "#6a3b3b", "#4a5a3a", "#2a2a33", "#7a5a3a", "#5a4a6a"];

/** small rowing boat, side view, with n people; bow to the right; waterline y=0, length ~ 220*s */
export const RowBoat: React.FC<{ x: number; y: number; s?: number; n?: number; t: number; seed?: number; oars?: boolean; wave?: boolean; color?: string; hats?: HatKind[] }> = ({ x, y, s = 1, n = 4, t, seed = 0, oars = true, wave = false, color, hats }) => {
  const rock = Math.sin(t * 0.12 + seed) * 2;
  const c = color ?? ["#8a5a32", "#5b6f84", "#9a3b2e", "#4f7a55", "#c9a35a"][seed % 5];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rock})`}>
      {Array.from({ length: n }).map((_, i) => <Mini key={i} x={-80 + (i * 170) / Math.max(1, n - 1 || 1)} y={-20} s={1} hat={(hats ?? CROWD_HATS)[(i + seed) % (hats ?? CROWD_HATS).length]} coat={COATS[(i + seed) % COATS.length]} t={t} wave={wave && (i + seed) % 2 === 0} seed={i + seed} />)}
      <path d="M-110 -26 L 110 -26 Q 104 6 70 10 L -80 10 Q -108 6 -110 -26 Z" fill={c} {...O(3)} />
      <path d="M-108 -18 L 108 -18" stroke="#000" strokeOpacity={0.2} strokeWidth={3} />
      {oars && [-1, 1].map((sd) => <line key={sd} x1={sd * 30} y1={-24} x2={sd * 30 - 60 + Math.sin(t * 0.3 + seed) * 18} y2={22} stroke={WOOD_D} strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

/** top-down sailing ship (for the crowd + harbour maps); bow to the right, length = len px */
export const TopShip: React.FC<{ x: number; y: number; len: number; rot?: number; sails?: boolean; color?: string }> = ({ x, y, len, rot = 0, sails = false, color = "#3a2f26" }) => {
  const s = len / 400;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-200 -48 L 120 -52 Q 190 -40 210 0 Q 190 40 120 52 L -200 48 Q -212 0 -200 -48 Z" fill={color} {...O(4)} />
      <path d="M-186 -36 L 118 -40 Q 176 -30 192 0 Q 176 30 118 40 L -186 36 Q -196 0 -186 -36 Z" fill="#b08a5a" {...O(2)} />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-186} y1={-28 + i * 7} x2={170} y2={-28 + i * 7} stroke="#8a6a40" strokeWidth={1.4} />)}
      {[-110, 10, 110].map((mx, i) => <g key={i}>
        {sails ? <path d={`M${mx - 8} ${-110 + i * 6} Q ${mx + 26} 0 ${mx - 8} ${110 - i * 6}`} fill={SAIL} {...O(3)} /> : <line x1={mx} y1={-96} x2={mx} y2={96} stroke={WOOD_D} strokeWidth={7} />}
        <circle cx={mx} cy={0} r={9} fill={WOOD_D} {...O(2)} />
      </g>)}
      <line x1={205} y1={0} x2={300} y2={0} stroke={WOOD_D} strokeWidth={8} />
    </g>
  );
};
/** top-down tiny rowing boat with heads */
export const TopBoat: React.FC<{ x: number; y: number; s?: number; rot?: number; seed?: number; n?: number }> = ({ x, y, s = 1, rot = 0, seed = 0, n = 3 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-24 -9 Q 0 -13 24 0 Q 0 13 -24 9 Z" fill={["#8a5a32", "#5b6f84", "#9a3b2e", "#4f7a55", "#c9a35a"][seed % 5]} {...O(1.5)} />
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={-14 + i * 12} cy={(i % 2 ? 2 : -2)} r={3.6} fill={["#1d1d22", "#e8c27a", "#c98ab0", "#f2efe6"][(seed + i) % 4]} stroke={INK} strokeWidth={0.8} />)}
  </g>
);
