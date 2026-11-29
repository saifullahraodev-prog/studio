// Stickbelievable: character option sheets (one per trait) + a side-by-side comparison. 1920x1080 stills.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fontFamily } from "../shipguy/scenes";
import { ACCENT, Expr, Head, INK, PAPER, PAPER_D, POSE, Stick, Trait, TRAIT_NAME } from "./char";

const W = 1920, H = 1080;

export const PaperBg: React.FC<{ w?: number; h?: number }> = ({ w = W, h = H }) => (
  <g>
    <defs>
      <filter id="paperGrain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={4} />
        <feColorMatrix values="0 0 0 0 0.12  0 0 0 0 0.10  0 0 0 0 0.07  0 0 0 0.07 0" /></filter>
      <filter id="farBlur"><feGaussianBlur stdDeviation={2.2} /></filter>
      <filter id="nearBlur"><feGaussianBlur stdDeviation={4} /></filter>
      <radialGradient id="vign" cx="50%" cy="48%" r="75%"><stop offset="70%" stopColor={INK} stopOpacity={0} /><stop offset="100%" stopColor={INK} stopOpacity={0.12} /></radialGradient>
    </defs>
    <rect width={w} height={h} fill={PAPER} />
    <rect width={w} height={h} filter="url(#paperGrain)" />
  </g>
);

// back layer: faint hills + town, softened; mid: ground; front: big blurred grass
export const Land: React.FC<{ x0: number; x1: number; gy: number }> = ({ x0, x1, gy }) => {
  const w = x1 - x0;
  return (
    <g>
      <g opacity={0.2} filter="url(#farBlur)" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round">
        <path d={`M${x0} ${gy - 150} Q ${x0 + w * 0.22} ${gy - 260} ${x0 + w * 0.45} ${gy - 170} T ${x1} ${gy - 190}`} />
        {Array.from({ length: 7 }).map((_, i) => { const bx = x0 + w * 0.5 + i * 46, bh = 70 + ((i * 37) % 60);
          return <g key={i}><rect x={bx} y={gy - 120 - bh} width={36} height={bh} />{i % 3 === 0 && <path d={`M${bx} ${gy - 120 - bh} L ${bx + 18} ${gy - 150 - bh} L ${bx + 36} ${gy - 120 - bh}`} />}</g>; })}
        <path d={`M${x0 + w * 0.12} ${gy - 200} q 30 -16 60 0 q 26 -14 50 2`} />
      </g>
      <rect x={x0} y={gy} width={w} height={H - gy} fill={PAPER_D} />
      <path d={`M${x0} ${gy} H ${x1}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${x0 + 30 + i * (w / 9)} ${gy + 40 + (i % 3) * 30} h ${30 + (i % 2) * 24}`} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.25} />)}
    </g>
  );
};
const Crate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-70} y={-120} width={140} height={120} fill="#E9DFC9" />
    <path d="M-70 -80 H70 M-70 -40 H70" fill="none" strokeWidth={3.5} opacity={0.5} />
    <path d="M-70 -120 L 70 0 M-70 0 L 70 -120" fill="none" strokeWidth={6} />
    <rect x={-70} y={-120} width={140} height={120} fill="none" />
  </g>
);
const Grass: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter="url(#nearBlur)" fill={INK}>
    <path d="M0 0 Q 10 -90 40 -140 Q 22 -80 26 0 Z M20 0 Q 50 -70 100 -100 Q 60 -50 54 0 Z M-30 0 Q -40 -60 -70 -110 Q -20 -70 4 0 Z M40 0 Q 70 -40 130 -50 Q 80 -20 76 0 Z" />
  </g>
);

const T: React.FC<{ x: number; y: number; size: number; color?: string; anchor?: "start" | "middle" | "end"; children: React.ReactNode; stroke?: boolean }> = ({ x, y, size, color = INK, anchor = "start", children, stroke }) => (
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} fill={color} textAnchor={anchor}
    stroke={stroke ? INK : undefined} strokeWidth={stroke ? size * 0.14 : undefined} paintOrder="stroke fill" letterSpacing={1}>{children}</text>
);

export const Avatar: React.FC<{ trait: Trait; x: number; y: number; r: number; id: string }> = ({ trait, x, y, r, id }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={`${id}-av`}><circle r={r} /></clipPath></defs>
    <circle r={r} fill={ACCENT[trait]} />
    <g clipPath={`url(#${id}-av)`}>
      <path d={`M${-r * 0.55} ${r} Q ${-r * 0.5} ${r * 0.62} 0 ${r * 0.6} Q ${r * 0.5} ${r * 0.62} ${r * 0.55} ${r} Z`} fill={INK} />
      {trait === "scarf" && <rect x={-r * 0.42} y={r * 0.5} width={r * 0.84} height={r * 0.3} rx={r * 0.15} fill={ACCENT[trait]} stroke={INK} strokeWidth={r * 0.06} />}
      {trait === "scarf" && <rect x={-r * 0.42} y={r * 0.5} width={r * 0.84} height={r * 0.3} rx={r * 0.15} fill="#ffffff" opacity={0.15} />}
      {trait === "professor" && <path d={`M0 ${r * 0.62} l ${-r * 0.3} ${-r * 0.15} v ${r * 0.3} z M0 ${r * 0.62} l ${r * 0.3} ${-r * 0.15} v ${r * 0.3} z`} fill="#ffffff" stroke={INK} strokeWidth={r * 0.05} />}
      <g transform={`translate(${-r * 0.1} ${-r * 0.02}) scale(${(r * 0.62) / 72})`}><Head trait={trait} expr="sly" id={`${id}-avh`} /></g>
    </g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={Math.max(5, r * 0.07)} />
  </g>
);

const Card: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x + 8} y={y + 10} width={w} height={h} rx={26} fill={INK} opacity={0.12} />
    <rect x={x} y={y} width={w} height={h} rx={26} fill="#FBF8F1" stroke={INK} strokeWidth={6} /></g>
);

const FACES: Expr[] = ["happy", "shocked", "angry", "worried", "sly"];
const FACE_LABEL: Record<string, string> = { happy: "HAPPY", shocked: "SHOCKED", angry: "ANGRY", worried: "WORRIED", sly: "SLY" };
const LETTER: Record<Trait, string> = { scarf: "A", aviator: "B", professor: "C", none: "" };

const OptionSheet: React.FC<{ trait: Trait; t: number }> = ({ trait, t }) => {
  const acc = ACCENT[trait];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <PaperBg />
      <Land x0={0} x1={W} gy={900} />
      <Crate x={760} y={900} s={0.9} />
      <Stick trait={trait} pose={POSE.hero} expr="happy" id="hero" x={430} y={905} s={1.28} t={t} prop="roll" />
      <Grass x={40} y={1090} s={1.3} /><Grass x={860} y={1100} s={1.0} flip />
      <T x={60} y={92} size={36} color={INK}>STICKBELIEVABLE · CHARACTER OPTION {LETTER[trait]}</T>
      <T x={60} y={178} size={92} color={acc} stroke>{TRAIT_NAME[trait]}</T>

      <Card x={960} y={40} w={920} h={560} />
      {([["run", "RUN", "determined", "none"], ["shock", "SHOCK", "shocked", "none"], ["aha", "AHA!", "happy", "bulb"]] as const).map(([pz, lab, ex, pr], i) => (
        <g key={pz}>
          <line x1={1000 + i * 290} x2={1240 + i * 290} y1={520} y2={520} stroke={INK} strokeWidth={4} opacity={0.3} />
          <Stick trait={trait} pose={POSE[pz]} expr={ex} id={`p${i}`} x={1120 + i * 290} y={520} s={0.66} t={t + i * 7} prop={pr} />
          <T x={1120 + i * 290} y={575} size={34} anchor="middle">{lab}</T>
        </g>
      ))}
      <Card x={960} y={630} w={920} h={420} />
      {FACES.map((f, i) => (
        <g key={f}>
          <g transform={`translate(${1050 + i * 180} ${765}) scale(0.9)`}><Head trait={trait} expr={f} id={`f${i}`} /></g>
          <T x={1060 + i * 180} y={872} size={26} anchor="middle">{FACE_LABEL[f]}</T>
        </g>
      ))}
      <T x={1000} y={1000} size={28} color={INK}>CHANNEL ICON →</T>
      <Avatar trait={trait} x={1780} y={968} r={64} id="av" />
    </svg>
  );
};

const Compare: React.FC<{ t: number }> = ({ t }) => {
  const traits: Trait[] = ["scarf", "aviator", "professor"];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <PaperBg />
      <Land x0={0} x1={W} gy={820} />
      <T x={W / 2} y={100} size={64} anchor="middle">PICK OUR STAR</T>
      {traits.map((tr, i) => (
        <g key={tr}>
          <Stick trait={tr} pose={POSE.hero} expr="happy" id={`c${i}`} x={330 + i * 630} y={825} s={1.0} t={t + i * 11} prop="roll" />
          <Avatar trait={tr} x={200 + i * 630} y={960} r={70} id={`ca${i}`} />
          <T x={300 + i * 630} y={950} size={46} color={ACCENT[tr]} stroke>{LETTER[tr]} · {TRAIT_NAME[tr].replace("THE ", "")}</T>
          <T x={300 + i * 630} y={1000} size={28}>{tr === "scarf" ? "crimson scarf, cowlick" : tr === "aviator" ? "leather cap, amber goggles" : "glasses, teal bow tie"}</T>
        </g>
      ))}
      <Grass x={20} y={1100} s={1.1} /><Grass x={1900} y={1100} s={1.1} flip />
    </svg>
  );
};

export const StickSheet: React.FC<{ v: string }> = ({ v }) => {
  const t = useCurrentFrame() + 12;
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      {v === "ALL" ? <Compare t={t} /> : <OptionSheet trait={v as Trait} t={t} />}
    </AbsoluteFill>
  );
};
