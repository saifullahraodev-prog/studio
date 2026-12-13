// Stickbelievable Short #15 props: Stella Liebeck and the McDonald's hot coffee case (Albuquerque 1992, trial 1994).
// Kit rules v3 (owner 2026-12-13: "objects more realistic than AI-made, backgrounds more interesting"):
// - every surface = base colour + a material gradient + a shadow side + ONE hard highlight + a contact shadow, 5 px outline
// - material detail where it reads at phone size: styrofoam dimples, wood grain, glass reflections, chrome, fabric folds
// - backgrounds are built in depth layers (far / mid / near) so the camera's Lyr blur + parallax gives real depth of field
// No logos are drawn (no arches): the restaurant is shown as a generic 1990s drive-through. No injuries are shown.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat } from "./saccharin-kit";

export { WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, Mat, lw };
export const FOAM = "#F3EFE6", COFFEE = "#5A3416", CAR_RED = "#A3322C", CHROME = "#C9CFD6", NIGHT_BLUE = "#2A3A5C";
type P = [number, number];

// ---------- the cup (origin = bottom centre; ~200 px tall at s=1) ----------
// tip: 0 upright .. 1 tipped over towards +x (lid off at tip > 0.2) ; steam 0..1
export const Cup: React.FC<{ x: number; y: number; s: number; id: string; t?: number; tip?: number; steam?: number; lid?: number; rot?: number }> =
  ({ x, y, s, id, t = 0, tip = 0, steam = 1, lid = 1, rot = 0 }) => {
  const L = lw(s), a = rot + tip * 95;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={90} id={`${id}-cs`} op={0.35 * (1 - tip)} />
    <g transform={`rotate(${a} ${tip > 0 ? 60 : 0} 0)`}>
      <defs>
        <linearGradient id={`${id}-fm`} x1="0" x2="1"><stop offset="0" stopColor="#D9D3C6" /><stop offset="0.3" stopColor="#FFFFFF" /><stop offset="0.62" stopColor={FOAM} /><stop offset="1" stopColor="#BEB6A6" /></linearGradient>
        <linearGradient id={`${id}-ld`} x1="0" x2="1"><stop offset="0" stopColor="#E8E4DA" /><stop offset="0.4" stopColor="#FFFFFF" /><stop offset="1" stopColor="#C8C2B6" /></linearGradient>
      </defs>
      <path d="M-62 -200 L -46 0 H 46 L 62 -200 Z" fill={`url(#${id}-fm)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      {/* styrofoam bead texture + rolled rim */}
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={-44 + rnd(i * 3) * 88} cy={-190 + rnd(i * 7) * 180} r={1.6} fill="#CFC8BA" opacity={0.6} />)}
      <path d="M-40 -186 L -30 -14" stroke="#fff" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
      <path d="M40 -186 L 32 -14" stroke="#A89F8E" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
      <rect x={-66} y={-208} width={132} height={14} rx={7} fill="#FBF9F4" stroke={INK} strokeWidth={L * 0.8} />
      {lid > 0.5 ? <g>
        <path d="M-70 -206 Q -70 -232 -40 -236 H 40 Q 70 -232 70 -206 Z" fill={`url(#${id}-ld)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        <rect x={10} y={-246} width={34} height={14} rx={5} fill="#F4F1EA" stroke={INK} strokeWidth={L * 0.7} />
        <path d="M-50 -228 H 30" stroke="#fff" strokeWidth={5} opacity={0.8} strokeLinecap="round" />
      </g> : <ellipse cx={0} cy={-206} rx={58} ry={12} fill={COFFEE} stroke={INK} strokeWidth={L * 0.7} />}
    </g>
    {/* steam: soft wisps rising and drifting */}
    {steam > 0 && Array.from({ length: 4 }).map((_, i) => { const k = ((t * 0.012 + i / 4) % 1), sx = Math.sin(t * 0.05 + i * 1.7) * 18 * k;
      return <path key={i} d={`M${-20 + i * 14 + sx} ${-250 - k * 220} q 18 -30 0 -60 q -18 -30 0 -60`} fill="none" stroke="#FFFFFF" strokeWidth={12 - k * 6} strokeLinecap="round" opacity={steam * (1 - k) * 0.55} />; })}
  </g>;
};
// the spill: an arc of coffee from (x, y) with droplets; k 0..1
export const Spill: React.FC<{ x: number; y: number; k: number; dir?: number }> = ({ x, y, k, dir = 1 }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k * 3)}>
    <path d={`M${x} ${y} q ${dir * 90 * k} ${-40 * k} ${dir * 150 * k} ${120 * k}`} fill="none" stroke={COFFEE} strokeWidth={26} strokeLinecap="round" />
    <path d={`M${x} ${y} q ${dir * 90 * k} ${-40 * k} ${dir * 150 * k} ${120 * k}`} fill="none" stroke="#9A6A3A" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={x + dir * (40 + rnd(i) * 160) * k} cy={y - 30 + rnd(i * 5) * 170 * k} r={5 + rnd(i * 3) * 7} fill={COFFEE} />)}
    {Array.from({ length: 5 }).map((_, i) => <path key={`s${i}`} d={`M${x + dir * (30 + i * 30) * k} ${y - 40 - i * 10} q 14 -30 0 -60`} fill="none" stroke="#fff" strokeWidth={9} opacity={0.5 * k} strokeLinecap="round" />)}
  </g>
);

// ---------- 1989 hatchback, side view (origin = ground under the middle; faces +x) ----------
// draw order: <Car part="back"/> (cabin + seats), the occupants, then <Car part="front"/> (door panel, wheels, glass glare)
export const Car: React.FC<{ x: number; y: number; s: number; id: string; part: "back" | "front"; dist?: number; c?: string }> = ({ x, y, s, id, part, dist = 0, c = CAR_RED }) => {
  const L = lw(s), spin = (dist / 60) * (180 / Math.PI);
  const body = "M-430 -70 Q -440 -150 -380 -170 L -250 -190 Q -160 -300 -40 -310 L 120 -305 Q 250 -290 330 -190 L 420 -165 Q 470 -150 466 -80 L 460 -40 H -430 Z";
  if (part === "back") return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={520} id={`${id}-cs`} op={0.5} />
    {/* cabin interior seen through the windows */}
    <path d="M-235 -196 Q -150 -292 -40 -300 L 120 -296 Q 230 -282 310 -196 Z" fill="#3A3634" />
    <path d="M-150 -196 Q -150 -250 -110 -258 Q -80 -258 -80 -196 Z" fill="#2A2624" />
    <path d="M60 -196 Q 60 -252 100 -260 Q 130 -258 132 -196 Z" fill="#2A2624" />
  </g>;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`${id}-bd`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC(c, "#FFFFFF", 0.35)} /><stop offset="0.35" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, 0.55)} /></linearGradient>
      <linearGradient id={`${id}-gl`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.45} /><stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.05} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0.25} /></linearGradient>
      <clipPath id={`${id}-win`}><path d="M-235 -196 Q -150 -292 -40 -300 L 120 -296 Q 230 -282 310 -196 Z" /></clipPath>
    </defs>
    {/* body with the window cut out (evenodd) */}
    <path d={`${body} M-235 -196 Q -150 -292 -40 -300 L 120 -296 Q 230 -282 310 -196 Z`} fillRule="evenodd" fill={`url(#${id}-bd)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    <path d="M-240 -196 Q -150 -296 -40 -305 L 120 -300 Q 232 -286 314 -196" fill="none" stroke="#1E1E22" strokeWidth={10} />
    <path d="M40 -300 V -196" stroke="#1E1E22" strokeWidth={14} />
    {/* glass glare over the cabin */}
    <g clipPath={`url(#${id}-win)`}><rect x={-240} y={-310} width={560} height={120} fill={`url(#${id}-gl)`} /><path d="M-120 -310 L -200 -190 M-60 -310 L -140 -190" stroke="#fff" strokeWidth={18} opacity={0.18} /></g>
    {/* door seam, handle, side trim, lights, bumper */}
    <path d="M40 -190 V -50 M-210 -190 Q -230 -120 -220 -50" fill="none" stroke={shadeOf(c, 0.6)} strokeWidth={4} />
    <rect x={-20} y={-160} width={44} height={10} rx={5} fill={CHROME} stroke={INK} strokeWidth={3} />
    <path d="M-420 -100 H 455" stroke="#1E1E22" strokeWidth={14} /><path d="M-420 -104 H 455" stroke="#fff" strokeWidth={3} opacity={0.25} />
    <path d="M-370 -186 L -250 -194" stroke="#fff" strokeWidth={6} opacity={0.55} strokeLinecap="round" />
    <rect x={432} y={-150} width={30} height={26} rx={6} fill="#FFF1C0" stroke={INK} strokeWidth={3} />
    <rect x={-436} y={-150} width={20} height={30} rx={5} fill="#C8302A" stroke={INK} strokeWidth={3} />
    {/* wheels */}
    {[-270, 290].map((wx) => <g key={wx} transform={`translate(${wx} -40)`}>
      <circle r={74} fill="#1C1C1E" stroke={INK} strokeWidth={L} /><circle r={44} fill={CHROME} stroke={INK} strokeWidth={4} />
      <g transform={`rotate(${spin})`}>{Array.from({ length: 5 }).map((_, i) => <path key={i} d="M0 -8 L 0 -40" transform={`rotate(${i * 72})`} stroke="#8A9098" strokeWidth={9} strokeLinecap="round" />)}</g>
      <circle r={10} fill="#5A6068" /><path d="M-30 -30 A 42 42 0 0 1 20 -38" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
    </g>)}
  </g>;
};

// ---------- New Mexico: far mesas (z far), desert floor, road ----------
export const Mesas: React.FC<{ id: string; dusk?: number }> = ({ id, dusk = 0 }) => (
  <g>
    <defs><linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC("#7FB0D8", "#5B4B8A", dusk)} /><stop offset="0.7" stopColor={mixC("#CFE3EE", "#F2A26A", dusk)} /><stop offset="1" stopColor={mixC("#F3E6D0", "#F7C98A", dusk)} /></linearGradient></defs>
    <rect x={-400} y={-400} width={1900} height={1700} fill={`url(#${id}-sk)`} />
    <path d="M-400 1050 L -250 1050 L -200 900 L 120 890 L 170 1050 L 420 1050 L 470 960 L 860 950 L 900 1050 L 1500 1050 V 1300 H -400 Z" fill={mixC("#B9785A", "#8A4E44", dusk)} />
    <path d="M-200 900 L 120 890 L 128 912 L -194 922 Z M470 960 L 860 950 L 866 968 L 476 978 Z" fill="#E0A27A" opacity={0.7} />
    <path d="M-400 1100 Q 300 1060 1500 1110 V 1300 H -400 Z" fill={mixC("#C9A47A", "#9A7058", dusk)} />
  </g>
);
export const Desert: React.FC<{ id: string; y: number; road?: boolean }> = ({ id, y, road = true }) => (
  <g>
    <Mat id={`${id}-sd`} c="#D9B98A" v hi={1.1} lo={0.82} />
    <rect x={-400} y={y} width={1900} height={2400 - y} fill={`url(#${id}-sd)`} />
    {road && <><rect x={-400} y={y + 120} width={1900} height={260} fill="#5E5A56" /><path d={`M-400 ${y + 250} H 1500`} stroke="#F2D06A" strokeWidth={8} strokeDasharray="70 60" />
      <path d={`M-400 ${y + 124} H 1500`} stroke="#8A8580" strokeWidth={5} /></>}
    {Array.from({ length: 14 }).map((_, i) => { const sx = -350 + rnd(i * 5) * 1800, sy = y + 20 + rnd(i * 9) * (road ? 80 : 400);
      return <g key={i}><ellipse cx={sx} cy={sy} rx={40 + rnd(i) * 40} ry={20} fill="#8A9A5A" stroke={INK} strokeWidth={3} /><ellipse cx={sx - 10} cy={sy - 6} rx={20} ry={8} fill="#A8B878" /></g>; })}
  </g>
);

// ---------- the drive-through window (origin = ground at the window's left edge) ----------
export const DriveThru: React.FC<{ x: number; y: number; s: number; id: string; open?: number; t?: number }> = ({ x, y, s, id, open = 1, t = 0 }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-br`} c="#B8866A" hi={1.15} lo={0.75} />
    <rect x={-300} y={-900} width={1300} height={900} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M-300 ${-880 + i * 56} H 1000`} stroke={shadeOf("#B8866A", 0.82)} strokeWidth={3} />)}
    {/* awning */}
    <path d="M-40 -760 H 560 L 600 -680 H -80 Z" fill="#C9A24A" stroke={INK} strokeWidth={L} strokeLinejoin="round" />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-40 + i * 100} -760 L ${-80 + i * 113} -680`} stroke={shadeOf("#C9A24A", 0.78)} strokeWidth={5} />)}
    {/* window: warm interior, a server's arm hands out the cup */}
    <rect x={0} y={-620} width={460} height={380} fill="#3A3028" stroke={INK} strokeWidth={L} />
    <rect x={12} y={-608} width={436} height={356} fill="#FFE2A8" opacity={0.85} />
    {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={40 + i * 105} y={-590} width={80} height={60} rx={6} fill="#E9C27A" opacity={0.6} />)}
    <rect x={12} y={-608} width={436 * (1 - open * 0.5)} height={356} fill="#BFD6E0" opacity={0.35} />
    <path d="M30 -600 L 140 -260" stroke="#fff" strokeWidth={14} opacity={0.25} />
    <rect x={-20} y={-250} width={500} height={30} fill="#9AA2AA" stroke={INK} strokeWidth={L * 0.8} />
    {/* menu board on a post (generic text) */}
    <g transform="translate(760 0)"><rect x={-14} y={-560} width={28} height={560} fill="#5A5A5A" stroke={INK} strokeWidth={L * 0.8} />
      <rect x={-150} y={-820} width={300} height={280} rx={12} fill="#2A2A2E" stroke={INK} strokeWidth={L} />
      <Tx x={0} y={-770} size={34} w={900} c="#F2D06A">MENU</Tx>
      {Array.from({ length: 5 }).map((_, i) => <g key={i}><rect x={-120} y={-740 + i * 38} width={150} height={12} rx={4} fill="#E9E4DA" opacity={0.7} /><rect x={60} y={-740 + i * 38} width={60} height={12} rx={4} fill="#F2D06A" opacity={0.8} /></g>)}
      <Tx x={0} y={-560 + 0} size={20} w={700} c="#E9E4DA">COFFEE 49¢</Tx></g>
    <rect x={-300} y={-900} width={1300} height={900} fill="#FFE7B8" opacity={0.04 + 0.02 * Math.sin(t * 0.1)} />
  </g>;
};

// ---------- hospital room (soft, nothing graphic) ----------
export const Hospital: React.FC<{ id: string; t?: number }> = ({ id, t = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#DCE6E4" />
    <rect x={-400} y={1500} width={1900} height={900} fill="#BFCBC8" />
    <path d="M-400 1500 H 1500" stroke="#9AA8A4" strokeWidth={10} />
    {/* window with blinds + daylight */}
    <g transform="translate(560 260)"><rect x={0} y={0} width={420} height={520} fill="#EAF2F6" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={6} y={8 + i * 36} width={408} height={22} fill="#F6F4EE" stroke="#C9C4B8" strokeWidth={2} />)}
      <rect x={-14} y={514} width={448} height={20} fill="#E9E4DA" stroke={INK} strokeWidth={4} /></g>
    {/* heart monitor */}
    <g transform="translate(-60 700)"><rect x={0} y={0} width={300} height={220} rx={14} fill="#3A4048" stroke={INK} strokeWidth={6} />
      <rect x={18} y={18} width={264} height={150} rx={6} fill="#0E1A16" />
      <path d={Array.from({ length: 34 }).map((_, i) => { const xx = 22 + i * 7.6, ph = (i + Math.floor(t * 0.5)) % 17; const yy = ph === 8 ? 40 : ph === 9 ? 140 : ph === 10 ? 80 : 98; return `${i ? "L" : "M"}${xx} ${yy}`; }).join(" ")} fill="none" stroke="#6AE89A" strokeWidth={4} strokeLinejoin="round" />
      <Tx x={240} y={200} size={26} w={800} c="#6AE89A">72</Tx>
      <rect x={140} y={220} width={20} height={400} fill="#8A9098" /></g>
    {/* IV stand */}
    <g transform="translate(980 1500)"><path d="M0 0 V -900 M-60 -900 H 60" stroke="#9AA2AA" strokeWidth={10} strokeLinecap="round" />
      <rect x={-40} y={-880} width={70} height={120} rx={14} fill="#E9F2F6" stroke={INK} strokeWidth={4} opacity={0.9} /><rect x={-34} y={-830} width={58} height={64} rx={10} fill="#BFE0EA" /></g>
  </g>
);
export const Bed: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={520} id={`${id}-bs`} op={0.35} />
    <rect x={-500} y={-60} width={1000} height={60} fill="#9AA2AA" stroke={INK} strokeWidth={L} />
    <Mat id={`${id}-bl`} c="#C9DCE6" v hi={1.12} lo={0.82} />
    <path d="M-500 -60 Q -500 -170 -380 -180 H 470 Q 510 -170 500 -60 Z" fill={`url(#${id}-bl)`} stroke={INK} strokeWidth={L} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${-300 + i * 160} -170 Q ${-260 + i * 160} -110 ${-300 + i * 160} -70`} fill="none" stroke="#A8BCC8" strokeWidth={4} />)}
    <path d="M-380 -176 H 300" stroke="#fff" strokeWidth={6} opacity={0.6} />
    <rect x={500} y={-280} width={24} height={280} rx={8} fill="#9AA2AA" stroke={INK} strokeWidth={L * 0.8} />
  </g>;
};

// ---------- paperwork ----------
export const Letter: React.FC<{ x: number; y: number; s: number; id: string; rot?: number; head?: string; big?: string; bigC?: string; k?: number }> = ({ x, y, s, id, rot = 0, head = "", big, bigC = INK, k = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ContactShadow x={0} y={210} rx={180} id={`${id}-ls`} op={0.3} />
    <rect x={-170} y={-210} width={340} height={420} fill={PAPERC} stroke={INK} strokeWidth={6} />
    <path d="M-170 -210 L 170 -210 L 170 -180 Q 0 -196 -170 -180 Z" fill="#fff" opacity={0.45} />
    {head && <Tx x={0} y={-150} size={28} w={900}>{head}</Tx>}
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-130 ${-100 + i * 30} H ${i === 7 ? 0 : 130}`} stroke="#8A8070" strokeWidth={6} opacity={Math.min(1, Math.max(0, k * 9 - i))} />)}
    {big && <Tx x={0} y={180} size={78} w={900} c={bigC}>{big}</Tx>}
  </g>
);
export const Bills: React.FC<{ x: number; y: number; s: number; n: number }> = ({ x, y, s, n }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${(rnd(i) - 0.5) * 160} ${-i * 14}) rotate(${(rnd(i * 3) - 0.5) * 24})`}>
      <rect x={-130} y={-80} width={260} height={160} fill={["#F4F0E6", "#EAF0F4", "#F6EEDC"][i % 3]} stroke={INK} strokeWidth={5} />
      <rect x={-110} y={-60} width={120} height={14} fill="#5A6A7A" opacity={0.6} />
      {[0, 1, 2].map((j) => <rect key={j} x={-110} y={-30 + j * 24} width={180} height={8} fill="#9A9488" />)}
      <Tx x={80} y={60} size={30} w={900} c={RED}>{["$2,380", "$5,120", "$3,000", "$1,940"][i % 4]}</Tx></g>)}
  </g>
);
// a stack of complaint folders (n folders, grows with k)
export const Files: React.FC<{ x: number; y: number; s: number; n: number; id: string }> = ({ x, y, s, n, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={6} rx={200} id={`${id}-fs`} op={0.4} />
    {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${(rnd(i) - 0.5) * 24} ${-i * 22})`}>
      <rect x={-160} y={-22} width={320} height={22} rx={3} fill={["#D9B86A", "#C9A85A", "#E2C47A"][i % 3]} stroke={INK} strokeWidth={4} />
      <rect x={-150} y={-26} width={300} height={6} fill="#F4F0E6" /></g>)}
  </g>
);

// ---------- the courtroom (layers: far wall, mid bench/jury box) ----------
export const CourtWall: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Mat id={`${id}-wd`} c="#7A5236" hi={1.18} lo={0.7} />
    <rect x={-400} y={-400} width={1900} height={2800} fill="#E2D6BE" />
    <rect x={-400} y={700} width={1900} height={1700} fill={`url(#${id}-wd)`} />
    {Array.from({ length: 10 }).map((_, i) => <g key={i}><rect x={-380 + i * 200} y={760} width={170} height={500} rx={8} fill="none" stroke={shadeOf("#7A5236", 0.7)} strokeWidth={6} />
      <path d={`M${-370 + i * 200} 780 V 1240`} stroke="#fff" strokeWidth={4} opacity={0.12} /></g>)}
    {/* tall windows with daylight + a round seal (generic) */}
    {[-200, 880].map((wx) => <g key={wx}><rect x={wx} y={-100} width={260} height={700} rx={120} fill="#F4F2EA" stroke={INK} strokeWidth={6} />
      <path d={`M${wx + 130} -100 V 600 M${wx} 300 H ${wx + 260}`} stroke="#C9BFA8" strokeWidth={8} /></g>)}
    <circle cx={540} cy={420} r={150} fill="#C9A24A" stroke={INK} strokeWidth={6} /><circle cx={540} cy={420} r={118} fill="none" stroke="#8A6A2A" strokeWidth={5} />
    <Tx x={540} y={436} size={34} w={900} c="#5A4214">COURT</Tx>
  </g>
);
export const JudgeBench: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-jb`} c="#6A4228" hi={1.25} lo={0.68} />
    <rect x={-420} y={-360} width={840} height={360} fill={`url(#${id}-jb)`} stroke={INK} strokeWidth={L} />
    <rect x={-440} y={-380} width={880} height={36} rx={6} fill="#5A3620" stroke={INK} strokeWidth={L} />
    <path d="M-430 -374 H 430" stroke="#fff" strokeWidth={5} opacity={0.3} />
    {[-280, 0, 280].map((px) => <rect key={px} x={px - 110} y={-320} width={220} height={280} rx={8} fill="none" stroke={shadeOf("#6A4228", 0.7)} strokeWidth={6} />)}
  </g>;
};
export const Gavel: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-8} y={-10} width={16} height={170} rx={7} fill={WOOD} stroke={INK} strokeWidth={4} />
    <rect x={-56} y={-46} width={112} height={44} rx={10} fill={WOOD_D} stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-40} width={12} height={32} fill={BRASS} /><rect x={48} y={-40} width={12} height={32} fill={BRASS} />
    <path d="M-40 -38 H 30" stroke="#fff" strokeWidth={4} opacity={0.35} />
  </g>
);
export const JuryRail: React.FC<{ y: number; id: string }> = ({ y, id }) => (
  <g>
    <Mat id={`${id}-jr`} c="#7A5236" v hi={1.3} lo={0.7} />
    <rect x={-400} y={y} width={1900} height={500} fill={`url(#${id}-jr)`} />
    <rect x={-400} y={y - 24} width={1900} height={30} rx={8} fill="#5A3620" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={-380 + i * 120} y={y + 40} width={70} height={420} rx={10} fill="none" stroke={shadeOf("#7A5236", 0.75)} strokeWidth={5} />)}
    <path d={`M-400 ${y - 18} H 1500`} stroke="#fff" strokeWidth={5} opacity={0.3} />
  </g>
);

// ---------- 1994 living room TV (origin = bottom centre of the cabinet); children = what's on screen (in 480x360 screen space) ----------
export const TV: React.FC<{ x: number; y: number; s: number; id: string; t?: number; children?: React.ReactNode }> = ({ x, y, s, id, t = 0, children }) => {
  const L = lw(s);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ContactShadow x={0} y={4} rx={360} id={`${id}-ts`} op={0.45} />
    <Mat id={`${id}-cab`} c="#4A3A2E" hi={1.25} lo={0.65} />
    <rect x={-330} y={-520} width={660} height={500} rx={30} fill={`url(#${id}-cab)`} stroke={INK} strokeWidth={L} />
    <defs><clipPath id={`${id}-scr`}><rect x={-270} y={-470} width={480} height={360} rx={40} /></clipPath>
      <radialGradient id={`${id}-glass`} cx="0.35" cy="0.3"><stop offset="0" stopColor="#fff" stopOpacity={0.28} /><stop offset="0.6" stopColor="#fff" stopOpacity={0} /></radialGradient></defs>
    <rect x={-270} y={-470} width={480} height={360} rx={40} fill="#1A2230" />
    <g clipPath={`url(#${id}-scr)`}><g transform="translate(-270 -470)">{children}</g>
      {Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-270} y={-470 + i * 12 + ((t * 2) % 12)} width={480} height={3} fill="#000" opacity={0.12} />)}</g>
    <rect x={-270} y={-470} width={480} height={360} rx={40} fill={`url(#${id}-glass)`} stroke={INK} strokeWidth={L} />
    {[0, 1, 2].map((i) => <circle key={i} cx={262} cy={-420 + i * 70} r={18} fill="#8A7A6A" stroke={INK} strokeWidth={4} />)}
    <rect x={-300} y={-20} width={40} height={20} fill="#2A2420" /><rect x={260} y={-20} width={40} height={20} fill="#2A2420" />
  </g>;
};
export const LivingRoom: React.FC<{ id: string; t?: number }> = ({ id, t = 0 }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#C9B89A" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-400 + i * 170} -400 V 1600`} stroke="#BFAE90" strokeWidth={50} opacity={0.5} />)}
    <rect x={-400} y={1600} width={1900} height={800} fill="#7A6A56" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M-400 ${1620 + i * i * 14} H 1500`} stroke="#6A5A48" strokeWidth={4} />)}
    {/* lamp glow + framed photos */}
    <g transform="translate(-160 900)"><rect x={-10} y={0} width={20} height={700} fill="#5A4A3A" /><path d="M-90 0 L 90 0 L 60 -150 L -60 -150 Z" fill="#F2DDB0" stroke={INK} strokeWidth={5} /></g>
    <circle cx={-160} cy={850} r={260 + Math.sin(t * 0.05) * 6} fill="#FFE2A0" opacity={0.25} />
    {[[700, 500], [900, 640]].map(([fx, fy], i) => <g key={i}><rect x={fx} y={fy} width={150} height={190} fill="#E9E4DA" stroke="#5A4A3A" strokeWidth={14} /><rect x={fx + 20} y={fy + 20} width={110} height={150} fill={["#9AB0C0", "#C9A88A"][i]} /></g>)}
  </g>
);
// headline card on the TV screen (480x360 space)
export const Newscast: React.FC<{ line1: string; line2: string; t: number }> = ({ line1, line2, t }) => (
  <g>
    <rect width={480} height={360} fill="#1E3A6A" />
    <rect x={0} y={250} width={480} height={110} fill="#C8302A" />
    <Tx x={240} y={290} size={30} w={900} c="#FFFFFF">{line1}</Tx>
    <Tx x={240} y={334} size={26} w={800} c="#FFE7B8">{line2}</Tx>
    <circle cx={240} cy={120} r={70} fill="#F3EFE6" /><path d="M200 140 Q 240 170 280 140" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <rect x={190} y={60} width={100} height={20} rx={8} fill="#F3EFE6" />
    <rect x={20} y={20} width={90} height={34} rx={6} fill="#C8302A" /><Tx x={65} y={46} size={22} w={900} c="#fff">LIVE</Tx>
    <rect x={0} y={0} width={480} height={360} fill="#fff" opacity={0.03 * (1 + Math.sin(t * 0.7))} />
  </g>
);
