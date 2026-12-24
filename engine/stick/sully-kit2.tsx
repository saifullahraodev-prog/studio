// Short #26 kit, part 2 (owner 2026-12-24: "make it realistic"): the cockpit seen from the glareshield with both pilots in their seats,
// the cabin seen down the aisle with passengers seated in rows (seat back behind, cushion + armrests + knees in front, so they
// read as SITTING), an inflated horse-collar life jacket, and the wing lying flat on the river in 3/4 view with water washing over it.
import React from "react";
import { INK } from "./char";
import { fontFamily } from "../shipguy/scenes";
import { AMBER, mixC, NAVY, Skyline, WinterSky } from "./sully-kit";

const sn = Math.sin;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- cockpit, looking back from the glareshield at both pilots (co-pilot in the right seat = screen left, captain = screen right)
export const CPX = [300, 790] as const;          // seat centres
export const CockpitBack: React.FC<{ id: string; t: number; warn?: number; dim?: number; city?: number }> = ({ id, t, warn = 1, dim = 0, city = 1 }) => {
  const W = (c: string) => mixC(c, "#20262E", dim);
  return <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={W("#3A414C")} />
    {/* side windows with the sky + city (left and right) */}
    {[[-400, 140], [940, 1480]].map(([x0, x1], i) => <g key={i}>
      <svg x={x0} y={520} width={x1 - x0} height={640} viewBox={`0 0 ${x1 - x0} 640`} preserveAspectRatio="xMidYMid slice">
        <WinterSky id={`${id}w${i}`} dim={dim} /><g opacity={city}><Skyline y={640} s={0.45} c="#8E9CAA" win={0.4} seed={3 + i * 4} /></g></svg>
      <path d={i ? `M${x0} 520 L ${x0 + 60} 1160 M${x0} 520 H ${x1}` : `M${x1} 520 L ${x1 - 60} 1160 M${x0} 520 H ${x1}`} stroke={INK} strokeWidth={10} fill="none" />
    </g>)}
    {/* rear bulkhead + door between the seats */}
    <path d="M140 400 L 940 400 L 1000 1160 L 80 1160 Z" fill={W("#4A525E")} stroke={INK} strokeWidth={6} />
    <rect x={460} y={560} width={160} height={600} rx={10} fill={W("#565F6C")} stroke={INK} strokeWidth={6} /><circle cx={600} cy={880} r={10} fill={W("#9AA2AA")} />
    {/* overhead panel: rows of switches, amber fault lights flashing */}
    <path d="M-400 -400 H 1480 V 380 Q 540 300 -400 380 Z" fill={W("#2E343C")} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 4 }).map((_, r) => Array.from({ length: 12 }).map((__, c) => { const x = 40 + c * 84, y = 40 + r * 70, on = warn > 0 && (r * 12 + c) % 7 === 3;
      return <g key={`${r}-${c}`}><rect x={x} y={y} width={56} height={40} rx={6} fill={on ? (Math.cos(t * 0.9 + c) > 0 ? AMBER : "#6A5A30") : W("#1E2328")} stroke={W("#5E666E")} strokeWidth={3} />
        <rect x={x + 8} y={y + 26} width={40} height={6} rx={3} fill={W("#E8ECEF")} opacity={0.5} /></g>; }))}
    {/* the two seats (backs + headrests) */}
    {CPX.map((x, i) => <g key={i}>
      <path d={`M${x - 180} 1980 L ${x - 170} 1270 Q ${x - 160} 1200 ${x - 90} 1190 L ${x + 90} 1190 Q ${x + 160} 1200 ${x + 170} 1270 L ${x + 180} 1980 Z`} fill={W("#5A6476")} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M${x - 130} 1220 Q ${x} 1200 ${x + 130} 1220`} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.2} />
      <path d={`M${x - 150} 1500 L ${x - 150} 1980 M${x + 150} 1500 L ${x + 150} 1980`} stroke={W("#3E4654")} strokeWidth={14} />
    </g>)}
  </g>;
};
// the foreground: glareshield + the tops of the screens + the pedestal between the seats; drawn OVER the pilots
export const CockpitFront: React.FC<{ t: number; n1?: number; warn?: number; dim?: number; qrh?: number }> = ({ t, warn = 1, dim = 0 }) => {
  const W = (c: string) => mixC(c, "#20262E", dim);
  return <g>
    <path d="M-400 1720 Q 540 1660 1480 1720 L 1480 2400 L -400 2400 Z" fill={W("#262B32")} stroke={INK} strokeWidth={10} />
    <path d="M-400 1740 Q 540 1684 1480 1740" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.12} />
    {[110, 330, 750, 970].map((x, i) => <g key={i}><rect x={x - 100} y={1790} width={200} height={170} rx={12} fill="#0E141A" stroke={INK} strokeWidth={6} />
      <rect x={x - 88} y={1802} width={176} height={146} rx={8} fill={i % 3 ? "#1A2A3E" : "#4A7AB0"} />
      {i % 3 === 0 && <rect x={x - 88} y={1876} width={176} height={72} fill="#8A6A44" />}
      {i === 2 && warn > 0 && <text x={x} y={1880} fontFamily={fontFamily} fontWeight={700} fontSize={22} textAnchor="middle" fill={AMBER} opacity={Math.cos(t * 0.9) > -0.6 ? 1 : 0.4}>ENG DUAL FAILURE</text>}</g>)}
    {/* pedestal with the two thrust levers, between the seats */}
    <path d="M470 1960 L 610 1960 L 650 2400 L 430 2400 Z" fill={W("#2E343C")} stroke={INK} strokeWidth={7} />
    {[505, 575].map((x) => <g key={x}><path d={`M${x} 2040 V 1990`} stroke="#9AA2AA" strokeWidth={12} strokeLinecap="round" /><rect x={x - 26} y={1972} width={52} height={30} rx={10} fill="#D6DADE" stroke={INK} strokeWidth={5} /></g>)}
  </g>;
};
// the airline's quick-reference handbook (QRH) the co-pilot reads from: small open binder, origin = centre
export const QRH: React.FC<{ s?: number; flip?: number }> = ({ s = 1, flip = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-120} y={-80} width={240} height={160} rx={10} fill="#C0392B" stroke={INK} strokeWidth={6} />
  <rect x={-110} y={-70} width={106} height={140} rx={4} fill="#F4F1E6" /><rect x={4} y={-70} width={106} height={140} rx={4} fill="#F4F1E6" />
  {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-98 ${-46 + i * 26} H ${-26 - 20 * (i % 2)} M16 ${-46 + i * 26} H ${92 - 22 * ((i + 1) % 2)}`} stroke="#5E646C" strokeWidth={5} strokeLinecap="round" />)}
  <text x={-56} y={-54} fontFamily={fontFamily} fontWeight={700} fontSize={13} textAnchor="middle" fill="#9E2018">ENG DUAL FAIL</text>
  {flip > 0 && flip < 1 && <path d={`M4 -70 Q ${4 - 120 * flip} -84 ${4 - 110 * Math.sin(flip * Math.PI)} 70`} fill="#E8E4D6" stroke={INK} strokeWidth={3} />}
</g>;

// ---------- the cabin looking aft down the aisle (vanishing point VX,VY) ----------
export const VX = 540, VY = 860;
export const CabinAft: React.FC<{ t: number; dim?: number; water?: number; rearFA?: boolean }> = ({ t, dim = 0, water = 0 }) => {
  const W = (c: string) => mixC(c, "#1A2230", dim);
  const P = (k: number, x: number, y: number) => [lerp(VX, x, k), lerp(VY, y, k)];
  return <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill={W("#E4E2DA")} />
    {/* ceiling, side walls, floor as perspective planes */}
    <path d={`M-400 -400 L ${VX - 190} ${VY - 230} L ${VX + 190} ${VY - 230} L 1480 -400 Z`} fill={W("#F2F1EC")} />
    <path d={`M-400 2400 L ${VX - 150} ${VY + 210} L ${VX + 150} ${VY + 210} L 1480 2400 Z`} fill={W("#4E5868")} />
    <path d={`M${VX - 60} ${VY + 210} L ${VX + 60} ${VY + 210} L 700 2400 L 380 2400 Z`} fill={W("#5E6A88")} />
    {water > 0 && <path d={`M-400 2400 L ${VX - 150} ${VY + 210} L ${VX + 150} ${VY + 210} L 1480 2400 Z`} fill="#5E8494" opacity={0.55 * water} />}
    <rect x={VX - 190} y={VY - 230} width={380} height={440} fill={W("#D4D2CA")} stroke={INK} strokeWidth={5} />
    <rect x={VX - 60} y={VY - 170} width={120} height={380} rx={8} fill={W("#C4C2BA")} stroke={INK} strokeWidth={4} />
    {/* overhead bins (both sides) receding, with a light strip under them, and windows on the walls */}
    {Array.from({ length: 7 }).map((_, i) => { const k0 = 1 - i / 7, k1 = 1 - (i + 1) / 7;
      return <g key={i}>{[-1, 1].map((sd) => { const [ax, ay] = P(k0, VX + sd * 1300, -240), [bx, by] = P(k1, VX + sd * 1300, -240), [cx, cy] = P(k1, VX + sd * 1300, 360), [dx, dy] = P(k0, VX + sd * 1300, 360);
        const [wx, wy] = P((k0 + k1) / 2, VX + sd * 1350, 720);
        return <g key={sd}><path d={`M${ax} ${ay} L ${bx} ${by} L ${cx} ${cy} L ${dx} ${dy} Z`} fill={W("#ECEBE5")} stroke={INK} strokeWidth={3 + 2 * k0} />
          <path d={`M${dx} ${dy} L ${cx} ${cy}`} stroke="#FFF6D8" strokeWidth={6 * k0 + 2} opacity={0.7 * (1 - dim)} />
          <ellipse cx={wx} cy={wy} rx={26 * k0 + 4} ry={38 * k0 + 6} fill={W("#A8C4DA")} stroke={INK} strokeWidth={2 + 2 * k0} /></g>; })}</g>; })}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${VX - 90 + i * 36} ${VY - 230} L ${-200 + i * 300} -400`} stroke={W("#E0DED6")} strokeWidth={3} />)}
    <rect x={-400} y={-400} width={1880} height={2720} fill="#FFF4D8" opacity={0.05 * sn(t * 0.02) * (1 - dim)} />
  </g>;
};
// one row of seats facing the camera (3 left of the aisle + 3 right). Draw <SeatBacks/> first, the passengers, then <SeatFronts/>.
export const seatX = (j: number, s: number) => VX + (j < 3 ? -1 : 1) * (100 + ((j % 3) + 0.5) * 190) * s;
export const SeatBacks: React.FC<{ y: number; s: number; dim?: number; skip?: number[] }> = ({ y, s, dim = 0 }) => {
  const C = mixC(NAVY, "#101824", dim), H = mixC("#E8E6DE", "#5A6270", dim);
  return <g>{Array.from({ length: 6 }).map((_, j) => { const x = seatX(j, s); return <g key={j} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-88 -10 L -84 -400 Q -82 -448 -40 -452 L 40 -452 Q 82 -448 84 -400 L 88 -10 Z" fill={C} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-66} y={-444} width={132} height={64} rx={14} fill={H} />
    <path d="M-60 -360 Q 0 -372 60 -360" fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.15} />
  </g>; })}</g>;
};
export const SeatFronts: React.FC<{ y: number; s: number; dim?: number; legs: (string | null)[]; belt?: number }> = ({ y, s, dim = 0, legs, belt = 1 }) => {
  const C = mixC("#2E4670", "#101824", dim), CD = mixC("#1E2E4A", "#0A1018", dim);
  return <g>{Array.from({ length: 6 }).map((_, j) => { const x = seatX(j, s), lc = legs[j];
    return <g key={j} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-92 -150 L 92 -150 L 96 -60 Q 0 -44 -96 -60 Z" fill={C} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {lc && <g><ellipse cx={-26} cy={-150} rx={30} ry={24} fill={lc} stroke={INK} strokeWidth={5} /><ellipse cx={26} cy={-150} rx={30} ry={24} fill={lc} stroke={INK} strokeWidth={5} />
        <path d="M-46 -132 L -40 -20 L -14 -20 L -12 -132 M12 -132 L 14 -20 L 40 -20 L 46 -132" fill={lc} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-44 -20 Q -30 -6 -10 -20 M10 -20 Q 30 -6 44 -20" fill="#1E1E22" stroke={INK} strokeWidth={4} />
        {belt > 0 && <path d="M-70 -176 Q 0 -160 70 -176" fill="none" stroke="#5A5E66" strokeWidth={8} strokeLinecap="round" />}
        {belt > 0 && <rect x={-12} y={-180} width={24} height={16} rx={3} fill="#C9CDD2" stroke={INK} strokeWidth={3} />}</g>}
      <path d="M-98 -200 L -98 -120 M98 -200 L 98 -120" stroke={CD} strokeWidth={16} strokeLinecap="round" />
      <path d="M-60 -60 L -50 0 M60 -60 L 50 0" stroke={mixC("#7E868E", "#20262E", dim)} strokeWidth={8} />
    </g>; })}</g>;
};
// flight attendant jumpseat (fold-down seat on a wall, shoulder harness drawn over the person); origin = seat centre bottom
export const Jumpseat: React.FC<{ s?: number; dim?: number }> = ({ s = 1, dim = 0 }) => <g transform={`scale(${s})`}>
  <rect x={-130} y={-640} width={260} height={640} rx={14} fill={mixC("#C9C6BC", "#30384A", dim)} stroke={INK} strokeWidth={6} />
  <path d="M-110 -120 L 110 -120 L 120 -40 L -120 -40 Z" fill={mixC("#5A6476", "#1A2230", dim)} stroke={INK} strokeWidth={6} />
</g>;
export const Harness: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-40 -40 L 10 120 M40 -40 L -10 120" stroke="#3A3E46" strokeWidth={12} strokeLinecap="round" />
  <rect x={-16} y={96} width={32} height={26} rx={6} fill="#C9CDD2" stroke={INK} strokeWidth={4} />
</g>;

// ---------- inflated horse-collar life jacket (yellow), worn round the neck; origin = the neck point of the character ----------
export const LifeJacket: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}>
  <path d="M-62 -6 Q -86 40 -66 120 Q -40 150 -10 136 L -8 34 Q -30 18 -34 -2 Z" fill="#F2C230" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M62 -6 Q 86 40 66 120 Q 40 150 10 136 L 8 34 Q 30 18 34 -2 Z" fill="#F2C230" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-34 -2 Q 0 -26 34 -2" fill="none" stroke="#F2C230" strokeWidth={22} strokeLinecap="round" />
  <path d="M-34 -2 Q 0 -26 34 -2" fill="none" stroke={INK} strokeWidth={4} opacity={0.6} />
  <path d="M-58 30 Q -64 70 -54 110 M58 30 Q 64 70 54 110" fill="none" stroke="#FFF2B0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
  <path d="M-60 92 H 60" stroke="#3A3E46" strokeWidth={7} />
  <rect x={-40} y={60} width={16} height={10} rx={2} fill="#C9CDD2" stroke={INK} strokeWidth={2} />
</g>;

// ---------- the wing lying flat on the river (3/4 view). Root at the fuselage (upper right), tip toward the camera (lower left).
// wingPt(u, c) = a point on the wing surface: u 0 root .. 1 tip, c 0 leading edge .. 1 trailing edge.
const RL: [number, number] = [860, 1236], RT: [number, number] = [520, 1244], TL: [number, number] = [70, 1596], TT: [number, number] = [-170, 1640];
export const wingPt = (u: number, c: number): [number, number] => {
  const lx = lerp(RL[0], TL[0], u), ly = lerp(RL[1], TL[1], u), tx = lerp(RT[0], TT[0], u), ty = lerp(RT[1], TT[1], u);
  return [lerp(lx, tx, c), lerp(ly, ty, c)];
};
export const FlatWing: React.FC<{ t: number }> = ({ t }) => {
  const f = (u: number, c: number) => wingPt(u, c).join(" ");
  return <g>
    <defs><linearGradient id="fw-g" x1="1" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#E6E9EB" /><stop offset="1" stopColor="#B9C0C6" /></linearGradient></defs>
    <path d={`M${f(0, 0)} L ${f(1, 0)} L ${f(1, 1)} L ${f(0, 1)} Z`} fill="url(#fw-g)" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[0.62, 0.8].map((c) => <path key={c} d={`M${f(0.05, c)} L ${f(0.98, c)}`} stroke="#9AA2AA" strokeWidth={4} />)}
    {[0.3, 0.55].map((u) => <path key={u} d={`M${f(u, 0.62)} L ${f(u, 1)}`} stroke="#9AA2AA" strokeWidth={3} />)}
    <path d={`M${f(0.02, 0.04)} L ${f(0.98, 0.04)}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.7} strokeLinecap="round" />
    {/* wingtip fence */}
    <path d={`M${f(1, 0.1)} L ${wingPt(1, 0.1)[0] - 10} ${wingPt(1, 0.1)[1] - 60} L ${wingPt(1, 0.5)[0] - 10} ${wingPt(1, 0.5)[1] - 50} L ${f(1, 0.6)}`} fill="#C9CDD0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {/* the engine hanging under the leading edge, half under water */}
    <g transform={`translate(${wingPt(0.33, 0)[0] + 30} ${wingPt(0.33, 0)[1] + 34}) rotate(-28)`}>
      <path d="M-120 -40 L 90 -44 Q 130 -44 132 0 Q 130 44 90 44 L -120 40 Q -140 0 -120 -40 Z" fill="#D6DADE" stroke={INK} strokeWidth={7} />
      <ellipse cx={130} cy={0} rx={14} ry={42} fill="#20262E" stroke={INK} strokeWidth={5} />
    </g>
    {/* icy water washing over the outer wing */}
    <path d={`M${f(0.55, -0.1)} Q ${wingPt(0.75, 0.5)[0]} ${wingPt(0.75, 0.5)[1] - 20 + 6 * sn(t * 0.1)} ${f(0.6, 1.1)} L ${f(1.1, 1.2)} L ${f(1.1, -0.2)} Z`} fill="#6E8C9A" opacity={0.5} />
    {Array.from({ length: 5 }).map((_, i) => { const u = 0.6 + i * 0.09, [x, y] = wingPt(u, 0.5); return <path key={i} d={`M${x - 60} ${y + 4 * sn(t * 0.12 + i)} q 30 -8 60 0 t 60 0`} fill="none" stroke="#E6EEF0" strokeWidth={4} opacity={0.6} />; })}
  </g>;
};
// a little ring of water round someone's ankles (drawn over the feet)
export const Ankles: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={-6} rx={74} ry={20} fill="#6E8C9A" opacity={0.85} />
  <ellipse cx={0} cy={-10} rx={64 + 6 * sn(t * 0.15)} ry={14} fill="none" stroke="#E6EEF0" strokeWidth={4} opacity={0.8} />
</g>;
