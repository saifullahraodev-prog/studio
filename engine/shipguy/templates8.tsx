// Rules Written in Disaster #1 (SS Eastland): the extra shots of the full 148-shot plan (owner approved 2026-11-27).
// `east` with s=<set> v=<variant>: EastMore handles every new set + variant and falls back to the storyboard shots (EastT).
// Chapter 4 (the morning) stays quiet: no gags, no faces in distress.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H, Sea, Sky } from "./art";
import { FACES, IDLE, walk } from "./guy";
import type { Outfit } from "./guy";
import { fontFamily, ramp } from "./scenes";
import type { Tpl } from "./templates";
import { T3, clamp01, pop } from "./templates3";
import { CruiseHD } from "./ships_hd";
import { Mini, rndS } from "./sail";
import { Ambulance1915, ChicagoRiver, E_BUFF, E_FUNNEL, E_WHITE, EastlandCapsized, EastlandEnd, EastlandSide, SteamTug, TitanicSide } from "./eastland";
import { Book, EastT, GREEN, Insp, O, Office, PAPER, Paper, Per, Protractor, RED, Sc, Water, YEL, ease } from "./templates7";

const HATS = ["top", "bonnet", "round", "bonnet", "top", "bonnet"] as const;
const COATS = ["#3a4a66", "#f2efe6", "#4a5a3a", "#f6f3ea", "#2a2a33", "#e8d6c0"];
const TX: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; color?: string; anchor?: "start" | "middle" | "end"; serif?: boolean; weight?: number }> = ({ x, y, size, children, color = INK, anchor = "middle", serif, weight = 700 }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={serif ? "Georgia, serif" : fontFamily} fontWeight={weight} fontSize={size} fill={color}>{children}</text>
);
/** camera move on any other shot: scale z around an origin given in % of the frame */
const Zoom: React.FC<{ z: number; ox: number; oy: number; children: React.ReactNode }> = ({ z, ox, oy, children }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}><AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%` }}>{children}</AbsoluteFill></AbsoluteFill>
);
const Over: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill><svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
/** rubber stamp that slams in at frame a */
const Stamp: React.FC<{ x: number; y: number; t: number; a: number; text: string; color?: string; size?: number; rot?: number }> = ({ x, y, t, a, text, color = RED, size = 90, rot = -12 }) => {
  if (t < a) return null;
  const s = 1 + Math.max(0, 1 - (t - a) / 5) * 0.8;
  const wdt = text.length * size * 0.62 + 60;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, (t - a) / 3)}>
    <rect x={-wdt / 2} y={-size * 0.85} width={wdt} height={size * 1.4} rx={18} fill="none" stroke={color} strokeWidth={size * 0.12} />
    <TX x={0} y={size * 0.32} size={size} color={color}>{text}</TX>
  </g>;
};
const ClockFace: React.FC<{ x: number; y: number; r: number; h: number; m: number }> = ({ x, y, r, h, m }) => {
  const ma = (m / 60) * 360, ha = ((h % 12) / 12) * 360 + m / 2;
  return <g transform={`translate(${x} ${y})`}>
    <circle r={r + 16} fill="#3a3f48" {...O(6)} /><circle r={r} fill="#fbf7ea" {...O(5)} />
    {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * r * 0.82} y1={-Math.cos(i * Math.PI / 6) * r * 0.82} x2={Math.sin(i * Math.PI / 6) * r * 0.95} y2={-Math.cos(i * Math.PI / 6) * r * 0.95} stroke={INK} strokeWidth={i % 3 ? 4 : 9} />)}
    <line x1={0} y1={0} x2={Math.sin(ha * Math.PI / 180) * r * 0.5} y2={-Math.cos(ha * Math.PI / 180) * r * 0.5} stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(ma * Math.PI / 180) * r * 0.8} y2={-Math.cos(ma * Math.PI / 180) * r * 0.8} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle r={12} fill={RED} {...O(3)} />
  </g>;
};
const Basket: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 0 L 70 0 L 56 70 L -56 70 Z" fill="#b8864a" {...O(4)} />
    {[0, 1, 2].map((i) => <line key={i} x1={-62 + i * 4} y1={20 + i * 18} x2={62 - i * 4} y2={20 + i * 18} stroke="#8a6232" strokeWidth={4} />)}
    <path d="M-56 0 Q 0 -70 56 0" fill="none" stroke="#7a5032" strokeWidth={8} /><path d="M-60 -4 L 60 -4 L 50 12 L -50 12 Z" fill="#e8352b" opacity={0.85} /></g>
);
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }> = ({ x1, y1, x2, y2, color = YEL, w = 16 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1), hx = Math.cos(a), hy = Math.sin(a);
  return <g><line x1={x1} y1={y1} x2={x2 - hx * w * 2} y2={y2 - hy * w * 2} stroke={color} strokeWidth={w} strokeLinecap="round" />
    <path d={`M${x2} ${y2} L ${x2 - hx * w * 3 - hy * w * 2} ${y2 - hy * w * 3 + hx * w * 2} L ${x2 - hx * w * 3 + hy * w * 2} ${y2 - hy * w * 3 - hx * w * 2} Z`} fill={color} {...O(3)} /></g>;
};
/** the dock-side view from astern used for the whole morning: wharf on the left, river on the right */
const RollScene: React.FC<{ t: number; list: number; crowdSide?: number; crowd?: number; dim?: number; boats?: boolean; children?: React.ReactNode }> = ({ t, list, crowdSide = 0, crowd = 0.9, dim = 0, boats = false, children }) => {
  const WY = 800;
  return <g>
    <defs><linearGradient id="rsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9cc3dc" /><stop offset="1" stopColor="#f7e2bf" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#rsky)" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 170 - 20} y={400 - rndS(i) * 200} width={150} height={500} fill="#b9b2a6" opacity={0.5} />)}
    <rect x={-10} y={300} width={380} height={WY - 350} fill="#9a4a3a" {...O(4)} />
    {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => <rect key={`${r}${c}`} x={36 + c * 110} y={340 + r * 76} width={50} height={52} fill="#3a3a3e" opacity={0.8} />))}
    <rect x={-10} y={WY - 60} width={520} height={50} fill="#8a7a62" {...O(4)} />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={20 + i * 100} y={WY - 10} width={22} height={300} fill="#6a5a46" {...O(2)} />)}
    <rect x={0} y={WY} width={W} height={H - WY} fill="#3f5a57" />
    {boats && [0, 1].map((i) => <g key={i} transform={`translate(${1500 + ((t * 2 + i * 300) % 600)} ${WY + 6})`}><path d="M-60 -16 L 60 -16 Q 52 6 30 10 L -30 10 Q -52 6 -60 -16 Z" fill="#7a5032" {...O(3)} /><Mini x={0} y={-16} s={0.9} hat="round" coat="#3a4a66" t={t} seed={i} /></g>)}
    <g transform={`translate(1000 ${WY})`}><EastlandEnd h={600} list={list} t={t} crowd={crowd} crowdSide={crowdSide} /></g>
    <rect x={0} y={WY} width={W} height={H - WY} fill="#4c6a67" opacity={0.78} />
    <path d={`M0 ${WY} ${Array.from({ length: 40 }).map((_, i) => `q 24 ${i % 2 ? 7 : -7} 48 0`).join(" ")}`} fill="none" stroke="#cfe3e0" strokeWidth={4} opacity={0.8} />
    {children}
    {dim > 0 && <rect width={W} height={H} fill="#1a2430" opacity={dim} />}
  </g>;
};
/** the Titanic's lifeboat chart used in chapter 1 */
const BoatChart: React.FC<{ t: number; d: number; v?: string }> = ({ t, d, v }) => {
  const boatsN = v ? 20 : Math.min(20, Math.round(ease(clamp01(t / (d * 0.6))) * 20));
  const seats = v === "seats" ? Math.round(ease(clamp01(t / (d * 0.7))) * 1178) : 1178;
  const crowdN = v === "crowd" ? Math.round(ease(clamp01(t / (d * 0.8))) * 220) : v === "noseat" ? 220 : 0;
  return <g><Paper />
    {Array.from({ length: boatsN }).map((_, i) => <g key={i} transform={`translate(${170 + (i % 10) * 160} ${300 + Math.floor(i / 10) * 110}) scale(${pop(t, i * 1.5, 8)})`}><path d="M-60 -10 L 60 -10 Q 52 18 30 24 L -30 24 Q -52 18 -60 -10 Z" fill="#fbfaf4" {...O(4)} /></g>)}
    {v === "seats" && <T3 x={1700} y={240} size={64} color={GREEN}>{`${seats.toLocaleString("en-US")} SEATS`}</T3>}
    {Array.from({ length: crowdN }).map((_, i) => {
      const noSeat = v === "noseat" && i >= 118;
      return <g key={i} opacity={noSeat ? 0.55 : 1}><Mini x={90 + (i % 44) * 40} y={620 + Math.floor(i / 44) * 84} s={1.1} hat={(["top", "bonnet", "round", "cap"] as const)[i % 4]} coat={noSeat ? "#8a8f96" : ["#3a4a66", "#6a3b3b", "#4a5a3a", "#2a2a33"][i % 4]} t={t} seed={i} /></g>;
    })}
    {v === "noseat" && <g><rect x={60} y={560} width={1800} height={10} fill={GREEN} opacity={0.0} /><path d={`M${90 + 118 % 44 * 40 - 22} 650 L ${90 + 118 % 44 * 40 - 22} 1050`} stroke={RED} strokeWidth={8} strokeDasharray="20 12" /></g>}
  </g>;
};
/** big document card */
const Doc: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; title: string; sub?: string; lines?: number; s?: number; children?: React.ReactNode }> = ({ x, y, w = 760, h = 520, rot = -2, title, sub, lines = 6, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} fill="#000" opacity={0.15} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fbf7ea" {...O(5)} />
    <TX x={0} y={-h / 2 + 80} size={48} serif>{title}</TX>
    {sub && <TX x={0} y={-h / 2 + 130} size={30} serif weight={400}>{sub}</TX>}
    <line x1={-w / 2 + 40} y1={-h / 2 + 156} x2={w / 2 - 40} y2={-h / 2 + 156} {...O(3)} />
    {Array.from({ length: lines }).map((_, i) => <rect key={i} x={-w / 2 + 50} y={-h / 2 + 190 + i * 40} width={i % 3 === 2 ? w * 0.5 : w - 100} height={12} fill="#cfc6ad" />)}
    {children}
  </g>
);
const Blueprint: React.FC = () => <g><rect width={W} height={H} fill="#1f4f86" />{Array.from({ length: 33 }).map((_, i) => <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={H} stroke="#5d8bc0" strokeWidth={1.5} opacity={0.5} />)}{Array.from({ length: 19 }).map((_, i) => <line key={i} x1={0} y1={i * 60} x2={W} y2={i * 60} stroke="#5d8bc0" strokeWidth={1.5} opacity={0.5} />)}</g>;
const Greyhound: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const g = Math.sin(t * 0.9);
  return <g transform={`translate(${x} ${y}) scale(${s})`} fill="#a9a39a" {...O(5)}>
    <path d="M-160 -60 Q -100 -96 -10 -86 Q 70 -96 120 -80 Q 150 -70 160 -40 Q 150 10 110 20 Q 60 24 40 -10 Q -40 -30 -110 -10 Q -160 -16 -160 -60 Z" />
    <path d="M120 -80 Q 150 -120 190 -130 L 260 -118 Q 266 -108 254 -104 L 200 -100 Q 176 -80 160 -50 Z" />
    <path d="M196 -128 L 180 -156 L 214 -132 Z" />
    <path d={`M110 0 L ${150 + g * 70} 70 L ${180 + g * 80} 110`} strokeWidth={12} fill="none" stroke="#7d776e" strokeLinecap="round" /><path d={`M90 0 L ${100 - g * 60} 80 L ${120 - g * 70} 110`} strokeWidth={12} fill="none" stroke="#a9a39a" strokeLinecap="round" />
    <path d={`M-110 -20 L ${-80 + g * 60} 50 L ${-110 + g * 80} 110`} strokeWidth={12} fill="none" stroke="#7d776e" strokeLinecap="round" /><path d={`M-140 -30 L ${-190 - g * 60} 40 L ${-200 - g * 70} 100`} strokeWidth={12} fill="none" stroke="#a9a39a" strokeLinecap="round" />
    <path d={`M-158 -50 Q -230 ${-40 + g * 14} -270 -10`} strokeWidth={8} fill="none" />
    <circle cx={214} cy={-118} r={5} fill={INK} stroke="none" />
  </g>;
};
const HospitalShip: React.FC<{ w: number }> = ({ w }) => (
  <g transform={`scale(${w / 1000})`}>
    {[330, 450, 570, 690].map((x, i) => <g key={i} transform="skewX(-8)"><path d={`M${x - 22} -150 L ${x - 14} -300 L ${x + 22} -300 L ${x + 26} -150 Z`} fill={E_BUFF} {...O(3)} /><rect x={x - 18} y={-300} width={40} height={26} fill={E_FUNNEL} /></g>)}
    <path d="M10 -100 L 975 -104 Q 990 -60 982 0 Q 976 30 950 38 L 70 38 Q 30 36 18 10 Q 6 -40 10 -100 Z" fill="#f4f4f0" {...O(4)} />
    <rect x={14} y={-56} width={968} height={16} fill="#2f8a4a" />
    {[260, 740].map((x) => <path key={x} d={`M${x - 12} -96 h 24 v 22 h 22 v 24 h -22 v 22 h -24 v -22 h -22 v -24 h 22 Z`} fill="#d23a33" />)}
    <rect x={100} y={-150} width={780} height={50} fill={E_WHITE} {...O(3)} /><rect x={180} y={-180} width={600} height={30} fill={E_WHITE} {...O(3)} />
  </g>
);

// ================================================================== the shots
export const EastMore = ({ t, d, p, w }: { t: number; d: number; p: Record<string, any>; w?: number[][] }): React.ReactElement | null => {
  const s: string = p.s ?? "", v: string = p.v ?? "";
  const k = clamp01(t / Math.max(1, d));
  const E = (q: Record<string, any>, tt = t) => <EastT t={tt} d={d} p={{ ...p, ...q, v: "" }} w={w} />;
  switch (`${s}/${v}`) {
    // ---------------------------------------------------------------- cold open
    case "deck/clothes": return <Zoom z={1.9 + k * 0.15} ox={22} oy={88}>{E({ s: "deck" })}</Zoom>;
    case "deck/kids": return <Zoom z={1.8 + k * 0.15} ox={55} oy={80}>{E({ s: "deck" })}</Zoom>;
    case "reveal/packed": return <AbsoluteFill><Zoom z={1.5 - k * 0.2} ox={45} oy={55}>{E({ s: "reveal" }, 0)}</Zoom>
      <Over><T3 x={1500} y={560} size={120} color={YEL} s={pop(t, 4)}>{Math.round(ease(clamp01(t / (d * 0.8))) * 2500).toLocaleString("en-US")}</T3></Over></AbsoluteFill>;
    case "cutaway/grab": return <Zoom z={1.75} ox={62} oy={42}>{E({ s: "cutaway" }, d * 0.55 + t * 0.3)}</Zoom>;
    case "picnic/": case "picnic/dark": {
      const dark = v === "dark" ? ease(clamp01((t - 8) / (d * 0.8))) : 0;
      return <Sc>
        <ChicagoRiver t={t} wy={760} crowd={0.7} bridge={false} />
        <g transform="translate(-60 772)"><EastlandSide w={1300} t={t} crowd={0.7} /></g>
        <line x1={1300} y1={760} x2={1300} y2={280} stroke="#6a4a2a" strokeWidth={14} /><line x1={1880} y1={760} x2={1880} y2={280} stroke="#6a4a2a" strokeWidth={14} />
        <path d={`M1300 300 Q 1590 ${340 + Math.sin(t * 0.15) * 8} 1880 300 L 1880 420 Q 1590 ${460 + Math.sin(t * 0.15) * 8} 1300 420 Z`} fill="#f4ecd8" {...O(5)} />
        <TX x={1590} y={360} size={44} serif>WESTERN ELECTRIC</TX><TX x={1590} y={410} size={34} serif weight={400}>EMPLOYEES' PICNIC · 1915</TX>
        {[0, 1, 2].map((i) => <g key={i}>
          <Per o="crew15" a="talk" x={1380 + i * 170} y={1050} s={0.36} t={t + i * 7} id={`band${i}`} pose={{ ...IDLE, armR: [64 + Math.sin(t * 0.5 + i) * 6, 70], armL: [50, 70] }} face={FACES.happy} />
          <g transform={`translate(${1420 + i * 170} ${910 + Math.sin(t * 0.5 + i) * 4})`}><path d="M0 0 L 50 -6 L 90 -30 L 90 20 L 50 6 Z" fill="#e0b13a" {...O(3)} /></g>
          {[0, 1].map((j) => <text key={j} x={1450 + i * 170 + j * 40} y={820 - ((t * 2 + j * 30 + i * 20) % 120)} fontSize={40} fill={INK} opacity={0.7}>♪</text>)}
        </g>)}
        <Basket x={1300} y={980} s={0.8} />
        <rect width={W} height={H} fill="#2a3340" opacity={dark * 0.55} />
        {dark > 0 && [0, 1, 2].map((i) => <ellipse key={i} cx={-300 + dark * 900 + i * 520} cy={140 + i * 40} rx={360} ry={110} fill="#4a525e" opacity={0.85 * dark} />)}
      </Sc>;
    }
    case "picnic/basket": {
      const items = ["bread", "apple", "jar", "apple", "cloth"];
      return <Sc><rect width={W} height={H} fill="#e8dcc0" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 170} y={600} width={85} height={480} fill="#d9c49a" opacity={0.6} />)}
        <rect x={0} y={600} width={W} height={480} fill="#c9a36a" opacity={0.35} />
        {Array.from({ length: 10 }).map((_, i) => Array.from({ length: 6 }).map((_, j) => (i + j) % 2 ? null : <rect key={`${i}${j}`} x={i * 192} y={640 + j * 74} width={192} height={74} fill="#e8352b" opacity={0.35} />))}
        <g transform="translate(960 640) scale(3)"><Basket x={0} y={0} /></g>
        {items.map((it, i) => {
          const a = 6 + i * 14, kk = ease(clamp01((t - a) / 12));
          const x = 1500 - kk * (560 - i * 50), y = 300 + kk * (300 - (i % 2) * 30);
          return t > a - 2 && <g key={i} transform={`translate(${x} ${y})`}>
            {it === "bread" && <ellipse rx={90} ry={44} fill="#d9a35a" {...O(5)} />}
            {it === "apple" && <g><circle r={42} fill="#d23a33" {...O(5)} /><path d="M0 -42 l 6 -24" {...O(5)} /></g>}
            {it === "jar" && <g><rect x={-36} y={-60} width={72} height={100} rx={12} fill="#e8b43a" {...O(5)} /><rect x={-40} y={-74} width={80} height={20} fill="#f4ecd8" {...O(4)} /></g>}
            {it === "cloth" && <path d="M-90 -40 L 90 -50 L 80 40 L -80 50 Z" fill="#fbf7ea" {...O(4)} />}
          </g>;
        })}
      </Sc>;
    }
    case "storm/": case "storm/no": {
      const xK = v === "no" ? ease(clamp01((t - 2) / 10)) : 0;
      const roll = Math.sin(t * 0.12) * 12;
      return <Sc><Paper />
        <Insp x={260} y={1080} s={0.6} t={t} a="think" />
        {[0, 1, 2].map((i) => <circle key={i} cx={430 + i * 50} cy={640 - i * 60} r={14 + i * 8} fill="#fff" {...O(4)} />)}
        <g transform="translate(1100 470)">
          <clipPath id="stormclip"><ellipse rx={640} ry={360} /></clipPath>
          <ellipse rx={650} ry={370} fill="#fff" {...O(8)} />
          <g clipPath="url(#stormclip)"><g transform="translate(-960 -540)">
            <Sky mood="night" horizon={560} /><Sea mood="night" horizon={560} t={t * 3} />
            {Math.floor(t / 9) % 4 === 0 && <path d="M1300 120 L 1250 300 L 1300 300 L 1230 480" stroke="#fff6a8" strokeWidth={12} fill="none" />}
            <g transform={`translate(960 620) rotate(${roll})`}><g transform="translate(-350 0)"><EastlandSide w={700} t={t} smoke name={false} /></g></g>
            {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${i * 420 - ((t * 6) % 420)} 700 q 105 -90 210 0 t 210 0 L ${i * 420 - ((t * 6) % 420) + 420} 1080 L ${i * 420 - ((t * 6) % 420)} 1080 Z`} fill="#13244d" opacity={0.85} />)}
            {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={rndS(i) * W} y1={((rndS(i + 9) * H) + t * 20) % H} x2={rndS(i) * W - 14} y2={((rndS(i + 9) * H) + t * 20) % H + 40} stroke="#cfe0ec" strokeWidth={3} opacity={0.6} />)}
          </g></g>
        </g>
        {xK > 0 && <g stroke={RED} strokeWidth={60} strokeLinecap="round"><line x1={700} y1={200} x2={700 + 800 * xK} y2={200 + 540 * xK} /><line x1={1500} y1={200} x2={1500 - 800 * clamp01(xK * 1.3 - 0.3)} y2={200 + 540 * clamp01(xK * 1.3 - 0.3)} /></g>}
      </Sc>;
    }
    case "depth/": {
      const fill = ease(clamp01(t / (d * 0.6)));
      return <Sc><rect width={W} height={H} fill="#dceaf2" />
        <rect x={0} y={1000} width={W} height={80} fill="#7a6a52" {...O(4)} />
        <rect x={0} y={1000 - fill * 540} width={W} height={fill * 540} fill="#4f86a8" opacity={0.6} />
        <line x1={0} y1={1000 - fill * 540} x2={W} y2={1000 - fill * 540} stroke="#fff" strokeWidth={5} opacity={0.8} />
        {/* a two-storey house standing on the river bed: its roof is at the surface */}
        <g transform="translate(560 1000)">
          <rect x={-200} y={-400} width={400} height={400} fill="#c96a4a" {...O(6)} />
          <path d="M-240 -400 L 0 -560 L 240 -400 Z" fill="#6a3b3b" {...O(6)} />
          {[[-120, -320], [60, -320], [-120, -170], [60, -170]].map(([x, y], i) => <rect key={i} x={x} y={y} width={70} height={80} fill="#9fc4dc" {...O(4)} />)}
          <rect x={-30} y={-110} width={70} height={110} fill="#5b3d22" {...O(4)} />
        </g>
        {/* the ruler */}
        <g transform="translate(1100 1000)"><rect x={-40} y={-560} width={80} height={560} fill="#f5d36a" {...O(5)} />
          {Array.from({ length: 21 }).map((_, i) => <line key={i} x1={-40} y1={-i * 27} x2={i % 5 ? -14 : 10} y2={-i * 27} {...O(3)} />)}
          {[0, 10, 20].map((f) => <TX key={f} x={70} y={-f * 27 + 12} size={40} anchor="start">{`${f} FT`}</TX>)}</g>
        <g transform={`translate(1500 ${1000 - fill * 540})`}><g transform="translate(-120 10)"><EastlandSide w={420} t={t} crowd={0.4} name={false} /></g></g>
      </Sc>;
    }
    // ---------------------------------------------------------------- ch.1 rules
    case "office/intro": case "office/book": case "office/legal": case "office/habit": case "office/toy": case "office/ask": case "office/measure": {
      const a = { intro: "wave", book: "point", legal: "shrug", habit: "magnify", toy: "hold", ask: "talk", measure: "hold" }[v] ?? "talk";
      const face = v === "legal" ? { eyes: "wide", brows: "up", mouth: "o" } : v === "ask" ? { eyes: "dot", brows: "worried", mouth: "flat" } : v === "measure" ? { eyes: "half", brows: "worried", mouth: "flat" } : FACES.talk;
      return <Sc><Office t={t} />
        <Insp x={700} y={1060} s={0.8} t={t} w={w} a={a} face={face as any} />
        {v === "intro" && <g transform="translate(1180 780)"><rect x={-200} y={-60} width={400} height={60} fill="#3a2a1e" {...O(4)} /><TX x={0} y={-18} size={34} color="#e0b13a" serif>THE INSPECTOR</TX></g>}
        {v === "book" && <g><Book x={1180} y={680} s={0.9} title="RULES" open={1} />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${960 + i * 110} 640) scale(${pop(t, 8 + i * 10)})`} opacity={0.85}><rect x={-44} y={-30} width={88} height={60} fill="#fff" {...O(3)} />
            {i === 0 && <path d="M-30 14 L 30 14 L 20 -10 L -20 -10 Z" fill="#1d1d22" />}{i === 1 && <path d="M-20 18 L 0 -22 L 20 18 Z" fill="#e8352b" />}{i === 2 && <circle r={18} fill="#f5a03a" />}</g>)}</g>}
        {v === "legal" && <g><Doc x={1250} y={640} w={520} h={380} rot={3} title="TITANIC · 1912" sub="lifeboats: 20" lines={4} />
          <Stamp x={1250} y={720} t={t} a={10} text="LEGAL" color={GREEN} size={80} /></g>}
        {v === "habit" && <g transform="translate(1260 720) rotate(-3)"><rect x={-300} y={-180} width={600} height={340} fill="#d9b46a" {...O(5)} /><rect x={-300} y={-216} width={200} height={40} rx={8} fill="#d9b46a" {...O(5)} />
          <TX x={-200} y={-186} size={26}>EASTLAND</TX>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-180 + i * 180} 0) rotate(${(i - 1) * 6}) scale(${pop(t, 6 + i * 12)})`}><rect x={-80} y={-100} width={160} height={180} fill="#fbf7ea" {...O(3)} />
            <g transform={`translate(0 30) rotate(${12 + i * 6})`}><rect x={-30} y={-90} width={60} height={90} fill="#f6f4ee" {...O(2)} /><path d="M-40 0 L 40 0 L 30 20 L -30 20 Z" fill="#2a2a2e" /></g>
            <TX x={0} y={70} size={22}>{["1904", "1906", "1912"][i]}</TX></g>)}</g>}
        {v === "toy" && <g><rect x={1000} y={560} width={520} height={220} fill="#bfe0ef" opacity={0.6} {...O(4)} /><rect x={1000} y={640} width={520} height={140} fill="#6fb3d9" opacity={0.6} />
          <g transform={`translate(1260 ${640 + Math.sin(t * 0.2) * 3})`}><path d="M-60 -6 L 60 -6 Q 56 20 36 26 L -36 26 Q -56 20 -60 -6 Z" fill="#e8352b" {...O(3)} /><rect x={-4} y={-80} width={8} height={74} fill="#c9a35a" /><path d="M6 -76 L 50 -14 L 6 -14 Z" fill="#fff" {...O(2)} /></g></g>}
        {v === "ask" && <g transform={`translate(1240 520) scale(${pop(t, 10)})`}><path d="M-220 -120 L 220 -120 Q 250 -120 250 -90 L 250 60 Q 250 90 220 90 L -60 90 L -120 150 L -110 90 L -220 90 Q -250 90 -250 60 L -250 -90 Q -250 -120 -220 -120 Z" fill="#fff" {...O(6)} />
          <TX x={0} y={-10} size={110} color={RED}>?</TX><TX x={0} y={60} size={34}>COMMENTS</TX></g>}
        {v === "measure" && <Doc x={1260} y={620} w={540} h={420} rot={2} title="STABILITY TEST" sub="S.S. Eastland" lines={0}>
          {["DATE:", "WEIGHTS:", "TILT:", "RESULT:"].map((l, i) => <g key={l}><TX x={-220} y={-30 + i * 60} size={30} anchor="start">{l}</TX><line x1={-60} y1={-28 + i * 60} x2={220} y2={-28 + i * 60} stroke="#9a8f74" strokeWidth={3} strokeDasharray="10 8" /></g>)}
          <TX x={80} y={190} size={44} color={RED}>NEVER DONE</TX></Doc>}
      </Sc>;
    }
    case "calendar/": {
      const yrs = ["JULY 1915", "1914", "1913", "APRIL 1912"];
      const i = Math.min(3, Math.floor(t / 8));
      const flip = (t % 8) / 8;
      return <Sc><Office t={t} desk={false} />
        <g transform="translate(960 560)">
          <rect x={-300} y={-330} width={600} height={640} fill="#fbf7ea" {...O(6)} /><rect x={-300} y={-330} width={600} height={120} fill={RED} {...O(6)} />
          {[-180, -60, 60, 180].map((x) => <circle key={x} cx={x} cy={-330} r={14} fill={INK} />)}
          <TX x={0} y={-245} size={70} color="#fff">{yrs[i].includes(" ") ? yrs[i].split(" ")[0] : ""}</TX>
          <TX x={0} y={-40} size={150}>{yrs[i].split(" ").pop()}</TX>
          {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 7 }).map((_, c) => <rect key={`${r}${c}`} x={-260 + c * 75} y={40 + r * 60} width={60} height={44} fill="#e8e0c8" />))}
          {i < 3 && <g transform={`translate(0 -330) scale(1 ${1 - flip})`}><rect x={-300} y={0} width={600} height={640} fill="#f3ecd6" {...O(5)} /></g>}
        </g>
      </Sc>;
    }
    case "boats20/": case "boats20/seats": case "boats20/crowd": case "boats20/noseat": return <Sc><BoatChart t={t} d={d} v={v || undefined} /></Sc>;
    case "rulebook/": return <Sc><Paper />
      <g transform="translate(960 580) rotate(-1.5)">
        <rect x={-560} y={-420} width={1120} height={820} fill="#efe2bf" {...O(6)} />
        <TX x={0} y={-330} size={46} serif>MERCHANT SHIPPING · LIFE-SAVING APPLIANCES</TX>
        <TX x={0} y={-275} size={36} serif weight={400}>Rules of 1894 · Table of boats required</TX>
        <line x1={-500} y1={-240} x2={500} y2={-240} {...O(4)} />
        <TX x={-260} y={-190} size={34} serif>GROSS TONNAGE</TX><TX x={300} y={-190} size={34} serif>BOATS</TX>
        {["under 1,000 tons", "1,000 – 3,000 tons", "3,000 – 6,000 tons", "6,000 – 9,000 tons", "10,000 tons and upwards"].map((r, i) => {
          const last = i === 4;
          return <g key={r} opacity={ramp(t, 4 + i * 6, 10 + i * 6)}>
            {last && <rect x={-520} y={-150 + i * 100 - 50} width={1040} height={80} fill={YEL} opacity={0.6} />}
            <TX x={-260} y={-120 + i * 100} size={38} serif weight={last ? 700 : 400}>{r}</TX>
            <rect x={200} y={-140 + i * 100} width={200} height={14} fill="#a8997a" />
          </g>;
        })}
      </g>
      {t > 40 && <g transform="translate(1560 900)"><Arrow x1={0} y1={0} x2={-160} y2={-120} color={RED} /><T3 x={40} y={60} size={50} color={RED}>BIGGEST ROW</T3></g>}
    </Sc>;
    case "tons/": return <Sc><Paper />
      <g transform="translate(560 860)"><TitanicSide w={520} boats={0} /></g>
      <Water y={860} t={t} />
      <T3 x={820} y={980} size={56}>10,000 TONS</T3>
      <g transform={`translate(1420 420) scale(${pop(t, 6)})`}><rect x={-380} y={-90} width={760} height={180} rx={18} fill="#fff" {...O(6)} /><TX x={0} y={-12} size={40} serif>THE BIGGEST CATEGORY:</TX><TX x={0} y={52} size={48} serif color={RED}>"10,000 tons and upwards"</TX></g>
    </Sc>;
    case "davits/clear": return <AbsoluteFill>{E({ s: "davits" }, d)}<Over>
      {Array.from({ length: 8 }).map((_, i) => <Mini key={i} x={420 + ((t * (1 + (i % 3) * 0.4) + i * 160) % 1000)} y={536} s={1.2} hat={HATS[i % 6] as any} coat={COATS[i % 6]} t={t} seed={i} />)}
    </Over></AbsoluteFill>;
    case "sinking/": {
      const tilt = -10 - ease(k) * 6;
      return <Sc><Sky mood="night" horizon={680} /><Sea mood="night" horizon={680} t={t * 0.5} />
        {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={rndS(i) * W} cy={rndS(i + 4) * 600} r={2 + (i % 3)} fill="#fff" opacity={0.7} />)}
        <g style={{ filter: "brightness(0.28) saturate(0.4)" }} transform={`translate(700 ${700 + k * 20}) rotate(${tilt})`}><TitanicSide w={800} boats={0} /></g>
        <rect x={0} y={690} width={W} height={390} fill="#08142f" opacity={0.75} />
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${200 + i * 180 - k * 40} ${800 + (i % 2) * 70})`} opacity={0.85}><path d="M-50 -10 L 50 -10 Q 44 8 26 12 L -26 12 Q -44 8 -50 -10 Z" fill="#2a3550" {...O(2)} />{[-20, 0, 20].map((x) => <circle key={x} cx={x} cy={-18} r={8} fill="#2a3550" />)}</g>)}
      </Sc>;
    }
    // ---------------------------------------------------------------- ch.2 the wobbly ship
    case "meet/sail": return <Sc><Sky mood="day" horizon={620} /><Sea mood="day" horizon={620} t={t * 6} />
      <g transform={`translate(${300 + k * 160} ${830 + Math.sin(t * 0.15) * 4}) rotate(${Math.sin(t * 0.1) * 0.8})`}><EastlandSide w={1300} t={t * 2} crowd={0.5} /></g>
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${260 + k * 160 - ((t * 9 + i * 80) % 700)} ${840 + (i % 3) * 22} l -120 ${(i % 2) * 6}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.6} />)}
    </Sc>;
    case "lakemap/": case "lakemap/michigancity": {
      const mc = v === "michigancity";
      const pts: [number, number][] = mc ? [[800, 900], [880, 980], [960, 1015]] : [[800, 900], [960, 800], [1120, 700]];
      const kk = ease(clamp01((t - 6) / (d * 0.7)));
      const seg = kk * (pts.length - 1), i0 = Math.min(pts.length - 2, Math.floor(seg)), f = seg - i0;
      const bx = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * f, by = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * f;
      return <Sc><rect width={W} height={H} fill="#e9dcb8" />
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={rndS(i) * W} cy={rndS(i + 3) * H} r={60 + rndS(i + 6) * 80} fill="#dccb9e" opacity={0.6} />)}
        <path d="M860 120 C 960 110 1040 200 1060 300 C 1090 420 1150 520 1140 640 C 1130 780 1080 900 1000 990 C 960 1030 900 1040 860 1010 C 800 960 760 880 770 760 C 780 640 760 520 740 420 C 720 300 760 150 860 120 Z" fill="#8cc0dc" {...O(6)} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${860 + (i % 3) * 60} ${260 + i * 90} q 20 -8 40 0`} stroke="#5d9cc0" strokeWidth={4} fill="none" />)}
        <TX x={950} y={520} size={46} serif color="#2f5f80">LAKE MICHIGAN</TX>
        {[["CHICAGO", 800, 900, "end"], mc ? ["MICHIGAN CITY, IND.", 960, 1015, "start"] : ["SOUTH HAVEN", 1120, 700, "start"]].map(([n, x, y, a]) => <g key={n as string}><circle cx={x as number} cy={y as number} r={14} fill={RED} {...O(4)} /><TX x={(x as number) + (a === "end" ? -26 : 26)} y={(y as number) + 12} size={40} anchor={a as any} serif>{n as string}</TX></g>)}
        <path d={`M${pts.map((q) => q.join(" ")).join(" L ")}`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="16 12" />
        <g transform={`translate(${bx} ${by}) scale(0.12)`}><g transform="translate(-500 0)"><EastlandSide w={1000} t={t} smoke={false} name={false} /></g></g>
        {mc && t > d * 0.6 && <g transform={`translate(1060 1000) scale(${pop(t, d * 0.6)})`}><circle cx={0} cy={-40} r={40} fill="#4a8a4a" {...O(4)} /><rect x={-8} y={-10} width={16} height={40} fill="#6a4a2a" /><TX x={60} y={10} size={36} anchor="start" color={GREEN}>PICNIC</TX></g>}
      </Sc>;
    }
    case "meet/decks": {
      const rise = ease(clamp01(t / (d * 0.6)));
      return <Sc><Sky mood="day" horizon={760} /><Sea mood="day" horizon={760} t={t} />
        <clipPath id="decksclip"><rect x={0} y={760 - 60 - rise * 640} width={W} height={1200} /></clipPath>
        <g clipPath="url(#decksclip)"><g transform="translate(960 790)"><EastlandEnd h={640} list={0} t={t} /></g></g>
        <rect x={0} y={790} width={W} height={290} fill="#2f6f95" opacity={0.85} />
        {rise > 0.9 && <g><Arrow x1={1300} y1={780} x2={1300} y2={180} color={YEL} /><Arrow x1={1300} y1={180} x2={1300} y2={780} color={YEL} /><T3 x={1460} y={490} size={60} color={YEL}>TALL</T3>
          <Arrow x1={960} y1={900} x2={1250} y2={900} color={RED} /><Arrow x1={1250} y1={900} x2={670} y2={900} color={RED} /><T3 x={960} y={1000} size={56} color={RED}>NARROW</T3></g>}
      </Sc>;
    }
    case "meet/crowd": return <Sc><ChicagoRiver t={t} wy={760} crowd={0.6} />
      <g transform="translate(140 772)"><EastlandSide w={1600} t={t} crowd={0.15 + ease(k) * 0.9} /></g></Sc>;
    case "meet/sunny": return <Sc><ChicagoRiver t={t} wy={760} crowd={1} dawn={false} />
      <g transform="translate(-200 772)"><EastlandSide w={1600} t={t} crowd={0.8} /></g>
      <g><line x1={1640} y1={1060} x2={1680} y2={760 - Math.sin(t * 0.1) * 10} stroke={INK} strokeWidth={3} /><ellipse cx={1680} cy={720 - Math.sin(t * 0.1) * 10} rx={44} ry={54} fill={RED} {...O(4)} /></g>
      <Per o="lady" a="wave" x={1620} y={1070} s={0.36} t={t} id="kidb" face={FACES.happy} />
      <Per o="boater" a="wave" x={1460} y={1070} s={0.5} t={t + 5} id="dadb" face={FACES.happy} />
      <circle cx={260} cy={160} r={90} fill="#ffd27a" opacity={0.9} />
    </Sc>;
    case "greyhound/": return <Sc><Paper />
      <g transform={`translate(${200 + k * 160} 520)`}><EastlandSide w={1200} t={t * 2} crowd={0.3} /></g>
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={140 + k * 160 - (t * 8 + i * 60) % 300} y1={300 + i * 40} x2={20 + k * 160 - (t * 8 + i * 60) % 300} y2={300 + i * 40} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
      <rect x={0} y={560} width={W} height={20} fill="#2f86c9" opacity={0.6} />
      <Greyhound x={720 + k * 320} y={900} s={1.3} t={t} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={380 + k * 320 - (t * 10 + i * 60) % 300} y1={800 + i * 30} x2={240 + k * 320 - (t * 10 + i * 60) % 300} y2={800 + i * 30} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
      <rect x={0} y={960} width={W} height={10} fill="#a8997a" />
    </Sc>;
    case "greyhound/scale": {
      const sp = ease(clamp01(t / (d * 0.4))), tip = ease(clamp01((t - d * 0.45) / (d * 0.35))) * 24;
      return <Sc><Paper />
        <g transform="translate(520 640)"><path d="M-300 0 A 300 300 0 0 1 300 0 Z" fill="#fff" {...O(6)} />
          <path d="M-260 0 A 260 260 0 0 1 -130 -225" stroke={GREEN} strokeWidth={30} fill="none" /><path d="M-130 -225 A 260 260 0 0 1 130 -225" stroke={YEL} strokeWidth={30} fill="none" /><path d="M130 -225 A 260 260 0 0 1 260 0" stroke={RED} strokeWidth={30} fill="none" />
          <line x1={0} y1={0} x2={-Math.cos(sp * Math.PI * 0.92) * 240} y2={-Math.sin(sp * Math.PI * 0.92) * 240} stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle r={20} fill={INK} />
          <T3 x={0} y={110} size={70} color={GREEN}>SPEED</T3></g>
        <g transform="translate(1400 760)"><path d="M-60 0 L 60 0 L 0 -340 Z" fill="#8a6a44" {...O(5)} />
          <g transform={`translate(0 -340) rotate(${tip})`}><rect x={-340} y={-12} width={680} height={24} rx={8} fill="#c9a35a" {...O(5)} />
            {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 300} 0) rotate(${-tip})`}><line x1={0} y1={0} x2={-80} y2={140} {...O(3)} /><line x1={0} y1={0} x2={80} y2={140} {...O(3)} /><path d="M-110 140 L 110 140 Q 100 190 0 190 Q -100 190 -110 140 Z" fill="#e0b13a" {...O(5)} /></g>)}</g>
          <T3 x={0} y={110} size={70} color={RED}>BALANCE</T3></g>
      </Sc>;
    }
    case "y1904/hoses": {
      const list = 14 + Math.sin(t * 0.08) * 3;
      return <Sc><Sky mood="day" horizon={720} /><Sea mood="day" horizon={720} t={t} />
        <g transform="translate(700 760)"><EastlandEnd h={600} list={list} t={t} crowd={1} crowdSide={0.7} /></g>
        <rect x={0} y={760} width={W} height={320} fill="#2f6f95" opacity={0.85} />
        <g transform="translate(1420 560)"><circle r={330} fill="#fff" {...O(8)} />
          <clipPath id="hoseclip"><circle r={322} /></clipPath>
          <g clipPath="url(#hoseclip)"><rect x={-330} y={100} width={660} height={240} fill="#c8a679" />
            {[0, 1].map((i) => <Per key={i} o="crew15" a="talk" x={-170 + i * 120} y={260} s={0.42} t={t + i * 5} id={`hose${i}`} pose={{ ...IDLE, armR: [80, 10], armL: [70, 20], lean: 6 }} face={{ eyes: "dot", brows: "angry", mouth: "flat" }} />)}
            <path d={`M-60 110 Q 120 ${-40 + Math.sin(t * 0.5) * 10} 330 ${60 + Math.sin(t * 0.5) * 10}`} stroke="#9fd4f0" strokeWidth={26} fill="none" strokeDasharray="30 10" strokeDashoffset={-t * 6} />
            {Array.from({ length: 10 }).map((_, i) => <Mini key={i} x={160 + (i % 5) * 34} y={240 + Math.floor(i / 5) * 40} s={1.5} hat={HATS[i % 6] as any} coat={COATS[i % 6]} t={t} seed={i} />)}
          </g></g>
      </Sc>;
    }
    case "y1912/1906": case "y1912/loading": {
      const deg = v === "1906" ? 4 + Math.sin(clamp01(t / d) * Math.PI) * 14 : 12 + ease(k) * 8;
      if (v === "loading") return <Sc><RollScene t={t} list={deg} crowdSide={0.6}>
        <path d="M480 740 L 820 610" stroke="#8a6a44" strokeWidth={26} strokeLinecap="round" /><path d="M480 715 L 820 585" stroke="#5a4a36" strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => { const u = ((t * 0.012 + i / 6) % 1); return <Mini key={i} x={480 + u * 330} y={740 - u * 128} s={1.6} hat={HATS[i % 6] as any} coat={COATS[i % 6]} t={t} seed={i} />; })}
        <Protractor x={1680} y={360} r={150} deg={deg} /></RollScene></Sc>;
      return <Sc><Sky mood="day" horizon={720} /><Sea mood="day" horizon={720} t={t} />
        <g transform="translate(760 760)"><EastlandEnd h={620} list={deg} t={t} crowd={1} crowdSide={0.75} /></g>
        <rect x={0} y={760} width={W} height={320} fill="#2f6f95" opacity={0.85} />
        <Protractor x={1540} y={560} r={200} deg={deg} />
        <Stamp x={480} y={300} t={t} a={6} text="1906" color={RED} size={100} />
      </Sc>;
    }
    case "concrete/tear": return <Sc><rect width={W} height={H} fill="#e6dccb" />
      <rect x={0} y={0} width={W} height={200} fill="#cfc4ae" />
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 250 + 40} y={60} width={120} height={90} rx={40} fill="#9fc4dc" {...O(4)} />)}
      {Array.from({ length: 12 }).map((_, i) => {
        const lift = ease(clamp01((t - 4 - i * 4) / 10));
        return <g key={i} transform={`translate(${80 + i * 150} ${806 - lift * 70}) rotate(${-lift * (14 + (i % 3) * 8)})`}><rect x={-70} y={-16} width={140} height={32} fill="#b98a52" {...O(3)} /></g>;
      })}
      <rect x={0} y={820} width={W} height={260} fill="#8a8f94" {...O(4)} />
      {[0, 1].map((i) => <Per key={i} o="engineer15" a="dig" x={560 + i * 760} y={1000} s={0.55} t={t + i * 11} id={`tear${i}`} />)}
      <g transform="translate(1600 330)"><rect x={-200} y={-70} width={400} height={140} rx={14} fill="#fff" {...O(5)} /><TX x={0} y={30} size={80}>1914</TX></g>
    </Sc>;
    case "margin/point": case "margin/architect": case "margin/normal": case "margin/hilton": case "margin/eat": {
      if (v === "hilton") return <Sc><Office t={t} />
        <g transform={`translate(1060 620) rotate(-4) scale(${0.9 + ease(k) * 0.1})`}><rect x={-230} y={-310} width={460} height={620} rx={10} fill="#2f3d5c" {...O(6)} />
          <rect x={-200} y={-280} width={400} height={300} fill="#9cc3dc" {...O(3)} /><g transform="translate(-170 -40) scale(0.34)"><EastlandSide w={1000} t={t} smoke={false} name={false} /></g>
          <TX x={0} y={90} size={56} serif color="#f4ecd8">EASTLAND</TX><TX x={0} y={140} size={28} serif weight={400} color="#e0b13a">Legacy of the Titanic</TX>
          <TX x={0} y={250} size={32} serif color="#f4ecd8">GEORGE W. HILTON</TX></g>
        <Insp x={1560} y={1060} s={0.7} t={t} a="point" flip />
      </Sc>;
      if (v === "architect") {
        const gap = 180;
        return <Sc><rect width={W} height={H} fill="#e6dccb" />
          <g transform="translate(860 560) rotate(-4)"><rect x={-520} y={-380} width={1040} height={720} fill="#1f4f86" {...O(6)} />
            {Array.from({ length: 17 }).map((_, i) => <line key={i} x1={-520 + i * 65} y1={-380} x2={-520 + i * 65} y2={340} stroke="#5d8bc0" strokeWidth={1.5} />)}
            <g transform="translate(0 220)" style={{ filter: "grayscale(1) brightness(2.2)" }} opacity={0.75}><EastlandEnd h={520} list={0} t={t} boats /></g>
            <circle cx={0} cy={20} r={18} fill={YEL} /><TX x={30} y={30} size={34} anchor="start" color="#fff">BALANCE POINT</TX>
            <circle cx={0} cy={20 - gap} r={18} fill="#fff" /><TX x={30} y={30 - gap} size={34} anchor="start" color="#fff">ROLL LIMIT</TX>
            <line x1={-60} y1={20} x2={-60} y2={20 - gap * ease(clamp01((t - 10) / 20))} stroke={YEL} strokeWidth={8} /></g>
          <Per o="engineer15" a="measure" x={1580} y={1070} s={0.62} t={t} id="arch" w={w} />
        </Sc>;
      }
      if (v === "eat") {
        const blocks = ["CONCRETE", "BOATS", "RAFTS", "CROWD"];
        const n = Math.min(4, Math.floor(ramp(t, 4, d * 0.85) * 4.99));
        return <Sc><Paper />
          <g transform="translate(560 900)"><EastlandEnd h={560} list={0} t={t} boats={false} /></g>
          {blocks.slice(0, n).map((b, i) => <g key={b} transform={`translate(560 ${330 - i * 64}) scale(${pop(t, 4 + i * (d * 0.85 / 5))})`}><rect x={-120} y={-30} width={240} height={60} rx={8} fill={["#a9aca8", "#fbfaf4", "#c9a35a", "#3a4a66"][i]} {...O(4)} /><TX x={0} y={14} size={32} color={i === 3 ? "#fff" : INK}>{b}</TX></g>)}
          <g transform="translate(1100 520)"><TX x={360} y={-80} size={46}>STABILITY MARGIN</TX>
            <rect x={0} y={0} width={720} height={110} rx={16} fill="#fff" {...O(5)} />
            <rect x={8} y={8} width={Math.max(20, 704 * (1 - n * 0.23))} height={94} rx={12} fill={n > 2 ? RED : n > 1 ? YEL : GREEN} />
            {Array.from({ length: n }).map((_, i) => <path key={i} d={`M${704 * (1 - i * 0.23) - 10} 0 l 30 30 l -30 30 l 30 30`} stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />)}</g>
        </Sc>;
      }
      // point / normal: balance point on the end view, safe margin ruler
      return <Sc><Paper />
        <g transform="translate(600 860)"><EastlandEnd h={640} list={Math.sin(t * 0.1) * 2} t={t} boats crowd={0.5} /></g>
        <circle cx={600} cy={700} r={24 * (v === "point" ? 1 + Math.sin(t * 0.3) * 0.15 : 1)} fill={RED} {...O(4)} />
        {v === "point" && <g><Arrow x1={1000} y1={500} x2={650} y2={680} color={RED} /><T3 x={1200} y={480} size={70} color={RED}>BALANCE POINT</T3></g>}
        {v === "normal" && <g><line x1={420} y1={460} x2={780} y2={460} stroke={GREEN} strokeWidth={6} strokeDasharray="20 12" />
          <g transform="translate(1250 860)"><rect x={-60} y={-460} width={120} height={460} fill="#f5d36a" {...O(5)} />{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-60} y1={-i * 40} x2={-20} y2={-i * 40} {...O(3)} />)}</g>
          <Arrow x1={820} y1={700} x2={820} y2={470} color={GREEN} /><T3 x={1520} y={640} size={80} color={GREEN}>2–4 FEET</T3></g>}
      </Sc>;
    }
    case "crew/": return <Sc><RollScene t={t} list={9 + Math.sin(t * 0.08) * 2} crowd={0.3}>
      {[0, 1, 2].map((i) => <Per key={i} o="crew15" a="shrug" x={120 + i * 140} y={745} s={0.32} t={t + i * 6} id={`kn${i}`} pose={{ ...IDLE, tilt: 14, armL: [58, -95], armR: [58, -95] }} face={{ eyes: "half", brows: "one", mouth: "smirk" }} />)}
    </RollScene></Sc>;
    case "law/arrive": return <Sc><Office t={t} />
      <Insp x={700} y={1060} s={0.8} t={t} a="hold" face={{ eyes: "wide", brows: "up", mouth: "o" }} />
      <g transform={`translate(${1700 - ease(clamp01(t / 18)) * 640} ${500 + Math.sin(clamp01(t / 18) * Math.PI) * -120}) rotate(${(1 - ease(clamp01(t / 18))) * 40})`}><rect x={-160} y={-100} width={320} height={200} fill="#efe2bf" {...O(5)} /><path d="M-160 -100 L 0 20 L 160 -100" fill="none" {...O(4)} /><TX x={0} y={80} size={28}>NEW SAFETY LAW</TX><circle cx={0} cy={20} r={20} fill={RED} /></g>
    </Sc>;
    case "law/boats": return <Sc><Paper />
      <Doc x={960} y={580} w={980} h={760} rot={-1.5} title="SEAMEN'S ACT" sub="Approved March 4, 1915" lines={3}>
        {Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${-330 + (i % 6) * 132} ${150 + Math.floor(i / 6) * 120}) scale(${pop(t, 4 + i * 3, 6)})`}><path d="M-56 -12 L 56 -12 Q 48 14 28 20 L -28 20 Q -48 14 -56 -12 Z" fill="#fbfaf4" {...O(4)} /></g>)}
      </Doc></Sc>;
    case "crane/rafts": case "crane/top": {
      const drop = ease(clamp01((t % 60) / 50));
      return <Sc><Sky mood="day" horizon={600} /><ChicagoRiver t={t} wy={700} bridge={false} />
        <g transform="translate(160 712)"><EastlandSide w={1400} t={t} boats="many" /></g>
        {v === "rafts" && <g transform="translate(1480 700)"><rect x={-20} y={-600} width={40} height={600} fill="#4a4f58" {...O(3)} /><path d="M0 -600 L -560 -620" stroke="#4a4f58" strokeWidth={22} /><line x1={-520} y1={-620} x2={-520} y2={-440 + drop * 100} {...O(3)} />
          <g transform={`translate(-520 ${-430 + drop * 100})`}>{[0, 1, 2].map((j) => <rect key={j} x={-60} y={-10 - j * 16} width={120} height={16} rx={3} fill="#c9a35a" {...O(3)} />)}</g></g>}
        {v === "top" && <g><rect x={330} y={260} width={1060} height={110} rx={20} fill={YEL} opacity={0.25 + Math.sin(t * 0.3) * 0.15} />
          <Arrow x1={860} y1={150} x2={860} y2={270} color={RED} w={22} /></g>}
      </Sc>;
    }
    case "crane/license": return <Sc><Office t={t} desk={false} /><rect x={0} y={700} width={W} height={380} fill="#7a5532" />
      <Doc x={960} y={560} w={900} h={700} rot={-2} title="CERTIFICATE OF INSPECTION" sub="Steamer EASTLAND · Chicago, 1915" lines={3}>
        <TX x={0} y={170} size={44} serif>PASSENGERS ALLOWED:</TX>
        <TX x={0} y={250} size={90} serif color={RED}>{Math.round(ease(clamp01(t / (d * 0.5))) * 2500).toLocaleString("en-US")}</TX></Doc>
      <Stamp x={1300} y={820} t={t} a={d * 0.6} text="APPROVED" color={GREEN} size={70} />
    </Sc>;
    case "straw/notalone": {
      const tip = Math.sin(t * 0.2) * 2;
      return <Sc><Paper />
        <g transform="translate(960 900)"><path d="M-70 0 L 70 0 L 0 -380 Z" fill="#8a6a44" {...O(5)} />
          <g transform={`translate(0 -380) rotate(${tip})`}><rect x={-520} y={-14} width={1040} height={28} rx={8} fill="#c9a35a" {...O(5)} />
            <g transform="translate(-420 -14)"><rect x={-130} y={-80} width={260} height={80} rx={10} fill="#fbfaf4" {...O(5)} /><TX x={0} y={-28} size={30}>LIFEBOATS + RAFTS</TX></g></g></g>
        <T3 x={960} y={300} size={70} color={GREEN} o={ramp(t, 20, 30)}>STILL STANDING…</T3>
      </Sc>;
    }
    // ---------------------------------------------------------------- ch.4 the morning (quiet)
    case "board/gangway": return <Sc><ChicagoRiver t={t} wy={900} crowd={0.4} bridge={false} />
      <rect x={1100} y={0} width={820} height={900} fill={E_WHITE} {...O(6)} />
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => <circle key={`${r}${c}`} cx={1180 + c * 150} cy={120 + r * 160} r={34} fill="#3f5f80" {...O(3)} />))}
      <rect x={1160} y={420} width={160} height={260} fill="#2a2a2e" {...O(4)} />
      <path d="M200 900 L 1180 680" stroke="#8a6a44" strokeWidth={40} /><path d="M200 860 L 1180 640" stroke="#5a4a36" strokeWidth={5} />
      {Array.from({ length: 9 }).map((_, i) => { const u = ((t * 0.008 + i / 9) % 1); const o: Outfit = (["lady", "boater", "lady", "boater", "crew15"] as const)[i % 5] === "crew15" ? "boater" : (["lady", "boater"] as const)[i % 2];
        return <Per key={i} o={o} a="talk" x={220 + u * 940} y={890 - u * 220} s={i % 3 === 2 ? 0.2 : 0.3} t={t + i * 5} id={`gw${i}`} pose={walk(IDLE, t + i * 9, 0.5)} face={FACES.happy} />; })}
      <T3 x={500} y={300} size={110} color={YEL}>{Math.round(ease(k) * 2500).toLocaleString("en-US")}</T3>
      <rect width={W} height={H} fill="#f7d9a8" opacity={0.12} />
    </Sc>;
    case "hawthorne/": return <Sc><Sky mood="day" horizon={760} /><rect x={0} y={760} width={W} height={320} fill="#9a958c" />
      <rect x={100} y={300} width={1400} height={460} fill="#9a4a3a" {...O(6)} />
      {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => <rect key={`${r}${c}`} x={140 + c * 112} y={340 + r * 96} width={60} height={64} fill="#3a3a3e" opacity={0.85} />))}
      <rect x={1500} y={110} width={150} height={650} fill="#8a4234" {...O(6)} /><path d="M1490 110 L 1575 40 L 1660 110 Z" fill="#5a3a2e" {...O(5)} />
      <rect x={1520} y={160} width={110} height={110} fill="#efe2bf" {...O(4)} /><circle cx={1575} cy={215} r={40} fill="#fbf7ea" {...O(3)} /><line x1={1575} y1={215} x2={1575} y2={185} {...O(4)} /><line x1={1575} y1={215} x2={1600} y2={225} {...O(4)} />
      <rect x={400} y={240} width={800} height={80} fill="#2a2a33" {...O(4)} /><TX x={800} y={296} size={52} color="#f4ecd8" serif>WESTERN ELECTRIC CO.</TX>
      <rect x={700} y={620} width={200} height={140} fill="#3a2a1e" {...O(4)} />
      {Array.from({ length: 7 }).map((_, i) => <Per key={i} o={i % 2 ? "lady" : "boater"} a="talk" x={300 + ((t * 2 + i * 220) % 1500)} y={1040} s={0.34} t={t + i * 4} id={`hw${i}`} pose={walk(IDLE, t + i * 7, 0.5)} face={FACES.happy} />)}
    </Sc>;
    case "hawthorne/families": return <Sc><Sky mood="day" horizon={760} />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={i * 330 - 20} y={240 + (i % 2) * 40} width={320} height={560} fill={["#a8603e", "#8a5a42", "#9a4a3a"][i % 3]} {...O(5)} />
        {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={i * 330 + 40 + c * 150} y={300 + (i % 2) * 40 + r * 140} width={80} height={100} fill="#3a3a3e" opacity={0.8} />))}
        <path d={`M${i * 330 + 110} 800 l 0 -60 l 100 0 l 0 60`} fill="#7a6a5a" {...O(3)} /></g>)}
      <rect x={0} y={800} width={W} height={280} fill="#b5ab9a" /><rect x={0} y={800} width={W} height={20} fill="#8a8073" />
      {Array.from({ length: 6 }).map((_, i) => <Per key={i} o={i % 3 === 1 ? "boater" : "lady"} a="talk" x={1900 - ((t * 2 + i * 300) % 2000)} y={1050} s={i % 3 === 2 ? 0.24 : 0.34} t={t + i * 5} id={`st${i}`} pose={walk(IDLE, t + i * 7, 0.5)} flip face={FACES.happy} />)}
      {[0, 1].map((i) => <Basket key={i} x={1900 - ((t * 2 + i * 600 + 100) % 2000)} y={960} s={0.5} />)}
    </Sc>;
    case "hawthorne/best": {
      const hatDown = ease(clamp01((t - 10) / 14));
      return <Sc><rect width={W} height={H} fill="#e8d6b0" />
        {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={i * 80} y={0} width={30} height={780} fill="#dcc79c" />)}
        <rect x={0} y={780} width={W} height={300} fill="#8a6a44" />
        <rect x={1300} y={200} width={360} height={300} fill="#9cc3dc" {...O(6)} /><line x1={1480} y1={200} x2={1480} y2={500} {...O(5)} />
        <Per o="boater" a="talk" x={560} y={1050} s={0.72} t={t} id="dadh" extra={{ hat: { dx: 0, dy: -(1 - hatDown) * 120, rot: 0 } }} pose={{ ...IDLE, armR: [150 - hatDown * 60, 40], armL: [150 - hatDown * 60, 40] }} face={FACES.happy} />
        <Per o="lady" a="talk" x={1000} y={1050} s={0.7} t={t + 4} id="momh" pose={{ ...IDLE, armR: [140, 40] }} face={FACES.happy} />
        <Per o="boater" a="cheer" x={1400} y={1050 - Math.abs(Math.sin(t * 0.25)) * 80} s={0.42} t={t + 8} id="kidh" face={FACES.happy} />
      </Sc>;
    }
    case "fiveships/": case "fiveships/first": {
      const first = v === "first";
      return <Sc><ChicagoRiver t={t} wy={760} crowd={0.6} />
        {[4, 3, 2, 1, 0].map((i) => { const sc = 1 - i * 0.16, x = 40 + i * 380, y = 1000 - i * 52;
          return <g key={i} transform={`translate(${x} ${y})`} opacity={first && i > 0 ? 0.45 : 1}><EastlandSide w={620 * sc} t={t + i * 9} crowd={i === 0 ? 0.6 : 0.25} name={i === 0} smoke={i === 0} boats="few" /></g>; })}
        <rect x={0} y={1000} width={W} height={80} fill="#3a5552" opacity={0.6} />
        {[0, 1, 2, 3, 4].map((i) => { const sc = 1 - i * 0.16; return <g key={i} transform={`translate(${40 + i * 380 + 310 * sc} ${1000 - i * 52 - 380 * sc}) scale(${pop(t, 4 + i * 6)})`}><circle r={46} fill={first && i === 0 ? YEL : "#fff"} {...O(5)} /><TX x={0} y={16} size={46}>{i + 1}</TX></g>; })}
      </Sc>;
    }
    case "clock/": case "clock/710": {
      const late = v === "710";
      const m = late ? 0 + ease(k) * 10 : 25 + ease(k) * 5;
      const h = late ? 7 : 6;
      const gate = late ? ease(clamp01((t - d * 0.6) / (d * 0.3))) : 0;
      return <Sc><ChicagoRiver t={t} wy={760} crowd={0.5} bridge={false} />
        <g transform="translate(-200 772)"><EastlandSide w={1500} t={t} crowd={late ? 1 : 0.3} /></g>
        <line x1={1600} y1={1080} x2={1600} y2={560} stroke="#2a2e36" strokeWidth={24} />
        <ClockFace x={1600} y={420} r={170} h={h} m={m} />
        <g transform="translate(1180 760)"><rect x={-10} y={-160} width={20} height={160} fill="#3a3a40" /><g transform={`rotate(${-90 + gate * 90} 0 -150)`}><rect x={0} y={-160} width={220} height={18} fill="#c94a3a" {...O(3)} /></g></g>
        {late && <T3 x={1600} y={720} size={70} color={RED} o={ramp(t, d * 0.5, d * 0.6)}>FULL</T3>}
      </Sc>;
    }
    case "roll/dock": case "roll/river": case "roll/crowdside": case "roll/list": case "roll/asked": case "roll/few": case "roll/": case "roll/over": {
      const L: Record<string, [number, number]> = { dock: [0, -7], river: [-7, 7], crowdside: [7, 10], list: [10, 15], asked: [16, 18], few: [18, 24], "": [25, 45], over: [45, 88] };
      const [a0, a1] = L[v];
      const list = a0 + (a1 - a0) * ease(clamp01(t / (d * 0.9)));
      const side = v === "crowdside" ? -0.2 + ease(k) * 1.0 : v === "dock" ? -0.2 : v === "few" ? 0.8 - ease(k) * 0.15 : 0.8;
      return <Sc><RollScene t={t} list={list} crowdSide={side} boats={v === "crowdside"} crowd={v === "over" ? 0.2 : 0.9} dim={v === "over" ? 0.25 : 0}>
        {v !== "over" && <Protractor x={1700} y={330} r={150} deg={list} />}
        {v === "" && <ClockFace x={260} y={200} r={110} h={7} m={28} />}
        {v === "asked" && <g><Per o="crew15" a="point" x={380} y={745} s={0.36} t={t} id="asker" flip face={{ eyes: "wide", brows: "worried", mouth: "o" }} /><Arrow x1={1300} y1={200} x2={900} y2={200} color={YEL} w={20} /><Arrow x1={1300} y1={260} x2={900} y2={260} color={YEL} w={20} /></g>}
      </RollScene></Sc>;
    }
    case "roll/water": return <Zoom z={1.9} ox={70} oy={78}><Sc><RollScene t={t} list={17 + k * 2} crowdSide={0.8}>
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${1180 + i * 22} ${700 + Math.sin(i) * 10} q 10 ${30 + ((t * 3 + i * 7) % 30)} 0 ${60 + ((t * 3 + i * 7) % 30)}`} stroke="#9fd4f0" strokeWidth={6} fill="none" opacity={0.8} />)}
    </RollScene></Sc></Zoom>;
    case "ballast/wait": return <AbsoluteFill><Zoom z={1 + k * 0.08} ox={45} oy={50}>{E({ s: "ballast" }, d * 0.4 + t * 0.05)}</Zoom>
      <Over><g transform="translate(260 260)"><circle r={120} fill="#fff" {...O(6)} />{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={Math.sin(i * Math.PI / 6) * 96} y1={-Math.cos(i * Math.PI / 6) * 96} x2={Math.sin(i * Math.PI / 6) * 110} y2={-Math.cos(i * Math.PI / 6) * 110} {...O(4)} />)}
        <line x1={0} y1={0} x2={Math.sin(Math.floor(t / 6) * Math.PI / 15) * 96} y2={-Math.cos(Math.floor(t / 6) * Math.PI / 15) * 96} stroke={RED} strokeWidth={8} strokeLinecap="round" /><circle r={10} fill={INK} /></g></Over></AbsoluteFill>;
    case "engine/": case "engine/stop": {
      const stop = v === "stop" ? ease(clamp01((t - 8) / 30)) : 0;
      const ph = t * 0.35 * (1 - stop * 0.95);
      const handle = v === "stop" ? -60 + ease(clamp01((t - 2) / 8)) * 120 : -60;
      return <Sc><rect width={W} height={H} fill="#3a3f48" /><rect x={0} y={860} width={W} height={220} fill="#2a2e36" />
        {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={100 + i * 80} x2={W} y2={100 + i * 80} stroke="#454b55" strokeWidth={3} />)}
        {[0, 1, 2].map((i) => { const y = Math.sin(ph + i * 2.1) * 70; return <g key={i} transform={`translate(${300 + i * 300} 0)`}>
          <rect x={-90} y={160} width={180} height={300} fill="#5a606c" {...O(5)} /><rect x={-60} y={460 + y} width={120} height={60} fill="#9aa0a8" {...O(4)} />
          <line x1={0} y1={520 + y} x2={Math.cos(ph + i * 2.1) * 60} y2={760} stroke="#c9a35a" strokeWidth={22} strokeLinecap="round" /><circle cx={0} cy={760} r={90} fill="none" stroke="#6a707c" strokeWidth={16} /></g>; })}
        {[0, 1].map((i) => <g key={i} transform={`translate(${380 + i * 300} 110)`}><circle r={46} fill="#fbf7ea" {...O(4)} /><line x1={0} y1={0} x2={Math.sin(1 - stop + i) * 36} y2={-Math.cos(1 - stop + i) * 36} {...O(4)} /></g>)}
        <g transform="translate(1440 520)"><rect x={-20} y={0} width={40} height={340} fill="#c9a35a" {...O(4)} /><circle r={170} fill="#c9a35a" {...O(6)} /><circle r={140} fill="#fbf7ea" {...O(4)} />
          {["FULL", "HALF", "STOP", "HALF", "FULL"].map((l, i) => <TX key={i} x={Math.sin((-60 + i * 30) * Math.PI / 180) * 100} y={-Math.cos((-60 + i * 30) * Math.PI / 180) * 100 + 10} size={24} color={l === "STOP" ? RED : INK}>{l}</TX>)}
          <line x1={0} y1={0} x2={Math.sin(handle * Math.PI / 180) * 120} y2={-Math.cos(handle * Math.PI / 180) * 120} stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle r={16} fill={INK} /></g>
        <Per o="engineer15" a={v === "stop" ? "point" : "talk"} x={1760} y={1070} s={0.5} t={t} id="eng2" flip face={{ eyes: "wide", brows: "worried", mouth: "flat" }} />
      </Sc>;
    }
    case "capsized/depth": return <Sc><rect width={W} height={H} fill="#9cc3dc" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={i * 200 - 20} y={380 - rndS(i) * 160} width={180} height={300} fill="#b9b2a6" opacity={0.5} />)}
      <rect x={0} y={640} width={W} height={300} fill="#3f5a57" />
      <rect x={0} y={940} width={W} height={140} fill="#6a5a46" {...O(4)} />
      <g transform="translate(620 654)"><EastlandEnd h={1250} list={88} t={t} boats={false} /></g>
      <rect x={0} y={640} width={W} height={300} fill="#3f5a57" opacity={0.62} />
      <path d={`M0 640 ${Array.from({ length: 40 }).map((_, i) => `q 24 ${i % 2 ? 7 : -7} 48 0`).join(" ")}`} fill="none" stroke="#cfe3e0" strokeWidth={4} opacity={0.8} />
      <g transform="translate(260 940)"><rect x={-30} y={-300} width={60} height={300} fill="#f5d36a" {...O(4)} />{Array.from({ length: 21 }).map((_, i) => <line key={i} x1={-30} y1={-i * 15} x2={i % 5 ? -12 : 10} y2={-i * 15} {...O(2)} />)}
        <T3 x={-50} y={-330} size={56}>20 FT</T3></g>
    </Sc>;
    case "capsized/wide": case "capsized/inside": return <Zoom z={v === "inside" ? 1.6 : 1 + k * 0.05} ox={50} oy={v === "inside" ? 74 : 60}><Sc>
      <ChicagoRiver t={t} wy={700} />
      <g transform="translate(130 770)"><EastlandCapsized w={1480} t={t} people={v === "inside" ? 0 : 0.25} /></g>
      <rect width={W} height={H} fill="#0d1a2a" opacity={v === "inside" ? 0.35 : 0.18} />
    </Sc></Zoom>;
    case "kenosha/step": return <Zoom z={1.6} ox={78} oy={86}>{E({ s: "kenosha" }, d * 0.6 + t)}</Zoom>;
    case "repa/ambulance": return <Sc><ChicagoRiver t={t} wy={600} bridge={false} />
      <rect x={0} y={600} width={W} height={480} fill="#8a7a62" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={640 + i * 56} x2={W} y2={640 + i * 56} stroke="#7a6a54" strokeWidth={3} />)}
      <Ambulance1915 x={1500 + ease(k) * 700} y={860} s={0.72} flip />
      <Ambulance1915 x={300 - ease(clamp01((t - 20) / (d - 20))) * 600} y={900} s={0.8} />
      <rect x={760} y={860} width={420} height={30} fill="#f4ecd8" {...O(4)} /><rect x={790} y={890} width={20} height={120} fill="#6a4a2a" /><rect x={1130} y={890} width={20} height={120} fill="#6a4a2a" />
      <g transform="translate(960 846)"><rect x={-40} y={-30} width={80} height={30} fill="#fff" {...O(3)} /><path d="M-8 -26 h 16 v 8 h 8 v 12 h -8 v 8 h -16 v -8 h -8 v -12 h 8 Z" fill="#d23a33" /></g>
      <Per o="nurse" a="hold" x={960} y={1070} s={0.6} t={t} id="repa2" face={{ eyes: "dot", brows: "worried", mouth: "flat" }} />
    </Sc>;
    case "boyle/memorial": return <Sc><ChicagoRiver t={t} wy={640} dusk />
      {[0, 1, 2, 3].map((i) => { const r = ((t * 1.5 + i * 60) % 240); return <ellipse key={i} cx={960} cy={860} rx={r * 2} ry={r * 0.4} fill="none" stroke="#cfe0e8" strokeWidth={4} opacity={Math.max(0, 0.7 - r / 300)} />; })}
      <g transform={`translate(960 ${856 + Math.sin(t * 0.1) * 4}) rotate(${Math.sin(t * 0.07) * 6})`}><path d="M-60 0 Q 0 -60 60 0 Z" fill="#26324f" {...O(4)} /><path d="M-10 0 Q 50 12 96 0 Q 50 -6 -10 -4 Z" fill="#1a2238" {...O(3)} /></g>
    </Sc>;
    case "empty/families": return <Sc><ChicagoRiver t={t} wy={720} dusk />
      {Array.from({ length: 7 }).map((_, i) => <Basket key={i} x={240 + i * 240} y={600} s={0.75} />)}
    </Sc>;
    // ---------------------------------------------------------------- ch.5 the real cause
    case "suspects/1": case "suspects/2": case "suspects/3": case "suspects/4": case "suspects/5": case "suspects/all": case "suspects/missing": {
      const hi = Number(v) || 0;
      const boxes = ["CROWDING", "CONCRETE", "BALLAST", "TOP-HEAVY", "LIFEBOATS"];
      const n = v === "missing" ? 6 : 5;
      const xs = (i: number) => n === 6 ? 220 + i * 296 : 280 + i * 340;
      return <Sc><Office t={t} desk={false} />
        <rect x={60} y={780} width={1800} height={60} fill="#7a5532" {...O(5)} />
        {Array.from({ length: n }).map((_, i) => {
          const on = hi ? hi === i + 1 : true, miss = i === 5;
          return <g key={i} transform={`translate(${xs(i)} ${720 - (hi === i + 1 ? 40 : 0)}) scale(${hi === i + 1 ? 1.12 : miss ? pop(t, 4) : 1})`} opacity={on ? 1 : 0.35}>
            <rect x={-130} y={-200} width={260} height={260} fill={miss ? "#fbf7ea" : "#c9a35a"} {...O(5)} strokeDasharray={miss ? "18 12" : undefined} /><rect x={-140} y={-220} width={280} height={30} fill={miss ? "#e8e0c8" : "#a8863e"} {...O(4)} />
            {i === 0 && Array.from({ length: 9 }).map((_, j) => <Mini key={j} x={-10 + (j % 5) * 24} y={-70 + Math.floor(j / 5) * 34} s={1.2} hat={HATS[j % 6] as any} coat={COATS[j % 6]} t={t} seed={j} />)}
            {i === 1 && [0, 1, 2].map((j) => <rect key={j} x={-80 + j * 54} y={-120 + (j % 2) * 20} width={50} height={90} fill="#a9aca8" {...O(3)} />)}
            {i === 2 && <g><rect x={-80} y={-130} width={160} height={110} rx={12} fill="#20242a" {...O(3)} /><rect x={-80} y={-60 + Math.sin(t * 0.3) * 10} width={160} height={40 - Math.sin(t * 0.3) * 10} fill="#3f86b0" /></g>}
            {i === 3 && <g transform="translate(0 -20)"><EastlandEnd h={170} list={Math.sin(t * 0.2) * 6} t={t} /></g>}
            {i === 4 && [0, 1].map((j) => <path key={j} d={`M-80 ${-110 + j * 50} L 80 ${-110 + j * 50} Q 72 ${-90 + j * 50} 50 ${-84 + j * 50} L -50 ${-84 + j * 50} Q -72 ${-90 + j * 50} -80 ${-110 + j * 50} Z`} fill="#fbfaf4" {...O(3)} />)}
            {miss && <TX x={0} y={-30} size={150} color={RED}>?</TX>}
            <TX x={0} y={30} size={30}>{miss ? "STABILITY TEST" : boxes[i]}</TX>
          </g>;
        })}
        {v === "all" && boxes.map((_, i) => <Stamp key={i} x={xs(i)} y={620} t={t} a={6 + i * 5} text="GUILTY" color={RED} size={50} rot={-14} />)}
        {(v === "all" || v === "missing") && <Insp x={1740} y={1080} s={0.5} t={t} a="point" flip />}
      </Sc>;
    }
    case "court/hearing": case "court/jury": case "court/judge": case "court/nobody": {
      return <Sc><rect width={W} height={H} fill="#6a4a32" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 340 + 20} y={140} width={280} height={520} rx={10} fill="#7a5a3e" {...O(3)} />)}
        <rect x={0} y={760} width={W} height={320} fill="#4a3220" />
        {v === "hearing" && <g><rect x={860} y={780} width={260} height={260} fill="#5b3d22" {...O(5)} /><Per o="gent" a="talk" x={990} y={1000} s={0.6} t={t} id="jenks2" w={w} face={{ eyes: "half", brows: "worried", mouth: "flat" }} extra={{ hat: { dx: 0, dy: 9000, rot: 0 } }} />
          {Array.from({ length: 10 }).map((_, i) => <Mini key={i} x={140 + i * 70} y={1060} s={2.2} hat={HATS[i % 6] as any} coat={COATS[i % 6]} t={t} seed={i} />)}</g>}
        {v === "jury" && <g><rect x={200} y={620} width={1500} height={140} fill="#5b3d22" {...O(5)} />
          {Array.from({ length: 12 }).map((_, i) => <Mini key={i} x={290 + i * 118} y={620} s={2.4} hat={(["top", "round"] as const)[i % 2]} coat={COATS[(i * 2) % 6]} t={t} seed={i} />)}
          <Doc x={960} y={900} w={520} h={260} rot={-3} title="INDICTMENT" lines={2} s={0.9} /><Stamp x={1060} y={940} t={t} a={14} text="CHARGED" size={60} /></g>}
        {v === "judge" && <g><rect x={560} y={560} width={800} height={260} fill="#5b3d22" {...O(6)} />
          <Per o="gent" a="talk" x={960} y={760} s={0.62} t={t} id="judge" w={w} face={{ eyes: "half", brows: "angry", mouth: "flat" }} pose={{ ...IDLE, armR: [150 - (Math.floor(t / 10) % 2) * 50, 20] }} extra={{ hat: { dx: 0, dy: 9000, rot: 0 } }} />
          <g transform={`translate(1200 ${360 + (Math.floor(t / 10) % 2) * 50})`}><rect x={-50} y={-24} width={100} height={48} rx={8} fill="#6a4a2a" {...O(4)} /><rect x={-8} y={20} width={16} height={80} fill="#6a4a2a" {...O(3)} /></g>
          <Stamp x={960} y={960} t={t} a={d * 0.4} text="NO TRIAL IN CHICAGO" size={56} rot={-4} /></g>}
        {v === "nobody" && <g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${520 + i * 300} 900)`}><rect x={-60} y={-180} width={120} height={140} rx={10} fill="#5b3d22" {...O(4)} /><rect x={-70} y={-40} width={140} height={30} fill="#5b3d22" {...O(4)} /><line x1={-50} y1={-10} x2={-50} y2={80} {...O(5)} /><line x1={50} y1={-10} x2={50} y2={80} {...O(5)} /></g>)}
          <g transform={`translate(960 420) scale(1 ${1 - ease(clamp01((t - 8) / 14)) * 0.0})`}><rect x={-300} y={-140} width={600} height={280} fill="#d9b46a" {...O(5)} /><TX x={0} y={-40} size={44}>THE EASTLAND CASE</TX></g>
          <Stamp x={960} y={460} t={t} a={16} text="CLOSED" size={80} /></g>}
      </Sc>;
    }
    case "court/scintilla": return <Sc><Paper />
      <Doc x={960} y={560} w={1100} h={760} rot={-1} title="PROOF" lines={8} />
      <circle cx={1000} cy={640} r={3} fill={INK} />
      <g transform={`translate(${1000 + Math.sin(t * 0.05) * 20} ${640 + Math.cos(t * 0.05) * 10})`}><circle r={170} fill="#dfeef5" opacity={0.55} {...O(10)} /><circle r={10} fill={INK} /><line x1={120} y1={120} x2={330} y2={330} stroke="#6a4a2a" strokeWidth={46} strokeLinecap="round" />
        <T3 x={0} y={-210} size={50} color={YEL}>"A SCINTILLA"</T3></g>
    </Sc>;
    case "office/guess": {
      const sway = Math.sin(t * 0.18) * 4 * (0.6 + k);
      const blocks = ["GUESS", "TOP-HEAVY", "CONCRETE", "BALLAST?", "LIFEBOATS", "CROWD"];
      return <Sc><Paper />
        <g transform={`translate(960 1000) rotate(${sway * 0.3})`}>
          {blocks.map((b, i) => <g key={b} transform={`translate(${Math.sin(i * 1.7) * 30} ${-60 - i * 120}) rotate(${sway * (i / 3)}) scale(${pop(t, i * 6)})`}>
            <rect x={-200 + i * 10} y={-55} width={400 - i * 20} height={110} rx={10} fill={i === 0 ? "#fbf7ea" : ["#a9aca8", "#c9a35a", "#3f86b0", "#fbfaf4", "#3a4a66"][i - 1]} {...O(5)} strokeDasharray={i === 0 ? "16 10" : undefined} />
            <TX x={0} y={18} size={46} color={i === 5 || i === 3 ? "#fff" : i === 0 ? RED : INK}>{b}</TX></g>)}
        </g>
        <Insp x={1600} y={1080} s={0.6} t={t} a="worried" flip face={{ eyes: "wide", brows: "worried", mouth: "wavy" }} />
      </Sc>;
    }
    case "money/": {
      const yr = 1915 + Math.round(ease(clamp01(t / (d * 0.85))) * 20);
      return <Sc><Paper />
        {Array.from({ length: Math.min(14, Math.floor(t / 4)) }).map((_, i) => <rect key={i} x={300 + (i % 2) * 30} y={980 - i * 30} width={420} height={26} fill="#fbf7ea" {...O(3)} />)}
        <g transform="translate(1260 520)"><rect x={-300} y={-300} width={600} height={600} fill="#fbf7ea" {...O(6)} /><rect x={-300} y={-300} width={600} height={120} fill={RED} {...O(6)} />
          <TX x={0} y={60} size={200}>{yr}</TX></g>
        {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${1260 + ((t * 8 + i * 140) % 700)} ${300 - ((t * 5 + i * 90) % 400)}) rotate(${(t * 3 + i * 40) % 360})`}><rect x={-60} y={-70} width={120} height={140} fill="#f3ecd6" {...O(3)} /></g>)}
      </Sc>;
    }
    case "money/ruling": return <Sc><rect width={W} height={H} fill="#6a4a32" />
      <Doc x={960} y={560} w={900} h={700} rot={1.5} title="U.S. COURT OF APPEALS" sub="In re the S.S. Eastland" lines={6} />
      <Stamp x={960} y={700} t={t} a={8} text="SEAWORTHY" color="#2a3a8a" size={110} /></Sc>;
    case "money/wreck": return <Sc><Paper />
      <g transform="translate(960 960)"><path d="M-70 0 L 70 0 L 0 -420 Z" fill="#8a6a44" {...O(5)} />
        <g transform="translate(0 -420) rotate(-6)"><rect x={-560} y={-14} width={1120} height={28} rx={8} fill="#c9a35a" {...O(5)} />
          {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 480} 0) rotate(6)`}><line x1={0} y1={0} x2={-110} y2={180} {...O(3)} /><line x1={0} y1={0} x2={110} y2={180} {...O(3)} /><path d="M-150 180 L 150 180 Q 140 240 0 240 Q -140 240 -150 180 Z" fill="#e0b13a" {...O(5)} />
            {sd < 0 && <g transform="translate(-130 170) scale(0.26)"><EastlandCapsized w={1000} t={t} water="#e0b13a" /></g>}
            {sd > 0 && [0, 1, 2].map((j) => <ellipse key={j} cx={-30 + j * 30} cy={170 - j * 6} rx={24} ry={8} fill="#f5d36a" {...O(3)} />)}</g>)}</g></g>
      <T3 x={480} y={330} size={56}>THE WRECK</T3><T3 x={1440} y={330} size={56}>THE PAYOUT</T3>
    </Sc>;
    case "money/families": return <Sc><rect width={W} height={H} fill="#5a4a3a" />
      <rect x={0} y={0} width={W} height={H} fill="#e6d6b4" opacity={0.25} />
      <rect x={200} y={700} width={1520} height={60} fill="#7a5532" {...O(5)} /><rect x={260} y={760} width={40} height={320} fill="#5b3d22" /><rect x={1620} y={760} width={40} height={320} fill="#5b3d22" />
      <g transform="translate(960 660) rotate(-4)"><rect x={-200} y={-40} width={400} height={80} fill="#efe2bf" {...O(4)} /><path d="M-200 -40 L 0 20 L 200 -40" fill="none" {...O(3)} /></g>
      <g transform="translate(1320 640)"><rect x={-40} y={-60} width={80} height={60} fill="#fbf7ea" {...O(3)} /><path d={`M-14 -60 q ${Math.sin(t * 0.3) * 4} -14 0 -24`} stroke="#ffd27a" strokeWidth={6} /></g>
      <rect width={W} height={H} fill="#1a2430" opacity={0.3} />
    </Sc>;
    // ---------------------------------------------------------------- ch.6 the inclining experiment
    case "incline/intro": case "incline/weights": case "incline/simple": case "incline/add": {
      const drop = ease(clamp01((t - 4) / (d * 0.6)));
      return <Sc><Sky mood="day" horizon={720} /><Sea mood="day" horizon={720} t={t} />
        <rect x={0} y={760} width={W} height={320} fill="#9aa4ad" {...O(4)} />
        <g transform="translate(260 760)"><CruiseHD w={1400} /></g>
        {(v === "weights" || v === "add") && <g transform="translate(1700 760)"><rect x={-24} y={-720} width={48} height={720} fill="#e0b13a" {...O(4)} /><path d="M0 -720 L -760 -740" stroke="#e0b13a" strokeWidth={26} /><line x1={-720} y1={-740} x2={-720} y2={-620 + drop * 200} {...O(4)} />
          <g transform={`translate(-720 ${-600 + drop * 200})`}>{v === "weights" ? <g><rect x={-70} y={0} width={140} height={90} fill="#3a3f48" {...O(5)} /><TX x={0} y={58} size={36} color="#fff">20 T</TX></g> : <g><rect x={-160} y={0} width={320} height={110} fill="#f4f4f0" {...O(5)} />{[0, 1, 2, 3].map((j) => <rect key={j} x={-140 + j * 74} y={20} width={56} height={40} fill="#3f5f80" />)}</g>}</g></g>}
        {(v === "intro" || v === "add") && [0, 1].map((i) => <Per key={i} o="engineer15" a="notes" x={700 + i * 400} y={1060} s={0.5} t={t + i * 7} id={`yd${i}`} w={w} />)}
        {v === "simple" && <Insp x={960} y={1060} s={0.62} t={t} a="shrug" />}
        {v === "add" && t > d * 0.7 && <Stamp x={1500} y={300} t={t} a={d * 0.7} text="RE-CHECK" color={GREEN} size={70} />}
      </Sc>;
    }
    case "incline/move": return E({ s: "incline" });
    case "incline/calc": case "incline/load": case "incline/where": {
      if (v === "load") return <Sc><Blueprint />
        <g transform="translate(260 760)" style={{ filter: "grayscale(1) brightness(2.4)" }} opacity={0.7}><CruiseHD w={1400} /></g>
        <rect x={300} y={600} width={1300} height={150} fill={GREEN} opacity={0.35 * ramp(t, 4, 14)} /><T3 x={960} y={700} size={56} color="#fff" o={ramp(t, 4, 14)}>SAFE: LOW DOWN</T3>
        <rect x={500} y={240} width={900} height={160} fill={RED} opacity={0.4 * ramp(t, 20, 30)} /><T3 x={950} y={340} size={56} color="#fff" o={ramp(t, 20, 30)}>LIMITED: HIGH UP</T3>
      </Sc>;
      if (v === "where") return <Sc><Paper />
        <g transform="translate(860 900)"><EastlandEnd h={640} list={Math.sin(t * 0.12) * 6} t={t} crowd={1} crowdSide={Math.sin(t * 0.06) * 0.5} boats /></g>
        <path d="M1240 300 A 420 420 0 0 1 1300 760" fill="none" stroke={RED} strokeWidth={18} strokeLinecap="round" /><path d="M1300 790 L 1270 730 L 1330 740 Z" fill={RED} />
        <T3 x={1460} y={520} size={200} color={RED}>?</T3>
      </Sc>;
      const kk = ease(clamp01(t / (d * 0.7)));
      return <Sc><Blueprint />
        <g transform="translate(960 900)" style={{ filter: "grayscale(1) brightness(2.4)" }} opacity={0.7}><EastlandEnd h={640} list={2} t={t} /></g>
        <line x1={960} y1={900} x2={960} y2={900 - 700 * kk} stroke="#fff" strokeWidth={4} strokeDasharray="14 10" />
        <line x1={960 + 30} y1={900} x2={960 - 260 * kk + 30} y2={900 - 700 * kk} stroke={YEL} strokeWidth={4} strokeDasharray="14 10" />
        {kk > 0.6 && <g><circle cx={960} cy={560} r={24} fill={RED} {...O(4)} /><T3 x={1180} y={575} size={52} color={RED}>BALANCE POINT</T3></g>}
      </Sc>;
    }
    case "incline/tools": return <Sc><rect width={W} height={H} fill="#d9d4c8" />
      <g transform="translate(560 140)"><circle r={12} fill={INK} /><line x1={0} y1={0} x2={Math.sin(Math.sin(t * 0.15) * 0.06) * 640} y2={640} {...O(5)} /><circle cx={Math.sin(Math.sin(t * 0.15) * 0.06) * 640} cy={660} r={40} fill="#e0b13a" {...O(5)} />
        <rect x={-260} y={720} width={520} height={60} fill="#f5d36a" {...O(5)} />{Array.from({ length: 27 }).map((_, i) => <line key={i} x1={-260 + i * 20} y1={720} x2={-260 + i * 20} y2={i % 5 ? 740 : 760} {...O(3)} />)}</g>
      <g transform="translate(1340 600) rotate(-6)"><rect x={-300} y={-360} width={600} height={720} fill="#fbf7ea" {...O(6)} />{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-260} y1={-280 + i * 56} x2={260} y2={-280 + i * 56} stroke="#9fc4dc" strokeWidth={3} />)}
        {["W = 20 t", "d = 8.0 m", "tilt = 0.42°", "GM = 2.1 m"].slice(0, 1 + Math.floor(t / 20)).map((l, i) => <text key={i} x={-240} y={-240 + i * 112} fontFamily="Georgia, serif" fontStyle="italic" fontSize={56} fill="#2a3a8a">{l}</text>)}</g>
      {[0, 1].map((i) => <rect key={i} x={160 + i * 130} y={900} width={110} height={80} fill="#3a3f48" {...O(4)} />)}
    </Sc>;
    case "incline/question": return <Sc><Blueprint />
      <g transform="translate(120 700)" style={{ filter: "grayscale(1) brightness(2.4)" }} opacity={0.75}><CruiseHD w={900} /></g>
      <g transform="translate(1320 560) rotate(3)"><rect x={-330} y={-240} width={660} height={480} fill="#e8dcc0" {...O(6)} /><rect x={-300} y={-210} width={600} height={360} fill="#c9b48a" />
        <g transform="translate(-280 120) scale(0.56)" style={{ filter: "sepia(1)" }}><EastlandSide w={1000} t={t} smoke={false} /></g><TX x={0} y={205} size={34} serif>S.S. EASTLAND, 1915</TX></g>
      <T3 x={1320} y={200} size={120} color={YEL}>?</T3>
    </Sc>;
    case "incline/5yr": {
      const yrs = [2026, 2031, 2036, 2041];
      const i = Math.min(3, Math.floor(t / Math.max(1, d / 4)));
      return <Sc><Sky mood="day" horizon={720} /><Sea mood="day" horizon={720} t={t} />
        <rect x={0} y={760} width={W} height={320} fill="#9aa4ad" {...O(4)} />
        <g transform="translate(160 760)"><CruiseHD w={1000} /></g>
        <g transform="translate(1500 460)"><rect x={-230} y={-260} width={460} height={520} fill="#fbf7ea" {...O(6)} /><rect x={-230} y={-260} width={460} height={100} fill={RED} {...O(6)} /><TX x={0} y={60} size={130}>{yrs[i]}</TX></g>
        <Stamp x={1500} y={620} t={t % (d / 4)} a={6} text="CHECKED" color={GREEN} size={60} />
      </Sc>;
    }
    case "pass/": return <AbsoluteFill>{E({ s: "incline" }, d * 0.5)}<Over><Insp x={1680} y={1070} s={0.55} t={t} a="clipboard" flip /></Over></AbsoluteFill>;
    case "pass/stamp": return E({ s: "pass" });
    // ---------------------------------------------------------------- ch.7 the twist
    case "raise/": case "raise/up": {
      const up = v === "up" ? ease(clamp01(t / (d * 0.85))) : 0;
      if (v === "up") return <Sc><ChicagoRiver t={t} wy={760} dusk={false} />
        <g transform="translate(960 790)"><EastlandEnd h={560} list={88 - up * 88} t={t} /></g>
        <rect x={0} y={790} width={W} height={290} fill="#3a5552" opacity={0.85} />
        {[0, 1, 2].map((i) => <g key={i}><rect x={1360 + i * 160} y={300} width={30} height={480} fill="#4a4f58" {...O(3)} /><line x1={1375 + i * 160} y1={310} x2={960 + (110 * Math.cos((88 - up * 88) * Math.PI / 180) + (150 + i * 60) * Math.sin((88 - up * 88) * Math.PI / 180)) * (560 / 480)} y2={790 + (110 * Math.sin((88 - up * 88) * Math.PI / 180) - (150 + i * 60) * Math.cos((88 - up * 88) * Math.PI / 180)) * (560 / 480)} {...O(3)} /></g>)}
      </Sc>;
      return <Sc><ChicagoRiver t={t} wy={700} dusk />
        <g transform="translate(130 770)"><EastlandCapsized w={1480} t={t} /></g>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${400 + i * 520 + (1 - ease(k)) * 200} 990)`}><rect x={-150} y={-30} width={300} height={60} fill="#4a4f58" {...O(4)} /><line x1={0} y1={-30} x2={-40} y2={-420} stroke="#4a4f58" strokeWidth={18} /><line x1={-40} y1={-420} x2={-80} y2={-220} {...O(3)} /></g>)}
      </Sc>;
    }
    case "wilmette/train": return <Sc><Sky mood="day" horizon={620} /><Sea mood="day" horizon={620} t={t} />
      <rect x={0} y={760} width={W} height={320} fill="#7d8790" {...O(4)} />
      <rect x={0} y={640} width={W} height={18} fill="#5a6068" />{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={i * 128} y={658} width={10} height={102} fill="#5a6068" />)}
      {Array.from({ length: 6 }).map((_, i) => <Per key={i} o="crew15" a={Math.floor(t / 20) % 2 ? "salute" : "talk"} x={260 + i * 260} y={1060} s={0.44} t={t + i} id={`sl${i}`} face={FACES.confident} />)}
      <Per o="captain" a="point" x={1780} y={1060} s={0.5} t={t} id="cpo" flip />
    </Sc>;
    case "fdr/paper": return <Sc><Paper />
      <g transform={`translate(960 560) rotate(${-3 + (1 - ease(clamp01(t / 12))) * 30}) scale(${0.6 + ease(clamp01(t / 12)) * 0.4})`}>
        <rect x={-560} y={-420} width={1120} height={840} fill="#efe8d4" {...O(6)} /><TX x={0} y={-330} size={60} serif>THE EVENING NEWS</TX><TX x={0} y={-280} size={28} serif weight={400}>August 1943</TX>
        <line x1={-520} y1={-250} x2={520} y2={-250} {...O(4)} />
        <TX x={0} y={-160} size={72} serif color={RED}>PRESIDENT ON</TX><TX x={0} y={-80} size={72} serif color={RED}>FISHING HOLIDAY</TX>
        <rect x={-500} y={-20} width={440} height={300} fill="#c9c0a8" {...O(3)} /><g transform="translate(-280 200)"><path d="M-80 0 Q -60 -120 0 -110 Q 60 -120 80 0 Z" fill="#5a5a5a" /><circle cx={0} cy={-150} r={40} fill="#5a5a5a" /><ellipse cx={0} cy={-184} rx={60} ry={10} fill="#3a3a3a" /></g>
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={0} y={-10 + i * 36} width={i % 3 === 2 ? 300 : 480} height={12} fill="#bfb6a0" />)}
      </g></Sc>;
    case "wilmette/contrast": return <Sc>
      <svg x={0} y={0} width={954} height={H} viewBox="480 0 960 1080"><ChicagoRiver t={t} wy={700} dusk />
        <g transform="translate(560 720)"><EastlandCapsized w={800} t={t} /></g><T3 x={960} y={920} size={60}>1915</T3></svg>
      <svg x={966} y={0} width={954} height={H} viewBox="480 0 960 1080"><Sky mood="day" horizon={660} /><Sea mood="day" horizon={660} t={t} />
        <g transform="translate(520 800)"><EastlandSide w={900} t={t} wilmette smoke /></g>
        <g transform="translate(1340 300)"><line x1={0} y1={0} x2={0} y2={-120} {...O(4)} /><rect x={0} y={-120} width={110} height={70} fill="#2f3d8a" {...O(3)} /><circle cx={55} cy={-85} r={16} fill="#fff" /></g>
        <T3 x={960} y={920} size={60}>1943</T3></svg>
      <rect x={954} y={0} width={12} height={H} fill={INK} />
    </Sc>;
    case "outro/lesson": return <Sc><Office t={t} />
      <Insp x={700} y={1060} s={0.8} t={t} a="talk" face={{ eyes: "half", brows: "one", mouth: "flat" }} pose={{ ...IDLE, tilt: Math.sin(t * 0.4) * 10 }} />
      <g transform="translate(1260 520) rotate(-4)"><rect x={-330} y={-100} width={660} height={200} fill="#fbf7ea" {...O(6)} /><TX x={0} y={24} size={66}>ADD LESS SAFETY</TX>
        <line x1={-300} y1={0} x2={-300 + 600 * ease(clamp01((t - 8) / 8))} y2={0} stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>
    </Sc>;
    case "next/": case "next/hour": {
      const sinkK = v === "hour" ? ease(clamp01(t / (d * 0.8))) : 0;
      return <Sc><Sky mood="dusk" horizon={700} /><Sea mood="dusk" horizon={700} t={t} />
        <g transform={`translate(${460} ${700 + sinkK * 120}) rotate(${-sinkK * 12} 500 0)`}><HospitalShip w={1000} /></g>
        <rect x={0} y={720} width={W} height={360} fill="#1d2350" opacity={0.8} />
        {v === "" && <T3 x={960} y={260} size={90} color={YEL} o={ramp(t, 10, 20)}>"UNSINKABLE"?</T3>}
        {v === "hour" && <g><ClockFace x={1640} y={300} r={130} h={8} m={Math.min(55, t / d * 70)} /><T3 x={960} y={980} size={80} color="#fff" o={ramp(t, d * 0.6, d * 0.8)}>NEXT TIME</T3></g>}
      </Sc>;
    }
    default: return null;
  }
};

/** the one `east` template for the full video: new sets + variants first, then the storyboard shots */
export const EastAll: Tpl = (props) => EastMore(props as any) ?? <EastT {...props} />;
export const TEMPLATES8: Record<string, Tpl> = { east: EastAll };
