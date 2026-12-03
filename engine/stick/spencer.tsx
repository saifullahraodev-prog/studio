// Stickbelievable Short #5: Percy Spencer and the microwave oven (vertical 1080x1920).
// Owner 2026-12-03: better-looking characters (char.tsx v5: cloth sleeves/trousers, shoes, soft-shaded heads, skin hands,
// soft shadows) and objects (gradient metal/copper, glows), a lens that focuses on the character and melts the background
// when the camera pushes in (cine.tsx Lyr + camera focus keyframes), a mystery hook and a seamless loop:
// "...All because one day, next to a radar tube, / a candy bar melted in his pocket." Shot 15 zooms into his pocket and
// lands on the exact first frame of shot 1.
import React from "react";
import { Bulb, INK, Kit, Pose, shadeOf, Stick } from "./char";
import { Bokeh, Glow, LIGHT, Light, Lyr, Rays, Sky, Waves, Focus } from "./cine";
import { cl, ez, O, P, popS, rnd, SH, SW, T, walkP } from "./morgan";
import { Hand, MONO, TypeT } from "./props";
import { Bubble, Burst, Stamp, Tag } from "./graham";
import type { Cam } from "./ShortVideo";

type ShotFn = React.FC<{ t: number; d: number }>;
const RED = "#C8402E", GOLD = "#E2B33C", COPPER = "#C47A42", CHOC = "#5A3220", ORANGE = "#FF9A5A";
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };
const typed = (s: string, k: number) => s.slice(0, Math.floor(s.length * cl(k)));

// ---------- cast (v5 kits) ----------
const V5 = { soft: true, shoe: "#3A2A22" };
const PERCY: Kit = { ...V5, hair: "side", hairC: "#6B5A48", glasses: true, shirt: "#EEEBE3", coat: "lab", tie: "#9E2A2B", sleeve: "#EEEBE3", pants: "#4A4F57", pocket: RED };
const PERCY_SUIT: Kit = { ...V5, hair: "side", hairC: "#6B5A48", glasses: true, shirt: "#5A6068", coat: "suit", tie: "#9E2A2B", sleeve: "#5A6068", pants: "#4A4F57" };
const BOY: Kit = { ...V5, hat: "newsboy", shirt: "#9A876A", sleeve: "#9A876A", pants: "#5A5248", shoe: "#4A3A2E" };
const SAILOR: Kit = { ...V5, hat: "navy", shirt: "#2B3A5C", sleeve: "#2B3A5C", pants: "#2B3A5C", tie: "#F7F5EE", hair: "side", hairC: "#6B5A48" };
const COWORK: Kit = { ...V5, hair: "crew", hairC: "#2A1E18", glasses: true, shirt: "#E6EEF2", coat: "lab", tie: "#2F5E8A", sleeve: "#E6EEF2", pants: "#3E4A57" };
const COWORK2: Kit = { ...V5, hair: "bun", hairC: "#8A4A2A", shirt: "#E6EEF2", coat: "lab", sleeve: "#E6EEF2", pants: "#5A4A3A", lips: true, lashes: true, skin: "#C99A6E" };
const WORKER = (c: string, skin?: string): Kit => ({ ...V5, hat: "cap", shirt: c, sleeve: c, pants: "#3E4A57", skin });
const BOSS: Kit = { ...V5, hair: "bald", glasses: true, stache: true, shirt: "#3A3F47", coat: "suit", tie: "#2F5E8A", sleeve: "#3A3F47", pants: "#2E3238" };
const KID: Kit = { ...V5, hair: "curls", hairC: "#3A2418", shirt: "#E07A3A", sleeve: "#E07A3A", pants: "#3F6FA8", skin: "#A06F4C" };
const ST = (o: { kit?: Kit; t: number; x: number; y: number; s: number; id: string; pose?: Partial<Pose>; expr?: any; fx?: any[]; look?: number; hold?: React.ReactNode; holdL?: React.ReactNode; flip?: boolean; talk?: number }) =>
  <Stick trait="none" pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit ?? PERCY} look={o.look} hold={o.hold} holdL={o.holdL} flip={o.flip} talk={o.talk} />;

// ---------- props ----------
// copper / steel gradients shared by the metal props
const MetalDefs: React.FC<{ id: string }> = ({ id }) => (
  <defs>
    <linearGradient id={`cu-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8A4E28" /><stop offset="0.35" stopColor="#E7A36A" /><stop offset="0.55" stopColor="#C47A42" /><stop offset="1" stopColor="#7A4322" /></linearGradient>
    <linearGradient id={`st-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E777C" /><stop offset="0.3" stopColor="#C9D0D3" /><stop offset="0.6" stopColor="#959DA2" /><stop offset="1" stopColor="#5C6468" /></linearGradient>
    <linearGradient id={`rd-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E25A44" /><stop offset="1" stopColor="#9E2E22" /></linearGradient>
  </defs>
);
// the magnetron: copper finned body between the poles of a red horseshoe magnet, output horn to the right. Origin = body centre
const Magnetron: React.FC<{ x: number; y: number; s?: number; t: number; on?: number; id: string; stand?: boolean }> = ({ x, y, s = 1, t, on = 1, id, stand = true }) => {
  const hum = on > 0 ? Math.sin(t * 1.7) * 0.08 + 0.92 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <MetalDefs id={id} />
      {on > 0 && <Glow id={`mg-${id}`} x={190} y={-40} r={300} color={ORANGE} op={0.55 * on * hum} />}
      {stand && <g><rect x={-26} y={150} width={52} height={150} fill={`url(#st-${id})`} {...O(5)} /><rect x={-150} y={290} width={300} height={34} rx={10} fill="#3A4044" {...O(5)} /></g>}
      {/* cables */}
      <path d="M-120 60 C -220 120 -200 260 -330 300" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M-120 60 C -220 120 -200 260 -330 300" fill="none" stroke="#3A3A3A" strokeWidth={9} strokeLinecap="round" />
      {/* magnet */}
      <path d="M-170 -190 H 40 Q 60 -190 60 -170 V -130 H -110 V 130 H 60 V 170 Q 60 190 40 190 H -170 Q -190 190 -190 170 V -170 Q -190 -190 -170 -190 Z" fill={`url(#rd-${id})`} {...O(7)} />
      <path d="M-170 -170 V 150" stroke="#fff" strokeWidth={7} opacity={0.3} strokeLinecap="round" />
      <rect x={-200} y={-145} width={30} height={290} fill="none" />
      {/* copper body + fins */}
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-96} y={-112 + i * 26} width={176} height={11} rx={4} fill={`url(#cu-${id})`} {...O(3)} />)}
      <rect x={-60} y={-120} width={104} height={240} rx={24} fill={`url(#cu-${id})`} {...O(6)} />
      <path d="M-40 -100 V 100" stroke="#FFE1BE" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
      {/* output horn */}
      <path d="M44 -34 H 140 L 230 -110 V 40 L 140 -6 H 44 Z" fill={`url(#st-${id})`} {...O(6)} />
      <ellipse cx={230} cy={-35} rx={18} ry={75} fill={on > 0 ? "#FFB27A" : "#4A5054"} {...O(5)} opacity={0.95} />
      {on > 0 && <ellipse cx={230} cy={-35} rx={10} ry={52} fill="#FFF1D6" opacity={0.8 * hum} />}
      {/* warning plate */}
      <rect x={-150} y={-176} width={150} height={30} rx={5} fill="#F3E6B8" {...O(3)} />
      <text x={-75} y={-154} fontFamily={MONO} fontWeight={700} fontSize={20} textAnchor="middle" fill={INK}>DANGER HV</text>
    </g>
  );
};
// a candy bar: red wrapper with a gold band, torn top showing chocolate. melt 0..1 sags and drips. Origin = centre of the wrapper
const CandyBar: React.FC<{ x?: number; y?: number; s?: number; rot?: number; melt?: number; id: string; t?: number }> = ({ x = 0, y = 0, s = 1, rot = 0, melt = 0, id, t = 0 }) => {
  const m = ez(melt), sag = 70 * m, drip = (i: number) => (120 + i * 90) * cl(melt * 1.4 - i * 0.18);
  const top = `M-90 -150 Q -70 ${-230 + sag * 0.2} -45 ${-210 + sag} Q -20 ${-235 + sag * 1.2} 0 ${-205 + sag} Q 25 ${-232 + sag} 45 ${-208 + sag * 0.9} Q 70 ${-228 + sag * 0.4} 90 -150 Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot - 6 * m}) scale(${s})`}>
      <defs><linearGradient id={`cb-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3E2014" /><stop offset="0.4" stopColor="#6E3E26" /><stop offset="1" stopColor="#3E2014" /></linearGradient>
        <linearGradient id={`wr-${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9E2E22" /><stop offset="0.35" stopColor="#E5553E" /><stop offset="1" stopColor="#8E281E" /></linearGradient></defs>
      <path d={top} fill={`url(#cb-${id})`} {...O(6)} />
      {m < 0.5 && [-40, 0, 40].map((xx) => <path key={xx} d={`M${xx} ${-205 + sag} V -160`} stroke="#2E170E" strokeWidth={5} opacity={0.6 * (1 - m * 2)} />)}
      <path d="M-55 -190 Q -40 -205 -20 -200" fill="none" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
      <path d="M-100 -160 L -92 -176 L -80 -158 L -66 -178 L -52 -160 L -38 -178 L -24 -160 L -10 -178 L 4 -160 L 18 -178 L 32 -160 L 46 -178 L 60 -160 L 74 -178 L 88 -160 L 100 -176 L 100 240 L -100 240 Z" fill={`url(#wr-${id})`} {...O(6)} />
      <rect x={-100} y={-40} width={200} height={70} fill={GOLD} {...O(4)} />
      <text x={0} y={14} fontFamily={MONO} fontWeight={700} fontSize={42} textAnchor="middle" fill={INK}>NUT BAR</text>
      <path d="M-80 -130 V 220" stroke="#fff" strokeWidth={10} opacity={0.22} strokeLinecap="round" />
      {/* drips over the wrapper */}
      {[-70, -15, 50].map((xx, i) => { const L = drip(i); return L > 4 ? <g key={i}>
        <path d={`M${xx - 14} -160 V ${-160 + L} A 14 14 0 0 0 ${xx + 14} ${-160 + L} V -160 Z`} fill={CHOC} {...O(4)} />
        <circle cx={xx - 4} cy={-160 + L - 4} r={4} fill="#fff" opacity={0.35} />
        {melt > 0.6 && <circle cx={xx} cy={-160 + L + 30 + ((t * 3 + i * 20) % 80)} r={9} fill={CHOC} {...O(3)} opacity={1 - ((t * 3 + i * 20) % 80) / 80} />}
      </g> : null; })}
    </g>
  );
};
// the gooey bar held up after melting (for hands)
const GooBar: React.FC<{ s?: number; t: number }> = ({ s = 1, t }) => (
  <g transform={`scale(${s}) rotate(-12)`}>
    <CandyBar y={-30} s={0.17} melt={1} id="goo" t={t} />
    <path d={`M-4 -8 Q -7 ${16 + Math.sin(t * 0.3) * 3} -2 ${36 + Math.sin(t * 0.2) * 4}`} fill="none" stroke={CHOC} strokeWidth={6} strokeLinecap="round" />
  </g>
);
// lab bench with an oscilloscope and dials. Origin = left end of the bench top
const Bench: React.FC<{ x: number; y: number; w: number; t: number; id: string; scope?: boolean }> = ({ x, y, w, t, id, scope = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={36} rx={6} fill="#5E4A3A" {...O(5)} />
    <rect x={0} y={4} width={w} height={8} fill="#fff" opacity={0.12} />
    <rect x={20} y={36} width={w - 40} height={600} fill="#3E4A48" {...O(5)} />
    {Array.from({ length: Math.max(1, Math.floor((w - 40) / 180)) }).map((_, i) => <g key={i}><rect x={40 + i * 180} y={60} width={150} height={110} rx={6} fill="#4A5856" {...O(4)} /><circle cx={115 + i * 180} cy={115} r={9} fill="#C9D0D3" {...O(3)} /></g>)}
    {scope && <g transform="translate(30 -230)">
      <rect x={0} y={0} width={260} height={230} rx={18} fill="#4E5B58" {...O(6)} />
      <rect x={24} y={24} width={160} height={130} rx={12} fill="#10261C" {...O(4)} />
      <path d={`M30 ${90} ${Array.from({ length: 30 }).map((_, i) => `L ${30 + i * 5} ${90 + Math.sin(i * 0.8 + t * 0.4) * 30 * Math.sin(i * 0.11)}`).join(" ")}`} fill="none" stroke="#6CFFB0" strokeWidth={4} />
      <circle cx={220} cy={60} r={16} fill="#C9D0D3" {...O(4)} /><circle cx={220} cy={120} r={16} fill="#C9D0D3" {...O(4)} /><circle cx={110} cy={195} r={9} fill={RED} {...O(3)} />
    </g>}
  </g>
);
// the 1945 lab: tiled wall, window with a turning radar dish on the roof outside, shelves of tubes, wall thermometer
const Lab: React.FC<{ t: number; id: string; floor?: number }> = ({ t, id, floor = 1500 }) => {
  const dish = Math.sin(t * 0.05);
  return (
    <g>
      <rect x={-400} y={-400} width={SW + 800} height={floor + 400} fill="#9DB0A8" />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M-400 ${-300 + i * 80} H ${SW + 400}`} stroke="#8DA198" strokeWidth={3} />)}
      {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${-400 + i * 120} -400 V ${floor}`} stroke="#8DA198" strokeWidth={3} />)}
      <rect x={-400} y={floor - 380} width={SW + 800} height={380} fill="#4F6660" />
      <rect x={-400} y={floor - 392} width={SW + 800} height={16} fill="#3E524D" />
      {/* window + dish */}
      <rect x={560} y={330} width={440} height={520} rx={8} fill="#5A4A3C" {...O(6)} />
      <rect x={580} y={350} width={400} height={480} fill="#BFD6E2" />
      <rect x={580} y={700} width={400} height={130} fill="#7A8A92" />
      <g transform={`translate(780 650) scale(${0.35 + 0.65 * Math.abs(dish)} 1)`}>
        <path d="M-120 -40 Q 0 120 120 -40 Q 0 20 -120 -40 Z" fill="#DDE3E6" {...O(5)} /><path d="M0 40 V 100" stroke={INK} strokeWidth={10} /><circle cx={0} cy={-10} r={10} fill={INK} />
      </g>
      <path d="M780 350 V 830 M580 590 H 980" stroke="#5A4A3C" strokeWidth={14} />
      {/* shelves */}
      <rect x={-60} y={520} width={460} height={18} fill="#5A4A3C" {...O(4)} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-20 + i * 88} 520)`}><rect x={0} y={-90} width={46} height={90} rx={20} fill="#D8E6E8" opacity={0.85} {...O(4)} /><rect x={6} y={-12} width={34} height={12} fill={i % 2 ? COPPER : "#7A8A92"} /></g>)}
      <rect x={-60} y={740} width={460} height={18} fill="#5A4A3C" {...O(4)} />
      {[0, 1, 2].map((i) => <rect key={i} x={-30 + i * 140} y={650} width={110} height={90} rx={10} fill={i === 1 ? COPPER : "#6E7A7E"} {...O(4)} />)}
      {/* thermometer */}
      <g transform="translate(470 760)"><rect x={-22} y={-150} width={44} height={200} rx={22} fill="#F3EEE2" {...O(4)} /><rect x={-6} y={-60} width={12} height={90} fill={RED} /><circle cx={0} cy={30} r={14} fill={RED} {...O(3)} /><text x={0} y={-118} fontFamily={MONO} fontWeight={700} fontSize={20} textAnchor="middle" fill={INK}>70°</text></g>
      <rect x={-400} y={floor} width={SW + 800} height={800} fill="#3A3F3C" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-400 + i * 200} ${floor} L ${-900 + i * 300} ${floor + 800}`} stroke="#2E3330" strokeWidth={4} />)}
      <rect x={-400} y={floor} width={SW + 800} height={10} fill="#2A2E2C" />
    </g>
  );
};
// a paper bag of kernels; puff 0..1 swells it. Origin = bag bottom centre
const PopBag: React.FC<{ x: number; y: number; s?: number; puff?: number; t: number; rot?: number }> = ({ x, y, s = 1, puff = 0, t, rot = 0 }) => {
  const w = 120 + 40 * puff, j = puff > 0.2 ? Math.sin(t * 3) * 4 * puff : 0;
  return (
    <g transform={`translate(${x + j} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M${-w} 0 Q ${-w - 20 * puff} -150 ${-w + 10} -300 L ${w - 10} -300 Q ${w + 20 * puff} -150 ${w} 0 Z`} fill="#E4CFA2" {...O(6)} />
      <path d={`M${-w + 10} -300 L ${-w + 26} -330 L ${-w + 50} -300 L ${-w + 74} -330 L ${-w + 98} -300 L ${-w + 122} -330 L ${w - 10} -300`} fill="#E4CFA2" {...O(5)} />
      <path d={`M${-w + 30} -260 V -30`} stroke="#fff" strokeWidth={9} opacity={0.3} strokeLinecap="round" />
      <rect x={-90} y={-200} width={180} height={64} fill={RED} {...O(4)} />
      <text x={0} y={-155} fontFamily={MONO} fontWeight={700} fontSize={34} textAnchor="middle" fill="#FFF4D6">POPCORN</text>
      {Array.from({ length: 7 }).map((_, i) => <ellipse key={i} cx={-60 + i * 20} cy={-300 + Math.sin(t * 2 + i) * 6 * puff} rx={12} ry={9} fill={GOLD} {...O(3)} />)}
    </g>
  );
};
// one popped kernel. Origin = centre
const Kernel: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 30, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {[[-0.4, -0.3], [0.4, -0.35], [0, 0.3], [-0.45, 0.25], [0.45, 0.25]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.55} fill="#FFF8E6" stroke={INK} strokeWidth={4} />)}
    {[[-0.4, -0.3], [0.4, -0.35], [0, 0.3], [-0.45, 0.25], [0.45, 0.25]].map(([a, b], i) => <circle key={`f${i}`} cx={a * r} cy={b * r} r={r * 0.5} fill="#FFF8E6" />)}
    <ellipse cx={0} cy={r * 0.1} rx={r * 0.25} ry={r * 0.18} fill={GOLD} />
    <circle cx={-r * 0.3} cy={-r * 0.4} r={r * 0.14} fill="#fff" />
  </g>
);
// kettle with an egg inside (lid off); shake 0..1. Origin = kettle bottom centre
const Kettle: React.FC<{ x: number; y: number; s?: number; shake?: number; t: number; id: string; egg?: boolean }> = ({ x, y, s = 1, shake = 0, t, id, egg = true }) => {
  const j = Math.sin(t * 3.3) * 6 * shake, r = Math.sin(t * 2.1) * 3 * shake;
  return (
    <g transform={`translate(${x + j} ${y}) rotate(${r}) scale(${s})`}>
      <MetalDefs id={id} />
      <path d="M-150 -60 Q -230 -120 -200 -200" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M-150 -60 Q -230 -120 -200 -200" fill="none" stroke="#9AA2A6" strokeWidth={12} strokeLinecap="round" />
      <path d="M-160 0 Q -190 -180 -110 -230 H 110 Q 190 -180 160 0 Z" fill={`url(#st-${id})`} {...O(7)} />
      <path d="M110 -150 Q 200 -170 240 -250" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M110 -150 Q 200 -170 240 -250" fill="none" stroke="#9AA2A6" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={0} cy={-230} rx={110} ry={22} fill="#3A4044" {...O(5)} />
      {egg && <g transform={`translate(0 ${-240 + Math.sin(t * 4) * 5 * shake})`}><path d="M-38 0 Q -40 -70 0 -76 Q 40 -70 38 0 Z" fill="#F6EEDC" {...O(5)} /><ellipse cx={-14} cy={-46} rx={8} ry={14} fill="#fff" /></g>}
      <path d="M-120 -200 Q -150 -110 -130 -20" fill="none" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
    </g>
  );
};
// splat of egg (white + yolk). Origin = centre
const Splat: React.FC<{ x: number; y: number; s: number; seed?: number }> = ({ x, y, s, seed = 1 }) => {
  const pts = Array.from({ length: 18 }).map((_, i) => { const a = (i / 18) * Math.PI * 2, r = (i % 2 ? 70 : 110) * (0.8 + rnd(seed + i) * 0.5); return `${Math.cos(a) * r} ${Math.sin(a) * r}`; });
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={s > 0.02 ? 1 : 0}>
    <path d={`M${pts.join(" L")} Z`} fill="#FBF6E8" {...O(5)} />
    <circle cx={6} cy={4} r={46} fill="#F5B82E" {...O(5)} /><circle cx={-8} cy={-10} r={12} fill="#FFF2C0" />
  </g>;
};
// 1947 Radarange: a fridge-sized steel cabinet. Origin = bottom centre (height 1000 at s=1)
const Radarange: React.FC<{ x: number; y: number; s?: number; t: number; id: string; on?: boolean }> = ({ x, y, s = 1, t, id, on = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <MetalDefs id={id} />
    <rect x={-230} y={-1000} width={460} height={1000} rx={26} fill={`url(#st-${id})`} {...O(8)} />
    <rect x={-190} y={-950} width={380} height={80} rx={8} fill="#2E3336" {...O(5)} />
    <text x={0} y={-896} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" fill={GOLD}>RADARANGE</text>
    <rect x={-190} y={-830} width={380} height={300} rx={14} fill="#3A4044" {...O(6)} />
    <rect x={-160} y={-800} width={320} height={240} rx={10} fill={on ? "#FFB27A" : "#20262A"} opacity={0.9} {...O(4)} />
    {on && <Glow id={`rr-${id}`} x={0} y={-680} r={260} color={ORANGE} op={0.4 + Math.sin(t * 0.5) * 0.08} />}
    {[-120, -40, 40, 120].map((xx) => <g key={xx}><circle cx={xx} cy={-460} r={26} fill="#E8ECEE" {...O(5)} /><path d={`M${xx} -460 L ${xx + 14} -476`} stroke={INK} strokeWidth={5} /></g>)}
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-190} y={-380 + i * 40} width={380} height={14} rx={7} fill="#5C6468" opacity={0.7} />)}
    <rect x={-210} y={-40} width={420} height={40} fill="#2E3336" {...O(5)} />
    <path d="M-200 -980 V -60" stroke="#fff" strokeWidth={12} opacity={0.25} strokeLinecap="round" />
  </g>
);
// today's microwave on a counter. Origin = bottom left
const Micro: React.FC<{ x: number; y: number; s?: number; t: number; secs: number; puff?: number; open?: number }> = ({ x, y, s = 1, t, secs, puff = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={0} y={-330} width={560} height={330} rx={26} fill="#E9ECEE" {...O(7)} />
    <rect x={30} y={-300} width={360} height={270} rx={16} fill="#2A2420" {...O(5)} />
    <rect x={44} y={-286} width={332} height={242} rx={10} fill="#FFC27A" opacity={0.92} />
    <ellipse cx={210} cy={-70} rx={130} ry={20} fill="#E8D8BC" {...O(3)} />
    <g transform={`translate(${210 + Math.sin(t * 0.08) * 26} -86) scale(${0.7 + puff * 0.35})`}><PopBag x={0} y={0} s={0.45} puff={puff} t={t} /></g>
    <rect x={44} y={-286} width={332} height={242} rx={10} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={10} />
    <rect x={410} y={-300} width={120} height={60} rx={8} fill="#18221C" {...O(4)} />
    <text x={470} y={-257} fontFamily={MONO} fontWeight={700} fontSize={36} textAnchor="middle" fill="#6CFFB0">{`${Math.floor(secs / 60)}:${String(Math.max(0, Math.floor(secs % 60))).padStart(2, "0")}`}</text>
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={420 + (i % 3) * 36} y={-220 + Math.floor(i / 3) * 40} width={28} height={28} rx={6} fill="#C9D0D3" {...O(3)} />)}
    <path d="M30 -310 H 540" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
  </g>
);
// a one-dollar bill (generic). Origin = centre
const Bill: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300 + 10} y={-128 + 14} width={600} height={256} rx={8} fill="#000" opacity={0.25} />
    <rect x={-300} y={-128} width={600} height={256} rx={8} fill="#D9E4CF" {...O(5)} />
    <rect x={-280} y={-108} width={560} height={216} rx={6} fill="none" stroke="#5E7F5A" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={70} ry={86} fill="#BFD0B4" stroke="#5E7F5A" strokeWidth={5} />
    <circle cx={0} cy={-20} r={26} fill="#5E7F5A" opacity={0.6} /><path d="M-40 50 Q 0 10 40 50" fill="#5E7F5A" opacity={0.6} />
    {[[-240, -60], [240, -60], [-240, 70], [240, 70]].map(([a, b], i) => <text key={i} x={a} y={b} fontFamily={MONO} fontWeight={700} fontSize={56} textAnchor="middle" fill="#3E5F3A">1</text>)}
    <text x={-150} y={10} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle" fill="#3E5F3A">ONE</text>
    <text x={150} y={10} fontFamily={MONO} fontWeight={700} fontSize={28} textAnchor="middle" fill="#3E5F3A">DOLLAR</text>
  </g>
);
const QMarks: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) => (
  <g opacity={k}>{[0, 1, 2].map((i) => <T key={i} x={x + i * 70 - 70} y={y - Math.abs(Math.sin(t * 0.15 + i)) * 30 - i * 20} size={70 + i * 14} color="#FFF4D6" outline w={900}>?</T>)}</g>
);

// ---------- shots ----------
// 1 (hook): ECU of his shirt pocket, the candy bar melts -> his face, shocked, sticky fingers -> he looks around: nothing hot. Frame 0 = loop target.
const PocketECU: React.FC<{ t: number; melt: number }> = ({ t, melt }) => (
  <g>
    <defs><linearGradient id="coat" gradientUnits="userSpaceOnUse" x1="-200" y1="0" x2="1280" y2="0"><stop offset="0" stopColor="#C9C6BE" /><stop offset="0.5" stopColor="#F1EEE6" /><stop offset="1" stopColor="#DAD6CC" /></linearGradient></defs>
    <rect x={-1400} y={-1900} width={3900} height={5200} fill="url(#coat)" />
    <path d="M-1400 -1900 L 748 -1900 L -60 1000 L -1400 1000 Z" fill="#DCE6EC" />
    <path d="M315 -1900 L 456 -1900 L 60 420 L 0 480 L -20 380 Z" fill="#9E2A2B" {...O(7)} />
    <path d="M748 -1900 L -60 1000" fill="none" stroke={INK} strokeWidth={9} />
    <path d="M825 -1900 L 20 1080 L -1400 1600" fill="none" stroke="#B9B5AA" strokeWidth={26} opacity={0.6} />
    <circle cx={120} cy={1260} r={22} fill="#E4E0D4" {...O(5)} /><circle cx={60} cy={1600} r={22} fill="#E4E0D4" {...O(5)} />
    <Glow id="p1g" x={-120} y={900} r={760} color={ORANGE} op={0.3} />
    <Waves x={-300} y={1000} t={t} spread={50} len={1300} n={5} op={0.25} />
    <CandyBar x={590} y={1010} s={1.25} melt={melt} id="p1c" t={t} />
    {/* pocket front */}
    <path d="M360 1060 H 860 V 1440 Q 610 1500 360 1440 Z" fill="#E8E4DA" {...O(8)} />
    <path d="M380 1090 H 840 M 380 1090 V 1420 M 840 1090 V 1420" fill="none" stroke="#B9B5AA" strokeWidth={4} strokeDasharray="12 10" />
    {melt > 0.3 && <path d={`M${450} 1062 Q 590 ${1062 + 260 * kk(melt, 0.3, 1)} 760 1062 Z`} fill={CHOC} opacity={0.5} />}
    <path d="M370 1075 H 850" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
  </g>
);
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42, 0.73]);
  if (c === 0) return <PocketECU t={t} melt={kk(u, 0.03, 0.38)} />;
  if (c === 1) {
    const v = (u - 0.42) / 0.31;
    return (
      <g>
        <Sky l="lab" id="s1s" />
        <Lyr id="s1b" z={2.4} haze={LIGHT.lab.haze}><Lab t={t} id="s1l" /></Lyr>
        <Glow id="s1g" x={-80} y={1100} r={700} color={ORANGE} op={0.35} />
        {ST({ t, x: 520, y: 2260, s: 3.1, id: "s1p", expr: v < 0.15 ? "calm" : "shocked", fx: v > 0.3 ? ["sweat"] : [], look: v < 0.15 ? 0 : 6,
          pose: { lean: -4, tilt: v < 0.15 ? 14 : -6, armR: [lerp(40, 118, kk(v, 0.1, 0.35)), lerp(20, 44, v)], armL: [-14, 20] }, hold: v > 0.15 ? <GooBar s={1.1} t={t} /> : undefined })}
      </g>
    );
  }
  const v = (u - 0.73) / 0.27;
  return (
    <g>
      <Sky l="lab" id="s1s3" />
      <Lyr id="s1b3" z={1.6} haze={LIGHT.lab.haze}><Lab t={t} id="s1l3" /></Lyr>
      <Lyr id="s1m" z={0.4}><Magnetron x={200} y={1250} s={0.85} t={t} id="s1m" /><Bench x={-200} y={1490} w={600} t={t} id="s1bn" scope={false} /></Lyr>
      <Waves x={400} y={1220} t={t} spread={60} len={900} n={6} op={0.45} />
      {ST({ t, x: 700, y: 1830, s: 1.6, id: "s1p3", expr: "worried", look: Math.sin(t * 0.12) * 8, pose: { lean: 0, tilt: Math.sin(t * 0.12) * 10, armR: [105, 35], armL: [-30, 40] }, hold: <GooBar s={1} t={t} /> })}
      <QMarks x={720} y={1060} t={t} k={kk(v, 0.1, 0.4)} />
    </g>
  );
};
// 2: 1945, Raytheon lab: Percy beside the magnetron (name tag) -> close-up of the magnetron, rack focus out to the radar dish
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.51]);
  if (c === 0) return (
    <g>
      <Sky l="lab" id="s2s" />
      <Lyr id="s2b" z={1.8} haze={LIGHT.lab.haze}><Lab t={t} id="s2l" /></Lyr>
      <Lyr id="s2m" z={0.3}><Bench x={480} y={1440} w={700} t={t} id="s2bn" /><Magnetron x={780} y={1180} s={0.62} t={t} id="s2m" stand={false} /></Lyr>
      <Waves x={920} y={1150} t={t} spread={60} len={600} n={5} op={0.3} />
      {ST({ t, x: 330, y: 1820, s: 1.75, id: "s2p", expr: "happy", look: 5, pose: { lean: -2, tilt: 4, armR: [70, 70], armL: [-40, 60] } })}
      <Tag x={60} y={240} k={kk(u, 0.02, 0.18)} text="RAYTHEON LAB · 1945" />
      <Tag x={110} y={1000} k={kk(u, 0.25, 0.36)} text="PERCY SPENCER" size={40} />
    </g>
  );
  const v = (u - 0.51) / 0.49;
  return (
    <g>
      <Sky l="lab" id="s2s2" />
      <Lyr id="s2b2" z={2.2} haze={LIGHT.lab.haze}><g transform="translate(540 800) scale(1.9) translate(-780 -600)"><Lab t={t} id="s2l2" /></g></Lyr>
      <Lyr id="s2m2" z={0}><Magnetron x={430} y={1240} s={1.45} t={t} id="s2m2" /></Lyr>
      <Waves x={760} y={1190} t={t} spread={60} len={700} n={6} op={0.4} />
      <g opacity={kk(v, 0.05, 0.2) * (1 - kk(v, 0.5, 0.6))}><Tag x={110} y={820} k={1} text="MAGNETRON" size={54} /></g>
      <g opacity={kk(v, 0.6, 0.7)}><Tag x={580} y={700} k={1} text="RADAR" size={54} /></g>
    </g>
  );
};
// 3: REWIND -> the boy leaves school -> spool mill from sunrise to sunset
const Spools: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 7 }).map((_, i) => { const x = -60 + i * 190, spin = (t * 9 + i * 40) % 360;
      return <g key={i} transform={`translate(${x} 1280)`}>
        <rect x={-6} y={-260} width={12} height={260} fill="#5A4A3C" />
        {[0, 1].map((k) => <g key={k} transform={`translate(0 ${-80 - k * 130})`}>
          <rect x={-44} y={-48} width={88} height={96} rx={10} fill="#E6D2A8" {...O(4)} />
          {[-24, 0, 24].map((o) => <path key={o} d={`M-40 ${o + ((spin / 30) % 12) - 6} H 40`} stroke="#B8946A" strokeWidth={6} />)}
          <rect x={-56} y={-56} width={112} height={14} rx={6} fill="#8A6A4A" {...O(3)} /><rect x={-56} y={42} width={112} height={14} rx={6} fill="#8A6A4A" {...O(3)} />
        </g>)}
      </g>; })}
    <rect x={-400} y={1280} width={SW + 800} height={60} fill="#6A5240" {...O(5)} />
    <path d={`M-400 300 H ${SW + 400}`} stroke="#3A2E24" strokeWidth={18} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-40 + i * 220} 300 L ${-40 + i * 220 + 30} 1000`} stroke="#3A2E24" strokeWidth={8} strokeDasharray="30 10" strokeDashoffset={-t * 6} />)}
  </g>
);
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.14, 0.45]);
  if (c === 0) return (
    <g>
      <g transform={`translate(${-u * 900} 0)`}><Sky l="lab" id="s3r" /><Lab t={t} id="s3rl" /></g>
      <rect width={SW} height={SH} fill="#000" opacity={0.25} />
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={0} y={(i * 70 + t * 40) % SH} width={SW} height={6} fill="#fff" opacity={0.18} />)}
      <T x={540} y={980} size={120} color="#FFF4D6" outline w={900}>◀◀ REWIND</T>
    </g>
  );
  if (c === 1) {
    const v = (u - 0.14) / 0.31;
    return (
      <g>
        <Sky l="sepia" id="s3s" />
        <Lyr id="s3b" z={1.6} haze={LIGHT.sepia.haze}>
          <rect x={-400} y={1300} width={SW + 800} height={900} fill="#8A7458" />
          <g transform="translate(700 1300)"><path d="M-300 0 V -520 L 0 -760 L 300 -520 V 0 Z" fill="#B0563E" {...O(7)} />
            <rect x={-80} y={-300} width={160} height={300} fill="#5A3A28" {...O(6)} /><rect x={-170} y={-470} width={340} height={70} fill="#F3E6C8" {...O(5)} />
            <T x={0} y={-418} size={52} w={900}>SCHOOL</T><path d="M0 -760 V -880 M0 -880 L 60 -860 L 0 -840" stroke={INK} strokeWidth={8} fill={RED} /></g>
        </Lyr>
        {ST({ kit: BOY, t, x: lerp(560, 140, ez(v)), y: 1640, s: 1.45, id: "s3b", expr: "sad", look: -2, pose: walkP(t, 10), flip: true })}
        <Tag x={60} y={240} k={kk(v, 0.05, 0.3)} text="MAINE · 1900s" />
      </g>
    );
  }
  const v = (u - 0.45) / 0.55, sun = kk(u, 0.7, 0.92);
  const sky = `rgb(${lerp(255, 230, sun)}, ${lerp(196, 120, sun)}, ${lerp(140, 80, sun)})`;
  return (
    <g>
      <Sky l="sepia" id="s3s2" />
      <Lyr id="s3m" z={1.8} haze={LIGHT.sepia.haze}>
        <rect x={-400} y={-400} width={SW + 800} height={2000} fill="#7A6248" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={-20 + i * 380} y={420} width={260} height={360} fill={sky} {...O(6)} />
          <circle cx={-20 + i * 380 + lerp(40, 220, sun)} cy={420 + 300 - Math.sin(sun * Math.PI) * 240} r={40} fill="#FFF0C0" opacity={0.9} />
          <path d={`M${110 + i * 380} 420 V 780 M${-20 + i * 380} 600 H ${240 + i * 380}`} stroke="#4A3A2C" strokeWidth={10} /></g>)}
        <Spools t={t} />
      </Lyr>
      <Rays id="s3ry" x={500} y={500} angle={-18} spread={40} color="#FFE2A8" op={0.3} />
      <rect x={-400} y={1500} width={SW + 800} height={800} fill="#4A3A2C" />
      <rect x={300} y={1290} width={600} height={220} rx={12} fill="#5A4A3C" {...O(6)} />
      <g transform="translate(600 1280)"><rect x={-90} y={-150} width={180} height={150} rx={10} fill="#E6D2A8" {...O(5)} />{[-50, 0, 50].map((o) => <path key={o} d={`M-86 ${-75 + o * 0.9 + ((t * 2) % 10)} H 86`} stroke="#B8946A" strokeWidth={8} />)}</g>
      {ST({ kit: BOY, t, x: 390, y: 1760, s: 1.5, id: "s3b2", expr: v < 0.5 ? "determined" : "worried", fx: v > 0.5 ? ["sweat"] : [], look: 6,
        pose: { lean: 10, tilt: 6, armR: [70 + Math.sin(t * 0.5) * 12, 40], armL: [60 + Math.cos(t * 0.5) * 12, 50] } })}
      <Tag x={60} y={240} k={kk(v, 0.02, 0.2)} text="AGE 12 · SPOOL MILL" />
    </g>
  );
};
// 4: Titanic headline -> his eyes over the paper -> night watch on a navy ship, reading by lantern
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) {
    const v = u / 0.4, peek = kk(v, 0.5, 0.75);
    return (
      <g>
        <Sky l="sepia" id="s4s" />
        <Lyr id="s4b" z={2} haze={LIGHT.sepia.haze}><rect x={-400} y={-400} width={SW + 800} height={SH + 800} fill="#8A7458" /><Rays id="s4r" x={900} y={0} angle={20} op={0.25} /></Lyr>
        <g transform={`translate(540 ${lerp(1180, 1300, peek)}) rotate(-4)`}>
          {ST({ kit: { ...BOY, hat: "none", hair: "side", hairC: "#6B5A48" }, t, x: 0, y: lerp(330, 10, peek), s: 1.9, id: "s4p", expr: "starry", fx: peek > 0.5 ? ["sparkle"] : [], look: 0, pose: { tilt: -6 } })}
          <rect x={-420} y={-560} width={840} height={760} fill="#EFE6D0" {...O(7)} />
          <T x={0} y={-460} size={52} w={900}>THE DAILY HERALD</T>
          <path d="M-390 -430 H 390 M -390 -418 H 390" stroke={INK} strokeWidth={4} />
          <T x={0} y={-330} size={108} w={900}>TITANIC SINKS</T>
          <T x={0} y={-262} size={38} w={700}>WIRELESS MEN CALL FOR HELP</T>
          <g transform="translate(-170 -40)"><rect x={-200} y={-170} width={400} height={300} fill="#CFC3A6" {...O(4)} />
            <path d="M-170 60 L 150 60 L 120 110 L -140 110 Z" fill={INK} /><rect x={-90} y={20} width={180} height={40} fill="#3A3A3A" />
            {[-60, -10, 40].map((x0) => <rect key={x0} x={x0} y={-30} width={22} height={50} fill="#C8402E" {...O(2)} />)}
            <path d="M-200 110 Q 0 90 200 110 V 130 H -200 Z" fill="#7A8A92" />
            {[0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 26} -60 q 14 -14 28 0`} fill="none" stroke={INK} strokeWidth={4} opacity={(Math.floor(t / 6) + i) % 3 === 0 ? 1 : 0.3} />)}</g>
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M60 ${-170 + i * 34} H ${330 - (i % 3) * 40}`} stroke={INK} strokeWidth={6} opacity={0.35} />)}
          <Hand x={-500} y={-120} rot={-8} s={0.9} grip="pinch" arm={300} c={INK} />
          <Hand x={500} y={-120} rot={188} s={0.9} grip="pinch" arm={300} c={INK} />
        </g>
        <g transform={`translate(0 ${-(1 - peek) * 0})`} />
      </g>
    );
  }
  const v = (u - 0.4) / 0.6, sea = (x: number, k: number) => 1500 + Math.sin(x * 0.01 + t * 0.06 + k) * 18;
  return (
    <g>
      <Sky l="night" id="s4n" />
      <Lyr id="s4f" z={2.4} haze={LIGHT.night.haze}>
        <circle cx={820} cy={340} r={70} fill="#F4F1DA" /><Glow id="s4mg" x={820} y={340} r={260} color="#BFD4FF" op={0.35} />
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={rnd(i) * SW} cy={rnd(i + 9) * 900} r={2 + rnd(i + 3) * 3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 0.1 + i)} />)}
        <path d={`M-400 1500 ${Array.from({ length: 40 }).map((_, i) => `L ${-400 + i * 50} ${sea(-400 + i * 50, 0)}`).join(" ")} V 2300 H -400 Z`} fill="#1E2E4A" />
      </Lyr>
      <rect x={-400} y={1520} width={SW + 800} height={800} fill="#5A4636" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-400 ${1560 + i * 50} H ${SW + 400}`} stroke="#4A3A2C" strokeWidth={4} />)}
      <path d="M-400 1260 H 1500 M-400 1380 H 1500" stroke="#C9C0AE" strokeWidth={12} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-100 + i * 160} 1250 V 1530`} stroke="#C9C0AE" strokeWidth={14} />)}
      <g transform="translate(820 1120)"><path d="M0 -300 V 0" stroke={INK} strokeWidth={8} /><rect x={-40} y={0} width={80} height={110} rx={14} fill="#3A3A3A" {...O(5)} />
        <rect x={-28} y={14} width={56} height={80} rx={8} fill="#FFD38A" /><Glow id="s4l" x={0} y={54} r={420} color="#FFB867" op={0.55 + Math.sin(t * 0.4) * 0.05} /></g>
      <rect x={160} y={1460} width={300} height={140} rx={8} fill="#7A5A3E" {...O(6)} />
      {ST({ kit: SAILOR, t, x: 360, y: 1690, s: 1.55, id: "s4s", expr: "determined", look: 6, pose: { hipY: -70, legL: [86, -86], legR: [94, -94], lean: 12, tilt: 14, armR: [88, 40], armL: [76, 52] },
        hold: <g transform="rotate(-10)"><rect x={-20} y={-90} width={150} height={110} rx={6} fill="#2F5E8A" {...O(5)} /><rect x={-14} y={-84} width={70} height={98} fill="#F3EEE2" /><rect x={60} y={-84} width={64} height={98} fill="#F3EEE2" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M-6 ${-70 + i * 20} H 46 M68 ${-70 + i * 20} H 116`} stroke={INK} strokeWidth={3} opacity={0.4} />)}<path d={`M56 -84 V 14`} stroke={INK} strokeWidth={4} /></g> })}
      {Array.from({ length: 6 }).map((_, i) => { const k = ((t * 0.02 + i / 6) % 1); return <T key={i} x={520 + i * 60 + Math.sin(t * 0.1 + i) * 30} y={1300 - k * 500} size={46} color="#FFE2A8" w={900}><tspan opacity={1 - k}>{i % 2 ? "·–" : "–·"}</tspan></T>; })}
      <Tag x={60} y={240} k={kk(v, 0.05, 0.25)} text="U.S. NAVY · NIGHT WATCH" />
    </g>
  );
};
// 5: wartime factory: magnetrons on the line, the counter rolls 100 -> 2,600 a day
const MiniMag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 -90 H 20 V -66 H -26 V -24 H 20 V 0 H -50 Z" fill="#C8402E" {...O(4)} />
    <rect x={-20} y={-76} width={40} height={66} rx={10} fill={COPPER} {...O(4)} /><path d="M20 -50 H 46 L 60 -66 V -20 L 46 -36 H 20 Z" fill="#9AA2A6" {...O(3)} />
  </g>
);
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, n = Math.round(lerp(100, 2600, kk(u, 0.6, 0.82)) / 10) * 10, speed = lerp(2, 14, kk(u, 0.6, 0.82));
  const off = (t * speed) % 140;
  return (
    <g>
      <Sky l="lab" id="s5s" />
      <Lyr id="s5b" z={2} haze={LIGHT.lab.haze}>
        <rect x={-400} y={-400} width={SW + 800} height={2000} fill="#8A9A92" />
        {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={-200 + i * 260} y={180} width={180} height={300} fill="#CFE0E6" {...O(5)} /><path d={`M${-110 + i * 260} 180 V 480`} stroke="#5A6A64" strokeWidth={8} /></g>)}
        {Array.from({ length: 5 }).map((_, i) => ST({ kit: WORKER(["#3F6FA8", "#5E8C5A", "#C05A6A", "#D9A441", "#7A6AA8"][i], i % 2 ? "#A06F4C" : undefined), t: t + i * 9, x: -80 + i * 260, y: 1150, s: 0.8, id: `s5w${i}`, expr: "determined", pose: { lean: 12, armR: [70 + Math.sin(t * 0.5 + i) * 15, 30], armL: [60, 40] } }))}
        <rect x={-400} y={1150} width={SW + 800} height={60} fill="#4B5257" {...O(4)} />
      </Lyr>
      {/* the line */}
      <rect x={-400} y={1440} width={SW + 800} height={70} fill="#4B5257" {...O(5)} />
      {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={-400 + i * 70 + (off % 70)} cy={1475} r={10} fill="#9AA2A6" {...O(2)} />)}
      {Array.from({ length: 12 }).map((_, i) => <MiniMag key={i} x={-280 + i * 140 + off} y={1440} s={1.1} />)}
      <rect x={-400} y={1510} width={SW + 800} height={800} fill="#3A3F3C" />
      {ST({ kit: PERCY, t, x: 300, y: 1880, s: 1.6, id: "s5p", expr: u > 0.8 ? "laugh" : "determined", look: 6, pose: { lean: 4, tilt: 4, armR: [108, 18], armL: [-30, 40] } })}
      {/* counter board */}
      <g transform="translate(640 900)">
        <rect x={-300} y={-150} width={600} height={300} rx={20} fill="#1C2220" {...O(7)} />
        <text x={0} y={-80} fontFamily={MONO} fontWeight={700} fontSize={40} textAnchor="middle" fill="#C9D0D3">MAGNETRONS / DAY</text>
        <text x={0} y={60} fontFamily={MONO} fontWeight={700} fontSize={130} textAnchor="middle" fill={u > 0.82 ? GOLD : "#6CFFB0"}>{n.toLocaleString("en-US")}</text>
        {u > 0.82 && <Glow id="s5g" x={0} y={20} r={320} color={GOLD} op={0.35} />}
      </g>
      <Tag x={60} y={240} k={kk(u, 0.02, 0.2)} text="WORLD WAR II · RAYTHEON" />
    </g>
  );
};
// 6: back in the lab: the coworker shrugs, Percy doesn't (X) -> push into his eyes: the glint of the magnetron, an idea
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.68]);
  if (c === 0) {
    const v = u / 0.68;
    return (
      <g>
        <Sky l="lab" id="s6s" />
        <Lyr id="s6b" z={1.8} haze={LIGHT.lab.haze}><Lab t={t} id="s6l" /></Lyr>
        {ST({ kit: COWORK, t, x: 300, y: 1820, s: 1.5, id: "s6c", expr: "sly", look: 6, pose: { armR: [130, -110], armL: [-130, 110], tilt: 10 } })}
        {ST({ t, x: 760, y: 1820, s: 1.5, id: "s6p", expr: "determined", look: -6, flip: true, pose: { armR: [100, 35], armL: [-20, 40] }, hold: <GooBar t={t} /> })}
        <Bubble x={300} y={1020} s={popS(t, d * 0.08)} text="MEH." tail={[-20, 90]} />
        <g opacity={kk(v, 0.7, 0.8)}><path d="M120 1050 L 480 1500 M480 1050 L 120 1500" stroke={RED} strokeWidth={30} strokeLinecap="round" opacity={0.85} /></g>
      </g>
    );
  }
  const v = (u - 0.68) / 0.32;
  return (
    <g>
      <Sky l="lab" id="s6s2" />
      <Lyr id="s6b2" z={2.6} haze={LIGHT.lab.haze}><Lab t={t} id="s6l2" /><Magnetron x={900} y={1100} s={0.9} t={t} id="s6m" /></Lyr>
      <Bokeh t={t} n={18} colors={["#FFB070", "#FFD38A", "#9CC8FF"]} y0={500} y1={1300} />
      {ST({ t, x: 470, y: 2460, s: 3.4, id: "s6p2", expr: v < 0.22 ? "sly" : "starry", fx: v > 0.22 ? ["sparkle"] : [], look: 6, pose: { tilt: 4 } })}
      <g opacity={0.7}>{[0, 1].map((i) => <path key={i} d={`M${470 + 3.4 * (i ? 36 : -8) * 1.0 - 30} ${2460 - 3.4 * 336} q 20 -14 40 0`} stroke="#FFB070" strokeWidth={8} fill="none" />)}</g>
      <g transform={`translate(820 900) scale(${popS(t, d * 0.78) * 1.6})`} opacity={popS(t, d * 0.78) > 0 ? 1 : 0}><Bulb x={0} y={0} acc={GOLD} /></g>
    </g>
  );
};
// 7: close-up: his hand brings a bag of kernels to the horn; rack focus from his face (behind) to the bag; the bag starts to puff
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, puff = kk(u, 0.55, 1);
  return (
    <g>
      <Sky l="lab" id="s7s" />
      <Lyr id="s7b" z={2.6} haze={LIGHT.lab.haze}><g transform="translate(540 900) scale(1.6) translate(-500 -800)"><Lab t={t} id="s7l" /></g></Lyr>
      <Lyr id="s7f" z={1.3} haze={LIGHT.lab.haze}>{ST({ t, x: 240, y: 2050, s: 2.3, id: "s7p", expr: "determined", look: 7, pose: { tilt: 8, lean: 6 } })}</Lyr>
      <Lyr id="s7m" z={0}><Magnetron x={980} y={1120} s={1.2} t={t} id="s7m" stand={false} />
        <Waves x={760} y={1080} t={t} dir={180} spread={50} len={400} n={6} op={0.6} />
        <g transform={`translate(${lerp(-100, 470, kk(u, 0, 0.45))} 0)`}>
          <Hand x={-120} y={1300} rot={-30} s={1.4} grip="pinch" arm={600} c={INK} />
          <PopBag x={60} y={1440} s={1.1} puff={puff} t={t} rot={-6} />
        </g></Lyr>
    </g>
  );
};
// 8: POP: kernels burst toward the lens -> wide: popcorn rains over the lab, Percy laughs, coworkers catch it
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  const corn = (n: number, k: number, cx: number, cy: number, spread: number, big = 1) => Array.from({ length: n }).map((_, i) => {
    const a = rnd(i * 3 + 1) * Math.PI * 2, sp = (0.4 + rnd(i * 5 + 2)) * spread, kk2 = cl(k - rnd(i + 9) * 0.3);
    return kk2 > 0 ? <Kernel key={i} x={cx + Math.cos(a) * sp * kk2} y={cy + Math.sin(a) * sp * kk2 * 0.8 + kk2 * kk2 * 300} r={(22 + rnd(i) * 18) * big} rot={t * 6 + i * 40} /> : null;
  });
  if (c === 0) {
    const v = kk(u, 0.02, 0.4);
    return (
      <g>
        <Sky l="lab" id="s8s" />
        <Lyr id="s8b" z={2.4} haze={LIGHT.lab.haze}><g transform="translate(540 900) scale(1.6) translate(-500 -800)"><Lab t={t} id="s8l" /></g></Lyr>
        <Magnetron x={980} y={1120} s={1.2} t={t} id="s8m" stand={false} />
        <PopBag x={530} y={1440} s={1.1} puff={1} t={t} rot={-6} />
        {corn(16, v * 1.3, 540, 1080, 700)}
        <Lyr id="s8f" z={-1.6}>{corn(5, v * 1.2, 540, 1000, 1100, 3)}</Lyr>
        {[0.03, 0.16, 0.27].map((p, i) => <Burst key={i} x={[560, 330, 760][i]} y={[760, 980, 1180][i]} s={popS(t, d * p) * [0.9, 0.7, 0.8][i]} text="POP!" size={130} rot={[-6, 8, -12][i]} />)}
      </g>
    );
  }
  const v = (u - 0.4) / 0.6;
  return (
    <g>
      <Sky l="lab" id="s8s2" />
      <Lyr id="s8b2" z={1.4} haze={LIGHT.lab.haze}><Lab t={t} id="s8l2" /><Magnetron x={860} y={1250} s={0.6} t={t} id="s8m2" /></Lyr>
      {ST({ t, x: 520, y: 1830, s: 1.65, id: "s8p", expr: "laugh", look: 0, pose: { armR: [150, -10], armL: [-150, 10], tilt: -6, hipY: Math.abs(Math.sin(t * 0.3)) * 18 } })}
      {ST({ kit: COWORK, t, x: 180, y: 1800, s: 1.4, id: "s8c", expr: "starry", look: 4, pose: { armR: [160, -20], armL: [-150, 30], tilt: -14 } })}
      {ST({ kit: COWORK2, t, x: 900, y: 1800, s: 1.4, id: "s8c2", expr: "laugh", look: -4, flip: true, pose: { armR: [150, 10], armL: [-20, 60] } })}
      {Array.from({ length: 40 }).map((_, i) => { const y = ((rnd(i) * 1800 + t * (8 + rnd(i + 4) * 8)) % 1900) - 100, x = rnd(i + 7) * SW + Math.sin(t * 0.1 + i) * 30; return <Kernel key={i} x={x} y={y} r={20 + rnd(i + 2) * 14} rot={t * 4 + i * 30} />; })}
      {Array.from({ length: 20 }).map((_, i) => <Kernel key={`p${i}`} x={rnd(i + 40) * SW} y={1820 + rnd(i + 50) * 60 - v * 40} r={24} rot={i * 50} />)}
      <Lyr id="s8f2" z={-1.5}>{Array.from({ length: 6 }).map((_, i) => { const y = ((rnd(i + 70) * 1800 + t * 18) % 2100) - 100; return <Kernel key={i} x={rnd(i + 80) * SW} y={y} r={70} rot={t * 3 + i * 40} />; })}</Lyr>
    </g>
  );
};
// 9: an egg goes into a kettle by the horn -> a coworker leans in for a closer look while the kettle trembles; Percy backs off
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) {
    const v = u / 0.4, down = kk(v, 0.1, 0.7);
    return (
      <g>
        <Sky l="lab" id="s9s" />
        <Lyr id="s9b" z={2.4} haze={LIGHT.lab.haze}><g transform="translate(540 900) scale(1.6) translate(-500 -800)"><Lab t={t} id="s9l" /></g></Lyr>
        <Magnetron x={1000} y={1000} s={1.1} t={t} id="s9m" stand={false} />
        <Kettle x={500} y={1560} s={1.3} t={t} id="s9k" egg={false} />
        <g transform={`translate(500 ${lerp(900, 1240, down)})`}>
          <path d="M-38 0 Q -40 -70 0 -76 Q 40 -70 38 0 Z" fill="#F6EEDC" {...O(5)} transform="scale(1.3)" />
          <Hand x={-150} y={-160} rot={55} s={1.1} grip="pinch" arm={900} c={INK} />
        </g>
        <Tag x={60} y={240} k={kk(v, 0.1, 0.4)} text="TEST #2: AN EGG" />
      </g>
    );
  }
  const v = (u - 0.4) / 0.6, shake = kk(v, 0.1, 1);
  return (
    <g>
      <Sky l="lab" id="s9s2" />
      <Lyr id="s9b2" z={2} haze={LIGHT.lab.haze}><Lab t={t} id="s9l2" /></Lyr>
      <Lyr id="s9pp" z={1.2} haze={LIGHT.lab.haze}>{ST({ t, x: 900, y: 1800, s: 1.35, id: "s9p", expr: "scared", fx: ["sweat"], look: -6, flip: true, pose: { lean: -10, armR: [120, 30], armL: [60, 70] } })}</Lyr>
      <Bench x={-200} y={1500} w={900} t={t} id="s9bn" scope={false} />
      <Magnetron x={120} y={1260} s={0.75} t={t} id="s9m2" stand={false} />
      <Kettle x={470} y={1500} s={0.95} t={t} id="s9k2" shake={shake} />
      {shake > 0.3 && [0, 1, 2].map((i) => <path key={i} d={`M${400 + i * 70} ${1220 - ((t * 4 + i * 30) % 90)} q 10 -20 0 -40`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />)}
      {ST({ kit: COWORK, t, x: lerp(860, 720, kk(v, 0, 0.5)), y: 1900, s: 1.7, id: "s9c", expr: "happy", look: -7, flip: true, pose: { lean: lerp(0, 34, kk(v, 0, 0.5)), tilt: -10, armR: [60, 60], armL: [40, 70] } })}
    </g>
  );
};
// 10: BANG: the egg explodes in his face -> egg-covered coworker, dizzy, glasses askew; Percy tries not to laugh
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.15]);
  if (c === 0) return (
    <g>
      <Sky l="lab" id="s10s" />
      <Lab t={t} id="s10l" />
      <Kettle x={540} y={1500} s={1.2} t={t} id="s10k" shake={1} />
      <rect width={SW} height={SH} fill="#FFF4D6" opacity={kk(u, 0.08, 0.15)} />
    </g>
  );
  const v = (u - 0.15) / 0.85;
  return (
    <g>
      <Sky l="lab" id="s10s2" />
      <Lyr id="s10b" z={2.2} haze={LIGHT.lab.haze}><Lab t={t} id="s10l2" /></Lyr>
      <Lyr id="s10pp" z={1.2} haze={LIGHT.lab.haze}>{ST({ t, x: 880, y: 1850, s: 1.4, id: "s10p", expr: v < 0.4 ? "shocked" : "laugh", look: -5, flip: true, pose: { armR: [150, 40], armL: [140, 50] } })}</Lyr>
      {ST({ kit: COWORK, t, x: 470, y: 2350, s: 3.0, id: "s10c", expr: "shocked", fx: ["dizzy"], look: 0, pose: { tilt: Math.sin(t * 0.2) * 6, armR: [40, 30], armL: [-40, 30] } })}
      <Splat x={480} y={2350 - 3.0 * 336} s={popS(t, d * 0.15) * 1.6} seed={3} />
      <Splat x={300} y={1330} s={popS(t, d * 0.17) * 0.6} seed={8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 60} ${1400} q 6 ${60 + i * 30 + kk(v, 0, 1) * 80} 0 ${100 + i * 40 + kk(v, 0, 1) * 120}`} stroke="#F5E6B8" strokeWidth={16} strokeLinecap="round" fill="none" />)}
      <Burst x={600} y={760} s={popS(t, d * 0.16) * 0.9} text="SPLAT!" size={120} fill="#FFD23F" />
    </g>
  );
};
// 11: the discovery: Percy in a hero pose, the waves become rays, "MICROWAVE COOKING" stamps in
const S11: ShotFn = ({ t, d }) => {
  const u = t / d;
  return (
    <g>
      <Sky l="lab" id="s11s" />
      <Lyr id="s11b" z={2.2} haze={LIGHT.lab.haze}><Lab t={t} id="s11l" /><Magnetron x={540} y={1150} s={0.9} t={t} id="s11m" /></Lyr>
      <Rays id="s11r" x={540} y={1100} angle={180} spread={160} len={1600} color="#FFD8A8" op={0.32} n={9} />
      <Waves x={540} y={1150} t={t} dir={-90} spread={160} len={1000} n={7} op={0.35} />
      {Array.from({ length: 10 }).map((_, i) => <Kernel key={i} x={rnd(i + 3) * SW} y={700 + rnd(i + 8) * 900 + Math.sin(t * 0.08 + i) * 30} r={22} rot={t * 2 + i * 50} />)}
      {ST({ t, x: 540, y: 2100, s: 2.3, id: "s11p", expr: "happy", fx: ["sparkle"], look: 2, pose: { lean: 2, tilt: 6, armR: [128, 30], armL: [-40, 70] } })}
      <Stamp x={540} y={880} s={popS(t, d * 0.5) * 0.82} text="MICROWAVE COOKING" w={980} size={84} color={GOLD} rot={-6} />
    </g>
  );
};
// 12: the first microwave oven: tilt up a cabinet taller than Percy (6 FT ruler) -> three workers strain to push it, 750 LB
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.55]);
  if (c === 0) {
    const v = u / 0.55;
    return (
      <g>
        <Sky l="lab" id="s12s" />
        <Lyr id="s12b" z={1.8} haze={LIGHT.lab.haze}><Lab t={t} id="s12l" floor={1700} /></Lyr>
        <Radarange x={660} y={1760} s={1.24} t={t} id="s12r" />
        {ST({ t, x: 260, y: 1760, s: 1.6, id: "s12p", expr: v < 0.5 ? "shocked" : "happy", look: 4, pose: { tilt: -16, armR: [70, 60], armL: [-30, 40] } })}
        <g opacity={kk(v, 0.45, 0.6)}>
          <path d={`M980 1760 V ${1760 - 1240}`} stroke={GOLD} strokeWidth={10} />
          {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M960 ${1760 - i * 206} H 1000`} stroke={GOLD} strokeWidth={8} />)}
          <g transform={`translate(960 ${1760 - 1240 * kk(v, 0.55, 0.87)})`}><rect x={-160} y={-40} width={150} height={70} rx={10} fill={INK} /><text x={-85} y={10} fontFamily={MONO} fontWeight={700} fontSize={44} textAnchor="middle" fill={GOLD}>6 FT</text></g>
        </g>
        <Tag x={60} y={240} k={kk(v, 0.05, 0.25)} text="RADARANGE · 1947" />
      </g>
    );
  }
  const v = (u - 0.55) / 0.45, push = v * 60, needle = lerp(-120, 120, kk(v, 0.15, 0.5));
  return (
    <g>
      <Sky l="lab" id="s12s2" />
      <Lyr id="s12b2" z={1.6} haze={LIGHT.lab.haze}><Lab t={t + 50} id="s12l2" floor={1700} /></Lyr>
      <g transform={`translate(${push} 0)`}>
        <Radarange x={560} y={1700} s={1.0} t={t} id="s12r2" on={false} />
        <rect x={300} y={1700} width={520} height={50} rx={10} fill="#3A4044" {...O(5)} />{[340, 780].map((x) => <circle key={x} cx={x} cy={1770} r={24} fill="#2E3336" {...O(5)} />)}
      </g>
      {[0, 1, 2].map((i) => ST({ kit: WORKER(["#3F6FA8", "#5E8C5A", "#C05A6A"][i], i === 1 ? "#8E6244" : undefined), t: t + i * 7, x: 120 + push - i * 10 + (i === 2 ? 920 : 0), y: 1790 - (i === 1 ? 0 : 0), s: 1.3, id: `s12w${i}`,
        expr: "furious", fx: ["sweat"], look: 4, flip: i === 2, pose: { lean: 34, tilt: -6, armR: [96, 10], armL: [86, 20], legL: [-30, -10], legR: [30, -20] } }))}
      <g transform="translate(540 760)">
        <circle r={170} fill="#F3EEE2" {...O(8)} />
        {Array.from({ length: 9 }).map((_, i) => { const a = (-120 + i * 30) * Math.PI / 180; return <path key={i} d={`M${Math.sin(a) * 130} ${-Math.cos(a) * 130} L ${Math.sin(a) * 155} ${-Math.cos(a) * 155}`} stroke={INK} strokeWidth={6} />; })}
        <path d={`M0 0 L ${Math.sin(needle * Math.PI / 180) * 130} ${-Math.cos(needle * Math.PI / 180) * 130}`} stroke={RED} strokeWidth={10} strokeLinecap="round" /><circle r={14} fill={INK} />
        <text x={0} y={90} fontFamily={MONO} fontWeight={700} fontSize={50} textAnchor="middle" fill={INK}>{Math.round(lerp(0, 750, kk(v, 0.15, 0.5)))} LB</text>
      </g>
    </g>
  );
};
// 13: today: a kitchen microwave, popcorn puffing, a kid waits -> 10 houses, 9 light up
const House: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-80 0 V -110 L 0 -180 L 80 -110 V 0 Z" fill={on ? "#F3E6C8" : "#8A8F96"} {...O(6)} />
    <rect x={-46} y={-100} width={92} height={62} rx={6} fill={on ? "#FFB27A" : "#4A5058"} {...O(4)} />
    {on > 0 && <Glow id={`h${x}${y}`} x={0} y={-70} r={110} color={ORANGE} op={0.5 * on} />}
  </g>
);
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.25]);
  if (c === 0) {
    const v = u / 0.25;
    return (
      <g>
        <Sky l="night" id="s13s" />
        <Lyr id="s13b" z={2} haze={LIGHT.night.haze}>
          <rect x={-400} y={-400} width={SW + 800} height={2000} fill="#3A5A6A" />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-300 + i * 200} y={300} width={170} height={260} rx={10} fill="#4E7484" {...O(4)} />)}
          <rect x={620} y={640} width={360} height={420} fill="#1D2B4A" {...O(6)} /><circle cx={840} cy={760} r={40} fill="#F4F1DA" />
        </Lyr>
        <rect x={-400} y={1300} width={SW + 800} height={80} fill="#D8CDB8" {...O(5)} />
        <rect x={-400} y={1380} width={SW + 800} height={800} fill="#6E5440" />
        <Micro x={240} y={1300} s={1.1} t={t} secs={42 - v * 3} puff={kk(v, 0.2, 1)} />
        <Glow id="s13g" x={480} y={1160} r={500} color={ORANGE} op={0.4} />
        {ST({ kit: KID, t, x: 230, y: 1830, s: 1.5, id: "s13k", expr: "starry", fx: ["sparkle"], look: 6, pose: { tilt: -8, armR: [150, 10], armL: [-140, 10] } })}
        <Tag x={60} y={240} k={kk(v, 0.05, 0.3)} text="TODAY" />
      </g>
    );
  }
  const v = (u - 0.25) / 0.75;
  return (
    <g>
      <Sky l="night" id="s13s2" />
      <rect x={-400} y={1500} width={SW + 800} height={800} fill="#1E2A3A" />
      {Array.from({ length: 10 }).map((_, i) => { const r = Math.floor(i / 5), cI = i % 5, on = i === 7 ? 0 : kk(v, 0.03 + i * 0.035, 0.08 + i * 0.035);
        return <House key={i} x={140 + cI * 200} y={1000 + r * 330} on={on} />; })}
      <T x={540} y={1700} size={190} color={GOLD} outline w={900}>{`${Math.min(9, Math.floor(kk(v, 0.03, 0.4) * 9.99))} / 10`}</T>
      <T x={540} y={1800} size={44} color="#FFF4D6" w={700}>AMERICAN HOMES</T>
    </g>
  );
};
// 14: the reward: the boss hands him an envelope, starry eyes -> close-up: two one-dollar bills -> deadpan face
const S14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4, 0.72]);
  const Office = <g><rect x={-400} y={-400} width={SW + 800} height={2000} fill="#B49A78" />{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-400 + i * 160} y={-400} width={60} height={2000} fill="#A88E6C" opacity={0.6} />)}
    <rect x={560} y={420} width={380} height={300} fill="#7A5236" {...O(6)} /><T x={750} y={590} size={46} color={GOLD} w={900}>RAYTHEON</T><rect x={-400} y={1500} width={SW + 800} height={800} fill="#5A3C26" /></g>;
  if (c === 0) {
    const v = u / 0.4;
    return (
      <g>
        <Sky l="interior" id="s14s" />
        <Lyr id="s14b" z={1.8} haze={LIGHT.interior.haze}>{Office}</Lyr>
        {ST({ kit: BOSS, t, x: 780, y: 1820, s: 1.55, id: "s14b", expr: "happy", look: -5, flip: true, pose: { armR: [lerp(40, 100, kk(v, 0.1, 0.4)), 10], armL: [-20, 30] },
          hold: <g transform="rotate(-10)"><rect x={-10} y={-60} width={140} height={90} rx={6} fill="#F3EEE2" {...O(4)} /><path d="M-10 -60 L 60 -10 L 130 -60" fill="none" stroke={INK} strokeWidth={4} /></g> })}
        {ST({ kit: PERCY_SUIT, t, x: 290, y: 1820, s: 1.55, id: "s14p", expr: "starry", fx: ["sparkle"], look: 6, pose: { armR: [90, 20], armL: [-30, 40], tilt: -4 } })}
      </g>
    );
  }
  if (c === 1) {
    const v = (u - 0.4) / 0.32, out = kk(v, 0.1, 0.6);
    return (
      <g>
        <Sky l="interior" id="s14s2" />
        <Lyr id="s14b2" z={2.4} haze={LIGHT.interior.haze}>{Office}</Lyr>
        <g transform="translate(540 1150) rotate(-4)">
          <Bill x={lerp(0, -30, out)} y={lerp(80, -260, out)} s={1.25} rot={-6} />
          <Bill x={lerp(0, 40, out)} y={lerp(80, -170, out)} s={1.25} rot={5} />
          <rect x={-420} y={-60} width={840} height={520} rx={10} fill="#F3EEE2" {...O(7)} />
          <path d="M-420 -60 L 0 220 L 420 -60" fill="none" stroke={INK} strokeWidth={6} />
          <text x={0} y={360} fontFamily={MONO} fontWeight={700} fontSize={48} textAnchor="middle" fill={INK}>P. SPENCER · BONUS</text>
          <Hand x={-560} y={300} rot={-10} s={1.3} grip="pinch" arm={400} c={INK} />
          <Hand x={560} y={300} rot={190} s={1.3} grip="pinch" arm={400} c={INK} />
        </g>
        <T x={540} y={1760} size={200} color={GOLD} outline w={900}><tspan opacity={kk(v, 0.55, 0.75)}>$2</tspan></T>
      </g>
    );
  }
  const v = (u - 0.72) / 0.28;
  return (
    <g>
      <Sky l="interior" id="s14s3" />
      <Lyr id="s14b3" z={2.6} haze={LIGHT.interior.haze}>{Office}</Lyr>
      {ST({ kit: PERCY_SUIT, t, x: 520, y: 2420, s: 3.3, id: "s14p3", expr: "calm", look: 0, pose: { armR: [70, 70], armL: [-20, 30] },
        hold: <g transform="rotate(-20) scale(0.14)"><Bill x={0} y={0} /><Bill x={30} y={40} rot={8} /></g> })}
      <Bubble x={820} y={1040} s={popS(t, d * 0.88)} text="..." size={70} tail={[-80, 90]} />
    </g>
  );
};
// 15 (loop): wide lab, Percy next to the radar tube; the camera dives into his pocket and lands on frame 0 of shot 1
const S15: ShotFn = ({ t, d }) => {
  // slow push to his pocket, then a fast blurred zoom that hands over to the pocket close-up (shot 1, frame 0),
  // which keeps drifting in until the very last frame equals shot 1's first frame
  const u = t / d, m = kk(u, 0.1, 0.6);
  const z = lerp(1, 1.25, kk(u, 0, 0.6)) + 4.5 * Math.pow(cl((u - 0.6) / 0.2), 2);
  const bW = 14 * kk(u, 0.62, 0.78), show = kk(u, 0.7, 0.8), bE = 14 * (1 - kk(u, 0.72, 0.86));
  const sE = u < 0.84 ? lerp(0.45, 0.96, ez((u - 0.7) / 0.14)) : lerp(0.96, 1, (u - 0.84) / 0.16);
  const px = 587, py = 1474;
  return (
    <g>
      <defs><filter id="s15zw" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={bW} /></filter>
        <filter id="s15ze" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={bE} /></filter></defs>
      {show < 1 && <g filter={bW > 0.3 ? "url(#s15zw)" : undefined}>
        <g transform={`translate(${lerp(540, 610, m)} ${lerp(960, 1250, m)}) scale(${z}) translate(${-lerp(540, px, m)} ${-lerp(960, py, m)})`}>
          <Sky l="lab" id="s15s" />
          <Lyr id="s15b" z={1.6} haze={LIGHT.lab.haze}><Lab t={t} id="s15l" /></Lyr>
          <Lyr id="s15m" z={0.6}><Bench x={-260} y={1490} w={620} t={t} id="s15bn" /><Magnetron x={160} y={1250} s={0.8} t={t} id="s15m" stand={false} /></Lyr>
          <Waves x={350} y={1220} t={t} spread={60} len={700} n={6} op={0.4} />
          {ST({ t, x: 560, y: 1820, s: 1.6, id: "s15p", expr: "calm", look: -5, pose: { armR: [-14, 12], armL: [-30, 20], tilt: -8 } })}
        </g>
      </g>}
      {show > 0 && <g opacity={show} filter={bE > 0.3 ? "url(#s15ze)" : undefined}><g transform={`translate(610 1250) scale(${sE}) translate(-610 -1250)`}><S1 t={0} d={d} /></g></g>}
    </g>
  );
};

export const SPENCER_SHOTS: { fn: ShotFn; light: Light }[] = [
  { fn: S1, light: "lab" }, { fn: S2, light: "lab" }, { fn: S3, light: "sepia" }, { fn: S4, light: "night" }, { fn: S5, light: "lab" },
  { fn: S6, light: "lab" }, { fn: S7, light: "lab" }, { fn: S8, light: "lab" }, { fn: S9, light: "lab" }, { fn: S10, light: "lab" },
  { fn: S11, light: "lab" }, { fn: S12, light: "lab" }, { fn: S13, light: "night" }, { fn: S14, light: "interior" }, { fn: S15, light: "lab" },
];
// camera: kf [u, x, y, zoom] with near-duplicate keys at cuts (hard cut), foc [u, focus] (0 = the character plane)
export const SPENCER_CAMS: Cam[] = [
  { f0: [540, 960], z0: 1, z1: 1, kf: [[0, 540, 960, 1], [0.4, 560, 1060, 1.16], [0.42, 560, 1060, 1.16], [0.421, 520, 1200, 1.0], [0.72, 520, 1180, 1.14], [0.73, 520, 1180, 1.14], [0.731, 640, 1300, 1.0], [1, 660, 1260, 1.1]],
    foc: [[0, 0], [1, 0]], punch: [0.43, 0.58], shakeU: [0.43, 0.49] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1100, 1.0], [0.4, 380, 1280, 1.22], [0.51, 380, 1280, 1.22], [0.511, 520, 1200, 1.0], [1, 640, 1000, 1.12]],
    foc: [[0, 0], [0.51, 0], [0.78, 0], [0.86, 2.2]] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 960, 1.0], [0.14, 540, 960, 1.0], [0.141, 540, 1300, 1.0], [0.45, 300, 1300, 1.18], [0.451, 540, 1300, 1.0], [1, 420, 1350, 1.16]], punch: [0.03, 0.48] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1000, 1.0], [0.25, 540, 900, 1.1], [0.4, 540, 800, 1.3], [0.401, 540, 1300, 1.0], [1, 380, 1350, 1.18]] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 260, 1400, 1.2], [0.36, 260, 1400, 1.12], [0.5, 600, 1000, 1.0], [1, 640, 950, 1.12]], punch: [0.81], foc: [[0, 0], [0.36, 0], [0.5, -0.4]] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1300, 1.0], [0.68, 540, 1300, 1.08], [0.681, 470, 1250, 1.0], [0.85, 470, 1300, 1.18], [1, 520, 1300, 1.3]], punch: [0.5, 0.77] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 500, 1200, 1.0], [1, 600, 1250, 1.16]], foc: [[0, 1.3], [0.3, 1.3], [0.5, 0], [1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, kf: [[0, 540, 1100, 1.12], [0.4, 540, 1100, 1.0], [0.401, 540, 1300, 1.0], [1, 540, 1250, 1.1]], shakeU: [0.02, 0.36], punch: [0.03, 0.16, 0.27, 0.44] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 500, 1300, 1.0], [0.4, 500, 1250, 1.1], [0.401, 560, 1400, 1.0], [1, 560, 1320, 1.3]], foc: [[0, 0], [1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, kf: [[0, 540, 1300, 1.0], [0.15, 540, 1300, 1.25], [0.151, 500, 1300, 1.12], [1, 500, 1250, 1.0]], shakeU: [0.0, 0.3], punch: [0.16] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1400, 1.0], [1, 540, 1300, 1.18]], punch: [0.52] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 560, 1700, 1.15], [0.45, 560, 800, 1.0], [0.55, 560, 1000, 1.0], [0.551, 540, 1200, 1.0], [1, 540, 1100, 1.1]], shakeU: [0.6, 0.66] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 420, 1300, 1.0], [0.25, 460, 1250, 1.08], [0.251, 540, 1250, 1.0], [1, 540, 1250, 1.06]], punch: [0.27, 0.42] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1300, 1.0], [0.4, 540, 1300, 1.08], [0.401, 540, 1100, 1.0], [0.72, 540, 1150, 1.1], [0.721, 520, 1300, 1.0], [1, 520, 1300, 1.14]], punch: [0.8], foc: [[0, 0], [1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 960, 1.0], [1, 540, 960, 1.0]], foc: [[0, 0], [1, 0]] },
];
export const SPENCER_KEYS: string[][] = [
  ["candy", "bar", "melted", "pocket", "fire", "stove", "nothing", "see"], ["1945", "percy", "spencer", "magnetron", "radar"], ["rewind", "never", "grammar", "school", "twelve", "mill", "sunrise", "sunset"],
  ["titanic's", "radio", "navy", "himself", "night", "watch"], ["war", "raytheon's", "tube", "hundred", "thousand", "six"], ["didn't", "shrug", "curious"],
  ["popcorn", "kernels", "tube"], ["pop", "popcorn", "lab"], ["egg", "coworker", "closer"], ["exploded", "face"], ["microwave", "cooking"],
  ["six", "feet", "tall", "seven", "fifty", "pounds"], ["nine", "ten", "homes"], ["reward", "one-time", "bonus", "two", "dollars"], ["radar", "tube"],
];
export { SH };
