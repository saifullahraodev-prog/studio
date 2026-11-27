// Rules Written in Disaster #1: thumbnails for "This Ship Sank at the Dock. More Died Than on the Titanic."
// One clear subject, 1-3 words, strong contrast, readable at phone size. Respectful: no faces in distress on the victims.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, Sea, Sky } from "./art";
import { Guy, IDLE } from "./guy";
import { fontFamily, Svg } from "./scenes";
import { ChicagoRiver, EastlandCapsized, EastlandEnd, TitanicSide } from "./eastland";

const Big: React.FC<{ text: string; color: string; size: number; x: number; y: number; rot?: number }> = ({ text, color, size, x, y, rot = -4 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, whiteSpace: "nowrap", lineHeight: 0.92 }}>
    <span style={{ fontFamily, fontWeight: 700, fontSize: size, color, WebkitTextStroke: `${size * 0.16}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.08}px 0 ${INK}`, letterSpacing: 2 }}>{text}</span>
  </div>
);
const Inspector: React.FC<{ x: number; y: number; s: number; id: string; shocked?: boolean; flip?: boolean }> = ({ x, y, s, id, shocked, flip }) => (
  <Guy x={x} y={y} s={s} t={10} id={id} outfit="inspector" blink={false} flip={flip}
    face={shocked ? { eyes: "wide", brows: "worried", mouth: "o" } : { eyes: "dot", brows: "angry", mouth: "flat" }}
    pose={shocked ? { ...IDLE, armL: [95, 100], armR: [95, 100] } : { ...IDLE, armR: [92, -4] }} handR={shocked ? "open" : "point"} handL={shocked ? "open" : "mitt"} />
);

// A: "AT THE DOCK?!": the tall Eastland rolling over beside the dock, the Inspector in shock
const EA: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <ChicagoRiver t={20} wy={800} bridge={false} />
      <g transform="translate(900 830)"><EastlandEnd h={820} list={38} t={20} crowd={0.6} crowdSide={0.9} /></g>
      <rect x={0} y={830} width={1920} height={250} fill="#3a5552" opacity={0.85} />
      <path d="M380 760 Q 560 820 760 700" fill="none" stroke="#c9a35a" strokeWidth={10} />
    </Svg>
    <Big text="AT THE DOCK?!" color="#ffd23f" size={190} x={60} y={40} rot={-4} />
    <Svg><Inspector x={1640} y={1140} s={1.0} id="tea" shocked /></Svg>
  </AbsoluteFill>
);

// B: "MORE THAN TITANIC": split, the Titanic at sea vs the Eastland on her side at a city dock
const EB: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <svg x={0} y={0} width={954} height={1080} viewBox="480 0 960 1080"><Sky mood="night" horizon={640} /><Sea mood="night" horizon={640} t={20} />
        <g transform="translate(560 650) rotate(8)"><TitanicSide w={700} boats={20} /></g></svg>
      <svg x={966} y={0} width={954} height={1080} viewBox="480 0 960 1080"><ChicagoRiver t={20} wy={700} />
        <g transform="translate(500 760)"><EastlandCapsized w={920} t={20} people={0.5} /></g></svg>
      <rect x={954} y={0} width={12} height={1080} fill={INK} />
    </Svg>
    <Big text="MORE DIED" color="#ffffff" size={150} x={60} y={90} rot={-3} />
    <Big text="HERE" color="#ff4b3a" size={230} x={1230} y={110} rot={4} />
  </AbsoluteFill>
);

// C: "4 INCHES": the tall narrow ship with a tiny safety gap, the Inspector pointing
const EC: React.FC = () => (
  <AbsoluteFill style={{ background: "#f3f1ea" }}>
    <Svg>
      <rect width={1920} height={1080} fill="#f3f1ea" />
      <rect x={0} y={860} width={1920} height={220} fill="#3d8fc4" />
      <g transform="translate(700 880)"><EastlandEnd h={820} list={14} t={20} crowd={0.8} crowdSide={0.7} /></g>
      <rect x={0} y={880} width={1920} height={200} fill="#3d8fc4" opacity={0.8} />
      <path d="M1180 420 Q 1060 470 930 560" fill="none" stroke="#e8352b" strokeWidth={22} strokeLinecap="round" /><path d="M900 585 L 915 520 L 965 565 Z" fill="#e8352b" stroke={INK} strokeWidth={5} />
      <circle cx={700} cy={560} r={30} fill="#e8352b" stroke={INK} strokeWidth={6} />
    </Svg>
    <Big text="4 INCHES" color="#e8352b" size={210} x={1010} y={150} rot={3} />
    <Svg><Inspector x={1640} y={1150} s={0.95} id="tec" flip /></Svg>
  </AbsoluteFill>
);

export const EAST_THUMBS: Record<string, React.FC> = { EA, EB, EC };
