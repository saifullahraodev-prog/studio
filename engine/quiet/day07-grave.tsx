// Day 7 ("GLOVES") v2 flashback (owner 2026-12-18): the bike/gloves story is replaced by ONE scene: the grown fighter
// stands at his father's grave at night in the rain, crying, the red gloves hanging from his hand, and promises
// "I'll win it for you, Dad." The stone reads DAD / Just don't stay down (sets up Dad's remembered line in the ring).
// 6.05 s so the song (non-stop from its 0:14) keeps the comeback punches on its beats and the drop lands as he wakes.
// Light: one cold cemetery lamp up left (the rain rig), wet ground glints, cold rim + bloom on the figure.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BOLD, Bubble, Past, rng, W, H } from "./kit";
import { Stick } from "./day01-cast";
import { Rain } from "./day01-sets2";
import { Floor, Vignette, ink } from "./day01-sets";
import { LampPost } from "./day07-sets";
import { GlovePair } from "./day07-props";
import { HERO7 } from "./day07-cast";
import { RainLight, Rim } from "./day07-light";
import { WallCastShadow } from "./lighting";

type P = [number, number]; type Arm = [P, P];
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const sm = (v: number) => { const c = c01(v); return c * c * (3 - 2 * c); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const F_GRAVE = 1560;
export const GRAVE_X = 730, HERO_GX = 400;
const HOODED = { ...HERO7, top: "#4a4f55", bottom: "#2a2e33", shoe: "#3a3f45" };
const STAND = { F: [[10, -106], [16, 0]] as Arm, B: [[-8, -106], [-14, 0]] as Arm, off: 0 };

/** Night cemetery in the rain: dark sky, far rows of stones, a bare tree, iron fence, wet grass, the lamp. */
export const SetGrave: React.FC<{ f?: number; id?: string }> = ({ f = 0, id = "gv" }) => {
  const F = F_GRAVE, r = rng(77);
  const far = Array.from({ length: 14 }, (_, i) => ({ x: 20 + i * 78 + r() * 30, h: 50 + r() * 40, w: 34 + r() * 16, cross: r() < 0.3 }));
  const mid = Array.from({ length: 6 }, (_, i) => ({ x: 60 + i * 190 + r() * 40, h: 110 + r() * 50, w: 70 + r() * 24 }));
  return (
    <g>
      <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#14181d" /><stop offset={0.62} stopColor="#2e353d" /><stop offset={1} stopColor="#3a424a" /></linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}sk)`} />
      {/* low cloud bands */}
      <g opacity={0.35}>{[[-100, 420, 700], [500, 560, 800], [-200, 760, 900]].map(([x, y, w], i) => <ellipse key={i} cx={x + w / 2 + Math.sin(f * 0.01 + i) * 20} cy={y} rx={w / 2} ry={60} fill="#46505a" />)}</g>
      {/* far hill + far stones */}
      <path d={`M-20,1290 Q300,1200 620,1250 Q860,1290 1100,1230 L1100,${F} L-20,${F} Z`} fill="#30373e" />
      {far.map((s, i) => s.cross
        ? <g key={i} fill="#262c32"><rect x={s.x + s.w / 2 - 5} y={1262 - s.h} width={10} height={s.h} /><rect x={s.x + s.w / 2 - 18} y={1262 - s.h + 14} width={36} height={9} /></g>
        : <path key={i} d={`M${s.x},1262 L${s.x},${1262 - s.h + 14} Q${s.x + s.w / 2},${1262 - s.h - 10} ${s.x + s.w},${1262 - s.h + 14} L${s.x + s.w},1262 Z`} fill="#262c32" />)}
      {/* bare tree, right */}
      <g stroke="#1d2227" strokeLinecap="round" fill="none">
        <path d="M1000,1400 C990,1200 1010,1050 980,900" strokeWidth={34} />
        <path d="M985,1010 C930,950 880,930 820,880 M992,960 C1040,900 1060,860 1090,800 M982,920 C960,840 940,800 930,730 M860,905 C840,870 830,850 800,830" strokeWidth={12} />
        <path d="M930,735 C925,700 915,690 900,670 M1060,860 C1080,840 1095,830 1110,820 M820,880 C800,875 790,870 770,862" strokeWidth={6} />
      </g>
      {/* mid row of stones */}
      {mid.filter((s) => Math.abs(s.x - GRAVE_X) > 160 && Math.abs(s.x - HERO_GX) > 120).map((s, i) => (
        <path key={i} d={`M${s.x},1400 L${s.x},${1400 - s.h + 24} Q${s.x + s.w / 2},${1400 - s.h - 14} ${s.x + s.w},${1400 - s.h + 24} L${s.x + s.w},1400 Z`} fill="#3d444b" {...ink(3)} />))}
      {/* low iron fence */}
      <g stroke="#1d2227" strokeWidth={5}>{Array.from({ length: 28 }).map((_, i) => <line key={i} x1={i * 40} y1={1420} x2={i * 40} y2={1352} />)}<line x1={0} y1={1366} x2={W} y2={1366} /><line x1={0} y1={1406} x2={W} y2={1406} /></g>
      {/* wet grass ground */}
      <path d={`M-20,1400 L1100,1400 L1100,${H} L-20,${H} Z`} fill="#3a4046" />
      <Floor id={id} F={F} vp={[540, 1250]} c1="#40474d" c2="#353b41" seam="#2e3439" n={6} />
      {Array.from({ length: 40 }).map((_, i) => { const q = rng(i * 11 + 4); const x = q() * W, y = 1410 + q() * 480; return <path key={i} d={`M${x},${y} l-4,-14 M${x + 6},${y} l3,-12 M${x + 12},${y} l-2,-10`} stroke="#2a3035" strokeWidth={3} />; })}
      {/* puddles catching the lamp */}
      {[[230, 1640, 120], [620, 1720, 170], [900, 1620, 90]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.14} fill="#262c32" /><ellipse cx={x - w * 0.3} cy={y - 2} rx={w * 0.35} ry={w * 0.04} fill="#bcd4ff" opacity={0.35} /></g>)}
      <LampPost x={80} F={F} />
      <Vignette id={id} v={0.55} />
    </g>
  );
};

/** Dad's headstone + the grave mound. ~0.75 x 1.1 m (real scale). */
export const Headstone: React.FC<{ x?: number; F?: number }> = ({ x = GRAVE_X, F = F_GRAVE }) => {
  const w = 236, h = 300, y0 = F - h;
  return (
    <g>
      <ellipse cx={x + 30} cy={F + 18} rx={230} ry={34} fill="#2a2420" />
      <path d={`M${x - 190},${F + 20} Q${x + 30},${F - 40} ${x + 250},${F + 20} Z`} fill="#3b332c" {...ink(4)} />
      <rect x={x - w / 2 - 14} y={F - 18} width={w + 28} height={24} fill="#5c6268" {...ink(4)} />
      <path d={`M${x - w / 2},${F - 18} L${x - w / 2},${y0 + 70} Q${x - w / 2},${y0} ${x},${y0} Q${x + w / 2},${y0} ${x + w / 2},${y0 + 70} L${x + w / 2},${F - 18} Z`} fill="#7a8086" {...ink(5)} />
      <path d={`M${x - w / 2 + 14},${F - 30} L${x - w / 2 + 14},${y0 + 76} Q${x - w / 2 + 14},${y0 + 14} ${x},${y0 + 14}`} fill="none" stroke="#9aa0a6" strokeWidth={4} opacity={0.6} />
      {/* engraved: dark letter + a light lower edge */}
      {[["DAD", y0 + 118, 64, 8], ["Just don't", y0 + 182, 29, 0], ["stay down.", y0 + 220, 29, 0]].map(([s, y, fs, ls], i) => (
        <g key={i} fontFamily={BOLD} fontWeight={800} fontSize={fs as number} textAnchor="middle" letterSpacing={ls as number}>
          <text x={x} y={(y as number) + 2} fill="#a9aeb3" opacity={0.7}>{s}</text>
          <text x={x} y={y as number} fill="#3a3f45">{s}</text>
        </g>))}
    </g>
  );
};

export const GRAVE_FRAMES = 363;                     // 6.05 s (beat-matched, see header)
export const Day07Grave: React.FC = () => {
  const n = useCurrentFrame(), t = n / 60, f = n / 2;
  const look = sm((t - 2.6) / 0.8);                  // lifts his head toward the stone as he speaks
  const sob = Math.max(0, Math.sin(t * 5.0)) ** 3 * (1 - 0.6 * look);
  const tear = (t * 0.45) % 1;
  const armB: Arm = [[-6, -300], [-2, -222]];
  const hand: P = [22, -226];
  const armF: Arm = [[12, -300], hand];
  const s = 1;
  const Hero = () => <Stick x={HERO_GX} y={F_GRAVE} s={s} look={HOODED} hood eye={look > 0.5 ? "soft" : "down"} brow={1} tear={tear} tilt={lerp(22, 6, look) + 3 * sob}
    lean={lerp(6, 2, look) + 2 * sob} legsCustom={STAND} armF={armF} armB={armB} />;
  // the gloves hang from his front hand by their laces (world point of the hand; lean ~ rotate about the hip)
  const lean = (lerp(6, 2, look) + 2 * sob) * Math.PI / 180, hip: P = [0, -214];
  const hx = hip[0] + (hand[0] - hip[0]) * Math.cos(lean) - (hand[1] - hip[1]) * Math.sin(lean);
  const hy = hip[1] + (hand[0] - hip[0]) * Math.sin(lean) + (hand[1] - hip[1]) * Math.cos(lean);
  const gloves = <GlovePair x={HERO_GX + hx * s} y={F_GRAVE + hy * s} s={0.8} sway={Math.sin(t * 1.3) * 4} />;
  const push = 1 + 0.2 * sm(t / 6.05);
  const cx = 560, cy = 1300;
  const fromWhite = 1 - sm(t / 0.9), toDark = sm((t - 5.7) / 0.35);
  return (
    <AbsoluteFill style={{ background: "#0e0f12" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <g transform={`translate(${cx * (1 - push)} ${cy * (1 - push)}) scale(${push})`}>
          <Past id="gv"><SetGrave f={f} />
            {/* the shared helper shears toward the light; mirror the light so his shadow falls away from the lamp (to the right) */}
            <WallCastShadow id="gvh" render={Hero} light={[2 * HERO_GX - 152, 712]} anchor={[HERO_GX, F_GRAVE]} mode="floor" distance={0} opacity={0.4} blur={6} />
            <Headstone />
            <Rim rig="rain" id="gvr" x={HERO_GX}><Hero /></Rim>
            <Rain f={f} G={F_GRAVE} n={230} o={0.42} />
            <RainLight f={f} /></Past>
          {gloves}
        </g>
        <Say t={t} t0={1.1} x={40} y={600} w={430} lines={["I'll win it", "for you, Dad."]} tail={[380, 1010]} />
        {fromWhite > 0 && <rect width={W} height={H} fill="#ffffff" opacity={fromWhite} />}
        {toDark > 0 && <rect width={W} height={H} fill="#0b0c10" opacity={toDark} />}
      </svg>
    </AbsoluteFill>
  );
};
const Say: React.FC<{ t: number; t0: number; x: number; y: number; w: number; lines: string[]; tail: P }> = ({ t, t0, x, y, w, lines, tail }) => {
  const k = sm((t - t0) / 0.22); if (k <= 0) return null;
  const sc = 0.86 + 0.14 * k;
  return <g opacity={k} transform={`translate(${tail[0] * (1 - sc)} ${tail[1] * (1 - sc)}) scale(${sc})`}><Bubble x={x} y={y} w={w} lines={lines} tail={tail} fs={48} /></g>;
};
