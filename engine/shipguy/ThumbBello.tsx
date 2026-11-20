// The Ship Guy: thumbnails for "Napoleon Surrendered to THIS Ship… Then 8,000 People Rowed Out to Stare" (video #6).
// Same rules as the Dali / Ever Given thumbnails: flat video style, one clear subject, a big emotional Ship Guy face,
// 1-3 words, strong colour contrast, readable at phone size.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, Sea, Sky } from "./art";
import { FACES, Guy, IDLE, POSES } from "./guy";
import { fontFamily, Svg } from "./scenes";
import { Flag, RowBoat, SailShip } from "./sail";

const Big: React.FC<{ text: string; color: string; size: number; x: number; y: number; rot?: number }> = ({ text, color, size, x, y, rot = -4 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, whiteSpace: "nowrap", lineHeight: 0.92 }}>
    <span style={{ fontFamily, fontWeight: 700, fontSize: size, color, WebkitTextStroke: `${size * 0.16}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.08}px 0 ${INK}`, letterSpacing: 2 }}>{text}</span>
  </div>
);
const Napo: React.FC<{ x: number; y: number; s: number; id: string; wave?: boolean }> = ({ x, y, s, id, wave }) => (
  <Guy x={x} y={y} s={s} t={10} id={id} outfit="napoleon" blink={false} face={wave ? FACES.happy : FACES.confident}
    pose={wave ? { ...IDLE, armR: [150, -20] } : { ...IDLE, armR: [-8, -118] }} handR={wave ? "open" : "mitt"} />
);

// A: "THE EMPEROR?!" the Bellerophon huge, Napoleon waving on deck, a sea of boats, the Ship Guy shocked with binoculars
const BA: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <Sky mood="day" horizon={560} />
      <Sea mood="day" horizon={560} t={20} />
      <g transform="translate(-380 900) scale(1.9)"><SailShip w={1000} t={20} kind="74" sails="furled" faces={0.6} /></g>
      <Napo x={760} y={612} s={0.62} id="tba" wave />
      {Array.from({ length: 14 }).map((_, i) => (
        <RowBoat key={i} x={40 + (i % 7) * 280 + (Math.floor(i / 7) ? 140 : 0)} y={900 + Math.floor(i / 7) * 120} s={1.25 + Math.floor(i / 7) * 0.3} n={4} t={20} seed={i} wave />
      ))}
      <Guy x={1660} y={1180} s={1.0} t={10} id="tba2" blink={false} pose={{ ...POSES.handsHead, armL: [140, 160], armR: [140, 160] }} face={FACES.shocked} handL="open" handR="open" />
      <g transform="translate(1660 1180)"><rect x={-90} y={-505} width={80} height={60} rx={16} fill="#2a2a2e" stroke={INK} strokeWidth={6} /><rect x={10} y={-505} width={80} height={60} rx={16} fill="#2a2a2e" stroke={INK} strokeWidth={6} /></g>
    </Svg>
    <Big text="THE EMPEROR?!" color="#ffd23f" size={190} x={60} y={40} rot={-4} />
  </AbsoluteFill>
);

// B: "HE GAVE UP?!" a tiny rowing boat with a white flag heading for the giant warship at dawn
const BB: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <Sky mood="dusk" horizon={620} />
      <Sea mood="dusk" horizon={620} t={20} />
      <g transform="translate(560 800) scale(1.35)"><SailShip w={1000} t={20} kind="74" sails="furled" /></g>
      <g transform="translate(330 960)">
        <Napo x={-30} y={-30} s={0.42} id="tbbn" />
        <RowBoat x={0} y={0} s={2.1} n={2} t={20} hats={["round", "round"]} />
        <line x1={0} y1={-60} x2={0} y2={-330} stroke="#6a4224" strokeWidth={10} />
        <Flag kind="white" x={4} y={-330} w={150} h={100} t={20} dir={1} />
      </g>
      <Guy x={1700} y={1180} s={0.95} t={10} id="tbb" blink={false} pose={POSES.handsHead} face={FACES.shocked} handL="open" handR="open" />
    </Svg>
    <Big text="HE GAVE UP?!" color="#ffffff" size={180} x={720} y={60} rot={-3} />
  </AbsoluteFill>
);

// C: "8,000 PEOPLE" top-down crowd of boats around the warship, Napoleon on deck
const BC: React.FC = () => (
  <AbsoluteFill>
    <Svg>
      <Sky mood="day" horizon={500} />
      <Sea mood="day" horizon={500} t={20} />
      <g transform="translate(260 760) scale(1.25)"><SailShip w={1000} t={20} kind="74" sails="furled" /></g>
      <Napo x={980} y={570} s={0.5} id="tbc" />
      {Array.from({ length: 36 }).map((_, i) => (
        <RowBoat key={i} x={(i % 9) * 230 + (Math.floor(i / 9) % 2 ? 115 : 0)} y={700 + Math.floor(i / 9) * 110} s={0.8 + Math.floor(i / 9) * 0.3} n={4} t={20} seed={i} wave={i % 2 === 0} />
      ))}
    </Svg>
    <Big text="8,000 PEOPLE" color="#ffd23f" size={200} x={70} y={40} rot={-4} />
  </AbsoluteFill>
);

export const BELLO_THUMBS: Record<string, React.FC> = { BA, BB, BC };
