// Quiet v0.2: faceless, natural-proportion, smooth people (no black outlines; posture tells the feeling).
import React from "react";
import { BOLD, rng, W, H } from "./kit";

export type P = [number, number];
const pts = (a: P[]) => a.map((p) => p.join(",")).join(" ");

export function tone(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k)));
  return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`;
}

/** Smooth tapered limb: two round-capped strokes (thick near the body). */
const Seg: React.FC<{ a: P; b: P; c: P; w1: number; w2: number; col: string; ink?: number }> = ({ a, b, c, w1, w2, col, ink }) => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    {ink ? <g stroke={INKC}><polyline points={pts([a, b])} strokeWidth={w1 + ink * 2} /><polyline points={pts([b, c])} strokeWidth={w2 + ink * 2} /></g> : null}
    <polyline points={pts([a, b])} strokeWidth={w1} stroke={col} />
    <polyline points={pts([b, c])} strokeWidth={w2} stroke={col} />
  </g>
);
const INKC = "#121416";

export type Hair = "messy" | "short" | "bun" | "long" | "bald" | "grey" | "side";
export type Look = { skin: string; hair: string; style: Hair; top: string; bottom: string; shoe: string };
export const LOOKS = {
  heroTeen: { skin: "#c99273", hair: "#2b211c", style: "messy", top: "#eceae4", bottom: "#2f3b55", shoe: "#1f1f22" } as Look,
  heroHoodie: { skin: "#c99273", hair: "#2b211c", style: "messy", top: "#c98f3a", bottom: "#3c4658", shoe: "#e6e2da" } as Look,
  heroWork: { skin: "#c99273", hair: "#2b211c", style: "messy", top: "#b7c9dc", bottom: "#4a4f57", shoe: "#2a2420" } as Look,
  heroHome: { skin: "#c99273", hair: "#2b211c", style: "messy", top: "#5d6f86", bottom: "#3a3d45", shoe: "#d9d4ca" } as Look,
  mom: { skin: "#c48a68", hair: "#3a2a22", style: "bun", top: "#9b5b6b", bottom: "#4a4048", shoe: "#2a2420" } as Look,
  dad: { skin: "#b98262", hair: "#9a958c", style: "grey", top: "#5f6d5a", bottom: "#3f3d3a", shoe: "#2a2420" } as Look,
  a: { skin: "#e0b08f", hair: "#6b4a2e", style: "long", top: "#7d8aa0", bottom: "#3b3f4a", shoe: "#2a2420" } as Look,
  b: { skin: "#a8714f", hair: "#1d1815", style: "short", top: "#8c9a7a", bottom: "#41444c", shoe: "#2a2420" } as Look,
  c: { skin: "#d9a07c", hair: "#2a2422", style: "side", top: "#a07c6a", bottom: "#33363d", shoe: "#2a2420" } as Look,
  d: { skin: "#8d5e43", hair: "#151210", style: "bald", top: "#6a6f82", bottom: "#2f3138", shoe: "#2a2420" } as Look,
  boss1: { skin: "#d3a17d", hair: "#4a3a30", style: "side", top: "#3b4252", bottom: "#2c2f36", shoe: "#1a1a1d" } as Look,
  girl: { skin: "#d39b78", hair: "#3a2620", style: "long", top: "#8f7fb8", bottom: "#3d4458", shoe: "#e6e2da" } as Look,
  grandpa: { skin: "#c48c6a", hair: "#dcd8d0", style: "grey", top: "#8a6a4a", bottom: "#5a524a", shoe: "#2a2420" } as Look,
  youngG: { skin: "#c48c6a", hair: "#1d1815", style: "short", top: "#6d6a60", bottom: "#4a4a50", shoe: "#2a2420" } as Look,
  midG: { skin: "#c48c6a", hair: "#b8b2a8", style: "grey", top: "#5d6670", bottom: "#454a52", shoe: "#2a2420" } as Look,
  grandmaYoung: { skin: "#d8a888", hair: "#2a1d18", style: "long", top: "#b07080", bottom: "#b07080", shoe: "#2a2420" } as Look,
  mother62: { skin: "#c99a78", hair: "#3a2a22", style: "bun", top: "#6a5a50", bottom: "#6a5a50", shoe: "#2a2420" } as Look,
  boss2: { skin: "#b07a58", hair: "#2a201a", style: "bun", top: "#6e5a6a", bottom: "#2c2f36", shoe: "#1a1a1d" } as Look,
};

const HAIR: Record<Hair, string> = {
  messy: "M-30,-426 C-36,-462 -8,-482 18,-474 C30,-482 44,-470 40,-458 C46,-452 42,-440 36,-438 C26,-450 8,-452 -4,-446 C-10,-438 -16,-426 -18,-412 C-26,-408 -30,-416 -30,-426 Z",
  short: "M-28,-424 C-34,-458 -6,-472 16,-468 C34,-466 42,-452 36,-442 C24,-452 6,-454 -6,-448 C-12,-440 -16,-428 -18,-416 C-24,-414 -28,-418 -28,-424 Z",
  side: "M-28,-420 C-36,-462 0,-476 22,-466 C38,-460 42,-448 38,-440 C20,-454 2,-452 -8,-446 C-14,-436 -18,-424 -20,-412 C-26,-410 -28,-414 -28,-420 Z",
  bun: "M-30,-414 C-38,-462 -4,-474 18,-468 C36,-462 42,-450 36,-440 C22,-452 2,-452 -8,-444 C-14,-432 -16,-412 -22,-396 C-30,-396 -30,-404 -30,-414 Z M-40,-452 a16,16 0 1,0 1,0 Z",
  long: "M-30,-380 C-40,-430 -28,-470 6,-472 C30,-472 42,-456 38,-440 C22,-452 4,-452 -6,-444 C-12,-430 -14,-410 -12,-380 Z",
  bald: "M-22,-448 C-10,-466 14,-468 28,-458 C14,-462 -6,-458 -22,-448 Z",
  grey: "M-28,-416 C-34,-446 -16,-466 4,-468 C-4,-456 -10,-444 -14,-426 C-18,-418 -24,-412 -28,-416 Z",
};

export type Legs = "stand" | "walk" | "sit" | "jump" | "lounge";
export type LegSet = { B: [P, P]; F: [P, P]; off: number };
const LEGS: Record<Legs, LegSet> = {
  stand: { B: [[-4, -108], [-6, 0]], F: [[6, -108], [8, 0]], off: 0 },
  walk: { B: [[-18, -110], [-44, 0]], F: [[26, -112], [40, 0]], off: 0 },
  jump: { B: [[-12, -112], [-40, -20]], F: [[30, -118], [20, -16]], off: 0 },
  sit: { B: [[98, -214], [96, -105]], F: [[106, -214], [112, -105]], off: 105 },
  lounge: { B: [[100, -200], [140, -105]], F: [[108, -202], [156, -105]], off: 105 },
};

export type Arm = [P, P];
export type FigProps = {
  x: number; y: number; s?: number; flip?: boolean; look: Look; legs?: Legs; lean?: number; tilt?: number;
  armB?: Arm; armF?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; tie?: string; gown?: boolean | string; mortar?: boolean;
  dim?: number; shadow?: boolean; legsCustom?: LegSet;
  /** Opt-in (Day 1 look): ink outline width and a simple side-view eye + brow. */
  ink?: number; eye?: "open" | "soft" | "down" | "shut";
};
const SH: P = [0, -372], HIP: P = [0, -212];

/** A faceless person in side view facing right (flip = left). Ground = 0, about 480 units tall. */
export const Fig: React.FC<FigProps> = ({ x, y, s = 1, flip, look, legs = "stand", lean = 0, tilt = 0,
  armB = [[-4, -288], [-2, -206]], armF = [[6, -288], [8, -206]], holdF, holdB, tie, gown, mortar, dim = 1, shadow = true, legsCustom, ink, eye }) => {
  const L = legsCustom ?? LEGS[legs];
  const back = (c: string) => tone(c, 0.8 * dim), front = (c: string) => tone(c, dim);
  const skin = front(look.skin), skinB = back(look.skin);
  const top = gown ? (typeof gown === "string" ? gown : "#24242a") : look.top;
  const shoe = (p: P, c: string) => <g><path d={`M${p[0] - 17},${p[1] - 2} C${p[0] - 18},${p[1] - 22} ${p[0] + 10},${p[1] - 24} ${p[0] + 36},${p[1] - 11} C${p[0] + 46},${p[1] - 6} ${p[0] + 44},${p[1]} ${p[0] + 36},${p[1]} Z`} fill={c} {...(ink ? { stroke: INKC, strokeWidth: ink * 2, paintOrder: "stroke" as const, strokeLinejoin: "round" as const } : {})} /><rect x={p[0] - 17} y={p[1] - 4} width={60} height={4} rx={2} fill="#000" opacity={0.25} /></g>;
  const hand = (p: P, c: string) => <g><ellipse cx={p[0]} cy={p[1]} rx={12} ry={13} fill={c} {...(ink ? { stroke: INKC, strokeWidth: ink * 2, paintOrder: "stroke" as const } : {})} /><ellipse cx={p[0] + 9} cy={p[1] - 7} rx={5} ry={7} fill={c} /></g>;
  const shirt = look.top === LOOKS.heroWork.top || look.top === LOOKS.heroTeen.top;
  const hoodie = look.top === LOOKS.heroHoodie.top;
  const TORSO = "M-14,-394 C-30,-382 -35,-352 -33,-322 C-31,-286 -29,-252 -29,-214 L31,-214 C34,-252 33,-282 31,-302 C35,-334 33,-372 16,-392 Q2,-399 -14,-394 Z";
  const R = `rotate(${lean} 0 -212)`;
  const st = ink ? { stroke: INKC, strokeWidth: ink * 2, paintOrder: "stroke" as const, strokeLinejoin: "round" as const } : {};
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow && legs !== "jump" && <ellipse cx={legs === "sit" ? 60 : 10} cy={0} rx={70} ry={9} fill="#000" opacity={0.18} />}
      {shadow && legs === "jump" && <ellipse cx={10} cy={70} rx={55} ry={8} fill="#000" opacity={0.12} />}
      <g transform={`translate(0 ${L.off})`}>
        {/* back leg + arm */}
        <Seg a={HIP} b={L.B[0]} c={L.B[1]} w1={40} w2={30} col={back(look.bottom)} ink={ink} />
        {shoe(L.B[1], back(look.shoe))}
        <g transform={R}>
          <Seg a={SH} b={armB[0]} c={armB[1]} w1={26} w2={21} col={back(top)} ink={ink} />
          {hand(armB[1], skinB)}
          {holdB}
          {/* neck */}
          <path d="M-9,-410 L11,-410 L13,-380 L-9,-380 Z" fill={skinB} />
          {hoodie && <path d="M-34,-396 C-46,-376 -36,-352 -14,-360 L-6,-392 Z" fill={back(top)} />}
          {/* hips + torso */}
          <ellipse cx={2} cy={-214} rx={34} ry={28} fill={front(look.bottom)} {...st} />
          <path d={TORSO} fill={front(top)} {...st} />
          <path d="M-14,-394 C-30,-382 -35,-352 -33,-322 C-31,-286 -29,-252 -29,-214 L-12,-214 C-14,-262 -16,-330 -4,-396 Z" fill="#000" opacity={0.1} />
          <path d="M14,-390 C30,-372 32,-336 29,-306" fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={6} strokeLinecap="round" />
          {shirt && <rect x={-29} y={-226} width={60} height={9} fill={tone(look.bottom, 0.6)} />}
          {gown && <path d="M-30,-300 C-44,-200 -56,-120 -54,-60 L60,-60 C56,-130 46,-220 32,-300 Z" fill={front(top)} />}
          {shirt && <path d="M2,-396 L20,-394 L12,-376 Z" fill={tone(top, 1.25)} />}
          {tie && <path d="M15,-384 L23,-384 L26,-300 L20,-290 L13,-300 Z" fill={tie} />}
          <g transform={`rotate(${tilt} 2 -398)`}>
            <path d="M-26,-430 C-26,-458 -6,-468 10,-466 C28,-464 36,-450 34,-436 C38,-432 40,-428 36,-424 C38,-414 34,-404 22,-400 C10,-396 -8,-398 -18,-408 C-24,-414 -26,-422 -26,-430 Z" fill={skin} {...st} />
            {!eye && <ellipse cx={-6} cy={-428} rx={6} ry={8} fill={skinB} />}
            <path d={HAIR[look.style]} fill={front(look.hair)} fillRule="evenodd" {...(ink ? { stroke: INKC, strokeWidth: ink * 1.4, paintOrder: "stroke" as const } : {})} />
            {eye === "shut" ? <path d="M14,-432 q7,5 14,0" fill="none" stroke={INKC} strokeWidth={3.5} strokeLinecap="round" />
              : eye ? <g><ellipse cx={22} cy={eye === "down" ? -428 : -432} rx={4.5} ry={eye === "soft" ? 4 : 6} fill={INKC} />
                <line x1={13} y1={eye === "soft" ? -444 : -446} x2={30} y2={eye === "soft" ? -448 : eye === "down" ? -441 : -447} stroke={INKC} strokeWidth={3.5} strokeLinecap="round" /></g> : null}
            {mortar && <g><path d="M-14,-462 L28,-462 L28,-448 L-14,-448 Z" fill="#1d1d22" /><path d="M-42,-466 L8,-484 L58,-466 L8,-450 Z" fill="#26262c" /><path d="M8,-470 L42,-458 L44,-430" fill="none" stroke="#d6b54a" strokeWidth={3} /></g>}
          </g>
        </g>
        {/* front leg */}
        <Seg a={HIP} b={L.F[0]} c={L.F[1]} w1={40} w2={30} col={front(look.bottom)} ink={ink} />
        <circle cx={L.F[0][0]} cy={L.F[0][1]} r={16} fill={front(look.bottom)} />
        {shoe(L.F[1], front(look.shoe))}
        <g transform={R}>
          {gown && <path d="M-20,-240 C-30,-180 -36,-110 -34,-60 L50,-60 C48,-120 40,-190 30,-240 Z" fill={front(top)} opacity={0.98} />}
          <circle cx={SH[0]} cy={SH[1] + 4} r={17} fill={front(top)} />
          <Seg a={SH} b={armF[0]} c={armF[1]} w1={26} w2={21} col={front(top)} ink={ink} />
          <path d={`M${armF[0][0]},${armF[0][1]} L${armF[0][0]},${armF[0][1]}`} stroke="#000" strokeOpacity={0.08} strokeWidth={24} strokeLinecap="round" />
          {hand(armF[1], skin)}
          {holdF}
        </g>
      </g>
    </g>
  );
};

/* ---------------- text ---------------- */
export const Caption: React.FC<{ step?: string; lines: string[]; sub?: string; y?: number; fs?: number }> = ({ step, lines, sub, y = 250, fs = 64 }) => {
  let yy = y;
  return (
    <g fontFamily={BOLD} fontWeight={800} textAnchor="middle">
      {step && <g><rect x={W / 2 - 120} y={yy - 44} width={240} height={58} rx={29} fill="#f3c454" /><text x={W / 2} y={yy - 4} fontSize={34} fill="#1d1d22" letterSpacing={4}>{step}</text></g>}
      {lines.map((t, i) => {
        if (i === 0) yy += step ? fs + 40 : 0;
        else yy += fs * 1.15;
        return <text key={i} x={W / 2} y={yy} fontSize={fs} fill="#fbf8f2" stroke="#000" strokeOpacity={0.45} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
      })}
      {sub && <text x={W / 2} y={yy + 66} fontSize={38} fill="#e7e1d6" stroke="#000" strokeOpacity={0.4} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">{sub}</text>}
    </g>
  );
};

export const Bubble2: React.FC<{ x: number; y: number; w: number; lines: string[]; tail: P; fs?: number }> = ({ x, y, w, lines, tail, fs = 52 }) => {
  const h = lines.length * fs * 1.22 + 64;
  const bx = Math.min(Math.max(tail[0], x + 70), x + w - 70);
  return (
    <g>
      <rect x={x + 4} y={y + 12} width={w} height={h} rx={40} fill="#000" opacity={0.2} />
      <path d={`M${bx - 34},${y + h - 2} Q${(bx + tail[0]) / 2},${(y + h + tail[1]) / 2} ${tail[0]},${tail[1]} Q${bx + 6},${y + h + 20} ${bx + 30},${y + h - 2} Z`} fill="#fbf8f2" />
      <rect x={x} y={y} width={w} height={h} rx={40} fill="#fbf8f2" />
      {lines.map((t, i) => <text key={i} x={x + w / 2} y={y + 30 + fs + i * fs * 1.22 - 4} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={fs} fill="#22222a">{t}</text>)}
    </g>
  );
};

/** Soft light pool. */
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; c: string; o: number; rx?: number }> = ({ id, x, y, r, c, o, rx }) => (
  <g>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={rx ?? r} ry={r} fill={`url(#${id})`} />
  </g>
);

export const Soft: React.FC<{ id: string; v?: number; seed?: number }> = ({ id, v = 0.5, seed = 4 }) => {
  const r = rng(seed);
  const d = Array.from({ length: 1400 }, () => ({ x: r() * W, y: r() * H, a: 0.02 + r() * 0.035, l: r() > 0.5 }));
  return (
    <g>
      <defs><radialGradient id={`${id}v`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={v} /></radialGradient></defs>
      <rect width={W} height={H} fill={`url(#${id}v)`} />
      {d.map((p, i) => <rect key={i} x={p.x} y={p.y} width={3} height={3} fill={p.l ? "#fff" : "#000"} opacity={p.a} />)}
    </g>
  );
};

export const Clock: React.FC<{ x: number; y: number; r: number; h: number; m: number; face?: string }> = ({ x, y, r, h, m, face = "#f2efe8" }) => {
  const a = (deg: number, len: number): P => [x + Math.sin((deg * Math.PI) / 180) * len, y - Math.cos((deg * Math.PI) / 180) * len];
  const hh = a((h % 12) * 30 + m * 0.5, r * 0.5), mm = a(m * 6, r * 0.78);
  return (
    <g>
      <circle cx={x} cy={y} r={r + 8} fill="#3a3a40" /><circle cx={x} cy={y} r={r} fill={face} />
      {Array.from({ length: 12 }).map((_, i) => { const p = a(i * 30, r * 0.86), q = a(i * 30, r * 0.96); return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="#3a3a40" strokeWidth={4} />; })}
      <line x1={x} y1={y} x2={hh[0]} y2={hh[1]} stroke="#2a2a30" strokeWidth={8} strokeLinecap="round" />
      <line x1={x} y1={y} x2={mm[0]} y2={mm[1]} stroke="#2a2a30" strokeWidth={5} strokeLinecap="round" />
      <circle cx={x} cy={y} r={6} fill="#c0392b" />
    </g>
  );
};

/** Walk cycle legs (phase in radians) + matching arm swing. */
export function walk(ph: number, stride = 1): { legs: LegSet; armB: Arm; armF: Arm } {
  const leg = (q: number): [P, P] => {
    const a = Math.sin(q) * 0.42 * stride;
    const knee: P = [Math.sin(a) * 108, -212 + Math.cos(a) * 108];
    const bend = Math.max(0, Math.cos(q)) * 0.55;
    const sa = a - bend;
    return [knee, [knee[0] + Math.sin(sa) * 108, knee[1] + Math.cos(sa) * 108]];
  };
  const F = leg(ph), B = leg(ph + Math.PI);
  const low = Math.max(F[1][1], B[1][1]);
  const arm = (q: number): Arm => { const a = -Math.sin(q) * 0.35 * stride; return [[Math.sin(a) * 84, -372 + Math.cos(a) * 84], [Math.sin(a * 1.4) * 164 + 6, -372 + Math.cos(a * 1.4) * 164]]; };
  return { legs: { B, F, off: -low }, armF: arm(ph), armB: arm(ph + Math.PI) };
}

/** Measured walk (owner 2026-12-15). Same rig as walk(), phase in radians, but:
 *  - the leg swing is a softened sine (it dwells a touch at each extreme: weight settles before the next step),
 *  - weight-transfer bob comes from flexing the loaded knee, and the lowest foot is pinned to the ground,
 *    so the body dips without the feet ever sinking or floating,
 *  - arms swing less, upper arm a beat behind the opposite leg and the forearm a beat behind that (follow-through).
 *  Returns pace = travel (local units) per radian of phase: move the figure by dPhase * pace * scale so feet don't skate. */
export type WalkSmoothOpts = { stride?: number; bob?: number; armSwing?: number; lean?: number };
export function walkSmooth(ph: number, opts: WalkSmoothOpts = {}): { legs: LegSet; armB: Arm; armF: Arm; lean: number; pace: number } {
  const { stride = 1, bob = 1, armSwing = 1, lean = 6 } = opts;
  const TH = 108, SHIN = 108, AMP = 0.42 * stride;
  const soft = (q: number) => { const v = Math.sin(q); return (v * (1 - 0.14 * v * v)) / 0.86; };     // flattened peaks, same range
  const leg = (q: number): [P, P] => {
    const a = soft(q) * AMP;
    const knee: P = [Math.sin(a) * TH, -212 + Math.cos(a) * TH];
    const swing = Math.pow(Math.max(0, Math.cos(q)), 1.5) * 0.5;                     // swing leg folds, softer onset
    const load = bob * 0.09 * Math.max(0, -Math.cos(q)) * (0.5 + 0.5 * Math.cos(2 * q)); // stance knee gives a little on loading
    const sa = a - swing + load;
    return [knee, [knee[0] + Math.sin(sa) * SHIN, knee[1] + Math.cos(sa) * SHIN]];
  };
  const F = leg(ph), B = leg(ph + Math.PI);
  const low = Math.max(F[1][1], B[1][1]);                                              // pin the lowest foot to the ground
  const arm = (q: number): Arm => {
    const up = -Math.sin(q - 0.35) * 0.3 * armSwing;                                   // upper arm lags the leg
    const fore = up * 1.25 - Math.sin(q - 0.75) * 0.08 * armSwing + 0.16;              // forearm lags more, small resting bend forward
    const e: P = [Math.sin(up) * 84, -372 + Math.cos(up) * 84];
    return [e, [e[0] + Math.sin(fore) * 80, e[1] + Math.cos(fore) * 80]];
  };
  const pace = (2 * 2 * TH * Math.sin(AMP)) / Math.PI;                                // stance foot sweeps 2 * reach per half cycle
  return { legs: { B, F, off: -low }, armF: arm(ph), armB: arm(ph + Math.PI), lean: lean + 1.2 * Math.cos(2 * ph), pace };
}

/* ---------------- motion helpers ---------------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (t: number) => { const c = clamp01(t); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lp = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const la = (a: Arm, b: Arm, t: number): Arm => [lp(a[0], b[0], t), lp(a[1], b[1], t)];
/** 0 before t0, 1 after t1 (eased), in frames. */
export const win = (f: number, t0: number, t1: number) => ease((f - t0) / Math.max(1, t1 - t0));

/** Current clip time. Stills use the defaults (end pose). */
export const ClipCtx = React.createContext<{ f: number; d: number; still: boolean }>({ f: 1000, d: 1000, still: true });
export const useClip = () => React.useContext(ClipCtx);
