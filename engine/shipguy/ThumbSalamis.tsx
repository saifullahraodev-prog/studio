// The Ship Guy: thumbnails for "How 370 Greek Ships Beat an Empire's Navy" (Battle of Salamis, video #9).
// One clear subject, a big Ship Guy face, 1-2 words, strong contrast, readable at phone size. The Ship Guy stands on rock, never in the water.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK } from "./art";
import { FACES, Guy, POSES } from "./guy";
import { fontFamily, Svg } from "./scenes";
import { TriTop, Trireme } from "./templates9";
import { IDLE } from "./guy";
import { Actor } from "./templates3";
import { Trireme2 } from "./ships10";
import { THEM, VET } from "./templates10";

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


// ---------------- remake thumbnails (look v2, 2026-12-04). One face, one idea, 1-3 words, readable at phone size.
const Glow: React.FC<{ id: string; c: string; cx: string; cy: string }> = ({ id, c, cx, cy }) => (
  <><defs><radialGradient id={id} cx={cx} cy={cy} r="0.7"><stop offset="0" stopColor={c} stopOpacity="0.9" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs><rect width={1920} height={1080} fill={`url(#${id})`} /></>
);

// D: "370 vs 1,000+" — a scared Greek veteran in the foreground; behind him the sea is FULL of enemy ships to the horizon
const SD: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <defs><linearGradient id="sd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1a24" /><stop offset="1" stopColor="#d8643a" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#sd-sky)" />
      <rect x={0} y={470} width={1920} height={610} fill="#24415a" />
      {Array.from({ length: 70 }).map((_, i) => { const row = Math.floor(i / 14), x = (i % 14) * 150 + (row % 2) * 75 - 40, y = 500 + row * 70, s = 0.1 + row * 0.05; return <g key={i} transform={`translate(${x} ${y}) scale(${-s} ${s})`}><Trireme2 t={i * 7} side="pe" sea="#24415a" seed={i % 7} /></g>; })}
      <Glow id="sd-g" c="#000" cx="0.2" cy="0.7" />
      <Actor a="talk" t={0} x={430} y={1560} s={2.6} id="sd-v" outfit="greek" over={{ look: VET, shadow: false, blink: false, face: { eyes: "wide", brows: "worried", mouth: "o", lookX: 0.9 }, pose: IDLE, emote: "sweat", emoteT: 10 }} />
    </Svg>
    <Big text="370" color="#9fd3ee" size={230} x={900} y={30} rot={-4} />
    <Big text="vs 1,000+" color="#ff5a4a" size={190} x={820} y={250} rot={-4} />
  </AbsoluteFill>
);

// E: "ONE LIE" — Themistocles, finger to his lips, smirking; behind him at night the Persian fleet's lanterns
const SE: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <rect width={1920} height={1080} fill="#0c1426" />
      <rect x={0} y={560} width={1920} height={520} fill="#142236" />
      {Array.from({ length: 26 }).map((_, i) => { const x = 40 + i * 72, y = 580 + (i % 3) * 14; return <g key={i}><circle cx={x} cy={y} r={26} fill="#ffcf6a" opacity={0.25} /><circle cx={x} cy={y} r={7} fill="#ffe2a0" /><rect x={x - 2} y={y + 16} width={4} height={60} fill="#ffcf6a" opacity={0.3} /></g>; })}
      <circle cx={1790} cy={130} r={54} fill="#f4f0dc" />
      <Glow id="se-g" c="#ffb060" cx="0.72" cy="0.55" />
      <Actor a="talk" t={0} x={1350} y={1620} s={2.7} id="se-t" outfit="greek" over={{ look: THEM, shadow: false, blink: false, face: { eyes: "half", brows: "one", mouth: "smirk", lookX: -0.7 }, pose: { ...IDLE, armL: [16, 10], armR: [16, 10] }, hat: { dx: 0, dy: -40000, rot: 0 } }} />
      {/* "shh": a finger over his lips */}
      <path d="M1420 1080 Q 1400 820 1330 690" stroke={INK} strokeWidth={86} fill="none" strokeLinecap="round" />
      <path d="M1420 1080 Q 1400 820 1330 690" stroke="#fbfaf7" strokeWidth={66} fill="none" strokeLinecap="round" />
      <rect x={1268} y={600} width={130} height={110} rx={44} fill="#fbfaf7" stroke={INK} strokeWidth={9} />
      <rect x={1306} y={448} width={46} height={190} rx={23} fill="#fbfaf7" stroke={INK} strokeWidth={9} />
    </Svg>
    <Big text="ONE LIE" color="#ffd23f" size={250} x={70} y={70} rot={-5} />
  </AbsoluteFill>
);

// F: "RAM!" — seen from above, a Greek warship's ram bursting through an enemy hull
const SF: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <rect width={1920} height={1080} fill="#2f7aa6" />
      <g transform="translate(1240 540) rotate(-90) scale(1.25)"><TriTop side="pe" broken={1} /></g>
      <g transform="translate(330 560) scale(1.25)"><TriTop /></g>
      {Array.from({ length: 26 }).map((_, i) => { const a = (i / 26) * Math.PI * 2, r = 120 + (i % 5) * 70, x = 1060 + Math.cos(a) * r, y = 560 + Math.sin(a) * r; return i % 3 ? <rect key={i} x={x} y={y} width={70} height={20} fill="#8a6a3a" stroke={INK} strokeWidth={5} transform={`rotate(${i * 41} ${x} ${y})`} /> : <circle key={i} cx={x} cy={y} r={30} fill="#eef8fc" opacity={0.85} />; })}
      <circle cx={1060} cy={560} r={230} fill="none" stroke="#fff" strokeWidth={16} opacity={0.75} />
    </Svg>
    <Big text="RAM!" color="#ffd23f" size={300} x={60} y={10} rot={-6} />
  </AbsoluteFill>
);

export const SALAMIS_THUMBS: Record<string, React.FC> = { SA, SB, SC, SD, SE, SF };
