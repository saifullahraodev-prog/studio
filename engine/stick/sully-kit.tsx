// Stickbelievable Short #26 kit: US Airways Flight 1549 (New York, 15 January 2009), "208 seconds".
// Playbook 2d: ONE accent colour (ACC red) is used only for the counter, the tower's runway arrow and the "?" ending.
// Everything else stays in calm greys, navy and winter blue. No airline logos or real livery: a generic white jet with a navy stripe.
import React from "react";
import { INK } from "./char";
import { Tx } from "./saccharin-kit";
import { fontFamily } from "../shipguy/scenes";

const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rnd = (x: number) => { const s = sn(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const mixC = (a: string, b: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
export const ACC = "#E0392B", ACC_D = "#9E2018", NAVY = "#24375A", NAVY_D = "#18253E", JETW = "#F2F3F0", JETW_D = "#C9CDD0",
  STEEL = "#8E969E", STEEL_D = "#5A6168", WINTER = "#A9BCCB", RIVER = "#5E7E8E", RIVER_D = "#3A5462", AMBER = "#F2B13A", VEST = "#F2C230";

// ---------- the counter (2d.2): a dark rounded panel with big red digits and a small label; origin = panel centre ----------
export const Counter: React.FC<{ v: number | string; label: string; s?: number; pulse?: number; k?: number; c?: string }> = ({ v, label, s = 1, pulse = 0, k = 1, c = ACC }) => k <= 0 ? null :
  <g transform={`scale(${s * (0.6 + 0.4 * k) * (1 + 0.08 * pulse)})`} opacity={k}>
    <rect x={-150} y={-88} width={300} height={176} rx={34} fill="#141A24" stroke={INK} strokeWidth={8} />
    <rect x={-138} y={-76} width={276} height={118} rx={24} fill="#1E2632" />
    <text x={0} y={String(v).length > 3 ? 12 : 22} fontFamily={fontFamily} fontWeight={700} fontSize={String(v).length > 3 ? 70 : 108} textAnchor="middle" fill={c} stroke="#141A24" strokeWidth={6} paintOrder="stroke fill">{v}</text>
    <text x={0} y={72} fontFamily={fontFamily} fontWeight={700} fontSize={28} textAnchor="middle" fill="#E8ECEF" letterSpacing={4}>{label}</text>
    <circle cx={118} cy={-60} r={9} fill={c} opacity={0.4 + 0.6 * pulse} />
  </g>;

// ---------- skies + city ----------
export const WinterSky: React.FC<{ id: string; dim?: number }> = ({ id, dim = 0 }) => <g>
  <defs><linearGradient id={`${id}-w`} x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stopColor={mixC("#5E93C6", "#2A3446", dim)} /><stop offset="0.7" stopColor={mixC("#B4D0E6", "#3E4A5C", dim)} /><stop offset="1" stopColor={mixC("#E6EEF2", "#4A5464", dim)} /></linearGradient></defs>
  <rect x={-900} y={-900} width={2900} height={3800} fill={`url(#${id}-w)`} />
</g>;
// a generic Manhattan-like row of towers (no real landmark); y = ground line
export const Skyline: React.FC<{ y: number; s?: number; c?: string; win?: number; seed?: number; x0?: number; x1?: number }> = ({ y, s = 1, c = "#7E8C9A", win = 0.5, seed = 1, x0 = -500, x1 = 1600 }) => {
  const out: React.ReactNode[] = []; let x = x0, i = 0;
  while (x < x1) { const w = (60 + rnd(i * 2.3 + seed) * 90) * s, h = (180 + rnd(i * 3.7 + seed) ** 2 * 620) * s, top = rnd(i * 5.1 + seed);
    out.push(<g key={i}>
      <path d={top > 0.75 ? `M${x} ${y} V ${y - h} L ${x + w / 2} ${y - h - 40 * s} L ${x + w} ${y - h} V ${y} Z` : `M${x} ${y} V ${y - h} H ${x + w} V ${y} Z`} fill={mixC(c, "#5E6A78", rnd(i * 7.7 + seed) * 0.5)} stroke={INK} strokeWidth={3 * s} strokeLinejoin="round" />
      {win > 0 && Array.from({ length: Math.floor(h / (34 * s)) }).map((_, r) => <path key={r} d={`M${x + 10 * s} ${y - h + 20 * s + r * 34 * s} H ${x + w - 10 * s}`} stroke="#E8EEF2" strokeWidth={5 * s} strokeDasharray={`${8 * s} ${9 * s}`} opacity={win * 0.55} />)}
    </g>);
    x += w + 4 * s; i++; }
  return <g>{out}</g>;
};
const crest = (x0: number, x1: number, y: number, t: number, amp: number, ph = 0) => {
  let d = `M${x0} ${y}`; for (let x = x0; x <= x1; x += 40) d += ` L ${x} ${(y + amp * sn(x * 0.012 + t * 0.09 + ph) + amp * 0.5 * sn(x * 0.031 - t * 0.13 + ph * 2)).toFixed(1)}`; return d; };
// the cold grey-green Hudson from the waterline y down; drifting ice-light streaks
export const River: React.FC<{ id: string; y: number; t: number; dim?: number }> = ({ id, y, t, dim = 0 }) => <g>
  <defs><linearGradient id={`${id}-r`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mixC("#8FA6AE", "#3A4654", dim)} /><stop offset="1" stopColor={mixC(RIVER_D, "#1A2430", dim)} /></linearGradient></defs>
  <rect x={-900} y={y} width={2900} height={2600} fill={`url(#${id}-r)`} />
  {Array.from({ length: 9 }).map((_, i) => <path key={i} d={crest(-900, 2000, y + 30 + i * i * 20, t * (0.5 + i * 0.1), 3 + i * 1.6, i * 1.7)} fill="none" stroke="#DCE7EA" strokeWidth={2 + i * 0.6} opacity={0.28 + i * 0.03} />)}
</g>;
export const RiverFront: React.FC<{ y: number; t: number; x0?: number; x1?: number; amp?: number; h?: number }> = ({ y, t, x0 = -900, x1 = 2000, amp = 9, h = 900 }) => {
  const d = crest(x0, x1, y, t, amp); return <g><path d={`${d} L ${x1} ${y + h} L ${x0} ${y + h} Z`} fill={RIVER} opacity={0.95} /><path d={d} fill="none" stroke="#E6EEF0" strokeWidth={5} strokeLinecap="round" opacity={0.85} /></g>; };

// ---------- the jet: an A320-shaped airliner, side view facing right (origin = centre of the fuselage). Real proportions (about 9:1),
// rounded nose with the cockpit windows, upswept tail cone, tall swept fin, slim swept wing with a wingtip fence, a CFM-style engine
// hanging forward of the wing on a pylon, belly fairing, doors. No airline livery. smoke/fire = engine; doors = exits open. ----------
let JID = 0;
export const Jet: React.FC<{ s?: number; t?: number; smoke?: number; fire?: number; doors?: number; dim?: number; id?: string; noWing?: boolean }> = ({ s = 1, t = 0, smoke = 0, fire = 0, doors = 0, dim = 0, id, noWing }) => {
  const gid = id ?? `jet${(JID = (JID + 1) % 1000)}`;
  const d = (c: string) => mixC(c, "#5E666E", dim * 0.6);
  const body = "M482 6 C 480 -22 452 -46 380 -50 L -300 -50 C -380 -50 -448 -40 -484 -22 L -488 -12 C -440 -2 -300 30 -180 50 L 380 50 C 440 48 478 30 482 6 Z";
  return <g transform={`scale(${s})`}>
    <defs><linearGradient id={`${gid}-f`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={d("#FFFFFF")} /><stop offset="0.45" stopColor={d("#F1F2EF")} /><stop offset="1" stopColor={d("#BFC4C8")} /></linearGradient>
      <linearGradient id={`${gid}-n`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={d("#E9ECEE")} /><stop offset="1" stopColor={d("#9AA1A8")} /></linearGradient>
      <linearGradient id={`${gid}-t`} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor={d("#2E4670")} /><stop offset="1" stopColor={d("#1A2A48")} /></linearGradient></defs>
    {/* horizontal stabiliser (far side peeks above), fin */}
    <path d="M-392 -14 L -470 -34 L -492 -28 L -446 2 Z" fill={d("#C9CDD0")} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-296 -50 L -404 -238 L -452 -240 L -474 -30 Z" fill={`url(#${gid}-t)`} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-410 -226 L -446 -228 L -462 -60" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.25} />
    <path d="M-330 -84 Q -380 -150 -400 -210" fill="none" stroke="#E8ECEF" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
    {/* fuselage */}
    <path d={body} fill={`url(#${gid}-f)`} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-300 -40 L 370 -40" stroke="#FFFFFF" strokeWidth={5} opacity={0.7} strokeLinecap="round" />
    <path d="M-440 2 L 470 2" stroke={d("#2E4670")} strokeWidth={7} opacity={0.9} />
    <path d="M-150 46 Q 10 72 190 46" fill={d("#C9CDD0")} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={-282 + i * 26} y={-27} width={12} height={17} rx={6} fill={d("#2A3546")} />)}
    <path d="M404 -30 L 444 -30 Q 458 -24 464 -12 L 410 -12 Z" fill={d("#1E2838")} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M424 -30 L 426 -12 M444 -30 L 446 -12" stroke={d("#C9CDD0")} strokeWidth={3} />
    {/* doors: front, two over-wing exits, rear */}
    <rect x={354} y={-40} width={26} height={74} rx={8} fill={doors > 0 ? "#141A22" : "none"} stroke={d("#7E868E")} strokeWidth={4} />
    <rect x={-12} y={-32} width={18} height={30} rx={5} fill={doors > 0 ? "#141A22" : "none"} stroke={d("#7E868E")} strokeWidth={3} />
    <rect x={18} y={-32} width={18} height={30} rx={5} fill={doors > 0 ? "#141A22" : "none"} stroke={d("#7E868E")} strokeWidth={3} />
    <rect x={-302} y={-40} width={24} height={70} rx={8} fill="none" stroke={d("#7E868E")} strokeWidth={4} />
    {!noWing && <g>
    {/* wing (slim, swept) with a wingtip fence */}
    <path d="M150 40 L -110 46 L -236 68 L -206 74 L 170 52 Z" fill={d("#D9DDE0")} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-238 50 L -232 96 L -222 94 L -226 52 Z" fill={d("#C9CDD0")} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {/* pylon + engine */}
    <path d="M118 48 L 176 50 L 196 70 L 130 72 Z" fill={d("#C9CDD0")} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <g transform="translate(0 0)">
      <path d="M96 72 L 238 68 Q 264 68 266 100 Q 264 132 238 132 L 96 128 Q 80 100 96 72 Z" fill={`url(#${gid}-n)`} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M104 80 L 236 76" stroke="#FFFFFF" strokeWidth={5} opacity={0.65} strokeLinecap="round" />
      <ellipse cx={264} cy={100} rx={9} ry={30} fill="#20262E" stroke={INK} strokeWidth={5} />
      <path d="M96 84 Q 70 100 96 118" fill={d("#7E868E")} stroke={INK} strokeWidth={5} />
    </g>
    </g>}
    {smoke > 0 && Array.from({ length: 8 }).map((_, i) => { const q = (t * 0.04 + i / 8) % 1; return <circle key={i} cx={80 - 340 * q} cy={100 - 50 * q + 10 * sn(i * 2 + t * 0.2)} r={(18 + 56 * q) * smoke} fill="#6E7278" opacity={smoke * (1 - q) * 0.7} />; })}
    {fire > 0 && <path d={`M96 100 Q 60 ${88 + 8 * sn(t * 1.3)} 40 100 Q 60 ${112 - 8 * sn(t * 1.7)} 96 100 Z`} fill={AMBER} opacity={fire} />}
  </g>;
};
// small top-down jet icon for the map (pointing up)
export const JetIcon: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M0 -80 C 10 -80 12 -60 12 -40 L 12 -14 L 76 16 L 76 30 L 12 14 L 10 56 L 30 70 L 30 80 L 0 74 L -30 80 L -30 70 L -10 56 L -12 14 L -76 30 L -76 16 L -12 -14 L -12 -40 C -12 -60 -10 -80 0 -80 Z" fill={JETW} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
</g>;
// a goose in flight (origin = body), flap phase ph
// the body rises on each downstroke and sinks on the upstroke, the neck reaches forward: a flying goose, not a sliding cut-out
export const Goose: React.FC<{ s?: number; ph: number }> = ({ s = 1, ph }) => { const w = 30 * sn(ph); return <g transform={`scale(${s}) translate(0 ${-7 * Math.cos(ph)}) rotate(${-3 * Math.cos(ph)})`}>
  <path d={`M-20 -4 Q -40 ${-40 - w} -76 ${-70 - w * 1.6} Q -20 ${-40 - w * 0.5} 16 -6 Z`} fill="#5A5048" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <ellipse cx={0} cy={0} rx={44} ry={16} fill="#8A7E70" stroke={INK} strokeWidth={5} />
  <path d="M36 -4 Q 70 -16 86 -12" fill="none" stroke="#1E1E1E" strokeWidth={10} strokeLinecap="round" /><circle cx={88} cy={-12} r={9} fill="#1E1E1E" />
  <path d="M84 -10 L 76 -6" stroke="#F3F0E6" strokeWidth={4} />
  <path d={`M-14 -2 Q -10 ${-44 + w} -30 ${-80 + w * 1.8} Q 20 ${-50 + w} 24 -4 Z`} fill="#7A6E62" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  <path d="M-44 2 L -60 8" stroke="#F3F0E6" strokeWidth={8} strokeLinecap="round" />
</g>; };
export const Feather: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <path d="M0 -24 Q 12 0 0 24 Q -12 0 0 -24 Z" fill="#B8AE9E" stroke={INK} strokeWidth={3} /><path d="M0 -20 V 26" stroke="#6E6258" strokeWidth={2} /></g>;

// ---------- the cockpit, seen from the captain's seat: windscreen (sky + city below, tilt), glare shield, screens, two N1 dials
// (n1 = 1 spinning, 0 dead), amber warnings flashing; origin = canvas ----------
export const Cockpit: React.FC<{ id: string; t: number; n1?: number; warn?: number; bank?: number; dim?: number; river?: number }> = ({ id, t, n1 = 1, warn = 0, bank = 0, dim = 0, river = 0 }) => <g>
  <g transform={`rotate(${bank} 540 700)`}>
    <WinterSky id={id} dim={dim} />
    <g opacity={1 - 0.4 * dim}><Skyline y={1060} s={0.5} c="#8E9CAA" win={0.4} seed={3} />
      {river > 0 && <path d="M620 1060 C 700 1000 900 960 1500 940 L 1500 1120 L 600 1120 Z" fill="#7E98A4" opacity={river} />}
      <rect x={-600} y={1060} width={2300} height={600} fill="#6E7A84" /></g>
  </g>
  {/* window frame */}
  <path d="M-400 -400 H 1480 V 300 L 1180 280 L 1000 380 L 80 380 L -100 280 L -400 300 Z" fill="#3A4250" />
  <path d="M-100 280 L 80 380 L 80 980 L -400 1000 V 300 Z" fill="#2E3542" />
  <path d="M1180 280 L 1000 380 L 1000 980 L 1480 1000 V 300 Z" fill="#2E3542" />
  <path d="M520 380 L 560 380 L 560 980 L 520 980 Z" fill="#3A4250" stroke={INK} strokeWidth={6} />
  <path d="M80 380 H 1000 M80 380 V 980 M1000 380 V 980" fill="none" stroke={INK} strokeWidth={10} />
  {/* glare shield + panel */}
  <path d="M-400 960 Q 540 900 1480 960 L 1480 1120 L -400 1120 Z" fill="#2A3038" stroke={INK} strokeWidth={8} />
  <rect x={-400} y={1100} width={1880} height={1300} fill="#3E4652" />
  {[[150, 1180], [430, 1180], [650, 1180], [930, 1180]].map(([x, y], i) => <g key={i}>
    <rect x={x - 110} y={y} width={220} height={210} rx={16} fill="#10161E" stroke={INK} strokeWidth={7} />
    <rect x={x - 96} y={y + 14} width={192} height={182} rx={10} fill={i % 2 ? "#1A2A3E" : "#1E3A4E"} />
    {i === 0 && <g><rect x={x - 96} y={y + 14} width={192} height={91} fill="#4A7AB0" /><rect x={x - 96} y={y + 105} width={192} height={91} fill="#8A6A44" /><path d={`M${x - 60} ${y + 105} H ${x + 60}`} stroke={AMBER} strokeWidth={6} /></g>}
    {i === 3 && warn > 0 && <g><text x={x} y={y + 60} fontFamily={fontFamily} fontWeight={700} fontSize={22} textAnchor="middle" fill={AMBER} opacity={Math.cos(t * 0.9) > -0.6 ? 1 : 0.4}>ENG DUAL</text>
      <text x={x} y={y + 88} fontFamily={fontFamily} fontWeight={700} fontSize={22} textAnchor="middle" fill={AMBER} opacity={Math.cos(t * 0.9) > -0.6 ? 1 : 0.4}>FAILURE</text></g>}
    {i === 3 && warn <= 0 && Array.from({ length: 4 }).map((_, r) => <path key={r} d={`M${x - 80} ${y + 46 + r * 36} H ${x + 40 * (r % 2 ? 1 : 0.3)}`} stroke={r < 2 && warn > 0 ? AMBER : "#9AD0A8"} strokeWidth={8} opacity={r < 2 && warn > 0 ? 0.4 + 0.6 * (Math.cos(t * 0.9) > 0 ? 1 : 0) : 0.8} />)}
  </g>)}
  {/* two engine dials (the story's object): needle angle from n1 */}
  {[430, 650].map((x, i) => { const a = (-200 + 240 * n1 + 4 * sn(t * 0.6 + i) * n1) * Math.PI / 180; return <g key={i} transform={`translate(${x} 1285)`}>
    <circle r={72} fill="#0E141A" stroke="#E8ECEF" strokeWidth={4} />
    <path d="M-58 22 A 62 62 0 1 1 50 -36" fill="none" stroke="#5AB070" strokeWidth={8} />
    <path d={`M0 0 L ${58 * cs(a)} ${58 * sn(a)}`} stroke="#F4F4F0" strokeWidth={8} strokeLinecap="round" />
    <circle r={10} fill="#F4F4F0" />
    <text y={52} fontFamily={fontFamily} fontWeight={700} fontSize={24} textAnchor="middle" fill="#E8ECEF">{`ENG ${i + 1}`}</text></g>; })}
  {/* master caution lights (amber, not the accent red) */}
  {[300, 780].map((x, i) => <g key={i} transform={`translate(${x} 1030)`}><rect x={-60} y={-30} width={120} height={60} rx={12} fill={warn > 0 && Math.cos(t * 0.9) > 0 ? AMBER : "#5A4A2A"} stroke={INK} strokeWidth={6} />
    <text y={10} fontFamily={fontFamily} fontWeight={700} fontSize={22} textAnchor="middle" fill="#1E1E1E">CAUTION</text></g>)}
  <rect x={-400} y={1440} width={1880} height={980} fill="#343B46" />
</g>;
// thrust levers (two handles on a pedestal); origin = pedestal top centre; k = 0 forward .. 1 back
export const Throttle: React.FC<{ s?: number; k?: number }> = ({ s = 1, k = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-120 0 L 120 0 L 150 400 L -150 400 Z" fill="#2A3038" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-80 30 V 300 M80 30 V 300" stroke="#141A20" strokeWidth={14} strokeLinecap="round" />
  {[-80, 80].map((x, i) => { const y = 60 + 180 * k; return <g key={i}><path d={`M${x} ${y + 80} L ${x} ${y}`} stroke="#9AA2AA" strokeWidth={16} strokeLinecap="round" />
    <rect x={x - 40} y={y - 34} width={80} height={44} rx={16} fill="#D6DADE" stroke={INK} strokeWidth={6} /></g>; })}
</g>;
// side-stick (grip on a little base); origin = top of the grip
export const SideStick: React.FC<{ s?: number; tilt?: number }> = ({ s = 1, tilt = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-90 300 L 90 300 L 70 220 L -70 220 Z" fill="#2A3038" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <g transform={`rotate(${tilt} 0 230)`}><path d="M-34 230 L -30 40 Q -32 -10 0 -12 Q 34 -10 30 40 L 34 230 Z" fill="#1E242C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-10} y={10} width={20} height={26} rx={6} fill={STEEL} /></g>
</g>;

// ---------- the airliner cabin, looking down the aisle (vanishing point vx,vy); seats drawn in rows that the passengers sit behind ----------
export const CabinBack: React.FC<{ t: number; dim?: number; lights?: number }> = ({ dim = 0, lights = 1 }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill={mixC("#D9D8D0", "#3A4250", dim)} />
  <path d="M-400 -400 L 380 700 L 700 700 L 1480 -400 Z" fill={mixC("#ECEBE4", "#4A5262", dim)} />
  <path d="M-400 2320 L 380 1060 L 700 1060 L 1480 2320 Z" fill={mixC("#6E7480", "#262C36", dim)} />
  <rect x={380} y={700} width={320} height={360} fill={mixC("#C9C8C0", "#30384A", dim)} stroke={INK} strokeWidth={6} />
  {/* overhead bins + windows on both walls */}
  {Array.from({ length: 5 }).map((_, i) => { const k = 1 - i / 5, xl = 380 - 700 * k, xr = 700 + 700 * k, y0 = 700 - 700 * k, h = 160 * k;
    return <g key={i}>
      <path d={`M${xl} ${y0 + h * 0.2} L ${380 - 560 * (k - 0.2)} ${700 - 560 * (k - 0.2) + h * 0.16}`} stroke={INK} strokeWidth={4} opacity={0.4} />
      <rect x={xl + 30 * k} y={y0 + 420 * k} width={60 * k} height={90 * k} rx={24 * k} fill={mixC("#A8C0D4", "#1E2838", dim)} stroke={INK} strokeWidth={4} />
      <rect x={xr - 90 * k} y={y0 + 420 * k} width={60 * k} height={90 * k} rx={24 * k} fill={mixC("#A8C0D4", "#1E2838", dim)} stroke={INK} strokeWidth={4} />
    </g>; })}
  <path d="M380 700 L 700 700" stroke="#FFF6D8" strokeWidth={10} opacity={0.6 * lights} />
</g>;
// one row of seat backs across the frame at height y (scale s, aisle gap in the middle)
export const SeatRow: React.FC<{ y: number; s: number; c?: string; dim?: number }> = ({ y, s, c = NAVY, dim = 0 }) => <g>
  {[-1, 1].map((side) => [0, 1, 2].map((j) => { const x = 540 + side * (150 + j * 230) * s; return <g key={`${side}${j}`} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-100 200 L -100 -60 Q -100 -130 -40 -134 L 40 -134 Q 100 -130 100 -60 L 100 200 Z" fill={mixC(c, "#101824", dim)} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-70} y={-120} width={140} height={46} rx={14} fill={mixC("#E8E6DE", "#5A6270", dim)} />
  </g>; }))}
</g>;

// ---------- the control tower (origin = base) with radio rings (k) ----------
export const ATCTower: React.FC<{ s?: number; t?: number; k?: number }> = ({ s = 1, t = 0, k = 0 }) => <g transform={`scale(${s})`}>
  <path d="M-60 0 L -44 -560 L 44 -560 L 60 0 Z" fill="#C9C6BC" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-150 -560 L 150 -560 L 120 -680 L -120 -680 Z" fill="#9AA6AE" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-130 -600 H 130 L 116 -660 H -116 Z" fill="#3A5068" stroke={INK} strokeWidth={6} />
  <path d="M-130 -680 L 130 -680 L 100 -720 L -100 -720 Z" fill="#7E8890" stroke={INK} strokeWidth={7} />
  <path d="M0 -720 V -800" stroke={INK} strokeWidth={8} /><circle cy={-806} r={10} fill={AMBER} stroke={INK} strokeWidth={4} />
  {k > 0 && [0, 1, 2].map((i) => { const q = (t * 0.05 + i / 3) % 1; return <path key={i} d={`M${60 + 160 * q} -${900 + 60 * q} A ${120 + 160 * q} ${120 + 160 * q} 0 0 1 ${60 + 160 * q} -${700 - 60 * q}`} fill="none" stroke="#E8ECEF" strokeWidth={8} opacity={k * (1 - q)} strokeLinecap="round" />; })}
</g>;
// curved arrow (the accent red) from (x0,y0) bending to (x1,y1); k = how much is drawn
export const Arrow: React.FC<{ x0: number; y0: number; cx: number; cy: number; x1: number; y1: number; k: number; w?: number; c?: string }> = ({ x0, y0, cx, cy, x1, y1, k, w = 30, c = ACC }) => {
  if (k <= 0) return null; const L = 1400, q = clamp(k);
  const px = (1 - q) ** 2 * x0 + 2 * (1 - q) * q * cx + q * q * x1, py = (1 - q) ** 2 * y0 + 2 * (1 - q) * q * cy + q * q * y1;
  const tx = 2 * (1 - q) * (cx - x0) + 2 * q * (x1 - cx), ty = 2 * (1 - q) * (cy - y0) + 2 * q * (y1 - cy), a = Math.atan2(ty, tx) * 180 / Math.PI;
  return <g><path d={`M${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke={INK} strokeWidth={w + 14} strokeDasharray={`${L * q} ${L}`} strokeLinecap="round" />
    <path d={`M${x0} ${y0} Q ${cx} ${cy} ${x1} ${y1}`} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${L * q} ${L}`} strokeLinecap="round" />
    <g transform={`translate(${px} ${py}) rotate(${a})`}><path d={`M${w * 1.6} 0 L ${-w} ${-w * 1.5} L ${-w} ${w * 1.5} Z`} fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g></g>;
};
// a runway strip seen from above at an angle (origin = centre)
export const Runway: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-60} y={-320} width={120} height={640} rx={8} fill="#4A4E54" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-5} y={-290 + i * 76} width={10} height={40} fill="#F4F4F0" />)}
</g>;
// the top-down map for the choice (shot 7): city blocks, the river on the right, the airport far left (origin = canvas)
export const ChoiceMap: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#9AA29A" />
  {Array.from({ length: 70 }).map((_, i) => { const x = -300 + (i % 10) * 120, y = 300 + Math.floor(i / 10) * 230; return <rect key={i} x={x} y={y} width={96} height={196} rx={8} fill={mixC("#C9C6BC", "#8E949A", rnd(i * 1.3))} stroke={INK} strokeWidth={3} opacity={x > 760 ? 0 : 1} />; })}
  <path d="M760 -400 C 820 400 700 1200 800 2400 L 1600 2400 L 1600 -400 Z" fill="#6E8C9A" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${880 + i * 50} ${-300 + ((t * 2 + i * 300) % 2600)} v 60`} stroke="#DCE7EA" strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}
  <g transform="translate(60 520)"><rect x={-260} y={-200} width={420} height={420} rx={30} fill="#B8BCA8" stroke={INK} strokeWidth={5} /><Runway s={0.55} rot={-35} /><Runway s={0.45} rot={55} /></g>
</g>;

// ---------- a rescue ferry, side view facing left (origin = waterline centre) ----------
export const Ferry: React.FC<{ s?: number; t?: number; flip?: boolean }> = ({ s = 1, t = 0, flip }) => <g transform={`scale(${flip ? -s : s} ${s}) rotate(${1.5 * sn(t * 0.07)})`}>
  <path d="M-380 -10 L 360 -10 L 330 70 L -330 70 Z" fill="#2E4A6E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-380 -10 L 360 -10 L 350 -50 L -370 -50 Z" fill="#F2F3F0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-260 -50 L -240 -190 L 240 -190 L 260 -50 Z" fill="#F2F3F0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-220 + i * 56} y={-160} width={38} height={46} rx={8} fill="#3A5068" />)}
  <path d="M-120 -190 L -110 -250 L 110 -250 L 120 -190 Z" fill="#E8E6DE" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={-80} y={-238} width={160} height={30} rx={6} fill="#3A5068" />
  <path d="M-360 -30 H 340" stroke={AMBER} strokeWidth={6} />
</g>;
// a grey wool blanket draped as a cape (drawn over a figure's shoulders); origin = neck
export const Blanket: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-70 10 Q 0 -20 70 10 L 90 200 Q 0 220 -90 200 Z" fill="#8A8E94" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-60 40 L 70 40 M-70 90 L 80 90" stroke="#6E7278" strokeWidth={5} opacity={0.6} />
</g>;
// life vest (yellow, worn over the chest; origin = neck)
export const Vest: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-46 0 Q -60 50 -40 110 L -8 110 L -8 10 Z M46 0 Q 60 50 40 110 L 8 110 L 8 10 Z" fill={VEST} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
</g>;
// the restart checklist binder (origin = centre), open pages flip with k
export const Checklist: React.FC<{ s?: number; k?: number }> = ({ s = 1, k = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-150} y={-110} width={300} height={220} rx={14} fill="#2E3A4C" stroke={INK} strokeWidth={7} />
  <rect x={-138} y={-98} width={134} height={196} rx={6} fill="#F4F1E6" /><rect x={4} y={-98} width={134} height={196} rx={6} fill="#F4F1E6" />
  {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-124 ${-74 + i * 30} H ${-30 - 30 * ((i * 7) % 3)}`} stroke="#5E646C" strokeWidth={6} strokeLinecap="round" />)}
  {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M18 ${-74 + i * 30} H ${110 - 26 * ((i * 5) % 3)}`} stroke="#5E646C" strokeWidth={6} strokeLinecap="round" />)}
  <text x={-70} y={-82} fontFamily={fontFamily} fontWeight={700} fontSize={16} textAnchor="middle" fill={NAVY}>ENG RESTART</text>
  {k > 0 && k < 1 && <path d={`M4 -98 Q ${4 - 140 * k} -110 ${4 - 134 * sn(k * Math.PI) * 1} 98`} fill="#E8E4D6" stroke={INK} strokeWidth={3} />}
</g>;
// a round button with a label (pressed 0..1)
export const BigButton: React.FC<{ s?: number; label: string; press?: number; c?: string }> = ({ s = 1, label, press = 0, c = "#3E4652" }) => <g transform={`scale(${s})`}>
  <rect x={-150} y={-60} width={300} height={130} rx={22} fill="#1E242C" stroke={INK} strokeWidth={7} />
  <rect x={-130} y={-46 + 10 * press} width={260} height={90} rx={18} fill={c} stroke="#E8ECEF" strokeWidth={4} />
  <text x={0} y={14 + 10 * press} fontFamily={fontFamily} fontWeight={700} fontSize={40} textAnchor="middle" fill="#E8ECEF">{label}</text>
</g>;
// flight simulator box on legs (shot 13); origin = floor centre
export const Simulator: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s}) rotate(${2 * sn(t * 0.06)} 0 -300)`}>
  {[-180, 180].map((x) => <path key={x} d={`M${x} 0 L ${x * 0.5} -200`} stroke={STEEL_D} strokeWidth={24} strokeLinecap="round" />)}
  <path d="M-240 -200 L 240 -200 L 270 -560 Q 0 -660 -270 -560 Z" fill="#E8E6DE" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-170 -470 Q 0 -540 170 -470 L 160 -330 L -160 -330 Z" fill="#3A5068" stroke={INK} strokeWidth={6} />
  <path d="M-150 -340 Q -40 -400 60 -360 Q 120 -340 160 -346" fill="none" stroke="#8EA6BC" strokeWidth={10} opacity={0.6} />
  <text y={-250} fontFamily={fontFamily} fontWeight={700} fontSize={36} textAnchor="middle" fill={NAVY}>SIMULATOR</text>
</g>;
// clipboard with a heading and ticked lines (origin = centre)
export const Clipboard: React.FC<{ s?: number; title: string; n?: number; k?: number }> = ({ s = 1, title, n = 5, k = 1 }) => <g transform={`scale(${s})`}>
  <rect x={-170} y={-230} width={340} height={460} rx={20} fill="#B98E5E" stroke={INK} strokeWidth={8} />
  <rect x={-146} y={-190} width={292} height={400} rx={8} fill="#F6F3EA" stroke={INK} strokeWidth={4} />
  <rect x={-60} y={-250} width={120} height={50} rx={12} fill={STEEL} stroke={INK} strokeWidth={6} />
  <Tx x={0} y={-110} size={96} w={280} c="#C0392B">{title}</Tx>
  <Tx x={0} y={-74} size={20} w={280} c="#5E646C">SAFETY RECOMMENDATIONS</Tx>
  {Array.from({ length: n }).map((_, i) => <g key={i} opacity={clamp(k * n - i)}><path d={`M-110 ${-30 + i * 46} l 14 16 l 26 -30`} fill="none" stroke="#3A8A4A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M-50 ${-20 + i * 46} H ${100 - 40 * ((i * 3) % 2)}`} stroke="#7E848C" strokeWidth={8} strokeLinecap="round" /></g>)}
</g>;
// cinema screen + clapperboard (shot 14); the screen shows children (a picture node)
export const Cinema: React.FC<{ t: number; children?: React.ReactNode; dim?: number }> = ({ t, children, dim = 0.6 }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#141820" />
  <rect x={40} y={560} width={1000} height={620} rx={10} fill="#E8ECEF" stroke={INK} strokeWidth={10} />
  <svg x={56} y={576} width={968} height={588} viewBox="0 0 1080 656" preserveAspectRatio="xMidYMid slice">{children}</svg>
  <path d="M40 1180 L -400 1600 M1040 1180 L 1480 1600" stroke="#2A3040" strokeWidth={8} />
  {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 6 }).map((__, c) => <ellipse key={`${r}${c}`} cx={60 + c * 200 + (r % 2) * 100} cy={1640 + r * 150} rx={80} ry={90} fill="#0A0C12" stroke="#2A3040" strokeWidth={4} />))}
  <path d="M540 560 L 540 300" stroke="#F4F1E6" strokeWidth={2} opacity={0} />
  <rect x={-400} y={-400} width={1880} height={2720} fill="#000000" opacity={dim * 0.2 * (1 + 0.1 * sn(t * 0.3))} />
</g>;
export const Clapper: React.FC<{ s?: number; open?: number }> = ({ s = 1, open = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-150} y={-40} width={300} height={200} rx={10} fill="#1E1E1E" stroke={INK} strokeWidth={7} />
  <path d="M-120 20 H 120 M-120 70 H 120 M-120 120 H 120" stroke="#E8ECEF" strokeWidth={4} opacity={0.7} />
  <g transform={`rotate(${-28 * open} -150 -40)`}><rect x={-150} y={-92} width={300} height={52} rx={6} fill="#F4F4F0" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-130 + i * 60} -90 l 30 0 l -30 48 l -30 0 Z`} fill="#1E1E1E" />)}</g>
  <text x={0} y={60} fontFamily={fontFamily} fontWeight={700} fontSize={44} textAnchor="middle" fill="#F4F4F0">208</text>
</g>;
// a big red question mark (the name ending, the accent)
export const QMark: React.FC<{ s?: number }> = ({ s = 1 }) => <text x={0} y={0} transform={`scale(${s})`} fontFamily={fontFamily} fontWeight={700} fontSize={300} textAnchor="middle" fill={ACC} stroke={INK} strokeWidth={22} paintOrder="stroke fill">?</text>;
