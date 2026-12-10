// The Ship Guy #10 thumbnails: "China Built Ships 7× Bigger Than Columbus's. Then It Stopped." (Zheng He).
// One clear idea, 1–3 words, a face or a size shock, readable at phone size.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "./art";
import { IDLE } from "./guy";
import { fontFamily, Svg } from "./scenes";
import { Actor } from "./templates3";
import { Caravel, TreasureShip } from "./ships11";
import { ZHENG } from "./templates11";

const Big: React.FC<{ text: string; color: string; size: number; x: number; y: number; rot?: number }> = ({ text, color, size, x, y, rot = -4 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, whiteSpace: "nowrap", lineHeight: 0.92 }}>
    <span style={{ fontFamily, fontWeight: 700, fontSize: size, color, WebkitTextStroke: `${size * 0.16}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.08}px 0 ${INK}`, letterSpacing: 2 }}>{text}</span>
  </div>
);
const Sky: React.FC = () => (
  <>
    <defs><linearGradient id="zt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a7a9a" /><stop offset="0.65" stopColor="#f0c890" /><stop offset="1" stopColor="#f8dcae" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#zt-sky)" />
    <rect x={0} y={820} width={1920} height={260} fill="#2f6f96" />
  </>
);

// A: "7×?" — the tiny Santa María next to a towering treasure ship, same scale
const ZA: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <Sky />
      <g transform="translate(1180 900) scale(1.3)"><TreasureShip t={0} seed={2} /></g>
      <g transform="translate(220 900) scale(0.19)"><Caravel t={0} /></g>
      <path d="M220 960 L 220 1010 M220 985 L 1840 985 M1840 960 L 1840 1010" stroke="#ffd23f" strokeWidth={14} />
    </Svg>
    <Big text="7×?" color="#ffd23f" size={300} x={40} y={30} rot={-6} />
  </AbsoluteFill>
);

// B: "THEN IT VANISHED" — Zheng He's face up close, the giant fleet fading behind him
const ZB: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <Sky />
      {Array.from({ length: 12 }).map((_, i) => <g key={i} opacity={1 - i * 0.07} transform={`translate(${120 + i * 160} ${830 + (i % 2) * 20}) scale(0.22)`}><TreasureShip t={i * 9} seed={i} crew={false} /></g>)}
      <Actor a="talk" t={0} x={1420} y={1700} s={2.8} id="zb" outfit="robe" over={{ look: ZHENG, shadow: false, blink: false, face: { eyes: "wide", brows: "worried", mouth: "o", lookX: -0.8 }, pose: IDLE, hat: { dx: 0, dy: 0, rot: 0 } }} />
    </Svg>
    <Big text="THEN IT" color="#ffffff" size={170} x={60} y={40} rot={-4} />
    <Big text="VANISHED" color="#ff5a4a" size={210} x={60} y={230} rot={-4} />
  </AbsoluteFill>
);

// C: "A GIRAFFE?!" — a giraffe on the deck of a treasure ship, sailors staring
const Giraffe: React.FC = () => (
  <g>
    {[-60, -30, 70, 100].map((x, i) => <line key={i} x1={x} y1={-200} x2={x} y2={0} stroke="#c8903a" strokeWidth={18} strokeLinecap="round" />)}
    <ellipse cx={20} cy={-220} rx={120} ry={60} fill="#e0a848" stroke={INK} strokeWidth={6} />
    <path d="M100 -250 L 170 -500 L 200 -496 L 140 -230 Z" fill="#e0a848" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={205} cy={-512} rx={44} ry={24} fill="#e0a848" stroke={INK} strokeWidth={6} transform="rotate(20 205 -512)" />
    <circle cx={208} cy={-518} r={6} fill={INK} />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-70 + (i % 5) * 40} ${-250 + Math.floor(i / 5) * 30} l 18 -6 l 10 14 l -16 10 Z`} fill="#8a5424" />)}
  </g>
);
const ZC: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <Sky />
      <g transform="translate(1250 880) scale(0.95)"><TreasureShip t={0} seed={5} furl={1} crew={false} /></g>
      <g transform="translate(1000 760) scale(1.35)"><Giraffe /></g>
      <Actor a="talk" t={0} x={360} y={1500} s={1.9} id="zc" outfit="robe" over={{ look: { hair: "topknot", hairC: "#1a1416", tunicC: "#5a6a7a", cloakC: "none" }, shadow: false, blink: false, face: { eyes: "wide", brows: "up", mouth: "o", lookX: 0.9, lookY: -0.5 }, pose: IDLE }} />
    </Svg>
    <Big text="A GIRAFFE?!" color="#ffd23f" size={190} x={560} y={30} rot={-4} />
  </AbsoluteFill>
);

export const ZHENGHE_THUMBS: Record<string, React.FC> = { ZA, ZB, ZC };
