// Short #27 kit (Shinkansen kingfisher nose). Our own simple drawings of the two train shapes (an early blunt "bullet" nose and the
// long thin 500 Series nose), a hill tunnel, a village, the kingfisher, the owl, the red noise meter (the video's one accent colour),
// the office gauges and the lab test tank + pipe. Side views face +x; feet / rails at y = 0.
import React from "react";
import { INK, shadeOf } from "./char";
import { fontFamily } from "../shipguy/scenes";

export const RED = "#D8352A";
const sn = Math.sin, D = Math.PI / 180;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ---------------------------------------------------------------- skies, land, rails
export const DaySky: React.FC<{ id: string; dusk?: number }> = ({ id, dusk = 0 }) => <g>
  <defs><linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={dusk ? "#5E6F92" : "#9FC3DE"} /><stop offset="1" stopColor={dusk ? "#E7A982" : "#E8EFF0"} /></linearGradient></defs>
  <rect x={-900} y={-600} width={2900} height={3200} fill={`url(#${id}-sky)`} />
  {[[-120, 380, 1], [620, 300, 0.8], [1120, 470, 1.1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={dusk ? 0.5 : 0.9}>
    <ellipse cx={0} cy={0} rx={120} ry={34} fill="#FFFFFF" /><ellipse cx={-50} cy={-20} rx={60} ry={34} fill="#FFFFFF" /><ellipse cx={40} cy={-26} rx={70} ry={42} fill="#FFFFFF" /></g>)}
</g>;
// far mountains (a soft blue range, no outline, sits behind everything)
export const Mountains: React.FC<{ y: number; c?: string }> = ({ y, c = "#93A9BE" }) => <g>
  <path d={`M-900 ${y} L -500 ${y - 300} L -260 ${y - 160} L 60 ${y - 420} L 380 ${y - 180} L 620 ${y - 330} L 980 ${y - 120} L 1300 ${y - 380} L 1700 ${y - 150} L 2100 ${y} Z`} fill={c} />
  <path d={`M60 ${y - 420} L 0 ${y - 350} L 40 ${y - 360} L 70 ${y - 330} L 110 ${y - 370} Z M1300 ${y - 380} L 1250 ${y - 320} L 1290 ${y - 330} L 1330 ${y - 310} Z`} fill="#F2F4F6" opacity={0.8} /></g>;
export const Ground: React.FC<{ y: number; c?: string; h?: number }> = ({ y, c = "#8DAF6A", h = 1400 }) => <g>
  <rect x={-900} y={y} width={2900} height={h} fill={c} /><rect x={-900} y={y} width={2900} height={10} fill={shadeOf(c, 0.82)} /></g>;
// raised track bed: ballast, sleepers, the two rails seen from the side (one line)
export const Track: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = -900, x1 = 2000 }) => <g>
  <path d={`M${x0} ${y + 6} L ${x1} ${y + 6} L ${x1} ${y + 54} L ${x0} ${y + 54} Z`} fill="#9C968C" />
  <path d={`M${x0} ${y + 54} L ${x1} ${y + 54}`} stroke={INK} strokeWidth={4} />
  {Array.from({ length: Math.ceil((x1 - x0) / 46) }).map((_, i) => <rect key={i} x={x0 + i * 46} y={y + 4} width={26} height={10} fill="#6B5D4E" />)}
  <rect x={x0} y={y - 4} width={x1 - x0} height={9} fill="#5E6670" stroke={INK} strokeWidth={3} />
</g>;

// ---------------------------------------------------------------- trains (side view, nose at x = 0 facing +x, rails at y = 0)
export type TrainKind = "old" | "new";
const CAR = 560, TOP = -178, FLOOR = -30;
const Bogie: React.FC<{ x: number; t: number; v: number }> = ({ x, t, v }) => <g transform={`translate(${x} 0)`}>
  <rect x={-70} y={-40} width={140} height={22} rx={6} fill="#2E3238" stroke={INK} strokeWidth={4} />
  {[-42, 42].map((w) => <g key={w} transform={`translate(${w} -14) rotate(${(t * v * 9) % 360})`}>
    <circle r={16} fill="#454B54" stroke={INK} strokeWidth={4} /><path d="M-11 0 H 11 M0 -11 V 11" stroke="#8A929C" strokeWidth={3} /></g>)}
</g>;
// one passenger car body from x0 to x1 (x1 > x0)
const CarBody: React.FC<{ x0: number; x1: number; kind: TrainKind; wins?: boolean }> = ({ x0, x1, kind, wins = true }) => {
  const body = kind === "old" ? "#F4F2EC" : "#D3D8DE", band = kind === "old" ? "#2D4F9A" : "#2E63B0", low = kind === "old" ? "#2D4F9A" : "#6E7C8E";
  const n = Math.floor((x1 - x0 - 60) / 58);
  return <g>
    <rect x={x0} y={TOP} width={x1 - x0} height={FLOOR - TOP} rx={18} fill={body} stroke={INK} strokeWidth={5} />
    <rect x={x0 + 2} y={-64} width={x1 - x0 - 4} height={30} fill={low} />
    <rect x={x0 + 2} y={kind === "old" ? -128 : -74} width={x1 - x0 - 4} height={kind === "old" ? 30 : 10} fill={band} opacity={kind === "old" ? 0.95 : 1} />
    {wins && Array.from({ length: n }).map((_, i) => <rect key={i} x={x0 + 36 + i * 58} y={kind === "old" ? -124 : -128} width={38} height={22} rx={5} fill="#2A3442" stroke={INK} strokeWidth={2.5} />)}
    <path d={`M${x0 + 10} ${TOP + 12} H ${x1 - 10}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
    <rect x={x0} y={TOP} width={x1 - x0} height={FLOOR - TOP} rx={18} fill="none" stroke={INK} strokeWidth={5} />
  </g>;
};
// the serrated "owl" pantograph of the new train (the arm that touches the wire), or a plain diamond one on the old train
export const Pantograph: React.FC<{ kind: TrainKind; s?: number }> = ({ kind, s = 1 }) => <g transform={`scale(${s})`}>
  {kind === "new" ? <g>
    <rect x={-8} y={-110} width={16} height={110} rx={6} fill="#5E6670" stroke={INK} strokeWidth={4} />
    <path d={`M-90 -118 ${Array.from({ length: 12 }).map((_, i) => `L ${-90 + i * 15 + 7.5} -128 L ${-90 + (i + 1) * 15} -118`).join(" ")} L 90 -104 Q 0 -96 -90 -104 Z`} fill="#8A929C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g> : <g fill="none" stroke={INK} strokeWidth={5}>
    <path d="M-50 0 L 0 -80 L 50 0 M-50 -80 L 0 0 L 50 -80" /><path d="M-70 -86 H 70" strokeWidth={7} /></g>}
</g>;
// whole train: nose + `cars` more cars behind it
export const Train: React.FC<{ kind: TrainKind; t: number; v?: number; cars?: number; panto?: boolean }> = ({ kind, t, v = 1, cars = 3, panto = true }) => {
  const NL = kind === "old" ? 170 : 420;               // nose length
  const body = kind === "old" ? "#F4F2EC" : "#D3D8DE", band = kind === "old" ? "#2D4F9A" : "#2E63B0", low = kind === "old" ? "#2D4F9A" : "#6E7C8E";
  const x0 = -NL - CAR;
  const nose = kind === "old"
    ? `M${-NL} ${TOP} L ${-NL + 40} ${TOP} C ${-40} ${TOP + 4} 0 ${-120} 2 ${-74} C 4 ${-48} -14 ${FLOOR} -40 ${FLOOR} L ${-NL} ${FLOOR} Z`
    : `M${-NL} ${TOP} C ${-NL + 120} ${TOP} ${-160} ${-150} 6 ${-58} C 12 ${-50} 6 ${FLOOR} -30 ${FLOOR} L ${-NL} ${FLOOR} Z`;
  return <g>
    {Array.from({ length: cars }).map((_, i) => <CarBody key={i} x0={x0 - (i + 1) * (CAR + 14)} x1={x0 - (i + 1) * (CAR + 14) + CAR} kind={kind} />)}
    <CarBody x0={x0} x1={-NL + 20} kind={kind} />
    <path d={nose} fill={body} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <clipPath id={`nose-${kind}`}><path d={nose} /></clipPath>
    <g clipPath={`url(#nose-${kind})`}>
      <rect x={-NL - 10} y={-64} width={NL + 30} height={40} fill={low} />
      {kind === "old" ? <rect x={-NL - 10} y={-128} width={NL - 40} height={30} fill={band} /> : <path d={`M${-NL - 10} -74 L ${-NL - 10} -64 L 10 -56 L 10 -62 Z`} fill={band} />}
    </g>
    <path d={nose} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* cockpit window */}
    {kind === "old" ? <path d="M-118 -170 Q -70 -168 -44 -132 L -96 -132 Q -112 -150 -118 -170 Z" fill="#2A3442" stroke={INK} strokeWidth={3.5} />
      : <path d="M-250 -172 Q -200 -170 -170 -150 Q -200 -138 -250 -142 Z" fill="#2A3442" stroke={INK} strokeWidth={3.5} />}
    {kind === "old" && <g><ellipse cx={-4} cy={-82} rx={8} ry={12} fill="#FFF6D0" stroke={INK} strokeWidth={3} /></g>}
    <path d={kind === "old" ? "M-150 -168 Q -80 -164 -40 -128" : "M-380 -170 Q -200 -166 -60 -100"} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
    {Array.from({ length: cars + 1 }).map((_, i) => { const cx0 = i === 0 ? x0 : x0 - i * (CAR + 14);
      return <g key={i}><Bogie x={cx0 + 110} t={t} v={v} /><Bogie x={cx0 + CAR - (i === 0 ? 40 : 110)} t={t} v={v} /></g>; })}
    {panto && <g transform={`translate(${x0 - (CAR + 14) + CAR / 2} ${TOP})`}><Pantograph kind={kind} /></g>}
  </g>;
};
// speed streaks behind a fast train
export const Streaks: React.FC<{ x: number; y: number; k: number; len?: number }> = ({ x, y, k, len = 900 }) => k <= 0 ? null : <g opacity={0.5 * k}>
  {[-150, -110, -60, -20].map((dy, i) => <path key={i} d={`M${x - 60 - i * 40} ${y + dy} h ${-len * (0.5 + 0.15 * i)}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" />)}</g>;

// ---------------------------------------------------------------- the tunnel hill. Draw it AFTER the train: the train goes in behind it.
// cx = centre, y = rail level, w = width; the two portals are concrete faces at the hill's left and right foot.
export const TunnelHill: React.FC<{ cx: number; y: number; w: number; h?: number; c?: string; cut?: boolean; plain?: boolean }> = ({ cx, y, w, h = 560, c = "#6F9A57", cut, plain }) => {
  const L = cx - w / 2, R = cx + w / 2;
  const portal = (x: number, side: number) => <g transform={`translate(${x} ${y})`}>
    <path d={`M${side * -16} 0 L ${side * -16} -230 Q ${side * -16} -262 ${side * 20} -262 L ${side * 70} -262 L ${side * 70} 0 Z`} fill="#B9B4A8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${side * 4} 0 L ${side * 4} -200 Q ${side * 4} -236 ${side * 36} -236 L ${side * 70} -236 L ${side * 70} 0 Z`} fill="#1E1F22" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${side * -16} ${-60 - i * 70} h ${side * 18}`} stroke={INK} strokeWidth={2.5} opacity={0.4} />)}
  </g>;
  return <g>
    <path d={`M${L} ${y + 60} L ${L} ${y - 250} C ${L + w * 0.08} ${y - h * 0.8} ${cx - w * 0.3} ${y - h} ${cx} ${y - h} C ${cx + w * 0.3} ${y - h} ${R - w * 0.08} ${y - h * 0.8} ${R} ${y - 250} L ${R} ${y + 60} Z`} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {plain ? <path d={`M${L + w * 0.1} ${y - h * 0.62} Q ${cx - w * 0.24} ${y - h * 0.93} ${cx + w * 0.02} ${y - h * 0.95}`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.32} /> : [[-0.25, 0.62], [0.05, 0.8], [0.3, 0.55], [-0.05, 0.42]].map(([u, v], i) => <g key={i} transform={`translate(${cx + u * w} ${y - h * v})`}>
      <ellipse rx={56} ry={44} fill={shadeOf(c, 0.82)} /><ellipse cx={-14} cy={-12} rx={30} ry={22} fill={shadeOf(c, 1.12)} /></g>)}
    {cut && <g><rect x={L} y={y - 236} width={w} height={236} fill="#3A3530" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.floor(w / 80) }).map((_, i) => <path key={i} d={`M${L + 40 + i * 80} ${y - 236} V ${y}`} stroke="#4E4740" strokeWidth={4} />)}
      <rect x={L} y={y - 4} width={w} height={9} fill="#5E6670" /></g>}
    {!cut && portal(L, -1)}{!cut && portal(R, 1)}
  </g>;
};
// the pressure wave bursting out of a portal: rings, dust, flying leaves
export const ShockBurst: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[0, 1, 2].map((i) => { const q = clamp01(k * 1.4 - i * 0.18); return q > 0 && q < 1 && <ellipse key={i} cx={40 + 320 * q} cy={-120} rx={60 + 300 * q} ry={60 + 260 * q} fill="none" stroke="#FFFFFF" strokeWidth={14 * (1 - q)} opacity={0.9 * (1 - q)} />; })}
  {Array.from({ length: 9 }).map((_, i) => { const a = (-60 + i * 15) * D, r = 80 + 420 * k * (0.6 + (i % 3) * 0.2);
    return <circle key={i} cx={40 + Math.cos(a) * r} cy={-100 + Math.sin(a) * r} r={(26 + (i % 4) * 10) * (1 - k * 0.6)} fill="#D9CDB6" opacity={0.85 * (1 - k)} />; })}
  {Array.from({ length: 6 }).map((_, i) => { const a = (-50 + i * 22) * D, r = 120 + 600 * k;
    return <ellipse key={`l${i}`} cx={40 + Math.cos(a) * r} cy={-100 + Math.sin(a) * r + 200 * k * k} rx={12} ry={6} fill="#5F8A43" transform={`rotate(${i * 50 + k * 400} ${40 + Math.cos(a) * r} ${-100 + Math.sin(a) * r + 200 * k * k})`} />; })}
</g>;

// ---------------------------------------------------------------- the red noise meter (top right), v = 0..1, boom = the top lamp
export const NoiseMeter: React.FC<{ v: number; s?: number; shake?: number }> = ({ v, s = 1, shake = 0 }) => {
  const N = 10, lit = Math.round(clamp01(v) * N);
  return <g transform={`scale(${s}) translate(${shake * sn(shake * 90)} 0)`}>
    <rect x={-130} y={-200} width={260} height={400} rx={30} fill="#141A24" stroke={INK} strokeWidth={8} />
    <text x={0} y={-152} fontFamily={fontFamily} fontWeight={700} fontSize={36} textAnchor="middle" fill="#E8ECEF" letterSpacing={4}>NOISE</text>
    {Array.from({ length: N }).map((_, i) => <rect key={i} x={-80} y={150 - i * 28} width={160} height={20} rx={6} fill={i < lit ? RED : "#2C3440"} opacity={i < lit ? 0.55 + 0.45 * (i / N) : 1} />)}
    <text x={0} y={190} fontFamily={fontFamily} fontWeight={700} fontSize={26} textAnchor="middle" fill={lit >= N ? RED : "#7A8492"}>{lit >= N ? "BOOM" : lit <= 2 ? "QUIET" : "LOUD"}</text>
  </g>;
};

// ---------------------------------------------------------------- village
export const House: React.FC<{ w?: number; c?: string; roof?: string; rattle?: number; t?: number }> = ({ w = 300, c = "#EEE7D8", roof = "#4C535C", rattle = 0, t = 0 }) => {
  const j = rattle * 4 * sn(t * 2.7);
  return <g>
    <rect x={-w / 2} y={-220} width={w} height={220} fill={c} stroke={INK} strokeWidth={5} />
    <path d={`M${-w / 2 - 50} -210 Q ${-w / 2 - 20} -230 ${-w / 2 + 10} -300 L ${w / 2 - 10} -300 Q ${w / 2 + 20} -230 ${w / 2 + 50} -210 Z`} fill={roof} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-1, 0, 1].map((i) => <path key={i} d={`M${-w / 2 + 10 + (i + 1) * (w - 20) / 3 - 40} -300 L ${-w / 2 - 30 + (i + 1) * (w + 40) / 3} -214`} stroke={shadeOf(roof, 0.7)} strokeWidth={3} />)}
    {[-0.25, 0.25].map((u, i) => <g key={i} transform={`translate(${u * w + (i ? j : -j)} -130)`}>
      <rect x={-42} y={-40} width={84} height={70} fill="#9FC3DE" stroke={INK} strokeWidth={4} />
      <path d="M0 -40 V 30 M-42 -5 H 42" stroke={INK} strokeWidth={3} />{rattle > 0.3 && <path d="M-50 -48 l -14 -10 M50 -48 l 14 -10 M-52 38 l -14 8" stroke={INK} strokeWidth={3} strokeLinecap="round" />}</g>)}
    <rect x={-26} y={-90} width={52} height={90} fill="#7B5A3E" stroke={INK} strokeWidth={4} />
  </g>;
};
// cat standing on four legs (paws on the ground at y = 0); jump = 0..1 leaps up with the legs stretched out, tail up, fur on end
export const Cat: React.FC<{ jump?: number }> = ({ jump = 0 }) => {
  const C = "#E0954A", Cd = "#C27A36", j = jump, spread = j * 14;
  const leg = (x: number, back: boolean, k: number) => <g key={`${x}`}>
    <path d={`M${x} -30 L ${x + k * spread} ${-4 + j * 6}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${x} -30 L ${x + k * spread} ${-4 + j * 6}`} stroke={back ? Cd : C} strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={x + k * spread + 2} cy={-1 + j * 6} rx={6} ry={4} fill={back ? Cd : C} stroke={INK} strokeWidth={2.5} /></g>;
  return <g transform={`translate(0 ${-j * 120}) rotate(${-j * 10})`}>
    {leg(-30, true, -1)}{leg(22, true, 1)}
    <path d={`M-40 -28 Q -70 ${-46 - j * 40} -60 ${-76 - j * 30}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d={`M-40 -28 Q -70 ${-46 - j * 40} -60 ${-76 - j * 30}`} fill="none" stroke={C} strokeWidth={5} strokeLinecap="round" />
    <path d="M-42 -26 Q -46 -58 -10 -60 L 24 -60 Q 44 -60 42 -36 Q 40 -24 30 -24 L -34 -22 Q -42 -22 -42 -26 Z" fill={C} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[-22, -6, 10].map((x) => <path key={x} d={`M${x} -60 q 3 6 0 12`} stroke={Cd} strokeWidth={3} fill="none" strokeLinecap="round" />)}
    {leg(-20, false, -1)}{leg(30, false, 1)}
    <circle cx={42} cy={-70} r={19} fill={C} stroke={INK} strokeWidth={4} />
    <path d="M28 -84 L 31 -102 L 42 -88 M46 -88 L 56 -102 L 58 -82" fill={C} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={48} cy={-72} r={j > 0.2 ? 5 : 3} fill={INK} /><path d="M58 -64 l 10 -2 M58 -61 l 10 2" stroke={INK} strokeWidth={1.6} />
    {j > 0.2 && <path d="M8 -60 l -4 -14 M22 -62 l 0 -14 M-6 -58 l -8 -10" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
  </g>;
};
// binoculars at the eyes, seen from the side (head frame of the v14/v15 head: eyes at y ~ -2, face toward +x): eyepieces on the
// glasses, barrels pointing forward past the face, far barrel a little higher behind the near one
export const BinoAtEyes: React.FC = () => <g>
  <g transform="translate(16 -16)"><rect x={6} y={-15} width={88} height={30} rx={11} fill="#22262C" stroke={INK} strokeWidth={4} />
    <ellipse cx={94} cy={0} rx={6} ry={14} fill="#4E6E8E" stroke={INK} strokeWidth={3} /></g>
  <rect x={30} y={-14} width={14} height={20} fill="#3A3F46" stroke={INK} strokeWidth={3} />
  <g transform="translate(-2 4)"><rect x={0} y={-17} width={100} height={34} rx={12} fill="#2E3238" stroke={INK} strokeWidth={4.5} />
    <rect x={-6} y={-12} width={14} height={24} rx={4} fill="#1A1C20" stroke={INK} strokeWidth={3} />
    <ellipse cx={100} cy={0} rx={7} ry={16} fill="#6A8FB0" stroke={INK} strokeWidth={3.5} /><ellipse cx={102} cy={-5} rx={2.5} ry={5} fill="#FFFFFF" opacity={0.7} />
    <path d="M14 -10 H 80" stroke="#FFFFFF" strokeWidth={3} opacity={0.25} strokeLinecap="round" /></g>
</g>;
export const TeaCup: React.FC<{ spill?: number }> = ({ spill = 0 }) => <g>
  <path d="M-16 -18 L 16 -18 L 12 6 Q 0 12 -12 6 Z" fill="#F4F2EC" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
  <path d="M-14 -14 H 14" stroke="#8CA86A" strokeWidth={4} />
  {spill > 0 && [0, 1, 2].map((i) => <circle key={i} cx={-10 + i * 12 + spill * (i - 1) * 30} cy={-24 - spill * 40 + spill * spill * 60 * (i + 1) * 0.5} r={4} fill="#8CA86A" />)}
</g>;

// ---------------------------------------------------------------- office
export const Gauge: React.FC<{ v: number; label: string; s?: number; hot?: boolean }> = ({ v, label, s = 1, hot }) => {
  const a = -120 + 240 * clamp01(v);
  return <g transform={`scale(${s})`}>
    <circle r={120} fill="#F6F3EA" stroke={INK} strokeWidth={8} />
    <path d="M-92 60 A 110 110 0 1 1 92 60" fill="none" stroke="#C9C3B5" strokeWidth={14} />
    {hot && <path d={`M${Math.sin(60 * D) * 104} ${-Math.cos(60 * D) * 104} A 104 104 0 0 1 ${Math.sin(120 * D) * 104} ${-Math.cos(120 * D) * 104}`} fill="none" stroke={RED} strokeWidth={14} />}
    {Array.from({ length: 9 }).map((_, i) => { const b = (-120 + i * 30) * D; return <path key={i} d={`M${Math.sin(b) * 84} ${-Math.cos(b) * 84} L ${Math.sin(b) * 100} ${-Math.cos(b) * 100}`} stroke={INK} strokeWidth={5} />; })}
    <path d={`M0 0 L ${Math.sin(a * D) * 86} ${-Math.cos(a * D) * 86}`} stroke={hot && v > 0.7 ? RED : INK} strokeWidth={9} strokeLinecap="round" />
    <circle r={14} fill={INK} />
    <text x={0} y={80} fontFamily={fontFamily} fontWeight={700} fontSize={32} textAnchor="middle" fill={INK}>{label}</text>
  </g>;
};
export const Desk: React.FC<{ w?: number }> = ({ w = 520 }) => <g>
  <rect x={-w / 2} y={-200} width={w} height={26} rx={6} fill="#8C6A48" stroke={INK} strokeWidth={5} />
  <rect x={-w / 2 + 20} y={-174} width={20} height={174} fill="#6E5236" stroke={INK} strokeWidth={4} />
  <rect x={w / 2 - 40} y={-174} width={20} height={174} fill="#6E5236" stroke={INK} strokeWidth={4} />
</g>;
// a sheet of drawings on the desk: a train nose outline
export const Blueprint: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <rect x={-110} y={-70} width={220} height={140} rx={6} fill="#3E6FA6" stroke={INK} strokeWidth={4} />
  <path d="M-90 30 L 40 30 Q 70 30 92 10 Q 60 -20 -10 -24 L -90 -24 Z" fill="none" stroke="#DCE8F4" strokeWidth={3} />
  <path d="M-90 -40 H 80 M-90 50 H 80" stroke="#DCE8F4" strokeWidth={1.6} opacity={0.6} />
</g>;
export const Binoculars: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  {[-1, 1].map((k) => <g key={k} transform={`translate(0 ${k * 15})`}>
    <rect x={-22} y={-11} width={44} height={22} rx={8} fill="#2E3238" stroke={INK} strokeWidth={3.5} />
    <ellipse cx={24} cy={0} rx={5} ry={11} fill="#6A8FB0" stroke={INK} strokeWidth={3} /></g>)}
  <rect x={-6} y={-8} width={12} height={16} fill="#454B54" stroke={INK} strokeWidth={3} />
</g>;

// ---------------------------------------------------------------- river, reeds, branch
export const RiverBank: React.FC<{ id: string; y: number; t: number }> = ({ id, y, t }) => <g>
  <defs><linearGradient id={`${id}-rv`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E9EB8" /><stop offset="1" stopColor="#3D6A86" /></linearGradient></defs>
  <rect x={-900} y={y} width={2900} height={1600} fill={`url(#${id}-rv)`} />
  {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-200 + ((i * 197 + t * 1.2) % 1500)} ${y + 40 + i * 60} h ${80 + (i % 3) * 40}`} stroke="#FFFFFF" strokeWidth={4} opacity={0.35} strokeLinecap="round" />)}
</g>;
export const Reeds: React.FC<{ x: number; y: number; t: number; n?: number; c?: string }> = ({ x, y, t, n = 7, c = "#6E8E45" }) => <g transform={`translate(${x} ${y})`}>
  {Array.from({ length: n }).map((_, i) => { const h = 160 + (i % 3) * 60, sw = 8 * sn(t * 0.05 + i);
    return <path key={i} d={`M${i * 22} 0 Q ${i * 22 + sw * 0.5} ${-h * 0.5} ${i * 22 + sw} ${-h}`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />; })}
</g>;
export const Branch: React.FC<{ w?: number }> = ({ w = 520 }) => <g>
  <path d={`M${-w / 2} 14 Q 0 -8 ${w / 2} 6 L ${w / 2} 22 Q 0 10 ${-w / 2} 34 Z`} fill="#6B4E36" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  {[[-0.3, -1], [0.2, 1]].map(([u, k], i) => <g key={i} transform={`translate(${u * w} 10) rotate(${k * -30})`}>
    <ellipse cx={30 * k} cy={-20} rx={34} ry={14} fill="#5F8A43" stroke={INK} strokeWidth={3.5} /></g>)}
</g>;

// ---------------------------------------------------------------- birds
// kingfisher: pose "perch" (sitting, beak level), "dive" (wings folded, body a straight dart), "fly" (wings open). Faces +x.
export const Kingfisher: React.FC<{ s?: number; pose?: "perch" | "dive" | "fly"; t?: number; blink?: boolean }> = ({ s = 1, pose = "perch", t = 0, blink }) => {
  const blue = "#1F8FC4", teal = "#2BB3C9", orange = "#E8833A";
  const flap = pose === "fly" ? sn(t * 0.6) : 0;
  return <g transform={`scale(${s})`}>
    {pose === "perch" && <g><path d="M-8 34 l -6 16 M8 34 l 4 16" stroke="#D9523A" strokeWidth={5} strokeLinecap="round" /></g>}
    {/* tail */}
    <path d={pose === "perch" ? "M-58 10 L -100 44 L -84 50 L -50 24 Z" : "M-70 -4 L -118 -10 L -114 8 L -70 8 Z"} fill={blue} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {/* body */}
    <path d={pose === "perch" ? "M-66 10 C -60 -30 -10 -40 22 -30 C 40 -22 38 20 18 34 C -10 46 -50 36 -66 10 Z" : "M-76 0 C -60 -26 -10 -30 26 -22 C 44 -12 44 12 26 20 C -10 30 -60 24 -76 0 Z"} fill={orange} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    <path d={pose === "perch" ? "M-66 10 C -60 -30 -10 -40 22 -30 C 8 -12 -26 -4 -66 10 Z" : "M-76 0 C -60 -26 -10 -30 26 -22 C 10 -8 -30 -2 -76 0 Z"} fill={blue} />
    {/* wing */}
    {pose === "fly" ? <path d={`M-30 -14 Q -40 ${-90 - flap * 40} 10 ${-110 - flap * 50} Q 20 -60 10 -16 Z`} fill={teal} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      : <path d={pose === "perch" ? "M-56 6 Q -30 -20 8 -16 Q -6 10 -56 6 Z" : "M-66 -2 Q -30 -18 14 -12 Q -10 6 -66 -2 Z"} fill={teal} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />}
    {[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 14} cy={pose === "perch" ? -8 + i * -2 : -8} r={2.6} fill="#BDEFF7" />)}
    {/* head */}
    <g transform={pose === "perch" ? "translate(28 -38)" : "translate(30 -4)"}>
      <circle r={26} fill={blue} stroke={INK} strokeWidth={4.5} />
      <path d="M-4 6 Q 10 22 24 10 L 22 2 Q 8 10 -4 6 Z" fill="#FFFFFF" />
      <path d="M-18 2 Q -4 -2 10 6" fill="none" stroke={orange} strokeWidth={7} strokeLinecap="round" />
      {blink ? <path d="M4 -6 q 5 3 10 0" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" /> : <g><circle cx={9} cy={-6} r={6} fill={INK} /><circle cx={11} cy={-8} r={2} fill="#FFFFFF" /></g>}
      {/* the long dagger beak */}
      <path d="M20 -8 L 96 4 L 20 10 Z" fill="#2A2622" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M22 2 L 92 4" stroke="#5A5450" strokeWidth={2} />
    </g>
  </g>;
};
// the kingfisher's head + beak as a thin outline (for the "match the nose" overlay)
export const BeakOutline: React.FC<{ s?: number; k?: number; c?: string }> = ({ s = 1, k = 1, c = RED }) => k <= 0 ? null : <g transform={`scale(${s})`} opacity={k}>
  <path d="M-50 22 C -58 -6 -44 -34 -14 -36 C 6 -37 18 -28 26 -18 L 120 0 L 24 12 C 8 22 -24 28 -50 22" fill="none" stroke={c} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} />
</g>;
export const Owl: React.FC<{ s?: number; t?: number; glide?: number; plain?: boolean }> = ({ s = 1, t = 0, glide = 1, plain }) => {
  const f = sn(t * 0.25) * (1 - glide) * 20, br = "#8A6A4A", lt = "#C9A97E";
  const wing = (k: number) => <g transform={`scale(${k} 1) rotate(${f})`}>
    <path d="M10 -10 Q 120 -90 250 -40 L 240 -26 L 226 -34 L 216 -18 L 200 -28 L 190 -10 L 172 -20 L 160 0 Q 90 10 10 14 Z" fill={br} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
    {/* the comb: tiny serrations along the leading edge (what makes the owl silent) */}
    {!plain && <path d={`M30 -22 ${Array.from({ length: 14 }).map((_, i) => `L ${36 + i * 15} ${-38 - i * 3.2 + (i % 2 ? 0 : -8)}`).join(" ")}`} fill="none" stroke={lt} strokeWidth={3} />}
    {[60, 110, 160].map((x) => <path key={x} d={`M${x} ${-30 + x * -0.02} Q ${x + 20} -10 ${x + 10} 6`} stroke={shadeOf(br, 0.7)} strokeWidth={3} fill="none" />)}
  </g>;
  return <g transform={`scale(${s})`}>
    {wing(-1)}{wing(1)}
    <ellipse cx={0} cy={14} rx={46} ry={60} fill={br} stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={30} rx={30} ry={40} fill={lt} />
    <circle cx={0} cy={-42} r={44} fill={br} stroke={INK} strokeWidth={5} />
    <path d="M-38 -44 Q -20 -70 0 -48 Q 20 -70 38 -44 Q 30 -14 0 -18 Q -30 -14 -38 -44 Z" fill="#EBD8B6" />
    {[-16, 16].map((x) => <g key={x}><circle cx={x} cy={-44} r={12} fill="#F2C230" stroke={INK} strokeWidth={3} /><circle cx={x} cy={-44} r={6} fill={INK} /></g>)}
    <path d="M-6 -30 L 6 -30 L 0 -20 Z" fill="#E0A23A" stroke={INK} strokeWidth={2.5} />
  </g>;
};
// one owl flight feather, big, with its serrated leading edge
export const Feather: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-200 0 Q -40 -70 200 -40 Q 40 30 -200 0 Z" fill="#9A7A58" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-200 0 Q 0 -20 196 -40" fill="none" stroke="#5E4630" strokeWidth={4} />
  <path d={`M-170 -16 ${Array.from({ length: 22 }).map((_, i) => `L ${-160 + i * 16} ${-28 - i * 1.4 - (i % 2 ? 0 : 12)}`).join(" ")}`} fill="none" stroke="#E8D6B4" strokeWidth={4} strokeLinejoin="round" />
</g>;

// ---------------------------------------------------------------- lab: water tank + a dropped nose model; the test pipe
export const NoseShape: React.FC<{ kind: TrainKind; s?: number }> = ({ kind, s = 1 }) => <g transform={`scale(${s})`}>
  <path d={kind === "old" ? "M-50 -26 L 10 -26 Q 44 -24 46 0 Q 44 24 10 26 L -50 26 Z" : "M-50 -18 L 10 -18 Q 70 -10 110 0 Q 70 10 10 18 L -50 18 Z"} fill="#F4F4F0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-50 2 H 20" stroke="#3A6EA8" strokeWidth={4} />
</g>;
export const Tank: React.FC<{ w?: number; h?: number; t?: number }> = ({ w = 520, h = 420, t = 0 }) => <g>
  <rect x={-w / 2} y={-h} width={w} height={h} fill="#CFE4EE" opacity={0.35} stroke={INK} strokeWidth={6} />
  <rect x={-w / 2 + 6} y={-h * 0.62} width={w - 12} height={h * 0.62 - 6} fill="#5F9CC0" opacity={0.75} />
  <path d={`M${-w / 2 + 6} ${-h * 0.62} ${Array.from({ length: 10 }).map((_, i) => `Q ${-w / 2 + 6 + (i + 0.5) * (w - 12) / 10} ${-h * 0.62 + 5 * sn(t * 0.2 + i)} ${-w / 2 + 6 + (i + 1) * (w - 12) / 10} ${-h * 0.62}`).join(" ")}`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
  <path d={`M${-w / 2 + 20} ${-h + 20} V ${-40}`} stroke="#FFFFFF" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
</g>;
// small entry ring on water (the kingfisher's "almost no splash")
export const Ring: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>
  {[0, 1].map((i) => { const q = clamp01(k * 1.3 - i * 0.25); return q > 0 && <ellipse key={i} rx={20 + 90 * q} ry={6 + 22 * q} fill="none" stroke="#FFFFFF" strokeWidth={5 * (1 - q)} opacity={1 - q} />; })}
</g>;
export const TestPipe: React.FC<{ w?: number; k: number; kind: TrainKind }> = ({ w = 900, k, kind }) => {
  const x = -w / 2 + 60 + (w - 120) * clamp01(k);
  return <g>
    <rect x={-w / 2} y={-46} width={w} height={92} rx={46} fill="#E8EEF2" opacity={0.5} stroke={INK} strokeWidth={6} />
    {kind === "old" && k > 0.15 && Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${x + 70 + i * 22 - i * i * 2} -30 Q ${x + 80 + i * 22} 0 ${x + 70 + i * 22 - i * i * 2} 30`} fill="none" stroke={RED} strokeWidth={5} opacity={0.8 - i * 0.12} />)}
    <g transform={`translate(${x} 0)`}><NoseShape kind={kind} s={0.9} /></g>
    <rect x={-w / 2} y={-46} width={w} height={92} rx={46} fill="none" stroke={INK} strokeWidth={6} />
  </g>;
};
// a lab screen with a pressure graph (spike for the blunt nose, small bump for the beak)
export const Scope: React.FC<{ spike: number; flat: number }> = ({ spike, flat }) => <g>
  <rect x={-170} y={-120} width={340} height={240} rx={18} fill="#1E2632" stroke={INK} strokeWidth={7} />
  <path d="M-150 60 H 150 M-150 -90 V 60" stroke="#4A5664" strokeWidth={3} />
  <path d={`M-150 50 L -40 50 L -20 ${50 - 130 * spike} L 0 50 L 150 50`} fill="none" stroke={RED} strokeWidth={6} strokeLinejoin="round" opacity={spike > 0 ? 1 : 0} />
  <path d={`M-150 54 L 20 54 Q 40 ${54 - 26 * flat} 60 54 L 150 54`} fill="none" stroke="#7FD18B" strokeWidth={6} strokeLinejoin="round" opacity={flat > 0 ? 1 : 0} />
</g>;

// the hand-held model of the new nose: the same profile as the 500 Series front (long wedge, canopy, blue stripe) on a short base
export const NoseModel500: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-60 -40 L -10 -40 C 40 -40 70 -26 120 -6 C 126 -3 124 4 116 6 L -60 6 Z" fill="#E3E7EC" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-60 -8 L 100 -4 L 112 2 L -60 2 Z" fill="#2E63B0" />
  <path d="M-8 -38 Q 14 -36 26 -30 Q 12 -26 -8 -28 Z" fill="#2A3442" stroke={INK} strokeWidth={2.5} />
  <path d="M-50 -34 Q 20 -34 90 -12" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
  <rect x={-60} y={6} width={50} height={10} rx={3} fill="#8C6A48" stroke={INK} strokeWidth={3} />
</g>;
