// Stickbelievable Short #3: Mary Anderson and the windshield wiper (vertical 1080x1920).
// First story built with the cinematic kit (cine.tsx): sky + light preset per shot, depth layers with focus blur and
// haze, rack focus, light rays / glows / snow / rain / bokeh, colour grade (applied by ShortVideo from `light`).
// Shots animate on u = t / d so they follow the voice.
import React from "react";
import { INK, Kit, PAPER, Pose, shadeOf, Stick } from "./char";
import { Bokeh, Depth, Glow, LIGHT, Light, Rain, Rays, Sky, Snowfall } from "./cine";
import { Toon } from "./coover";
import { cl, ez, O, P, popS, rnd, SH, SW, T } from "./morgan";

type ShotFn = React.FC<{ t: number; d: number }>;
const RED = "#D7263D", GOLD = "#D9B44A", SNOWC = "#EEF2F5";
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- cast ----------
const MARY: Kit = { hat: "lady", hair: "bun", dress: "#6E3B4E", shirt: "#6E3B4E" };
const DRIVER: Kit = { hat: "driver", shirt: "#2E3B55", coat: "suit", stache: true };
const CRITIC: Kit = { hat: "top", shirt: "#3A3530", coat: "suit", tie: "#7A2E2E", stache: true };
const MAN1: Kit = { hat: "bowler", shirt: "#4A4038", coat: "suit", stache: true };
const MAN2: Kit = { hat: "top", shirt: "#2F3A45", coat: "suit", tie: GOLD };
const MAN3: Kit = { hat: "bowler", shirt: "#5A4A3A", coat: "suit", skin: "#C99A6E" };
const SIT: Partial<Pose> = { hipY: -80, legL: [86, -86], legR: [94, -94] };

// ---------- world pieces ----------
const City: React.FC<{ y: number; seed: number; tone: string; lit?: number; snow?: boolean; s?: number }> = ({ y, seed, tone, lit = 0, snow = true, s = 1 }) => {
  let x = -160;
  const out: React.ReactNode[] = [];
  for (let i = 0; x < SW + 160; i++) {
    const w = (120 + rnd(seed * 13 + i) * 110) * s, h = (260 + rnd(seed * 7 + i) * 420) * s, c = i % 2 ? tone : shadeOf(tone, 0.92);
    out.push(<g key={i}>
      <rect x={x} y={y - h} width={w} height={h + 400} fill={c} />
      <rect x={x - 6} y={y - h - 14} width={w + 12} height={16} fill={shadeOf(tone, 0.8)} />
      {snow && <path d={`M${x - 6} ${y - h - 14} q ${w / 4} -10 ${w / 2} -2 q ${w / 4} -8 ${w / 2 + 12} 0 v 6 h ${-w - 12} Z`} fill={SNOWC} />}
      {Array.from({ length: Math.floor(h / (70 * s)) }).map((_, r) => Array.from({ length: Math.max(1, Math.floor(w / (46 * s))) }).map((__, k) =>
        <rect key={`${r}-${k}`} x={x + 14 * s + k * 46 * s} y={y - h + 26 * s + r * 70 * s} width={22 * s} height={34 * s} fill={rnd(seed + i * 31 + r * 7 + k) < lit ? "#F6C978" : shadeOf(tone, 0.72)} />))}
    </g>);
    x += w + 4;
  }
  return <g>{out}</g>;
};
const Street: React.FC<{ y: number; c?: string }> = ({ y, c = "#DCE2E7" }) => (
  <g><rect x={-300} y={y} width={SW + 600} height={SH - y + 300} fill={c} />
    {[y + 50, y + 70, y + 170, y + 190].map((yy, i) => <path key={i} d={`M-300 ${yy} H ${SW + 300}`} stroke="#8D949B" strokeWidth={i % 2 ? 4 : 6} />)}
    {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={rnd(i + 40) * SW} cy={y + 20 + rnd(i + 50) * 260} rx={40 + rnd(i) * 60} ry={6} fill="#ffffff" opacity={0.6} />)}
  </g>
);
// 1902 electric streetcar, side view, front (driver end) on the right; origin = left end at rail level
const Streetcar: React.FC<{ x: number; y: number; s?: number; glassSnow?: number; wiped?: number; lit?: boolean }> = ({ x, y, s = 1, glassSnow = 1, wiped = 0, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M300 -330 L 560 -620" {...O(7)} /><circle cx={560} cy={-620} r={9} fill={INK} />
    {[120, 200, 560, 640].map((wx) => <g key={wx}><circle cx={wx} cy={-14} r={28} fill="#3A3A3A" {...O(5)} /><circle cx={wx} cy={-14} r={8} fill="#8D949B" /></g>)}
    <rect x={60} y={-62} width={640} height={34} fill="#2B2B2B" {...O(5)} />
    <Toon id="scb" d="M40 -60 L 40 -290 Q 40 -304 54 -304 L 720 -304 Q 734 -304 734 -290 L 734 -60 Z" fill="#7A2E2E" hi="M60 -290 H 600" />
    <Toon id="scf" d="M734 -60 L 734 -296 Q 790 -296 812 -270 L 812 -60 Z" fill="#6A2828" off={[6, 6]} />
    <rect x={40} y={-196} width={694} height={30} fill="#E9DCC0" {...O(4)} />
    <T x={380} y={-172} size={24} w={800} color="#7A2E2E">BROADWAY · 1902</T>
    {Array.from({ length: 8 }).map((_, i) => <g key={i}><rect x={70 + i * 80} y={-282} width={56} height={74} rx={6} fill={lit ? "#F3C77A" : "#BFD0DC"} {...O(4)} />
      <path d={`M${80 + i * 80} -272 l 16 0 l -14 50`} stroke="#ffffff" strokeWidth={4} opacity={0.5} fill="none" /></g>)}
    {/* the front glass */}
    <rect x={748} y={-280} width={54} height={104} rx={4} fill="#BFD0DC" {...O(4)} />
    <g opacity={glassSnow}>{Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={752 + rnd(i + 3) * 46} cy={-276 + rnd(i + 9) * 96} r={14 + rnd(i) * 10} fill={SNOWC} />)}</g>
    {wiped > 0 && <ellipse cx={776} cy={-226} rx={22 * wiped} ry={34 * wiped} fill="#BFD0DC" />}
    <path d="M24 -304 Q 400 -350 828 -300 L 828 -290 L 24 -292 Z" fill="#5E2222" {...O(5)} />
    <path d="M30 -306 Q 200 -330 400 -326 Q 600 -332 824 -304" fill="none" stroke={SNOWC} strokeWidth={16} strokeLinecap="round" />
    <circle cx={800} cy={-90} r={14} fill={lit ? "#FFE3A0" : "#E8DCA0"} {...O(4)} />
  </g>
);
const LampPost: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-900} width={28} height={900} fill="#22252A" />
    <path d="M-40 -900 L 40 -900 L 30 -990 L -30 -990 Z" fill={on ? "#F6D58C" : "#9AA0A6"} {...O(5)} />
    <path d="M-50 -990 L 0 -1030 L 50 -990 Z" fill="#22252A" />
    {on && <Glow id={`lp${x}`} x={0} y={-945} r={170} color="#FFD58A" op={0.8} />}
  </g>
);
const Paper: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; fill?: string; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, fill = "#F5EEDC", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 16} y={-h / 2 + 20} width={w} height={h} fill="#000" opacity={0.22} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fill} {...O(5)} />
    {children}
  </g>
);
const StampTxt: React.FC<{ x: number; y: number; s: number; text: string; rot?: number; color?: string; w?: number; size?: number }> = ({ x, y, s, text, rot = -10, color = RED, w = 520, size = 64 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={s > 0 ? 0.92 : 0}>
    <rect x={-w / 2} y={-62} width={w} height={124} rx={12} fill="none" stroke={color} strokeWidth={12} />
    <T x={0} y={size * 0.37} size={size} color={color} w={800}>{text}</T>
  </g>
);
// clean-arc mask for a wiper: everything inside the swept sector (from a0 to a1 degrees, 0 = pointing right, CCW up) is cut out
const sector = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => `${cx + Math.cos((a * Math.PI) / 180) * r} ${cy - Math.sin((a * Math.PI) / 180) * r}`;
  return `M${cx} ${cy} L ${p(a0)} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 0 ${p(a1)} Z`;
};
const GlassSnow: React.FC<{ x: number; y: number; w: number; h: number; seed?: number }> = ({ x, y, w, h, seed = 1 }) => (
  <g filter="url(#frost)">
    <defs><filter id="frost" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={7} /></filter></defs>
    <rect x={x} y={y} width={w} height={h} fill={SNOWC} opacity={0.82} />
    {Array.from({ length: 46 }).map((_, i) => <circle key={i} cx={x + rnd(i + seed) * w} cy={y + rnd(i + seed + 60) * h} r={18 + rnd(i + seed + 9) * 40} fill="#ffffff" opacity={0.75} />)}
    {Array.from({ length: 30 }).map((_, i) => <circle key={`s${i}`} cx={x + rnd(i + seed + 200) * w} cy={y + rnd(i + seed + 260) * h} r={5 + rnd(i) * 6} fill="#C9D3DB" opacity={0.6} />)}
  </g>
);

// ---------- shots ----------
// 1: snowstorm street, the driver wipes the glass by hand
const A1: ShotFn = ({ t, d }) => {
  const u = t / d, hz = LIGHT.snow.haze, wipe = Math.sin(t * 0.55) * 16;
  return (
    <g>
      <Sky l="snow" id="sk1" />
      <Depth id="a1f" z={3.4} haze={hz}><City y={1160} seed={1} tone="#7F8C99" lit={0.25} /></Depth>
      <Snowfall t={t} layer="far" n={80} seed={1} />
      <Depth id="a1m" z={1.8} haze={hz}><City y={1240} seed={4} tone="#8A7E74" lit={0.4} s={1.2} /></Depth>
      <Street y={1250} />
      <path d="M-300 640 H 1400" stroke="#2B2B2B" strokeWidth={4} />
      <Streetcar x={20} y={1320} s={1.02} glassSnow={1} wiped={cl(u * 1.6)} />
      <Stick trait="none" pose={P({ lean: -8, tilt: -6, armR: [120 + wipe, 30], armL: [-20, 30] })} expr="worried" id="a1d" x={940} y={1400} s={0.95} t={t} kit={DRIVER} flip look={2} />
      <Snowfall t={t} layer="mid" n={40} seed={2} />
      <Depth id="a1n" z={-1.6}><LampPost x={60} y={2000} s={1.6} /></Depth>
      <Snowfall t={t} layer="near" n={12} seed={3} />
    </g>
  );
};
// 2: inside the warm streetcar, rack focus from the driver (far) to Mary (near)
const A2: ShotFn = ({ t, d }) => {
  const u = t / d, f = lerp(1.8, 0, ez((u - 0.25) / 0.2)), hz = LIGHT.interior.haze;
  return (
    <g>
      <Sky l="interior" id="sk2" />
      <Depth id="a2b" z={1.8} focus={f} haze={hz}>
        <rect x={-300} y={560} width={SW + 600} height={900} fill="#5A3E2B" />
        {Array.from({ length: 5 }).map((_, i) => <g key={i}><rect x={60 + i * 210} y={660} width={150} height={230} rx={10} fill="#AFC0CE" {...O(5)} />
          {Array.from({ length: 6 }).map((__, k) => <circle key={k} cx={70 + i * 210 + rnd(i * 9 + k) * 130} cy={670 + ((rnd(i * 5 + k) * 220 + t * 3) % 220)} r={4} fill="#fff" />)}</g>)}
        <rect x={-300} y={1150} width={SW + 600} height={500} fill="#4A3324" />
        <rect x={-300} y={1060} width={SW + 600} height={90} fill="#7A5638" {...O(5)} />
        <Stick trait="none" pose={P({ lean: -6, armR: [130 + Math.sin(t * 0.5) * 14, 30], armL: [-10, 20] })} expr="worried" id="a2d" x={140} y={1150} s={0.62} t={t} kit={DRIVER} flip />
        {[200, 540, 880].map((x, i) => <Glow key={i} id={`a2l${i}`} x={x} y={600} r={200} color="#FFC46B" op={0.75} />)}
      </Depth>
      <Depth id="a2f" z={0} focus={f} haze={hz}>
        <rect x={360} y={1370} width={800} height={70} rx={14} fill="#8A6040" {...O(6)} />
        <rect x={420} y={1440} width={680} height={600} fill="#6A4A32" {...O(6)} />
        <Stick trait="none" pose={P({ ...SIT, lean: -4, tilt: -6, armR: [40, 60], armL: [20, 70] })} expr="calm" id="a2m" x={740} y={1460} s={1.3} t={t} kit={MARY} flip look={-4} />
      </Depth>
      <Glow id="a2w" x={540} y={900} r={700} color="#FFB867" op={0.25} />
    </g>
  );
};
// 3: night, oil lamp, the design draws itself on paper in the foreground
const A3: ShotFn = ({ t, d }) => {
  const u = t / d, k = (a: number, b: number) => ez((u - a) / (b - a)), hz = LIGHT.lamp.haze;
  const draw = (a: number, b: number) => ({ pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - k(a, b) });
  return (
    <g>
      <Sky l="lamp" id="sk3" />
      <Depth id="a3b" z={1.5} haze={hz}>
        <rect x={-300} y={400} width={SW + 600} height={1200} fill="#2A2C3A" />
        <rect x={660} y={600} width={300} height={380} fill="#1D2B4A" {...O(6)} /><path d="M810 600 V 980 M660 790 H 960" {...O(5)} />
        <circle cx={880} cy={680} r={34} fill="#F4F1EA" opacity={0.9} />
        <rect x={-300} y={1130} width={SW + 600} height={50} fill="#6A4A32" {...O(5)} />
        <Stick trait="none" pose={P({ lean: 10, tilt: 14, armR: [70, 40], armL: [40, 50], hipY: -40 })} expr="determined" id="a3m" x={420} y={1230} s={0.95} t={t} kit={MARY} />
        <g transform="translate(200 1130)"><path d="M-30 0 L -20 -80 L 20 -80 L 30 0 Z" fill="#C9A24A" {...O(4)} /><path d="M-12 -80 Q -16 -140 0 -150 Q 16 -140 12 -80 Z" fill="#FFF0C0" opacity={0.9} /></g>
      </Depth>
      <Rays id="a3r" x={810} y={620} angle={28} spread={26} len={1500} color="#9CC8FF" op={0.28} />
      <Glow id="a3g" x={200} y={1020} r={420} color="#FFB45A" op={0.85} />
      <Paper x={540} y={1470} w={880} h={620} rot={-3} fill="#EFE6CF">
        <T x={-400} y={-250} size={30} anchor="start" w={800} color="#3B4A6A">WINDOW CLEANING DEVICE · M. ANDERSON</T>
        <rect x={-300} y={-200} width={420} height={330} fill="none" stroke="#3B4A6A" strokeWidth={6} style={draw(0.05, 0.25)} />
        <path d="M-90 -200 L -90 60" stroke="#3B4A6A" strokeWidth={7} fill="none" style={draw(0.25, 0.42)} />
        <rect x={-104} y={-120} width={28} height={180} rx={8} fill="none" stroke={RED} strokeWidth={6} style={draw(0.4, 0.55)} />
        <circle cx={-90} cy={-200} r={12} fill="none" stroke="#3B4A6A" strokeWidth={6} style={draw(0.25, 0.3)} />
        <path d="M-90 -200 Q 120 -240 220 -120 L 220 150 M 220 150 L 300 60" stroke="#3B4A6A" strokeWidth={6} fill="none" style={draw(0.55, 0.78)} />
        <circle cx={300} cy={60} r={16} fill={RED} opacity={k(0.75, 0.8)} />
        <g opacity={k(0.48, 0.55)}><path d="M-60 -40 L 40 -80" stroke={RED} strokeWidth={3} /><T x={50} y={-80} size={30} anchor="start" color={RED} w={800}>RUBBER BLADE</T></g>
        <g opacity={k(0.8, 0.88)}><T x={300} y={120} size={30} color={RED} w={800}>LEVER</T></g>
      </Paper>
      <g transform={`translate(${lerp(-60, 300, k(0.05, 0.85)) + 540} ${1470 + lerp(-180, 120, (Math.sin(u * 20) + 1) / 2)}) rotate(30)`}><rect x={-8} y={-110} width={16} height={110} fill={GOLD} {...O(4)} /><path d="M-8 0 L 0 18 L 8 0 Z" fill={INK} /></g>
    </g>
  );
};
// 4: inside the cab: pull the lever, the blade sweeps a clean arc in the snow
const A4: ShotFn = ({ t, d }) => {
  const u = t / d, go = ez((u - 0.12) / 0.3), back = ez((u - 0.5) / 0.25), ang = 200 + 140 * go - 140 * back; // degrees (0 = right, 270 = down), 200 = resting left
  const swept = 200 + 140 * go, hz = LIGHT.snow.haze;
  const px = 540, py = 640, L = 620;
  const tip = [px + Math.cos((ang * Math.PI) / 180) * L, py - Math.sin((ang * Math.PI) / 180) * L];
  return (
    <g>
      <Sky l="snow" id="sk4" />
      <Depth id="a4o" z={2.2} haze={hz}><City y={1150} seed={7} tone="#808C98" lit={0.3} /><Street y={1150} /></Depth>
      <Snowfall t={t} layer="far" n={60} seed={4} />
      <Glow id="a4g" x={540} y={900} r={600} color="#ffffff" op={0.25} />
      <defs><mask id="a4m" maskUnits="userSpaceOnUse" x={0} y={0} width={SW} height={SH}><rect width={SW} height={SH} fill="#fff" />{go > 0.01 && <path d={sector(px, py, L + 40, 200, swept)} fill="#000" />}</mask></defs>
      <g mask="url(#a4m)"><GlassSnow x={120} y={620} w={840} h={640} seed={5} /></g>
      {/* the blade on its arm */}
      <path d={`M${px} ${py} L ${tip[0]} ${tip[1]}`} stroke="#2B2B2B" strokeWidth={14} strokeLinecap="round" />
      <g><path d={`M${px + (tip[0] - px) * 0.45} ${py + (tip[1] - py) * 0.45} L ${tip[0]} ${tip[1]}`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M${px + (tip[0] - px) * 0.45} ${py + (tip[1] - py) * 0.45} L ${tip[0]} ${tip[1]}`} stroke="#4A4A4A" strokeWidth={18} strokeLinecap="round" /></g>
      <circle cx={px} cy={py} r={20} fill={GOLD} {...O(5)} />
      {/* window frame + dark cab */}
      <path d={`M-300 -300 H ${SW + 300} V ${SH + 300} H -300 Z M120 620 H 960 V 1260 H 120 Z`} fill="#3E2A1E" fillRule="evenodd" />
      <path d="M120 620 H 960 V 1260 H 120 Z" fill="none" stroke="#7A5638" strokeWidth={26} />
      <path d="M120 620 H 960 V 1260 H 120 Z" fill="none" {...O(6)} />
      {/* lever + driver */}
      <g transform={`translate(860 1420) rotate(${-30 + 60 * go - 60 * back})`}><rect x={-10} y={-170} width={20} height={170} fill="#8D949B" {...O(4)} /><circle cx={0} cy={-170} r={22} fill={RED} {...O(5)} /></g>
      <path d="M860 1420 L 960 1260" stroke="#8D949B" strokeWidth={8} />
      <Stick trait="none" pose={P({ ...SIT, armR: [lerp(70, 110, go - back), 10], armL: [-10, 40] })} expr={u > 0.35 ? "happy" : "determined"} id="a4d" x={560} y={1640} s={1.05} t={t} kit={DRIVER} />
      <rect x={300} y={1560} width={420} height={60} rx={10} fill="#5A3E2B" {...O(5)} />
    </g>
  );
};
// 5: patent granted (foreground), then focus racks to men laughing in a smoky club
const A5: ShotFn = ({ t, d }) => {
  const u = t / d, f = lerp(0, 1.6, ez((u - 0.45) / 0.15)), hz = LIGHT.interior.haze, laugh = Math.abs(Math.sin(t * 0.45));
  return (
    <g>
      <Sky l="interior" id="sk5" />
      <Depth id="a5b" z={1.6} focus={f} haze={hz}>
        <rect x={-300} y={500} width={SW + 600} height={1500} fill="#4A3426" />
        {[220, 860].map((x, i) => <Glow key={i} id={`a5g${i}`} x={x} y={700} r={260} color="#FFB867" op={0.8} />)}
        {[[230, MAN1], [520, MAN2], [800, MAN3]].map(([x, kit], i) => <Stick key={i} trait="none" pose={P({ lean: -10 + laugh * 6, tilt: -14, armR: [60, 60], armL: [-40, 80], hipY: -laugh * 6 })} expr="happy" id={`a5m${i}`} x={x as number} y={1300} s={0.95} t={t} kit={kit as Kit} flip={i === 2} />)}
        {u > 0.5 && [[300, 820], [700, 760], [900, 880]].map(([x, y], i) => <T key={i} x={x} y={y - laugh * 20} size={60} color="#FFE3A0" outline w={800}>HA!</T>)}
      </Depth>
      <Depth id="a5f" z={0} focus={f} haze={hz}>
        <Paper x={540} y={1480} w={760} h={560} rot={4}>
          <T x={0} y={-200} size={40} w={800}>UNITED STATES PATENT OFFICE</T>
          <T x={0} y={-140} size={30}>No. 743,801 · NOV. 10, 1903</T>
          <T x={0} y={-90} size={34} w={800} color="#3B4A6A">WINDOW CLEANING DEVICE</T>
          {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-320 ${-30 + i * 40} H ${300 - (i % 2) * 90}`} {...O(3)} opacity={0.3} />)}
          <StampTxt x={140} y={190} s={popS(t, d * 0.18) * 0.8} text="GRANTED" rot={-8} color="#2F6B3A" w={420} />
        </Paper>
      </Depth>
      <Rays id="a5r" x={100} y={420} angle={-20} spread={20} len={1400} color="#FFD9A0" op={0.18} />
    </g>
  );
};
// 6: the critic: "He'll crash!" with a thought-bubble cutaway
const A6: ShotFn = ({ t, d }) => {
  const u = t / d, wave = Math.sin(t * 0.5), swerve = ez((u - 0.55) / 0.2), hz = LIGHT.interior.haze;
  return (
    <g>
      <Sky l="interior" id="sk6" />
      <Depth id="a6b" z={2.2} haze={hz}>
        <rect x={-300} y={500} width={SW + 600} height={1500} fill="#4A3426" />
        {[150, 900].map((x, i) => <Glow key={i} id={`a6g${i}`} x={x} y={760} r={280} color="#FFB867" op={0.8} />)}
        {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={40 + i * 270} y={820} width={180} height={260} fill="#5E4434" {...O(5)} />)}
      </Depth>
      <Stick trait="none" pose={P({ lean: 4, tilt: 10, armR: [120 + wave * 10, 40], armL: [-20, 60] })} expr="sly" id="a6c" x={330} y={2040} s={1.95} t={t} kit={CRITIC} look={3} />
      {/* thought bubble cutaway */}
      <g transform={`translate(760 880) scale(${ez(u / 0.12)})`}>
        <circle cx={-250} cy={260} r={22} fill={PAPER} {...O(5)} /><circle cx={-200} cy={200} r={34} fill={PAPER} {...O(5)} />
        <ellipse cx={0} cy={0} rx={270} ry={240} fill={PAPER} {...O(7)} />
        <g transform={`rotate(${-18 * swerve}) translate(${-60 * swerve} 0)`}>
          <Toon id="a6car" d="M-170 80 L -150 -30 Q -140 -60 -100 -60 L 100 -60 Q 140 -60 150 -30 L 170 80 Z" fill="#7A2E2E" />
          <rect x={-120} y={-40} width={240} height={90} rx={10} fill="#BFD0DC" {...O(5)} />
          <circle cx={-40} cy={10} r={18} fill="#fff" {...O(4)} /><circle cx={20} cy={10} r={18} fill="#fff" {...O(4)} />
          <circle cx={-40 + wave * 9} cy={12} r={7} fill={INK} /><circle cx={20 + wave * 9} cy={12} r={7} fill={INK} />
          <path d={`M0 52 L ${Math.sin(wave) * 110} ${52 - Math.cos(wave) * 90}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          {[-130, 130].map((x) => <circle key={x} cx={x} cy={90} r={26} fill="#2B2B2B" {...O(4)} />)}
        </g>
        {swerve > 0.2 && [0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 30} ${130 + i * 8} q 40 10 70 -10`} fill="none" {...O(5)} opacity={swerve} />)}
      </g>
      <g transform={`translate(600 1240) scale(${popS(t, d * 0.5)})`}><path d="M-200 -80 H 260 Q 280 -80 280 -60 V 40 Q 280 60 260 60 H -120 L -190 110 L -160 60 H -200 Q -220 60 -220 40 V -60 Q -220 -80 -200 -80 Z" fill="#FBF8F1" {...O(6)} />
        <T x={30} y={10} size={68} color={RED} w={800}>HE'LL CRASH!</T></g>
    </g>
  );
};
// 7: the letter from Canada; focus racks to Mary at the window
const A7: ShotFn = ({ t, d }) => {
  const u = t / d, slide = ez(u / 0.2), open = ez((u - 0.22) / 0.18), f = lerp(0, 1.6, ez((u - 0.78) / 0.15)), hz = LIGHT.snow.haze;
  return (
    <g>
      <Sky l="snow" id="sk7" />
      <Depth id="a7b" z={1.6} focus={f} haze={hz}>
        <rect x={-300} y={480} width={SW + 600} height={1600} fill="#8C8F94" />
        <rect x={560} y={600} width={380} height={560} fill="#DCE4EA" {...O(6)} /><path d="M750 600 V 1160 M560 880 H 940" {...O(5)} />
        <Stick trait="none" pose={P({ lean: 6, tilt: 18, armR: [40, 60], armL: [-10, 30] })} expr="worried" id="a7m" x={760} y={1500} s={1.05} t={t} kit={MARY} flip />
      </Depth>
      <Rays id="a7r" x={750} y={620} angle={20} spread={24} len={1300} color="#E8F0F8" op={0.22} />
      <Depth id="a7f" z={0} focus={f} haze={hz}>
        <g transform={`translate(${lerp(-700, 0, slide)} 0)`}>
          <Paper x={500} y={1520} w={720} h={420} rot={-4} fill="#E9DFC8">
            <path d={`M-360 -210 L 0 ${-210 + 200 * (1 - open)} L 360 -210`} fill="none" {...O(5)} />
            <rect x={210} y={-180} width={110} height={130} fill="#C94A3A" {...O(4)} /><T x={265} y={-100} size={24} color={PAPER} w={800}>CANADA</T>
            <T x={-60} y={40} size={34}>Miss M. Anderson</T><T x={-60} y={84} size={28}>Birmingham, Alabama</T>
          </Paper>
          <g transform={`translate(520 ${1520 - 380 * open}) rotate(-2)`} opacity={open}>
            <rect x={-300} y={-260} width={600} height={500} fill="#FBF8F1" {...O(5)} />
            <T x={0} y={-190} size={30} w={800}>DINNING & ECKENSTEIN · MONTREAL</T>
            <T x={0} y={-120} size={30}>"...we do not consider it</T><T x={0} y={-76} size={30}>to be of such commercial value</T><T x={0} y={-32} size={30}>as would warrant...</T>
            {Array.from({ length: 3 }).map((_, i) => <path key={i} d={`M-240 ${20 + i * 40} H ${200 - i * 60}`} {...O(3)} opacity={0.3} />)}
            <StampTxt x={0} y={150} s={popS(t, d * 0.55) * 0.9} text="NO COMMERCIAL VALUE" rot={-8} w={540} size={46} />
          </g>
        </g>
      </Depth>
    </g>
  );
};
// 8: the drawings go into a drawer that slides shut; dust in a thin beam
const A8: ShotFn = ({ t, d }) => {
  const u = t / d, drop = ez(u / 0.3), shut = ez((u - 0.4) / 0.3);
  return (
    <g>
      <Sky l="night" id="sk8" />
      <rect x={-300} y={500} width={SW + 600} height={1600} fill="#2C2A30" />
      <Toon id="desk" d={`M-40 900 H 1120 V 1900 H -40 Z`} fill="#5E4230" off={[0, 14]} />
      <g transform={`translate(540 ${1250 + 160 * (1 - shut)}) scale(${1 + 0.15 * (1 - shut)})`}>
        <path d={`M-380 ${-150} L 380 -150 L ${420} ${-150 + 200 * (1 - shut)} L -420 ${-150 + 200 * (1 - shut)} Z`} fill="#2A1C14" {...O(5)} />
        {(1 - shut) > 0.05 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${-120 + i * 110} ${-150 + 120 * (1 - shut) - 300 * (1 - ez((u - i * 0.07) / 0.2))}) rotate(${-8 + i * 7})`}><rect x={-140} y={-90} width={280} height={180} fill="#C9D8EA" {...O(4)} />
          <path d="M-100 -50 H 80 M-100 -10 H 40 M-60 30 L 40 -40" stroke="#3B4A6A" strokeWidth={4} /></g>)}
        <Toon id="drf" d={`M-420 ${-150 + 200 * (1 - shut)} H 420 V ${50 + 200 * (1 - shut)} H -420 Z`} fill="#7A5638" hi={`M-390 ${-130 + 200 * (1 - shut)} H 200`} />
        <rect x={-70} y={-60 + 200 * (1 - shut)} width={140} height={28} rx={14} fill={GOLD} {...O(4)} />
      </g>
      <Glow id="a8g" x={140} y={760} r={520} color="#FFC98A" op={0.45} />
      <Rays id="a8r" x={-60} y={500} angle={-50} spread={8} len={1700} color="#FFE7B8" op={0.4} n={2} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={200 + rnd(i) * 700 + Math.sin(t * 0.04 + i) * 20} cy={700 + rnd(i + 20) * 600 + Math.cos(t * 0.03 + i) * 20} r={2 + rnd(i + 5) * 3} fill="#FFE7B8" opacity={0.5} />)}
    </g>
  );
};
// 9: patent expired 1920; earnings counter rolls to $0
const A9: ShotFn = ({ t, d }) => {
  const u = t / d, roll = ez((u - 0.45) / 0.3), hz = LIGHT.sunset.haze;
  return (
    <g>
      <Sky l="sunset" id="sk9" />
      <Depth id="a9b" z={2.4} haze={hz}><City y={1200} seed={9} tone="#5A4A6A" lit={0.5} snow={false} /></Depth>
      <Glow id="a9s" x={540} y={1150} r={700} color="#FFB45A" op={0.55} />
      <rect x={-300} y={1200} width={SW + 600} height={1000} fill="#3E2E3A" />
      <Paper x={540} y={1050} w={720} h={520} rot={-5}>
        <T x={0} y={-180} size={38} w={800}>PATENT No. 743,801</T><T x={0} y={-124} size={30} color="#3B4A6A" w={800}>WINDOW CLEANING DEVICE</T>
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-300 ${-60 + i * 40} H ${280 - (i % 2) * 80}`} {...O(3)} opacity={0.3} />)}
        <StampTxt x={0} y={150} s={popS(t, d * 0.15) * 0.9} text="EXPIRED · 1920" rot={-9} w={560} />
      </Paper>
      <g transform="translate(540 1500)" opacity={ez((u - 0.35) / 0.1)}>
        <rect x={-260} y={-90} width={520} height={180} rx={22} fill="#1E1E1E" {...O(6)} />
        <T x={-110} y={30} size={90} color="#F2B705" w={800}>$</T>
        <g><defs><clipPath id="a9c"><rect x={-60} y={-70} width={260} height={140} /></clipPath></defs>
          <g clipPath="url(#a9c)"><g transform={`translate(0 ${-roll * 600})`}>{["9,999", "4,200", "750", "60", "8", "0"].map((n, i) => <T key={i} x={70} y={34 + i * 120} size={90} color="#F2B705" w={800}>{n}</T>)}</g></g></g>
      </g>
    </g>
  );
};
// 10: today: night highway in the rain, a modern car head-on with wipers swiping
const A10: ShotFn = ({ t, d }) => {
  const u = t / d, sw = (Math.sin(t * 0.32) + 1) / 2, hz = LIGHT.night.haze;
  const W = (px: number, a: number) => <g transform={`translate(${px} 1255) rotate(${-a})`}><path d="M0 0 L 230 0" stroke={INK} strokeWidth={12} strokeLinecap="round" /><path d="M40 0 L 230 0" stroke="#2B2B2B" strokeWidth={8} strokeLinecap="round" /></g>;
  return (
    <g>
      <Sky l="night" id="sk10" />
      <Depth id="a10c" z={3} haze={hz}><City y={1080} seed={11} tone="#1F2A40" lit={0.55} snow={false} /></Depth>
      <Bokeh t={t} y0={820} y1={1120} />
      <rect x={-300} y={1100} width={SW + 600} height={1000} fill="#15192A" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={rnd(i + 3) * SW} y={1120} width={14} height={500} fill={["#FFD38A", "#FF8A5C", "#9CC8FF"][i % 3]} opacity={0.18} filter="url(#bkb)" />)}
      {[[-1, 1], [1, 1]].map(([s], i) => <path key={i} d={`M540 1100 L ${540 + s * 700} 1920`} stroke="#F2EFE6" strokeWidth={8} strokeDasharray="60 70" strokeDashoffset={-t * 14} opacity={0.6} />)}
      <g transform={`translate(0 ${Math.sin(t * 0.2) * 3})`}>
        <Toon id="a10b" d="M140 1560 L 160 1300 Q 170 1240 240 1220 L 330 1080 Q 350 1050 400 1050 L 680 1050 Q 730 1050 750 1080 L 840 1220 Q 910 1240 920 1300 L 940 1560 Z" fill="#9E2A2B" hi="M200 1300 Q 540 1270 880 1300" />
        <path d="M350 1250 L 400 1090 L 680 1090 L 730 1250 Z" fill="#2A3550" {...O(6)} />
        <path d="M420 1110 L 470 1110 L 420 1230 Z" fill="#ffffff" opacity={0.18} />
        {W(400, 170 * sw)}{W(640, 170 * sw)}
        <rect x={360} y={1380} width={360} height={90} rx={16} fill="#1E1E1E" {...O(5)} />
        {[[250, 1350], [830, 1350]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={70} ry={40} fill="#FFF6D8" {...O(5)} /><Glow id={`a10h${i}`} x={x} y={y} r={300} color="#FFF1C2" op={0.85} /></g>)}
        <rect x={180} y={1560} width={120} height={80} rx={14} fill="#1E1E1E" /><rect x={780} y={1560} width={120} height={80} rx={14} fill="#1E1E1E" />
      </g>
      <Rays id="a10r" x={250} y={1350} angle={0} spread={40} len={700} color="#FFF1C2" op={0.18} n={3} />
      <Rain t={t} n={90} />
    </g>
  );
};
// 11: Hall of Fame plaque under a spotlight
const A11: ShotFn = ({ t, d }) => {
  const u = t / d, on = ez((u - 0.08) / 0.12);
  return (
    <g>
      <Sky l="lamp" id="sk11" />
      <rect x={-300} y={400} width={SW + 600} height={1700} fill="#17161C" />
      <g opacity={on}><Rays id="a11r" x={540} y={380} angle={0} spread={34} len={1500} color="#FFE7B8" op={0.45} n={6} /></g>
      <g opacity={0.35 + 0.65 * on}>
        <Toon id="plq" d="M220 640 H 860 Q 880 640 880 660 V 1400 Q 880 1420 860 1420 H 220 Q 200 1420 200 1400 V 660 Q 200 640 220 640 Z" fill="#C79A3A" hi="M240 680 H 700" />
        <rect x={250} y={690} width={580} height={680} fill="none" stroke="#7A5A1E" strokeWidth={6} />
        <circle cx={540} cy={900} r={150} fill="#E9D7A8" {...O(6)} />
        <g transform="translate(540 1110) scale(0.62)"><Stick trait="none" pose={P({})} expr="calm" id="a11m" x={0} y={0} s={1} t={0} kit={MARY} shadow={false} /></g>
        <rect x={250} y={1060} width={580} height={310} fill="#C79A3A" />
        <T x={540} y={1130} size={46} w={800} color="#3A2A0E">MARY ANDERSON</T>
        <T x={540} y={1180} size={26} color="#3A2A0E">WINDOW CLEANING DEVICE · 1903</T>
        <T x={540} y={1260} size={30} w={800} color="#3A2A0E">NATIONAL INVENTORS</T><T x={540} y={1300} size={30} w={800} color="#3A2A0E">HALL OF FAME · 2011</T>
      </g>
      <Glow id="a11g" x={540} y={1000} r={520} color="#FFE7B8" op={0.35 * on} />
      {Array.from({ length: 22 }).map((_, i) => <circle key={i} cx={380 + rnd(i) * 320 + Math.sin(t * 0.04 + i) * 14} cy={500 + ((rnd(i + 9) * 1100 + t * 0.8) % 1100)} r={2 + rnd(i + 3) * 3} fill="#FFE7B8" opacity={0.6 * on} />)}
    </g>
  );
};
// 12: modern car POV: flick the stalk, wipers clear the snow... and outside is the 1902 street (loops to shot 1)
const A12: ShotFn = ({ t, d }) => {
  const u = t / d, flick = ez((u - 0.18) / 0.06), go = ez((u - 0.25) / 0.25), f = lerp(0, 1.2, ez((u - 0.5) / 0.2)), hz = LIGHT.snow.haze;
  const a = 150 * go * (1 - ez((u - 0.55) / 0.2)) + 0, sweptTo = 150 * go;
  const Wp = (px: number) => <g transform={`translate(${px} 1330) rotate(${-a})`}><path d="M0 0 L 380 0" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M120 0 L 380 0" stroke="#2B2B2B" strokeWidth={10} strokeLinecap="round" /></g>;
  return (
    <g>
      <Sky l="snow" id="sk12" />
      <Depth id="a12o" z={1.2} focus={f} haze={hz}>
        <Depth id="a12of" z={2} haze={hz}><City y={1100} seed={1} tone="#7F8C99" lit={0.25} /></Depth>
        <Street y={1150} />
        <Streetcar x={60} y={1250} s={0.8} glassSnow={1} />
        <Stick trait="none" pose={P({ lean: -8, tilt: -6, armR: [120 + Math.sin(t * 0.55) * 16, 30], armL: [-20, 30] })} expr="worried" id="a12d" x={790} y={1310} s={0.75} t={t} kit={DRIVER} flip />
        <Snowfall t={t} layer="mid" n={50} seed={6} />
      </Depth>
      <defs><mask id="a12m" maskUnits="userSpaceOnUse" x={0} y={0} width={SW} height={SH}><rect width={SW} height={SH} fill="#fff" />
        {sweptTo > 1 && [240, 600].map((px) => <path key={px} d={sector(px, 1330, 420, 0, sweptTo)} fill="#000" />)}</mask></defs>
      <g mask="url(#a12m)"><GlassSnow x={0} y={560} w={SW} h={800} seed={12} /></g>
      {Wp(240)}{Wp(600)}
      {/* the car interior frame */}
      <path d={`M-300 -300 H ${SW + 300} V ${SH + 300} H -300 Z M60 560 Q 540 520 1020 560 L 1080 1340 L 0 1340 Z`} fill="#1E1F24" fillRule="evenodd" />
      <path d="M60 560 Q 540 520 1020 560 L 1080 1340 L 0 1340 Z" fill="none" stroke="#33353C" strokeWidth={10} />
      <Toon id="dash" d="M-40 1330 Q 540 1290 1120 1330 L 1120 1960 L -40 1960 Z" fill="#2C2E35" off={[0, 12]} hi="M80 1340 Q 540 1310 1000 1340" />
      <path d="M260 1960 A 300 300 0 0 1 820 1960" fill="none" stroke="#111216" strokeWidth={48} />
      <g transform={`translate(800 1600) rotate(${-14 * flick})`}><rect x={0} y={-12} width={170} height={24} rx={12} fill="#55575E" {...O(4)} /></g>
      <circle cx={960 - 20 * flick} cy={1600 - 30 * flick} r={30} fill="#F2E6D8" {...O(5)} />
    </g>
  );
};

export const ANDERSON_SHOTS: { fn: ShotFn; light: Light }[] = [
  { fn: A1, light: "snow" }, { fn: A2, light: "interior" }, { fn: A3, light: "lamp" }, { fn: A4, light: "snow" },
  { fn: A5, light: "interior" }, { fn: A6, light: "interior" }, { fn: A7, light: "snow" }, { fn: A8, light: "night" },
  { fn: A9, light: "sunset" }, { fn: A10, light: "night" }, { fn: A11, light: "lamp" }, { fn: A12, light: "snow" },
];
export { SH };
