// Grampsake Short #1 (pocket watch): sets, props and small helpers. Night-blue world, ONE warm colour (amber) on the watch.
import React, { createContext, useContext } from "react";
import { ZoomCtx } from "./finish";
import { INKC } from "../stick/ink";
import { fontFamily, Glow, SH } from "./kit";

export type V2 = [number, number];
const ink = INKC.ink, sn = Math.sin;
export const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const sm = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };

// beat pulse (0..1, set per frame from the music grid): a small zoom kick on every beat of the drop
export const PulseCtx = createContext(0);
// camera: keys [u, x, y, zoom]; the point (x, y) is centred on screen. Gentle handheld drift on top.
export const Cam: React.FC<{ u: number; t: number; k: [number, number, number, number][]; hand?: number; jolt?: number; bg?: React.ReactNode; children: React.ReactNode; ease?: number }> = ({ u, t, k, hand = 1, jolt = 0, bg, children, ease = 1 }) => {
  let p = k[0].slice(1);
  for (let i = 1; i < k.length; i++) if (u >= k[i - 1][0]) { const a = k[i - 1], b = k[i], x = cl((u - a[0]) / (b[0] - a[0])), s0 = i === 1, s1 = i === k.length - 1;
    // ease < 1: the camera is already moving at the cut and still moving at the next one; holds inside the shot still ease in/out
    const free = s0 && s1 ? x : s0 ? 1 - (1 - x) * (1 - x) : s1 ? x * x : sm(0, 1, x), e = ease * sm(0, 1, x) + (1 - ease) * free; p = [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e]; }
  const pz = 1 + useContext(PulseCtx);
  const dx = hand * (3 * sn(t * 0.031) + 1.6 * sn(t * 0.077)) + jolt * 14 * sn(t * 1.7), dy = hand * (2.2 * sn(t * 0.043 + 1) + 1.2 * sn(t * 0.09)) + jolt * 10 * sn(t * 2.3);
  return <ZoomCtx.Provider value={p[2] * pz}><g transform={`translate(${540 + dx} ${960 + dy}) scale(${p[2] * pz}) translate(${-p[0]} ${-p[1]})`}>{bg}{children}</g></ZoomCtx.Provider>;
};

// one line of dialogue: pops in at u0 (scale 0.86 -> 1), speaker optional (small tag under the line, for voices off screen)
export const Line: React.FC<{ u: number; at: number; x?: number; y: number; lines: string[]; s?: number; who?: string; c?: string; out?: number }> = ({ u, at, x = 540, y, lines, s = 1, who, c = "#FFFFFF", out = 2 }) => {
  const k = sm(at, at + 0.05, u) * (1 - sm(out, out + 0.05, u)); if (k <= 0) return null; const sc = 0.86 + 0.14 * k;
  return <g opacity={k} transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`}>
    {lines.map((l, i) => <text key={i} x={x} y={y + i * 68 * s} fontFamily={fontFamily} fontWeight={700} fontSize={54 * s} letterSpacing={9 * s} fill={c} textAnchor="middle"
      stroke="#0B1528" strokeWidth={11 * s} strokeLinejoin="round" paintOrder="stroke fill">{l}</text>)}
    {who && <text x={x} y={y + lines.length * 68 * s - 8} fontFamily={fontFamily} fontWeight={700} fontSize={24} letterSpacing={6} fill={SH.amber} textAnchor="middle"
      stroke="#0B1528" strokeWidth={6} strokeLinejoin="round" paintOrder="stroke fill">{`- ${who}`}</text>}</g>;
};

// ---------- the watch, big (close-ups) ----------
// angles in degrees clockwise from 12. Stopped at 4:17: hour 128.5, minute 102.
export const BigWatch: React.FC<{ r?: number; hour?: number; minute?: number; sec?: number; glow?: number; id: string; chain?: boolean }> = ({ r = 300, hour = 128.5, minute = 102, sec = 0, glow = 1, id, chain = true }) => {
  const hand = (a: number, L: number, w: number, c = ink) => { const q = (a * Math.PI) / 180; return <path d={`M${-Math.sin(q) * L * 0.18} ${Math.cos(q) * L * 0.18} L${Math.sin(q) * L} ${-Math.cos(q) * L}`} stroke={c} strokeWidth={w} strokeLinecap="round" />; };
  return <g strokeLinejoin="round">
    <g transform={`translate(0 ${r * 0.1})`}><Glow id={`${id}g`} r={r * 2.1} o={0.75 * glow} /></g>
    {chain && <path d={`M0 ${-r - 92} Q ${r * 0.18} ${-r - 300} ${-r * 0.1} ${-r - 620}`} fill="none" stroke="#C9952E" strokeWidth={r * 0.05} strokeDasharray={`${r * 0.09} ${r * 0.035}`} strokeLinecap="round" />}
    <circle cx={0} cy={-r - 70} r={r * 0.12} fill="none" stroke={ink} strokeWidth={r * 0.035} /><circle cx={0} cy={-r - 70} r={r * 0.12} fill="none" stroke="#D9A23A" strokeWidth={r * 0.018} />
    <rect x={-r * 0.1} y={-r - 44} width={r * 0.2} height={r * 0.16} rx={r * 0.04} fill="#D9A23A" stroke={ink} strokeWidth={r * 0.025} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-r * 0.08 + i * r * 0.032} ${-r - 42} v${r * 0.14}`} stroke="#8A6420" strokeWidth={r * 0.01} />)}
    <circle r={r} fill="#D9A23A" stroke={ink} strokeWidth={r * 0.035} /><circle r={r * 0.93} fill="none" stroke="#F2C766" strokeWidth={r * 0.03} />
    <circle r={r * 0.82} fill="#FBF6E8" stroke="#8A6420" strokeWidth={r * 0.02} />
    {Array.from({ length: 60 }).map((_, i) => { const q = (i / 60) * Math.PI * 2, a = i % 5 ? 0.74 : 0.66; return <path key={i} d={`M${Math.sin(q) * r * a} ${-Math.cos(q) * r * a} L${Math.sin(q) * r * 0.78} ${-Math.cos(q) * r * 0.78}`} stroke={ink} strokeWidth={i % 5 ? r * 0.006 : r * 0.018} />; })}
    {[12, 3, 6, 9].map((n, i) => { const q = (i / 4) * Math.PI * 2; return <text key={n} x={Math.sin(q) * r * 0.53} y={-Math.cos(q) * r * 0.53 + r * 0.07} fontFamily="Georgia, serif" fontSize={r * 0.19} fill={ink} textAnchor="middle">{n}</text>; })}
    <circle cx={0} cy={r * 0.36} r={r * 0.15} fill="none" stroke="#8A6420" strokeWidth={r * 0.01} />
    {hand(hour, r * 0.42, r * 0.045)}{hand(minute, r * 0.6, r * 0.03)}
    <g transform={`translate(0 ${r * 0.36})`}>{hand(sec, r * 0.13, r * 0.01, "#7A4A20")}</g>
    <circle r={r * 0.04} fill={ink} />
    <path d={`M${-r * 0.55} ${-r * 0.45} Q ${-r * 0.7} 0 ${-r * 0.52} ${r * 0.48}`} fill="none" stroke="#FFFFFF" strokeWidth={r * 0.04} opacity={0.35} strokeLinecap="round" />
    <path d={`M${r * 0.2} ${r * 0.35} L${r * 0.55} ${-r * 0.1}`} stroke={ink} strokeWidth={r * 0.006} opacity={0.4} />
  </g>;
};

// a cartoon glove fingertip (white, 4-finger style), pointing along +x before rotation
export const Finger: React.FC<{ x: number; y: number; r: number; s?: number; c?: string }> = ({ x, y, r, s = 1, c = INKC.paper }) =>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-160 -34 Q -40 -40 20 -30 Q 52 -26 52 0 Q 52 26 20 30 Q -40 40 -160 34 Z" fill={c} stroke={ink} strokeWidth={8} />
    <path d="M10 -14 Q 26 -10 28 4" fill="none" stroke={ink} strokeWidth={4} opacity={0.35} /></g>;

// ---------- sets ----------
const Stars: React.FC<{ w: number; h: number; n?: number; o?: number }> = ({ w, h, n = 40, o = 1 }) => <g opacity={o}>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={(i * 7919) % w} cy={(i * 3571) % h} r={1.4 + (i % 3)} fill="#fff" opacity={0.3 + (i % 4) * 0.12} />)}</g>;
export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => <g><circle cx={x} cy={y} r={r * 4} fill="#E6ECF6" opacity={0.08} /><circle cx={x} cy={y} r={r * 2} fill="#E6ECF6" opacity={0.1} />
  <circle cx={x} cy={y} r={r} fill="#E6ECF6" /><circle cx={x + r * 0.3} cy={y - r * 0.15} r={r * 0.2} fill="#CBD3E2" /><circle cx={x - r * 0.35} cy={y + r * 0.3} r={r * 0.13} fill="#CBD3E2" /></g>;

// living room at night: window with the moon, standing lamp, armchair (drawn by Armchair), rug
export const Home: React.FC<{ G: number; t: number; lamp?: number }> = ({ G, t, lamp = 1 }) => <g>
  <defs><linearGradient id="hwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141C30" /><stop offset="1" stopColor="#222B44" /></linearGradient>
    <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1528" /><stop offset="1" stopColor="#2E4A78" /></linearGradient></defs>
  <rect x={-600} y={-600} width={2300} height={G + 600} fill="url(#hwall)" />
  {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-400 + i * 120} -600 V${G}`} stroke="#FFFFFF" strokeWidth={14} opacity={0.025} />)}
  <rect x={-600} y={G - 150} width={2300} height={18} fill="#2C3450" /><path d={`M-600 ${G - 132} H1700`} stroke={ink} strokeWidth={4} opacity={0.5} />
  <rect x={560} y={300} width={430} height={580} fill="url(#hsky)" /><Stars w={430} h={300} n={18} /><g transform="translate(560 300)"><Stars w={430} h={300} n={14} /></g>
  <Moon x={850} y={450} r={56} />
  <rect x={560} y={300} width={430} height={580} fill="none" stroke="#3A3046" strokeWidth={22} /><path d="M775 300 V880 M560 590 H990" stroke="#3A3046" strokeWidth={13} />
  <rect x={540} y={872} width={470} height={26} fill="#3A3046" stroke={ink} strokeWidth={4} />
  <path d={`M548 300 Q 600 590 556 ${G - 160} H520 V300 Z M1002 300 Q 950 590 994 ${G - 160} H1030 V300 Z`} fill="#3A4A6A" stroke={ink} strokeWidth={5} opacity={0.9} />
  <rect x={-600} y={G} width={2300} height={1200} fill="#2A2230" /><path d={`M-600 ${G} H1700`} stroke="#3E3246" strokeWidth={8} />
  {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${-500 + i * 260} ${G + 6} L${-700 + i * 300} ${G + 700}`} stroke="#000" strokeWidth={4} opacity={0.12} />)}
  <ellipse cx={560} cy={G + 90} rx={520} ry={70} fill="#3E2E3A" /><ellipse cx={560} cy={G + 90} rx={470} ry={56} fill="none" stroke="#A88A5A" strokeWidth={5} opacity={0.4} />
  {/* standing lamp */}
  <g><path d={`M150 ${G} V700`} stroke={ink} strokeWidth={10} /><ellipse cx={150} cy={G} rx={60} ry={12} fill={ink} />
    <path d="M70 700 H230 L200 610 H100 Z" fill="#E8C88A" stroke={ink} strokeWidth={6} strokeLinejoin="round" />
    <g transform="translate(150 690)"><Glow id="hlamp" r={760} c={SH.lamp} o={0.55 * lamp * (1 + 0.02 * sn(t * 0.2))} /></g></g>
</g>;

export const Armchair: React.FC<{ x: number; y: number; s?: number; front?: boolean }> = ({ x, y, s = 1, front }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  {!front && <><path d="M-150 -110 Q -170 -400 -60 -420 Q 40 -430 120 -400 Q 170 -380 160 -110 Z" fill="#3E5A4A" stroke={ink} strokeWidth={7} />
    <path d="M-90 -380 Q -20 -400 80 -385" fill="none" stroke="#2E463A" strokeWidth={6} />
    <path d="M-170 -100 H190 L180 -40 H-160 Z" fill="#4A6A58" stroke={ink} strokeWidth={7} />
    <path d="M-150 -40 V0 M170 -40 V0" stroke={ink} strokeWidth={12} strokeLinecap="round" /></>}
  {front && <><path d="M-196 -190 Q -210 -230 -170 -232 Q -130 -230 -134 -190 L-140 -40 H-190 Z" fill="#4A6A58" stroke={ink} strokeWidth={7} />
    <path d="M150 -190 Q 146 -230 186 -232 Q 226 -230 212 -190 L206 -40 H156 Z" fill="#456352" stroke={ink} strokeWidth={7} /></>}
</g>;

// snowy pine forest at night, 1944
const Pine: React.FC<{ x: number; y: number; h: number; c: string; snow?: number }> = ({ x, y, h, c, snow = 1 }) => { const w = h * 0.42;
  return <g transform={`translate(${x} ${y})`}><rect x={-h * 0.025} y={-h * 0.12} width={h * 0.05} height={h * 0.14} fill="#2A2420" />
    {[0, 1, 2, 3].map((i) => { const yy = -h * 0.1 - i * h * 0.22, ww = w * (1 - i * 0.2); return <g key={i}><path d={`M${-ww} ${yy} L0 ${yy - h * 0.34} L${ww} ${yy} Z`} fill={c} />
      {snow > 0 && <path d={`M${-ww * 0.75} ${yy - h * 0.05} Q ${-ww * 0.3} ${yy - h * 0.1} 0 ${yy - h * 0.2} Q ${ww * 0.35} ${yy - h * 0.09} ${ww * 0.8} ${yy - h * 0.04}`} fill="none" stroke="#E8EEF8" strokeWidth={h * 0.018} strokeLinecap="round" opacity={0.75 * snow} />}</g>; })}</g>; };
export const Snowfall: React.FC<{ t: number; n?: number; k?: number; o?: number }> = ({ t, n = 70, k = 1, o = 1 }) => <g opacity={o}>{Array.from({ length: n }).map((_, i) => {
  const sp = 0.9 + (i % 5) * 0.35, y = ((t * sp * 2.2 * k + i * 311) % 2300) - 250, x = ((i * 523) % 1500) - 200 + 30 * sn(t * 0.02 + i);
  return <circle key={i} cx={x} cy={y} r={2.5 + (i % 4) * 1.6} fill="#FFFFFF" opacity={0.45 + (i % 3) * 0.18} />; })}</g>;
export const Forest: React.FC<{ G: number; t: number; flare?: number; id: string }> = ({ G, t, flare = 0, id }) => <g>
  <defs><linearGradient id={`${id}fs`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081124" /><stop offset="0.7" stopColor="#1A2C4E" /><stop offset="1" stopColor="#34507E" /></linearGradient></defs>
  <rect x={-800} y={-800} width={2700} height={G + 900} fill={`url(#${id}fs)`} /><Stars w={1080} h={700} n={50} />
  <Moon x={820} y={300} r={50} />
  {flare > 0 && <g><circle cx={300} cy={260 + t * 0.6} r={900} fill="#F6F0D8" opacity={0.16 * flare} /><circle cx={300} cy={260 + t * 0.6} r={18} fill="#FFFBEA" opacity={flare} /></g>}
  <g opacity={0.55}>{Array.from({ length: 14 }).map((_, i) => <Pine key={i} x={-300 + i * 120} y={G - 240 + (i % 3) * 20} h={420 + (i % 4) * 60} c="#2E4468" snow={0.5} />)}</g>
  <rect x={-800} y={G - 330} width={2700} height={200} fill="#5A7096" opacity={0.25} />
  <g>{[[-120, 620], [60, 760], [930, 700], [1130, 640], [820, 560]].map(([x, h], i) => <Pine key={i} x={x} y={G - 60} h={h} c="#1B2A46" />)}</g>
  <path d={`M-800 ${G - 80} Q 200 ${G - 140} 600 ${G - 90} T 1900 ${G - 100} V${G + 1200} H-800 Z`} fill="#C9D6EA" />
  <path d={`M-800 ${G - 80} Q 200 ${G - 140} 600 ${G - 90} T 1900 ${G - 100}`} fill="none" stroke="#EEF3FA" strokeWidth={10} />
  {flare > 0 && <rect x={-800} y={G - 140} width={2700} height={1300} fill="#FFF6D8" opacity={0.12 * flare} />}
</g>;
// the foxhole: dark pit (draw before the men) and its snowy front lip (draw after them)
export const HoleBack: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => <g><ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="#121A2A" /><path d={`M${x - w} ${y} Q ${x} ${y - w * 0.32} ${x + w} ${y}`} fill="none" stroke="#9FB0CC" strokeWidth={10} /></g>;
export const HoleFront: React.FC<{ x: number; y: number; w: number; h?: number }> = ({ x, y, w, h = 700 }) => <g>
  <path d={`M${x - w * 4} ${y + h} V${y - 40} Q ${x - w * 1.6} ${y - 50} ${x - w} ${y - 20} Q ${x - w * 0.8} ${y + 10} ${x - w * 0.5} ${y + 24} Q ${x} ${y + 60} ${x + w * 0.5} ${y + 24} Q ${x + w * 0.8} ${y + 10} ${x + w} ${y - 20} Q ${x + w * 1.6} ${y - 50} ${x + w * 4} ${y - 40} V${y + h} Z`} fill="#C9D6EA" />
  <path d={`M${x - w} ${y - 20} Q ${x - w * 0.8} ${y + 10} ${x - w * 0.5} ${y + 24} Q ${x} ${y + 60} ${x + w * 0.5} ${y + 24} Q ${x + w * 0.8} ${y + 10} ${x + w} ${y - 20}`} fill="none" stroke="#EEF3FA" strokeWidth={8} />
  {[-0.9, -0.3, 0.4, 1.0].map((k, i) => <g key={i} transform={`translate(${x + k * w} ${y + 30 + (i % 2) * 14})`}><rect x={-60} y={-24} width={120} height={46} rx={20} fill="#8A8A6A" stroke={ink} strokeWidth={5} /><path d="M-30 -20 v40 M30 -20 v40" stroke={ink} strokeWidth={3} opacity={0.4} /><path d="M-60 -18 Q 0 -40 60 -18" fill="none" stroke="#EEF3FA" strokeWidth={9} /></g>)}
</g>;
// breath steam from a mouth at (x, y)
export const Breath: React.FC<{ x: number; y: number; t: number; ph?: number; dir?: number }> = ({ x, y, t, ph = 0, dir = 1 }) => { const q = ((t + ph * 40) % 90) / 90;
  return q > 0.6 ? null : <g opacity={0.5 * (1 - q / 0.6)}><circle cx={x + dir * q * 90} cy={y - q * 40} r={10 + q * 40} fill="#FFFFFF" /><circle cx={x + dir * q * 60} cy={y - q * 20} r={8 + q * 24} fill="#FFFFFF" /></g>; };

// montage sets
export const RainTrench: React.FC<{ G: number; t: number }> = ({ G, t }) => <g>
  <rect x={-800} y={-800} width={2700} height={3000} fill="#1C2434" />
  <path d={`M-800 ${G - 700} L 140 ${G - 760} L 200 ${G} H-800 Z`} fill="#3A3630" stroke={ink} strokeWidth={6} /><path d={`M1900 ${G - 700} L 940 ${G - 760} L 880 ${G} H1900 Z`} fill="#34302A" stroke={ink} strokeWidth={6} />
  {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-100 + i * 26} ${G - 700 + i * 70} H${180 - i * 3}`} stroke="#4A4438" strokeWidth={10} />)}
  <rect x={-800} y={G} width={2700} height={900} fill="#2A2620" /><ellipse cx={540} cy={G + 60} rx={300} ry={26} fill="#5A6A86" opacity={0.5} />
  <g stroke="#9FB2D4" strokeWidth={3} opacity={0.55}>{Array.from({ length: 70 }).map((_, i) => { const y = ((t * 26 + i * 271) % 2400) - 300, x = ((i * 619) % 1400) - 150; return <path key={i} d={`M${x} ${y} l -10 46`} />; })}</g>
</g>;
export const March: React.FC<{ G: number; t: number }> = ({ G, t }) => <g>
  <defs><linearGradient id="msk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4A6A" /><stop offset="1" stopColor="#9AA8BE" /></linearGradient></defs>
  <rect x={-800} y={-800} width={2700} height={3000} fill="url(#msk)" />
  <path d={`M-800 ${G - 260} Q 300 ${G - 330} 900 ${G - 270} T 1900 ${G - 280} V${G} H-800 Z`} fill="#6A7890" opacity={0.6} />
  <g opacity={0.5}>{Array.from({ length: 12 }).map((_, i) => { const x = 1300 - ((t * 1.2 + i * 130) % 1900); return <g key={i} transform={`translate(${x} ${G - 220})`}><circle cy={-120} r={22} fill="#2A3448" /><path d="M0 -98 V-30 M0 -30 l-14 30 M0 -30 l14 30" stroke="#2A3448" strokeWidth={12} strokeLinecap="round" /><path d="M-18 -136 Q 0 -160 18 -136 Z" fill="#2A3448" /></g>; })}</g>
  <path d={`M-800 ${G} Q 540 ${G - 60} 1900 ${G} V${G + 900} H-800 Z`} fill="#8E8A7A" /><path d={`M-800 ${G + 30} Q 540 ${G - 20} 1900 ${G + 30}`} fill="none" stroke="#6E6A5A" strokeWidth={14} strokeDasharray="60 40" strokeDashoffset={t * 3} />
</g>;
export const ShipDeck: React.FC<{ G: number; t: number }> = ({ G, t }) => <g>
  <defs><linearGradient id="ssk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E1A34" /><stop offset="0.8" stopColor="#3A5280" /><stop offset="1" stopColor="#E8B070" /></linearGradient></defs>
  <rect x={-800} y={-800} width={2700} height={G + 400} fill="url(#ssk)" /><Moon x={260} y={420} r={44} />
  <rect x={-800} y={G - 460} width={2700} height={700} fill="#1C2C4C" />
  <g stroke="#7A92C0" strokeWidth={4} opacity={0.5}>{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${((i * 337 + t * 0.8) % 1500) - 200} ${G - 420 + (i % 8) * 50} h${60 + (i % 3) * 40}`} />)}</g>
  <rect x={-800} y={G - 170} width={2700} height={16} fill="#6A6A72" stroke={ink} strokeWidth={4} /><rect x={-800} y={G - 90} width={2700} height={12} fill="#6A6A72" />
  {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-200 + i * 140} y={G - 170} width={12} height={170} fill="#5A5A62" />)}
  <rect x={-800} y={G} width={2700} height={900} fill="#4A4C54" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-800 ${G + 30 + i * 60} H1900`} stroke="#3A3C44" strokeWidth={4} />)}
</g>;
// a front porch in 1945, overcast day
export const Porch: React.FC<{ G: number; t: number }> = ({ G }) => <g>
  <rect x={-800} y={-800} width={2700} height={3000} fill="#B8C4D2" />
  <rect x={-200} y={-200} width={1500} height={G + 200} fill="#E4D8C0" />{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M-200 ${-200 + i * 64} H1300`} stroke="#C8B89A" strokeWidth={5} />)}
  <rect x={600} y={G - 860} width={330} height={860} fill="#4E5E72" stroke={ink} strokeWidth={8} /><rect x={640} y={G - 820} width={250} height={300} fill="#3E4C5E" stroke={ink} strokeWidth={5} />
  <rect x={640} y={G - 480} width={250} height={420} fill="#46566A" stroke={ink} strokeWidth={5} /><circle cx={880} cy={G - 420} r={14} fill="#D9A23A" stroke={ink} strokeWidth={4} />
  <rect x={60} y={G - 820} width={380} height={420} fill="#9AB0C6" stroke={ink} strokeWidth={8} /><path d={`M250 ${G - 820} V${G - 400} M60 ${G - 610} H440`} stroke="#E4D8C0" strokeWidth={10} />
  <rect x={-800} y={G} width={2700} height={50} fill="#A08A6A" stroke={ink} strokeWidth={5} /><rect x={-800} y={G + 50} width={2700} height={60} fill="#8A765A" stroke={ink} strokeWidth={5} /><rect x={-800} y={G + 110} width={2700} height={900} fill="#7A8A6A" />
  {[-60, 1180].map((x) => <rect key={x} x={x} y={-200} width={44} height={G + 200} fill="#F2EADA" stroke={ink} strokeWidth={6} />)}
</g>;
export const Flash: React.FC<{ k: number }> = ({ k }) => k <= 0 ? null : <rect x={-2000} y={-2000} width={6000} height={6000} fill="#FFFFFF" opacity={k} />;
