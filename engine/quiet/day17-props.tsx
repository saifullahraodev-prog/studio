// Day 17 ("THE LAST DANCE") props. RED (#e0262f) is ONLY for Rose's feet: her dancing shoes (young), her slippers (old),
// and the faint "ghost" shoes that step beside his slippers. Everything else avoids red.
//   Shoe17       side view: "heel" = her red dancing shoe with a strap, "slipper" = her fluffy red slipper,
//                "his" = his brown slipper; `ghost` 0..1 = faint glowing version; `toe` = tilt (toes down when stepping)
//   YellowRose17 a single yellow rose with a leaf (he brings it to her room)
//   Umbrella17   mustard umbrella: `open` 0..1, `spin` while it flies away
//   AnnivCake17  "25" (silver) and "50" (gold) cakes for the flash cuts
//   Tray17       the nurse's tray: a teacup + saucer, a little plate of biscuits
//   Confetti17   pieces falling and turning (wedding), `t` seconds since the throw
//   Sleeve17     the record's sleeve (the song they always dance to)
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { ink, Contact } from "./day01-sets";
import { ShadeBox } from "./day16-life";
import { RecordPlayer17 } from "./day17-sets";

const INK = "#121416";
export const RED17 = "#e0262f";
const sn = Math.sin;

/* ================= shoes (side view, toe pointing +x) ================= */
export const Shoe17: React.FC<{ x: number; y: number; s?: number; kind: "heel" | "slipper" | "his"; ghost?: number; toe?: number; flip?: boolean; f?: number }> = ({ x, y, s = 1, kind, ghost = 0, toe = 0, flip, f = 0 }) => {
  const g = ghost > 0, op = g ? ghost : 1, glow = g ? 0.55 + 0.25 * sn(f * 0.25) : 0;
  const body = kind === "heel"
    ? <g>
        <path d="M-46,-32 L-48,-58 Q-32,-62 -16,-50 Q12,-32 40,-24 Q64,-18 62,-2 L58,0 L22,0 Q-6,-6 -36,-28 Z" fill={RED17} {...ink(4)} />
        <path d="M-46,-32 L-44,0 L-33,0 L-36,-28 Z" fill="#9a1a20" {...ink(3)} />
        <path d="M-22,-52 Q-2,-66 18,-32" fill="none" stroke={INK} strokeWidth={7} /><path d="M-22,-52 Q-2,-66 18,-32" fill="none" stroke={RED17} strokeWidth={4} />
        <circle cx={-6} cy={-60} r={4} fill="#f2c230" />
        <path d="M-32,-48 Q0,-34 40,-18" stroke="#fff" strokeWidth={4} opacity={0.45} fill="none" strokeLinecap="round" />
      </g>
    : kind === "slipper"
      ? <g>
          <path d="M-52,0 Q-56,-30 -36,-34 Q0,-38 40,-24 Q66,-14 64,0 Z" fill={RED17} {...ink(4)} />
          {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-30 + i * 9} cy={-34 + Math.abs(i - 4) * 2.2} r={8} fill="#f4f0e8" {...ink(2)} />)}
          <rect x={-54} y={-4} width={120} height={8} rx={4} fill="#f4f0e8" {...ink(2)} />
        </g>
      : <g>
          <path d="M-50,0 Q-54,-28 -34,-32 Q0,-34 38,-22 Q62,-14 60,0 Z" fill="#7a4a2a" {...ink(4)} />
          <path d="M-30,-30 Q4,-34 36,-20" stroke="#a8703f" strokeWidth={6} fill="none" strokeLinecap="round" />
          <rect x={-52} y={-4} width={114} height={8} rx={4} fill="#4a2a18" {...ink(2)} />
        </g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${toe})`} opacity={op}>
      {g && <g><ellipse cx={6} cy={-14} rx={80} ry={40} fill="#ffd2c8" opacity={glow * 0.6} />{[[-40, -50], [50, -46], [10, -64]].map(([sx, sy], i) => <path key={i} transform={`translate(${sx} ${sy}) scale(${0.6 + 0.4 * Math.abs(sn(f * 0.2 + i * 2))})`} d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" fill="#fff6dd" />)}</g>}
      {body}
    </g>
  );
};
/** a pair, one a little behind the other (the far shoe is darker) */
const Pair17: React.FC<{ x: number; y: number; s?: number; kind: "heel" | "slipper" | "his"; ghost?: number; f?: number }> = ({ x, y, s = 1, kind, ghost, f }) => (
  <g><g opacity={0.8}><Shoe17 x={x - 40 * s} y={y - 14 * s} s={s} kind={kind} ghost={ghost} f={f} /></g><Shoe17 x={x + 30 * s} y={y} s={s} kind={kind} ghost={ghost} f={f} toe={-4} /></g>
);

/* ================= the yellow rose ================= */
export const YellowRose17: React.FC<{ x: number; y: number; s?: number; r?: number; droop?: number }> = ({ x, y, s = 1, r = 0, droop = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    <path d={`M0,0 Q${6 + droop * 20},-90 ${droop * 40},-180`} stroke="#3f8f45" strokeWidth={8} fill="none" strokeLinecap="round" {...{ paintOrder: "stroke" }} />
    <path d="M2,-80 Q40,-110 54,-86 Q30,-70 2,-80 Z" fill="#5faa4a" {...ink(3)} /><path d="M4,-120 Q-30,-150 -44,-128 Q-20,-110 4,-120 Z" fill="#5faa4a" {...ink(3)} />
    <g transform={`translate(${droop * 40} -190) rotate(${droop * 30})`}>
      <path d="M-24,4 Q-30,-22 -8,-30 L8,-30 Q30,-22 24,4 Q0,16 -24,4 Z" fill="#f4c430" {...ink(4)} />
      <path d="M-24,4 Q-20,-14 -2,-12 Q10,-10 8,6" fill="#f8d860" stroke={INK} strokeWidth={2.5} />
      <path d="M24,4 Q22,-16 4,-16 Q-8,-14 -6,2" fill="#efb820" stroke={INK} strokeWidth={2.5} />
      <path d="M-10,-28 Q0,-40 12,-28 Q4,-20 -10,-28 Z" fill="#f8d860" stroke={INK} strokeWidth={2.5} /><path d="M-4,-26 Q2,-32 6,-25" stroke="#c99a1a" strokeWidth={2.5} fill="none" />
      <path d="M-24,4 Q-26,22 -6,22 L0,14 L6,22 Q26,22 24,4" fill="#3f8f45" {...ink(3)} />
    </g>
  </g>
);

/* ================= the umbrella (mustard) ================= */
export const Umbrella17: React.FC<{ x: number; y: number; s?: number; open?: number; spin?: number }> = ({ x, y, s = 1, open = 1, spin = 0 }) => {
  const w = 40 + 160 * open, h = 30 + 70 * open;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${spin})`}>
      <path d="M0,-8 L0,190 Q0,226 -30,222 Q-48,218 -44,196" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M0,-8 L0,190 Q0,226 -30,222 Q-48,218 -44,196" stroke="#6b4a30" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M${-w},0 Q${-w},${-h * 1.6} 0,${-h * 1.6} Q${w},${-h * 1.6} ${w},0 Q${w * 0.75},-22 ${w / 2},0 Q${w / 4},-22 0,0 Q${-w / 4},-22 ${-w / 2},0 Q${-w * 0.75},-22 ${-w},0 Z`} fill="#f2c230" {...ink(5)} />
      {[-0.5, 0, 0.5].map((k, i) => <path key={i} d={`M0,${-h * 1.6} Q${k * w * 0.9},${-h * 0.9} ${k * w},0`} stroke="#c99a1a" strokeWidth={4} fill="none" />)}
      <path d={`M${-w * 0.7},${-h * 0.6} Q${-w * 0.5},${-h * 1.4} 0,${-h * 1.5}`} stroke="#fff" strokeWidth={6} opacity={0.4} fill="none" strokeLinecap="round" />
      <rect x={-5} y={-h * 1.6 - 22} width={10} height={24} rx={4} fill="#3a3f45" />
    </g>
  );
};

/* ================= anniversary cakes ================= */
export const AnnivCake17: React.FC<{ x: number; y: number; s?: number; n: 25 | 50; f?: number }> = ({ x, y, s = 1, n, f = 0 }) => {
  const icing = n === 25 ? "#dfe6ee" : "#f6e2a0", trim = n === 25 ? "#9fb0c4" : "#d9a83a", num = n === 25 ? "#c9d1dc" : "#f2c230";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={200} ry={24} fill="#e8eef2" {...ink(3)} />
      <path d="M-170,-110 L170,-110 L170,-10 Q0,22 -170,-10 Z" fill={icing} {...ink(4)} /><ShadeBox x={-170} y={-110} w={340} h={110} id={`ac17${n}`} />
      <ellipse cx={0} cy={-110} rx={170} ry={28} fill="#fbf8f0" {...ink(4)} />
      {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-150 + i * 37.5} cy={-56 + Math.abs(i - 4) * 4} r={9} fill={trim} {...ink(2)} />)}
      {[-90, 90].map((cx, i) => <g key={i}><rect x={cx - 5} y={-156} width={10} height={44} fill={trim} {...ink(2)} /><ellipse cx={cx + sn(f * 0.5 + i) * 2} cy={-172} rx={7} ry={14} fill="#ffcf5a" /><ellipse cx={cx} cy={-168} rx={3.5} ry={7} fill="#fff6d0" /></g>)}
      <text x={0} y={-130} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={120} fill={num} stroke={INK} strokeWidth={7} paintOrder="stroke">{n}</text>
      <path d="M-40,-238 L-34,-226 L-22,-224 L-31,-216 L-28,-204 L-40,-210 L-52,-204 L-49,-216 L-58,-224 L-46,-226 Z" fill="#fff6dd" opacity={0.5 + 0.5 * sn(f * 0.3)} />
    </g>
  );
};

/* ================= the nurse's tray ================= */
export const Tray17: React.FC<{ x: number; y: number; s?: number; tilt?: number; f?: number }> = ({ x, y, s = 1, tilt = 0, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <path d="M-150,0 L150,0 L136,20 L-136,20 Z" fill="#e8eef2" {...ink(4)} />
    <ellipse cx={-50} cy={-4} rx={56} ry={10} fill="#fbf8f0" {...ink(3)} />
    <path d="M-86,-60 L-14,-60 Q-16,-8 -50,-6 Q-84,-8 -86,-60 Z" fill="#7fc4b8" {...ink(4)} /><path d="M-14,-48 Q8,-46 6,-30 Q4,-16 -20,-20" stroke={INK} strokeWidth={6} fill="none" /><ellipse cx={-50} cy={-60} rx={36} ry={7} fill="#a8703f" />
    {[0, 1].map((k) => <path key={k} d={`M${-60 + k * 20},-70 Q${-70 + k * 20 + sn(f * 0.1 + k) * 8},-100 ${-56 + k * 20},-130`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />)}
    <ellipse cx={70} cy={-6} rx={60} ry={12} fill="#fbf8f0" {...ink(3)} />
    {[[44, -16], [72, -20], [96, -14], [60, -30], [86, -32]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={15} fill="#e0b25a" {...ink(2)} />)}
  </g>
);

/* ================= confetti (wedding) ================= */
const CONF = ["#f4d35e", "#7fb8e8", "#b48ad8", "#fbf8f0", "#9fd06a"];
export const Confetti17: React.FC<{ x: number; y: number; t: number; n?: number; spread?: number }> = ({ x, y, t, n = 40, spread = 500 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const a = (i / n) * Math.PI * 2, v = 0.6 + ((i * 37) % 10) / 14, px = x + Math.cos(a) * spread * v * Math.min(1, t * 1.4) + sn(t * 3 + i) * 20, py = y - sn(a) * 160 * v * Math.max(0, 1 - t) + 260 * t * t + 80 * t;
    return <rect key={i} x={px - 7} y={py - 4} width={14} height={8} rx={2} fill={CONF[i % CONF.length]} transform={`rotate(${i * 47 + t * 400 * (i % 2 ? 1 : -1)} ${px} ${py})`} {...ink(1)} />;
  })}</g>
);

/* ================= the record sleeve ================= */
export const Sleeve17: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    <circle cx={60} cy={0} r={118} fill="#16181b" {...ink(3)} /><circle cx={60} cy={0} r={34} fill="#e2b84a" />
    <rect x={-130} y={-130} width={260} height={260} rx={6} fill="#2fa69a" {...ink(5)} />
    <circle cx={0} cy={-10} r={80} fill="#f2c230" /><path d="M-130,60 Q-40,20 30,50 Q90,76 130,40 L130,130 L-130,130 Z" fill="#7b5ea7" />
    {[[-30, -20], [20, -24]].map(([dx, dy], i) => <g key={i}><circle cx={dx} cy={dy - 30} r={14} fill="#fbf8f0" stroke={INK} strokeWidth={3} /><path d={`M${dx},${dy - 16} L${dx},${dy + 26} M${dx},${dy + 26} L${dx - 12},${dy + 52} M${dx},${dy + 26} L${dx + 12},${dy + 52} M${dx},${dy - 4} L${i ? dx - 22 : dx + 22},${dy - 18}`} stroke={INK} strokeWidth={4} strokeLinecap="round" /></g>)}
    <text x={0} y={104} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={26} fill="#fbf8f0">OUR SONG</text>
  </g>
);

/* ================= board ================= */
const Cell: React.FC<{ x: number; y: number; w: number; h: number; name: string; children: React.ReactNode }> = ({ x, y, w, h, name, children }) => (
  <g><rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={22} fill="#eef2f4" stroke="#c9d2d8" strokeWidth={3} />
    <text x={x + w / 2} y={y + h - 26} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={26} fill="#3a4450">{name}</text>{children}</g>
);
export const Day17Props: React.FC<{ f?: number }> = ({ f = 30 }) => {
  const cw = W / 2, ch = H / 4;
  const cells: [string, React.ReactNode][] = [
    ["Rose's red dancing shoes (young)", <g><Contact x={cw / 2} y={ch - 150} w={360} o={0.3} /><Pair17 x={cw / 2} y={ch - 160} s={2.2} kind="heel" /></g>],
    ["Rose's red slippers (old)", <g><Contact x={cw * 1.5} y={ch - 150} w={360} o={0.3} /><Pair17 x={cw * 1.5} y={ch - 160} s={2.2} kind="slipper" /></g>],
    ["His slippers + the faint 'ghost' red shoes", <g><Contact x={cw / 2} y={ch * 2 - 150} w={420} o={0.3} /><Shoe17 x={cw / 2 - 90} y={ch * 2 - 160} s={2} kind="his" /><Shoe17 x={cw / 2 + 110} y={ch * 2 - 170} s={2} kind="heel" ghost={0.45} f={f} toe={-8} /></g>],
    ["The record player (spinning, arm down)", <g><RecordPlayer17 x={cw * 1.5} y={ch * 2 - 130} s={1.1} f={f} id="pr17rp" /></g>],
    ["The yellow rose he brings her", <g><YellowRose17 x={cw / 2 - 20} y={ch * 3 - 90} s={1.5} r={12} /><YellowRose17 x={cw / 2 + 140} y={ch * 3 - 90} s={1.2} r={-10} droop={0.6} /></g>],
    ["Umbrella: open / flying away", <g><Umbrella17 x={cw * 1.5 - 110} y={ch * 2.42} s={0.8} /><Umbrella17 x={cw * 1.5 + 150} y={ch * 2.6} s={0.6} open={0.8} spin={-35} /></g>],
    ["Anniversary cakes '25' and '50'", <g><AnnivCake17 x={cw / 2 - 120} y={ch * 4 - 110} s={0.6} n={25} f={f} /><AnnivCake17 x={cw / 2 + 125} y={ch * 4 - 110} s={0.6} n={50} f={f} /></g>],
    ["Nurse's tray · confetti · the record sleeve", <g><Tray17 x={cw * 1.5 - 120} y={ch * 4 - 140} s={0.9} f={f} /><Sleeve17 x={cw * 1.5 + 110} y={ch * 3.42} s={0.62} r={6} /><Confetti17 x={cw * 1.5} y={ch * 3.2} t={0.45} n={26} spread={230} /></g>],
  ];
  return (
    <AbsoluteFill style={{ background: "#dfe6ea" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      {cells.map(([name, el], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={name}>{el}</Cell>)}
    </svg></AbsoluteFill>
  );
};
