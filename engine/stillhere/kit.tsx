// STILL HERE channel kit (v1.0, 2026-12-26): palette, cast, name tags, dialogue text, hero objects.
// Rules: docs/stillhere/channel-bible.md. Characters = Ink stickman rig v17 (engine/stick/ink.tsx), same as Stickbelievable.
import React from "react";
import { fontFamily } from "../shipguy/scenes";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";

export const SH = {
  night0: "#0B1528", night1: "#16284A", night2: "#2E4A78", moon: "#E6ECF6",
  amber: "#F2B04A", amberHi: "#FFD98A", lamp: "#FFB866", paper: "#F4EFE4", ink: INKC.ink,
} as const;
export { fontFamily };

const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
export const GRANDPA = K({ hair: "side", hairC: "#E4E1DA", stache: true, glasses: true, wear: { style: "cardigan", c: "#8A6446", inner: "#EFE8D8", pants: "#4B4A52", shoe: "#3A2C22" } });
export const KID = K({ hair: "cowlick", hairC: "#4A3424", wear: { style: "sweater", c: "#3F7FB8", check: "#2E5E8E", pants: "#36507A", shoe: "#ECE8DE" } });
export const SOLDIER = K({ hair: "side", hairC: "#4A3424", wear: { style: "work", c: "#7B7D4E", inner: "#8E9060", pants: "#6F6C48", boots: "#6B4A2E", strap: true, hat: "helmet", hatC: "#5F6A3C" } });
export const FRIEND = K({ hair: "side", hairC: "#B98A4A", wear: { style: "work", c: "#858752", inner: "#9A9C66", pants: "#6F6C48", boots: "#4A3424", hat: "helmet", hatC: "#6A7244" } });
export const OFFICER = K({ hair: "none", wear: { style: "coat", c: "#2A2C34", inner: "#3A3C46", pants: "#24262C", boots: "#15161A", hat: "capt", hatC: "#24262C" } });
export const GRANDMA = K({ hair: "bun", hairC: "#C9C5BE", wear: { style: "cardigan", c: "#9A6A8A", inner: "#F2ECE0", skirt: "#5A5A72", shoe: "#4A3728" } });

// warm "memory light" behind the hero object: every hero object carries it
export const Glow: React.FC<{ r?: number; o?: number; id: string; c?: string }> = ({ r = 120, o = 1, id, c = SH.amber }) => <g opacity={o} pointerEvents="none">
  <defs><radialGradient id={`${id}gl`}><stop offset="0" stopColor={SH.amberHi} stopOpacity={0.9} /><stop offset="0.35" stopColor={c} stopOpacity={0.45} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
  <circle r={r} fill={`url(#${id}gl)`} style={{ mixBlendMode: "screen" }} /></g>;

// name tag over a character: small spaced capitals + thin amber underline
export const NameTag: React.FC<{ x: number; y: number; label: string; s?: number; o?: number; c?: string }> = ({ x, y, label, s = 1, o = 1, c = "#FFFFFF" }) => {
  const w = label.length * 17 * s + 10 * s;
  return <g transform={`translate(${x} ${y})`} opacity={o}>
    <text x={0} y={0} fontFamily={fontFamily} fontWeight={700} fontSize={26 * s} letterSpacing={6 * s} fill={c} textAnchor="middle"
      stroke="#0B1528" strokeWidth={6 * s} strokeLinejoin="round" paintOrder="stroke fill">{label}</text>
    <path d={`M${-w / 2} ${10 * s} H${w / 2}`} stroke={SH.amber} strokeWidth={3 * s} strokeLinecap="round" /></g>;
};

// big spaced dialogue capitals, up to 3 lines
export const Say: React.FC<{ x: number; y: number; lines: string[]; s?: number; o?: number; c?: string }> = ({ x, y, lines, s = 1, o = 1, c = "#FFFFFF" }) =>
  <g opacity={o}>{lines.map((l, i) => <text key={i} x={x} y={y + i * 64 * s} fontFamily={fontFamily} fontWeight={700} fontSize={52 * s} letterSpacing={9 * s}
    fill={c} textAnchor="middle" stroke="#0B1528" strokeWidth={10 * s} strokeLinejoin="round" paintOrder="stroke fill">{l}</text>)}</g>;

// ---------- hero objects (drawn at about hand size, origin = where the hand holds it) ----------
// origin = the fingers pinching the chain; the watch hangs below (cy = 92)
export const PocketWatch: React.FC<{ s?: number; t?: number; swing?: number }> = ({ s = 1, t = 0, swing = 0 }) => { const ink = SH.ink, cy = 92;
  return <g transform={`scale(${s}) rotate(${swing})`} strokeLinejoin="round">
    <path d="M0 0 Q 6 18 0 34 Q -4 42 0 48" fill="none" stroke="#C9952E" strokeWidth={4} strokeDasharray="7 3" strokeLinecap="round" />
    <circle cx={0} cy={52} r={6} fill="none" stroke={ink} strokeWidth={3} />
    <rect x={-7} y={56} width={14} height={9} rx={3} fill="#D9A23A" stroke={ink} strokeWidth={3} />
    <circle cx={0} cy={cy} r={30} fill="#D9A23A" stroke={ink} strokeWidth={4.5} />
    <circle cx={0} cy={cy} r={23} fill="#FBF6E8" stroke="#8A6420" strokeWidth={2.5} />
    {Array.from({ length: 12 }).map((_, i) => { const q = (i / 12) * Math.PI * 2; return <path key={i} d={`M${Math.sin(q) * 18} ${cy - Math.cos(q) * 18} L${Math.sin(q) * 21} ${cy - Math.cos(q) * 21}`} stroke={ink} strokeWidth={i % 3 ? 1.3 : 2.4} />; })}
    <path d={`M0 ${cy} L-8 ${cy - 7} M0 ${cy} L${(14 * Math.sin(t * 0.02)).toFixed(2)} ${(cy - 14 * Math.cos(t * 0.02)).toFixed(2)}`} stroke={ink} strokeWidth={2.4} strokeLinecap="round" />
    <path d={`M-10 ${cy + 13} L 7 ${cy - 8}`} stroke={ink} strokeWidth={1.5} opacity={0.5} />
    <path d={`M-18 ${cy - 14} Q -24 ${cy} -16 ${cy + 14}`} fill="none" stroke="#FFF2C4" strokeWidth={3} opacity={0.8} strokeLinecap="round" />
  </g>; };

export const OldHelmet: React.FC<{ s?: number }> = ({ s = 1 }) => { const ink = SH.ink;
  return <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-70 0 Q -66 -64 0 -70 Q 66 -64 70 0 Z" fill="#5F6A3C" stroke={ink} strokeWidth={5} />
    <path d="M-84 2 Q 0 -10 84 2 L 80 12 Q 0 0 -80 12 Z" fill="#535C34" stroke={ink} strokeWidth={4.5} />
    <path d="M22 -40 l8 6 -6 4 Z" fill="#2A2C1C" /><path d="M-30 -54 q 10 -6 20 -2" stroke="#7A8650" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>; };
