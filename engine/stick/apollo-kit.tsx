// Stickbelievable Short #22 kit: Apollo 13 (April 1970), the "mailbox" CO2 filter adapter built from tape, bags and a sock.
// Playbook 4d: curved, closed silhouettes; no thin line joins two uprights into a box; every drawing is checked alone on the
// ApolloProps sheet before any shot uses it.
import React from "react";
import { INK } from "./char";
import { rnd } from "./morgan";
import { Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const SUIT = "#ECEAE2", SUIT_D = "#C9C6BA", METAL = "#8C939C", METAL_D = "#5E646C", CAB = "#3A4452", CAB_D = "#26303C",
  FOIL = "#D9A93A", FOIL_D = "#A87A22", RED = "#D6343A", GREEN = "#5FCB7A", SPACE = "#0B1222";

// ---------- space ----------
export const Stars: React.FC<{ t: number; n?: number; seed?: number; x0?: number; y0?: number; w?: number; h?: number; op?: number }> =
  ({ t, n = 90, seed = 1, x0 = -200, y0 = -200, w = 1480, h = 2320, op = 1 }) => <g opacity={op}>
  {Array.from({ length: n }).map((_, i) => { const r = 1.5 + 3.5 * rnd(i * 7.1 + seed) ** 3, tw = 0.55 + 0.45 * sn(t * 0.06 + i * 1.7);
    return <circle key={i} cx={x0 + w * rnd(i * 3.7 + seed)} cy={y0 + h * rnd(i * 5.3 + seed * 2)} r={r} fill="#FFFFFF" opacity={tw} />; })}
</g>;
export const SpaceBg: React.FC<{ t: number; seed?: number }> = ({ t, seed = 1 }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill={SPACE} /><Stars t={t} seed={seed} n={110} />
</g>;
export const Earth: React.FC<{ x: number; y: number; r: number; t?: number }> = ({ x, y, r, t = 0 }) => <g transform={`translate(${x} ${y})`}>
  <circle r={r * 1.08} fill="#6FA8E8" opacity={0.25} />
  <circle r={r} fill="#2F6FB8" stroke={INK} strokeWidth={Math.max(3, r * 0.03)} />
  <clipPath id={`eclip${Math.round(r)}`}><circle r={r} /></clipPath>
  <g clipPath={`url(#eclip${Math.round(r)})`}>
    <path d={`M${-r * 0.6} ${-r * 0.5} Q ${-r * 0.2} ${-r * 0.8} ${r * 0.1} ${-r * 0.45} Q ${r * 0.3} ${-r * 0.1} ${-r * 0.05} ${r * 0.15} Q ${-r * 0.5} ${r * 0.2} ${-r * 0.6} ${-r * 0.5} Z`} fill="#5BA35B" />
    <path d={`M${r * 0.25} ${r * 0.2} Q ${r * 0.7} ${r * 0.1} ${r * 0.6} ${r * 0.55} Q ${r * 0.3} ${r * 0.8} ${r * 0.2} ${r * 0.45} Z`} fill="#5BA35B" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-r * 1.1 + ((t * 0.4 + i * r * 0.8) % (r * 2.4))} ${-r * 0.2 + i * r * 0.35} q ${r * 0.3} ${-r * 0.12} ${r * 0.7} 0`} stroke="#FFFFFF" strokeWidth={r * 0.09} strokeLinecap="round" fill="none" opacity={0.75} />)}
    <circle cx={r * 0.35} cy={r * 0.3} r={r * 1.05} fill="#0B1222" opacity={0.28} />
  </g>
  <path d={`M${-r * 0.55} ${-r * 0.62} Q ${-r * 0.2} ${-r * 0.85} ${r * 0.15} ${-r * 0.8}`} stroke="#FFFFFF" strokeWidth={r * 0.06} fill="none" opacity={0.35} strokeLinecap="round" />
</g>;
export const Moon: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x} ${y})`}>
  <circle r={r} fill="#D8D4C8" stroke={INK} strokeWidth={Math.max(3, r * 0.03)} />
  {[[-0.3, -0.2, 0.18], [0.25, 0.1, 0.12], [-0.05, 0.4, 0.1], [0.35, -0.35, 0.08]].map(([a, b, c], i) => <circle key={i} cx={a * r} cy={b * r} r={c * r} fill="#B9B4A6" />)}
  <circle cx={r * 0.3} cy={r * 0.25} r={r} fill="#0B1222" opacity={0.18} />
</g>;

// ---------- the Saturn-style rocket (origin = base centre), fire 0..1 = exhaust flame ----------
export const Rocket: React.FC<{ s?: number; fire?: number; t?: number }> = ({ s = 1, fire = 0, t = 0 }) => <g transform={`scale(${s})`}>
  {fire > 0 && <g>
    <path d={`M-70 0 Q -90 ${180 * fire} 0 ${(360 + 30 * sn(t * 1.7)) * fire} Q 90 ${180 * fire} 70 0 Z`} fill="#FFB43A" opacity={0.9} />
    <path d={`M-40 0 Q -50 ${110 * fire} 0 ${(220 + 20 * sn(t * 2.3)) * fire} Q 50 ${110 * fire} 40 0 Z`} fill="#FFF2B0" />
  </g>}
  <path d="M-80 0 L -110 40 L -60 10 Z M80 0 L 110 40 L 60 10 Z" fill={METAL_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-80 0 V -620 Q -80 -640 -60 -650 L -50 -800 Q -30 -920 0 -980 Q 30 -920 50 -800 L 60 -650 Q 80 -640 80 -620 V 0 Z" fill="#F4F2EA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-78} y={-180} width={156} height={40} fill="#2A2A30" /><rect x={-78} y={-470} width={156} height={30} fill="#2A2A30" />
  <rect x={-78} y={-90} width={52} height={90} fill="#2A2A30" /><rect x={26} y={-90} width={52} height={90} fill="#2A2A30" />
  <path d="M-50 -800 L 50 -800" stroke={INK} strokeWidth={5} />
  <Tx x={0} y={-300} size={46} c="#2A2A30" w={900} rot={-90}>USA</Tx>
  <path d="M-60 -600 Q -66 -300 -62 -40" stroke="#FFFFFF" strokeWidth={10} opacity={0.5} fill="none" strokeLinecap="round" />
  <path d="M40 -600 Q 46 -300 44 -40" stroke="#000000" strokeWidth={22} opacity={0.12} fill="none" strokeLinecap="round" />
</g>;

// ---------- the spacecraft stack, side view (origin = centre, faces +x): LM (gold) | service module | command module cone ----------
// boom 0..1 = the oxygen tank blast: a panel flies off and a white oxygen cloud vents out of the side.
export const Ship: React.FC<{ s?: number; t?: number; boom?: number; vent?: number }> = ({ s = 1, t = 0, boom = 0, vent = 0 }) => <g transform={`scale(${s})`}>
  {vent > 0 && Array.from({ length: 9 }).map((_, i) => { const q = ((t * 0.02 + i / 9) % 1); return <circle key={i} cx={40 + 60 * q * (1 + 0.3 * sn(i))} cy={-90 - 360 * q} r={(18 + 60 * q) * vent} fill="#FFFFFF" opacity={(1 - q) * 0.7 * vent} />; })}
  {/* lunar module (descent stage + legs + ascent stage) */}
  <g transform="translate(-330 0)">
    <path d="M-60 60 L -130 150 M60 60 L 130 150 M-40 70 L -60 150 M40 70 L 60 150" stroke={METAL_D} strokeWidth={10} strokeLinecap="round" />
    <path d="M-150 150 h 40 M110 150 h 40" stroke={METAL_D} strokeWidth={10} strokeLinecap="round" />
    <path d="M-80 -10 H 80 L 90 70 H -90 Z" fill={FOIL} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-70 10 Q 0 4 70 12 M-74 40 Q 0 34 76 42" stroke={FOIL_D} strokeWidth={4} fill="none" />
    <path d="M-70 -10 L -80 -110 Q -40 -150 30 -140 L 80 -90 L 70 -10 Z" fill="#C9CCD1" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M30 -120 L 62 -90 L 30 -84 Z" fill="#26303C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-60 -60 H 50" stroke={METAL} strokeWidth={4} />
  </g>
  {/* service module */}
  <path d="M-240 -110 H 140 V 110 H -240 Z" fill="#E4E2DA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[-180, -100, -20, 60].map((x) => <path key={x} d={`M${x} -108 V 108`} stroke="#B9B6AC" strokeWidth={4} />)}
  <path d="M-240 -110 L -300 -60 V 60 L -240 110 Z" fill={METAL_D} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  {boom < 0.05 ? <path d="M-60 -108 H 40 V -30 H -60 Z" fill="#D9D6CC" stroke={INK} strokeWidth={4} />
    : <g><path d="M-60 -108 H 40 V -30 H -60 Z" fill="#2A2C34" stroke={INK} strokeWidth={4} />
      <path d="M-50 -100 L -20 -60 L 10 -96 L 30 -50" stroke="#FF9A3A" strokeWidth={6} fill="none" opacity={1 - boom * 0.6} />
      <g transform={`translate(${-10 + 200 * boom} ${-70 - 520 * boom}) rotate(${300 * boom})`}><path d="M-50 -38 H 50 V 38 H -50 Z" fill="#D9D6CC" stroke={INK} strokeWidth={4} /></g></g>}
  {/* command module cone */}
  <path d="M140 -110 L 330 -36 Q 352 0 330 36 L 140 110 Z" fill="#D6D9DE" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M200 -70 L 230 -60 V -26 L 200 -34 Z" fill="#26303C" />
  <path d="M150 -90 L 320 -26" stroke="#FFFFFF" strokeWidth={8} opacity={0.5} />
  {boom > 0 && boom < 0.6 && <circle cx={-10} cy={-70} r={60 + 300 * boom} fill="#FFF2B0" opacity={(0.6 - boom) * 1.4} />}
</g>;

// ---------- capsule under three parachutes (origin = capsule centre), t drives the sway ----------
export const Chutes: React.FC<{ s?: number; t?: number; open?: number }> = ({ s = 1, t = 0, open = 1 }) => <g transform={`scale(${s}) rotate(${3 * sn(t * 0.05)})`}>
  {[-1, 0, 1].map((k) => { const cx = k * 230 * open, cy = -560 - (k === 0 ? 60 : 0), r = 190 * open;
    return <g key={k}>
      <path d={`M0 -70 L ${cx - r * 0.9} ${cy + 40} M0 -70 L ${cx + r * 0.9} ${cy + 40}`} stroke="#5A5A5A" strokeWidth={3} opacity={0.8} />
      <path d={`M${cx - r} ${cy + 40} Q ${cx - r} ${cy - r * 0.9} ${cx} ${cy - r * 0.95} Q ${cx + r} ${cy - r * 0.9} ${cx + r} ${cy + 40} Q ${cx} ${cy + 10} ${cx - r} ${cy + 40} Z`} fill="#F4F0E6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${cx - r * 0.55} ${cy + 26} Q ${cx - r * 0.5} ${cy - r * 0.7} ${cx - r * 0.15} ${cy - r * 0.92} L ${cx + r * 0.15} ${cy - r * 0.92} Q ${cx + r * 0.5} ${cy - r * 0.7} ${cx + r * 0.55} ${cy + 26} Q ${cx} ${cy + 8} ${cx - r * 0.55} ${cy + 26} Z`} fill={RED} />
    </g>; })}
  <path d="M-90 40 L -40 -70 H 40 L 90 40 Q 0 70 -90 40 Z" fill="#D6D9DE" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-20 -40 h 30 v 24 h -30 Z" fill="#26303C" />
</g>;
export const Ocean: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-400} y={y} width={1880} height={1400} fill="#2E78B8" />
  {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-400 + ((t * 2 + i * 260) % 1880)} ${y + 60 + i * 70} q 40 -22 80 0 q 40 22 80 0`} stroke="#9CCBF0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />)}
</g>;
export const Splash: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k * k}>
  {[-60, -30, 0, 30, 60].map((a, i) => <ellipse key={i} cx={a * 3 * k} cy={-200 * k * (1 - Math.abs(a) / 120) + 100 * k * k} rx={22 + 10 * k} ry={34} fill="#DFF0FF" stroke={INK} strokeWidth={4} />)}
</g>;

// ---------- inside the lunar module ("Aquarius"): cramped panels, two triangle windows with stars, dim cold light ----------
export const LMCabin: React.FC<{ t: number; cold?: number }> = ({ t, cold = 0 }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill={CAB_D} />
  <path d="M-200 300 Q 540 180 1280 300 V 2100 H -200 Z" fill={CAB} />
  {/* windows */}
  {[[150, 520, -1], [930, 520, 1]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y})`}>
    <path d={`M${-130 * k} -110 L ${150 * k} -150 L ${60 * k} 150 Z`} fill={SPACE} stroke={METAL_D} strokeWidth={22} strokeLinejoin="round" />
    <clipPath id={`lmw${i}`}><path d={`M${-130 * k} -110 L ${150 * k} -150 L ${60 * k} 150 Z`} /></clipPath>
    <g clipPath={`url(#lmw${i})`}><Stars t={t} n={14} seed={i + 4} x0={-200} y0={-200} w={400} h={400} /></g>
  </g>)}
  {/* instrument panels (rounded blocks, never open boxes) */}
  <rect x={300} y={360} width={480} height={430} rx={26} fill="#4A5566" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={350 + (i % 6) * 76} cy={430 + Math.floor(i / 6) * 90} r={20} fill="#2A323E" stroke={INK} strokeWidth={4} />)}
  {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={340 + (i % 4) * 106} y={620 + Math.floor(i / 4) * 70} width={60} height={30} rx={8} fill={i === 5 ? "#FFD34A" : "#8A96A8"} opacity={i === 5 ? 0.6 + 0.4 * sn(t * 0.2) : 1} />)}
  <rect x={-160} y={900} width={330} height={560} rx={26} fill="#465062" stroke={INK} strokeWidth={6} />
  <rect x={910} y={900} width={330} height={560} rx={26} fill="#465062" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={(i < 5 ? -100 : 970) + (i % 5) * 50} cy={980 + (i % 2) * 70} r={14} fill="#2A323E" />)}
  <rect x={-200} y={1820} width={1480} height={400} fill="#2C3542" />
  {cold > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#9CC8FF" opacity={0.12 * cold} />}
</g>;
// red CO2 warning lamp (origin = centre), on 0..1
export const WarnLight: React.FC<{ x: number; y: number; on: number; t: number; s?: number; label?: string }> = ({ x, y, on, t, s = 1, label = "CO2" }) => {
  const f = on * (0.55 + 0.45 * Math.max(0, sn(t * 0.35)));
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {f > 0 && <circle r={150} fill={RED} opacity={0.35 * f} />}
    <rect x={-80} y={-50} width={160} height={100} rx={18} fill={f > 0.05 ? `rgb(${Math.round(120 + 120 * f)},40,44)` : "#5A2A2E"} stroke={INK} strokeWidth={6} />
    <Tx x={0} y={18} size={52} c={f > 0.05 ? "#FFE7E7" : "#C99"} w={900}>{label}</Tx>
  </g>;
};
// a breath puff that drifts up and spreads; k 0..1
export const Breath: React.FC<{ x: number; y: number; k: number; s?: number; co2?: boolean }> = ({ x, y, k, s = 1, co2 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x + 30 * sn(k * 5)} ${y - 160 * k}) scale(${s * (0.5 + k)})`} opacity={(1 - k) * 0.85}>
  <circle cx={-18} cy={4} r={22} fill={co2 ? "#9AA0A8" : "#E8EEF4"} /><circle cx={12} cy={-6} r={26} fill={co2 ? "#9AA0A8" : "#E8EEF4"} /><circle cx={30} cy={10} r={18} fill={co2 ? "#9AA0A8" : "#E8EEF4"} />
  {co2 && <Tx x={6} y={10} size={22} c="#4A4E56" w={900}>CO2</Tx>}
</g>;

// ---------- the filters: the command module's SQUARE canister and the lander's ROUND socket ----------
// SquareCan = the "mailbox" build stages: bag, cover, hose, tape, sock are each 0..1 (how far that part is in place)
export const SquareCan: React.FC<{ s?: number; bag?: number; cover?: number; hose?: number; tape?: number; sock?: number; t?: number; rot?: number }> =
  ({ s = 1, bag = 0, cover = 0, hose = 0, tape = 0, sock = 0, t = 0, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {hose > 0 && <path d={`M150 0 Q ${150 + 160 * hose} 20 ${150 + 230 * hose} ${120 * hose}`} stroke="#4A6A8A" strokeWidth={46} fill="none" strokeLinecap="round" />}
  {hose > 0 && <path d={`M150 0 Q ${150 + 160 * hose} 20 ${150 + 230 * hose} ${120 * hose}`} stroke="#6A8AAA" strokeWidth={30} fill="none" strokeLinecap="round" strokeDasharray="4 18" />}
  <rect x={-150} y={-150} width={300} height={300} rx={26} fill="#9AA2AC" stroke={INK} strokeWidth={7} />
  <rect x={-118} y={-118} width={236} height={236} rx={14} fill="#7C848E" />
  {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-100 ${-90 + i * 45} H 100`} stroke="#5E666F" strokeWidth={8} strokeLinecap="round" />)}
  <rect x={-70} y={-140} width={140} height={34} rx={8} fill="#F4F0E6" /><Tx x={0} y={-114} size={26} w={900}>LiOH</Tx>
  {cover > 0 && <path d={`M-160 ${-40 - 120 * cover} Q 0 ${-150 - 160 * cover} 160 ${-40 - 120 * cover} L 160 -60 Q 0 -150 -160 -60 Z`} fill="#3E6AA8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
  {bag > 0 && <path d={`M${-170 - 20 * bag} -170 Q 0 ${-200 - 30 * bag} ${170 + 20 * bag} -170 Q ${200 + 10 * bag} 0 ${170 + 20 * bag} 170 Q 0 ${190 + 20 * bag} ${-170 - 20 * bag} 170 Q ${-200 - 10 * bag} 0 ${-170 - 20 * bag} -170 Z`} fill="#DDEEFF" opacity={0.35 * bag} stroke="#9CB8D0" strokeWidth={4} />}
  {bag > 0 && <path d="M-120 -150 Q -60 -170 0 -150" stroke="#FFFFFF" strokeWidth={8} opacity={0.6 * bag} fill="none" strokeLinecap="round" />}
  {[[-160, -100, 20], [150, 90, -18], [-150, 120, -12], [140, -120, 14]].map(([x, y, r], i) => tape > i / 4 && <rect key={i} x={x - 70} y={y - 22} width={140} height={44} rx={6} fill="#B9BBB8" stroke={INK} strokeWidth={4} transform={`rotate(${r} ${x} ${y})`} />)}
  {sock > 0 && <g transform={`translate(${-10 * (1 - sock)} ${-260 * (1 - sock)}) rotate(${-25 + 25 * sock})`}>
    <path d="M-40 -30 Q -44 40 -20 70 Q 10 96 46 80 Q 60 70 46 52 Q 20 40 20 10 V -30 Z" fill="#F4F2EA" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-40 -16 H 20 M-40 -2 H 20" stroke={RED} strokeWidth={6} /><path d="M-40 -24 H 20" stroke="#3E6AA8" strokeWidth={5} />
  </g>}
</g>;
export const RoundCan: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <rect x={-120} y={-90} width={240} height={180} rx={20} fill="#9AA2AC" stroke={INK} strokeWidth={7} />
  <ellipse cx={0} cy={-90} rx={120} ry={34} fill="#B8C0C8" stroke={INK} strokeWidth={7} />
  <ellipse cx={0} cy={-90} rx={80} ry={20} fill="#7C848E" />
  <rect x={-60} y={-20} width={120} height={34} rx={8} fill="#F4F0E6" /><Tx x={0} y={6} size={26} w={900}>LiOH</Tx>
</g>;
// the lander's round filter socket in a panel (origin = hole centre); fit -1..1 shows a square edge bumping it
export const RoundHole: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <rect x={-250} y={-230} width={500} height={460} rx={40} fill="#4A5566" stroke={INK} strokeWidth={7} />
  <circle r={150} fill="#1A2028" stroke={METAL} strokeWidth={22} />
  <circle r={150} fill="none" stroke={INK} strokeWidth={6} />
  {[0, 90, 180, 270].map((a) => <circle key={a} cx={190 * cs((a + 45) * Math.PI / 180)} cy={190 * sn((a + 45) * Math.PI / 180)} r={12} fill={METAL} stroke={INK} strokeWidth={3} />)}
</g>;

// ---------- the parts list ----------
export const TapeRoll: React.FC<{ s?: number; pull?: number; rot?: number }> = ({ s = 1, pull = 0, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {pull > 0 && <path d={`M0 70 Q ${60 * pull} ${110 + 40 * pull} ${200 * pull} ${90 + 70 * pull} L ${200 * pull} ${130 + 70 * pull} Q ${60 * pull} ${150 + 40 * pull} 0 110 Z`} fill="#B9BBB8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
  <circle r={100} fill="#B9BBB8" stroke={INK} strokeWidth={7} /><circle r={52} fill="#E9DCC0" stroke={INK} strokeWidth={6} />
  <path d="M-70 -50 Q -40 -80 0 -84" stroke="#FFFFFF" strokeWidth={8} opacity={0.5} fill="none" strokeLinecap="round" />
</g>;
export const Sock: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-50 -150 Q -56 60 -30 110 Q 10 160 90 140 Q 120 128 110 96 Q 100 72 60 70 Q 30 66 30 20 V -150 Z" fill="#F4F2EA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-50 -120 H 30 M-50 -96 H 30" stroke={RED} strokeWidth={9} /><path d="M-50 -136 H 30" stroke="#3E6AA8" strokeWidth={8} />
  <path d="M-30 -60 Q -34 30 -18 80" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" />
</g>;
export const Bag: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-110 -140 Q 0 -160 110 -140 Q 130 0 110 150 Q 0 170 -110 150 Q -130 0 -110 -140 Z" fill="#DDEEFF" opacity={0.55} stroke="#7F9CB8" strokeWidth={5} />
  <path d="M-110 -140 Q 0 -160 110 -140" stroke="#7F9CB8" strokeWidth={9} fill="none" />
  <path d="M-70 -100 Q -60 0 -76 100" stroke="#FFFFFF" strokeWidth={10} opacity={0.7} fill="none" strokeLinecap="round" />
</g>;
export const Manual: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <rect x={-120} y={-160} width={240} height={320} rx={12} fill="#3E6AA8" stroke={INK} strokeWidth={6} />
  <rect x={-90} y={-120} width={180} height={70} rx={8} fill="#F4F0E6" />
  <Tx x={0} y={-90} size={26} w={900}>FLIGHT</Tx><Tx x={0} y={-60} size={26} w={900}>PLAN</Tx>
  <path d="M-120 -140 V 140" stroke="#2A4A80" strokeWidth={12} />
</g>;
export const Hose: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  <path d="M-160 40 Q -60 -90 60 -20 Q 140 30 170 -60" stroke={INK} strokeWidth={58} fill="none" strokeLinecap="round" />
  <path d="M-160 40 Q -60 -90 60 -20 Q 140 30 170 -60" stroke="#4A6A8A" strokeWidth={46} fill="none" strokeLinecap="round" />
  <path d="M-160 40 Q -60 -90 60 -20 Q 140 30 170 -60" stroke="#6A8AAA" strokeWidth={30} fill="none" strokeLinecap="round" strokeDasharray="4 18" />
  <circle cx={-160} cy={40} r={32} fill={METAL} stroke={INK} strokeWidth={5} /><circle cx={170} cy={-60} r={32} fill={METAL} stroke={INK} strokeWidth={5} />
</g>;

// ---------- CO2 meter (origin = dial centre); k 0..1 = needle (0 green, 1 red) ----------
export const Gauge: React.FC<{ s?: number; k: number }> = ({ s = 1, k }) => {
  const a = (-150 + 120 * clamp(k)) * Math.PI / 180;
  return <g transform={`scale(${s})`}>
    <rect x={-170} y={-170} width={340} height={260} rx={30} fill="#3E4756" stroke={INK} strokeWidth={6} />
    <path d="M-120 -10 A 130 130 0 0 1 -60 -112" stroke={GREEN} strokeWidth={26} fill="none" />
    <path d="M-60 -112 A 130 130 0 0 1 60 -112" stroke="#FFD34A" strokeWidth={26} fill="none" />
    <path d="M60 -112 A 130 130 0 0 1 120 -10" stroke={RED} strokeWidth={26} fill="none" />
    <path d={`M0 30 L ${150 * cs(a)} ${30 + 150 * sn(a)}`} stroke="#F4F0E6" strokeWidth={10} strokeLinecap="round" />
    <circle cy={30} r={18} fill="#F4F0E6" stroke={INK} strokeWidth={4} />
    <Tx x={0} y={74} size={30} c="#F4F0E6" w={900}>CO2</Tx>
  </g>;
};

// ---------- the "built for" sign (origin = centre); x 0..1 = red cross + the new numbers ----------
export const BuiltFor: React.FC<{ s?: number; x: number }> = ({ s = 1, x }) => <g transform={`scale(${s})`}>
  <rect x={-330} y={-120} width={660} height={240} rx={22} fill="#F4F0E6" stroke={INK} strokeWidth={7} />
  <Tx x={0} y={-50} size={40} w={800} c="#5A5A5A">BUILT FOR</Tx>
  <Tx x={0} y={30} size={70} w={900}>2 MEN · 2 DAYS</Tx>
  {x > 0 && <path d={`M-260 ${10} L ${-260 + 520 * clamp(x * 2)} ${10 - 20 * clamp(x * 2)}`} stroke={RED} strokeWidth={14} strokeLinecap="round" />}
  {x > 0.5 && <g transform={`translate(0 ${150}) scale(${clamp((x - 0.5) * 3)}) rotate(-4)`}>
    <rect x={-300} y={-58} width={600} height={116} rx={18} fill={RED} stroke={INK} strokeWidth={6} />
    <Tx x={0} y={24} size={66} c="#FFFFFF" w={900}>3 MEN · 4 DAYS</Tx></g>}
</g>;

// ---------- Mission Control, Houston: a tier of consoles under a big wall screen (origin: floor line y) ----------
export const MissionControl: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <rect x={-400} y={-400} width={1880} height={2720} fill="#2E3440" />
  <rect x={-100} y={y - 1220} width={1280} height={520} rx={20} fill="#1E2A3A" stroke={INK} strokeWidth={8} />
  <path d={`M-40 ${y - 900} Q 300 ${y - 1180} 540 ${y - 1000} Q 760 ${y - 860} 1100 ${y - 1100}`} stroke="#FFD34A" strokeWidth={8} fill="none" strokeDasharray="20 16" />
  <Earth x={140} y={y - 900} r={110} t={t} /><Moon x={1040} y={y - 1110} r={60} />
  <rect x={-400} y={y - 120} width={1880} height={1400} fill="#3A3F4A" />
  {[0, 1].map((row) => <g key={row}>
    <path d={`M-300 ${y - 380 + row * 330} H 1380 V ${y - 230 + row * 330} H -300 Z`} fill="#8A8D82" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 6 }).map((_, i) => <g key={i}>
      <rect x={-250 + i * 260} y={y - 440 + row * 330} width={150} height={100} rx={12} fill="#1E3A2E" stroke={INK} strokeWidth={5} />
      <path d={`M${-235 + i * 260} ${y - 400 + row * 330} h ${60 + 40 * rnd(i + row * 7 + Math.floor(t / 20))}`} stroke="#7CF0A0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
      <path d={`M${-235 + i * 260} ${y - 375 + row * 330} h ${30 + 60 * rnd(i * 3 + row)}`} stroke="#7CF0A0" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    </g>)}
  </g>)}
</g>;
// radio waves from (x0,y0) toward (x1,y1); k 0..1 phase
export const Waves: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; op?: number }> = ({ x0, y0, x1, y1, t, op = 1 }) => {
  const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, L = Math.hypot(x1 - x0, y1 - y0);
  return <g transform={`translate(${x0} ${y0}) rotate(${a})`} opacity={op}>
    {Array.from({ length: 4 }).map((_, i) => { const q = ((t * 0.03 + i / 4) % 1); return <path key={i} d={`M${q * L} -40 Q ${q * L + 30} 0 ${q * L} 40`} stroke="#FFD34A" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
  </g>;
};
// a little tunnel hatch ring (origin = centre)
export const Hatch: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <circle r={210} fill="#1A2028" stroke={METAL} strokeWidth={40} /><circle r={210} fill="none" stroke={INK} strokeWidth={7} /><circle r={232} fill="none" stroke={INK} strokeWidth={6} />
</g>;
// the recovery ship's deck crowd silhouette band (origin = deck line)
export const ShipDeck: React.FC<{ y: number; t: number }> = ({ y, t }) => <g>
  <path d={`M-300 ${y} H 1380 V ${y + 400} H -300 Z`} fill="#6A7480" stroke={INK} strokeWidth={6} />
  <path d={`M-300 ${y} H 1380`} stroke="#E4E2DA" strokeWidth={14} />
</g>;
