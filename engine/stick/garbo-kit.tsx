// Stickbelievable Short #20 kit: Agent Garbo (Juan Pujol García), the double agent decorated by BOTH sides.
// Playbook 4d (owner feedback on #19): every prop here is drawn with curved, closed silhouettes; no thin line ever joins two
// uprights into a box; ropes/wires are thin, light and sag. Checked alone on the GarboProps sheet before any shot used them.
// Medals: a PLAIN black cross pattee (no swastika, ad-safe) and the MBE (silver cross with a medallion, rose ribbon with grey edges).
import React from "react";
import { INK } from "./char";
import { rnd } from "./morgan";
import { spr } from "./motion";
import { mixC, Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
export const PAPER2 = "#F6F0E0", SAND = "#E6D3A4";

// ---------- medals (origin = top of the ribbon; hangs down +y) ----------
// cross pattee: four arms that flare out from a narrow centre, with gently concave sides
const pattee = (r: number) => { const n = r * 0.17, w = r * 0.52, c = r * 0.62;
  const arm = (rot: number) => { const R = (x: number, y: number) => { const a = rot * Math.PI / 2; return `${(x * Math.cos(a) - y * Math.sin(a)).toFixed(1)} ${(x * Math.sin(a) + y * Math.cos(a)).toFixed(1)}`; };
    return `Q ${R(-n * 0.9, -c)} ${R(-w, -r)} Q ${R(0, -r * 0.9)} ${R(w, -r)} Q ${R(n * 0.9, -c)} ${R(n, -n)}`; };
  return `M${-n} ${-n} ${arm(0)} ${arm(1)} ${arm(2)} ${arm(3)} Z`; };
export const IronCross: React.FC<{ s?: number; shine?: number }> = ({ s = 1, shine = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-18 0 H 18 L 14 40 Q 0 46 -14 40 Z" fill="#2B2B2B" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-6 0 H 6 L 5 42 H -5 Z" fill="#F4F0E6" opacity={0.9} />
  <circle cx={0} cy={46} r={7} fill="#C9CDD2" stroke={INK} strokeWidth={3} />
  <g transform="translate(0 92)"><path d={pattee(44)} fill="#C9CDD2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={pattee(34)} fill="#1C1C1E" />
    <path d="M-20 -22 Q -8 -30 4 -28" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.35 + 0.5 * shine} strokeLinecap="round" /></g>
</g>;
export const MBE: React.FC<{ s?: number; shine?: number }> = ({ s = 1, shine = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-20 0 H 20 L 16 40 Q 0 46 -16 40 Z" fill="#D9798A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-20 0 H -13 L -11 41 Q -14 41 -16 40 Z M20 0 H 13 L 11 41 Q 14 41 16 40 Z" fill="#B8BCC4" />
  <circle cx={0} cy={46} r={7} fill="#D8DCE2" stroke={INK} strokeWidth={3} />
  <g transform="translate(0 92)"><path d={pattee(42)} fill="#D8DCE2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <circle r={17} fill="#C79A3A" stroke={INK} strokeWidth={4} /><path d="M-8 -2 L -5 -10 L 0 -4 L 5 -10 L 8 -2 Z" fill="#8A2A2E" />
    <path d="M-22 -24 Q -10 -32 4 -30" fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.45 + 0.5 * shine} strokeLinecap="round" /></g>
</g>;
// glint star for medals
export const Glint: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : (() => {
  const r = 34 * s * sn(Math.PI * k);
  return <path transform={`translate(${x} ${y}) rotate(${k * 90})`} d={`M0 ${-r} Q 3 -3 ${r} 0 Q 3 3 0 ${r} Q -3 3 ${-r} 0 Q -3 -3 0 ${-r} Z`} fill="#FFFFFF" opacity={0.95} />;
})();

// ---------- overlays ----------
// FAKE SPIES counter (number rolls from a to b between t0 and t1)
export const SpyCount: React.FC<{ x: number; y: number; k: number; t: number; t0: number; t1: number; n: number }> = ({ x, y, k, t, t0, t1, n }) => {
  if (k <= 0) return null; const q = Math.max(0, Math.min(1, (t - t0) / (t1 - t0))), v = Math.round(n * (1 - Math.pow(1 - q, 2)));
  const pop = t > t1 ? 1 + 0.3 * Math.max(0, 1 - Math.abs(spr(t, t1) - 1) * 3) : 1;
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-250} y={-58} width={500} height={116} rx={18} fill="#1E2430" stroke="#F4F0E4" strokeWidth={6} />
    <Tx x={-62} y={16} size={44} w={330} c="#F4F0E4">FAKE SPIES:</Tx>
    <g transform={`translate(170 0) scale(${pop})`}><Tx x={0} y={26} size={80} w={130} c="#FFD23F">{String(v)}</Tx></g>
  </g>;
};
// "NO" stamp counter for the embassy (n = how many NOs so far)
export const NoCount: React.FC<{ x: number; y: number; n: number; k: number }> = ({ x, y, n, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}>
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 150} 0) rotate(${-8 + i * 7})`} opacity={i < n ? 1 : 0.25}>
    <rect x={-62} y={-44} width={124} height={88} rx={10} fill="none" stroke="#C8302A" strokeWidth={9} />
    <Tx x={0} y={20} size={58} w={110} c="#C8302A">NO</Tx></g>)}
</g>;

// ---------- places ----------
// Barcelona street (day): warm plaster houses with balconies + shutters, cobbles. Draws ground at y.
export const Street: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-900} y={-900} width={2900} height={y + 900} fill="#9CC4E4" />
  {[["#E8C9A0", -300], ["#D9A57E", 180], ["#EED9B4", 620], ["#CF9A84", 1060], ["#E4C190", 1500]].map(([c, x0], i) => {
    const x = x0 as number, w = 430, h = 1150 + (i % 2) * 120, top = y - h;
    return <g key={i}><path d={`M${x} ${y} V ${top + 30} Q ${x} ${top} ${x + 30} ${top} H ${x + w - 30} Q ${x + w} ${top} ${x + w} ${top + 30} V ${y} Z`} fill={c as string} stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((r) => [0, 1].map((k) => { const wx = x + 70 + k * 190, wy = top + 140 + r * 300;
        return <g key={`${r}${k}`}><rect x={wx} y={wy} width={100} height={170} rx={50} ry={14} fill="#5E4636" stroke={INK} strokeWidth={5} />
          <path d={`M${wx + 50} ${wy + 8} V ${wy + 168}`} stroke="#3E2E24" strokeWidth={4} />
          {r < 2 && <g><path d={`M${wx - 30} ${wy + 172} Q ${wx + 50} ${wy + 196} ${wx + 130} ${wy + 172} L ${wx + 124} ${wy + 190} Q ${wx + 50} ${wy + 214} ${wx - 24} ${wy + 190} Z`} fill="#B8A890" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M${wx - 24} ${wy + 130} Q ${wx + 50} ${wy + 150} ${wx + 124} ${wy + 130}`} fill="none" stroke="#2A2420" strokeWidth={5} strokeLinecap="round" />
            {[0, 1, 2, 3, 4, 5].map((b) => <path key={b} d={`M${wx - 14 + b * 26} ${wy + 136 + 4 * Math.sin((b / 5) * Math.PI)} V ${wy + 176 + 4 * Math.sin((b / 5) * Math.PI)}`} stroke="#2A2420" strokeWidth={3} opacity={0.8} />)}</g>}
          {r < 2 && rnd(i * 7 + r * 3 + k) > 0.45 && <g>{[0, 1, 2].map((p) => <circle key={p} cx={wx + 14 + p * 34} cy={wy + 166 + 4 * sn(t * 0.05 + p + i)} r={14} fill={["#D8464A", "#F2B04A", "#E86A8A"][p]} stroke={INK} strokeWidth={3} />)}</g>}</g>; }))}
    </g>; })}
  <rect x={-900} y={y} width={2900} height={900} fill="#BBA88A" />
  {Array.from({ length: 40 }).map((_, i) => <ellipse key={i} cx={-300 + (i % 20) * 90 + (i >= 20 ? 45 : 0)} cy={y + 40 + (i >= 20 ? 60 : 0)} rx={40} ry={14} fill="#A89474" />)}
</g>;
// embassy front: stone facade, a door that swings open (open 0..1, opens AWAY from the visitor on the right), brass plaque
export const Embassy: React.FC<{ y: number; open: number; x?: number; children?: React.ReactNode }> = ({ y, open, x = 330, children }) => {
  const dw = 260, dh = 520, w = dw * (1 - 0.82 * open);
  return <g>
    <rect x={-900} y={-900} width={2900} height={y + 900} fill="#D8D2C4" />
    {Array.from({ length: 14 }).map((_, r) => <path key={r} d={`M-900 ${y - r * 90} H 2000`} stroke="#C2BBAA" strokeWidth={4} />)}
    <path d={`M${x - 60} ${y} V ${y - dh - 40} Q ${x - 60} ${y - dh - 140} ${x + dw / 2} ${y - dh - 150} Q ${x + dw + 60} ${y - dh - 140} ${x + dw + 60} ${y - dh - 40} V ${y} Z`} fill="#BDB5A2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={x} y={y - dh} width={dw} height={dh} fill="#1A1614" />
    <clipPath id="emb-door"><rect x={x} y={y - dh} width={dw} height={dh} /></clipPath><g clipPath="url(#emb-door)">{children}</g>
    <g><path d={`M${x} ${y} V ${y - dh} H ${x + w} V ${y} Z`} fill="#3A4A3A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {w > 60 && <><rect x={x + w * 0.14} y={y - dh + 50} width={w * 0.72} height={170} rx={10} fill="none" stroke="#2A362A" strokeWidth={6} />
        <rect x={x + w * 0.14} y={y - dh + 280} width={w * 0.72} height={190} rx={10} fill="none" stroke="#2A362A" strokeWidth={6} />
        <circle cx={x + w * 0.5} cy={y - dh + 250} r={22} fill="#C9A04A" stroke={INK} strokeWidth={4} /><circle cx={x + w - 30} cy={y - 260} r={12} fill="#C9A04A" stroke={INK} strokeWidth={3} /></>}</g>
    <g transform={`translate(${x + dw / 2} ${y - dh - 240})`}><rect x={-150} y={-70} width={300} height={140} rx={12} fill="#C9A04A" stroke={INK} strokeWidth={6} />
      <Tx x={0} y={-8} size={34} w={270} c="#3A2A0E">BRITISH</Tx><Tx x={0} y={36} size={34} w={270} c="#3A2A0E">EMBASSY</Tx></g>
    <rect x={-900} y={y} width={2900} height={900} fill="#A29A88" /><path d={`M-900 ${y + 4} H 2000`} stroke={INK} strokeWidth={6} />
  </g>;
};
// plain grey office wall (German side): window with light, no symbols
export const GreyRoom: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-900} y={-900} width={2900} height={y + 900} fill="#8E9398" />
  <rect x={-900} y={y - 420} width={2900} height={420} fill="#7A7F84" /><path d={`M-900 ${y - 420} H 2000`} stroke="#5E6266" strokeWidth={8} />
  <rect x={620} y={y - 1220} width={360} height={520} rx={18} fill="#CFE0EA" stroke={INK} strokeWidth={8} />
  <path d={`M800 ${y - 1216} V ${y - 704} M624 ${y - 960} H 976`} stroke={INK} strokeWidth={8} />
  <path d={`M640 ${y - 1200} L 760 ${y - 1200} L 660 ${y - 980} Z`} fill="#FFFFFF" opacity={0.25 + 0.05 * sn(t * 0.05)} />
  <rect x={-900} y={y} width={2900} height={900} fill="#5A5048" />
</g>;
// Lisbon cafe terrace: blue-and-white tile wall, striped awning, a little yellow tram sliding by behind (tram 0..1 across)
export const Cafe: React.FC<{ y: number; t: number; tram: number }> = ({ y, t, tram }) => <g>
  <rect x={-900} y={-900} width={2900} height={y + 900} fill="#EAF0F4" />
  {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 22 }).map((_, c) => { const x = -300 + c * 80, yy = y - 1300 + r * 80;
    return <g key={`${r}${c}`}><rect x={x} y={yy} width={80} height={80} fill="#F7FAFC" stroke="#B9CBDB" strokeWidth={2} />
      <path d={`M${x + 40} ${yy + 12} Q ${x + 68} ${yy + 40} ${x + 40} ${yy + 68} Q ${x + 12} ${yy + 40} ${x + 40} ${yy + 12} Z`} fill="#3D6EA8" opacity={0.45} />
      <circle cx={x + 40} cy={yy + 40} r={8} fill="#F7FAFC" /></g>; }))}
  {/* awning (curved scallops, striped) */}
  <path d={`M-900 ${y - 1420} H 2000 V ${y - 1300} ${Array.from({ length: 32 }).map((_, i) => `Q ${1960 - i * 90} ${y - 1240} ${1920 - i * 90} ${y - 1300}`).join(" ")} Z`} fill="#C8302A" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-880 + i * 180} y={y - 1420} width={90} height={120} fill="#F4F0E6" opacity={0.95} />)}
  <rect x={-900} y={y} width={2900} height={900} fill="#C9B79A" />
  {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${-300 + i * 70} ${y} L ${-500 + i * 90} ${y + 900}`} stroke="#B8A486" strokeWidth={4} />)}
</g>;
// round cafe table, top centre at (x, y)
export const CafeTable: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-12 10 V 300 M-90 330 Q 0 290 90 330" stroke={INK} strokeWidth={14} strokeLinecap="round" fill="none" />
  <path d="M-12 10 V 300" stroke="#5A5A5A" strokeWidth={6} />
  <ellipse cx={0} cy={0} rx={200} ry={34} fill="#F4F0E6" stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={14} rx={196} ry={20} fill="#D8D2C2" opacity={0.6} />
</g>;
// guidebook (open 0..1); origin = spine bottom
export const GuideBook: React.FC<{ s?: number; open?: number; rot?: number }> = ({ s = 1, open = 0, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {open < 0.5 ? <g transform={`scale(${1 - open * 1.6} 1)`}><rect x={0} y={-150} width={110} height={150} rx={8} fill="#2E5A8A" stroke={INK} strokeWidth={5} />
    <Tx x={55} y={-96} size={17} w={96} c="#F4F0E6">GUIDE TO</Tx><Tx x={55} y={-70} size={20} w={96} c="#FFD23F">BRITAIN</Tx>
    <path d="M30 -40 Q 55 -56 80 -40" fill="none" stroke="#F4F0E6" strokeWidth={4} /></g>
    : <g><path d="M0 0 Q -60 -10 -110 0 V -150 Q -60 -160 0 -150 Z" fill="#FBF8EE" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M0 0 Q 60 -10 110 0 V -150 Q 60 -160 0 -150 Z" fill="#FBF8EE" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-90 ${-125 + i * 22} H -20 M20 ${-125 + i * 22} H 90`} stroke="#9A948A" strokeWidth={4} />)}
      <path d="M30 -60 Q 50 -90 70 -70 Q 86 -50 60 -36 Z" fill="#7FA86A" opacity={0.8} /></g>}
</g>;
// steaming espresso cup (origin = saucer centre)
export const Espresso: React.FC<{ s?: number; t: number; steam?: number }> = ({ s = 1, t, steam = 1 }) => <g transform={`scale(${s})`}>
  <ellipse cx={0} cy={0} rx={56} ry={12} fill="#F4F0E6" stroke={INK} strokeWidth={4} />
  <path d="M-34 -6 Q -36 -54 -30 -58 H 30 Q 36 -54 34 -6 Q 0 4 -34 -6 Z" fill="#FBF8EE" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M32 -46 Q 58 -44 52 -24 Q 46 -14 32 -18" fill="none" stroke={INK} strokeWidth={5} />
  {steam > 0 && [0, 1].map((i) => { const q = (t * 0.03 + i * 0.5) % 1; return <path key={i} d={`M${-10 + i * 18} ${-66 - q * 60} q 10 -14 0 -28 q -10 -14 0 -28`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={steam * (1 - q) * 0.8} strokeLinecap="round" />; })}
</g>;
// Glasgow dock (grey morning): water, bollards, a crane (closed truss drawn as one filled shape, no stray lines), crates
export const Dock: React.FC<{ y: number; t: number; x0?: number }> = ({ y, t, x0 = -300 }) => <g>
  <rect x={x0 - 600} y={-900} width={2200} height={y + 900} fill="#B9C3CA" />
  <path d={`M${x0 + 80} ${y - 300} Q ${x0 + 300} ${y - 360} ${x0 + 600} ${y - 330} Q ${x0 + 900} ${y - 300} ${x0 + 1300} ${y - 340} Q ${x0 + 1500} ${y - 360} ${x0 + 1700} ${y - 330} V ${y - 200} H ${x0 - 600} V ${y - 290} Q ${x0 - 200} ${y - 320} ${x0 + 80} ${y - 300} Z`} fill="#9AA6AE" />
  <rect x={x0 - 600} y={y - 220} width={2200} height={220} fill="#5F7F95" />
  {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${x0 - 500 + i * 260 + 20 * sn(t * 0.05 + i)} ${y - 120 + (i % 2) * 50} q 40 -12 80 0`} fill="none" stroke="#CFE0EA" strokeWidth={5} strokeLinecap="round" />)}
  <path d={`M${x0 + 980} ${y} L ${x0 + 1040} ${y - 1100} H ${x0 + 1100} L ${x0 + 1160} ${y} Z`} fill="#C8502A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d={`M${x0 + 1040} ${y - 1100} Q ${x0 + 800} ${y - 1180} ${x0 + 520} ${y - 1150} L ${x0 + 520} ${y - 1110} Q ${x0 + 800} ${y - 1130} ${x0 + 1060} ${y - 1040} Z`} fill="#C8502A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d={`M${x0 + 540} ${y - 1110} Q ${x0 + 546} ${y - 900} ${x0 + 540} ${y - 700}`} fill="none" stroke="#5A5A5A" strokeWidth={3} opacity={0.7} />
  {[[x0 + 150, 0], [x0 + 330, 1]].map(([cx, i]) => <g key={i}><rect x={cx - 90} y={y - 150} width={180} height={150} rx={8} fill="#A0784A" stroke={INK} strokeWidth={6} />
    <path d={`M${cx - 90} ${y - 75} H ${cx + 90}`} stroke="#7A5A34" strokeWidth={6} /></g>)}
  <rect x={x0 - 600} y={y} width={2200} height={900} fill="#6C6660" />
</g>;
// British pub interior (warm): wood panels, a bar with taps, a dartboard
export const Pub: React.FC<{ y: number; x0: number }> = ({ y, x0 }) => <g>
  <rect x={x0} y={-900} width={1700} height={y + 900} fill="#7A3A2A" />
  {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={x0 + 30 + i * 180} y={y - 700} width={150} height={500} rx={10} fill="#6A3022" stroke="#4E2216" strokeWidth={5} />)}
  <circle cx={x0 + 1200} cy={y - 1000} r={90} fill="#1E1E1E" stroke={INK} strokeWidth={6} /><circle cx={x0 + 1200} cy={y - 1000} r={60} fill="#C8302A" /><circle cx={x0 + 1200} cy={y - 1000} r={30} fill="#3B8A55" /><circle cx={x0 + 1200} cy={y - 1000} r={9} fill="#C8302A" />
  {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={x0 + 200 + i * 120} y={y - 1180} width={70} height={140} rx={10} fill={["#3B6A3A", "#8A5A2A", "#2E4A7A", "#7A2A2A", "#5A5A2A"][i]} stroke={INK} strokeWidth={4} /></g>)}
  <path d={`M${x0 + 120} ${y - 1040} H ${x0 + 900}`} stroke="#4E2216" strokeWidth={14} strokeLinecap="round" />
  <rect x={x0} y={y} width={1700} height={900} fill="#4E2C20" />
</g>;
// big 1-litre wine bottle, origin = bottom centre (curved shoulders)
export const WineBottle: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-48 0 Q -56 0 -56 -12 V -170 Q -56 -220 -20 -240 V -320 H 20 V -240 Q 56 -220 56 -170 V -12 Q 56 0 48 0 Z" fill="#5A1E2E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-22} y={-340} width={44} height={26} rx={6} fill="#C8302A" stroke={INK} strokeWidth={4} />
  <rect x={-44} y={-150} width={88} height={92} rx={8} fill="#F4ECD8" stroke={INK} strokeWidth={4} />
  <Tx x={0} y={-112} size={28} w={80} c={INK}>1</Tx><Tx x={0} y={-80} size={18} w={80} c={INK}>LITRE</Tx>
  <path d="M-38 -200 Q -42 -110 -38 -30" fill="none" stroke="#FFFFFF" strokeWidth={7} opacity={0.3} strokeLinecap="round" />
</g>;
// pint glass (origin = bottom centre), foam on top
export const Pint: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-30 0 L -40 -140 Q 0 -150 40 -140 L 30 0 Q 0 6 -30 0 Z" fill="#D99A2A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-42 -136 Q -46 -168 -20 -166 Q -8 -184 10 -170 Q 34 -180 42 -158 Q 50 -146 40 -138 Q 0 -146 -42 -136 Z" fill="#FBF6E8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-26 -120 L -20 -20" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
</g>;
// MI5 office: dark green wall, filing cabinets, a desk lamp glow; "MI5" glass door sign on the left
export const Office: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-900} y={-900} width={2900} height={y + 900} fill="#3E5A4A" />
  <rect x={-900} y={y - 520} width={2900} height={520} fill="#5A3E2A" /><path d={`M-900 ${y - 520} H 2000`} stroke="#3A2618" strokeWidth={10} />
  <g transform={`translate(40 ${y - 1300})`}><rect x={0} y={0} width={300} height={620} rx={12} fill="#7FA0A8" stroke={INK} strokeWidth={7} opacity={0.9} />
    <rect x={0} y={0} width={300} height={620} rx={12} fill="none" stroke="#3A2618" strokeWidth={14} />
    <Tx x={150} y={140} size={70} w={240} c="#F4F0E4">MI5</Tx></g>
  {[780, 960].map((x) => <g key={x}><rect x={x} y={y - 980} width={160} height={460} rx={8} fill="#7E8A86" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((r) => <g key={r}><rect x={x + 14} y={y - 960 + r * 148} width={132} height={128} rx={6} fill="#8E9A96" stroke={INK} strokeWidth={4} /><rect x={x + 60} y={y - 910 + r * 148} width={40} height={12} rx={4} fill="#C9CDD2" /></g>)}</g>)}
  <defs><radialGradient id="off-glow"><stop offset="0" stopColor="#FFE9A8" stopOpacity={0.22 + 0.03 * sn(t * 0.07)} /><stop offset="1" stopColor="#FFE9A8" stopOpacity={0} /></radialGradient></defs>
  <circle cx={540} cy={y - 760} r={520} fill="url(#off-glow)" />
  <rect x={-900} y={y} width={2900} height={900} fill="#3A2A20" />
</g>;
// manila folder (open 0..1). origin = bottom centre. stamp text drawn by caller
export const Folder: React.FC<{ s?: number; open?: number; rot?: number; children?: React.ReactNode }> = ({ s = 1, open = 0, rot = 0, children }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-170 0 V -200 Q -170 -214 -156 -214 H -70 L -54 -232 H 20 L 36 -214 H 156 Q 170 -214 170 -200 V 0 Z" fill="#D9B86A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <g transform={`translate(0 0) scale(1 ${1 - 1.9 * Math.min(1, open)})`}><path d="M-170 0 V -196 H 170 V 0 Z" fill="#E6C77A" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
  {open > 0.5 && <rect x={-140} y={-180} width={280} height={170} fill="#FBF8EE" stroke={INK} strokeWidth={4} />}
  {open > 0.5 && children}
</g>;
// banknote (origin = centre)
export const Note: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-70} y={-34} width={140} height={68} rx={8} fill="#B9D3A8" stroke={INK} strokeWidth={4} />
  <ellipse cx={0} cy={0} rx={22} ry={22} fill="#9CBF88" stroke="#5E8A4E" strokeWidth={3} />
  <Tx x={-44} y={-10} size={16} w={40} c="#3E6A2E">100</Tx><Tx x={44} y={22} size={16} w={40} c="#3E6A2E">100</Tx>
</g>;
// money rain: k 0..1 = amount; notes flutter down (sway + spin) and pile at floor
export const NoteRain: React.FC<{ t: number; t0: number; x0: number; x1: number; floor: number; n?: number; seed?: number }> = ({ t, t0, x0, x1, floor, n = 22, seed = 1 }) => t < t0 ? null : <g>
  {Array.from({ length: n }).map((_, i) => { const st = t0 + rnd(i * 2.3 + seed) * 40, q = t - st; if (q < 0) return null;
    const land = floor - rnd(i) * 30, fallT = (land + 120) / 9, qq = Math.min(q, fallT), down = q >= fallT;
    const x = x0 + rnd(i * 5.1 + seed) * (x1 - x0) + 50 * sn(qq * 0.12 + i), y = -120 + qq * 9;
    const r = down ? (rnd(i * 3) - 0.5) * 30 : 35 * sn(qq * 0.15 + i);
    return <g key={i} transform={`translate(${x} ${y})`}><Note s={0.9} rot={r} /></g>; })}
</g>;
// newspaper page with a headline (origin = centre)
export const Paper: React.FC<{ s?: number; rot?: number; head: string; sub?: string; name?: string; crumple?: number }> = ({ s = 1, rot = 0, head, sub, name = "DAILY NEWS", crumple = 0 }) => {
  if (crumple > 0.6) return <g transform={`rotate(${rot}) scale(${s})`}><path d="M-60 -10 Q -64 -56 -16 -62 Q 30 -72 56 -36 Q 74 4 46 44 Q 6 70 -34 52 Q -70 30 -60 -10 Z" fill="#EDE6D2" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-30 -30 L 0 -6 L 30 -30 M-20 20 L 10 0 L 30 24" fill="none" stroke="#A89E88" strokeWidth={4} /></g>;
  const k = 1 - crumple * 1.2;
  return <g transform={`rotate(${rot}) scale(${s * k} ${s * (1 - crumple * 0.9)})`}>
    <path d="M-200 -140 Q -196 -150 -186 -150 H 186 Q 196 -150 200 -140 V 140 Q 196 150 186 150 H -186 Q -196 150 -200 140 Z" fill="#F4EEDC" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <Tx x={0} y={-112} size={26} w={360} c="#5A5446">{name}</Tx><path d="M-180 -98 H 180" stroke={INK} strokeWidth={3} />
    <Tx x={0} y={-48} size={52} w={370} c={INK}>{head}</Tx>
    {sub && <Tx x={0} y={-4} size={26} w={360} c="#5A5446">{sub}</Tx>}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-180 ${30 + i * 26} H ${i % 2 ? 60 : 180}`} stroke="#B8B09C" strokeWidth={6} strokeLinecap="round" />)}
    <rect x={80} y={44} width={100} height={84} fill="#CFC6B0" />
  </g>;
};
// envelope (origin = centre)
export const Envelope: React.FC<{ s?: number; rot?: number; text?: string }> = ({ s = 1, rot = 0, text = "PENSION" }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-110} y={-62} width={220} height={124} rx={8} fill="#F4ECD8" stroke={INK} strokeWidth={5} />
  <path d="M-108 -58 L 0 10 L 108 -58" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <Tx x={0} y={44} size={28} w={190} c="#8A2A2E">{text}</Tx>
</g>;
// spy radio set in a wooden case (origin = bottom centre); beep 0..1 = valve glow; key = morse key press 0..1
export const SpyRadio: React.FC<{ s?: number; beep?: number; key?: number }> = ({ s = 1, beep = 0, key = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-180 0 V -200 Q -180 -220 -160 -220 H 160 Q 180 -220 180 -200 V 0 Z" fill="#6A4A2E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={-150} y={-196} width={300} height={150} rx={12} fill="#2E2E30" stroke={INK} strokeWidth={5} />
  {[-90, 0, 90].map((x, i) => <g key={i}><circle cx={x} cy={-120} r={30} fill="#C9CDD2" stroke={INK} strokeWidth={5} /><path d={`M${x} -120 L ${x + 18 * cs(i + beep * 3)} ${-120 - 18 * sn(i + beep * 3)}`} stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>)}
  <circle cx={120} cy={-70} r={10} fill={mixC("#5A2A1A", "#FFB03A", beep)} stroke={INK} strokeWidth={3} />
  {beep > 0.1 && <circle cx={120} cy={-70} r={30} fill="#FFB03A" opacity={0.3 * beep} />}
  <g transform={`translate(230 -8)`}><rect x={-60} y={-14} width={120} height={18} rx={6} fill="#3A3A3A" stroke={INK} strokeWidth={4} />
    <g transform={`rotate(${-8 + 8 * key} -40 -14)`}><path d="M-40 -18 H 40 Q 52 -18 50 -28 H -40 Z" fill="#8A8E94" stroke={INK} strokeWidth={4} /><circle cx={44} cy={-36} r={14} fill="#1E1E1E" stroke={INK} strokeWidth={4} /></g></g>
</g>;
// morse dits and dahs floating up from (x, y)
export const Morse: React.FC<{ x: number; y: number; t: number; t0: number; t1: number }> = ({ x, y, t, t0, t1 }) => t < t0 ? null : <g>
  {Array.from({ length: 14 }).map((_, i) => { const st = t0 + i * 4, q = (t - st) / 40; if (q < 0 || st > t1 || q > 1) return null; const dah = rnd(i * 3.3) > 0.5;
    return <rect key={i} x={x + 40 * sn(i * 1.7) - (dah ? 22 : 8)} y={y - q * 420} width={dah ? 44 : 16} height={16} rx={8} fill="#FFD23F" stroke={INK} strokeWidth={3} opacity={1 - q} />; })}
</g>;
// wall map of the Channel: England top, France bottom (curved coasts), NORMANDY + CALAIS pins. origin = centre, 900x700
export const ChannelMap: React.FC<{ s?: number; t: number; fake?: number; real?: number; cross?: number }> = ({ s = 1, t, fake = 0, real = 0, cross = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-470} y={-370} width={940} height={740} rx={20} fill="#C49A6A" stroke={INK} strokeWidth={8} />
  <rect x={-440} y={-340} width={880} height={680} rx={10} fill="#9CC4DA" />
  <path d="M-440 -340 H 440 V -180 Q 360 -150 300 -190 Q 220 -230 120 -170 Q 20 -120 -80 -160 Q -200 -200 -300 -150 Q -380 -120 -440 -150 Z" fill="#E8DDB8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-440 340 V 60 Q -360 20 -260 80 Q -200 110 -150 40 Q -100 -20 -10 50 Q 60 100 160 30 Q 240 -40 300 -60 Q 360 -80 440 -40 V 340 Z" fill="#E8DDB8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <Tx x={-60} y={-250} size={40} w={400} c="#5A4A2A">ENGLAND</Tx><Tx x={0} y={250} size={40} w={400} c="#5A4A2A">FRANCE</Tx>
  {[[-170, 90, "NORMANDY"], [330, -10, "CALAIS"]].map(([x, y, n], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={14} fill="#C8302A" stroke={INK} strokeWidth={4} />
    <Tx x={0} y={52} size={30} w={240} c={INK}>{n as string}</Tx></g>)}
  {fake > 0 && <path d={`M-140 -160 Q -170 ${-160 + 120 * fake} -170 ${-160 + 220 * fake}`} fill="none" stroke="#7A8A9A" strokeWidth={22} strokeDasharray="30 18" strokeLinecap="round" />}
  {cross > 0 && <g transform="translate(-150 -20)" opacity={cross}><path d="M-60 -60 L 60 60 M60 -60 L -60 60" stroke="#C8302A" strokeWidth={22} strokeLinecap="round" /></g>}
  {real > 0 && <g><path d={`M200 -170 Q ${200 + 120 * real} ${-170 + 40 * real} ${200 + 120 * real} ${-170 + 140 * real}`} fill="none" stroke="#C8302A" strokeWidth={30} strokeLinecap="round" />
    {real > 0.95 && <path d="M290 -50 L 320 -10 L 350 -54 Z" fill="#C8302A" stroke={INK} strokeWidth={4} strokeLinejoin="round" transform={`translate(${2 * sn(t * 0.3)} 0)`} />}</g>}
</g>;
// Calais beach (grey sky): cliffs, sea strip, sand; concrete bunker front
export const Beach: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-900} y={-900} width={3400} height={y + 900} fill="#C6CDD2" />
  <path d={`M-900 ${y - 640} Q -500 ${y - 760} -100 ${y - 700} Q 160 ${y - 670} 260 ${y - 600} Q 330 ${y - 550} 420 ${y - 540} H -900 Z`} fill="#F0EEE6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-900} y={y - 560} width={3400} height={170} fill="#7E98A8" />
  {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-800 + i * 330 + 30 * sn(t * 0.04 + i)} ${y - 480 + (i % 3) * 30} q 50 -14 100 0`} fill="none" stroke="#E6EEF2" strokeWidth={5} strokeLinecap="round" />)}
  <path d={`M-900 ${y - 400} Q 0 ${y - 430} 2500 ${y - 390} V ${y + 900} H -900 Z`} fill={SAND} />
  {Array.from({ length: 14 }).map((_, i) => { const gx = -700 + i * 260, gy = y - 260 + (i % 3) * 90, w = 6 * sn(t * 0.06 + i);
    return <path key={i} d={`M${gx} ${gy} Q ${gx - 10 + w} ${gy - 40} ${gx - 30 + w} ${gy - 70} M${gx + 6} ${gy} Q ${gx + 8 + w} ${gy - 50} ${gx + 6 + w} ${gy - 86} M${gx + 12} ${gy} Q ${gx + 26 + w} ${gy - 36} ${gx + 44 + w} ${gy - 60}`} stroke="#8A9A5A" strokeWidth={6} strokeLinecap="round" fill="none" />; })}
</g>;
// rolling tumbleweed (x travels, spins)
export const Tumbleweed: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => <g transform={`translate(${x} ${y - Math.abs(sn(t * 0.25)) * 40 * s}) rotate(${t * 9}) scale(${s})`}>
  <circle r={60} fill="none" stroke="#9A7A4A" strokeWidth={8} />
  {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-50 * cs(i)} ${-50 * sn(i)} Q ${20 * sn(i * 2)} ${20 * cs(i * 3)} ${50 * cs(i + 2)} ${50 * sn(i + 2)}`} fill="none" stroke="#8A6A3A" strokeWidth={6} />)}
</g>;
// far rows of waiting soldiers on the dunes (helmet + shoulders silhouettes, gentle idle bob)
export const Ranks: React.FC<{ y: number; x0: number; x1: number; rows: number; s: number; t: number; c?: string }> = ({ y, x0, x1, rows, s, t, c = "#6E747A" }) => <g>
  {Array.from({ length: rows }).map((_, r) => { const n = Math.round((x1 - x0) / (90 * s)), yy = y + r * 70 * s;
    return <g key={r}>{Array.from({ length: n }).map((_, i) => { const x = x0 + i * 90 * s + (r % 2) * 45 * s, b = 3 * sn(t * 0.07 + i * 1.3 + r);
      return <g key={i} transform={`translate(${x} ${yy + b}) scale(${s})`}><path d="M-36 40 Q -40 -4 0 -6 Q 40 -4 36 40 Z" fill={c} stroke={INK} strokeWidth={4} />
        <circle cx={0} cy={-28} r={22} fill="#F4F0E6" stroke={INK} strokeWidth={4} /><path d="M-30 -30 Q -30 -64 0 -64 Q 30 -64 30 -30 Q 38 -26 34 -22 H -34 Q -38 -26 -30 -30 Z" fill="#5A6066" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>; })}</g>; })}
</g>;
// ceremony backdrops: German side (grey stone, plain banners, NO symbols) and British palace (red + gold)
export const HallGrey: React.FC<{ y: number; x0: number; w: number }> = ({ y, x0, w }) => <g>
  <rect x={x0} y={-900} width={w} height={y + 900} fill="#9A9C9A" />
  {[0.25, 0.75].map((f) => <rect key={f} x={x0 + w * f - 70} y={y - 1300} width={140} height={700} fill="#4A4E52" stroke={INK} strokeWidth={6} />)}
  <rect x={x0} y={y} width={w} height={900} fill="#6A6866" />
</g>;
export const HallRoyal: React.FC<{ y: number; x0: number; w: number }> = ({ y, x0, w }) => <g>
  <rect x={x0} y={-900} width={w} height={y + 900} fill="#B8323A" />
  {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${x0 + 40 + i * (w / 6)} -900 V ${y}`} stroke="#9A2830" strokeWidth={30} />)}
  <path d={`M${x0 + w / 2 - 200} ${y - 1050} Q ${x0 + w / 2} ${y - 1250} ${x0 + w / 2 + 200} ${y - 1050} V ${y - 700} H ${x0 + w / 2 - 200} Z`} fill="#E2B33C" stroke={INK} strokeWidth={7} />
  <path d={`M${x0 + w / 2 - 170} ${y - 1040} Q ${x0 + w / 2} ${y - 1210} ${x0 + w / 2 + 170} ${y - 1040} V ${y - 730} H ${x0 + w / 2 - 170} Z`} fill="#7A1E26" />
  <path d={`M${x0 + w / 2 - 120} ${y} L ${x0 + w / 2 - 60} ${y - 300} H ${x0 + w / 2 + 60} L ${x0 + w / 2 + 120} ${y} Z`} fill="#C8302A" opacity={0.6} />
  <rect x={x0} y={y} width={w} height={900} fill="#C8302A" />
</g>;
// Angola: hot sky, sun, palms (curved fronds), red earth
export const Tropic: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-900} y={-900} width={2900} height={y + 900} fill="#F6C98A" />
  <circle cx={760} cy={y - 1300} r={150} fill="#FFE7A0" stroke="#F2B04A" strokeWidth={10} />
  {[[120, 1], [980, -1]].map(([x, f], i) => <g key={i} transform={`translate(${x} ${y}) scale(${f} 1)`}>
    <path d="M-20 0 Q -50 -500 30 -900 L 60 -900 Q 10 -500 30 0 Z" fill="#8A6A3A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-170, -130, -80, -30, 20, 60, 10].map((a, j) => { const r = (a + 5 * sn(t * 0.05 + j)) * Math.PI / 180, L = j === 6 ? 200 : 300, tx = 45 + L * cs(r), ty = -900 + L * sn(r) + 120, mx = 45 + L * 0.5 * cs(r), my = -900 + L * 0.5 * sn(r) - 30, nx = -sn(r) * 34, ny = cs(r) * 34;
      return <path key={j} d={`M45 -900 Q ${mx + nx} ${my + ny} ${tx} ${ty} Q ${mx - nx} ${my - ny} 45 -900 Z`} fill={j % 2 ? "#4E8A3A" : "#5E9A44"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />; })}
    <circle cx={45} cy={-900} r={16} fill="#6A4A2A" stroke={INK} strokeWidth={4} /></g>)}
  <rect x={-900} y={y} width={2900} height={900} fill="#C2703E" />
</g>;
// wooden grave marker "R.I.P." (comic, origin = ground)
export const Marker: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-16 0 V -220 M-90 -170 H 60" stroke={INK} strokeWidth={30} strokeLinecap="round" />
  <path d="M-16 0 V -220 M-90 -170 H 60" stroke="#A0784A" strokeWidth={18} strokeLinecap="round" />
  <rect x={-90} y={-120} width={150} height={70} rx={8} fill="#F4ECD8" stroke={INK} strokeWidth={4} />
  <Tx x={-15} y={-90} size={22} w={130} c={INK}>R.I.P.</Tx><Tx x={-15} y={-62} size={15} w={130} c="#5A4A2A">J.P. 1949</Tx>
  <ellipse cx={-16} cy={8} rx={120} ry={18} fill="#9A5530" opacity={0.6} />
</g>;
// a fake-spy "sketch" frame: a chalky outline card behind each invented agent with a typed name
export const AgentCard: React.FC<{ x: number; y: number; k: number; name: string }> = ({ x, y, k, name }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}>
  <rect x={-90} y={-24} width={180} height={48} rx={10} fill="#FBF8EE" stroke={INK} strokeWidth={4} />
  <Tx x={0} y={10} size={24} w={164} c={INK}>{name}</Tx>
</g>;
// puff of smoke (vanish), k 0..1
export const Puff: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
  {Array.from({ length: 9 }).map((_, i) => { const a = i * 0.7, r = 40 + 120 * Math.sqrt(k); return <circle key={i} cx={r * cs(a)} cy={r * sn(a) * 0.8 - 60 * k} r={50 + 50 * k * rnd(i)} fill="#F4F0E6" stroke="#B8B0A0" strokeWidth={4} />; })}
</g>;
// bentwood cafe chair seen from the side, seat at height h above the ground (x, y); back on the -x side (mirror with flip)
export const Chair: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, flip, c = "#6A4A2E" }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
  {[["M-60 -150 Q -66 -60 -80 0", 0], ["M60 -150 Q 66 -60 80 0", 0], ["M-60 -150 Q -70 -260 -64 -330 Q -60 -380 -20 -386 Q 10 -388 14 -360", 1], ["M-56 -230 Q -30 -236 -10 -300", 1]].map(([d], i) =>
    <g key={i}><path d={d as string} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={d as string} fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" /></g>)}
  <ellipse cx={0} cy={-152} rx={84} ry={16} fill={c} stroke={INK} strokeWidth={6} />
  <path d="M-62 -60 Q 0 -44 62 -60" fill="none" stroke={INK} strokeWidth={6} opacity={0.6} />
</g>;
