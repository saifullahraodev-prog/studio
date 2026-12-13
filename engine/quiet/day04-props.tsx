// Day 4 ("FAST") props, drawn alone first (sets -> items -> placement). Origins are noted per item.
// Accent: BLUE only on his running shoes, the race bib numbers and the finish tape. Everything else stays gray.
import React from "react";
import { AbsoluteFill } from "remotion";
import { BOLD, MONO } from "./kit";
import { AlarmClock, INKC, ink } from "./day01-sets";
import { BLUE, BLUE2, BLUE_D } from "./day04-sets";

const PAPER = "#f4f1ea", SOLE = "#e8ecf0", MUD = "#6b625a";

/** One running shoe, side view, toe pointing right. Origin = bottom-centre of the sole.
 *  wear 0 = new (bright blue), 1 = worn out (faded, scuffed, split sole). tag = price tag on the lace. */
export const Shoe: React.FC<{ x?: number; y?: number; s?: number; r?: number; wear?: number; tag?: boolean; flip?: boolean }> = ({ x = 0, y = 0, s = 1, r = 0, wear = 0, tag = false, flip = false }) => {
  const up = wear > 0.5 ? "#4f7db8" : BLUE, up2 = wear > 0.5 ? "#7f9cc0" : BLUE2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-62,-10 L-60,-58 Q-50,-74 -28,-70 L-6,-60 Q20,-50 44,-40 Q66,-32 66,-14 L66,-10 Z" fill={up} {...ink(4)} />
      <path d="M-58,-58 Q-44,-46 -30,-50" fill="none" stroke={up2} strokeWidth={6} strokeLinecap="round" />
      <path d="M-20,-58 Q4,-48 30,-40" fill="none" stroke={up2} strokeWidth={8} strokeLinecap="round" opacity={0.9} />
      {[-14, -2, 10].map((lx, i) => <line key={i} x1={lx} y1={-64 + i * 4} x2={lx + 8} y2={-50 + i * 4} stroke="#f2f4f6" strokeWidth={4} strokeLinecap="round" />)}
      <path d={`M-66,-12 L70,-12 Q74,0 64,2 L-62,2 Q-70,0 -66,-12 Z`} fill={wear > 0.5 ? "#c9c4bb" : SOLE} {...ink(4)} />
      {wear > 0.5 && <g>
        <path d="M-40,-30 l10,6 M-10,-44 l8,8 M30,-30 l6,10" stroke={MUD} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
        <path d="M6,2 L14,-8 L22,2 Z" fill={INKC} />{/* sole split */}
        <path d="M44,-38 Q52,-30 48,-22" fill="none" stroke={INKC} strokeWidth={3} />
      </g>}
      {tag && <g><line x1={-4} y1={-62} x2={-22} y2={-100} stroke="#9aa0a6" strokeWidth={3} /><g transform="translate(-30 -112) rotate(-14)"><rect x={-24} y={-14} width={48} height={28} rx={4} fill={PAPER} {...ink(3)} /><circle cx={-16} cy={0} r={4} fill="#9aa0a6" /><text x={6} y={8} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={16} fill={INKC}>$49</text></g></g>}
    </g>
  );
};
/** A pair standing side by side. Origin = bottom-centre. */
export const ShoePair: React.FC<{ x?: number; y?: number; s?: number; wear?: number; tag?: boolean; flip?: boolean }> = ({ x = 0, y = 0, s = 1, wear = 0, tag, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Shoe x={-14} y={-6} s={0.95} wear={wear} flip={flip} /><Shoe x={14} y={0} wear={wear} tag={tag} flip={flip} /></g>
);
/** The old pair hanging from a hook by the laces, toes down. Origin = the hook point. */
export const HangingShoes: React.FC<{ x?: number; y?: number; s?: number; sway?: number }> = ({ x = 0, y = 0, s = 1, sway = 0 }) => {
  const sh: { p: [number, number]; r: number; flip: boolean }[] = [{ p: [-38, 200], r: 84, flip: false }, { p: [40, 214], r: -84, flip: true }];
  const collar = (q: typeof sh[0]): [number, number] => { const lx = (q.flip ? 30 : -30) * 0.85, ly = -66 * 0.85, a = (q.r * Math.PI) / 180; return [q.p[0] + lx * Math.cos(a) - ly * Math.sin(a), q.p[1] + lx * Math.sin(a) + ly * Math.cos(a)]; };
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      {sh.map((q, i) => { const c = collar(q); return <path key={i} d={`M0,0 L${c[0]},${c[1]}`} stroke="#d8dcdf" strokeWidth={4} fill="none" />; })}
      {sh.map((q, i) => <Shoe key={i} x={q.p[0]} y={q.p[1]} s={0.85} r={q.r} wear={1} flip={q.flip} />)}
    </g>
  );
};
/** Bottom of a worn shoe, seen from below: the hole worn through. Origin = centre. */
export const SoleHole: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,-130 C50,-130 58,-60 50,-10 C44,40 48,100 20,128 C6,140 -18,140 -30,126 C-50,100 -40,40 -46,-10 C-56,-70 -50,-130 0,-130 Z" fill="#c9c4bb" {...ink(5)} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-36,${-100 + i * 30} L36,${-104 + i * 30}`} stroke="#a9a49b" strokeWidth={5} />)}
    <ellipse cx={4} cy={-56} rx={24} ry={30} fill={INKC} />
    <ellipse cx={4} cy={-56} rx={16} ry={22} fill={BLUE_D} opacity={0.7} />
  </g>
);
/** CITY MARATHON flyer. Origin = centre. circle = the date ring drawn (0..1), tick = blue check. */
export const MarathonFlyer: React.FC<{ x?: number; y?: number; s?: number; r?: number; circle?: number; tick?: number }> = ({ x = 0, y = 0, s = 1, r = 0, circle = 1, tick = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-110} width={160} height={220} fill={PAPER} {...ink(4)} />
    <rect x={-80} y={-110} width={160} height={52} fill="#3a3f45" />
    <text x={0} y={-90} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={19} fill="#f2f4f6">CITY</text>
    <text x={0} y={-66} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={19} fill="#f2f4f6">MARATHON</text>
    {/* little runner icon */}
    <g stroke={INKC} strokeWidth={6} strokeLinecap="round" fill="none"><circle cx={0} cy={-30} r={9} fill={INKC} /><path d="M0,-20 L-4,6 M-4,6 L-20,24 M-4,6 L12,22 L8,36 M-2,-14 L-18,-4 M-2,-14 L16,-20" /></g>
    <text x={0} y={70} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={26} fill={INKC}>OCT 12</text>
    <text x={0} y={96} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={14} fill="#5c6268">42.2 KM</text>
    {circle > 0 && <ellipse cx={0} cy={62} rx={66} ry={24} fill="none" stroke={BLUE} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${circle} 1`} transform="rotate(-4 0 62)" />}
    {tick > 0 && <path d="M30,-6 L50,18 L92,-40" fill="none" stroke={BLUE} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${tick} 1`} />}
  </g>
);
/** Ice pack (cloth bag with ice). Origin = centre. */
export const IcePack: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70,-30 Q-74,-56 -40,-54 L40,-54 Q74,-56 70,-30 L66,30 Q64,52 40,52 L-40,52 Q-64,52 -66,30 Z" fill="#c9d3dc" {...ink(4)} />
    {[[-30, -14], [6, -24], [36, 0], [-12, 20], [22, 26]].map(([cx, cy], i) => <rect key={i} x={cx - 13} y={cy - 13} width={26} height={26} rx={5} fill="#e8eef3" stroke="#9fb0bf" strokeWidth={3} transform={`rotate(${i * 17} ${cx} ${cy})`} />)}
    <rect x={-10} y={-70} width={20} height={20} rx={4} fill="#9aa0a6" {...ink(3)} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-56 + i * 52} cy={62 + (i % 2) * 6} r={4} fill="#c9d3dc" opacity={0.8} />)}
  </g>
);
/** Leather belt, flat, with holes; newHole 0..1 punches the extra hole. Origin = centre. */
export const Belt: React.FC<{ x?: number; y?: number; s?: number; r?: number; newHole?: number }> = ({ x = 0, y = 0, s = 1, r = 0, newHole = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-170} y={-16} width={320} height={32} rx={6} fill="#4a3f36" {...ink(4)} />
    <path d="M150,-16 L176,0 L150,16 Z" fill="#4a3f36" {...ink(4)} />
    <rect x={-200} y={-26} width={40} height={52} rx={6} fill="none" stroke="#c9cdd1" strokeWidth={8} />
    {[40, 70, 100].map((hx, i) => <circle key={i} cx={hx} cy={0} r={5} fill={INKC} />)}
    <circle cx={10} cy={0} r={5} fill="#c9cdd1" opacity={0.6} />{/* worn old hole */}
    {newHole > 0 && <circle cx={-40} cy={0} r={5 * newHole} fill={INKC} />}
  </g>
);
/** Leather punch / awl. Origin = tip; points down. */
export const Awl: React.FC<{ x?: number; y?: number; s?: number; r?: number }> = ({ x = 0, y = 0, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 L-4,-60 L4,-60 Z" fill="#c9cdd1" {...ink(3)} />
    <rect x={-14} y={-130} width={28} height={72} rx={12} fill="#8a6a4a" {...ink(3)} />
  </g>
);
/** Finisher medal on a ribbon. Origin = top of the ribbon loop. */
export const Medal: React.FC<{ x?: number; y?: number; s?: number; r?: number; len?: number; n?: string }> = ({ x = 0, y = 0, s = 1, r = 0, len = 90, n = "" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M-22,0 L-8,${len} M22,0 L8,${len}`} stroke="#6b7178" strokeWidth={14} strokeLinecap="round" />
    <path d={`M-22,0 L-8,${len} M22,0 L8,${len}`} stroke="#9aa0a6" strokeWidth={6} strokeLinecap="round" />
    <circle cx={0} cy={len + 32} r={34} fill="#c9a85a" {...ink(4)} />
    <circle cx={0} cy={len + 32} r={22} fill="none" stroke="#a88a44" strokeWidth={4} />
    {n && <text x={0} y={len + 40} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={18} fill="#6a5428">{n}</text>}
  </g>
);
/** Race bib: white card, blue number, four pins. Origin = centre. */
export const RaceBib: React.FC<{ x?: number; y?: number; s?: number; r?: number; num?: string }> = ({ x = 0, y = 0, s = 1, r = 0, num = "1095" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-70} y={-50} width={140} height={100} rx={6} fill="#f6f7f8" {...ink(4)} />
    <rect x={-70} y={-50} width={140} height={20} rx={4} fill={BLUE} />
    <text x={0} y={30} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={46} fill={BLUE_D}>{num}</text>
    {[[-58, -38], [58, -38], [-58, 40], [58, 40]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={4} fill="#9aa0a6" />)}
  </g>
);
/** The blue finish tape between two points; broken 0..1 = snapped in the middle, ends flying back. */
export const FinishTape: React.FC<{ x0: number; x1: number; y: number; broken?: number; f?: number; push?: number }> = ({ x0, x1, y, broken = 0, f = 0, push = 0 }) => {
  const mx = (x0 + x1) / 2;
  if (broken <= 0) {
    return <g><path d={`M${x0},${y} Q${mx},${y + 10 + push} ${x1},${y}`} fill="none" stroke={INKC} strokeWidth={22} /><path d={`M${x0},${y} Q${mx},${y + 10 + push} ${x1},${y}`} fill="none" stroke={BLUE} strokeWidth={14} /></g>;
  }
  const w = Math.sin(f * 0.7) * 30 * (1 - broken * 0.3);
  const L = (sx: number, dir: number) => { const ex = sx + dir * (x1 - x0) * 0.5 * (1 - broken * 0.55), ey = y + 60 + broken * 220; return `M${sx},${y} Q${(sx + ex) / 2},${y + 40 + w * dir} ${ex},${ey}`; };
  return (
    <g>{[L(x0, 1), L(x1, -1)].map((d, i) => <g key={i}><path d={d} fill="none" stroke={INKC} strokeWidth={22} strokeLinecap="round" /><path d={d} fill="none" stroke={BLUE} strokeWidth={14} strokeLinecap="round" /></g>)}</g>
  );
};
/** Kid's bike, side view, facing right. Origin = ground under the frame centre. */
export const KidBike: React.FC<{ x?: number; y?: number; s?: number; f?: number; flip?: boolean }> = ({ x = 0, y = 0, s = 1, f = 0, flip = false }) => {
  const R = 46, a = f * 0.5;
  const Wheel = ({ cx }: { cx: number }) => <g><circle cx={cx} cy={-R} r={R} fill="none" stroke={INKC} strokeWidth={10} /><circle cx={cx} cy={-R} r={R} fill="none" stroke="#5c6268" strokeWidth={4} />{[0, 1, 2].map((i) => <line key={i} x1={cx} y1={-R} x2={cx + Math.cos(a + i * 2.09) * R} y2={-R + Math.sin(a + i * 2.09) * R} stroke="#9aa0a6" strokeWidth={3} />)}</g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Wheel cx={-62} /><Wheel cx={62} />
      <path d="M-62,-46 L-10,-46 L30,-104 L-26,-104 Z M-10,-46 L-26,-104 M30,-104 L62,-46" fill="none" stroke={INKC} strokeWidth={13} strokeLinejoin="round" />
      <path d="M-62,-46 L-10,-46 L30,-104 L-26,-104 Z M-10,-46 L-26,-104 M30,-104 L62,-46" fill="none" stroke="#8c939a" strokeWidth={7} strokeLinejoin="round" />
      <path d="M30,-104 L24,-130 L44,-136" fill="none" stroke={INKC} strokeWidth={7} strokeLinecap="round" />
      <rect x={-44} y={-122} width={34} height={10} rx={5} fill="#3a3f45" {...ink(3)} />
      <circle cx={-10} cy={-46} r={9} fill="#5c6268" {...ink(3)} />
    </g>
  );
};
/** Small gray car, side view, facing left. Origin = ground under the centre. */
export const Car: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-230,-40 Q-232,-96 -190,-104 L-120,-110 L-80,-170 Q-70,-180 -50,-180 L90,-180 Q110,-180 124,-166 L170,-110 L210,-104 Q236,-98 234,-60 L232,-40 Z" fill="#5c6268" {...ink(5)} />
    <path d="M-68,-164 L-30,-164 L-30,-112 L-108,-112 Z M-14,-164 L92,-164 L140,-112 L-14,-112 Z" fill="#9fb0bf" {...ink(3)} />
    {[-140, 140].map((cx, i) => <g key={i}><circle cx={cx} cy={-38} r={40} fill="#2a2e32" {...ink(4)} /><circle cx={cx} cy={-38} r={16} fill="#9aa0a6" /></g>)}
    <rect x={-236} y={-74} width={22} height={14} rx={4} fill="#f3efe6" {...ink(2)} />
  </g>
);
/** Puddle splash thrown up by a tyre (t 0..1): a crown of water sheets + drops. Origin = the puddle under the wheel. */
export const Splash: React.FC<{ x?: number; y?: number; s?: number; t?: number }> = ({ x = 0, y = 0, s = 1, t = 0.5 }) => {
  if (t <= 0 || t >= 1) return null;
  const k = Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5), fall = Math.max(0, t - 0.55) * 2.2;
  const sheet = (dir: number, h: number, w: number) => `M0,0 Q${dir * w * 0.3},${-h * k} ${dir * w * k},${-h * 0.55 * k + fall * 120} L${dir * (w * k - 34)},${-h * 0.4 * k + fall * 120} Q${dir * w * 0.2},${-h * 0.7 * k} 0,0 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - Math.max(0, t - 0.7) * 3}>
      <ellipse cx={0} cy={0} rx={160} ry={22} fill="#8fa3b3" opacity={0.5} />
      {[[1, 360, 380], [-1, 300, 240], [1, 240, 180]].map(([d, h, w], i) => <path key={i} d={sheet(d, h, w)} fill={i === 0 ? "#dfe7ee" : "#c4d1dc"} opacity={0.9} {...ink(3)} strokeWidth={3} />)}
      {Array.from({ length: 16 }).map((_, i) => { const d = i % 3 === 0 ? -1 : 1, u = 0.3 + ((i * 37) % 70) / 100; return <circle key={i} cx={d * 380 * u * k} cy={-380 * k * 4 * u * (1 - u) * 0.9 + fall * 160 - (i % 4) * 16} r={7 + (i % 4) * 3} fill="#e8eef3" {...ink(2)} strokeWidth={2} />; })}
    </g>
  );
};
/** Breath cloud (t 0..1 grows and fades). Origin = the mouth. */
export const Breath: React.FC<{ x?: number; y?: number; s?: number; t?: number; dir?: number }> = ({ x = 0, y = 0, s = 1, t = 0.5, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} opacity={0.75 * (1 - t)}>
    {[[22, -4, 16], [46, -14, 22], [74, -18, 26]].map(([cx, cy, r], i) => <circle key={i} cx={cx * (0.6 + t)} cy={cy * (0.6 + t)} r={r * (0.5 + t)} fill="#eef1f4" />)}
  </g>
);
/** Pant / sweat lines next to a head (k 0..1 pulses). Origin = head centre. */
export const Pant: React.FC<{ x?: number; y?: number; s?: number; k?: number }> = ({ x = 0, y = 0, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.4 + 0.6 * k}>
    <path d="M60,-40 l18,-10 M66,-14 l22,-2 M60,12 l18,8" stroke="#e8ecf0" strokeWidth={6} strokeLinecap="round" />
    <path d="M-48,-30 q-6,14 0,20 q6,-6 0,-20 Z" fill="#cfe0ee" {...ink(2)} />
  </g>
);
/** Footprints in snow trailing left from x (origin = newest print). */
export const SnowPrints: React.FC<{ x?: number; y?: number; s?: number; n?: number }> = ({ x = 0, y = 0, s = 1, n = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={-i * 90} cy={(i % 2) * 22} rx={30} ry={9} fill="#9aa6b2" opacity={0.55 - i * 0.06} />)}</g>
);
/** On-screen caption: FAST (top centre) + the day counter tag. Screen-fixed, 1080 wide. */
export const FastCaption: React.FC<{ day?: string; o?: number; big?: boolean }> = ({ day, o = 1, big = false }) => (
  <g opacity={o}>
    <text x={540} y={210} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={big ? 92 : 64} letterSpacing={big ? 18 : 14} fill="#f2f2f2" stroke="#000" strokeOpacity={0.35} strokeWidth={6} {...{ paintOrder: "stroke" }}>FAST</text>
    {day && <g><rect x={540 - 120} y={240} width={240} height={64} rx={32} fill="#111418" opacity={0.82} stroke="#f2f2f2" strokeWidth={3} /><text x={540} y={284} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill="#f2f2f2">{day}</text></g>}
  </g>
);

/* ---------- board ---------- */
export const D4IB_W = 2040, D4IB_H = 1340;
export const Day04ItemsBoard: React.FC = () => {
  const cell = (x: number, y: number, label: string, el: React.ReactNode, w = 300, h = 320) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#2a2e33" />
      <g transform={`translate(${x + w / 2} ${y + h - 50})`}>{el}</g>
      <text x={x + w / 2} y={y + h + 34} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={22} fill="#ccc">{label}</text>
    </g>
  );
  const C = (i: number) => 30 + i * 335;
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${D4IB_W} ${D4IB_H}`} width="100%" height="100%">
        <text x={30} y={52} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 4 · FAST · Step 2 · individual items (drawn alone, before placing)</text>
        {cell(C(0), 90, "new blue shoes (tag on) · 5:00", <g><AlarmClock x={0} y={-170} s={1.0} t="5:00" /><ShoePair y={0} s={1.3} tag /></g>)}
        {cell(C(1), 90, "worn out · sole with the hole", <g><ShoePair x={-50} y={0} s={1.1} wear={1} /><SoleHole x={90} y={-140} s={0.75} r={12} /></g>)}
        {cell(C(2), 90, "old pair on the hook", <g><rect x={-50} y={-252} width={100} height={18} rx={4} fill="#6b5a4a" {...ink(3)} /><HangingShoes y={-234} s={0.95} /></g>)}
        {cell(C(3), 90, "CITY MARATHON flyer · circled / ticked", <g><MarathonFlyer x={-70} y={-120} s={0.85} r={-3} /><MarathonFlyer x={72} y={-120} s={0.85} r={3} tick={1} /></g>)}
        {cell(C(4), 90, "ice pack", <IcePack y={-110} s={1.3} r={-6} />)}
        {cell(C(5), 90, "belt (new hole) · punch", <g><Belt y={-140} s={0.72} /><Awl x={-30} y={-40} s={1} r={14} /></g>, 290)}
        {cell(C(0), 500, "medals", <g><Medal x={-80} y={-250} s={0.9} n="5K" /><Medal x={0} y={-260} s={0.9} n="10K" r={-4} /><Medal x={80} y={-250} s={0.9} n="21K" r={5} /></g>)}
        {cell(C(1), 500, "race bib", <RaceBib y={-120} s={1.35} />)}
        {cell(C(2), 500, "finish tape · whole / broken", <g><FinishTape x0={-130} x1={130} y={-200} /><FinishTape x0={-130} x1={130} y={-150} broken={0.6} f={6} /></g>)}
        {cell(C(3), 500, "kid's bike", <KidBike s={1.05} f={4} />)}
        {cell(C(4), 500, "car + puddle splash", <g><Car x={30} y={0} s={0.55} /><Splash x={-48} y={0} s={0.42} t={0.4} /></g>)}
        {cell(C(5), 500, "breath · out of breath · prints", <g><Breath x={-110} y={-200} s={1.2} t={0.4} /><Pant x={60} y={-190} s={1.1} /><SnowPrints x={110} y={-40} s={0.6} n={5} /></g>, 290)}
        {cell(C(0), 910, "on-screen caption + day counter (screen-fixed)", <g transform="translate(-459 -290) scale(0.85)"><rect x={0} y={130} width={1080} height={200} fill="#3a3f45" /><FastCaption day="DAY 1,095" /></g>, 1000, 330)}
        {cell(C(3), 910, "colour key: blue = his running (only)", <g>{[BLUE, BLUE2, BLUE_D].map((c, i) => <rect key={i} x={-320 + i * 120} y={-200} width={100} height={100} rx={10} fill={c} {...ink(3)} />)}{["#e8e4da", "#9aa0a6", "#5c6268", "#2a2e33"].map((c, i) => <rect key={`g${i}`} x={60 + i * 70} y={-200} width={60} height={100} rx={8} fill={c} {...ink(2)} />)}<text x={0} y={-50} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#aaa">everything else stays gray</text></g>, 670, 330)}
      </svg>
    </AbsoluteFill>
  );
};
