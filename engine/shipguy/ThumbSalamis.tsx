// The Ship Guy: thumbnails for "How 370 Greek Ships Beat an Empire's Navy" (Battle of Salamis, video #9).
// One clear subject, a big Ship Guy face, 1-2 words, strong contrast, readable at phone size. The Ship Guy stands on rock, never in the water.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "./art";
import { FACES, Guy, POSES } from "./guy";
import { fontFamily, Svg } from "./scenes";
import { TriTop, Trireme } from "./templates9";

const Big: React.FC<{ text: string; color: string; size: number; x: number; y: number; rot?: number }> = ({ text, color, size, x, y, rot = -4 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, whiteSpace: "nowrap", lineHeight: 0.92 }}>
    <span style={{ fontFamily, fontWeight: 700, fontSize: size, color, WebkitTextStroke: `${size * 0.16}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.08}px 0 ${INK}`, letterSpacing: 2 }}>{text}</span>
  </div>
);
const Rock: React.FC<{ x: number; y: number }> = ({ x, y }) => <path d={`M${x - 260} ${y + 200} L ${x - 220} ${y} Q ${x} ${y - 40} ${x + 220} ${y} L ${x + 260} ${y + 200} Z`} fill="#9a8a6a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />;

// A: "370 vs 1,000+": a few Greek ships facing a packed Persian fleet; the Ship Guy amazed on a rock
const SA: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <rect width={1920} height={1080} fill="#3a83ad" />
      <path d="M0 0 L 1920 0 L 1920 200 Q 960 290 0 200 Z" fill="#d8c79a" stroke={INK} strokeWidth={10} />
      <path d="M0 1080 L 1920 1080 L 1920 900 Q 960 830 0 900 Z" fill="#d8c79a" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 3 }).map((_, i) => <g key={i} transform={`translate(320 ${380 + i * 170}) scale(0.26)`}><TriTop /></g>)}
      {Array.from({ length: 25 }).map((_, i) => <g key={i} transform={`translate(${720 + (i % 5) * 150} ${330 + Math.floor(i / 5) * 110}) rotate(180) scale(0.17)`}><TriTop side="pe" /></g>)}
      <Rock x={1680} y={860} />
      <Guy x={1680} y={880} s={0.8} t={10} id="tsa" blink={false} pose={POSES.handsHead} face={FACES.shocked} handL="open" handR="open" />
    </Svg>
    <Big text="370" color="#9fd3ee" size={230} x={60} y={10} rot={-5} />
    <Big text="vs 1,000+" color="#ff5a4a" size={170} x={620} y={40} rot={-4} />
  </AbsoluteFill>
);

// B: "RAM!": the bronze ram smashing into a Persian hull, close up
const SB: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <rect width={1920} height={1080} fill="#3a83ad" />
      <g transform="translate(1180 560) rotate(90) scale(1.3)"><TriTop side="pe" broken={1} /></g>
      <g transform="translate(260 560) scale(1.3)"><TriTop /></g>
      {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={1080 + Math.cos(i * 0.8) * (120 + (i % 4) * 60)} y={540 + Math.sin(i * 1.3) * (100 + (i % 3) * 70)} width={50} height={16} fill="#8a6a3a" stroke={INK} strokeWidth={4} transform={`rotate(${i * 37} ${1080 + Math.cos(i * 0.8) * (120 + (i % 4) * 60)} ${540 + Math.sin(i * 1.3) * (100 + (i % 3) * 70)})`} />)}
      <circle cx={1060} cy={560} r={200} fill="none" stroke="#fff" strokeWidth={14} opacity={0.7} />
      <Rock x={1700} y={900} />
      <Guy x={1700} y={920} s={0.65} t={10} id="tsb" blink={false} pose={POSES.handsHead} face={FACES.amazed} handL="open" handR="open" />
    </Svg>
    <Big text="RAM!" color="#ffd23f" size={280} x={60} y={20} rot={-6} />
  </AbsoluteFill>
);

// C: "FREE MONEY?": a pile of silver coins turning into warships
const SC: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <rect width={1920} height={1080} fill="#1d2a3a" />
      {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={460 + ((i % 8) - 3.5) * 70 + (Math.floor(i / 8) % 2) * 30} cy={900 - Math.floor(i / 8) * 40} rx={60} ry={22} fill="#c9cfd5" stroke={INK} strokeWidth={6} />)}
      <path d="M800 640 L 1000 560" stroke="#ffd23f" strokeWidth={24} /><path d="M970 520 L 1020 556 L 960 600" fill="none" stroke="#ffd23f" strokeWidth={24} strokeLinejoin="round" />
      {Array.from({ length: 3 }).map((_, i) => <g key={i} transform={`translate(${1040 + i * 40} ${480 + i * 170})`}><Trireme L={760} water={false} /></g>)}
    </Svg>
    <Big text="FREE MONEY?" color="#ffd23f" size={200} x={60} y={30} rot={-4} />
  </AbsoluteFill>
);

export const SALAMIS_THUMBS: Record<string, React.FC> = { SA, SB, SC };
