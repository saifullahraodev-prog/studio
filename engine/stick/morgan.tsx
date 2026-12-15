// Stickbelievable Short #1: Garrett Morgan. 14 vertical shots (1080x1920), one per script beat.
// Layout: top 0-260 = YouTube UI, caption at ~400 (upper-middle), story art 480-1480, bottom = ground / foreground.
import React from "react";
import { fontFamily } from "../shipguy/scenes";
import { ACCENT, Bulb, CANVAS, Expr, INK, INK_BACK, JACKET, Kit, PAPER, PAPER_D, Pose, POSE, Stick } from "./char";
import { PaperBg } from "./Sheet";

export const SW = 1080, SH = 1920;
const RED = ACCENT.scarf, AMBER = "#F2B705", WATER = "#C9D3CF", SMOKE = "#8E877B", NIGHT = "#2A2724";
export const cl = (x: number) => Math.max(0, Math.min(1, x));
export const ez = (x: number) => { const k = cl(x); return k * k * (3 - 2 * k); };
// entrance pop: spring (damping 16, stiffness 120, mass 0.85) driven a little harder so it lands in ~0.3 s with a small overshoot
export const popS = (t: number, at: number) => { const q = t - at; if (q <= 0) return 0; const w = 22, z = 0.55, wd = w * Math.sqrt(1 - z * z), s = q / 30;
  return 1 - Math.exp(-z * w * s) * (Math.cos(wd * s) + ((z * w) / wd) * Math.sin(wd * s)); };
export const lerpP = (a: Pose, b: Pose, k: number): Pose => ({ ...a, lean: a.lean + (b.lean - a.lean) * k, tilt: a.tilt + (b.tilt - a.tilt) * k, hipY: a.hipY + (b.hipY - a.hipY) * k,
  armL: [a.armL[0] + (b.armL[0] - a.armL[0]) * k, a.armL[1] + (b.armL[1] - a.armL[1]) * k], armR: [a.armR[0] + (b.armR[0] - a.armR[0]) * k, a.armR[1] + (b.armR[1] - a.armR[1]) * k],
  legL: [a.legL[0] + (b.legL[0] - a.legL[0]) * k, a.legL[1] + (b.legL[1] - a.legL[1]) * k], legR: [a.legR[0] + (b.legR[0] - a.legR[0]) * k, a.legR[1] + (b.legR[1] - a.legR[1]) * k] });
export const walkP = (t: number, speed = 9) => lerpP(WALK, WALK2, (Math.sin((t / speed) * Math.PI) + 1) / 2);
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// the cast
const SKIN = "#A06F4C", SKIN2 = "#8E6244"; // Garrett Morgan and his brother Frank were Black: the story depends on it
const MORGAN: Kit = { hat: "bowler", stache: true, shirt: JACKET, skin: SKIN };
const MORGAN_PJ: Kit = { hat: "bowler", stache: true, shirt: "#EDE6D6", stripes: true, skin: SKIN };
const FRANK_PJ: Kit = { hat: "cap", shirt: "#EDE6D6", stripes: true, skin: SKIN2 };
const MINER: Kit = { hat: "miner", lamp: 1, shirt: INK_BACK };
const HOODED: Kit = { hat: "hood", shirt: JACKET, skin: SKIN };
export const P = (o: Partial<Pose>): Pose => ({ ...POSE.stand, ...o });
export const WALK = P({ lean: 6, armL: [-26, 22], armR: [28, 34], legL: [-22, -12], legR: [24, -8] });
export const WALK2 = P({ lean: 6, armL: [20, 30], armR: [-24, 20], legL: [20, -6], legR: [-20, -14] });

export const T: React.FC<{ x: number; y: number; size: number; color?: string; anchor?: "start" | "middle" | "end"; rot?: number; w?: number; children: React.ReactNode; outline?: boolean }> =
  ({ x, y, size, color = INK, anchor = "middle", rot = 0, w = 700, children, outline }) => (
    <text x={x} y={y} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} fontFamily={fontFamily} fontWeight={w} fontSize={size} fill={color} textAnchor={anchor}
      stroke={outline ? INK : undefined} strokeWidth={outline ? size * 0.14 : undefined} paintOrder="stroke fill" strokeLinejoin="round">{children}</text>
  );
export const O = (w = 6) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

export const Smoke: React.FC<{ x: number; y: number; s?: number; o?: number; seed?: number; n?: number; color?: string }> = ({ x, y, s = 1, o = 0.85, seed = 1, n = 9, color = SMOKE }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={(rnd(seed + i) - 0.5) * 260} cy={(rnd(seed + i + 40) - 0.5) * 120} r={50 + rnd(seed + i + 9) * 50} fill={color} />)}
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={(rnd(seed + i) - 0.5) * 260 - 10} cy={(rnd(seed + i + 40) - 0.5) * 120 - 12} r={(50 + rnd(seed + i + 9) * 50) * 0.7} fill="#ffffff" opacity={0.1} />)}
  </g>
);
export const Ground: React.FC<{ y: number; fill?: string; line?: boolean }> = ({ y, fill = PAPER_D, line = true }) => (
  <g><rect x={0} y={y} width={SW} height={SH - y} fill={fill} />{line && <path d={`M0 ${y} H${SW}`} {...O(7)} />}
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${60 + i * 170 + (i % 2) * 40} ${y + 60 + (i % 3) * 70} h ${40 + (i % 2) * 30}`} {...O(4)} opacity={0.22} />)}</g>
);
export const NearGrass: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter="url(#nearBlur)" fill={INK}>
    <path d="M0 0 Q 10 -90 40 -140 Q 22 -80 26 0 Z M20 0 Q 50 -70 100 -100 Q 60 -50 54 0 Z M-30 0 Q -40 -60 -70 -110 Q -20 -70 4 0 Z M40 0 Q 70 -40 130 -50 Q 80 -20 76 0 Z" />
  </g>
);
export const Stamp: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -12 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M-60 -60 L 60 60 M 60 -60 L -60 60" stroke={RED} strokeWidth={26} strokeLinecap="round" /></g>
);

// ---------- 1: the lake, the tunnel, the blast ----------
const TUNNEL_Y = 1400;
const LakeCut: React.FC<{ blast: number; depth?: number }> = ({ blast, depth = 1 }) => (
  <g>
    <g opacity={0.28} filter="url(#farBlur)" fill="none" {...O(5)}>
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={10 + i * 30} y={600 - 40 - ((i * 53) % 90)} width={24} height={40 + ((i * 53) % 90)} />)}
      <path d="M40 470 l 0 -40 m 60 40 l 0 -60" />
    </g>
    <path d="M0 600 H 250 L 300 1250 H 0 Z" fill={PAPER_D} {...O(6)} />
    <rect x={250} y={640} width={SW - 250} height={610} fill={WATER} />
    <path d={`M250 640 ${Array.from({ length: 14 }).map((_, i) => `q 30 ${i % 2 ? 9 : -9} 60 0`).join(" ")}`} fill="none" {...O(6)} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${320 + rnd(i) * 680} ${720 + rnd(i + 3) * 480} h ${40 + rnd(i + 7) * 50}`} {...O(4)} opacity={0.25} />)}
    {/* the crib (intake tower) far out in the lake */}
    <g transform="translate(760 0)"><rect x={-50} y={570} width={100} height={680} fill={PAPER_D} {...O(6)} /><path d="M-60 570 H 60" {...O(10)} />
      <path d="M-50 640 H 50" {...O(4)} opacity={0.4} /><rect x={-18} y={540} width={36} height={30} fill={INK_BACK} /></g>
    <rect x={0} y={1250} width={SW} height={SH - 1250} fill="#DCD2BE" />
    <path d={`M0 1250 H ${SW}`} {...O(7)} />
    {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={rnd(i) * SW} cy={1270 + rnd(i + 70) * 620} r={3 + rnd(i + 5) * 4} fill={INK} opacity={0.18} />)}
    {/* shafts + tunnel */}
    <rect x={110} y={600} width={70} height={TUNNEL_Y - 600} fill={INK_BACK} {...O(5)} />
    <rect x={725} y={1250} width={70} height={TUNNEL_Y - 1250} fill={INK_BACK} {...O(5)} />
    <rect x={110} y={TUNNEL_Y - 55} width={685} height={110} rx={55} fill={INK_BACK} {...O(7)} />
    {Array.from({ length: 10 }).map((_, i) => <ellipse key={i} cx={190 + i * 62} cy={TUNNEL_Y} rx={12} ry={52} fill="none" stroke="#7a7368" strokeWidth={4} />)}
    {blast > 0 && <g>
      <Smoke x={470} y={TUNNEL_Y} s={1.0 * blast} o={0.95} seed={4} />
      {Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI * 2, r1 = 70 * blast, r2 = (150 + (i % 2) * 70) * blast;
        return <path key={i} d={`M${640 + Math.cos(a) * r1} ${TUNNEL_Y + Math.sin(a) * r1} L ${640 + Math.cos(a + 0.12) * r2} ${TUNNEL_Y + Math.sin(a + 0.12) * r2} L ${640 + Math.cos(a + 0.24) * r1} ${TUNNEL_Y + Math.sin(a + 0.24) * r1} Z`} fill={i % 2 ? RED : AMBER} {...O(5)} />; })}
      <circle cx={640} cy={TUNNEL_Y} r={70 * blast} fill="#FFF3C4" {...O(6)} />
    </g>}
    <g opacity={depth}><g transform="translate(1010 640)"><path d={`M0 0 V ${(TUNNEL_Y - 640) * depth}`} {...O(5)} /><path d="M-14 0 H14 M-14 760 H14" {...O(5)} /></g>
    <T x={990} y={1060} size={50} anchor="end" rot={0}>120 FT</T></g>
  </g>
);

// ---------- tunnel (side cut, men walking into smoke) ----------
const TunnelSide: React.FC<{ smoke: number }> = ({ smoke }) => (
  <g>
    <rect x={0} y={540} width={SW} height={SH - 540} fill="#DCD2BE" />
    {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={rnd(i) * SW} cy={560 + rnd(i + 50) * 1340} r={3 + rnd(i) * 4} fill={INK} opacity={0.15} />)}
    <rect x={-20} y={760} width={SW + 40} height={560} fill="#4A4640" {...O(8)} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 130 + 20} 762 V 1318`} stroke="#5d5850" strokeWidth={14} />)}
    <path d="M0 1268 H 1080 M0 1290 H 1080" stroke="#8a8276" strokeWidth={6} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 95} y={1278} width={40} height={22} fill="#6a6358" />)}
    <Smoke x={980} y={980} s={1.8} o={0.9 * smoke} seed={11} n={11} />
    <Smoke x={760} y={1080} s={1.2} o={0.7 * smoke} seed={21} />
  </g>
);

// ---------- props ----------
const Table: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g><rect x={x} y={y} width={w} height={30} fill="#C9B48E" {...O(6)} />
    <path d={`M${x + 30} ${y + 30} V ${y + 260} M${x + w - 30} ${y + 30} V ${y + 260}`} {...O(14)} /></g>
);
const HoodObj: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-20 70 C -60 160 -10 260 -40 340" fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" />
    <path d="M-20 70 C -60 160 -10 260 -40 340" fill="none" stroke={RED} strokeWidth={13} strokeLinecap="round" />
    <path d="M-84 70 Q -100 -40 -40 -96 Q 14 -118 62 -84 Q 100 -44 90 40 Q 84 76 50 84 L -60 86 Z" fill={CANVAS} {...O(7)} />
    {[[-8, -2], [36, -2]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={22} fill="#E8EEF0" {...O(6)} />)}
    <path d="M-70 40 Q 0 58 80 40" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 7" opacity={0.5} />
  </g>
);
const Car: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-330 -60 L -330 -170 Q -320 -190 -290 -190 L 40 -190 L 120 -120 L 300 -110 Q 330 -100 330 -60 Z" fill="#3E3A35" {...O(7)} />
    <path d="M40 -190 L 120 -120 L 40 -120 Z" fill="#cfd6d4" opacity={0.7} {...O(4)} />
    <path d="M-300 -150 H 20" stroke="#6b655c" strokeWidth={6} />
    <rect x={250} y={-140} width={70} height={60} rx={6} fill="#6b655c" {...O(5)} />
    <circle cx={330} cy={-120} r={18} fill="#FFF3C4" {...O(5)} />
    {[-210, 190].map((wx) => <g key={wx} transform={`translate(${wx} -40)`}><circle r={72} fill={INK} /><circle r={52} fill={PAPER_D} {...O(5)} />
      {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.628) * 50} y2={Math.sin(i * 0.628) * 50} {...O(3)} />)}<circle r={10} fill={INK} /></g>)}
  </g>
);
const Phone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 120 Q 0 90 50 120 Z" fill={INK} /><rect x={-10} y={-40} width={20} height={150} fill={INK} />
    <path d="M-34 -70 Q 0 -100 34 -70 L 26 -40 L -26 -40 Z" fill={INK} />
    <path d="M30 10 Q 90 0 80 60" fill="none" {...O(8)} /><rect x={60} y={50} width={36} height={60} rx={14} fill={INK} transform="rotate(-20 78 80)" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-70 - i * 22} ${-80 - i * 10} q -20 30 0 60`} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M${70 + i * 22} ${-80 - i * 10} q 20 30 0 60`} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />)}
  </g>
);
const Horse: React.FC<{ x: number; y: number; s?: number; rear?: boolean }> = ({ x, y, s = 1, rear }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rear ? -16 : 0})`}>
    <path d="M-150 -330 L -230 -150 M-110 -330 L -150 -150 M100 -330 L 60 -150 M140 -330 L 180 -150" {...O(18)} />
    <ellipse cx={0} cy={-370} rx={170} ry={70} fill="#8C8478" {...O(7)} />
    <path d="M130 -400 L 210 -520 L 290 -500 L 300 -470 L 230 -450 L 180 -360 Z" fill="#8C8478" {...O(7)} />
    <path d="M200 -520 L 190 -560 L 225 -528 Z" fill="#8C8478" {...O(5)} />
    <path d="M150 -440 Q 180 -500 205 -515" fill="none" {...O(10)} />
    <circle cx={255} cy={-495} r={7} fill={INK} />
    <path d="M-170 -380 Q -230 -360 -220 -280" fill="none" {...O(12)} />
  </g>
);
const Wagon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-180} y={-240} width={360} height={130} fill="#B79C72" {...O(7)} />
    <path d="M-180 -200 H 180 M-180 -160 H 180" {...O(3)} opacity={0.4} />
    {[-110, 110].map((wx) => <g key={wx} transform={`translate(${wx} -80)`}><circle r={78} fill="none" {...O(9)} />{Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.785) * 76} y2={Math.sin(i * 0.785) * 76} {...O(4)} />)}</g>)}
    <path d="M-180 -180 L -300 -230" {...O(9)} />
  </g>
);
const Signal1923: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-760} width={28} height={760} fill={INK} />
    <rect x={-60} y={-860} width={120} height={120} rx={10} fill={PAPER_D} {...O(7)} />
    {[-1, 1].map((d) => <g key={d} transform={`rotate(${(1 - on) * 80 * d} ${d * 60} -800)`}><rect x={d > 0 ? 60 : -260} y={-830} width={200} height={60} rx={10} fill={RED} {...O(6)} />
      <T x={d * 160} y={-786} size={40} color={PAPER}>STOP</T></g>)}
    <circle cx={0} cy={-800} r={16} fill={INK} />
  </g>
);
const ModernLight: React.FC<{ x: number; y: number; s?: number; on: "y" | "g" }> = ({ x, y, s = 1, on }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-640} width={32} height={640} fill={INK} />
    <rect x={-90} y={-1080} width={180} height={460} rx={34} fill="#3B3733" {...O(8)} />
    {on === "y" && <g><circle cx={0} cy={-850} r={170} fill={AMBER} opacity={0.22} /><circle cx={0} cy={-850} r={110} fill={AMBER} opacity={0.25} /></g>}
    {on === "g" && <g><circle cx={0} cy={-710} r={150} fill="#5FBF7A" opacity={0.22} /></g>}
    {[["#6e3a3a", -990], [on === "y" ? AMBER : "#6b5a2a", -850], [on === "g" ? "#5FBF7A" : "#3c5a44", -710]].map(([c, cy], i) => <g key={i}><circle cx={0} cy={cy as number} r={56} fill={c as string} {...O(6)} />
      {i === 1 && on === "y" && <path d="M-30 -880 Q -20 -900 0 -902" fill="none" stroke="#fff7d6" strokeWidth={8} strokeLinecap="round" />}</g>)}
  </g>
);
const Elephant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-160 0 Q -170 -170 -40 -190 Q 90 -200 110 -90 Q 150 -40 190 -60 Q 230 -70 250 -110 Q 268 -130 282 -112 Q 268 -60 220 -20 Q 160 20 110 0 Z" fill="#9A938A" {...O(7)} />
    <path d="M-60 -170 Q -150 -140 -130 -40 Q -100 -10 -50 -60 Z" fill="#8A8379" {...O(6)} />
    <circle cx={40} cy={-120} r={9} fill={INK} /><path d="M24 -140 Q 40 -150 56 -142" fill="none" {...O(5)} />
    <path d="M150 -40 Q 160 -70 152 -96" fill="none" {...O(4)} opacity={0.5} /><path d="M190 -60 Q 196 -84 186 -104" fill="none" {...O(4)} opacity={0.5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 30} ${-150 - i * 30} q 30 -20 10 -50 q -20 -30 10 -50`} fill="none" stroke="#6aa6c9" strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}
  </g>
);
const Tent: React.FC<{ x: number; y: number; w: number; h: number; lift: number }> = ({ x, y, w, h, lift }) => {
  const st = 10;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs><clipPath id="tentc"><path d={`M${-w / 2} 0 L ${-w / 2} ${-h * 0.5} L 0 ${-h} L ${w / 2} ${-h * 0.5} L ${w / 2} 0 L ${w * 0.4} 0 Q ${w * 0.25} ${-lift} ${w * 0.1} 0 Z`} /></clipPath></defs>
      <g clipPath="url(#tentc)">
        {Array.from({ length: st }).map((_, i) => <rect key={i} x={-w / 2 + (i * w) / st} y={-h} width={w / st} height={h} fill={i % 2 ? PAPER : "#D9CFBB"} />)}
      </g>
      <path d={`M${-w / 2} 0 L ${-w / 2} ${-h * 0.5} L 0 ${-h} L ${w / 2} ${-h * 0.5} L ${w / 2} 0 L ${w * 0.4} 0 Q ${w * 0.25} ${-lift} ${w * 0.1} 0 Z`} fill="none" {...O(7)} />
      <path d={`M0 ${-h} V ${-h - 90}`} {...O(7)} /><path d={`M0 ${-h - 90} L 80 ${-h - 66} L 0 ${-h - 42} Z`} fill={RED} {...O(5)} />
    </g>
  );
};
export const Paper: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode; fill?: string }> = ({ x, y, w, h, rot = 0, children, fill = "#FBF8F1" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} fill={INK} opacity={0.14} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fill} {...O(6)} />
    {children}
  </g>
);
const Portrait: React.FC<{ x: number; y: number; empty?: boolean; id: string; hat?: Kit["hat"] }> = ({ x, y, empty, id, hat }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-130} width={220} height={260} fill={empty ? "#FBF8F1" : "#E4DCCB"} {...O(5)} strokeDasharray={empty ? "16 12" : undefined} />
    {empty ? <T x={0} y={40} size={130} color={RED}>?</T> :
      <g><g transform="scale(0.62)"><Stick trait="none" pose={POSE.stand} expr="happy" id={id} x={0} y={460} s={1} kit={{ hat, shirt: JACKET, medal: true }} shadow={false} /></g></g>}
  </g>
);

// ---------- the 14 shots ----------
type ShotFn = React.FC<{ t: number; d: number }>;
const S1: ShotFn = ({ t }) => <g><LakeCut blast={t < 13 ? 0 : Math.min(1.15, (t - 13) / 6) - cl((t - 19) / 20) * 0.15} depth={ez((t - 70) / 14)} /></g>;
const S2: ShotFn = ({ t }) => (
  <g><TunnelSide smoke={0.8} />
    {[0, 1, 2].map((i) => <Stick key={`b${i}`} trait="none" pose={walkP(t + i * 5)} expr="worried" id={`tb${i}`} x={520 + i * 120 + t * 2} y={1190} s={0.5} kit={MINER} t={t} />)}
    {[0, 1, 2].map((i) => <Stick key={`a${i}`} trait="none" pose={walkP(t + i * 4 + 3)} expr="determined" id={`ta${i}`} x={60 + i * 150 + t * 2.6} y={1268} s={0.62} kit={MINER} t={t} />)}
    {[["1", 680, 640], ["2", 260, 640]].map(([n, x, y]) => <g key={n} transform={`translate(${x} ${y})`}><circle r={52} fill={PAPER} {...O(6)} /><T x={0} y={20} size={58}>{n}</T></g>)}
    <path d="M680 700 L 680 900 M260 700 L 260 960" {...O(5)} strokeDasharray="10 12" opacity={0.6} />
  </g>
);
const S3: ShotFn = ({ t }) => (
  <g><TunnelSide smoke={1} />
    {[0, 1, 2, 3, 4].map((i) => { const x = 150 + i * 120 + t * 4.2, gone = cl((x - 560) / 200), lamp = cl(1 - (x - 640) / 300);
      return <g key={i}>
        <g opacity={1 - gone}><Stick trait="none" pose={walkP(t + i * 4)} expr="worried" id={`r3${i}`} x={x} y={1268} s={0.62} kit={MINER} t={t} /></g>
        <g opacity={lamp * (gone > 0.2 ? 1 : 0)}><circle cx={x + 30} cy={1268 - 250} r={56} fill="#FFF3C4" opacity={0.35} /><circle cx={x + 30} cy={1268 - 250} r={12} fill="#FFF3C4" /></g>
      </g>; })}
    <Smoke x={900} y={1060} s={2.3} o={0.95} seed={31} n={12} />
    <Smoke x={760} y={1150} s={1.3} o={0.8} seed={37} />
    <g opacity={ez((t - 26) / 6)}>
      <Stick trait="none" pose={lerpP(walkP(t, 7), P({ lean: -14, tilt: 18, armR: [150, 40], armL: [-40, 20], legL: [-10, -10], legR: [14, -6] }), 0.45)} expr="worried" id="r3s" x={720 - Math.max(0, t - 26) * 5} y={1268} s={0.62} kit={MINER} t={t} flip />
      {[0, 1, 2].map((k) => <circle key={k} cx={690 - Math.max(0, t - 26) * 5 - k * 26} cy={1060 - k * 22 - ((t * 2) % 30)} r={10 + k * 4} fill={SMOKE} opacity={0.5} />)}
    </g>
  </g>
);
const S4: ShotFn = ({ t }) => (
  <g>
    {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${i * 64} 480 V 1500`} stroke={INK} strokeWidth={2} opacity={0.07} />)}
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M0 ${480 + i * 64} H ${SW}`} stroke={INK} strokeWidth={2} opacity={0.07} />)}
    <g transform={`translate(0 ${-260 * (1 - ez(t / 14))})`} opacity={ez(t / 10)}>
    <rect x={0} y={640} width={SW} height={230} fill={RED} opacity={0.2} />
    {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${i * 42 - 80} 870 L ${i * 42 + 50} 640`} stroke={RED} strokeWidth={4} opacity={0.45} />)}
    <path d={`M0 640 H ${SW} M0 870 H ${SW}`} stroke={RED} strokeWidth={6} strokeDasharray="20 14" />
    <T x={70} y={720} size={56} color={RED} anchor="start" outline={false}>GAS</T></g>
    <Ground y={1430} />
    <Stick trait="scarf" pose={P({ lean: -4, tilt: -12, armR: [100, 82], armL: [-30, 20] })} expr="worried" id="s4" x={540} y={1432} s={1.62} t={t} look={0} />
    {[300, 780].map((x, i) => <g key={x} transform={`translate(0 ${120 * (1 - ez((t - 55 - i * 6) / 10))})`} opacity={ez((t - 55 - i * 6) / 8)}><path d={`M${x} 1400 V 1220`} {...O(8)} /><path d={`M${x - 22} 1250 L ${x} 1210 L ${x + 22} 1250`} fill="none" {...O(8)} /></g>)}
    <T x={140} y={1520} size={44} anchor="start">CLEAN AIR ↓ LOW</T>
  </g>
);
// a face covering drawn over a standing stickman's head (head centre = feet y - 334 * s)
const FaceGear: React.FC<{ x: number; y: number; s: number; kind: "rag" | "sponge" | "helmet" }> = ({ x, y, s, kind }) => (
  <g transform={`translate(${x} ${y - 334 * s}) scale(${s})`}>
    {kind === "rag" && <g><path d="M-58 18 Q 10 10 72 18 Q 74 50 54 68 Q 10 82 -38 66 Q -62 44 -58 18 Z" fill="#E4DCCB" {...O(6)} />
      <path d="M-58 26 Q -100 22 -118 42 M-58 34 Q -96 46 -104 70" fill="none" {...O(6)} />
      {[-20, 20].map((dx) => <path key={dx} d={`M${dx} 70 q -6 18 0 26 q 6 -8 0 -26`} fill="#9cc0d4" {...O(3)} />)}</g>}
    {kind === "sponge" && <g><path d="M-66 22 Q -30 16 -16 28 M68 26 Q 90 6 72 -24" fill="none" {...O(5)} />
      <ellipse cx={26} cy={36} rx={44} ry={30} fill="#E7C66B" {...O(6)} />
      {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={26 + (rnd(i) - 0.5) * 62} cy={36 + (rnd(i + 4) - 0.5) * 34} r={6} fill={INK} opacity={0.3} />)}</g>}
    {kind === "helmet" && <g><path d="M-96 96 Q -112 -96 0 -104 Q 112 -96 96 96 Z" fill="#9A938A" {...O(7)} />
      <circle cx={18} cy={-6} r={44} fill="#E8EEF0" {...O(6)} /><circle cx={18} cy={-6} r={30} fill="none" stroke={INK} strokeWidth={3} opacity={0.3} />
      <path d="M-90 40 Q -170 60 -160 150 Q -156 190 -200 210" fill="none" {...O(12)} /><path d="M-208 200 l -22 28 M-196 214 l -30 -2" {...O(5)} /></g>}
  </g>
);
const S5: ShotFn = ({ t }) => {
  const bob = (i: number) => Math.max(0, Math.sin(t * 0.5 + i * 2)) * 6; // coughing
  const R5: [number, "rag" | "sponge" | "helmet", string][] = [[220, "rag", "WET RAG"], [540, "sponge", "SPONGE"], [860, "helmet", "SMOKE HELMET"]];
  return (
  <g>
    <TunnelSide smoke={0} />
    <g transform={`translate(540 ${650 - 30 * (1 - ez(t / 8))}) scale(${popS(t, 1)})`}><rect x={-120} y={-56} width={240} height={112} rx={10} fill="#FBF8F1" {...O(6)} /><T x={0} y={26} size={76}>1916</T></g>
    <g opacity={0.9}><rect x={0} y={900} width={SW} height={240} fill={RED} opacity={0.18} />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${i * 42 - 80 + ((t * 1.5) % 42)} 1140 L ${i * 42 + 50 + ((t * 1.5) % 42)} 900`} stroke={RED} strokeWidth={4} opacity={0.35} />)}
      <T x={60} y={960} size={44} color={RED} anchor="start" outline={false}>GAS</T></g>
    {R5.map(([x, kind, label], i) => <g key={kind} transform={`translate(0 ${bob(i)})`}>
      <Stick trait="none" pose={P({ armR: [120, 70], armL: [-20, 30] })} expr="worried" id={`k5${i}`} x={x} y={1300} s={0.95} t={t} kit={kind === "helmet" ? { shirt: INK_BACK } : MINER} />
      <FaceGear x={x} y={1300} s={0.95} kind={kind} />
      <T x={x} y={1400} size={38} w={300}>{label}</T></g>)}
    <Stamp x={220} y={1000} s={0.9 * popS(t, 36)} /><Stamp x={540} y={1000} s={0.9 * popS(t, 52)} rot={8} /><Stamp x={860} y={990} s={0.9 * popS(t, 66)} rot={-4} />
  </g>
  );
};
const S6: ShotFn = ({ t }) => (
  <g>
    <g opacity={0.25} filter="url(#farBlur)">{[0, 1, 2, 3].map((i) => <rect key={i} x={120 + i * 220} y={560} width={160} height={260} fill="none" {...O(6)} />)}</g>
    <Ground y={1440} />
    <Table x={560} y={1180} w={440} />
    <HoodObj x={790} y={1080} s={0.7} rot={-8} />
    {[[640, 1170], [700, 1172]].map(([x, y], i) => <rect key={i} x={x} y={y - 20} width={40} height={20} fill={INK_BACK} {...O(3)} />)}
    <Stick trait="none" pose={lerpP(P({ lean: 2, tilt: 6, armR: [60, 60], armL: [-30, 100] }), P({ lean: -4, tilt: -14, armR: [140, 10], armL: [-30, 100] }), ez((t - 110) / 10))} expr={t > 110 ? "worried" : "determined"} id="m6" x={330} y={1442} s={1.45} t={t} kit={MORGAN} />
    <Paper x={800} y={700 - 900 * (1 - ez((t - 100) / 12))} w={330} h={240} rot={8}>
      <T x={0} y={-60} size={34}>SCHOOL REPORT</T><path d="M-130 -40 H 130" {...O(3)} />
      <T x={-120} y={10} size={30} anchor="start" w={600}>Grade 6</T><T x={-120} y={60} size={30} anchor="start" w={600}>Left school</T>
      <circle cx={100} cy={30} r={44} fill="none" stroke={RED} strokeWidth={7} /><T x={100} y={44} size={40} color={RED}>6</T>
    </Paper>
  </g>
);
// an elephant trunk growing out from under the tent edge (k = 0..1), curling up at the tip to sniff the air
const Trunk: React.FC<{ x: number; y: number; k: number; t: number; s?: number; seed?: number }> = ({ x, y, k, t, s = 1, seed = 0 }) => {
  const w = Math.sin(t * 0.12 + seed) * 12;
  const c: [number, number][] = [[0, 0], [110, 30], [190 + w, -60], [150 + w, -200]];
  const B = (q: number): [number, number] => { const m = 1 - q; return [0, 1].map((j) => m * m * m * c[0][j] + 3 * m * m * q * c[1][j] + 3 * m * q * q * c[2][j] + q * q * q * c[3][j]) as [number, number]; };
  const pts = Array.from({ length: 24 }).map((_, i) => B((i / 23) * k));
  const d = "M" + pts.map((p) => p.join(" ")).join(" L ");
  const tip = pts[pts.length - 1];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#9A938A" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
      {pts.filter((_, i) => i % 4 === 2).map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={9} fill="none" stroke={INK} strokeWidth={3} opacity={0.35} />)}
      {k > 0.6 && <g><circle cx={tip[0] + 4} cy={tip[1] - 6} r={6} fill={INK} /><circle cx={tip[0] - 8} cy={tip[1] + 2} r={5} fill={INK} /></g>}
    </g>
  );
};
const S7: ShotFn = ({ t }) => {
  const k1 = ez((t - 58) / 18), k2 = ez((t - 70) / 18);
  return (
  <g>
    <circle cx={900} cy={560} r={70} fill={AMBER} opacity={0.75} {...O(6)} />
    {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={900 + Math.cos(a) * 95} y1={560 + Math.sin(a) * 95} x2={900 + Math.cos(a) * 130} y2={560 + Math.sin(a) * 130} stroke={AMBER} strokeWidth={8} strokeLinecap="round" />; })}
    {[0, 1, 2].map((i) => <path key={i} d={`M${560 + i * 70} 760 q 14 -20 0 -40 q -14 -20 0 -40`} fill="none" {...O(4)} opacity={0.35} />)}
    <Ground y={1380} />
    <path d="M676 1382 Q 790 1170 904 1382 Z" fill={INK} opacity={0.9} />
    <Tent x={600} y={1382} w={760} h={720} lift={220 * ez((t - 40) / 16)} />
    {/* elephant shadows on the canvas */}
    {/* two elephants peek from the dark gap under the canvas */}
    {[[716, 1318, k1], [826, 1330, k2]].map(([ex, ey, k], i) => <g key={i} opacity={k}>{[0, 26].map((o) => <g key={o}><ellipse cx={ex + o} cy={ey} rx={10} ry={12} fill="#ffffff" /><circle cx={ex + o + 3} cy={ey + 2} r={5} fill={INK} /></g>)}</g>)}
    {k1 > 0 && <Trunk x={710} y={1370} k={k1} t={t} s={1.35} />}
    {k2 > 0 && <Trunk x={830} y={1374} k={k2} t={t} s={1.1} seed={2} />}
    {[0, 1, 2].map((i) => { const q = ((t - 92 + i * 9) % 28) / 28; return t > 92 && <g key={i} opacity={Math.sin(q * Math.PI) * 0.9}>
      <path d={`M${1080 - q * 90} ${1060 + i * 40} q -30 -16 -60 0 q -30 16 -60 0`} fill="none" stroke="#6aa6c9" strokeWidth={7} strokeLinecap="round" /></g>; })}
    <Stick trait="none" pose={P({ lean: -3, tilt: -10, armR: [120, 40], armL: [-20, 10] })} expr={t > 108 ? "happy" : "shocked"} id="m7" x={150} y={1384} s={1.1} t={t} kit={MORGAN} look={4} />
    <Bulb x={180} y={760} acc={RED} s={1.1 * popS(t, 110)} />
    <NearGrass x={1000} y={1940} s={1.2} flip />
  </g>
  );
};
const S8: ShotFn = ({ t }) => (
  <g>
    <Paper x={540} y={1000} w={940} h={1080} fill="#E9EEF0">
      {Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-470 + i * 63} -540 V 540`} stroke="#6f8fa6" strokeWidth={2} opacity={0.35} />)}
      {Array.from({ length: 17 }).map((_, i) => <path key={i} d={`M-470 ${-540 + i * 63} H 470`} stroke="#6f8fa6" strokeWidth={2} opacity={0.35} />)}
      <T x={0} y={-450} size={52}>SAFETY HOOD</T><T x={0} y={-395} size={32} w={600}>G. A. MORGAN · PATENT 1914</T>
    </Paper>
    <rect x={90} y={640} width={900} height={170} fill={RED} opacity={0.14} />
    <T x={130} y={700} size={36} color={RED} anchor="start">SMOKE UP HERE</T>
    <Stick trait="none" pose={P({ lean: 0, armR: [20, 10], armL: [-20, 10] })} expr="calm" id="m8" x={540} y={1400} s={1.35} t={t} kit={HOODED} />
    <path d="M330 1425 H 900" {...O(5)} />
    {[0, 1, 2].map((i) => <g key={i} opacity={ez((t - 75 - i * 5) / 6)}><path d={`M${330 - 40 + i * 14} ${1460 - i * 6} q 30 -40 60 -20`} fill="none" stroke="#3b88b5" strokeWidth={7} strokeLinecap="round" /></g>)}
    <g opacity={ez((t - 75) / 6)}><T x={250} y={1500} size={36} anchor="start" color="#2f6f95">CLEAN AIR IN</T></g>
    <g opacity={ez((t - 10) / 6)}><path d="M760 760 L 650 860" {...O(5)} /><T x={770} y={750} size={34} anchor="start">HOOD</T></g>
    <g opacity={ez((t - 45) / 6)}><path d="M200 1200 L 360 1280" {...O(5)} /><T x={110} y={1180} size={34} anchor="start">TUBE TO FLOOR</T></g>
    <g transform={`translate(${900 - 600 * cl(t / 90) + 600 * cl((t - 90) / 30)} ${1420 - 40 * Math.sin(t * 0.4)}) rotate(-35)`}><rect x={-12} y={-150} width={24} height={150} fill={AMBER} {...O(5)} /><path d="M-12 0 L 0 34 L 12 0 Z" fill={PAPER_D} {...O(5)} /></g>
  </g>
);
const S9: ShotFn = ({ t }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill={NIGHT} />
    <circle cx={840} cy={600} r={80} fill="#F4ECD6" /><circle cx={870} cy={580} r={74} fill={NIGHT} />
    {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={rnd(i) * SW} cy={480 + rnd(i + 30) * 500} r={3 + rnd(i) * 3} fill="#F4ECD6" opacity={0.7} />)}
    <rect x={0} y={1330} width={SW} height={SH - 1330} fill="#3A3631" /><path d={`M0 1330 H ${SW}`} stroke="#8a8276" strokeWidth={6} />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={i * 260 - 40} y={1430} width={130} height={14} fill="#8a8276" />)}
    {t > 40 && Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${20 + (i % 3) * 30 + ((t * 9 + i * 40) % 200)} ${1000 + i * 40} H ${180 + (i % 2) * 60 + ((t * 9 + i * 40) % 200)}`} stroke="#F4ECD6" strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
    <g transform={`translate(${-900 * (1 - ez((t - 36) / 22)) + (t > 58 ? (t - 58) * 1.5 : 0)} ${Math.sin(t * 1.3) * 3})`}>
    <Stick trait="none" pose={P({ lean: 8, armR: [70, 30], armL: [40, 50] })} expr="determined" id="m9" x={520} y={1290} s={0.95} t={t} kit={MORGAN_PJ} shadow={false} />
    <Stick trait="none" pose={P({ lean: 4, tilt: -6, armR: [150, 20], armL: [-20, 10] })} expr="shocked" id="f9" x={330} y={1290} s={0.9} t={t} kit={FRANK_PJ} shadow={false} />
    <Car x={560} y={1340} s={1.05} /></g>
    <g opacity={1 - ez((t - 40) / 8)}><g transform={`translate(${Math.sin(t * 2.2) * (t < 36 ? 6 : 0)} 0)`}><Phone x={210} y={700} s={0.9} /></g>
    <T x={210} y={900} size={44} color={RED}>RING!</T></g>
  </g>
);
const S10: ShotFn = ({ t }) => {
  // Morgan walks out of the smoking tunnel carrying a worker in his arms
  const wk: Pose = P({ lean: 0, tilt: 34, armL: [78, 8], armR: [86, 6], legL: [74, 14], legR: [84, 8] });
  return (
    <g>
      <rect x={0} y={480} width={SW} height={980} fill="#CFC5B1" />
      {Array.from({ length: 14 }).map((_, r) => Array.from({ length: 8 }).map((_, c) => <rect key={`${r}-${c}`} x={c * 150 - (r % 2) * 75} y={480 + r * 70} width={150} height={70} fill="none" stroke={INK} strokeWidth={3} opacity={0.18} />))}
      <path d="M30 1460 V 900 Q 30 660 270 660 Q 510 660 510 900 V 1460 Z" fill={NIGHT} {...O(8)} />
      <Smoke x={280} y={760} s={1.3} o={0.85} seed={51} />
      <Smoke x={560} y={600} s={0.9} o={0.5} seed={61} />
      <Smoke x={300} y={1200} s={1.0} o={0.55} seed={71} />
      <Ground y={1460} />
      <g transform={`translate(${-260 * (1 - ez(t / 90))} 0)`}>
      <Stick trait="none" pose={{ ...walkP(t, 10), lean: 8, tilt: -4, armR: [74, 40], armL: [58, 52] }} expr="determined" id="m10" x={620} y={1462} s={1.25} t={t} kit={HOODED} />
      <g transform="translate(700 1235) rotate(80)"><g transform="translate(0 150)"><Stick trait="none" pose={wk} expr="worried" id="w10" x={0} y={0} s={0.72} kit={{ hat: "miner", shirt: INK_BACK }} shadow={false} /></g></g></g>
      <NearGrass x={40} y={1940} s={1.3} />
    </g>
  );
};
const S11: ShotFn = ({ t }) => (
  <g>
    <g transform={`translate(540 1060) rotate(${-360 * (1 - ez(t / 14))}) scale(${0.2 + 0.8 * ez(t / 14)}) translate(-540 -1060)`}>
    <g transform="translate(0 120) scale(0.92) translate(43 0)"><Paper x={540} y={940} w={900} h={900} rot={-4}>
      <T x={0} y={-350} size={78} w={700}>THE DAILY NEWS</T>
      <path d="M-420 -320 H 420 M-420 -306 H 420" {...O(4)} />
      <T x={0} y={-270} size={30} w={600}>JULY 26, 1916 · CLEVELAND</T>
      <T x={0} y={-180} size={66}>TUNNEL HEROES</T><T x={0} y={-112} size={66}>HONORED!</T>
      <g transform="translate(0 110) scale(0.82)">{[["n1", "miner"], ["n2", "cap"], ["n3", "top"]].map(([id, h], k) => <Portrait key={id} x={-405 + k * 270} y={0} id={id} hat={h as Kit["hat"]} />)}<Portrait x={405} y={0} id="n4" empty /></g>
      {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M-420 ${260 + i * 34} H ${420 - (i % 2) * 120}`} {...O(4)} opacity={0.3} />)}
    </Paper></g></g>
    <Ground y={1600} />
    <Stick trait="none" pose={P({ lean: -2, tilt: -14, armR: [130, 30], armL: [-40, 60] })} expr={t > 70 ? "angry" : "worried"} id="m11" x={250} y={1640} s={0.95} t={t} kit={MORGAN} look={-2} />
  </g>
);
const S12: ShotFn = ({ t }) => (
  <g>
    <rect x={0} y={600} width={SW} height={780} fill="#5A3A3A" opacity={0.85} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${i * 130} 600 q 30 390 0 780`} fill="none" stroke={INK} strokeWidth={5} opacity={0.3} />)}
    <path d="M0 600 H 1080 V 670 Q 540 740 0 670 Z" fill={RED} {...O(6)} />
    <rect x={0} y={1300} width={SW} height={90} fill="#B79C72" {...O(7)} />
    {([[800, ez((t - 14) / 6) * (1 - ez((t - 62) / 8)) + ez((t - 134) / 8)], [330, ez((t - 70) / 8) * (1 - ez((t - 130) / 8))]] as [number, number][]).map(([sx, k], i) => <g key={i} opacity={k}>
      <path d={`M${sx - 50} 640 L ${sx - 190} 1305 L ${sx + 190} 1305 L ${sx + 50} 640 Z`} fill="#FFF3C4" opacity={0.28} /><ellipse cx={sx} cy={1305} rx={200} ry={34} fill="#FFF3C4" opacity={0.45} /></g>)}
    <g opacity={ez((t - 98) / 6)}><Paper x={630} y={770 - 200 * (1 - ez((t - 98) / 10))} w={440} h={110} rot={-3}><T x={0} y={20} size={52}>THE INVENTOR!</T></Paper></g>
    <Stick trait="none" pose={lerpP(P({ lean: 0, tilt: 0, armR: [140, 20], armL: [-140, -20] }), P({ lean: 34, tilt: 14, armR: [24, -112], armL: [-100, 14], legL: [-8, 0], legR: [8, 0] }), ez((t - 104) / 12))} expr="happy" id="a12" x={330} y={1300} s={1.2} t={t} kit={{ hat: "top", shirt: "#F3EEE2", bow: true }} />
    <Stick trait="none" pose={P({ lean: 0, tilt: t > 140 ? -10 : 0, armR: [40, 70], armL: [-20, 60] })} expr={t > 140 ? "sly" : "calm"} look={t > 140 ? 3 : -3} id="m12" x={800} y={1300} s={1.05} t={t} kit={{ stache: true, shirt: "#8C8478", skin: SKIN }} />
    <HoodObj x={905} y={1135} s={0.36} rot={0} />
    <g filter="url(#nearBlur)">{Array.from({ length: 7 }).map((_, i) => <g key={i}><circle cx={80 + i * 160} cy={1600 + (i % 2) * 30} r={100} fill={INK} /><rect x={-10 + i * 160} y={1640 + (i % 2) * 30} width={180} height={400} rx={60} fill={INK} /></g>)}</g>
  </g>
);
const S13: ShotFn = ({ t }) => (
  <g>
    <g opacity={0.25} filter="url(#farBlur)">{Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 160} y={700 - ((i * 61) % 200)} width={130} height={500 + ((i * 61) % 200)} fill="none" {...O(6)} />)}</g>
    <rect x={0} y={1200} width={SW} height={SH - 1200} fill="#8f887c" /><path d={`M0 1200 H ${SW}`} {...O(7)} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 200 + 20} y={1380} width={110} height={16} fill={PAPER} />)}
    <rect x={0} y={1560} width={SW} height={SH - 1560} fill={PAPER_D} /><path d={`M0 1560 H ${SW}`} {...O(7)} />
    <Signal1923 x={540} y={1210} s={0.72} on={ez((t - 50) / 6)} />
    <g transform={`translate(${250 - 260 * (1 - ez(t / 24))} 1380) scale(-1 1)`}><Car x={0} y={0} s={0.55} /></g>
    <g transform={`translate(${260 * (1 - ez(t / 24))} 0)`}><Wagon x={860} y={1390} s={0.6} />
    <Horse x={680} y={1390} s={0.66} rear={t > 24 && t < 60} /></g>
    {t > 24 && t < 70 && [[460, 1080], [620, 1060]].map(([x, y], i) => <g key={i}><T x={x} y={y} size={110} color={RED} outline>!</T></g>)}
    <Stick trait="none" pose={P({ armR: [125, 20], armL: [-20, 10] })} expr="determined" id="m13" x={170} y={1700} s={0.72} t={t} kit={MORGAN} />
  </g>
);
const S14: ShotFn = ({ t }) => (
  <g>
    <g opacity={0.22} filter="url(#farBlur)">{Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 160} y={760 - ((i * 61) % 220)} width={130} height={600 + ((i * 61) % 200)} fill="none" {...O(6)} />)}</g>
    <Ground y={1460} />
    <ModernLight x={720} y={1460} s={0.8} on={t > 18 ? "y" : "g"} />
    <Stick trait="scarf" pose={P({ lean: -6, tilt: -20 + Math.max(0, Math.sin((t - 60) * 0.25)) * 10 * (t > 60 && t < 110 ? 1 : 0), armR: t > 24 ? [112, 18] : [20, 10], armL: [-20, 10] })} expr={t > 24 ? "happy" : "calm"} id="s14" x={330} y={1462} s={1.3} t={t} look={4} />
    <NearGrass x={60} y={1960} s={1.2} />
  </g>
);

export const MORGAN_SHOTS: { fn: ShotFn; cap: string; say: string }[] = [
  { fn: S1, cap: "*BOOM*", say: "July 1916. A tunnel under Lake Erie just exploded." },
  { fn: S2, cap: "*2* TEAMS", say: "Two rescue teams went in after the workers." },
  { fn: S3, cap: "", say: "Most of them never came out." },
  { fn: S4, cap: "*HEAD* HEIGHT", say: "The killer was the gas. And it hangs right at head height." },
  { fn: S5, cap: "*NOBODY*", say: "In 1916, nobody had a mask that worked down there." },
  { fn: S6, cap: "GARRETT *MORGAN*", say: "Except one man: Garrett Morgan, a Cleveland inventor who left school after sixth grade." },
  { fn: S7, cap: "*ELEPHANTS*", say: "Years earlier, he'd watched circus elephants poke their trunks under the tent for fresh air." },
  { fn: S8, cap: "THE *HOOD*", say: "So he built a hood with a long tube hanging near the floor, where the clean air is." },
  { fn: S9, cap: "*PAJAMAS*", say: "The police called him. He grabbed his brother and drove there in his pajamas." },
  { fn: S10, cap: "*ALIVE*", say: "He walked into the smoke… and carried men out alive." },
  { fn: S11, cap: "*NOT* HIM", say: "The next day, the newspapers praised everyone else. Not him." },
  { fn: S12, cap: "", say: "Because he was Black, he'd sold his hood by hiring a white actor to play the inventor, while he pretended to be the assistant." },
  { fn: S13, cap: "*STOP*", say: "So he invented again: a traffic signal that stopped everyone before it changed." },
  { fn: S14, cap: "*YELLOW*", say: "That pause between stop and go? It's the job your yellow light does today." },
];

// caption: 2-4 words in the upper-middle safe zone; *word* = accent colour
export const ShortCaption: React.FC<{ cap: string; accent?: string }> = ({ cap, accent = RED }) => {
  if (!cap) return null;
  const parts = cap.split(" ");
  return (
    <text x={SW / 2} y={430} fontFamily={fontFamily} fontWeight={700} fontSize={Math.min(118, 940 / (cap.replace(/\*/g, "").length * 0.64))} textAnchor="middle" stroke={INK} strokeWidth={17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>
      {parts.map((p, i) => <tspan key={i} fill={p.startsWith("*") ? (p.includes("YELLOW") ? AMBER : accent) : PAPER}>{p.replace(/\*/g, "")}{i < parts.length - 1 ? " " : ""}</tspan>)}
    </text>
  );
};

export const MorganShot: React.FC<{ i: number; t: number; guides?: boolean }> = ({ i, t, guides }) => {
  const s = MORGAN_SHOTS[i];
  const F = s.fn;
  return (
    <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
      <PaperBg w={SW} h={SH} />
      <F t={t} d={200} />
      <rect width={SW} height={SH} fill="url(#vign)" />
      <ShortCaption cap={s.cap} />
      {guides && <g fill="none" stroke="#1F8A8A" strokeWidth={4} strokeDasharray="14 10" opacity={0.8}>
        <rect x={0} y={0} width={SW} height={260} /><rect x={0} y={1500} width={SW} height={420} /><rect x={950} y={900} width={130} height={600} />
      </g>}
      <text x={24} y={SH - 24} fontFamily={fontFamily} fontWeight={700} fontSize={28} fill={INK} opacity={0.5}>#{i + 1}</text>
    </svg>
  );
};
export { PAPER };
