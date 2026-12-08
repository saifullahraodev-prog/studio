// Stickbelievable Short #10 props: Bertha Benz and the first long-distance drive (Mannheim -> Pforzheim, August 1888).
// Owner 2026-12-08: "objects more accurate like the real ones, vehicles proper, buildings like the real designs".
// The car follows photos of the surviving 1888 Patent-Motorwagen (Model 2, dark green body with red lines, green buttoned
// leather bench, wooden spoked wheels, brass carriage lamps) and the 1888 Illustrirte Zeitung engraving (three wheels, steering
// lever on a vertical post, single cylinder + flywheel at the rear, chain drive). Real proportions (1 unit ~ 4 mm, matching the
// cast): length ~675, rear wheel radius 145, front 92, wheelbase 394.
// Same kit rules: base colour + one material gradient (Mat), one shadow side, one highlight, contact shadow, 5 px screen outline.
import React from "react";
import { INK, shadeOf } from "./char";
import { rnd } from "./morgan";
import { lw, WOOD, WOOD_D, BRASS, PAPERC, RED } from "./benedictus-kit";
import { ContactShadow, IRON, IRON_L, Mat, mixC, Tx } from "./goodyear-kit";

export { WOOD, WOOD_D, BRASS, PAPERC, RED, mixC, Tx, ContactShadow, IRON, IRON_L, Mat, lw };
export const BENZ_GREEN = "#24493A", BENZ_SEAT = "#2F5A45", PIN = "#B0352F", SPOKE = "#3A2A20", TYRE = "#2A2522", COPPER = "#B8693A",
  PLASTER = ["#E8D9B8", "#E9C9A8", "#D8D2BE", "#EBDCC0", "#D9BFA0"], SANDSTONE = "#B5654A", SANDSTONE_L = "#C98A6C", ROOF = "#9A4B38",
  SHUTTER = "#3E6B52", TIMBER = "#4A3324", COBBLE = "#8E8579", DIRT = "#B59A72";

// ---------- wheels: wooden spokes, wooden felloe, iron tyre, brass hub cap ----------
export const SpokeWheel: React.FC<{ x: number; y: number; r: number; spin: number; n?: number; s: number; id: string; blur?: number }> = ({ x, y, r, spin, n = 12, s, id, blur = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="none" stroke={INK} strokeWidth={L * 2 + r * 0.1} />
      <circle r={r - r * 0.05} fill="none" stroke={TYRE} strokeWidth={r * 0.1} />
      <circle r={r * 0.86} fill="none" stroke={SPOKE} strokeWidth={r * 0.09} />
      <circle r={r * 0.81} fill="none" stroke={INK} strokeWidth={L * 0.7} />
      <circle r={r * 0.91} fill="none" stroke={INK} strokeWidth={L * 0.7} />
      <g transform={`rotate(${spin})`} opacity={1 - blur * 0.55}>
        {Array.from({ length: n }).map((_, i) => { const a = (i / n) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
          return <g key={i}><path d={`M${c * r * 0.14} ${sn * r * 0.14} L ${c * r * 0.82} ${sn * r * 0.82}`} stroke={INK} strokeWidth={r * 0.06 + L} strokeLinecap="round" />
            <path d={`M${c * r * 0.14} ${sn * r * 0.14} L ${c * r * 0.82} ${sn * r * 0.82}`} stroke={SPOKE} strokeWidth={r * 0.06} strokeLinecap="round" /></g>; })}
      </g>
      {blur > 0 && <circle r={r * 0.82} fill={SPOKE} opacity={blur * 0.45} />}
      <circle r={r * 0.16} fill={SPOKE} stroke={INK} strokeWidth={L} />
      <circle r={r * 0.09} fill={BRASS} stroke={INK} strokeWidth={L * 0.7} />
      <path d={`M${-r * 0.62} ${-r * 0.62} A ${r * 0.88} ${r * 0.88} 0 0 1 ${r * 0.3} ${-r * 0.83}`} fill="none" stroke="#fff" strokeWidth={r * 0.03} opacity={0.25} strokeLinecap="round" />
      <defs><radialGradient id={`${id}-wg`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity={0.12} /><stop offset="1" stopColor="#000" stopOpacity={0.18} /></radialGradient></defs>
      <circle r={r * 0.82} fill={`url(#${id}-wg)`} />
    </g>
  );
};

// ---------- THE PATENT-MOTORWAGEN (side view, facing right). Origin = ground under the rear axle ----------
export const CAR = { rearX: 0, rearR: 145, frontX: 394, frontR: 92, seatX: 40, seatY: -330, tillerX: 206, tillerY: -400, tankX: -88, tankY: -330, brakeX: 104, brakeY: -246,
  pipeX: -40, pipeY: -252, wireX: -70, wireY: -214, lampX: 286, lampY: -372 };
export const Motorwagen: React.FC<{ x: number; y: number; s: number; id: string; dist?: number; t?: number; steam?: number; smoke?: number; lamps?: number; flip?: boolean;
  riders?: React.ReactNode; front?: React.ReactNode; brakeSmoke?: number; bob?: number; blur?: number; sale?: boolean }> =
  ({ x, y, s, id, dist = 0, t = 0, steam = 0, smoke = 0, lamps = 0, flip, riders, front, brakeSmoke = 0, bob = 0, blur = 0, sale }) => {
  const L = lw(s), spinR = (dist / CAR.rearR) * (180 / Math.PI), spinF = (dist / CAR.frontR) * (180 / Math.PI), fly = (dist / 60) * 360;
  const by = Math.sin(t * 0.9) * 1.6 * bob; // engine shake
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Mat id={`${id}-bd`} c={BENZ_GREEN} v hi={1.28} lo={0.62} />
      <Mat id={`${id}-st`} c={BENZ_SEAT} v hi={1.3} lo={0.6} />
      <Mat id={`${id}-br`} c={BRASS} hi={1.35} lo={0.62} />
      <Mat id={`${id}-cu`} c={COPPER} hi={1.3} lo={0.6} />
      <ContactShadow x={190} y={2} rx={420} op={0.4} id={`${id}-cs`} />
      {/* far-side rear wheel + far lamp (darker, behind) */}
      <g opacity={0.9}><SpokeWheel x={-14} y={-CAR.rearR - 2} r={CAR.rearR} spin={spinR} s={s} id={`${id}-w0`} blur={blur} /></g>
      <rect x={-14 - CAR.rearR} y={-CAR.rearR * 2 - 6} width={CAR.rearR * 2} height={CAR.rearR * 2 + 6} fill="#000" opacity={0.25} rx={CAR.rearR} />
      <g transform={`translate(0 ${by})`}>
        {/* frame: iron tube from the rear axle to the front fork, rear springs */}
        <path d={`M-30 -200 Q 150 -214 ${CAR.frontX - 20} -196 L ${CAR.frontX} ${-CAR.frontR}`} fill="none" stroke={INK} strokeWidth={14 + L} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M-30 -200 Q 150 -214 ${CAR.frontX - 20} -196 L ${CAR.frontX} ${-CAR.frontR}`} fill="none" stroke={IRON_L} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M${CAR.frontX - 30} -214 Q ${CAR.frontX - 2} -224 ${CAR.frontX + 26} -214 Q ${CAR.frontX - 2} -204 ${CAR.frontX - 30} -214 Z`} fill={IRON_L} stroke={INK} strokeWidth={L * 0.7} />
        <path d="M-60 -196 Q 0 -178 60 -196 M-60 -206 Q 0 -224 60 -206" fill="none" stroke={IRON} strokeWidth={8} strokeLinecap="round" />
        {/* engine at the rear: flywheel, cylinder, water tank (hopper) with neck, fuel line + carburettor */}
        <g transform={`translate(-150 -238) rotate(${fly})`}>
          <circle r={62} fill={IRON} stroke={INK} strokeWidth={L} />
          <circle r={50} fill="none" stroke={IRON_L} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 0 L ${Math.cos(i * 1.571) * 50} ${Math.sin(i * 1.571) * 50}`} stroke={IRON_L} strokeWidth={9} />)}
          <circle r={11} fill={IRON_L} stroke={INK} strokeWidth={L * 0.8} />
        </g>
        <rect x={-118} y={-262} width={96} height={52} rx={10} fill={IRON} stroke={INK} strokeWidth={L} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-108 + i * 18} -262 V -210`} stroke={IRON_L} strokeWidth={5} />)}
        <rect x={-126} y={-352} width={76} height={92} rx={12} fill={`url(#${id}-cu)`} stroke={INK} strokeWidth={L} />
        <rect x={-100} y={-372} width={24} height={22} rx={4} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
        <path d="M-120 -330 H -56 M-120 -290 H -56" stroke={shadeOf(COPPER, 0.6)} strokeWidth={4} />
        <path d="M-114 -344 Q -112 -300 -116 -268" stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" fill="none" />
        <path d={`M-50 -300 Q -36 -296 ${CAR.pipeX} ${CAR.pipeY} L ${CAR.pipeX - 4} -222`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d={`M-50 -300 Q -36 -296 ${CAR.pipeX} ${CAR.pipeY} L ${CAR.pipeX - 4} -222`} fill="none" stroke={BRASS} strokeWidth={5} strokeLinecap="round" />
        <rect x={-30} y={-236} width={26} height={30} rx={4} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L * 0.8} />
        {/* ignition wire (red insulated) from the coil to the plug */}
        <path d={`M-20 -206 Q ${CAR.wireX + 10} -190 ${CAR.wireX} ${CAR.wireY} Q -84 -232 -96 -236`} fill="none" stroke="#7A2A22" strokeWidth={4} strokeLinecap="round" />
        {/* belt from the flywheel hub to the countershaft pulley, chain to the rear sprocket */}
        <path d="M-150 -258 L 40 -222 M-150 -218 L 40 -190" stroke="#6A4A30" strokeWidth={6} strokeLinecap="round" />
        <circle cx={40} cy={-206} r={18} fill={IRON_L} stroke={INK} strokeWidth={L * 0.8} />
        <path d={`M40 -224 L 0 ${-CAR.rearR - 30} M40 -188 L 0 ${-CAR.rearR + 30}`} stroke={INK} strokeWidth={5} strokeDasharray="5 3" />
      </g>
      {/* near rear wheel */}
      <SpokeWheel x={0} y={-CAR.rearR} r={CAR.rearR} spin={spinR} s={s} id={`${id}-w1`} blur={blur} />
      {/* wooden brake block on the rear tyre + lever */}
      <g transform={`translate(0 ${by})`}>
        <path d={`M${CAR.brakeX + 10} ${CAR.brakeY - 10} L 150 -300`} stroke={IRON} strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(${CAR.brakeX} ${CAR.brakeY}) rotate(52)`}><rect x={-22} y={-9} width={44} height={18} rx={4} fill="#8A6A48" stroke={INK} strokeWidth={L * 0.8} /></g>
        {/* body: carriage box with curved lower edge, red pinstripes; front splash board */}
        <path d="M-74 -300 L 250 -300 Q 262 -258 240 -214 Q 120 -196 -10 -204 Q -64 -210 -74 -250 Z" fill={`url(#${id}-bd)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        <path d="M-58 -288 L 236 -288 Q 244 -258 228 -226 Q 120 -210 -4 -216 Q -50 -222 -58 -254 Z" fill="none" stroke={PIN} strokeWidth={3} />
        <path d="M-50 -294 L 230 -294" stroke="#fff" strokeWidth={4} opacity={0.22} strokeLinecap="round" />
        <path d={`M240 -300 Q 290 -310 300 -352 Q 304 -366 318 -370`} fill="none" stroke={INK} strokeWidth={16 + L} strokeLinecap="round" />
        <path d={`M240 -300 Q 290 -310 300 -352 Q 304 -366 318 -370`} fill="none" stroke={shadeOf(BENZ_GREEN, 0.8)} strokeWidth={16} strokeLinecap="round" />
        {/* footboard */}
        <path d="M150 -300 L 262 -300" stroke={INK} strokeWidth={10 + L} strokeLinecap="round" /><path d="M150 -300 L 262 -300" stroke={WOOD_D} strokeWidth={10} strokeLinecap="round" />
        {/* riders sit on the bench (drawn before the seat back's front edge) */}
        <path d="M-70 -300 Q -92 -360 -82 -428 Q -60 -440 -40 -426 Q -48 -370 -24 -320 Z" fill={`url(#${id}-st)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        <path d="M-74 -420 Q -60 -400 -62 -340" fill="none" stroke="#fff" strokeWidth={4} opacity={0.2} strokeLinecap="round" />
        {riders}
        <path d="M-60 -300 Q -64 -332 -40 -334 L 150 -334 Q 170 -332 168 -300 Z" fill={`url(#${id}-st)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
        {[-20, 30, 80, 130].map((bx) => <g key={bx}><circle cx={bx} cy={-318} r={3.5} fill={shadeOf(BENZ_SEAT, 0.5)} /><path d={`M${bx + 12} -332 V -304`} stroke={shadeOf(BENZ_SEAT, 0.65)} strokeWidth={3} /></g>)}
        <path d="M-44 -328 H 150" stroke="#fff" strokeWidth={4} opacity={0.25} strokeLinecap="round" />
        {/* steering post with lever handle */}
        <path d={`M${CAR.tillerX} -300 L ${CAR.tillerX} ${CAR.tillerY + 10}`} stroke={INK} strokeWidth={10 + L} strokeLinecap="round" />
        <path d={`M${CAR.tillerX} -300 L ${CAR.tillerX} ${CAR.tillerY + 10}`} stroke={IRON_L} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${CAR.tillerX + 4} ${CAR.tillerY + 6} L ${CAR.tillerX - 52} ${CAR.tillerY + 14}`} stroke={INK} strokeWidth={9 + L} strokeLinecap="round" />
        <path d={`M${CAR.tillerX + 4} ${CAR.tillerY + 6} L ${CAR.tillerX - 52} ${CAR.tillerY + 14}`} stroke={WOOD} strokeWidth={9} strokeLinecap="round" />
        <circle cx={CAR.tillerX - 52} cy={CAR.tillerY + 14} r={8} fill={WOOD_D} stroke={INK} strokeWidth={L * 0.7} />
        {/* brass carriage lamp on the dash */}
        <g transform={`translate(${CAR.lampX} ${CAR.lampY})`}>
          <path d="M0 22 V 50" stroke={INK} strokeWidth={6} />
          {lamps > 0 && <circle cx={22} cy={-4} r={70} fill="#FFD98A" opacity={0.35 * lamps} />}
          <rect x={-18} y={-28} width={36} height={50} rx={5} fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L} />
          <rect x={-11} y={-20} width={22} height={30} rx={3} fill={lamps > 0 ? mixC("#5E6A70", "#FFE9A8", lamps) : "#5E6A70"} stroke={INK} strokeWidth={L * 0.6} />
          <path d="M-12 -28 L 0 -46 L 12 -28 Z" fill={`url(#${id}-br)`} stroke={INK} strokeWidth={L * 0.8} strokeLinejoin="round" />
          <circle cx={20} cy={-4} r={9} fill={lamps > 0 ? "#FFF3C4" : "#C9D2D6"} stroke={INK} strokeWidth={L * 0.7} />
        </g>
        {sale && <g transform="translate(60 -250) rotate(-4)"><rect x={-70} y={-26} width={140} height={52} rx={4} fill={PAPERC} stroke={INK} strokeWidth={L} /><Tx x={0} y={12} size={30} w={900} c={RED}>FOR SALE</Tx></g>}
      </g>
      {/* front wheel + fork (steered) */}
      <SpokeWheel x={CAR.frontX} y={-CAR.frontR} r={CAR.frontR} spin={spinF} n={10} s={s} id={`${id}-w2`} blur={blur} />
      <path d={`M${CAR.frontX - 6} -226 L ${CAR.frontX} ${-CAR.frontR}`} stroke={INK} strokeWidth={10 + L} strokeLinecap="round" />
      <path d={`M${CAR.frontX - 6} -226 L ${CAR.frontX} ${-CAR.frontR}`} stroke={IRON_L} strokeWidth={10} strokeLinecap="round" />
      {front}
      {steam > 0 && Array.from({ length: 7 }).map((_, i) => { const k = ((t * 0.03 + i / 7) % 1), r = 22 + k * 60;
        return <circle key={i} cx={-88 + Math.sin(i * 2.1 + t * 0.05) * 20 * k - k * 60} cy={-380 - k * 220} r={r} fill="#F4F4F2" opacity={steam * (1 - k) * 0.8} />; })}
      {smoke > 0 && Array.from({ length: 6 }).map((_, i) => { const k = ((t * 0.045 + i / 6) % 1);
        return <circle key={i} cx={-190 - k * 160} cy={-150 - k * 60 + Math.sin(i + t * 0.1) * 8} r={12 + k * 34} fill="#9A9590" opacity={smoke * (1 - k) * 0.55} />; })}
      {brakeSmoke > 0 && Array.from({ length: 6 }).map((_, i) => { const k = ((t * 0.05 + i / 6) % 1);
        return <circle key={i} cx={CAR.brakeX + 10 - k * 120} cy={CAR.brakeY - 10 - k * 120} r={10 + k * 36} fill="#B9B2A8" opacity={brakeSmoke * (1 - k) * 0.7} />; })}
    </g>
  );
};

// ---------- 1880s Baden townhouse. Origin = ground at the left corner; w wide, floors high (each 230) ----------
export const Townhouse: React.FC<{ x: number; y: number; w: number; floors?: number; c?: string; id: string; lit?: number; dormers?: number; shop?: React.ReactNode; door?: number;
  side?: number; shutters?: boolean; roofC?: string }> = ({ x, y, w, floors = 3, c = PLASTER[0], id, lit = 0, dormers = 2, shop, door = -1, side = 0, shutters = true, roofC = ROOF }) => {
  const FH = 230, H = floors * FH + 40, L = 5, nw = Math.max(2, Math.round(w / 170)), gap = w / nw;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Mat id={`${id}-pl`} c={c} hi={1.12} lo={0.82} />
      <Mat id={`${id}-rf`} c={roofC} v hi={1.25} lo={0.6} />
      {/* side wall (perspective) on the shadow side */}
      {side !== 0 && <path d={side > 0 ? `M${w} 0 L ${w + 70} -30 L ${w + 70} ${-H - 20} L ${w} ${-H} Z` : `M0 0 L -70 -30 L -70 ${-H - 20} L 0 ${-H} Z`} fill={shadeOf(c, 0.68)} stroke={INK} strokeWidth={L} strokeLinejoin="round" />}
      {/* roof: steep tiles with dormers + chimney */}
      <path d={`M-24 ${-H} L ${w * 0.18} ${-H - 250} L ${w * 0.82} ${-H - 250} L ${w + 24} ${-H} Z`} fill={`url(#${id}-rf)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-10 + i * 6} ${-H - 30 - i * 40} H ${w + 10 - i * 6}`} stroke={shadeOf(roofC, 0.7)} strokeWidth={4} opacity={0.6} />)}
      <rect x={w * 0.7} y={-H - 320} width={46} height={110} fill={SANDSTONE} stroke={INK} strokeWidth={L} />
      <rect x={w * 0.7 - 6} y={-H - 330} width={58} height={16} fill={shadeOf(SANDSTONE, 0.8)} stroke={INK} strokeWidth={L * 0.8} />
      {Array.from({ length: dormers }).map((_, i) => { const dx = w * (0.3 + (0.4 * i) / Math.max(1, dormers - 1)) - 40;
        return <g key={i}><path d={`M${dx - 8} ${-H - 60} V ${-H - 150} L ${dx + 40} ${-H - 196} L ${dx + 88} ${-H - 150} V ${-H - 60} Z`} fill={c} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
          <path d={`M${dx - 16} ${-H - 146} L ${dx + 40} ${-H - 204} L ${dx + 96} ${-H - 146}`} fill="none" stroke={shadeOf(roofC, 0.8)} strokeWidth={14} strokeLinejoin="round" />
          <rect x={dx + 14} y={-H - 140} width={52} height={70} fill={lit > 0 ? mixC("#4E5A66", "#FFD27A", lit) : "#4E5A66"} stroke={INK} strokeWidth={L * 0.8} /></g>; })}
      {/* facade with cornice and a sandstone ground floor */}
      <rect x={0} y={-H} width={w} height={H} fill={`url(#${id}-pl)`} stroke={INK} strokeWidth={L} />
      <rect x={-14} y={-H - 8} width={w + 28} height={26} fill={SANDSTONE_L} stroke={INK} strokeWidth={L} />
      <rect x={0} y={-FH} width={w} height={FH} fill={SANDSTONE_L} opacity={0.55} />
      {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M0 ${-FH + 40 + i * 48} H ${w}`} stroke={shadeOf(SANDSTONE_L, 0.75)} strokeWidth={3} opacity={0.8} />)}
      <path d={`M0 ${-FH} H ${w}`} stroke={INK} strokeWidth={L * 0.8} />
      {/* windows: red sandstone frames with keystone, white crossbar sash, green shutters */}
      {Array.from({ length: floors - 1 }).map((_, f) => Array.from({ length: nw }).map((_, i) => { const wx = i * gap + gap / 2 - 36, wy = -FH * (f + 2) + 50, on = lit > 0 && rnd(i * 7 + f * 3 + w) > 0.35;
        return <g key={`${f}-${i}`}>
          {shutters && <><rect x={wx - 34} y={wy} width={30} height={130} fill={SHUTTER} stroke={INK} strokeWidth={L * 0.7} /><rect x={wx + 76} y={wy} width={30} height={130} fill={SHUTTER} stroke={INK} strokeWidth={L * 0.7} />
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${wx - 30} ${wy + 18 + k * 24} h 22 M${wx + 80} ${wy + 18 + k * 24} h 22`} stroke={shadeOf(SHUTTER, 0.6)} strokeWidth={3} />)}</>}
          <rect x={wx - 8} y={wy - 12} width={88} height={154} fill={SANDSTONE} stroke={INK} strokeWidth={L * 0.8} />
          <path d={`M${wx + 26} ${wy - 12} L ${wx + 30} ${wy - 26} L ${wx + 42} ${wy - 26} L ${wx + 46} ${wy - 12} Z`} fill={SANDSTONE} stroke={INK} strokeWidth={L * 0.7} />
          <rect x={wx} y={wy} width={72} height={130} fill={on ? mixC("#55636E", "#FFC96A", lit) : "#55636E"} stroke={INK} strokeWidth={L * 0.6} />
          {!on && <path d={`M${wx + 6} ${wy + 8} L ${wx + 30} ${wy + 8} L ${wx + 6} ${wy + 50} Z`} fill="#fff" opacity={0.18} />}
          <path d={`M${wx + 36} ${wy} V ${wy + 130} M${wx} ${wy + 46} H ${wx + 72}`} stroke="#F2EEE4" strokeWidth={6} />
          <rect x={wx - 12} y={wy + 130} width={96} height={12} fill={SANDSTONE_L} stroke={INK} strokeWidth={L * 0.6} />
          {on && <rect x={wx - 40} y={wy - 30} width={152} height={200} fill="#FFC96A" opacity={0.12 * lit} />}
        </g>; }))}
      {/* ground floor: shop front or door + windows */}
      {shop ?? <g>
        {Array.from({ length: nw }).map((_, i) => { const wx = i * gap + gap / 2 - 30;
          return i === Math.floor(nw / 2) ? <g key={i}><path d={`M${wx - 6} -6 V -170 Q ${wx + 30} -206 ${wx + 66} -170 V -6 Z`} fill={SANDSTONE} stroke={INK} strokeWidth={L * 0.8} />
            <path d={`M${wx + 4} -6 V -166 Q ${wx + 30} -192 ${wx + 56} -166 V -6 Z`} fill={door >= 0 ? "#2A1E16" : WOOD_D} stroke={INK} strokeWidth={L * 0.6} />
            <path d={`M${wx + 30} -180 V -6`} stroke={INK} strokeWidth={3} /></g>
            : <g key={i}><rect x={wx - 6} y={-176} width={72} height={112} fill={SANDSTONE} stroke={INK} strokeWidth={L * 0.8} />
              <rect x={wx + 2} y={-168} width={56} height={96} fill={lit > 0 ? mixC("#55636E", "#FFC96A", lit * 0.8) : "#55636E"} stroke={INK} strokeWidth={L * 0.6} />
              <path d={`M${wx + 30} -168 V -72 M${wx + 2} -120 H ${wx + 58}`} stroke="#F2EEE4" strokeWidth={5} /></g>; })}
      </g>}
      <path d={`M6 ${-H + 20} V -10`} stroke="#fff" strokeWidth={8} opacity={0.12} />
    </g>
  );
};

// half-timbered village house (Fachwerk): stone ground floor, dark oak frame with braces. Origin = ground, left corner
export const HalfTimber: React.FC<{ x: number; y: number; w: number; id: string; lit?: number; c?: string }> = ({ x, y, w, id, lit = 0, c = "#EFE4CC" }) => {
  const H = 560, L = 5, n = Math.max(3, Math.round(w / 110)), g = w / n;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Mat id={`${id}-rf`} c={ROOF} v hi={1.25} lo={0.6} />
      <path d={`M-30 ${-H} L ${w / 2} ${-H - 300} L ${w + 30} ${-H} Z`} fill={`url(#${id}-rf)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <rect x={0} y={-H} width={w} height={H} fill={c} stroke={INK} strokeWidth={L} />
      <path d={`M0 ${-H} L ${w / 2} ${-H - 250} L ${w} ${-H} Z`} fill={c} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <rect x={0} y={-200} width={w} height={200} fill="#A89C88" stroke={INK} strokeWidth={L} />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={(i % 5) * (w / 5) + (Math.floor(i / 5) % 2) * 30} y={-200 + Math.floor(i / 5) * 100} width={w / 5 - 6} height={96} fill="none" stroke={shadeOf("#A89C88", 0.75)} strokeWidth={3} />)}
      {Array.from({ length: n + 1 }).map((_, i) => <path key={i} d={`M${i * g} ${-H} V -200`} stroke={TIMBER} strokeWidth={18} />)}
      <path d={`M0 -380 H ${w} M0 ${-H + 4} H ${w} M0 -204 H ${w}`} stroke={TIMBER} strokeWidth={18} />
      {Array.from({ length: n }).map((_, i) => i % 2 === 0
        ? <path key={i} d={`M${i * g} -204 L ${(i + 1) * g} -380 M${i * g} -380 L ${(i + 1) * g} -204`} stroke={TIMBER} strokeWidth={12} />
        : <g key={i}><rect x={i * g + 18} y={-500} width={g - 36} height={96} fill={lit > 0 ? mixC("#55636E", "#FFC96A", lit) : "#55636E"} stroke={INK} strokeWidth={4} />
          <path d={`M${i * g + g / 2} -500 V -404`} stroke="#F2EEE4" strokeWidth={5} /></g>)}
      <path d={`M${w / 2} ${-H - 250} V ${-H} M${w / 2 - 120} ${-H - 60} L ${w / 2} ${-H - 250} L ${w / 2 + 120} ${-H - 60}`} stroke={TIMBER} strokeWidth={14} fill="none" />
      <path d={`M${w * 0.4} 0 V -150 Q ${w * 0.5} -190 ${w * 0.6} -150 V 0`} fill={WOOD_D} stroke={INK} strokeWidth={L} />
      <rect x={0} y={-H} width={w} height={H} fill="none" stroke={INK} strokeWidth={L} />
    </g>
  );
};

// the Benz & Cie workshop (Mannheim): brick + plaster, big wooden double doors (open 0..1). Origin = ground under the door centre
export const Workshop: React.FC<{ x: number; y: number; s: number; id: string; open?: number; lit?: number; sign?: boolean }> = ({ x, y, s, id, open = 0, lit = 0, sign = true }) => {
  const L = lw(s), DW = 220, DH = 420;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-wd`} c="#6A4A32" hi={1.25} lo={0.62} />
      <rect x={-460} y={-780} width={920} height={780} fill="#B8735A" stroke={INK} strokeWidth={L} />
      {Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M-460 ${-30 * i - 10} H 460`} stroke="#8E5240" strokeWidth={3} opacity={0.7} />)}
      {Array.from({ length: 26 }).map((_, i) => Array.from({ length: 12 }).map((_, k) => <path key={`${i}-${k}`} d={`M${-460 + k * 80 + (i % 2) * 40} ${-30 * i - 10} v -30`} stroke="#8E5240" strokeWidth={3} opacity={0.6} />))}
      <rect x={-470} y={-800} width={940} height={36} fill={SANDSTONE_L} stroke={INK} strokeWidth={L} />
      {sign && <g><rect x={-230} y={-700} width={460} height={90} fill="#1F2A24" stroke={INK} strokeWidth={L} /><rect x={-218} y={-688} width={436} height={66} fill="none" stroke={BRASS} strokeWidth={4} />
        <Tx x={0} y={-640} size={50} w={900} c="#E8D7A0" ls={3}>BENZ &amp; CIE.</Tx></g>}
      {/* door opening (dark interior + lamp glow), arch */}
      <path d={`M${-DW} 0 V ${-DH + 60} Q 0 ${-DH - 40} ${DW} ${-DH + 60} V 0 Z`} fill={SANDSTONE} stroke={INK} strokeWidth={L} />
      <path d={`M${-DW + 20} 0 V ${-DH + 66} Q 0 ${-DH - 16} ${DW - 20} ${-DH + 66} V 0 Z`} fill={mixC("#1A1410", "#6A4A2A", lit)} />
      {/* the doors swing outward: each leaf narrows (cos) */}
      {[-1, 1].map((sd) => { const k = Math.cos(open * Math.PI * 0.46), lwid = (DW - 20) * k, x0 = sd * (DW - 20);
        return <g key={sd}><path d={`M${x0} 0 V ${-DH + 66} L ${x0 - sd * lwid} ${-DH + 66 + (1 - k) * 8} V ${(1 - k) * 10} Z`} fill={`url(#${id}-wd)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
          {[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M${x0 - sd * lwid * q} ${-DH + 70} V -4`} stroke={shadeOf("#6A4A32", 0.7)} strokeWidth={4} />)}
          <path d={`M${x0} -60 L ${x0 - sd * lwid} -54 M${x0} ${-DH + 120} L ${x0 - sd * lwid} ${-DH + 124} M${x0} -60 L ${x0 - sd * lwid} ${-DH + 124}`} stroke={IRON} strokeWidth={8} />
        </g>; })}
      {/* side windows */}
      {[-360, 360].map((wx) => <g key={wx}><rect x={wx - 60} y={-520} width={120} height={170} fill={SANDSTONE} stroke={INK} strokeWidth={L} />
        <rect x={wx - 50} y={-510} width={100} height={150} fill={lit > 0 ? mixC("#4E5A66", "#FFC96A", lit) : "#4E5A66"} stroke={INK} strokeWidth={L * 0.6} />
        <path d={`M${wx} -510 V -360 M${wx - 50} -435 H ${wx + 50}`} stroke="#F2EEE4" strokeWidth={6} /></g>)}
    </g>
  );
};

// a gas street lamp. Origin = ground
export const GasLamp: React.FC<{ x: number; y: number; s: number; on?: number }> = ({ x, y, s, on = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {on > 0 && <circle cx={0} cy={-560} r={180} fill="#FFD98A" opacity={0.3 * on} />}
      <rect x={-22} y={-40} width={44} height={40} fill={IRON} stroke={INK} strokeWidth={L} />
      <path d="M-10 -40 L -7 -500 L 7 -500 L 10 -40 Z" fill={IRON_L} stroke={INK} strokeWidth={L} />
      <path d="M-40 -500 H 40" stroke={INK} strokeWidth={10} />
      <path d="M-34 -510 L -44 -600 L 44 -600 L 34 -510 Z" fill={on > 0 ? mixC("#C9D2D6", "#FFF1C0", on) : "#C9D2D6"} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-50 -600 L 0 -646 L 50 -600 Z" fill={IRON} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M0 -510 V -600" stroke={INK} strokeWidth={3} opacity={0.5} />
    </g>
  );
};

// cobbled street from y0 down (perspective rows). w wide around x
export const Cobbles: React.FC<{ y0: number; x0?: number; x1?: number; c?: string; wet?: number }> = ({ y0, x0 = -400, x1 = 1500, c = COBBLE, wet = 0 }) => (
  <g>
    <rect x={x0} y={y0} width={x1 - x0} height={1400} fill={shadeOf(c, 0.92)} />
    {Array.from({ length: 16 }).map((_, r) => { const yy = y0 + 14 + r * r * 6 + r * 20, h = 10 + r * 4, wd = 26 + r * 10;
      return <g key={r}>{Array.from({ length: Math.ceil((x1 - x0) / wd) + 1 }).map((_, k) => <rect key={k} x={x0 + k * wd + (r % 2) * wd * 0.5} y={yy} width={wd - 5} height={h} rx={h * 0.45}
        fill={mixC(c, "#C9C0B0", rnd(k * 13 + r * 7) * 0.4)} stroke={shadeOf(c, 0.6)} strokeWidth={2} />)}</g>; })}
    {wet > 0 && <rect x={x0} y={y0} width={x1 - x0} height={1400} fill="#9FB4C4" opacity={wet * 0.2} />}
  </g>
);

// country landscape: rolling hills, fields, poplars, vineyard rows; horizon at y
export const Country: React.FC<{ y: number; t?: number; id: string; vines?: boolean; c?: [string, string, string] }> = ({ y, id, vines = false, c = ["#8FA58A", "#A7B67E", "#C2BE86"] }) => (
  <g>
    <path d={`M-400 ${y} Q 0 ${y - 140} 380 ${y - 60} Q 760 ${y - 180} 1500 ${y - 40} V ${y + 900} H -400 Z`} fill={c[0]} />
    <path d={`M-400 ${y + 60} Q 200 ${y - 30} 600 ${y + 40} Q 1000 ${y + 100} 1500 ${y + 20} V ${y + 900} H -400 Z`} fill={c[1]} />
    {[[80, 30], [190, 10], [860, 50], [960, 70]].map(([px, dy], i) => <g key={i}><ellipse cx={px} cy={y + dy - 90} rx={18} ry={90} fill="#5E7A55" /><path d={`M${px} ${y + dy} V ${y + dy - 30}`} stroke="#4A3A2A" strokeWidth={6} /></g>)}
    {vines && Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-400 ${y + 120 + i * 40} Q 540 ${y + 60 + i * 46} 1500 ${y + 120 + i * 40}`} stroke="#6E8A4E" strokeWidth={10 + i * 0.8} strokeDasharray={`${14 + i} ${8 + i * 0.5}`} fill="none" />)}
    <path d={`M-400 ${y + 200} Q 540 ${y + 140} 1500 ${y + 210} V ${y + 900} H -400 Z`} fill={c[2]} />
    <defs><linearGradient id={`${id}-hz`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.35} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></linearGradient></defs>
    <rect x={-400} y={y - 200} width={1900} height={300} fill={`url(#${id}-hz)`} />
  </g>
);

// a dirt country road seen in perspective, from a vanishing point (vx, vy) to the bottom
export const Road: React.FC<{ vx: number; vy: number; w0?: number; w1?: number; y1?: number; c?: string }> = ({ vx, vy, w0 = 20, w1 = 1300, y1 = 2200, c = DIRT }) => (
  <g>
    <path d={`M${vx - w0} ${vy} L ${vx + w0} ${vy} L ${540 + w1 / 2} ${y1} L ${540 - w1 / 2} ${y1} Z`} fill={c} />
    <path d={`M${vx - w0 * 0.3} ${vy} L ${540 - w1 * 0.18} ${y1} M${vx + w0 * 0.3} ${vy} L ${540 + w1 * 0.18} ${y1}`} stroke={shadeOf(c, 0.82)} strokeWidth={10} opacity={0.7} />
    {Array.from({ length: 30 }).map((_, i) => { const k = rnd(i * 3.1), yy = vy + Math.pow(rnd(i * 7.7), 1.6) * (y1 - vy), ww = w0 + (w1 - w0) * ((yy - vy) / (y1 - vy));
      return <ellipse key={i} cx={vx + (k - 0.5) * ww * 0.9 + (540 - vx) * ((yy - vy) / (y1 - vy))} cy={yy} rx={2 + (yy - vy) * 0.012} ry={1 + (yy - vy) * 0.005} fill={shadeOf(c, 0.7)} />; })}
  </g>
);

// a wooden signpost with arms
export const Signpost: React.FC<{ x: number; y: number; s: number; arms: string[] }> = ({ x, y, s, arms }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-12} y={-420} width={24} height={420} fill={WOOD} stroke={INK} strokeWidth={L} />
      {arms.map((a, i) => { const d = i % 2 ? -1 : 1, yy = -390 + i * 80;
        return <g key={i}><path d={`M0 ${yy} H ${d * 220} L ${d * 250} ${yy + 28} L ${d * 220} ${yy + 56} H 0 Z`} fill={PAPERC} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
          <Tx x={d * 112} y={yy + 40} size={30} w={900}>{a}</Tx></g>; })}
    </g>
  );
};

// a bottle of ligroin (apothecary bottle, brown glass, paper label)
export const Ligroin: React.FC<{ x: number; y: number; s: number; rot?: number; id: string; label?: boolean }> = ({ x, y, s, rot = 0, id, label = true }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-gl`} c="#7A4A22" hi={1.5} lo={0.6} />
      <path d="M-34 0 V -100 Q -34 -124 -14 -130 V -164 H 14 V -130 Q 34 -124 34 -100 V 0 Z" fill={`url(#${id}-gl)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <rect x={-17} y={-184} width={34} height={22} rx={4} fill="#D9C9A6" stroke={INK} strokeWidth={L} />
      {label && <g><rect x={-30} y={-86} width={60} height={52} fill={PAPERC} stroke={INK} strokeWidth={L * 0.7} /><Tx x={0} y={-62} size={11} w={900}>LIGROIN</Tx><path d="M-20 -50 H 20" stroke={RED} strokeWidth={3} /></g>}
      <path d="M-24 -110 Q -26 -60 -22 -10" stroke="#fff" strokeWidth={6} opacity={0.35} strokeLinecap="round" fill="none" />
    </g>
  );
};

// apothecary carboy (show globe) for the pharmacy window
export const Carboy: React.FC<{ x: number; y: number; s: number; c: string; id: string }> = ({ x, y, s, c, id }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><radialGradient id={`${id}-cb`} cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor={mixC(c, "#fff", 0.6)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={shadeOf(c, 0.5)} /></radialGradient></defs>
      <path d="M-24 0 H 24 L 16 -20 H -16 Z" fill={BRASS} stroke={INK} strokeWidth={L} />
      <circle cx={0} cy={-70} r={50} fill={`url(#${id}-cb)`} stroke={INK} strokeWidth={L} />
      <path d="M-10 -118 V -150 H 10 V -118" fill={mixC(c, "#fff", 0.3)} stroke={INK} strokeWidth={L} />
      <path d="M-18 -170 Q 0 -190 18 -170 L 12 -150 H -12 Z" fill={c} stroke={INK} strokeWidth={L} />
      <ellipse cx={-18} cy={-88} rx={10} ry={18} fill="#fff" opacity={0.5} />
    </g>
  );
};

// the Wiesloch town pharmacy shop front (goes into Townhouse shop slot). Width w
export const PharmacyFront: React.FC<{ w: number; id: string; lit?: number }> = ({ w, id, lit = 0 }) => (
  <g>
    <rect x={0} y={-230} width={w} height={230} fill="#2E3B34" stroke={INK} strokeWidth={5} />
    <rect x={20} y={-300} width={w - 40} height={64} fill="#1A1F1C" stroke={INK} strokeWidth={5} />
    <rect x={30} y={-292} width={w - 60} height={48} fill="none" stroke={BRASS} strokeWidth={3} />
    <Tx x={w / 2} y={-254} size={36} w={900} c="#E8D7A0" ls={4}>STADT-APOTHEKE</Tx>
    {[0, 1].map((i) => { const x0 = i === 0 ? 24 : w - 24 - (w * 0.36);
      return <g key={i}><rect x={x0} y={-206} width={w * 0.36} height={170} fill={lit > 0 ? mixC("#5A6E74", "#FFE2A0", lit) : "#7E9AA2"} stroke={INK} strokeWidth={5} />
        <path d={`M${x0 + 10} -196 L ${x0 + 60} -196 L ${x0 + 10} -120 Z`} fill="#fff" opacity={0.25} />
        <rect x={x0} y={-48} width={w * 0.36} height={12} fill={WOOD_D} />
        <Carboy x={x0 + w * 0.09} y={-48} s={0.55} c="#2F7A5A" id={`${id}-c${i}a`} /><Carboy x={x0 + w * 0.27} y={-48} s={0.55} c="#A33A3A" id={`${id}-c${i}b`} /></g>; })}
    <rect x={w / 2 - 50} y={-210} width={100} height={210} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <rect x={w / 2 - 38} y={-196} width={76} height={90} fill={lit > 0 ? mixC("#5A6E74", "#FFE2A0", lit) : "#7E9AA2"} stroke={INK} strokeWidth={4} />
    <circle cx={w / 2 + 30} cy={-100} r={6} fill={BRASS} stroke={INK} strokeWidth={3} />
  </g>
);

// the brown tourist-route sign of today (Bertha Benz Memorial Route) on two posts
export const RouteSign: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-170, 170].map((px) => <rect key={px} x={px - 10} y={-560} width={20} height={560} fill="#8E9499" stroke={INK} strokeWidth={L} />)}
      <rect x={-250} y={-720} width={500} height={300} rx={22} fill="#7A4A2A" stroke={INK} strokeWidth={L} />
      <rect x={-236} y={-706} width={472} height={272} rx={16} fill="none" stroke="#F4EEE0" strokeWidth={6} />
      <g transform="translate(-150 -560) scale(0.32)"><Motorwagen x={0} y={0} s={1} id={`${id}-mini`} /></g>
      <Tx x={70} y={-640} size={44} w={900} c="#F4EEE0">BERTHA</Tx>
      <Tx x={70} y={-590} size={44} w={900} c="#F4EEE0">BENZ</Tx>
      <Tx x={0} y={-470} size={32} w={800} c="#F4EEE0" ls={2}>MEMORIAL ROUTE</Tx>
    </g>
  );
};

// the patent paper (DRP 37435)
export const Patent: React.FC<{ x: number; y: number; s: number; rot?: number; id: string; children?: React.ReactNode }> = ({ x, y, s, rot = 0, id, children }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-pp`} c="#EFE6CF" v hi={1.05} lo={0.88} />
      <rect x={-300} y={-420} width={600} height={840} fill={`url(#${id}-pp)`} stroke={INK} strokeWidth={L} />
      <rect x={-280} y={-400} width={560} height={800} fill="none" stroke={INK} strokeWidth={2} opacity={0.5} />
      <Tx x={0} y={-330} size={30} w={800} ls={4}>KAISERLICHES PATENTAMT</Tx>
      <path d="M-200 -310 H 200" stroke={INK} strokeWidth={3} />
      <Tx x={0} y={-250} size={64} w={900}>PATENT</Tx>
      <Tx x={0} y={-190} size={40} w={800}>No. 37435</Tx>
      <Tx x={0} y={-120} size={24} w={700}>Fahrzeug mit Gasmotorenbetrieb</Tx>
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-230 ${-70 + i * 36} H ${230 - (i % 2) * 60}`} stroke={INK} strokeWidth={6} opacity={0.18} />)}
      <Tx x={-230} y={180} size={28} w={700} a="start">Inhaber:</Tx>
      <Tx x={-90} y={182} size={44} w={900} a="start" c="#2A3A6A">Karl Benz</Tx>
      <path d="M-100 196 H 220" stroke={INK} strokeWidth={3} />
      <path d="M-100 276 H 220" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
      <circle cx={190} cy={340} r={52} fill="#B0352F" opacity={0.85} stroke={INK} strokeWidth={L} />
      <circle cx={190} cy={340} r={38} fill="none" stroke="#E9C9B0" strokeWidth={3} />
      {children}
    </g>
  );
};

// a telegraph key on a wooden base
export const TeleKey: React.FC<{ x: number; y: number; s: number; press?: number }> = ({ x, y, s, press = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-140} y={-40} width={280} height={40} rx={6} fill={WOOD} stroke={INK} strokeWidth={L} />
      <rect x={-90} y={-70} width={40} height={30} fill={BRASS} stroke={INK} strokeWidth={L} />
      <g transform={`rotate(${press * 5} -70 -70)`}><path d="M-70 -76 L 100 -86" stroke={INK} strokeWidth={14 + L} strokeLinecap="round" /><path d="M-70 -76 L 100 -86" stroke={BRASS} strokeWidth={14} strokeLinecap="round" />
        <ellipse cx={110} cy={-92} rx={30} ry={12} fill="#1E1C1C" stroke={INK} strokeWidth={L} /></g>
      <rect x={70} y={-60} width={30} height={20} fill={BRASS} stroke={INK} strokeWidth={L} />
    </g>
  );
};

// a bucket of water (carry handle up). Origin = bottom centre
export const Bucket: React.FC<{ x: number; y: number; s: number; rot?: number; id: string; slosh?: number }> = ({ x, y, s, rot = 0, id, slosh = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-bk`} c="#8A6A48" hi={1.25} lo={0.65} />
      <path d="M-40 -96 Q 0 -150 40 -96" fill="none" stroke={IRON} strokeWidth={6} />
      <path d="M-44 -96 L 44 -96 L 34 0 L -34 0 Z" fill={`url(#${id}-bk)`} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <ellipse cx={0} cy={-96} rx={44} ry={10} fill="#6FA8C8" stroke={INK} strokeWidth={L * 0.8} />
      {slosh > 0 && <path d={`M30 -100 q 20 -${20 * slosh} 34 0`} fill="#6FA8C8" stroke={INK} strokeWidth={3} />}
      {[-70, -30].map((yy) => <path key={yy} d={`M-42 ${yy} H 42`} stroke={IRON} strokeWidth={6} />)}
    </g>
  );
};

// the village well (stone + wooden roof)
export const Well: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ContactShadow x={0} y={0} rx={180} id={`${id}-cs`} />
      <rect x={-130} y={-160} width={260} height={160} fill="#A89C88" stroke={INK} strokeWidth={L} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-130 + (i % 3) * 87 + (Math.floor(i / 3) % 2) * 40} y={-160 + Math.floor(i / 3) * 80} width={84} height={78} fill="none" stroke={shadeOf("#A89C88", 0.7)} strokeWidth={3} />)}
      <ellipse cx={0} cy={-160} rx={130} ry={22} fill="#3A3A3A" stroke={INK} strokeWidth={L} />
      {[-110, 110].map((px) => <rect key={px} x={px - 10} y={-420} width={20} height={262} fill={WOOD} stroke={INK} strokeWidth={L} />)}
      <path d="M-170 -400 L 0 -500 L 170 -400 Z" fill={ROOF} stroke={INK} strokeWidth={L} strokeLinejoin="round" />
      <path d="M-110 -330 H 110" stroke={WOOD_D} strokeWidth={14} /><path d="M0 -330 V -220" stroke="#8A7A5A" strokeWidth={4} />
    </g>
  );
};

// cobbler's workbench with a last, tools and leather. Origin = top centre of the bench
export const CobblerBench: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Mat id={`${id}-cb`} c={WOOD} v hi={1.2} lo={0.7} />
      {[-260, 260].map((lx) => <rect key={lx} x={lx - 18} y={0} width={36} height={300} fill={shadeOf(WOOD, 0.7)} stroke={INK} strokeWidth={L} />)}
      <rect x={-320} y={0} width={640} height={40} rx={6} fill={`url(#${id}-cb)`} stroke={INK} strokeWidth={L} />
      <path d="M-250 0 L -230 -90 Q -200 -110 -170 -90 L -160 0 Z" fill={IRON} stroke={INK} strokeWidth={L} />
      <path d="M150 -4 Q 210 -40 290 -10 L 290 0 Z" fill="#8A5A34" stroke={INK} strokeWidth={L} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 30} -4 L ${-50 + i * 30} -40`} stroke={IRON} strokeWidth={5} />)}
    </g>
  );
};

// the brake block close-up: wooden block (wear 0..1) with optional leather lining. Origin = block centre
export const BrakeBlock: React.FC<{ x: number; y: number; s: number; wear?: number; leather?: number; id: string; rot?: number }> = ({ x, y, s, wear = 0, leather = 0, id, rot = 0 }) => {
  const L = lw(s);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Mat id={`${id}-bb`} c="#9A7652" hi={1.25} lo={0.65} />
      <path d="M-120 -40 H 120 V 30 Q 0 40 -120 30 Z" fill={IRON} stroke={INK} strokeWidth={L} />
      <path d={`M-110 30 H 110 V ${60 - wear * 30} Q 0 ${70 - wear * 34} -110 ${60 - wear * 30} Z`} fill={`url(#${id}-bb)`} stroke={INK} strokeWidth={L} />
      {wear > 0.3 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${-80 + i * 50} ${54 - wear * 30} l 14 -14`} stroke={INK} strokeWidth={3} opacity={0.5} />)}
      {leather > 0 && <path d={`M-114 ${58 - wear * 30} H ${-114 + 228 * leather} V ${82 - wear * 30} Q ${-114 + 114 * leather} ${90 - wear * 30} -114 ${82 - wear * 30} Z`} fill="#6A3A22" stroke={INK} strokeWidth={L} />}
      {leather > 0.95 && [-80, -20, 40, 90].map((nx) => <circle key={nx} cx={nx} cy={70 - wear * 30} r={5} fill="#B9B3A6" stroke={INK} strokeWidth={2} />)}
    </g>
  );
};

// parchment road map of the drive (real geography, projected; north up). Towns in screen coords for a 1080x1920 frame
export const TOWNS: Record<string, [number, number]> = { MANNHEIM: [405, 300], HEIDELBERG: [735, 560], WIESLOCH: [750, 790], BRUCHSAL: [600, 1130], KARLSRUHE: [300, 1360], PFORZHEIM: [740, 1600] };
export const ROUTE: [number, number][] = [TOWNS.MANNHEIM, [560, 420], TOWNS.HEIDELBERG, TOWNS.WIESLOCH, [680, 960], TOWNS.BRUCHSAL, [460, 1330], [560, 1460], TOWNS.PFORZHEIM];
export const RoadMap: React.FC<{ id: string; k: number; dots?: number; labels?: string[] }> = ({ id, k, dots = 1, labels }) => {
  const seg = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  let left = tot * k; const pts: [number, number][] = [ROUTE[0]];
  for (let i = 0; i < seg.length && left > 0; i++) { const q = Math.min(1, left / seg[i]); pts.push([ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * q, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * q]); left -= seg[i]; }
  const head = pts[pts.length - 1];
  return (
    <g>
      <defs><radialGradient id={`${id}-pm`} cx="0.5" cy="0.45" r="0.75"><stop offset="0.5" stopColor="#F1E6C8" /><stop offset="1" stopColor="#C9B48A" /></radialGradient></defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}-pm)`} />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 50) * 1920} r={20 + rnd(i + 9) * 60} fill="#B89A6A" opacity={0.06} />)}
      {/* Rhine (west) + Neckar (to Heidelberg) */}
      <path d="M180 1900 Q 220 1500 260 1300 Q 300 1000 330 700 Q 350 450 380 300 Q 390 150 360 -100" fill="none" stroke="#7FA6B8" strokeWidth={30} strokeLinecap="round" />
      <path d="M392 320 Q 560 380 735 540 Q 820 600 980 560" fill="none" stroke="#7FA6B8" strokeWidth={16} strokeLinecap="round" />
      <path d="M840 300 Q 940 500 900 900 Q 1000 1200 940 1700" fill="none" stroke="#9AA77A" strokeWidth={90} opacity={0.25} strokeLinecap="round" />
      <path d={"M" + ROUTE.map((p) => p.join(" ")).join(" L")} fill="none" stroke="#8E7A5A" strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" opacity={0.6} />
      <path d={"M" + pts.map((p) => p.join(" ")).join(" L")} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
      <path d={"M" + pts.map((p) => p.join(" ")).join(" L")} fill="none" stroke={RED} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      {Object.entries(TOWNS).filter(([n]) => !labels || labels.includes(n)).map(([n, [tx, ty]]) => <g key={n} opacity={dots}>
        <circle cx={tx} cy={ty} r={16} fill={PAPERC} stroke={INK} strokeWidth={6} />
        <Tx x={tx + (tx > 600 ? -30 : 30)} y={ty + 12} size={38} w={900} a={tx > 600 ? "end" : "start"}>{n}</Tx></g>)}
      {k > 0 && k < 1 && <g transform={`translate(${head[0]} ${head[1]}) scale(0.16)`}><Motorwagen x={-200} y={60} s={1} id={`${id}-car`} /></g>}
    </g>
  );
};
