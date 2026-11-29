// Stickbelievable channel branding: profile picture (800x800), banner (2560x1440, safe area 1546x423 centred), watermark (150x150).
import React from "react";
import { AbsoluteFill } from "remotion";
import { fontFamily } from "../shipguy/scenes";
import { ACCENT, Bulb, Head, INK, PAPER, PAPER_D, POSE, Stick } from "./char";
import { PaperBg } from "./Sheet";

const RED = ACCENT.scarf;

const Logo: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => (
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" letterSpacing={2}
    stroke={INK} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke fill">
    <tspan fill={PAPER}>STICK</tspan><tspan fill={RED}>BELIEVABLE</tspan>
  </text>
);

// the round icon: head + scarf on red, sized to fill an s x s square (YouTube crops to a circle)
const Icon: React.FC<{ s: number; ring?: boolean }> = ({ s, ring = true }) => {
  const r = s / 2, k = s / 800;
  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs><clipPath id="ic"><circle cx={r} cy={r} r={r} /></clipPath></defs>
      <g clipPath="url(#ic)">
        <rect width={s} height={s} fill={RED} />
        <g transform={`translate(${r} ${r}) scale(${k})`}>
          {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M0 0 L ${Math.cos(a) * 600} ${Math.sin(a) * 600} L ${Math.cos(a + 0.18) * 600} ${Math.sin(a + 0.18) * 600} Z`} fill="#ffffff" opacity={0.07} />; })}
          <path d="M-190 420 Q -180 250 0 240 Q 180 250 190 420 Z" fill={INK} />
          <path d="M-70 250 Q -260 250 -380 330 L -370 390 Q -250 320 -60 300 Z" fill={RED} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
          <rect x={-130} y={200} width={260} height={92} rx={46} fill={RED} stroke={INK} strokeWidth={16} />
          <path d="M-60 206 Q -48 246 -60 286 M 30 204 Q 42 246 30 288" fill="none" stroke={INK} strokeWidth={8} opacity={0.4} />
          <g transform="translate(-14 -40) scale(3.15)"><Head trait="scarf" expr="sly" id="icon" look={3} /></g>
        </g>
      </g>
      {ring && <circle cx={r} cy={r} r={r - s * 0.02} fill="none" stroke={INK} strokeWidth={s * 0.04} />}
    </svg>
  );
};

const Banner: React.FC = () => {
  const W = 2560, H = 1440, sx = (W - 1546) / 2, sy = (H - 423) / 2, gy = sy + 400;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <PaperBg w={W} h={H} />
      {/* far layer (only seen on TV / desktop): hills + town, soft */}
      <g opacity={0.18} filter="url(#farBlur)" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round">
        <path d={`M0 ${gy - 160} Q 420 ${gy - 330} 900 ${gy - 190} T 1800 ${gy - 210} T 2560 ${gy - 180}`} />
        {Array.from({ length: 12 }).map((_, i) => { const bx = 1880 + i * 52, bh = 80 + ((i * 41) % 90);
          return <g key={i}><rect x={bx} y={gy - 130 - bh} width={40} height={bh} />{i % 4 === 0 && <path d={`M${bx} ${gy - 130 - bh} L ${bx + 20} ${gy - 165 - bh} L ${bx + 40} ${gy - 130 - bh}`} />}</g>; })}
        <circle cx={420} cy={gy - 470} r={70} />
      </g>
      <rect x={0} y={gy} width={W} height={H - gy} fill={PAPER_D} />
      <path d={`M0 ${gy} H ${W}`} stroke={INK} strokeWidth={7} />
      {/* mid layer: the star running in from the left, with an idea */}
      <Stick trait="scarf" pose={POSE.run} expr="happy" id="bn" x={sx + 170} y={gy + 2} s={0.74} t={20} />
      <Bulb x={sx + 1490} y={sy + 96} acc={RED} s={0.7} />
      <Logo x={sx + 900} y={sy + 210} size={118} />
      <text x={sx + 900} y={sy + 296} fontFamily={fontFamily} fontWeight={700} fontSize={50} fill={INK} textAnchor="middle" letterSpacing={1}>
        True stories too strange to make up
      </text>
      {/* near layer: blurred grass, outside the phone safe area */}
      <g filter="url(#nearBlur)" fill={INK}>
        {[[80, 1.6, 1], [2470, 1.5, -1], [1260, 0.9, 1]].map(([x, s, f], i) => (
          <path key={i} transform={`translate(${x} ${H + 20}) scale(${f * s} ${s})`} d="M0 0 Q 10 -90 40 -140 Q 22 -80 26 0 Z M20 0 Q 50 -70 100 -100 Q 60 -50 54 0 Z M-30 0 Q -40 -60 -70 -110 Q -20 -70 4 0 Z M40 0 Q 70 -40 130 -50 Q 80 -20 76 0 Z" />
        ))}
      </g>
    </svg>
  );
};

export const StickBrand: React.FC<{ v: "icon" | "banner" | "mark" | "bannerSafe" }> = ({ v }) => {
  if (v === "icon") return <AbsoluteFill style={{ background: PAPER }}><Icon s={800} ring={false} /></AbsoluteFill>;
  if (v === "mark") return <AbsoluteFill><Icon s={150} /></AbsoluteFill>;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Banner />
      {v === "bannerSafe" && <svg width={2560} height={1440} style={{ position: "absolute", inset: 0 }}>
        <rect x={507} y={508.5} width={1546} height={423} fill="none" stroke="#1F8A8A" strokeWidth={6} strokeDasharray="20 14" />
        <text x={520} y={495} fontFamily={fontFamily} fontWeight={700} fontSize={36} fill="#1F8A8A">PHONE + EVERY DEVICE SEES ONLY THIS BOX</text>
      </svg>}
    </AbsoluteFill>
  );
};
