// Stickbelievable Short #24 kit: Werner Forssmann (Eberswalde, 1929), the tube he pushed into his own heart.
// Playbook 4d: curved, closed silhouettes, no thin line boxing two uprights, every drawing checked alone on the forssmann-props
// sheet first. Family-safe: no blood, no cut shown (a small bandage at the elbow only).
import React from "react";
import { INK } from "./char";
import { Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const RUBBER = "#B5523B", RUBBER_D = "#7E3424", RUBBER_L = "#D98A6E", BONE = "#CFEFFF", XR_BG = "#0F2B40", RED = "#D6343A",
  WOOD = "#7A5236", WOOD_D = "#5A3A24", GOLD = "#E2B33C";

// ---------- X-ray screen (origin = centre; 640 x 800 lightbox) ----------
// k = how far the tube has gone (0 none, 1 tip in the heart); t beats the heart; tip = glow on the tip; on = screen brightness
export const XRAY_TIP: [number, number] = [52, -18];
const TUBE_PATH = "M276 330 C 274 220 268 100 254 -60 C 246 -150 236 -210 200 -228 C 150 -250 104 -170 52 -18";
export const XRay: React.FC<{ s?: number; k: number; t: number; tip?: number; on?: number }> = ({ s = 1, k, t, tip = 0, on = 1 }) => {
  const beat = 1 + 0.06 * Math.max(0, sn(t * 0.42)) ** 6;
  return <g transform={`scale(${s})`}>
    <rect x={-340} y={-420} width={680} height={840} rx={30} fill="#33383F" stroke={INK} strokeWidth={8} />
    <rect x={-306} y={-386} width={612} height={772} rx={14} fill={XR_BG} />
    <g opacity={0.35 + 0.65 * on}>
      <ellipse cx={0} cy={-20} rx={290} ry={360} fill="#1C4A66" opacity={0.6} />
      {/* spine */}
      {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={-40} y={-330 + i * 62} width={40} height={46} rx={12} fill={BONE} opacity={0.55} />)}
      {/* ribs: curved pairs, open at the front */}
      {Array.from({ length: 6 }).map((_, i) => { const y = -250 + i * 62, w = 170 + 20 * sn((i / 5) * Math.PI);
        return <g key={i} fill="none" stroke={BONE} strokeWidth={13} strokeLinecap="round" opacity={0.5}>
          <path d={`M-26 ${y} C ${-26 - w} ${y - 30} ${-40 - w} ${y + 50} ${-60 - w * 0.7} ${y + 80}`} />
          <path d={`M6 ${y} C ${6 + w} ${y - 30} ${20 + w} ${y + 50} ${40 + w * 0.7} ${y + 80}`} /></g>; })}
      {/* the arm hanging down the right side: shoulder, upper arm, elbow, forearm */}
      <path d="M210 -250 C 250 -200 262 -60 272 100 C 278 180 282 280 286 390" fill="none" stroke={BONE} strokeWidth={22} strokeLinecap="round" opacity={0.5} />
      <circle cx={214} cy={-246} r={30} fill={BONE} opacity={0.45} />
      {/* the heart (a soft glow, beating) */}
      <g transform={`translate(40 20) scale(${beat})`}><path d="M0 -40 C -30 -100 -120 -70 -96 4 C -80 50 -20 90 6 120 C 40 84 100 46 104 -6 C 110 -76 30 -96 0 -40 Z" fill="#FF8A8A" opacity={0.42} /></g>
    </g>
    {/* the tube (drawn as far as it has gone) */}
    {k > 0 && <g>
      <path d={TUBE_PATH} pathLength={1} strokeDasharray={`${clamp(k)} 2`} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
      {tip > 0 && <g><circle cx={XRAY_TIP[0]} cy={XRAY_TIP[1]} r={26 + 10 * sn(t * 0.3)} fill="#FFE27A" opacity={0.55 * tip} /><circle cx={XRAY_TIP[0]} cy={XRAY_TIP[1]} r={10} fill="#FFFFFF" opacity={tip} /></g>}
    </g>}
    <path d="M-286 -360 Q -100 -380 120 -366" fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.12} strokeLinecap="round" />
  </g>;
};

// ---------- coiled rubber tube (origin = centre of the coil) ----------
// tail = length of the free end hanging out (px); the free end ends in a rounded tip
export const TubeCoil: React.FC<{ s?: number; tail?: number; t?: number }> = ({ s = 1, tail = 160, t = 0 }) => <g transform={`scale(${s})`}>
  {[-18, 0, 18].map((o, i) => <g key={i}><ellipse cx={o} cy={o * 0.4} rx={86} ry={52} fill="none" stroke={INK} strokeWidth={26} />
    <ellipse cx={o} cy={o * 0.4} rx={86} ry={52} fill="none" stroke={i === 1 ? RUBBER : RUBBER_D} strokeWidth={14} />
    <path d={`M${o - 60} ${o * 0.4 - 38} Q ${o} ${o * 0.4 - 60} ${o + 56} ${o * 0.4 - 40}`} fill="none" stroke={RUBBER_L} strokeWidth={4} opacity={0.8} strokeLinecap="round" /></g>)}
  <path d={`M100 20 C 130 40 ${120 + tail * 0.4} ${60 + tail * 0.3 + 6 * sn(t * 0.1)} ${100 + tail * 0.8} ${60 + tail * 0.55}`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
  <path d={`M100 20 C 130 40 ${120 + tail * 0.4} ${60 + tail * 0.3 + 6 * sn(t * 0.1)} ${100 + tail * 0.8} ${60 + tail * 0.55}`} fill="none" stroke={RUBBER} strokeWidth={14} strokeLinecap="round" />
</g>;

// ---------- 1929 hospital room (full-frame background; floor line y 1800) ----------
export const Hospital: React.FC<{ t: number; floor?: number; door?: boolean }> = ({ t, floor = 1800, door = true }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#ECE5D2" />
  <rect x={-400} y={floor - 620} width={1880} height={620} fill="#A9CDBB" />
  {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${-400 + i * 90} ${floor - 620} V ${floor}`} stroke="#93B9A6" strokeWidth={4} />)}
  {Array.from({ length: 7 }).map((_, i) => <path key={`h${i}`} d={`M-400 ${floor - 620 + i * 90} H 1480`} stroke="#93B9A6" strokeWidth={4} />)}
  <rect x={-400} y={floor - 636} width={1880} height={22} fill="#7FA893" stroke={INK} strokeWidth={4} />
  {/* tall window with a soft light shaft and a curtain that sways */}
  <rect x={620} y={260} width={360} height={620} rx={16} fill="#CFE3EE" stroke={INK} strokeWidth={8} />
  <path d={`M800 268 V 872 M628 570 H 972`} stroke="#8A7A62" strokeWidth={10} />
  <path d={`M630 270 Q ${700 + 10 * sn(t * 0.05)} 560 ${640 + 14 * sn(t * 0.05)} 880 L 610 880 L 610 270 Z`} fill="#F4EEDD" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M640 880 L 420 1800 L 1000 1800 L 980 880 Z" fill="#FFF6DA" opacity={0.18} />
  {/* wall clock */}
  <g transform="translate(260 380)"><circle r={74} fill="#F8F4EA" stroke={INK} strokeWidth={8} />
    <path d={`M0 0 L ${44 * sn(t * 0.004)} ${-44 * cs(t * 0.004)} M0 0 L ${58 * sn(t * 0.05)} ${-58 * cs(t * 0.05)}`} stroke={INK} strokeWidth={6} strokeLinecap="round" /><circle r={7} fill={INK} /></g>
  {door && <g><rect x={-120} y={floor - 940} width={300} height={940} rx={10} fill={WOOD} stroke={INK} strokeWidth={8} />
    <rect x={-80} y={floor - 880} width={220} height={360} rx={8} fill={WOOD_D} opacity={0.5} /><circle cx={140} cy={floor - 450} r={14} fill={GOLD} stroke={INK} strokeWidth={4} /></g>}
  <rect x={-400} y={floor} width={1880} height={600} fill="#B9A68A" />
  <path d={`M-400 ${floor} H 1480`} stroke={INK} strokeWidth={6} opacity={0.5} />
  {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={700 + 180 * sn(t * 0.01 + i * 1.7)} cy={500 + 280 * i + 30 * sn(t * 0.02 + i)} r={3} fill="#FFFFFF" opacity={0.5} />)}
</g>;

// ---------- desk (origin = top centre) with an optional heart chart + medicine bottle on it ----------
export const Desk: React.FC<{ s?: number; w?: number; chart?: boolean; bottle?: boolean }> = ({ s = 1, w = 520, chart = true, bottle = true }) => <g transform={`scale(${s})`}>
  <path d={`M${-w / 2 + 30} 30 L ${-w / 2 + 40} 360 M${w / 2 - 30} 30 L ${w / 2 - 40} 360`} stroke={INK} strokeWidth={30} strokeLinecap="round" />
  <path d={`M${-w / 2 + 30} 30 L ${-w / 2 + 40} 360 M${w / 2 - 30} 30 L ${w / 2 - 40} 360`} stroke={WOOD_D} strokeWidth={18} strokeLinecap="round" />
  <rect x={-w / 2} y={-20} width={w} height={56} rx={10} fill={WOOD} stroke={INK} strokeWidth={7} />
  <path d={`M${-w / 2 + 16} -6 H ${w / 2 - 16}`} stroke="#A97A52" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
  {chart && <g transform="translate(-90 -24) rotate(-6)"><rect x={-110} y={-140} width={220} height={150} rx={6} fill="#FBF6EA" stroke={INK} strokeWidth={5} />
    <path d="M0 -88 C -22 -130 -84 -110 -66 -60 C -54 -30 -14 -4 2 10 C 26 -12 70 -36 72 -70 C 76 -118 20 -128 0 -88 Z" fill="#E07A7A" stroke={INK} strokeWidth={4} />
    <path d="M20 -130 V -150 M-30 -126 V -150" stroke="#9A4A4A" strokeWidth={8} strokeLinecap="round" /></g>}
  {bottle && <g transform="translate(150 -20)"><rect x={-28} y={-92} width={56} height={92} rx={12} fill="#8A5A2A" stroke={INK} strokeWidth={5} />
    <rect x={-14} y={-118} width={28} height={30} rx={4} fill="#3A3A3A" stroke={INK} strokeWidth={4} />
    <rect x={-22} y={-66} width={44} height={36} rx={4} fill="#F4EEDD" /><path d="M-16 -76 V -20" stroke="#C49A6A" strokeWidth={6} opacity={0.6} strokeLinecap="round" /></g>}
</g>;

// ---------- a dotted path diagram: an arm and chest outline, tube going elbow -> heart (origin = centre) ----------
export const ArmMap: React.FC<{ s?: number; k: number; t: number }> = ({ s = 1, k, t }) => <g transform={`scale(${s})`}>
  <path d="M-160 -320 C -260 -300 -300 -200 -300 -60 L -300 260 C -300 330 -230 340 -220 270 L -200 -20 M-160 -320 C -40 -360 120 -360 200 -300 C 260 -250 260 -100 240 100 L 220 360" fill="none" stroke="#5E6A74" strokeWidth={10} strokeLinecap="round" strokeDasharray="2 22" />
  <g transform={`translate(40 -150) scale(${1 + 0.05 * Math.max(0, sn(t * 0.42)) ** 6})`}><path d="M0 -40 C -30 -100 -120 -70 -96 4 C -80 50 -20 90 6 120 C 40 84 100 46 104 -6 C 110 -76 30 -96 0 -40 Z" fill="#E07A7A" stroke={INK} strokeWidth={7} /></g>
  <path d="M-262 240 C -270 60 -262 -160 -200 -260 C -140 -320 -40 -260 30 -150" pathLength={1} strokeDasharray={`${clamp(k)} 2`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
  <path d="M-262 240 C -270 60 -262 -160 -200 -260 C -140 -320 -40 -260 30 -150" pathLength={1} strokeDasharray={`${clamp(k)} 2`} fill="none" stroke={RUBBER} strokeWidth={10} strokeLinecap="round" />
  <circle cx={-262} cy={240} r={18} fill="#F4EEDD" stroke={INK} strokeWidth={5} />
</g>;

// ---------- a rubber stamp (origin = centre) ----------
export const Stamp: React.FC<{ x: number; y: number; k: number; s?: number; text: string; c?: string; w?: number; rot?: number }> = ({ x, y, k, s = 1, text, c = RED, w = 520, rot = -10 }) => k <= 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (1 + 0.6 * Math.max(0, 1 - k * 1.4))})`} opacity={clamp(k * 2)}>
    <rect x={-w / 2} y={-80} width={w} height={160} rx={18} fill="none" stroke={c} strokeWidth={18} />
    <Tx x={0} y={32} size={96} w={900} c={c}>{text}</Tx>
  </g>;

// ---------- glass instrument cabinet (origin = bottom centre), with a key ring ----------
export const Cabinet: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-200} y={-760} width={400} height={760} rx={16} fill="#E8EEF0" stroke={INK} strokeWidth={8} />
  <rect x={-170} y={-720} width={340} height={560} rx={8} fill="#CFE3EE" stroke={INK} strokeWidth={5} />
  {[-560, -400].map((y) => <path key={y} d={`M-166 ${y} H 166`} stroke="#9AB4C2" strokeWidth={8} />)}
  {/* instruments: a syringe, a coil of tube, scissors, jars */}
  <g transform="translate(-80 -600) rotate(-10)"><rect x={-60} y={-12} width={110} height={24} rx={8} fill="#F8FBFC" stroke={INK} strokeWidth={4} /><path d="M50 0 H 86" stroke={INK} strokeWidth={4} /></g>
  <g transform="translate(70 -610) scale(0.38)"><TubeCoil tail={60} /></g>
  {[-100, -20, 60].map((x, i) => <rect key={i} x={x} y={-500} width={56} height={90} rx={10} fill={["#F4EEDD", "#D6E8D0", "#F2D9C9"][i]} stroke={INK} strokeWidth={4} />)}
  <path d="M-120 -300 Q -80 -340 -40 -300 M-60 -320 L 20 -250" fill="none" stroke="#8A949C" strokeWidth={8} strokeLinecap="round" />
  <path d="M-150 -700 L -60 -200" stroke="#FFFFFF" strokeWidth={14} opacity={0.4} strokeLinecap="round" />
  <rect x={-200} y={-150} width={400} height={150} rx={10} fill={WOOD} stroke={INK} strokeWidth={7} />
  <circle cx={150} cy={-450} r={12} fill={GOLD} stroke={INK} strokeWidth={4} />
</g>;
export const Keys: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s}) rotate(${8 * sn(t * 0.2)})`}>
  <circle r={22} fill="none" stroke={INK} strokeWidth={10} /><circle r={22} fill="none" stroke={GOLD} strokeWidth={5} />
  {[-30, 10, 45].map((a, i) => <g key={i} transform={`rotate(${a}) translate(0 22)`}><rect x={-6} y={0} width={12} height={46} rx={4} fill={GOLD} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={0} r={10} fill={GOLD} stroke={INK} strokeWidth={4} /><path d="M6 34 h 8 M6 42 h 6" stroke={INK} strokeWidth={4} /></g>)}
</g>;

// ---------- operating table (origin = floor centre; top surface at y -300) ----------
export const OP_TOP = -300;
export const OpTable: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-260 -270 L -230 0 M260 -270 L 230 0" stroke={INK} strokeWidth={26} strokeLinecap="round" />
  <path d="M-260 -270 L -230 0 M260 -270 L 230 0" stroke="#9AA3AD" strokeWidth={14} strokeLinecap="round" />
  <rect x={-360} y={-320} width={720} height={50} rx={14} fill="#C9D0D7" stroke={INK} strokeWidth={7} />
  <path d="M-360 -300 Q -370 -250 -330 -230 L 330 -230 Q 370 -250 360 -300 Z" fill="#F6F4EE" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-300 -250 Q 0 -238 300 -250" fill="none" stroke="#D9D6CC" strokeWidth={6} strokeLinecap="round" />
</g>;
// a leather strap across a body lying on the table (origin = strap centre)
export const Strap: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-40 -110 Q -54 0 -40 110 L 0 110 Q -14 0 0 -110 Z" fill="#7A4E2E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-34} y={-20} width={28} height={36} rx={4} fill="none" stroke={GOLD} strokeWidth={6} />
</g>;
// a numbing swab (cotton on a stick), +x = tip
export const Swab: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-60 0 H 30" stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d="M-60 0 H 30" stroke="#E9DCC0" strokeWidth={6} strokeLinecap="round" />
  <ellipse cx={42} cy={0} rx={20} ry={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
</g>;
// a rolled-up sleeve's bare elbow with a small bandage where the tube goes in; the tube runs off to -x (origin = entry point)
export const Elbow: React.FC<{ s?: number; feed: number; t: number }> = ({ s = 1, feed, t }) => <g transform={`scale(${s})`}>
  <path d="M-700 120 C -400 90 -200 60 0 0 C 200 -60 420 -100 760 -120" fill="none" stroke={INK} strokeWidth={200} strokeLinecap="round" />
  <path d="M-700 120 C -400 90 -200 60 0 0 C 200 -60 420 -100 760 -120" fill="none" stroke="#FBF3E4" strokeWidth={186} strokeLinecap="round" />
  <path d="M-700 150 C -400 120 -200 90 0 40 C 200 -20 420 -60 760 -80" fill="none" stroke="#E8D9C0" strokeWidth={50} strokeLinecap="round" opacity={0.7} />
  <path d="M-200 -40 Q 0 -60 120 -110" fill="none" stroke="#EAD8BC" strokeWidth={8} strokeLinecap="round" />
  {/* rolled sleeve at the upper arm */}
  <path d="M520 -250 Q 560 -100 540 30 L 700 10 Q 720 -120 680 -270 Z" fill="#F3F1EA" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M560 -230 Q 590 -110 580 10" fill="none" stroke="#C9C6BA" strokeWidth={10} strokeLinecap="round" />
  {/* the tube: from the coil (off to the left) into the bandage; feed slides a band mark along it */}
  <path d="M-760 -240 C -500 -260 -200 -120 -30 -10" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
  <path d="M-760 -240 C -500 -260 -200 -120 -30 -10" fill="none" stroke={RUBBER} strokeWidth={18} strokeLinecap="round" />
  {[0, 1, 2].map((i) => { const q = ((feed * 2.4 + i / 3) % 1), x = -760 + q * 730, y = -240 + q * 230 - 40 * sn(q * Math.PI);
    return <circle key={i} cx={x} cy={y} r={7} fill={RUBBER_L} opacity={0.9} />; })}
  <rect x={-50} y={-44} width={110} height={80} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={6} transform="rotate(-16)" />
  <path d="M-30 -20 H 40 M-30 4 H 40" stroke="#D9D6CC" strokeWidth={5} transform="rotate(-16)" />
</g>;

// ---------- staircase going down to the right (full-frame background) ----------
export const Stairs: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#E4DCC6" />
  <rect x={-400} y={1100} width={1880} height={1300} fill="#A9CDBB" />
  <path d="M-400 1100 H 1480" stroke="#7FA893" strokeWidth={18} />
  {/* the steps: one solid wedge with step edges (no rails joining uprights) */}
  <path d={`M-400 900 ${Array.from({ length: 12 }).map((_, i) => `H ${-280 + i * 150} V ${980 + i * 110}`).join(" ")} H 1480 V 2400 H -400 Z`} fill="#BFAE90" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-280 + (i - 1) * 150} ${980 + (i - 1) * 110 + 8} H ${-280 + i * 150 - 6}`} stroke="#DCCDB0" strokeWidth={8} strokeLinecap="round" />)}
  <path d="M-400 640 C 200 820 800 1180 1480 1560" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
  <path d="M-400 640 C 200 820 800 1180 1480 1560" fill="none" stroke={WOOD} strokeWidth={14} strokeLinecap="round" />
  <g transform="translate(900 300)"><circle r={50} fill="#FFF3C4" opacity={0.5 + 0.1 * sn(t * 0.2)} /><path d="M0 -120 V -40" stroke={INK} strokeWidth={6} /><path d="M-36 -40 Q 0 -70 36 -40 L 24 6 H -24 Z" fill="#E9DCC6" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
  <rect x={120} y={260} width={240} height={180} rx={10} fill="#FBF6EA" stroke={INK} strokeWidth={6} />
  <Tx x={240} y={330} size={40} w={900} c="#3A3A44">X-RAY</Tx><path d="M180 380 H 280 L 260 362 M280 380 L 260 398" stroke="#3A3A44" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
</g>;

// ---------- dark X-ray room (full frame; the screen hangs at screen centre x 540, y sy) ----------
export const XRayRoom: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#20262C" />
  <rect x={-400} y={1780} width={1880} height={600} fill="#2E353C" />
  <path d="M-400 1780 H 1480" stroke="#111" strokeWidth={6} />
  <path d="M-200 -400 L 160 1780 M1280 -400 L 920 1780" stroke="#2A3238" strokeWidth={40} />
  <ellipse cx={540} cy={1790} rx={520} ry={60} fill="#5A8AAA" opacity={0.14 + 0.03 * sn(t * 0.3)} />
</g>;

// ---------- grand surgeon's office (full frame) ----------
export const Office: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#6A4A34" />
  {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-380 + i * 200} y={900} width={170} height={860} rx={8} fill="#5A3E2A" stroke="#3E2A1C" strokeWidth={6} />)}
  <rect x={-400} y={860} width={1880} height={40} fill="#4A3222" />
  {/* bookcase */}
  <rect x={60} y={180} width={520} height={640} rx={10} fill="#4A3222" stroke={INK} strokeWidth={8} />
  {[0, 1, 2].map((r) => <g key={r}>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={84 + i * 48} y={200 + r * 210 + (i % 3) * 8} width={40} height={180 - (i % 3) * 8} rx={4} fill={["#8A2A2E", "#2E4A6E", "#3E5A3A", "#9A7A3A"][(i + r) % 4]} stroke={INK} strokeWidth={3} />)}
    <rect x={70} y={390 + r * 210} width={500} height={16} fill="#3A2618" /></g>)}
  {/* framed portrait (no real likeness) */}
  <rect x={720} y={240} width={300} height={380} rx={8} fill="#C9A24A" stroke={INK} strokeWidth={8} />
  <rect x={750} y={270} width={240} height={320} fill="#7A6A5A" /><circle cx={870} cy={400} r={60} fill="#C9B8A0" /><path d="M790 590 Q 870 470 950 590 Z" fill="#3A3A40" />
  <rect x={-400} y={1760} width={1880} height={640} fill="#7A2E2E" />
  <path d="M-400 1760 H 1480" stroke={INK} strokeWidth={6} opacity={0.6} />
  <ellipse cx={300 + 20 * sn(t * 0.02)} cy={2000} rx={500} ry={60} fill="#9A4040" opacity={0.4} />
</g>;
// a small circus tent (bubble icon, origin = centre bottom)
export const Tent: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-150 0 L -120 -120 L 0 -220 L 120 -120 L 150 0 Z" fill="#F4EEDD" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {[-90, -30, 30, 90].map((x, i) => <path key={i} d={`M${x * 1.4} 0 L ${x * 0.9} -120 L 0 -220`} fill="none" stroke={RED} strokeWidth={22} />)}
  <path d="M-150 0 L -120 -120 L 0 -220 L 120 -120 L 150 0 Z" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-40 0 Q 0 -90 40 0 Z" fill="#3A2A20" />
  <path d="M0 -220 V -280" stroke={INK} strokeWidth={6} /><path d={`M0 -280 L ${50 + 6 * sn(t * 0.3)} -262 L 0 -246 Z`} fill={RED} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
</g>;

// ---------- tear-off calendar (origin = centre); year shown, a page flying off ----------
export const Calendar: React.FC<{ s?: number; year: number; flip: number }> = ({ s = 1, year, flip }) => <g transform={`scale(${s})`}>
  <rect x={-200} y={-240} width={400} height={480} rx={20} fill="#FBF6EA" stroke={INK} strokeWidth={8} />
  <rect x={-200} y={-240} width={400} height={110} rx={20} fill={RED} stroke={INK} strokeWidth={8} />
  {[-100, 100].map((x) => <circle key={x} cx={x} cy={-250} r={16} fill="#8A949C" stroke={INK} strokeWidth={5} />)}
  <Tx x={0} y={60} size={150} w={900} c="#1E1E1E">{String(year)}</Tx>
  {flip > 0 && flip < 1 && <g transform={`translate(${260 * flip} ${-300 * flip + 400 * flip * flip}) rotate(${70 * flip})`} opacity={1 - flip}>
    <rect x={-200} y={-130} width={400} height={370} rx={16} fill="#F4EEDD" stroke={INK} strokeWidth={6} /></g>}
</g>;
// a plain gold medal on a ribbon (no real design copied; origin = medal centre)
export const Medal: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s}) rotate(${6 * sn(t * 0.12)})`}>
  <path d="M-60 -260 L -20 -60 L 20 -60 L 60 -260 Z" fill="#2E4A8E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-10 -250 L 0 -70" stroke="#F4EEDD" strokeWidth={10} />
  <circle r={96} fill={GOLD} stroke={INK} strokeWidth={8} /><circle r={70} fill="none" stroke="#B8902A" strokeWidth={8} />
  <path d="M-40 30 Q -60 -10 -40 -50 M40 30 Q 60 -10 40 -50" fill="none" stroke="#B8902A" strokeWidth={8} strokeLinecap="round" />
  <path d="M-50 -60 Q -20 -86 10 -80" fill="none" stroke="#FFF3C4" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
</g>;

// ---------- modern cath lab (full frame; bed top at y 1500; monitor at the top) ----------
export const CathLab: React.FC<{ t: number; k: number }> = ({ t, k }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#DDE9EE" />
  <rect x={-400} y={1700} width={1880} height={700} fill="#B8C8CE" />
  <path d="M-400 1700 H 1480" stroke={INK} strokeWidth={5} opacity={0.4} />
  <path d="M540 -400 V 170" stroke="#8A949C" strokeWidth={26} />
  <g transform="translate(540 520)">
    <rect x={-360} y={-340} width={720} height={540} rx={26} fill="#2A3038" stroke={INK} strokeWidth={8} />
    <rect x={-330} y={-310} width={660} height={480} rx={12} fill="#0E2A3A" />
    <g transform="translate(0 -60) scale(0.52)"><XRay k={k} t={t} tip={k >= 1 ? 1 : 0} /></g>
    <path d={`M-320 140 ${Array.from({ length: 24 }).map((_, i) => { const x = -320 + i * 27, ph = (i + t * 0.25) % 8; return `L ${x} ${140 - (ph < 1 ? 40 : ph < 1.5 ? -16 : 0)}`; }).join(" ")}`} fill="none" stroke="#5FCB7A" strokeWidth={5} />
  </g>
  {/* the bed with a patient's arm resting on an arm board, a thin catheter going in at the wrist */}
  <rect x={-200} y={1500} width={1500} height={80} rx={30} fill="#F6F4EE" stroke={INK} strokeWidth={7} />
  <path d="M-200 1540 H 1300" stroke="#D9D6CC" strokeWidth={6} />
  <rect x={300} y={1580} width={60} height={200} fill="#8A949C" stroke={INK} strokeWidth={6} />
  <path d="M-200 1460 C 100 1440 300 1420 520 1420" fill="none" stroke={INK} strokeWidth={86} strokeLinecap="round" />
  <path d="M-200 1460 C 100 1440 300 1420 520 1420" fill="none" stroke="#F2D3B8" strokeWidth={72} strokeLinecap="round" />
  <rect x={480} y={1388} width={70} height={64} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
  <path d="M552 1420 C 700 1420 820 1460 1000 1440" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
  <path d="M552 1420 C 700 1420 820 1460 1000 1440" fill="none" stroke="#5FA8D6" strokeWidth={5} strokeLinecap="round" />
</g>;
