// Day 4 hook, SIDE VIEW (owner 2026-12-14: "coming from the front is looking bad, change the view;
// make the running like running"). The road runs left -> right across the screen; depth goes up the screen
// (far barrier + crowd at y 1230, the runner's lane at y 1510, near barrier at the bottom).
// Layers scroll with parallax when the camera tracks him. Three shots inside the one hook scene:
//   A  0-95    tracking shot: he runs, the crowd streams past behind him
//   B  95-232  the two spectators at the barrier; he flashes past; "LOOK AT HIM GO." / "SOME PEOPLE ARE JUST BORN FAST."
//   C  232-275 the finish: he runs in, everything freezes one stride before the tape (f 258), white flash at the drop
import React from "react";
import { BOLD, MONO, rng } from "./kit";
import { INKC, Vignette, ink } from "./day01-sets";
import { Stick } from "./day01-cast";
import { Bubble } from "./day01";
import { useClip, win, clamp01, la } from "./people";
import { RUN_STRIDE, Runner, SPEC_A, SPEC_B, runCycle } from "./day04-cast";
import { BLUE } from "./day04-sets";
import { LifeCtx, antic, sp } from "./motion";

type Pt = [number, number];
type Arm = [Pt, Pt];
type Cam = { cx: number; cy: number; z: number };
const GF = 1232, GM = 1510, GN = 1800;          // ground lines: far barrier, runner lane, near barrier
const RS = 1.3;                                  // runner scale in his lane
/** Layer transform with parallax: par < 1 is farther (moves slower), par > 1 nearer. At cx = 540 every layer lines up. */
const layer = (c: Cam, par: number) => `translate(540 960) scale(${c.z}) translate(${-c.cx + (1 - par) * (c.cx - 540)} ${-c.cy})`;
const centre = (c: Cam, par: number) => par * c.cx + (1 - par) * 540;     // layer x at screen centre
const span = (c: Cam) => 700 / c.z;                                       // half-width to draw (with margin)

/* ---------- world pieces (each tiles along x, so the camera can travel any distance) ---------- */
const tiles = (c: Cam, par: number, T: number) => {
  const m = centre(c, par), h = span(c);
  const a = Math.floor((m - h) / T) - 1, b = Math.floor((m + h) / T) + 1;
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
};
const Skyline: React.FC<{ c: Cam }> = ({ c }) => (
  <g transform={layer(c, 0.2)}>
    {tiles(c, 0.2, 900).map((n) => {
      const r = rng(1000 + n * 7);
      return <g key={n}>{Array.from({ length: 5 }).map((_, i) => {
        const x = n * 900 + i * 180 + r() * 40, w = 120 + r() * 90, top = 380 + r() * 420, col = r() > 0.5 ? "#8a939b" : "#7f8890";
        return (
          <g key={i}>
            <rect x={x} y={top} width={w} height={GF - top} fill={col} />
            {Array.from({ length: Math.floor((GF - top - 120) / 70) }).map((_, k) => <rect key={k} x={x + 18} y={top + 30 + k * 70} width={w - 36} height={22} fill="#9ea7af" opacity={0.6} />)}
          </g>
        );
      })}</g>;
    })}
  </g>
);
/** A crowd silhouette (gray, simple) standing behind the far barrier. */
const Fan: React.FC<{ x: number; y: number; s: number; col: string; head: string; cheer: number; f: number; ph: number }> = ({ x, y, s, col, head, cheer, f, ph }) => {
  const wave = Math.sin(f * 0.35 + ph) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cheer > 0.55 && <path d={`M-26,-250 L${-50 + wave * 0.6},-370`} stroke={col} strokeWidth={20} strokeLinecap="round" />}
      {cheer > 0.8 && <path d={`M26,-250 L${50 - wave * 0.6},-372`} stroke={col} strokeWidth={20} strokeLinecap="round" />}
      <rect x={-34} y={-290} width={68} height={290} rx={28} fill={col} {...ink(4)} />
      <circle cx={0} cy={-326} r={38} fill={head} {...ink(4)} />
    </g>
  );
};
const FarSide: React.FC<{ c: Cam; f: number; gap?: [number, number] }> = ({ c, f, gap }) => (
  <g transform={layer(c, 0.77)}>
    <rect x={centre(c, 0.77) - 2000} y={1080} width={4000} height={GF - 1080 + 4} fill="#8d939a" />
    {tiles(c, 0.77, 700).map((n) => {
      const r = rng(500 + n * 13);
      return <g key={n}>{Array.from({ length: 9 }).map((_, i) => {
        const x = n * 700 + i * 78 + r() * 24, s = 1.05 + r() * 0.22, dy = r() * 14, cc = r(), ch = r();
        if (gap && x > gap[0] && x < gap[1]) return null;
        return <Fan key={i} x={x} y={GF - 26 - dy} s={s} col={cc > 0.5 ? "#5c6268" : "#4f555b"} head={cc > 0.7 ? "#9aa0a6" : "#868c92"} cheer={ch} f={f} ph={i * 1.7 + n} />;
      })}</g>;
    })}
  </g>
);
const Barrier: React.FC<{ c: Cam; par: number; y: number; h: number; k: number }> = ({ c, par, y, h, k }) => {
  const m = centre(c, par), hw = span(c) * 1.4;
  const x0 = Math.floor((m - hw) / (120 * k)) * 120 * k;
  const posts = Array.from({ length: Math.ceil((2 * hw) / (120 * k)) + 2 }, (_, i) => x0 + i * 120 * k);
  return (
    <g transform={layer(c, par)}>
      {posts.map((x, i) => <line key={i} x1={x} y1={y - 6} x2={x} y2={y - h} stroke="#9aa0a6" strokeWidth={7 * k} />)}
      {[h, h * 0.18].map((hh, i) => <g key={i}><line x1={m - hw} y1={y - hh} x2={m + hw} y2={y - hh} stroke={INKC} strokeWidth={15 * k} /><line x1={m - hw} y1={y - hh} x2={m + hw} y2={y - hh} stroke="#b4b9be" strokeWidth={9 * k} /></g>)}
    </g>
  );
};
const Road: React.FC<{ c: Cam }> = ({ c }) => {
  const m = centre(c, 1);
  const dash = (par: number, y: number, L: number, G: number, w: number) => {
    const mm = centre(c, par), hw = span(c) * 1.4, x0 = Math.floor((mm - hw) / (L + G)) * (L + G);
    return (
      <g transform={layer(c, par)}>
        {Array.from({ length: Math.ceil((2 * hw) / (L + G)) + 2 }, (_, i) => <rect key={i} x={x0 + i * (L + G)} y={y} width={L} height={w} rx={w / 2} fill="#d8dcdf" opacity={0.7} />)}
      </g>
    );
  };
  return (
    <g>
      <g transform={layer(c, 1)}>
        <rect x={m - 2000} y={GF} width={4000} height={GN - GF + 10} fill="#4a5057" />
        <rect x={m - 2000} y={GF - 4} width={4000} height={10} fill="#b4b9be" />
      </g>
      {dash(0.9, 1384, 80, 110, 8)}
      {dash(1.12, 1668, 110, 140, 12)}
    </g>
  );
};
const NearSide: React.FC<{ c: Cam }> = ({ c }) => (
  <g>
    <g transform={layer(c, 1.24)}><rect x={centre(c, 1.24) - 2000} y={GN} width={4000} height={600} fill="#7a8086" /><rect x={centre(c, 1.24) - 2000} y={GN - 6} width={4000} height={12} fill="#b4b9be" /></g>
    <Barrier c={c} par={1.26} y={GN + 150} h={120} k={1.6} />
  </g>
);

/* ---------- the finish gantry, drawn at an angle so FINISH reads (near post bottom-left, far post up-right) ---------- */
const NEAR: Pt = [620, GN - 10], FAR: Pt = [928, GF + 4];
const KN = 1.6, KF = 1.0;
const TAPE_N: Pt = [NEAR[0], NEAR[1] - 320 * KN], TAPE_F: Pt = [FAR[0], FAR[1] - 320 * KF];
const GantryBack: React.FC<{ c: Cam }> = ({ c }) => (
  <g transform={layer(c, 1)}>
    {/* finish line across the road */}
    {Array.from({ length: 14 }).map((_, i) => { const t0 = i / 14, t1 = (i + 1) / 14; const p = (t: number, d: number): string => `${NEAR[0] + (FAR[0] - NEAR[0]) * t + d},${NEAR[1] + (FAR[1] - NEAR[1]) * t}`; return <polygon key={i} points={`${p(t0, -22)} ${p(t0, 22)} ${p(t1, 22)} ${p(t1, -22)}`} fill={i % 2 ? INKC : "#f2f4f6"} opacity={0.9} />; })}
    <rect x={FAR[0] - 12} y={FAR[1] - 700 * KF} width={24} height={700 * KF} fill="#3a4047" {...ink(4)} />
  </g>
);
const GantryFront: React.FC<{ c: Cam; clock: string }> = ({ c, clock }) => {
  const nt = NEAR[1] - 700 * KN, nb = NEAR[1] - 560 * KN, ft = FAR[1] - 700 * KF, fb = FAR[1] - 560 * KF;
  const dx = FAR[0] - NEAR[0];
  return (
    <g transform={layer(c, 1)}>
      <polygon points={`${NEAR[0]},${nt} ${FAR[0]},${ft} ${FAR[0]},${fb} ${NEAR[0]},${nb}`} fill="#2a2f34" {...ink(5)} />
      <g transform={`matrix(1 ${(((ft + fb) - (nt + nb)) / 2) / dx} 0 ${0.62} ${NEAR[0]} ${(nt + nb) / 2})`}>
        <text x={dx / 2} y={22} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={62} letterSpacing={6} fill="#f2f4f6">FINISH</text>
      </g>
      <rect x={NEAR[0] - 15} y={nt} width={30} height={NEAR[1] - nt} fill="#3a4047" {...ink(5)} />
      <rect x={NEAR[0] - 230} y={nt + 70} width={200} height={84} rx={8} fill="#16191c" {...ink(4)} />
      <line x1={NEAR[0] - 30} y1={nt + 112} x2={NEAR[0] - 15} y2={nt + 112} stroke={INKC} strokeWidth={8} />
      <text x={NEAR[0] - 130} y={nt + 128} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={46} fill="#e8ecf0">{clock}</text>
    </g>
  );
};
const Tape: React.FC<{ c: Cam }> = ({ c }) => (
  <g transform={layer(c, 1)}>
    <line x1={TAPE_N[0]} y1={TAPE_N[1]} x2={TAPE_F[0]} y2={TAPE_F[1]} stroke={INKC} strokeWidth={14} strokeLinecap="round" />
    <line x1={TAPE_N[0]} y1={TAPE_N[1]} x2={TAPE_F[0]} y2={TAPE_F[1]} stroke={BLUE} strokeWidth={8} strokeLinecap="round" />
  </g>
);

/* ---------- the runner ---------- */
const RunnerAt: React.FC<{ c: Cam; x: number; t: number }> = ({ c, x, t }) => {
  const r = runCycle(t);
  return (
    <g transform={layer(c, 1)}>
      <Runner build={4} x={x} y={GM} s={RS} footRoll legsCustom={r.legs} armF={r.armF} armB={r.armB} lean={r.lean} brow={-1} bib="1095" />
    </g>
  );
};
const phaseAt = (x: number, x0 = 0, t0 = 0) => t0 + (x - x0) / (RUN_STRIDE * RS);

/* ---------- the spectators (shot B) ---------- */
const CAM_B: Cam = { cx: -3000, cy: 990, z: 1.55 };
const AX = centre(CAM_B, 0.77) - 120, BX = centre(CAM_B, 0.77) + 112, SG = GF - 18;
const mouth = (x: number, flip = false): Pt => [x + (flip ? -50 : 50), SG - 425];
const POINT: Arm = [[46, -380], [118, -404]];
const REST_F: Arm = [[6, -290], [8, -212]];
const CROSS = { armF: [[30, -296], [-14, -318]] as Arm, armB: [[-26, -298], [22, -326]] as Arm };
const PopS: React.FC<{ f: number; a: number; b: number; c: number; d: number; cx: number; cy: number; children: React.ReactNode }> = ({ f, a, b, c, d, cx, cy, children }) => {
  const o = clamp01(win(f, a, b) * 1.4) * (1 - win(f, c, d)), sc = (0.86 + 0.14 * sp(f, a, b)) * (1 - 0.06 * win(f, c, d));
  return o <= 0 ? null : <g opacity={o} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>{children}</g>;
};

/* ---------- the hook ---------- */
export const HOOK_FREEZE = 258;
const clockAt = (f: number) => `2:58:${String(Math.min(59, 30 + Math.floor(f / 30))).padStart(2, "0")}`;
export const HookSide: React.FC = () => {
  const { f } = useClip();
  const rect = <rect x={-10} y={-10} width={1100} height={1940} fill="url(#hkSky)" />;
  const sky = <defs><linearGradient id="hkSky" x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#8796a6" /><stop offset={0.6} stopColor="#c9d0d6" /><stop offset={1} stopColor="#dfe3e6" /></linearGradient></defs>;

  if (f < 95) {
    // A: tracking shot. He holds left of centre, the world streams past.
    const x = -9000 + 44 * f;
    const c: Cam = { cx: x + 150, cy: 1170, z: 1.45 };
    return (
      <g>{sky}{rect}
        <Skyline c={c} /><FarSide c={c} f={f} /><Barrier c={c} par={0.77} y={GF} h={235} k={1} /><Road c={c} />
        <RunnerAt c={c} x={x} t={phaseAt(x)} />
        <NearSide c={c} />
        <Vignette id="hkA" v={0.35} />
      </g>
    );
  }
  if (f < 232) {
    // B: static on the two spectators. He flashes past in front of them (~f 101-116); A turns to watch him go.
    const c = CAM_B;
    const x = c.cx + 44 * (f - 108);
    const turned = f >= 112;
    const point = antic(f, 116, 128) * (1 - sp(f, 214, 228));
    const look = sp(f, 104, 112);
    return (
      <g>{sky}{rect}
        <Skyline c={c} /><FarSide c={c} f={f} gap={[AX - 90, BX + 90]} />
        <g transform={layer(c, 0.77)}>
          {turned
            ? <Stick x={AX} y={SG} s={1} look={SPEC_A} eye="open" tilt={-4} armF={la(REST_F, POINT, point)} />
            : <Stick x={AX} y={SG} s={1} look={SPEC_A} flip eye={look > 0.5 ? "wide" : "open"} tilt={-4 - 6 * look} />}
          <Stick x={BX} y={SG} s={1} look={SPEC_B} eye="soft" tilt={-6 * sp(f, 160, 176) + 4 * look * (1 - sp(f, 116, 130))} {...CROSS} />
        </g>
        <Barrier c={c} par={0.77} y={GF} h={235} k={1} /><Road c={c} />
        {x > c.cx - 500 && x < c.cx + 500 && <RunnerAt c={c} x={x} t={phaseAt(x)} />}
        <NearSide c={c} />
        <g transform={layer(c, 0.77)}>
          <PopS f={f} a={118} b={128} c={160} d={168} cx={AX - 40} cy={600}>
            <Bubble x={AX - 250} y={520} w={300} lines={["LOOK AT", "HIM GO."]} tail={mouth(AX)} fs={30} />
          </PopS>
          <PopS f={f} a={168} b={178} c={218} d={228} cx={BX + 60} cy={640}>
            <Bubble x={BX - 160} y={560} w={420} lines={["SOME PEOPLE ARE", "JUST BORN FAST."]} tail={mouth(BX)} fs={30} />
          </PopS>
        </g>
        <Vignette id="hkB" v={0.35} />
      </g>
    );
  }
  // C: the finish. He runs in; at f 258 the whole frame freezes one stride before the tape.
  const ff = Math.min(f, HOOK_FREEZE);
  const XS = 400;                                  // his x at the freeze: one stride before the near post and the tape
  const x = XS - 16 * (HOOK_FREEZE - ff);           // slow-motion run-in (the song goes quiet here)
  const push = sp(ff, 236, HOOK_FREEZE);
  const c: Cam = { cx: 560, cy: 1170 - 10 * push, z: 1.12 + 0.24 * push };
  return (
    <LifeCtx.Provider value={{ on: true, f: ff }}>
      <g>{sky}{rect}
        <Skyline c={c} /><FarSide c={c} f={ff} /><Barrier c={c} par={0.77} y={GF} h={235} k={1} /><Road c={c} />
        <GantryBack c={c} />
        <Tape c={c} />
        <RunnerAt c={c} x={x} t={phaseAt(x, XS, 0.4)} />
        <GantryFront c={c} clock={clockAt(ff)} />
        <NearSide c={c} />
        <Vignette id="hkC" v={0.35} />
      </g>
    </LifeCtx.Provider>
  );
};

/* ---------- the end (NOW · DAY 1,095): the freeze from the hook releases ----------
   He takes the last stride, breaks the tape (~0.4 s), slows to a stop with both arms up, head back, eyes shut.
   The camera eases wider and follows; the two spectators from the hook are at the barrier ahead: B uncrosses
   his arms and claps, A claps too. The finish clock keeps running from the hook's frozen time. */
const STAND_L = { B: [[-8, -106], [-14, 0]] as Pt[], F: [[8, -106], [14, 0]] as Pt[], off: 0 };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mixP = (a: Pt, b: Pt, k: number): Pt => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const vEnd = (t: number) => t < 8 ? mix(16, 34, t / 8) : t < 14 ? 34 : 34 * Math.pow(1 - clamp01((t - 14) / 32), 1.6);
const endX = (f: number) => { let x = 400; for (let t = 0; t < f; t += 0.5) x += vEnd(t) * 0.5; return x; };
const X_STOP = endX(90), BREAK_X = 740;
const BREAK_F = (() => { for (let t = 0; t < 90; t += 0.5) if (endX(t) >= BREAK_X) return t; return 90; })();
const CAM_END: Cam = { cx: X_STOP + 40, cy: 1150, z: 1.3 };
const EAX = centre(CAM_END, 0.77) + 190, EBX = centre(CAM_END, 0.77) + 320;
const UP_F: Arm = [[56, -424], [100, -496]], UP_B: Arm = [[-40, -432], [-62, -508]];
const CLAPA = (k: number): { armF: Arm; armB: Arm } => ({ armF: [[40, -300], [52 - 8 * k, -360]], armB: [[30, -302], [58 + 8 * k, -364]] });
export const EndSide: React.FC = () => {
  const { f } = useClip();
  const rect = <rect x={-10} y={-10} width={1100} height={1940} fill="url(#enSky)" />;
  const sky = <defs><linearGradient id="enSky" x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#8796a6" /><stop offset={0.6} stopColor="#c9d0d6" /><stop offset={1} stopColor="#dfe3e6" /></linearGradient></defs>;
  const x = endX(f);
  const r = runCycle(phaseAt(x, 400, 0.4));
  const stand = sp(f, 38, 52), up = clamp01(antic(f, 36, 48, 0.15));
  const legs = { B: [mixP(r.legs.B[0], STAND_L.B[0], stand), mixP(r.legs.B[1], STAND_L.B[1], stand)] as [Pt, Pt], F: [mixP(r.legs.F[0], STAND_L.F[0], stand), mixP(r.legs.F[1], STAND_L.F[1], stand)] as [Pt, Pt], off: mix(r.legs.off, 0, stand) };
  const k = sp(f, 10, 54);
  const c: Cam = { cx: Math.max(560, mix(560, CAM_END.cx, k), Math.min(x - 40, CAM_END.cx)), cy: mix(1160, CAM_END.cy, k), z: mix(1.36, CAM_END.z, k) };
  const fall = clamp01((f - BREAK_F) / 18), tip: Pt = [776, 1095];
  const nTip = mixP([tip[0] + 20, tip[1]], [NEAR[0] + 70, NEAR[1] - 140], fall), fTip = mixP([tip[0] + 30, tip[1] - 8], [FAR[0] - 20, FAR[1] - 70], fall);
  const tape = (a: Pt, b: Pt) => <path d={`M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 + 30 + 50 * fall} ${b[0]},${b[1]}`} fill="none" strokeLinecap="round" />;
  const clapA = sp(f, 40, 50), clapB = sp(f, 46, 58), beat = (Math.sin(f * 0.8) + 1) / 2;
  const B = { armF: la(CROSS.armF, CLAPA(beat).armF, clapB), armB: la(CROSS.armB, CLAPA(beat).armB, clapB) };
  return (
    <g>{sky}{rect}
      <Skyline c={c} /><FarSide c={c} f={f + 260} gap={[EAX - 90, EBX + 90]} />
      <g transform={layer(c, 0.77)}>
        <Stick x={EAX} y={SG} s={1} look={SPEC_A} flip eye={clapA > 0.3 ? "open" : "wide"} tilt={-6} {...(clapA > 0 ? { armF: la(REST_F, CLAPA(1 - beat).armF, clapA), armB: la(REST_F, CLAPA(1 - beat).armB, clapA) } : {})} />
        <Stick x={EBX} y={SG} s={1} look={SPEC_B} flip eye={clapB > 0.3 ? "open" : "soft"} brow={clapB > 0.3 ? 1 : undefined} tilt={-6} {...B} />
      </g>
      <Barrier c={c} par={0.77} y={GF} h={235} k={1} /><Road c={c} />
      <GantryBack c={c} />
      <g transform={layer(c, 1)}>
        {f < BREAK_F
          ? <g><line x1={TAPE_N[0]} y1={TAPE_N[1]} x2={TAPE_F[0]} y2={TAPE_F[1]} stroke={INKC} strokeWidth={14} strokeLinecap="round" /><line x1={TAPE_N[0]} y1={TAPE_N[1]} x2={TAPE_F[0]} y2={TAPE_F[1]} stroke={BLUE} strokeWidth={8} strokeLinecap="round" /></g>
          : <g><g stroke={INKC} strokeWidth={14}>{tape(TAPE_N, nTip)}{tape(TAPE_F, fTip)}</g><g stroke={BLUE} strokeWidth={8}>{tape(TAPE_N, nTip)}{tape(TAPE_F, fTip)}</g></g>}
        <Runner build={4} x={x} y={GM} s={RS} footRoll={stand < 0.5} legsCustom={legs} lean={mix(r.lean, -4, stand)} bib="1095"
          armF={la(r.armF, UP_F, up)} armB={la(r.armB, UP_B, up)} eye={up > 0.3 ? "shut" : undefined} brow={up > 0.3 ? 0 : -1} tilt={-10 * up} />
      </g>
      <GantryFront c={c} clock={clockAt(HOOK_FREEZE + f)} />
      <NearSide c={c} />
      <Vignette id="enV" v={0.35} />
    </g>
  );
};
