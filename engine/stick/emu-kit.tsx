// Stickbelievable Short #21 kit: The Great Emu War (Western Australia, 1932).
// Playbook 4d: curved, closed silhouettes; no thin line ever joins two uprights into a box (no fences with wires, no
// mast-to-mast lines); every drawing is checked alone on the EmuProps sheet before any shot uses it.
// Ad-safe: no bird is ever hurt. Bullets only kick up dust, feathers puff, emus dodge and win.
import React from "react";
import { INK } from "./char";
import { rnd } from "./morgan";
import { spr } from "./motion";
import { mixC, Tx } from "./saccharin-kit";

const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const EMU_C = "#4E3E30", EMU_L = "#7A6450", EMU_D = "#33281F", EMU_SKIN = "#7F95B0", LEG_C = "#77716A";
export const EARTH = "#C0703E", WHEAT = "#E2B957", WHEAT_D = "#B98A34", KHAKI = "#9C8A5E";

// ---------- the emu (side view, faces +x; origin = ground under the hips) ----------
// dist = px travelled (drives the stride: feet stay planted while on the ground), run 0..1 = walk/stand -> full sprint,
// peck 0..1 = head down to the ground, look 0..1 = head turns to face the camera, kick 0..1 = near leg kicks forward,
// expr = eye look, blink = eyes shut, crouch 0..1 = dip before a jump, medal = a little gold medal on a ribbon round the neck.
type EmuExpr = "calm" | "smug" | "shock" | "happy" | "angry" | "wink";
const ik = (hx: number, hy: number, fx: number, fy: number, L1: number, L2: number): [number, number] => {
  let dx = fx - hx, dy = fy - hy; const d0 = Math.hypot(dx, dy), d = Math.min(d0, L1 + L2 - 1);
  dx = (dx / d0) * d; dy = (dy / d0) * d;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const mx = hx + (dx * a) / d, my = hy + (dy * a) / d, px = -dy / d, py = dx / d;
  // the emu "knee" (really its ankle) bends BACKWARD: pick the side with the smaller x
  const k1: [number, number] = [mx + px * h, my + py * h], k2: [number, number] = [mx - px * h, my - py * h];
  return k1[0] < k2[0] ? k1 : k2;
};
export const Emu: React.FC<{ x: number; y: number; s: number; t: number; id: string; dist?: number; run?: number; peck?: number; look?: number;
  kick?: number; expr?: EmuExpr; blink?: boolean; flip?: boolean; crouch?: number; medal?: boolean; ph?: number; shadow?: boolean }> =
  ({ x, y, s, t, id, dist = 0, run = 0, peck = 0, look = 0, kick = 0, expr = "calm", blink, flip, crouch = 0, medal, ph = 0, shadow = true }) => {
  const A = 30 + 62 * run, S = 2 * Math.PI * A, p = (dist / S) * 2 * Math.PI + ph;
  const H = 30 + 70 * run, bob = (run > 0.05 ? 10 * run * Math.abs(sn(p)) : 3 * sn(t * 0.09 + ph)) + 30 * crouch;
  const hipY = -260 + bob, lean = 10 * run;
  const foot = (q: number, base: number): [number, number] => {
    if (run < 0.02 && dist === 0) return [base, 0];
    const lift = Math.max(0, -cs(q)) * H;
    return [base - A * sn(q), -lift];
  };
  let fN = foot(p, 26), fF = foot(p + Math.PI, -26);
  if (kick > 0) { const k = sn(clamp(kick) * Math.PI); fN = [fN[0] + (190 - fN[0]) * k, fN[1] + (-150 - fN[1]) * k]; }
  const L1 = 128, L2 = 136, hipLeg = hipY + 24;
  const leg = (hx: number, f: [number, number], c: string) => { const kn = ik(hx, hipLeg, f[0], f[1] - 14, L1, L2);
    const d = `M${hx} ${hipLeg} L ${kn[0].toFixed(1)} ${kn[1].toFixed(1)} L ${f[0].toFixed(1)} ${(f[1] - 14).toFixed(1)}`;
    const ta = Math.min(0, f[1]) < -20 ? 28 : 0;
    return <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${f[0]} ${f[1] - 10}) rotate(${ta})`}>
        {[-14, 6, 26].map((a, i) => <path key={i} d={`M0 0 L ${(cs((a * Math.PI) / 180) * 46).toFixed(1)} ${(sn((a * Math.PI) / 180) * 20 + 8).toFixed(1)}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
        {[-14, 6, 26].map((a, i) => <path key={i} d={`M0 0 L ${(cs((a * Math.PI) / 180) * 44).toFixed(1)} ${(sn((a * Math.PI) / 180) * 20 + 8).toFixed(1)}`} stroke={c} strokeWidth={6} strokeLinecap="round" />)}
      </g></g>; };
  // neck: from the chest up to the head; peck bends it down to the ground, run pushes it forward
  const ch: [number, number] = [96, hipY - 70];
  const headUp: [number, number] = [150 + 30 * run, hipY - 330 + 60 * run], headDown: [number, number] = [250, -50];
  const hd: [number, number] = [headUp[0] + (headDown[0] - headUp[0]) * peck, headUp[1] + (headDown[1] - headUp[1]) * peck + 4 * sn(t * 0.13 + ph) * (1 - run)];
  const c1: [number, number] = [ch[0] + 60 + 40 * peck, ch[1] - 60 + 60 * peck], c2: [number, number] = [hd[0] - 30 - 20 * peck, hd[1] + 90 - 120 * peck];
  const neck = `M${ch[0]} ${ch[1]} C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${hd[0]} ${hd[1]}`;
  const sway = 6 * sn(t * 0.07 + ph) + (run > 0.05 ? 4 * sn(p * 2) : 0);
  // body: a shaggy, drooping feather mound (scalloped hem), slightly lighter on top
  const hem = Array.from({ length: 9 }).map((_, i) => { const xx = 120 - i * 34, yy = hipY + 46 + (i > 5 ? (i - 5) * 16 : 0) + 6 * sn(t * 0.2 + i + p);
    return `Q ${xx - 10} ${yy + 22} ${xx - 34} ${yy}`; }).join(" ");
  const body = `M130 ${hipY - 60} Q 150 ${hipY - 10} 120 ${hipY + 46} ${hem} Q -230 ${hipY + 40} -200 ${hipY - 10} Q -170 ${hipY - 120} -40 ${hipY - 132} Q 80 ${hipY - 136} 130 ${hipY - 60} Z`;
  const lk = clamp(look), sx = 0.3 + 0.7 * Math.abs(1 - 2 * lk), front = lk > 0.5;
  const eyeR = 19, shut = blink || expr === "wink";
  const Eye: React.FC<{ ex: number; ey: number; r: number; w?: boolean; pu?: number }> = ({ ex, ey, r, w, pu = 0 }) => <g>
    {(shut && (!w || expr !== "wink")) || (w && expr === "wink") ? <path d={`M${ex - r} ${ey} Q ${ex} ${ey + r * 0.6} ${ex + r} ${ey}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /> : <g>
      <circle cx={ex} cy={ey} r={r} fill="#FBF8EE" stroke={INK} strokeWidth={4.5} />
      <circle cx={ex + pu} cy={ey + (expr === "shock" ? 0 : 2)} r={expr === "shock" ? r * 0.22 : r * 0.36} fill={INK} />
      <circle cx={ex + pu - r * 0.12} cy={ey - r * 0.12} r={r * 0.12} fill="#fff" />
      {(expr === "smug" || expr === "angry") && <path d={`M${ex - r - 2} ${ey - r * (expr === "angry" ? 0.2 : 0.35)} Q ${ex} ${ey - r * (expr === "angry" ? 0.9 : 0.1)} ${ex + r + 2} ${ey - r * (expr === "angry" ? 0.55 : 0.35)} L ${ex + r + 2} ${ey - r - 4} L ${ex - r - 2} ${ey - r - 4} Z`} fill={EMU_SKIN} stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
      {expr === "happy" && <path d={`M${ex - r} ${ey + r * 0.55} Q ${ex} ${ey + r * 0.15} ${ex + r} ${ey + r * 0.55} L ${ex + r} ${ey + r + 2} L ${ex - r} ${ey + r + 2} Z`} fill={EMU_SKIN} stroke={INK} strokeWidth={3.5} />}
    </g>}</g>;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {shadow && <ellipse cx={10} cy={4} rx={150 + 30 * run} ry={20} fill="#000" opacity={0.18} />}
    <defs><radialGradient id={`${id}-b`} cx="0.6" cy="0.25" r="0.85"><stop offset="0" stopColor={EMU_L} /><stop offset="0.55" stopColor={EMU_C} /><stop offset="1" stopColor={EMU_D} /></radialGradient></defs>
    <g transform={`rotate(${lean * 0.4} 0 ${hipY})`}>
      {leg(-14, fF, mixC(LEG_C, "#000000", 0.25))}
      {leg(14, fN, LEG_C)}
      <g transform={`rotate(${sway * 0.3} -40 ${hipY - 40})`}>
        <path d={neck} fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" />
        <path d={neck} fill="none" stroke={EMU_C} strokeWidth={33} strokeLinecap="round" />
        <path d={neck} pathLength={100} fill="none" stroke={EMU_SKIN} strokeWidth={30} strokeLinecap="round" strokeDasharray="0 58 42" />
        <path d={body} fill={`url(#${id}-b)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {medal && <g transform={`translate(${(ch[0] + c1[0]) / 2 + 6} ${(ch[1] + c1[1]) / 2 + 20})`}>
          <path d="M-26 -30 L 0 20 L 26 -30" fill="none" stroke="#2F5F9A" strokeWidth={9} />
          <circle cx={0} cy={34} r={22} fill="#E9B83A" stroke={INK} strokeWidth={4} /><path d="M-8 26 Q 0 20 8 24" fill="none" stroke="#FFF3B0" strokeWidth={4} strokeLinecap="round" /></g>}
        {[[-150, -40, -70], [-90, -10, -50], [-20, 30, -30], [-120, -60, 10], [-50, -20, 20], [30, 60, 10]].map(([a, b, dy], i) => <path key={i}
          d={`M${a} ${hipY + dy} Q ${(a + b) / 2} ${hipY + dy + 22} ${b} ${hipY + dy + 30}`} fill="none" stroke={i < 3 ? EMU_L : EMU_D} strokeWidth={5} strokeLinecap="round" opacity={0.75} />)}
        <path d={`M-120 ${hipY - 108} Q -40 ${hipY - 128} 60 ${hipY - 116}`} fill="none" stroke="#9A8268" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
        {/* head */}
        <g transform={`translate(${hd[0]} ${hd[1]}) rotate(${peck * 70 + (front ? 0 : sway * 0.5)}) scale(${sx} 1)`}>
          {front ? <g>
            <path d="M-30 -30 Q -20 -64 -2 -50 Q 6 -70 18 -50 Q 34 -62 32 -28" fill={EMU_D} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={0} rx={52} ry={44} fill={EMU_SKIN} stroke={INK} strokeWidth={6} />
            <ellipse cx={0} cy={6} rx={40} ry={30} fill="#9FB2C8" opacity={0.5} />
            <Eye ex={-22} ey={-6} r={eyeR} w pu={0} /><Eye ex={22} ey={-6} r={eyeR} pu={0} />
            <path d="M-20 18 Q 0 12 20 18 Q 10 44 0 46 Q -10 44 -20 18 Z" fill="#C2AE94" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M-12 24 Q 0 22 12 24" fill="none" stroke="#8E7A62" strokeWidth={3} />
          </g> : <g>
            <path d="M-34 -26 Q -30 -58 -10 -46 Q -4 -64 10 -48 Q 26 -56 30 -30" fill={EMU_D} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={0} rx={44} ry={36} fill={EMU_SKIN} stroke={INK} strokeWidth={6} />
            <path d="M30 -8 Q 76 -6 84 6 Q 70 18 30 16 Z" fill="#C2AE94" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M34 6 Q 60 8 80 6" fill="none" stroke="#8E7A62" strokeWidth={3} />
            <Eye ex={8} ey={-8} r={eyeR} pu={4} />
          </g>}
        </g>
      </g>
    </g>
  </g>;
};
// a flock: n emus spread over a band, each with its own phase and size (drawn back to front)
export const Flock: React.FC<{ t: number; n: number; x0: number; x1: number; y0: number; y1: number; s: number; dist: (i: number) => number; run?: number;
  flip?: boolean; seed?: number; peck?: (i: number) => number; dx?: (i: number) => number; idp: string }> =
  ({ t, n, x0, x1, y0, y1, s, dist, run = 1, flip, seed = 3, peck, dx, idp }) => {
  const items = Array.from({ length: n }).map((_, i) => { const yy = y0 + (y1 - y0) * rnd(seed + i * 3.1), sc = s * (0.7 + 0.3 * (yy - y0) / Math.max(1, y1 - y0));
    return { i, x: x0 + (x1 - x0) * rnd(seed + i * 1.7) + (dx ? dx(i) : 0), y: yy, sc }; }).sort((a, b) => a.y - b.y);
  return <g>{items.map(({ i, x, y, sc }) => <Emu key={i} x={x} y={y} s={sc} t={t} id={`${idp}${i}`} dist={dist(i)} run={run} flip={flip} ph={rnd(seed + i) * 6} peck={peck ? peck(i) : 0} shadow />)}</g>;
};

// ---------- places (ground line at y; everything extends well past the frame for camera moves) ----------
const GumTree: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-10 0 Q -14 -120 -4 -200 Q -40 -250 -70 -270 M -6 -190 Q 30 -250 70 -280" fill="none" stroke="#E8E0D0" strokeWidth={22} strokeLinecap="round" />
  <path d="M-10 0 Q -14 -120 -4 -200" fill="none" stroke="#CFC4B0" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
  {[[-80, -300, 80], [0, -340, 100], [80, -300, 80], [-30, -270, 70], [50, -260, 60]].map(([cx, cy, r], i) =>
    <ellipse key={i} cx={cx + 3 * sn(t * 0.03 + i)} cy={cy} rx={r} ry={r * 0.7} fill={["#6F8A58", "#7E9A62", "#62804E", "#89A46A", "#6A8452"][i]} stroke={INK} strokeWidth={5} />)}
</g>;
const Windmill: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-60 0 L -8 -420 L 8 -420 L 60 0" fill="none" stroke="#8A8A86" strokeWidth={10} strokeLinejoin="round" />
  <path d="M-46 -110 L 44 -110 M-30 -240 L 30 -240" stroke="#8A8A86" strokeWidth={7} />
  <g transform={`translate(0 -430) rotate(${t * 2})`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -14 L -12 -96 Q 0 -104 12 -96 Z" fill="#DADAD4" stroke={INK} strokeWidth={3} />)}
    <circle r={16} fill="#6A6A66" stroke={INK} strokeWidth={4} /></g>
  <path d="M10 -430 L 120 -444 L 120 -414 Z" fill="#C9C9C2" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
</g>;
const Homestead: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-200 0 V -150 Q -200 -160 -190 -160 H 190 Q 200 -160 200 -150 V 0 Z" fill="#E9DCC0" stroke={INK} strokeWidth={6} />
  <path d="M-240 -150 Q 0 -300 240 -150 Q 0 -190 -240 -150 Z" fill="#A9B0B4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[-160, -100, -40, 20, 80, 140].map((xx) => <path key={xx} d={`M${xx} -${150 + 30 * (1 - Math.abs(xx) / 240)} Q ${xx + 6} -200 ${xx + 12} -${158 + 20 * (1 - Math.abs(xx) / 240)}`} fill="none" stroke="#8A9094" strokeWidth={3} />)}
  <path d="M-250 -146 Q 0 -100 250 -146 L 250 -130 Q 0 -86 -250 -130 Z" fill="#C9B88A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <rect x={-40} y={-110} width={70} height={110} rx={6} fill="#7A5236" stroke={INK} strokeWidth={5} />
  {[-140, 100].map((xx) => <rect key={xx} x={xx} y={-110} width={60} height={56} rx={6} fill="#5E7A90" stroke={INK} strokeWidth={5} />)}
</g>;
// golden wheat: rows of stalks with heads that sway; eaten 0..1 = how much of it is gone (stubble), from the right edge
export const Wheat: React.FC<{ y: number; t: number; x0?: number; x1?: number; h?: number; eaten?: number; seed?: number; n?: number; dark?: boolean }> =
  ({ y, t, x0 = -500, x1 = 1600, h = 120, eaten = 0, seed = 2, n = 70, dark }) => {
  const cut = x1 - (x1 - x0) * eaten;
  const top = (xx: number) => y - h * 0.62 + 8 * sn(xx * 0.013 + t * 0.05) - (xx > cut ? -h * 0.45 : 0);
  const canopy = `M${x0} ${y + 10} ` + Array.from({ length: 41 }).map((_, i) => { const xx = x0 + ((x1 - x0) * i) / 40; return `L ${xx.toFixed(0)} ${top(xx).toFixed(1)}`; }).join(" ") + ` L ${x1} ${y + 10} Z`;
  return <g><path d={canopy} fill={dark ? WHEAT_D : WHEAT} />{Array.from({ length: n }).map((_, i) => { const x = x0 + ((x1 - x0) * (i + rnd(seed + i) * 0.8)) / n, hh = h * (0.75 + 0.4 * rnd(seed + i * 2)) * (x > cut ? 0.22 : 1);
    const w = 10 * sn(t * 0.06 + x * 0.01), c = dark ? WHEAT_D : mixC(WHEAT, WHEAT_D, rnd(seed + i * 5) * 0.6);
    return <g key={i}><path d={`M${x} ${y} Q ${x + w * 0.4} ${y - hh * 0.5} ${x + w} ${y - hh}`} fill="none" stroke={mixC(c, "#6A5020", 0.25)} strokeWidth={5} strokeLinecap="round" />
      {x <= cut && <ellipse cx={x + w} cy={y - hh - 12} rx={8} ry={20} transform={`rotate(${w * 1.5} ${x + w} ${y - hh - 12})`} fill={mixC(c, "#FFF0B8", 0.35)} stroke={INK} strokeWidth={2} strokeOpacity={0.6} />}</g>; })}</g>;
};
export const Wheatbelt: React.FC<{ y: number; t: number; eaten?: number; home?: boolean; x0?: number }> = ({ y, t, eaten = 0, home = true, x0 = 0 }) => <g>
  <path d={`M${x0 - 900} ${y - 360} Q ${x0 - 300} ${y - 470} ${x0 + 300} ${y - 400} Q ${x0 + 900} ${y - 330} ${x0 + 2400} ${y - 420} V ${y + 1400} H ${x0 - 900} Z`} fill="#D9B87A" />
  {[[-200, 0.75], [260, 0.9], [980, 0.8], [1500, 0.7], [-700, 0.85]].map(([gx, gs], i) => <GumTree key={i} x={x0 + gx} y={y - 330 - 20 * (i % 2)} s={gs * 0.8} t={t} />)}
  {home && <><Homestead x={x0 + 820} y={y - 300} s={0.6} /><Windmill x={x0 + 1100} y={y - 300} s={0.6} t={t} /></>}
  <path d={`M${x0 - 900} ${y - 300} Q ${x0 + 200} ${y - 340} ${x0 + 2400} ${y - 290} V ${y + 1400} H ${x0 - 900} Z`} fill="#E6C46A" />
  <Wheat y={y - 230} t={t} x0={x0 - 600} x1={x0 + 2300} h={70} eaten={eaten} seed={7} n={110} dark />
  <path d={`M${x0 - 900} ${y - 180} Q ${x0 + 500} ${y - 210} ${x0 + 2400} ${y - 170} V ${y + 1400} H ${x0 - 900} Z`} fill="#E8C870" />
  <Wheat y={y - 100} t={t} x0={x0 - 600} x1={x0 + 2300} h={120} eaten={eaten} seed={3} n={130} />
  <path d={`M${x0 - 900} ${y} Q ${x0 + 500} ${y - 16} ${x0 + 2400} ${y + 6} V ${y + 1400} H ${x0 - 900} Z`} fill="#C98E52" />
  <path d={`M${x0 - 900} ${y + 40} Q ${x0 + 500} ${y + 26} ${x0 + 2400} ${y + 46}`} fill="none" stroke="#B07840" strokeWidth={6} opacity={0.6} />
  {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={x0 - 600 + i * 220 + 60 * rnd(i)} cy={y + 90 + 120 * rnd(i + 9)} rx={30} ry={8} fill="#A86E3A" opacity={0.5} />)}
</g>;
// red-earth bush with a farm dam (round pond with a mud bank) and a dead tree
export const Dam: React.FC<{ y: number; t: number; x0?: number }> = ({ y, t, x0 = 0 }) => <g>
  <path d={`M${x0 - 900} ${y - 380} Q ${x0} ${y - 440} ${x0 + 2400} ${y - 380} V ${y + 1400} H ${x0 - 900} Z`} fill="#D9A46E" />
  {[[-300, 0.7], [1200, 0.8], [1700, 0.7]].map(([gx, gs], i) => <GumTree key={i} x={x0 + gx} y={y - 360} s={gs * 0.75} t={t} />)}
  <path d={`M${x0 - 900} ${y - 330} Q ${x0 + 300} ${y - 360} ${x0 + 2400} ${y - 320} V ${y + 1400} H ${x0 - 900} Z`} fill={EARTH} />
  <ellipse cx={x0 + 760} cy={y - 230} rx={520} ry={96} fill="#9A5A32" />
  <ellipse cx={x0 + 760} cy={y - 226} rx={480} ry={78} fill="#7C8E86" />
  <ellipse cx={x0 + 740} cy={y - 236} rx={380} ry={44} fill="#A8BAB0" opacity={0.6} />
  {[0, 1, 2].map((i) => { const k = ((t * 0.01 + i / 3) % 1); return <ellipse key={i} cx={x0 + 600 + i * 140} cy={y - 222} rx={40 + 120 * k} ry={8 + 18 * k} fill="none" stroke="#E4EEE8" strokeWidth={3} opacity={0.6 * (1 - k)} />; })}
  <g transform={`translate(${x0 + 1330} ${y - 260})`}><path d="M0 0 Q -6 -120 10 -220 Q -30 -260 -60 -300 M 6 -180 Q 40 -230 64 -250 M 10 -220 Q 20 -270 14 -320" fill="none" stroke="#8A8278" strokeWidth={14} strokeLinecap="round" /></g>
  <path d={`M${x0 - 900} ${y} Q ${x0 + 500} ${y - 20} ${x0 + 2400} ${y + 4} V ${y + 1400} H ${x0 - 900} Z`} fill="#B5643A" />
  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${x0 - 500 + i * 230} ${y - 80 - 40 * rnd(i)} q 10 -30 20 0 q 10 -26 20 0`} fill="none" stroke="#8E9A5A" strokeWidth={6} strokeLinecap="round" />)}
</g>;
// Parliament (1932, Canberra): green leather benches, timber panels, a dispatch box; no emblems
export const Parliament: React.FC<{ y: number; t: number }> = ({ y }) => <g>
  <rect x={-900} y={-900} width={2900} height={3800} fill="#8A6A48" />
  {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-700 + i * 260} y={y - 1160} width={200} height={700} rx={18} fill="#9A7854" stroke="#6E5236" strokeWidth={6} />)}
  <path d={`M-900 ${y - 440} H 2000`} stroke="#5E4428" strokeWidth={24} />
  <g transform={`translate(540 ${y - 1220})`}><circle r={80} fill="#F4EEDC" stroke={INK} strokeWidth={8} /><path d="M0 0 V -54 M0 0 L 40 16" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>
  {[0, 1, 2].map((r) => <g key={r}><path d={`M-900 ${y - 380 + r * 130} Q 540 ${y - 420 + r * 130} 2000 ${y - 380 + r * 130} L 2000 ${y - 300 + r * 130} Q 540 ${y - 340 + r * 130} -900 ${y - 300 + r * 130} Z`} fill={["#3E6A4A", "#467454", "#4E7E5C"][r]} stroke={INK} strokeWidth={5} />
    <path d={`M-900 ${y - 364 + r * 130} Q 540 ${y - 404 + r * 130} 2000 ${y - 364 + r * 130}`} fill="none" stroke="#7AA484" strokeWidth={5} opacity={0.6} /></g>)}
  <rect x={-900} y={y} width={2900} height={1200} fill="#6A4E34" />
  <path d={`M-900 ${y + 30} H 2000`} stroke="#5A4028" strokeWidth={6} />
</g>;
export const DispatchBox: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-170 0 L -150 -230 Q -150 -244 -136 -244 H 136 Q 150 -244 150 -230 L 170 0 Z" fill="#7A5236" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-190 -244 Q 0 -262 190 -244 L 184 -222 Q 0 -238 -184 -222 Z" fill="#5A3A26" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-110 -190 Q 0 -200 110 -190 L 104 -40 Q 0 -50 -104 -40 Z" fill="#8A6244" stroke="#5A3A26" strokeWidth={5} />
</g>;

// ---------- props ----------
// Lewis gun (1930s light machine gun): fat cooling shroud, flat pan magazine on top, wooden stock, bipod. Origin = the grip,
// barrel points +x. flash 0..1 = muzzle flash, jam 0..1 = jammed (a spring boings out, a puff of smoke), shake = recoil.
export const LewisGun: React.FC<{ s?: number; flash?: number; jam?: number; t?: number; bipod?: boolean; rot?: number }> = ({ s = 1, flash = 0, jam = 0, t = 0, bipod = true, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}>
  {bipod && <path d="M190 10 L 150 120 M190 10 L 236 120" stroke="#3A3A3A" strokeWidth={9} strokeLinecap="round" />}
  <path d="M-130 -10 Q -150 30 -120 50 L -20 18 L -10 -14 Z" fill="#8A5A34" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-20 -22 H 60 Q 70 -22 70 -12 V 14 Q 70 22 60 22 H -20 Z" fill="#4A4A48" stroke={INK} strokeWidth={5} />
  <path d="M60 -24 Q 64 -32 76 -32 H 300 Q 312 -32 312 -20 V 18 Q 312 30 300 30 H 76 Q 64 30 60 22 Z" fill="#5A5A56" stroke={INK} strokeWidth={5} />
  {[100, 140, 180, 220, 260].map((x) => <path key={x} d={`M${x} -30 V 28`} stroke="#3E3E3A" strokeWidth={3} />)}
  <path d="M312 -6 H 350 V 6 H 312 Z" fill="#3A3A38" stroke={INK} strokeWidth={4} />
  <ellipse cx={30} cy={-36} rx={70} ry={16} fill="#3E3E3C" stroke={INK} strokeWidth={5} />
  <ellipse cx={30} cy={-40} rx={56} ry={9} fill="#5E5E5A" />
  <path d="M84 -30 Q 120 -38 160 -32" fill="none" stroke="#fff" strokeWidth={4} opacity={0.25} strokeLinecap="round" />
  {flash > 0.05 && <g transform={`translate(360 0) scale(${0.6 + 0.6 * flash})`}><path d="M0 0 L 40 -22 L 30 -4 L 70 0 L 30 4 L 40 22 Z" fill="#FFD23F" stroke="#F08A2A" strokeWidth={4} strokeLinejoin="round" opacity={flash} /></g>}
  {jam > 0.02 && <g>
    <g transform={`translate(${20 + 40 * jam} ${-50 - 80 * jam}) rotate(${jam * 200})`}><path d="M0 0 q 10 -10 20 0 q 10 10 20 0 q 10 -10 20 0 q 10 10 20 0" fill="none" stroke="#B8BCC4" strokeWidth={6} strokeLinecap="round" /></g>
    {[0, 1, 2].map((i) => <circle key={i} cx={40 + i * 30 + 10 * sn(t * 0.1 + i)} cy={-60 - 50 * jam - i * 26} r={(18 + i * 8) * jam} fill="#B9B4AA" stroke={INK} strokeWidth={3} strokeOpacity={0.4} opacity={0.85 * (1 - jam * 0.4)} />)}</g>}
</g>;
// a puff of dust where a bullet hits the dirt (k 0..1)
export const DirtHit: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
  {[[-24, -20, 18], [0, -36, 22], [24, -18, 16], [10, -60, 14]].map(([dx, dy, r], i) => <circle key={i} cx={dx * (0.5 + k)} cy={dy * (0.4 + k)} r={r * (0.4 + k)} fill="#D9A46E" stroke={INK} strokeWidth={3} strokeOpacity={0.4} />)}
  {[-40, -10, 30].map((a, i) => <path key={i} d={`M0 0 L ${a * k * 1.4} ${-70 * k}`} stroke="#B5643A" strokeWidth={5} strokeLinecap="round" />)}
</g>;
// one feather drifting down (from a dodge, never a hit)
export const Feather: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x + 40 * sn(k * 9)} ${y + 260 * k}) rotate(${30 * sn(k * 9)}) scale(${s})`} opacity={1 - k * k}>
  <path d="M0 -30 Q 14 -10 0 30 Q -14 -10 0 -30 Z" fill={EMU_L} stroke={INK} strokeWidth={3} /><path d="M0 -30 V 34" stroke={EMU_D} strokeWidth={2} /></g>;
// the running score: ARMY a : e EMUS (pop = 0..1 spring on the number that just changed)
export const Score: React.FC<{ x: number; y: number; k: number; army?: number; emus: number; pop?: number; win?: boolean }> = ({ x, y, k, army = 0, emus, pop = 1, win }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}>
  <rect x={-300} y={-62} width={600} height={124} rx={24} fill="#1E2430" stroke="#F4F0E4" strokeWidth={6} />
  <Tx x={-200} y={14} size={40} w={170} c="#C9C2B0">ARMY</Tx>
  <Tx x={-80} y={24} size={74} w={80} c="#F4F0E4">{String(army)}</Tx>
  <Tx x={0} y={18} size={60} w={40} c="#8A8478">:</Tx>
  <g transform={`translate(80 0) scale(${0.6 + 0.4 * pop + 0.25 * sn(clamp(pop) * Math.PI)})`}><Tx x={0} y={24} size={74} w={80} c="#FFD23F">{String(emus)}</Tx></g>
  <Tx x={200} y={14} size={40} w={170} c={win ? "#FFD23F" : "#C9C2B0"}>EMUS</Tx>
</g>;
// wooden HELP sign on a stick (held in a hand: origin = the grip)
export const HelpSign: React.FC<{ s?: number; text?: string }> = ({ s = 1, text = "HELP!" }) => <g transform={`scale(${s})`}>
  <path d="M0 40 V -150" stroke="#7A5236" strokeWidth={14} strokeLinecap="round" />
  <path d="M-130 -300 Q -136 -160 -126 -150 Q 0 -140 126 -150 Q 136 -230 128 -300 Q 0 -312 -130 -300 Z" fill="#E8D9B4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <Tx x={0} y={-200} size={70} w={230} c="#B8302A">{text}</Tx>
</g>;
// small white flag on a pole (origin = the bottom of the pole), waves with t
export const WhiteFlag: React.FC<{ s?: number; t: number }> = ({ s = 1, t }) => <g transform={`scale(${s})`}>
  <path d="M0 0 V -260" stroke="#7A5236" strokeWidth={10} strokeLinecap="round" />
  <path d={`M4 -256 Q 60 ${-276 + 12 * sn(t * 0.3)} 120 ${-256 + 10 * sn(t * 0.3 + 1)} L 122 ${-180 + 10 * sn(t * 0.3 + 2)} Q 60 ${-200 + 12 * sn(t * 0.3 + 1)} 4 -184 Z`} fill="#F7F5EE" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
</g>;
// thought bubble (k 0..1 grows it) with a drawing inside
export const Bubble: React.FC<{ x: number; y: number; k: number; s?: number; children?: React.ReactNode; tx?: number; ty?: number }> = ({ x, y, k, s = 1, children, tx = -160, ty = 300 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * k})`}>
  {[[tx * 0.5, ty * 0.55, 22], [tx * 0.8, ty * 0.82, 14]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FBF8EE" stroke={INK} strokeWidth={5} />)}
  <path d="M-260 0 Q -280 -130 -150 -150 Q -100 -230 10 -200 Q 120 -250 190 -160 Q 300 -130 270 -10 Q 300 110 170 140 Q 90 210 -20 160 Q -150 200 -210 120 Q -300 90 -260 0 Z" fill="#FBF8EE" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <g>{children}</g>
</g>;
// cartoon tank with an emu's neck and head sticking out of the hatch (for the Major's "like tanks" thought)
export const EmuTank: React.FC<{ s?: number; t: number }> = ({ s = 1, t }) => <g transform={`scale(${s})`}>
  <path d="M-200 40 Q -230 40 -230 70 Q -230 100 -200 100 H 200 Q 230 100 230 70 Q 230 40 200 40 Z" fill="#4A4A44" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={-180 + i * 60} cy={70} r={20} fill="#6A6A62" stroke={INK} strokeWidth={4} />)}
  <path d="M-190 40 L -160 -30 H 170 L 200 40 Z" fill="#7A7A52" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-70 -30 Q -60 -100 20 -100 Q 90 -100 100 -30 Z" fill="#6E6E4A" stroke={INK} strokeWidth={6} />
  <path d="M90 -70 H 260 V -50 H 96 Z" fill="#5A5A40" stroke={INK} strokeWidth={5} />
  <g transform="translate(-10 -90)"><path d={`M0 0 Q 10 -70 ${30 + 4 * sn(t * 0.2)} -130`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d={`M0 0 Q 10 -70 ${30 + 4 * sn(t * 0.2)} -130`} fill="none" stroke={EMU_SKIN} strokeWidth={22} strokeLinecap="round" />
    <g transform={`translate(${34 + 4 * sn(t * 0.2)} -150)`}><ellipse rx={36} ry={30} fill={EMU_SKIN} stroke={INK} strokeWidth={5} /><path d="M24 -6 Q 60 -4 66 6 Q 54 14 24 12 Z" fill="#C2AE94" stroke={INK} strokeWidth={4} />
      <circle cx={6} cy={-6} r={13} fill="#FBF8EE" stroke={INK} strokeWidth={4} /><circle cx={9} cy={-4} r={5} fill={INK} />
      <path d="M-8 -20 L 20 -12 L 20 -24 L -8 -24 Z" fill={EMU_SKIN} stroke={INK} strokeWidth={3} /></g></g>
</g>;
// a box of ammunition with a stencilled number
export const AmmoBox: React.FC<{ s?: number; text?: string }> = ({ s = 1, text = "10,000" }) => <g transform={`scale(${s})`}>
  <path d="M-130 0 V -120 Q -130 -130 -120 -130 H 120 Q 130 -130 130 -120 V 0 Z" fill="#6A6A44" stroke={INK} strokeWidth={6} />
  <path d="M-140 -130 Q 0 -146 140 -130 L 136 -112 Q 0 -126 -136 -112 Z" fill="#545434" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <Tx x={0} y={-48} size={46} w={220} c="#E8E0C0">{text}</Tx>
</g>;
// row of bullets (n of them), with a little bird icon at the end: "10 per bird"
export const BulletRow: React.FC<{ x: number; y: number; k: number; n?: number }> = ({ x, y, k, n = 10 }) => k <= 0 ? null : <g transform={`translate(${x} ${y})`}>
  <rect x={-330} y={-70} width={660} height={140} rx={24} fill="#1E2430" stroke="#F4F0E4" strokeWidth={6} opacity={clamp(k * 3)} />
  {Array.from({ length: n }).map((_, i) => { const q = clamp(k * (n + 2) - i); return <g key={i} transform={`translate(${-290 + i * 44} 0) scale(${q})`}>
    <path d="M-10 30 V -10 Q -10 -36 0 -42 Q 10 -36 10 -10 V 30 Z" fill="#D9A84A" stroke={INK} strokeWidth={3} /><rect x={-11} y={14} width={22} height={18} fill="#B8863A" stroke={INK} strokeWidth={3} /></g>; })}
  <Tx x={200} y={-4} size={46} w={120} c="#FFD23F">= 1</Tx>
  <g transform={`translate(280 30) scale(0.2)`} opacity={clamp(k * 2 - 1)}><path d="M-120 -140 Q -60 -220 60 -200 Q 120 -190 140 -140 Q 100 -100 -100 -100 Z" fill={EMU_C} stroke={INK} strokeWidth={14} />
    <path d="M100 -170 Q 140 -260 160 -320" fill="none" stroke={EMU_SKIN} strokeWidth={30} strokeLinecap="round" /><circle cx={160} cy={-330} r={34} fill={EMU_SKIN} stroke={INK} strokeWidth={12} /></g>
</g>;
// big white motion lines behind something fast
export const Speed: React.FC<{ x: number; y: number; k: number; dir?: number; n?: number; len?: number }> = ({ x, y, k, dir = 1, n = 5, len = 220 }) => k <= 0 ? null : <g opacity={0.7 * k}>
  {Array.from({ length: n }).map((_, i) => <path key={i} d={`M${x - dir * 40} ${y - 120 + i * 60} H ${x - dir * (40 + len * (0.6 + 0.4 * rnd(i)))}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />)}
</g>;
// spring helper for bounces used by the kit's users
export const bounce = (t: number, t0: number) => (t < t0 ? 0 : Math.abs(sn((t - t0) * 0.35)) * Math.exp(-(t - t0) * 0.06));
export { spr };
