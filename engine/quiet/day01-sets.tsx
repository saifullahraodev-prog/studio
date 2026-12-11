// Day 1 production kit, built in order: 1) empty background sets, 2) individual items, 3) placement.
// Every set is 1080x1920, drawn with depth: perspective floor, wall shading, light sources, contact shadows.
// Sets take `f` (frame) for ambient motion only (rain, flicker, passing lights).
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO, rng, W, H } from "./kit";

export const INKC = "#121416", WARM = "#ffcf8a", WARM2 = "#ffb85c";
type Pt = [number, number];

/* ================= shared drawing helpers ================= */
export const ink = (w = 5) => ({ stroke: INKC, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const, paintOrder: "stroke" as const });
const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number }> = ({ id, stops, x2 = 0, y2 = 1 }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>
);
const RGrad: React.FC<{ id: string; c: string; o: number }> = ({ id, c, o }) => (
  <radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>
);
export const Light: React.FC<{ id: string; x: number; y: number; rx: number; ry: number; c?: string; o?: number }> = ({ id, x, y, rx, ry, c = WARM, o = 0.35 }) => (
  <g><defs><RGrad id={id} c={c} o={o} /></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></g>
);
/** Soft contact shadow under anything that touches the floor. */
export const Contact: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.45 }) => (
  <g><ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.07} fill="#000" opacity={o * 0.6} /><ellipse cx={x} cy={y} rx={w * 0.36} ry={w * 0.04} fill="#000" opacity={o} /></g>
);
/** Perspective plank floor from wall line F to the bottom, vanishing point vp. */
export const Floor: React.FC<{ id: string; F: number; vp: Pt; c1: string; c2: string; seam: string; n?: number }> = ({ id, F, vp, c1, c2, seam, n = 16 }) => {
  const xs = Array.from({ length: n + 1 }, (_, i) => -900 + (i * (W + 1800)) / n);
  const atF = (x: number) => vp[0] + (x - vp[0]) * (F - vp[1]) / (H - vp[1]);
  return (
    <g>
      <defs><Grad id={`${id}fl`} stops={[[0, c2], [1, c1]]} /></defs>
      <rect y={F} width={W} height={H - F} fill={`url(#${id}fl)`} />
      {xs.map((x, i) => <line key={i} x1={atF(x)} y1={F} x2={x} y2={H} stroke={seam} strokeWidth={3} opacity={0.7} />)}
      {[0.06, 0.16, 0.3, 0.5, 0.78].map((k, i) => <line key={`h${i}`} x1={0} y1={F + (H - F) * k} x2={W} y2={F + (H - F) * k} stroke={seam} strokeWidth={2} opacity={0.35} />)}
      <rect y={F} width={W} height={40} fill="#000" opacity={0.28} />
    </g>
  );
};
export const Baseboard: React.FC<{ F: number; c: string }> = ({ F, c }) => <g><rect y={F - 34} width={W} height={34} fill={c} /><rect y={F - 34} width={W} height={4} fill="#fff" opacity={0.06} /></g>;
export const Vignette: React.FC<{ id: string; v?: number }> = ({ id, v = 0.6 }) => (
  <g><defs><radialGradient id={`${id}vg`} cx="0.5" cy="0.55" r="0.8"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={v} /></radialGradient></defs>
    <rect width={W} height={H} fill={`url(#${id}vg)`} /></g>
);
export const NightCity: React.FC<{ x: number; y: number; w: number; h: number; seed: number; lit?: number }> = ({ x, y, w, h, seed, lit = 0.25 }) => {
  const r = rng(seed);
  const bs: { bx: number; bw: number; bh: number }[] = [];
  for (let cx = x - 20; cx < x + w; ) { const bw = 40 + r() * 70; bs.push({ bx: cx, bw, bh: h * (0.3 + r() * 0.6) }); cx += bw + 4; }
  return (
    <g>
      {bs.map((b, i) => <g key={i}><rect x={b.bx} y={y + h - b.bh} width={b.bw} height={b.bh} fill="#1c222a" />
        {Array.from({ length: Math.floor(b.bh / 26) * 2 }).map((_, j) => r() < lit ? <rect key={j} x={b.bx + 8 + (j % 2) * (b.bw / 2 - 4)} y={y + h - b.bh + 12 + Math.floor(j / 2) * 26} width={10} height={12} fill={WARM} opacity={0.75} /> : null)}</g>)}
    </g>
  );
};

/* ================= 1) BACKGROUND SETS (empty) ================= */
/** The son's bedroom at night. Wall line F0R. Door left, window right, shelf, poster, lamp. */
export const F_ROOM = 1640;
export const SetRoom: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "rm" }) => {
  const F = F_ROOM;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#1d2227"], [0.6, "#2d3339"], [1, "#262b30"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={i * 50} y={0} width={2} height={F} fill="#fff" opacity={0.03} />)}
      {/* doorway with lit hallway */}
      <rect x={40} y={620} width={330} height={F - 620} fill="#4a4f55" />
      <rect x={40} y={620} width={330} height={F - 620} fill={WARM} opacity={0.1} />
      <path d={`M40,${F} L370,${F} L370,${F - 40} L120,${F - 40} Z`} fill="#5a5f65" opacity={0.6} />
      <rect x={250} y={760} width={70} height={110} fill="#3a3f45" /><rect x={262} y={772} width={46} height={86} fill="#5a5f65" />
      <rect x={24} y={604} width={362} height={18} fill="#5c6268" {...ink(4)} /><rect x={24} y={604} width={18} height={F - 604} fill="#5c6268" {...ink(4)} /><rect x={368} y={604} width={18} height={F - 604} fill="#5c6268" {...ink(4)} />
      {/* open door leaf */}
      <path d={`M386,622 L446,600 L446,${F + 14} L386,${F}`} fill="#3f454b" {...ink(4)} /><circle cx={432} cy={1140} r={7} fill="#9aa0a6" />
      {/* window */}
      <rect x={640} y={430} width={340} height={430} fill="#121820" />
      <NightCity x={640} y={580} w={340} h={280} seed={5} />
      <circle cx={900} cy={510} r={26} fill="#e8ecf0" opacity={0.85} /><circle cx={900} cy={510} r={60} fill="#e8ecf0" opacity={0.08} />
      <rect x={640} y={430} width={340} height={430} fill="none" stroke="#5c6268" strokeWidth={16} /><line x1={810} y1={430} x2={810} y2={860} stroke="#5c6268" strokeWidth={10} /><line x1={640} y1={645} x2={980} y2={645} stroke="#5c6268" strokeWidth={8} />
      <rect x={624} y={860} width={372} height={20} fill="#6b7178" {...ink(4)} />
      <path d="M600,400 C620,560 600,760 616,900 L660,900 C650,760 668,560 650,400 Z" fill="#4a3f46" {...ink(4)} />
      <path d="M1020,400 C1000,560 1020,760 1004,900 L960,900 C970,760 952,560 970,400 Z" fill="#4a3f46" {...ink(4)} />
      <rect x={590} y={390} width={440} height={14} rx={7} fill="#3a3f45" {...ink(3)} />
      {/* wall shelf with books + poster */}
      <rect x={470} y={1020} width={150} height={190} fill="#3a4550" {...ink(4)} /><path d="M490,1180 L545,1060 L600,1180 Z" fill="#6b7a88" /><circle cx={545} cy={1060} r={12} fill="#c9cdd1" />
      <rect x={660} y={1000} width={320} height={16} fill="#5c6268" {...ink(4)} />
      {[[672, 60, "#6b5a5a"], [700, 74, "#5a6470"], [730, 66, "#6b7178"], [758, 80, "#4f5a64"], [790, 62, "#7a6a5a"], [850, 50, "#5c6268"]].map(([x, h, c], i) => <rect key={i} x={x as number} y={1000 - (h as number)} width={i === 5 ? 60 : 26} height={h as number} fill={c as string} {...ink(3)} />)}
      <path d="M940,1000 L940,960 L930,940 L960,940 L950,960 L950,1000 Z" fill="#b8a070" {...ink(3)} />
      {/* wall light pool behind the desk area */}
      <Light id={`${id}p`} x={640} y={1300} rx={560} ry={460} o={0.22} />
      <Baseboard F={F} c="#30353a" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#3a3230" c2="#2a2624" seam="#1f1b19" />
      {/* rug */}
      <path d={`M300,${F + 120} L980,${F + 120} L1080,${F + 260} L180,${F + 260} Z`} fill="#3a3f4a" {...ink(4)} />
      <path d={`M330,${F + 138} L955,${F + 138} L1036,${F + 244} L226,${F + 244} Z`} fill="none" stroke="#565e6c" strokeWidth={4} />
      {/* hanging lamp */}
      <line x1={600} y1={0} x2={600} y2={690} stroke="#0e1012" strokeWidth={5} />
      <path d="M526,760 L674,760 L640,690 L560,690 Z" fill="#5c6268" {...ink(4)} /><ellipse cx={600} cy={760} rx={70} ry={11} fill={WARM} />
      <Light id={`${id}l`} x={600} y={1150} rx={640} ry={760} o={0.3 + Math.sin(f * 0.21) * 0.005} />
      <Vignette id={id} />
    </g>
  );
};

/** Bus stop, 4 AM. Road in perspective, skyline, shelter, streetlight. */
export const F_BUS = 1600;
export const SetBusStop: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "bs" }) => {
  const F = F_BUS, r = rng(41);
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#0d1117"], [0.7, "#1b2430"], [1, "#2a3240"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={r() * W} cy={r() * 800} r={1 + r() * 2} fill="#e8ecf0" opacity={0.25 + 0.35 * Math.abs(Math.sin(f * 0.04 + i))} />)}
      <NightCity x={0} y={820} w={W} h={420} seed={9} lit={0.12} />
      <rect y={1240} width={W} height={20} fill="#151a20" />
      {/* road */}
      <path d={`M0,1260 L${W},1260 L${W},${F - 120} L0,${F - 120} Z`} fill="#22272d" />
      {Array.from({ length: 6 }).map((_, i) => { const x = ((i * 260 - f * 2) % 1560 + 1560) % 1560 - 240; return <rect key={i} x={x} y={1380} width={150} height={12} fill="#6b7178" opacity={0.6} />; })}
      {/* curb + sidewalk */}
      <rect y={F - 120} width={W} height={24} fill="#4a5057" {...ink(3)} />
      <rect y={F - 96} width={W} height={96} fill="#353b42" />
      <Floor id={id} F={F} vp={[540, 800]} c1="#2e3339" c2="#262b30" seam="#1c2025" n={10} />
      {/* puddle */}
      <ellipse cx={760} cy={F + 160} rx={220} ry={30} fill="#4a5462" opacity={0.6} /><ellipse cx={760} cy={F + 160} rx={150} ry={16} fill={WARM} opacity={0.12} />
      {/* shelter */}
      <rect x={60} y={1060} width={420} height={26} rx={6} fill="#5c6268" {...ink(4)} />
      <rect x={76} y={1086} width={16} height={F - 1086} fill="#5c6268" {...ink(3)} /><rect x={448} y={1086} width={16} height={F - 1086} fill="#5c6268" {...ink(3)} />
      <rect x={92} y={1100} width={356} height={340} fill="#9fb0c0" opacity={0.12} /><rect x={92} y={1100} width={356} height={340} fill="none" stroke="#6b7178" strokeWidth={4} />
      <rect x={120} y={1440} width={300} height={22} rx={6} fill="#6b7178" {...ink(4)} /><rect x={140} y={1462} width={12} height={F - 1462} fill="#4a5057" /><rect x={390} y={1462} width={12} height={F - 1462} fill="#4a5057" />
      <rect x={110} y={1120} width={140} height={190} rx={8} fill="#dfe3e6" {...ink(4)} />
      <text x={180} y={1170} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={40} fill="#2c3035">BUS</text>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={130} y={1192 + i * 26} width={100} height={8} rx={3} fill="#9aa0a6" />)}
      {/* trash bin */}
      <path d={`M520,${F - 6} L530,${F - 150} L610,${F - 150} L620,${F - 6} Z`} fill="#4a5057" {...ink(4)} /><rect x={522} y={F - 166} width={96} height={18} rx={6} fill="#5c6268" {...ink(3)} />
      <Contact x={570} y={F} w={130} />
      {/* streetlight */}
      <rect x={880} y={520} width={22} height={F - 520} fill="#4a5057" {...ink(4)} />
      <path d="M891,520 Q891,460 800,460 L740,460" fill="none" stroke={INKC} strokeWidth={24} /><path d="M891,520 Q891,460 800,460 L740,460" fill="none" stroke="#4a5057" strokeWidth={14} />
      <path d="M690,452 L790,452 L776,484 L704,484 Z" fill="#5c6268" {...ink(4)} /><ellipse cx={740} cy={484} rx={34} ry={6} fill={WARM} />
      <path d={`M706,484 L774,484 L1000,${F + 120} L420,${F + 120} Z`} fill={WARM} opacity={0.07} />
      <Light id={`${id}l`} x={740} y={560} rx={260} ry={260} o={0.55} />
      <Light id={`${id}g`} x={720} y={F + 60} rx={360} ry={90} o={0.25} />
      <Contact x={891} y={F} w={90} />
      <Vignette id={id} v={0.65} />
    </g>
  );
};

/** Warehouse after hours: trusses, racks in perspective, lamps, loading door. */
export const F_WH = 1640;
export const SetWarehouse: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "wh" }) => {
  const F = F_WH, vp: Pt = [540, 1060];
  const rackX = [-260, 60, 380, 700, 1020];
  const towards = (x: number, y: number, k: number): Pt => [x + (vp[0] - x) * k, y + (vp[1] - y) * k];
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#15181b"], [0.5, "#23272b"], [1, "#2a2e32"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* back wall + loading door */}
      <rect x={300} y={760} width={480} height={F - 760} fill="#1c2024" />
      <rect x={420} y={980} width={240} height={F - 980} fill="#a9b7c4" opacity={0.55} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={420} y1={980 + i * 30} x2={660} y2={980 + i * 30} stroke="#6b7a88" strokeWidth={3} />)}
      <rect x={420} y={980} width={240} height={F - 980} fill="none" stroke="#3a3f45" strokeWidth={10} />
      <path d={`M420,${F} L660,${F} L820,${H} L260,${H} Z`} fill="#c9d4de" opacity={0.08} />
      {/* trusses */}
      {[0, 1, 2].map((i) => { const y = 240 + i * 170; return <g key={i}><line x1={0} y1={y} x2={W} y2={y} stroke="#0e1012" strokeWidth={10} />
        {Array.from({ length: 10 }).map((_, j) => <line key={j} x1={j * 120} y1={y} x2={j * 120 + 120} y2={y + 70} stroke="#0e1012" strokeWidth={5} />)}<line x1={0} y1={y + 70} x2={W} y2={y + 70} stroke="#0e1012" strokeWidth={6} /></g>; })}
      {/* tall shelving units, left and right (front view, clear and solid) */}
      {[[-20, 360], [740, 360]].map(([x0, w], side) => (
        <g key={side}>
          <rect x={x0} y={700} width={w} height={F - 700} fill="#1f2327" />
          {[0, 1, 2, 3].map((lvl) => { const y = 840 + lvl * 220; return (
            <g key={lvl}>
              {Array.from({ length: 3 }).map((_, k) => { const bw = 90 + ((k + lvl + side) % 3) * 14, bh = 110 + ((k * 7 + lvl) % 3) * 30;
                return <g key={k}><rect x={x0 + 20 + k * 112} y={y - bh} width={bw} height={bh} rx={3} fill={["#7d848c", "#6b7178", "#868c93"][(k + lvl + side) % 3]} {...ink(4)} />
                  <rect x={x0 + 20 + k * 112 + bw / 2 - 8} y={y - bh} width={16} height={bh} fill="#c9cdd1" opacity={0.45} /></g>; })}
              <rect x={x0} y={y} width={w} height={18} fill="#5c6268" {...ink(4)} />
            </g>); })}
          <rect x={x0} y={700} width={20} height={F - 700} fill="#4a5057" {...ink(4)} /><rect x={x0 + w - 20} y={700} width={20} height={F - 700} fill="#4a5057" {...ink(4)} />
          <Contact x={x0 + w / 2} y={F} w={w} o={0.35} />
        </g>
      ))}
      {/* lamps */}
      {[220, 540, 860].map((x, i) => <g key={i}><line x1={x} y1={0} x2={x} y2={600} stroke="#0e1012" strokeWidth={4} />
        <path d={`M${x - 70},640 L${x + 70},640 L${x + 34},598 L${x - 34},598 Z`} fill="#5c6268" {...ink(4)} /><ellipse cx={x} cy={640} rx={66} ry={9} fill={WARM} />
        <path d={`M${x - 64},640 L${x + 64},640 L${x + 300},${F} L${x - 300},${F} Z`} fill={WARM} opacity={0.045} />
        <Light id={`${id}l${i}`} x={x} y={720} rx={300} ry={220} o={0.32 + 0.01 * Math.sin(f * 0.4 + i)} /></g>)}
      {/* wall clock */}
      <g transform="translate(540 860)"><circle r={54} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={-22} y2={-26} stroke={INKC} strokeWidth={7} strokeLinecap="round" /><line x1={0} y1={0} x2={30} y2={-18} stroke={INKC} strokeWidth={5} strokeLinecap="round" /></g>
      <Floor id={id} F={F} vp={vp} c1="#34383c" c2="#26292d" seam="#1c1f22" n={12} />
      <path d={`M0,${F + 160} L${W},${F + 160}`} stroke="#8c8a6a" strokeWidth={10} strokeDasharray="60 40" opacity={0.35} />
      <Vignette id={id} v={0.6} />
    </g>
  );
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Rainy street at night: wet sidewalk, warm restaurant window with diners, awning, lamp. */
export const F_ST = 1620;
export const SetRainStreet: React.FC<{ f?: number; id?: string; rain?: boolean }> = ({ f = 0, id = "st", rain = true }) => {
  const F = F_ST, r = rng(77);
  const drops = Array.from({ length: 140 }, () => ({ x: r() * (W + 300), y: r() * H, l: 40 + r() * 60 }));
  return (
    <g>
      <defs><Grad id={`${id}sk`} stops={[[0, "#0e1217"], [1, "#1f262e"]]} /></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      <NightCity x={0} y={560} w={420} h={520} seed={21} lit={0.15} />
      {/* brick facade */}
      <rect x={420} y={300} width={700} height={F - 300} fill="#3a3132" {...ink(5)} />
      {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={420} y1={320 + i * 32} x2={1120} y2={320 + i * 32} stroke="#2c2526" strokeWidth={3} />)}
      {Array.from({ length: 40 }).map((_, i) => Array.from({ length: 8 }).map((__, j) => <line key={`${i}-${j}`} x1={440 + j * 90 + (i % 2) * 45} y1={320 + i * 32} x2={440 + j * 90 + (i % 2) * 45} y2={352 + i * 32} stroke="#2c2526" strokeWidth={3} />))}
      {/* upper windows */}
      {[[500, 420], [760, 420], [500, 660], [760, 660]].map(([x, y], i) => <rect key={i} x={x} y={y} width={160} height={170} fill={i === 1 ? "#4a3d2e" : "#171b20"} {...ink(5)} />)}
      {/* restaurant window */}
      <rect x={470} y={980} width={610} height={520} fill="#e9d2a8" />
      <Light id={`${id}in`} x={780} y={1180} rx={420} ry={300} c="#fff3dc" o={0.5} />
      {[620, 900].map((x, i) => <g key={i}><line x1={x} y1={980} x2={x} y2={1110} stroke="#5a4a3a" strokeWidth={3} /><path d={`M${x - 34},1140 L${x + 34},1140 L${x + 18},1110 L${x - 18},1110 Z`} fill="#8a6a4a" /></g>)}
      {[[560, 1330], [840, 1330]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={180} height={14} fill="#6a5040" /><rect x={x + 80} y={y + 14} width={14} height={150} fill="#5a4030" />
        <circle cx={x - 6} cy={y - 110} r={26} fill="#8a7a6a" /><rect x={x - 34} y={y - 82} width={56} height={90} rx={20} fill="#7a6a5a" />
        <circle cx={x + 190} cy={y - 110} r={26} fill="#7a6a5a" /><rect x={x + 160} y={y - 82} width={56} height={90} rx={20} fill="#6a5a4a" />
        <ellipse cx={x + 60} cy={y - 4} rx={22} ry={6} fill="#f4ead8" /><ellipse cx={x + 120} cy={y - 4} rx={22} ry={6} fill="#f4ead8" /></g>)}
      <rect x={470} y={980} width={610} height={520} fill="none" stroke="#2a2526" strokeWidth={18} />
      <line x1={775} y1={980} x2={775} y2={1500} stroke="#2a2526" strokeWidth={12} />
      {/* awning */}
      <path d="M440,900 L1080,900 L1080,980 L400,980 Z" fill="#4a3a3c" {...ink(5)} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${420 + i * 74},980 q37,30 74,0`} fill="#4a3a3c" {...ink(4)} />)}
      <rect x={470} y={1500} width={610} height={F - 1500} fill="#2a2526" />
      <Floor id={id} F={F} vp={[300, 900]} c1="#2a3038" c2="#1f242a" seam="#171b20" n={10} />
      {/* wet reflections */}
      <path d={`M470,${F} L1080,${F} L1080,${F + 220} L520,${F + 260} Z`} fill={WARM} opacity={0.12} />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={500 + i * 95} y={F + 30 + (i % 3) * 50} width={70} height={6} rx={3} fill={WARM} opacity={0.25} />)}
      {/* street lamp left */}
      <rect x={150} y={700} width={18} height={F - 700} fill="#3a4047" {...ink(4)} /><path d="M120,690 L198,690 L184,720 L134,720 Z" fill="#4a5057" {...ink(4)} />
      <Light id={`${id}lp`} x={159} y={760} rx={240} ry={240} o={0.4} /><Contact x={159} y={F} w={80} />
      {rain && <g stroke="#cdd6e0" strokeWidth={3} opacity={0.35}>{drops.map((q, i) => { const y = (q.y + f * 42) % H; const x = q.x - (y / H) * 260; return <line key={i} x1={x} y1={y} x2={x - 12} y2={y + q.l} />; })}</g>}
      {rain && Array.from({ length: 10 }).map((_, i) => { const k = ((f + i * 9) % 30) / 30; const rr = rng(i * 7 + 3); const x = rr() * W, y = F + 20 + rr() * 260; return <ellipse key={`s${i}`} cx={x} cy={y} rx={6 + k * 22} ry={2 + k * 5} fill="none" stroke="#cdd6e0" strokeWidth={2} opacity={0.4 * (1 - k)} />; })}
      <Vignette id={id} v={0.6} />
    </g>
  );
};

/** Small kitchen at 2 AM: cabinets, sink, fridge, window, wall clock, warm lamp over the table area. */
export const F_KIT = 1660;
export const SetKitchen: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "kt" }) => {
  const F = F_KIT;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#1a1d21"], [0.6, "#2b3035"], [1, "#262a2e"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* backsplash tiles */}
      {Array.from({ length: 6 }).map((_, i) => Array.from({ length: 10 }).map((__, j) => <rect key={`${i}-${j}`} x={560 + j * 54 + (i % 2) * 27} y={1050 + i * 40} width={52} height={38} fill="#363c42" stroke="#2a2f34" strokeWidth={2} />))}
      {/* upper cabinets */}
      {[0, 1, 2].map((i) => <g key={i}><rect x={560 + i * 176} y={720} width={168} height={260} rx={6} fill="#3f454b" {...ink(4)} /><rect x={560 + i * 176 + 136} y={830} width={8} height={40} rx={4} fill="#9aa0a6" /></g>)}
      {/* window over sink */}
      <rect x={110} y={600} width={330} height={360} fill="#121820" />
      <NightCity x={110} y={760} w={330} h={200} seed={33} lit={0.2} />
      <circle cx={180} cy={680} r={20} fill="#e8ecf0" opacity={0.8} />
      <rect x={110} y={600} width={330} height={360} fill="none" stroke="#5c6268" strokeWidth={14} {...{ paintOrder: "stroke" }} /><line x1={275} y1={600} x2={275} y2={960} stroke="#5c6268" strokeWidth={8} />
      {/* wall clock 2:00 */}
      <g transform="translate(470 520)"><circle r={60} fill="#dfe3e6" {...ink(5)} /><line x1={0} y1={0} x2={34} y2={-20} stroke={INKC} strokeWidth={7} strokeLinecap="round" /><line x1={0} y1={0} x2={0} y2={-46} stroke={INKC} strokeWidth={5} strokeLinecap="round" /></g>
      {/* lower counter + sink + fridge */}
      <rect x={540} y={1290} width={540} height={F - 1290} fill="#3a3f45" {...ink(5)} />
      <rect x={530} y={1276} width={560} height={22} fill="#6b7178" {...ink(4)} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={560 + i * 176} y={1320} width={160} height={F - 1340} rx={6} fill="#454a50" {...ink(3)} /><rect x={560 + i * 176 + 128} y={1360} width={8} height={40} rx={4} fill="#9aa0a6" /></g>)}
      <path d="M640,1276 L640,1240 Q640,1210 670,1210 L690,1210" fill="none" stroke="#9aa0a6" strokeWidth={10} />
      {/* baby bottle + kettle on counter */}
      <rect x={880} y={1200} width={30} height={76} rx={10} fill="#dfe3e6" {...ink(3)} /><rect x={884} y={1184} width={22} height={18} rx={6} fill="#c9cdd1" {...ink(3)} />
      <path d="M960,1276 L960,1220 Q990,1190 1030,1220 L1030,1276 Z" fill="#6b7178" {...ink(4)} />
      {/* lamp over the table */}
      <line x1={420} y1={0} x2={420} y2={760} stroke="#0e1012" strokeWidth={5} />
      <path d="M340,830 L500,830 L466,760 L374,760 Z" fill="#5c6268" {...ink(4)} /><ellipse cx={420} cy={830} rx={76} ry={11} fill={WARM} />
      <Light id={`${id}l`} x={420} y={1220} rx={620} ry={720} o={0.34 + Math.sin(f * 0.17) * 0.005} />
      <Baseboard F={F} c="#30353a" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#33302e" c2="#272422" seam="#1c1a18" />
      <Vignette id={id} v={0.62} />
    </g>
  );
};

/** Dark bedroom, 3:15 AM: window with blinds and moonlight stripes, wardrobe, jacket on a hook. */
export const F_BED = 1660;
export const SetBedroom: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "bd" }) => {
  const F = F_BED;
  return (
    <g>
      <defs><Grad id={`${id}w`} stops={[[0, "#101316"], [0.7, "#1b1f23"], [1, "#181b1e"]]} /></defs>
      <rect width={W} height={F} fill={`url(#${id}w)`} />
      {/* window with blinds */}
      <rect x={140} y={460} width={360} height={460} fill="#2a3a4c" />
      {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={140} y={466 + i * 33} width={360} height={20} fill="#3e4a58" />)}
      <rect x={140} y={460} width={360} height={460} fill="none" stroke="#3a3f45" strokeWidth={14} />
      <path d={`M140,920 L500,920 L820,${F} L300,${F} Z`} fill="#9fb4c8" opacity={0.06} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${330 + i * 40},${F + 40 + i * 16} L${700 + i * 40},${F + 40 + i * 16} L${720 + i * 40},${F + 52 + i * 16} L${350 + i * 40},${F + 52 + i * 16} Z`} fill="#9fb4c8" opacity={0.1} />)}
      {/* wardrobe */}
      <rect x={760} y={560} width={300} height={F - 560} fill="#262a2e" {...ink(5)} /><line x1={910} y1={560} x2={910} y2={F} stroke={INKC} strokeWidth={5} />
      <rect x={890} y={1060} width={8} height={50} rx={4} fill="#6b7178" /><rect x={922} y={1060} width={8} height={50} rx={4} fill="#6b7178" />
      {/* jacket on hook */}
      <rect x={640} y={760} width={40} height={12} fill="#4a5057" />
      <path d="M660,772 C610,860 600,1000 620,1080 L700,1080 C720,1000 710,860 660,772 Z" fill="#4a5057" {...ink(4)} />
      <Baseboard F={F} c="#202428" />
      <Floor id={id} F={F} vp={[540, 900]} c1="#25221f" c2="#1c1a18" seam="#141210" />
      <Vignette id={id} v={0.7} />
    </g>
  );
};

/* ================= 2) INDIVIDUAL ITEMS ================= */
/** Metal thermos. Origin = bottom centre. wear 0 = new, 1 = dented and scratched. */
export const Thermos: React.FC<{ x?: number; y?: number; s?: number; r?: number; wear?: number }> = ({ x = 0, y = 0, s = 1, r = 0, wear = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-22} y={-120} width={44} height={120} rx={10} fill={wear < 0.3 ? "#c4cad0" : "#a3a9af"} {...ink(5)} />
    <rect x={-13} y={-112} width={7} height={102} rx={3} fill="#f2f4f6" opacity={0.75} />
    <rect x={-22} y={-86} width={44} height={9} fill="#7d848c" />
    <rect x={-24} y={-144} width={48} height={28} rx={8} fill="#50565d" {...ink(5)} />
    <rect x={-15} y={-152} width={30} height={10} rx={4} fill="#3a3f45" {...ink(3)} />
    {wear > 0.3 && <g opacity={Math.min(1, wear)}><path d="M4,-64 q12,4 10,22 q-8,4 -12,-6 Z" fill="#6b7178" /><line x1={-16} y1={-34} x2={-2} y2={-26} stroke="#5c6268" strokeWidth={3} /><line x1={6} y1={-104} x2={14} y2={-96} stroke="#5c6268" strokeWidth={2} /></g>}
    {wear > 0.8 && <rect x={-22} y={-60} width={44} height={14} fill="#d9dde1" {...ink(3)} />}
  </g>
);
export const Mug: React.FC<{ x?: number; y?: number; s?: number; fill?: number }> = ({ x = 0, y = 0, s = 1, fill = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M22,-42 C48,-42 48,-12 22,-12" fill="none" stroke={INKC} strokeWidth={15} /><path d="M22,-42 C48,-42 48,-12 22,-12" fill="none" stroke="#e4e7ea" strokeWidth={8} />
    <rect x={-26} y={-56} width={52} height={56} rx={8} fill="#e4e7ea" {...ink(5)} />
    {fill > 0 && <ellipse cx={0} cy={-52} rx={20} ry={4} fill="#7d6a58" opacity={fill} />}
  </g>
);
export const Laptop: React.FC<{ x?: number; y?: number; s?: number; glow?: number; flip?: boolean }> = ({ x = 0, y = 0, s = 1, glow = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-80,0 L80,0 L72,-12 L-72,-12 Z" fill="#7d848c" {...ink(4)} />
    <path d="M-72,-12 L-100,-150 L-86,-156 L-58,-14 Z" fill="#3a3f45" {...ink(4)} />
    <path d="M-62,-18 L-88,-146" stroke="#dfe7ef" strokeWidth={8} opacity={0.6 * glow} />
  </g>
);
export const Desk: React.FC<{ x?: number; y?: number; w?: number; h?: number }> = ({ x = 0, y = 0, w = 380, h = 300 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={26} rx={4} fill="#5a5048" {...ink(5)} />
    <rect x={-w / 2 + 14} y={-h + 26} width={22} height={h - 26} fill="#4a423c" {...ink(4)} />
    <rect x={w / 2 - 120} y={-h + 26} width={106} height={h - 26} fill="#4f4640" {...ink(4)} />
    <rect x={w / 2 - 108} y={-h + 60} width={82} height={70} rx={4} fill="#5a5048" {...ink(3)} /><rect x={w / 2 - 78} y={-h + 92} width={22} height={6} rx={3} fill="#9aa0a6" />
    <rect x={w / 2 - 108} y={-h + 150} width={82} height={70} rx={4} fill="#5a5048" {...ink(3)} /><rect x={w / 2 - 78} y={-h + 182} width={22} height={6} rx={3} fill="#9aa0a6" />
  </g>
);
export const Chair: React.FC<{ x?: number; y?: number; seat?: number; flip?: boolean; s?: number }> = ({ x = 0, y = 0, seat = 210, flip, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* back legs + backrest */}
    <rect x={-96} y={-seat - 250} width={18} height={seat + 250} rx={6} fill="#4a423c" {...ink(4)} />
    <rect x={-92} y={-seat - 236} width={26} height={150} rx={8} fill="#5a5048" {...ink(4)} />
    <rect x={-96} y={-seat - 250} width={30} height={24} rx={8} fill="#5a5048" {...ink(4)} />
    {/* seat */}
    <path d={`M-104,${-seat} L104,${-seat} L98,${-seat + 22} L-100,${-seat + 22} Z`} fill="#5a5048" {...ink(4)} />
    {/* front legs + rung */}
    <rect x={84} y={-seat + 22} width={16} height={seat - 22} fill="#4a423c" {...ink(3)} />
    <rect x={-88} y={-seat + 22} width={16} height={seat - 22} fill="#4a423c" {...ink(3)} />
    <rect x={-80} y={-seat * 0.38} width={170} height={10} fill="#3e3732" {...ink(2)} />
  </g>
);
export const Table: React.FC<{ x?: number; y?: number; w?: number; h?: number }> = ({ x = 0, y = 0, w = 520, h = 300 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={26} rx={4} fill="#5a5048" {...ink(5)} />
    <rect x={-w / 2 + 20} y={-h + 26} width={20} height={h - 26} fill="#4a423c" {...ink(4)} /><rect x={w / 2 - 40} y={-h + 26} width={20} height={h - 26} fill="#4a423c" {...ink(4)} />
  </g>
);
export const Bed: React.FC<{ x?: number; y?: number; w?: number }> = ({ x = 0, y = 0, w = 640 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 30} y={-420} width={40} height={420} rx={8} fill="#3a3f45" {...ink(5)} />
    <rect x={-w / 2} y={-180} width={w} height={140} rx={10} fill="#454a50" {...ink(5)} />
    <rect x={-w / 2} y={-40} width={20} height={40} fill="#2c3035" /><rect x={w / 2 - 20} y={-40} width={20} height={40} fill="#2c3035" />
    <rect x={-w / 2 + 20} y={-250} width={180} height={70} rx={28} fill="#6b7178" {...ink(4)} />
    <path d={`M${-w / 2 + 120},-180 C${-w / 2 + 160},-240 ${w / 2 - 60},-230 ${w / 2},-196 L${w / 2},-150 L${-w / 2 + 120},-150 Z`} fill="#4f5a66" {...ink(4)} />
  </g>
);
export const Nightstand: React.FC<{ x?: number; y?: number }> = ({ x = 0, y = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-230} width={220} height={230} rx={6} fill="#3a3f45" {...ink(5)} />
    <rect x={-90} y={-200} width={180} height={80} rx={4} fill="#454a50" {...ink(3)} /><rect x={-14} y={-166} width={28} height={8} rx={4} fill="#9aa0a6" />
  </g>
);
export const AlarmClock: React.FC<{ x?: number; y?: number; s?: number; t?: string; on?: number }> = ({ x = 0, y = 0, s = 1, t = "3:15", on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-70} width={160} height={70} rx={14} fill="#3a3f45" {...ink(5)} />
    <rect x={-66} y={-60} width={132} height={50} rx={8} fill="#0b0c0e" />
    <text x={-8} y={-22} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={38} fill="#ff7a5a" opacity={on}>{t}</text>
    <text x={50} y={-24} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={14} fill="#ff7a5a" opacity={on}>AM</text>
  </g>
);
/** Worn-out work shoe: sole torn open at the toe, holes, frayed lace. Origin = heel bottom, pointing right. */
export const Boot: React.FC<{ x?: number; y?: number; s?: number; flip?: boolean; gap?: number }> = ({ x = 0, y = 0, s = 1, flip, gap = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {/* sole, peeling away at the front */}
    <path d={`M-44,-12 L20,-12 L74,${-6 + 14 * gap} Q84,${-2 + 14 * gap} 76,${4 + 14 * gap} L18,2 L-46,2 Z`} fill="#26292c" {...ink(5)} />
    {/* upper */}
    <path d="M-44,-12 L-44,-78 C-44,-92 -30,-96 -16,-94 L8,-94 L10,-52 C34,-50 60,-42 70,-24 C74,-16 74,-12 70,-12 Z" fill="#5c6268" {...ink(5)} />
    {/* open mouth of the torn toe */}
    <path d={`M30,-12 Q54,${-2 + 6 * gap} 72,-10`} fill="#0b0c0e" opacity={0.9} />
    {/* holes + scuffs */}
    <circle cx={44} cy={-34} r={6} fill="#141618" /><circle cx={-22} cy={-44} r={4} fill="#141618" />
    <path d="M-34,-24 l14,-4 M-6,-70 l10,6" stroke="#3e4349" strokeWidth={3} strokeLinecap="round" />
    {/* frayed lace */}
    <path d="M10,-52 l-18,-6 M10,-64 l-18,-6 M4,-56 C16,-80 30,-74 24,-58 M4,-56 C-6,-78 -20,-70 -10,-60" fill="none" stroke="#c9cdd1" strokeWidth={3} strokeLinecap="round" />
    <path d="M24,-58 l6,14 M-10,-60 l-4,16" stroke="#c9cdd1" strokeWidth={2.5} strokeLinecap="round" />
  </g>
);
export const Box: React.FC<{ x?: number; y?: number; w?: number; h?: number; c?: string }> = ({ x = 0, y = 0, w = 150, h = 120, c = "#8c939a" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={4} fill={c} {...ink(5)} />
    <rect x={-12} y={-h} width={24} height={h} fill="#c9cdd1" opacity={0.6} />
    <rect x={-w / 2 + 12} y={-h + 14} width={40} height={26} fill="#dfe3e6" {...ink(2)} />
  </g>
);
export const Bills: React.FC<{ x?: number; y?: number; n?: number }> = ({ x = 0, y = 0, n = 4 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }).map((_, i) => <g key={i} transform={`rotate(${(i - n / 2) * 7} 0 -6)`}><rect x={-70 + i * 10} y={-12 - i * 4} width={120} height={14} rx={2} fill={i === n - 1 ? "#f2f4f6" : "#d4d8dc"} {...ink(3)} /></g>)}
    <g transform="translate(110 -10) rotate(-6)"><rect x={-60} y={-14} width={120} height={16} rx={2} fill="#e4e7ea" {...ink(3)} /></g>
  </g>
);
/** An envelope/bill you can read: "PAST DUE". */
export const DueNotice: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={110} rx={4} fill="#f2f4f6" {...ink(4)} />
    <rect x={-66} y={-96} width={90} height={10} fill="#9aa0a6" /><rect x={-66} y={-78} width={120} height={8} fill="#c9cdd1" /><rect x={-66} y={-64} width={110} height={8} fill="#c9cdd1" />
    <rect x={-70} y={-44} width={140} height={30} rx={3} fill="none" stroke="#c0392b" strokeWidth={4} />
    <text x={0} y={-21} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={20} fill="#c0392b">PAST DUE</text>
  </g>
);
/** Swaddled baby, lying on its side with the face toward camera. Origin = centre of the bundle. */
export const Baby: React.FC<{ x?: number; y?: number; s?: number; r?: number; f?: number; asleep?: boolean }> = ({ x = 0, y = 0, s = 1, r = 0, f = 0, asleep = true }) => {
  const br = 1 + Math.sin(f * 0.12) * 0.015;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {/* blanket bundle */}
      <g transform={`scale(${br} ${br})`}>
        <path d="M-120,10 C-130,-40 -80,-62 -10,-60 C60,-58 110,-40 112,0 C114,36 70,52 0,52 C-70,52 -114,44 -120,10 Z" fill="#b9c4cf" {...ink(5)} />
        <path d="M-90,-30 C-40,-10 30,-4 100,-20" fill="none" stroke="#8d9aa8" strokeWidth={5} strokeLinecap="round" />
        <path d="M-60,30 C-10,20 50,24 96,12" fill="none" stroke="#8d9aa8" strokeWidth={4} strokeLinecap="round" />
        {/* hood around the face */}
        <circle cx={-96} cy={-22} r={62} fill="#b9c4cf" {...ink(5)} />
      </g>
      {/* face */}
      <circle cx={-92} cy={-20} r={44} fill="#f6efe8" {...ink(4)} />
      <ellipse cx={-70} cy={-4} rx={9} ry={6} fill="#f2c6b8" opacity={0.8} />
      <ellipse cx={-114} cy={-4} rx={9} ry={6} fill="#f2c6b8" opacity={0.8} />
      {asleep ? <g stroke={INKC} strokeWidth={3.5} fill="none" strokeLinecap="round"><path d="M-112,-24 q8,6 16,0" /><path d="M-86,-24 q8,6 16,0" /></g>
        : <g fill={INKC}><circle cx={-104} cy={-24} r={4.5} /><circle cx={-78} cy={-24} r={4.5} /></g>}
      <path d="M-98,-6 q6,4 12,0" fill="none" stroke={INKC} strokeWidth={3} strokeLinecap="round" />
      <path d="M-112,-58 q14,-14 26,-2" fill="none" stroke="#c9b8a8" strokeWidth={4} strokeLinecap="round" />
      {/* tiny hand peeking out */}
      <circle cx={-42} cy={14} r={14} fill="#f6efe8" {...ink(3)} />
    </g>
  );
};
export const Streetlight: React.FC = () => null;

/* ================= review boards ================= */
const SETS: { el: React.FC<{ f?: number; id?: string }>; name: string }[] = [
  { el: SetRoom, name: "NOW · son's bedroom" },
  { el: SetBusStop, name: "AGE 17 · bus stop, 4 AM" },
  { el: SetWarehouse, name: "AGE 19 · warehouse" },
  { el: SetRainStreet, name: "AGE 24 · rainy street" },
  { el: SetKitchen, name: "AGE 30 · kitchen, 2 AM" },
  { el: SetBedroom, name: "AGE 41 · bedroom, 3:15 AM" },
];
export const SB_W = 2280, SB_H = 900;
export const Day01SetsBoard: React.FC = () => {
  const cw = 340, ch = 604, g = 30;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${SB_W} ${SB_H}`} width="100%" height="100%">
        <text x={g} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Step 1 · background sets (empty, no characters)</text>
        {SETS.map((S, i) => {
          const x = g + i * (cw + 34), y = 90;
          return (
            <g key={i}>
              <svg x={x} y={y} width={cw} height={ch} viewBox={`0 0 ${W} ${H}`}><S.el f={30} id={`b${i}`} /></svg>
              <rect x={x} y={y} width={cw} height={ch} fill="none" stroke="#444" strokeWidth={2} />
              <text x={x} y={y + ch + 40} fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{S.name}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
export const IB_W = 2000, IB_H = 1200;
export const Day01ItemsBoard: React.FC = () => {
  const cell = (x: number, y: number, label: string, el: React.ReactNode, w = 300, h = 300) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#2a2e33" />
      <g transform={`translate(${x + w / 2} ${y + h - 50})`}>{el}</g>
      <text x={x + w / 2} y={y + h + 34} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${IB_W} ${IB_H}`} width="100%" height="100%">
        <text x={30} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Step 2 · individual items (drawn alone, before placing)</text>
        {cell(30, 90, "thermos · age 17 / 30 / 41", <g><Thermos x={-90} wear={0} s={1.2} /><Thermos x={0} wear={0.5} s={1.2} /><Thermos x={90} wear={1} s={1.2} /></g>)}
        {cell(360, 90, "baby (swaddled, asleep)", <Baby y={-80} s={1.05} />)}
        {cell(690, 90, "cup of tea · laptop", <g><Mug x={-90} s={1.3} /><Laptop x={60} s={1.1} /></g>)}
        {cell(1020, 90, "alarm clock 3:15", <AlarmClock y={-60} s={1.4} />)}
        {cell(1350, 90, "broken work shoes", <g><Boot x={-80} s={1.15} gap={1} /><Boot x={60} s={1.15} gap={0.5} flip /></g>)}
        {cell(1680, 90, "bills + PAST DUE", <g><Bills x={-20} y={-20} /><DueNotice x={10} y={-60} s={1} r={-5} /></g>, 290)}
        {cell(30, 520, "desk", <Desk w={280} h={230} />, 300, 420)}
        {cell(360, 520, "chair", <Chair seat={150} s={0.9} />, 300, 420)}
        {cell(690, 520, "table", <Table w={260} h={220} />, 300, 420)}
        {cell(1020, 520, "bed", <g transform="scale(0.42)"><Bed w={600} /></g>, 300, 420)}
        {cell(1350, 520, "nightstand + clock", <g><Nightstand /><AlarmClock y={-230} s={0.9} /></g>, 300, 420)}
        {cell(1680, 520, "boxes", <g><Box x={-40} w={130} h={110} /><Box x={50} w={110} h={90} c="#9aa0a6" /><Box x={0} y={-110} w={120} h={100} c="#7d848c" /></g>, 290, 420)}
      </svg>
    </AbsoluteFill>
  );
};
