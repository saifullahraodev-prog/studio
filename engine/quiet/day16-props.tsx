// Day 16 ("I WON'T LET GO") props. Person scale 1: ~490 px tall, 1 m ~ 280 px. Every prop: body colour + a darker shade
// + a soft highlight + ink outline, a contact shadow where it rests. Moving parts are parameters so shots only animate numbers.
//   Bike16K      the little bike (side view): RED GRIPS (the only red in the video), `spin` wheel angle, `crank` pedal angle,
//                `bell`; seatTop / gripAt give the world points hands hold.
//   Mug16        side view with steam; `shatter` 0..1 breaks it into shards that fly and settle (with a coffee splash).
//   Cake16       a round cake with a "7" candle + 6 small ones; `out` 0..1 blows the flames out into smoke wisps.
//   Cap16        graduation cap, tassel swings; `spin` for the toss.
//   Backpack16, Football16 (`roll`), Jumper16 (goal post), Kite16 (tail bows wave), Scooter16, Ratchet16, Pencil16, Suitcase16.
import React from "react";
import { AbsoluteFill } from "remotion";
import { W, H } from "./kit";
import { ink, Contact } from "./day01-sets";
import { ShadeBox } from "./day16-life";

type Pt = [number, number];
const INK = "#121416", RED16 = "#e0262f";
const sn = Math.sin, cs = Math.cos, rad = (d: number) => (d * Math.PI) / 180;

/* ================= the little bike (side view, facing right) ================= */
// local units: ground = 0, wheels r 62 (a 16" kids' bike ~0.45 m tall wheel ... scaled for a kid of s 0.62)
export const BIKE16 = { r: 62, rearX: -105, frontX: 105, seat: [-48, -178] as Pt, grip: [70, -200] as Pt, crank: [-6, -62] as Pt };
export const bikeSeatTop = (x: number, y: number, s = 1): Pt => [x + BIKE16.seat[0] * s, y + (BIKE16.seat[1] - 10) * s];
export const bikeGrip = (x: number, y: number, s = 1): Pt => [x + BIKE16.grip[0] * s, y + BIKE16.grip[1] * s];
export const bikePedal = (crank: number, side: 1 | -1): Pt => { const a = rad(crank + (side < 0 ? 180 : 0)); return [BIKE16.crank[0] + cs(a) * 38, BIKE16.crank[1] + sn(a) * 38]; };
const Wheel16: React.FC<{ cx: number; spin: number }> = ({ cx, spin }) => (
  <g transform={`translate(${cx} ${-BIKE16.r})`}>
    <circle r={BIKE16.r} fill="none" stroke={INK} strokeWidth={15} /><circle r={BIKE16.r} fill="none" stroke="#3a3f45" strokeWidth={10} />
    <circle r={BIKE16.r - 9} fill="none" stroke="#c9ced4" strokeWidth={3} />
    <g transform={`rotate(${spin})`}>{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={0} x2={cs(rad(i * 45)) * (BIKE16.r - 10)} y2={sn(rad(i * 45)) * (BIKE16.r - 10)} stroke="#9aa3aa" strokeWidth={2.5} />)}
      <circle cx={BIKE16.r - 18} cy={0} r={5} fill="#f4d35e" /></g>
    <circle r={9} fill="#9aa3aa" stroke={INK} strokeWidth={3} />
  </g>
);
export const Bike16K: React.FC<{ x: number; y: number; s?: number; spin?: number; crank?: number; flip?: boolean; lean?: number; shadow?: boolean }> = ({ x, y, s = 1, spin = 0, crank = 0, flip, lean = 0, shadow = true }) => {
  const F = "#3f9fd8", Fd = "#2f7fb3", pF = bikePedal(crank, 1), pB = bikePedal(crank, -1);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      {shadow && <Contact x={0} y={0} w={330} o={0.35} />}
      {/* far pedal + crank (behind the frame) */}
      <line x1={BIKE16.crank[0]} y1={BIKE16.crank[1]} x2={pB[0]} y2={pB[1]} stroke="#5a646e" strokeWidth={7} strokeLinecap="round" /><rect x={pB[0] - 14} y={pB[1] - 4} width={28} height={8} rx={3} fill="#3a3f45" />
      <Wheel16 cx={BIKE16.rearX} spin={spin} /><Wheel16 cx={BIKE16.frontX} spin={spin} />
      {/* mudguards */}
      <path d={`M${BIKE16.rearX - 70},${-BIKE16.r} A70,70 0 0,1 ${BIKE16.rearX + 40},${-BIKE16.r - 60}`} stroke="#f4f1e8" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M${BIKE16.frontX - 40},${-BIKE16.r - 60} A70,70 0 0,1 ${BIKE16.frontX + 50},${-BIKE16.r - 48}`} stroke="#f4f1e8" strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* frame (step-through kids' frame), chain guard */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${BIKE16.rearX},${-BIKE16.r} L${BIKE16.crank[0]},${BIKE16.crank[1]} L60,-150 M${BIKE16.rearX},${-BIKE16.r} L-44,-150 L${BIKE16.crank[0]},${BIKE16.crank[1]} M-44,-150 L-50,-170 M60,-150 L${BIKE16.frontX},${-BIKE16.r} M60,-150 L66,-190`} stroke={INK} strokeWidth={19} />
        <path d={`M${BIKE16.rearX},${-BIKE16.r} L${BIKE16.crank[0]},${BIKE16.crank[1]} L60,-150 M${BIKE16.rearX},${-BIKE16.r} L-44,-150 L${BIKE16.crank[0]},${BIKE16.crank[1]} M-44,-150 L-50,-170 M60,-150 L${BIKE16.frontX},${-BIKE16.r} M60,-150 L66,-190`} stroke={F} strokeWidth={12} />
        <path d="M-44,-148 L56,-148" stroke="#fff" strokeWidth={3} opacity={0.35} />
      </g>
      <path d={`M${BIKE16.rearX - 4},${-BIKE16.r - 14} L${BIKE16.crank[0] + 10},${BIKE16.crank[1] - 18} L${BIKE16.crank[0] + 10},${BIKE16.crank[1] + 18} L${BIKE16.rearX - 4},${-BIKE16.r + 14} Z`} fill={Fd} {...ink(3)} />
      <circle cx={BIKE16.crank[0]} cy={BIKE16.crank[1]} r={20} fill="#c9ced4" stroke={INK} strokeWidth={4} />
      {/* the saddle, the handlebars with the RED GRIPS, a little bell */}
      <path d="M-82,-182 Q-50,-196 -14,-184 Q-20,-170 -50,-170 Q-78,-170 -82,-182 Z" fill="#2a2f35" {...ink(3)} />
      <path d="M66,-190 L60,-206 L90,-210" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" /><path d="M66,-190 L60,-206 L90,-210" stroke="#9aa3aa" strokeWidth={8} fill="none" strokeLinecap="round" />
      <rect x={62} y={-219} width={42} height={20} rx={9} fill={RED16} {...ink(3)} /><rect x={68} y={-216} width={22} height={5} rx={2} fill="#fff" opacity={0.45} />
      <circle cx={52} cy={-212} r={9} fill="#f4d35e" {...ink(2)} />
      {/* near pedal + crank (in front) */}
      <line x1={BIKE16.crank[0]} y1={BIKE16.crank[1]} x2={pF[0]} y2={pF[1]} stroke="#7a8590" strokeWidth={8} strokeLinecap="round" /><rect x={pF[0] - 15} y={pF[1] - 5} width={30} height={10} rx={3} fill="#2a2f35" {...ink(2)} />
    </g>
  );
};
/** the same bike hanging from the garage hook by its front wheel (vertical): hook point = (x, y) */
export const BikeHung16: React.FC<{ x: number; y: number; s?: number; swing?: number }> = ({ x, y, s = 1, swing = 0 }) => (
  <g transform={`rotate(${swing} ${x} ${y})`}><g transform={`translate(${x} ${y + (BIKE16.frontX + BIKE16.r) * s}) rotate(-90) translate(${-BIKE16.frontX * s} ${BIKE16.r * s})`}><Bike16K x={0} y={0} s={s} shadow={false} /></g></g>
);

/* ================= the mug (side view, handle right) + shatter ================= */
export const Mug16: React.FC<{ x: number; y: number; s?: number; shatter?: number; steam?: number; f?: number; c?: string; tilt?: number }> = ({ x, y, s = 1, shatter = 0, steam = 1, f = 0, c = "#5fa8d8", tilt = 0 }) => {
  if (shatter > 0) {   // shards fly out from the impact point and settle; a coffee splash spreads
    const shards = [[-60, -30, 40, c], [50, -50, -30, c], [-30, -70, 80, "#f4f1e8"], [80, -20, 120, c], [-90, -10, -60, c], [20, -80, 200, "#f4f1e8"], [110, -40, 30, c]];
    const u = Math.min(1, shatter * 1.6), g = u * u;
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <ellipse cx={0} cy={0} rx={20 + 130 * Math.min(1, shatter * 2)} ry={6 + 20 * Math.min(1, shatter * 2)} fill="#6b4a30" opacity={0.85} {...ink(2)} />
        {shards.map(([dx, dy, rot, col], i) => { const px = (dx as number) * 2.2 * u, py = (dy as number) * 2.4 * u * (1 - u) * 2 - 6; return <path key={i} transform={`translate(${px} ${Math.min(0, py)}) rotate(${(rot as number) * u})`} d="M-16,-6 L10,-14 L18,4 L-6,10 Z" fill={col as string} {...ink(2.5)} />; })}
        {shatter < 0.5 && Array.from({ length: 8 }).map((_, i) => { const a = rad(200 + i * 18), k = shatter * 2; return <circle key={i} cx={cs(a) * 120 * k} cy={sn(a) * 90 * k + 40 * k * k} r={7 - 6 * k} fill="#6b4a30" />; })}
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
      {steam > 0 && [0, 1, 2].map((k) => { const ph = (f * 0.05 + k * 0.33) % 1; return <path key={k} d={`M${-16 + k * 16},${-120 - ph * 90} q12,-18 0,-34 q-12,-16 0,-32`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={steam * 0.55 * sn(ph * Math.PI)} />; })}
      <path d="M44,-90 Q90,-90 90,-56 Q90,-24 44,-26" stroke={INK} strokeWidth={22} fill="none" /><path d="M44,-90 Q90,-90 90,-56 Q90,-24 44,-26" stroke={c} strokeWidth={13} fill="none" />
      <path d="M-52,-110 L52,-110 L46,-6 Q0,6 -46,-6 Z" fill={c} {...ink(4)} /><ShadeBox x={-52} y={-110} w={104} h={110} id="mug16sh" />
      <ellipse cx={0} cy={-110} rx={52} ry={10} fill="#4a2f1f" {...ink(3)} /><path d="M-36,-96 L-30,-20" stroke="#fff" strokeWidth={8} opacity={0.3} strokeLinecap="round" />
    </g>
  );
};

/* ================= the birthday cake ("7"), candles blow out ================= */
export const Cake16: React.FC<{ x: number; y: number; s?: number; out?: number; f?: number }> = ({ x, y, s = 1, out = 0, f = 0 }) => {
  const fl = (cx: number, cy: number, i: number) => { const w = sn(f * 0.5 + i) * 3, k = 1 - Math.min(1, out * 1.4 + i * 0.04);
    return k > 0.02 ? <g key={i}><ellipse cx={cx + w * k} cy={cy - 16 * k} rx={8 * k} ry={16 * k} fill="#ffcf5a" /><ellipse cx={cx + w * k} cy={cy - 12 * k} rx={4 * k} ry={8 * k} fill="#fff6d0" /></g>
      : <path key={i} d={`M${cx},${cy} q10,-20 0,-40 q-10,-20 2,-44`} stroke="#c9ced4" strokeWidth={5} fill="none" opacity={Math.max(0, 1 - (out - 0.7) * 2)} strokeLinecap="round" />; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={190} ry={22} fill="#e8eef2" {...ink(3)} />
      <path d="M-160,-120 L160,-120 L160,-10 Q0,20 -160,-10 Z" fill="#f6d8a8" {...ink(4)} /><ShadeBox x={-160} y={-120} w={320} h={120} id="cake16a" />
      <path d="M-160,-120 Q-140,-80 -120,-112 Q-100,-74 -80,-110 Q-60,-70 -40,-108 Q-20,-72 0,-110 Q20,-70 40,-108 Q60,-72 80,-110 Q100,-74 120,-112 Q140,-80 160,-120" fill="#fbf8f0" stroke={INK} strokeWidth={3} />
      <ellipse cx={0} cy={-120} rx={160} ry={28} fill="#fbf8f0" {...ink(4)} />
      {[[-110, -50, "#7fb8e8"], [-40, -40, "#f4d35e"], [40, -44, "#9fd06a"], [110, -52, "#b48ad8"]].map(([cx, cy, c], i) => <circle key={i} cx={cx as number} cy={cy as number} r={10} fill={c as string} />)}
      {[-120, -80, -40, 40, 80, 120].map((cx, i) => { const cy = -128 + Math.abs(cx) * 0.06; return <g key={i}><rect x={cx - 5} y={cy - 46} width={10} height={46} fill={["#7fb8e8", "#f4d35e", "#9fd06a"][i % 3]} {...ink(2)} />{fl(cx, cy - 46, i)}</g>; })}
      <text x={0} y={-140} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={900} fontSize={110} fill="#f4d35e" stroke={INK} strokeWidth={6} paintOrder="stroke">7</text>
      {fl(0, -236, 7)}
    </g>
  );
};

/* ================= graduation cap (toss: spin) ================= */
export const Cap16: React.FC<{ x: number; y: number; s?: number; spin?: number; f?: number }> = ({ x, y, s = 1, spin = 0, f = 0 }) => {
  const sw = sn(f * 0.2) * 12 + spin * 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${spin})`}>
      <path d="M-60,0 L60,0 L56,40 Q0,54 -56,40 Z" fill="#1f3f6b" {...ink(4)} />
      <path d="M0,-40 L120,-6 L0,28 L-120,-6 Z" fill="#2f5a94" {...ink(4)} /><path d="M0,-34 L-100,-6 L0,-14 Z" fill="#fff" opacity={0.15} />
      <circle cx={0} cy={-6} r={8} fill="#f2c230" {...ink(2)} />
      <g transform={`rotate(${sw} 0 -6)`}><path d="M0,-6 L92,10 L96,70" stroke="#f2c230" strokeWidth={6} fill="none" /><path d="M88,66 L104,66 L108,104 L84,104 Z" fill="#f2c230" {...ink(2)} /></g>
    </g>
  );
};

/* ================= small things ================= */
export const Backpack16: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30,-150 Q0,-190 30,-150" stroke={INK} strokeWidth={14} fill="none" /><path d="M-30,-150 Q0,-190 30,-150" stroke="#2f6fb8" strokeWidth={8} fill="none" />
    <rect x={-70} y={-160} width={140} height={160} rx={40} fill="#3f8fd6" {...ink(4)} /><ShadeBox x={-70} y={-160} w={140} h={160} rx={40} id="bp16" />
    <rect x={-50} y={-70} width={100} height={60} rx={16} fill="#f2c230" {...ink(3)} /><line x1={-40} y1={-52} x2={40} y2={-52} stroke={INK} strokeWidth={3} />
    <circle cx={30} cy={-120} r={12} fill="#9fd06a" {...ink(2)} />
  </g>
);
export const Football16: React.FC<{ x: number; y: number; s?: number; roll?: number }> = ({ x, y, s = 1, roll = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={40} rx={36} ry={7} fill="#000" opacity={0.2} />
    <g transform={`rotate(${roll})`}><circle r={40} fill="#fbfbf8" {...ink(4)} />
      {[[0, 0], [0, -30], [28, -10], [18, 26], [-18, 26], [-28, -10]].map(([cx, cy], i) => <path key={i} transform={`translate(${cx} ${cy}) scale(${i ? 0.6 : 1})`} d="M0,-13 L12,-4 L8,11 L-8,11 L-12,-4 Z" fill="#2a2f35" />)}</g>
    <ellipse cx={-14} cy={-18} rx={10} ry={6} fill="#fff" opacity={0.7} /></g>
);
/** a folded jumper on the grass: the goal post */
export const Jumper16: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#5fae6a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Contact x={0} y={0} w={130} o={0.35} /><path d="M-60,0 Q-64,-36 -40,-40 L40,-40 Q64,-36 60,0 Z" fill={c} {...ink(3)} /><path d="M-40,-30 Q0,-20 40,-30 M-50,-14 Q0,-4 50,-14" stroke="#000" strokeWidth={3} opacity={0.2} fill="none" /></g>
);
/** a diamond kite with a bow tail (yellow + blue, never red); `f` waves the tail; string ends at `hold` (world) */
export const Kite16: React.FC<{ x: number; y: number; s?: number; f?: number; hold?: Pt; r?: number }> = ({ x, y, s = 1, f = 0, hold, r = 0 }) => (
  <g>
    {hold && <path d={`M${x},${y + 90 * s} Q${(x + hold[0]) / 2 + 60},${(y + hold[1]) / 2 + 120} ${hold[0]},${hold[1]}`} stroke="#fbf8f0" strokeWidth={2.5} fill="none" opacity={0.9} />}
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r + sn(f * 0.06) * 6})`}>
      <path d={`M0,90 ${Array.from({ length: 6 }).map((_, i) => `Q${sn(f * 0.2 + i) * 30},${110 + i * 40} ${sn(f * 0.2 + i + 1) * 20},${130 + i * 40}`).join(" ")}`} stroke="#3a3f45" strokeWidth={3} fill="none" />
      {Array.from({ length: 4 }).map((_, i) => { const bx = sn(f * 0.2 + i * 1.5 + 1) * 22, by = 140 + i * 56; return <path key={i} d={`M${bx - 16},${by - 10} L${bx},${by} L${bx - 16},${by + 10} Z M${bx + 16},${by - 10} L${bx},${by} L${bx + 16},${by + 10} Z`} fill={i % 2 ? "#3f8fd6" : "#f2c230"} {...ink(2)} />; })}
      <path d="M0,-110 L70,-10 L0,90 L-70,-10 Z" fill="#f2c230" {...ink(4)} /><path d="M0,-110 L70,-10 L0,-10 Z M0,-10 L-70,-10 L0,90 Z" fill="#3f8fd6" />
      <path d="M0,-110 L0,90 M-70,-10 L70,-10" stroke={INK} strokeWidth={4} />
    </g>
  </g>
);
export const Scooter16: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, flip, c = "#5fae6a" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Contact x={0} y={0} w={300} o={0.35} />
    {[-120, 120].map((cx) => <g key={cx}><circle cx={cx} cy={-26} r={26} fill="#2a2f35" {...ink(3)} /><circle cx={cx} cy={-26} r={9} fill="#c9ced4" /></g>)}
    <rect x={-130} y={-50} width={220} height={18} rx={8} fill={c} {...ink(3)} /><path d="M90,-42 L120,-26 M90,-42 L110,-300 M80,-300 L150,-300" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M90,-42 L120,-26 M90,-42 L110,-300" stroke="#9aa3aa" strokeWidth={9} strokeLinecap="round" /><path d="M80,-300 L150,-300" stroke="#2a2f35" strokeWidth={14} strokeLinecap="round" />
  </g>
);
export const Ratchet16: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><rect x={-10} y={-12} width={150} height={24} rx={12} fill="#9aa3aa" {...ink(3)} /><rect x={90} y={-14} width={60} height={28} rx={12} fill="#3f6fa8" {...ink(3)} /><circle cx={-12} cy={0} r={26} fill="#c9ced4" {...ink(3)} /><circle cx={-12} cy={0} r={9} fill="#5a646e" /></g>
);
export const Pencil16: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}><path d="M0,0 L22,-8 L22,8 Z" fill="#f1dcc0" {...ink(2)} /><path d="M0,0 L7,-2.5 L7,2.5 Z" fill="#3a3f45" />
    <rect x={22} y={-8} width={130} height={16} fill="#f2c230" {...ink(2)} /><rect x={152} y={-8} width={16} height={16} fill="#c9ced4" {...ink(2)} /><rect x={168} y={-8} width={14} height={16} rx={4} fill="#e8a0b8" {...ink(2)} /></g>
);
export const Suitcase16: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Contact x={0} y={0} w={200} o={0.4} />
    <rect x={-30} y={-280} width={10} height={90} fill="#5a646e" /><rect x={20} y={-280} width={10} height={90} fill="#5a646e" /><rect x={-36} y={-290} width={72} height={16} rx={6} fill="#3a3f45" {...ink(2)} />
    <rect x={-90} y={-200} width={180} height={190} rx={22} fill="#2f8f8a" {...ink(4)} /><ShadeBox x={-90} y={-200} w={180} h={190} rx={22} id="sc16sh" />
    {[-40, 0, 40].map((dx) => <line key={dx} x1={dx} y1={-186} x2={dx} y2={-24} stroke="#226d69" strokeWidth={5} />)}
    {[-60, 60].map((dx) => <circle key={dx} cx={dx} cy={-6} r={10} fill="#2a2f35" />)}<rect x={-30} y={-150} width={60} height={34} rx={5} fill="#f4d35e" {...ink(2)} />
  </g>
);

/* ================= props board ================= */
const Cell: React.FC<{ x: number; y: number; w: number; h: number; name: string; children: React.ReactNode }> = ({ x, y, w, h, name, children }) => (
  <g><rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={22} fill="#eef2f4" stroke="#c9d2d8" strokeWidth={3} />
    <text x={x + w / 2} y={y + h - 26} textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight={800} fontSize={26} fill="#3a4450">{name}</text>{children}</g>
);
export const Day16Props: React.FC<{ f?: number; page?: number }> = ({ f = 30, page = 0 }) => {
  const cw = W / 2, ch = H / 4;
  const cells0: [string, React.ReactNode][] = [
    ["Bike: red grips, wheels + pedals turn", <Bike16K x={cw / 2} y={ch - 80} s={1.15} spin={f * 6} crank={f * 6} />],
    ["Bike hung on the garage hook", <BikeHung16 x={cw * 1.5} y={30} s={0.78} />],
    ["Mug (steam)", <Mug16 x={cw / 2} y={ch * 2 - 90} s={1.3} f={f} />],
    ["Mug shatters (mid-break)", <Mug16 x={cw * 1.5} y={ch * 2 - 100} s={1.2} shatter={0.35} />],
    ["Cake '7', candles lit", <Cake16 x={cw / 2} y={ch * 3 - 80} s={0.95} f={f} />],
    ["Candles blown out", <Cake16 x={cw * 1.5} y={ch * 3 - 80} s={0.95} f={f} out={1} />],
    ["Graduation cap (toss)", <Cap16 x={cw / 2} y={ch * 3.5} s={1.3} spin={-18} f={f} />],
    ["Kite, tail waving", <Kite16 x={cw * 1.5} y={ch * 3.3} s={0.7} f={f} />],
  ];
  const cells1: [string, React.ReactNode][] = [
    ["Football + jumper goal post", <g><Football16 x={cw / 2 - 90} y={ch - 120} s={1.3} roll={f * 4} /><Jumper16 x={cw / 2 + 120} y={ch - 80} s={1.2} /></g>],
    ["Backpack (school)", <Backpack16 x={cw * 1.5} y={ch - 70} s={1.4} />],
    ["Kick scooter", <Scooter16 x={cw / 2} y={ch * 2 - 80} s={1.1} />],
    ["Ratchet", <Ratchet16 x={cw * 1.5 - 70} y={ch * 1.6} s={1.6} r={-20} />],
    ["Pencil (height marks)", <Pencil16 x={cw / 2 - 120} y={ch * 2.55} s={1.6} r={-10} />],
    ["Suitcase (leaving)", <Suitcase16 x={cw * 1.5} y={ch * 3 - 80} s={1.1} />],
    ["Bike mid-ride (wheels turning)", <Bike16K x={cw / 2} y={ch * 4 - 90} s={0.9} spin={20} crank={40} />],
    ["Cap mid-air", <Cap16 x={cw * 1.5} y={ch * 3.45} s={1.1} spin={160} f={f} />],
  ];
  const cells = page ? cells1 : cells0;
  return (
    <AbsoluteFill style={{ background: "#dfe6ea" }}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" shapeRendering="geometricPrecision">
      {cells.map(([name, el], i) => <Cell key={i} x={(i % 2) * cw} y={Math.floor(i / 2) * ch} w={cw} h={ch} name={name}>{el}</Cell>)}
    </svg></AbsoluteFill>
  );
};
