// Day 1 cast: simple stickman-style people (big round head, soft dot eyes, thin outlined limbs, plain clothes).
// Same pose API and local coordinates as Fig (people.tsx): side view facing right, ground = 0, shoulder (0,-372),
// hip (0,-212), sit offset 105, arms = [elbow, hand], so shots can swap Fig -> Stick without re-staging.
import React from "react";
import { LifeCtx, blink, breath, seedOf } from "./motion";
import { AbsoluteFill } from "remotion";
import { BOLD, W } from "./kit";
import { LegSet, Look, tone, walk } from "./people";

const INKC = "#121416";
type Pt = [number, number];
type Arm = [Pt, Pt];
const pts = (a: Pt[]) => a.map((p) => p.join(",")).join(" ");

const LEGS: Record<"stand" | "walk" | "sit" | "lounge", LegSet> = {
  stand: { B: [[-12, -108], [-20, 0]], F: [[10, -108], [16, 0]], off: 0 },
  walk: { B: [[-18, -110], [-44, 0]], F: [[26, -112], [40, 0]], off: 0 },
  sit: { B: [[98, -214], [96, -105]], F: [[106, -214], [112, -105]], off: 105 },
  lounge: { B: [[100, -200], [140, -105]], F: [[108, -202], [156, -105]], off: 105 },
};
const SH: Pt = [0, -368], HIP: Pt = [0, -214];
/** Shoe angle that keeps the foot square to the shin (0 when the shin is vertical). */
const roll = (leg: [Pt, Pt], off = 0) => {
  const dx = leg[1][0] - leg[0][0], dy = leg[1][1] - leg[0][1];
  const lift = Math.max(0, Math.min(1, (-(leg[1][1] + off) - 4) / 40));   // flat while on the ground, tips as it lifts
  return ((Math.atan2(-dx, dy) * 180) / Math.PI) * lift;
};

/** Thin outlined limb (two segments). */
/** Ends a leg inside the shoe: pulls the last point back toward the knee so the round cap never shows under the foot. */
const tuck = (b: Pt, c: Pt, d: number): Pt => { const dx = b[0] - c[0], dy = b[1] - c[1], L = Math.hypot(dx, dy) || 1; return [c[0] + dx / L * d, c[1] + dy / L * d]; };
const Limb: React.FC<{ a: Pt; b: Pt; c: Pt; w: number; col: string; ink: number; foot?: boolean }> = ({ a, b, c: c0, w, col, ink, foot }) => {
  const c = foot ? tuck(b, c0, 22) : c0;
  return (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={pts([a, b, c])} stroke={INKC} strokeWidth={w + ink * 2} />
    <polyline points={pts([a, b, c])} stroke={col} strokeWidth={w} />
  </g>
  );
};

/** Sleeve / shorts leg drawn ON the limb (the limb keeps its one outline): cloth colour from a toward b
 *  (k = how far along), slightly flared, with a single hem line. No box, no seams. */
const Trunk: React.FC<{ a: Pt; b: Pt; w: number; col: string; ink: number; k?: number; flare?: number }> = ({ a, b, w, col, ink, k = 0.78, flare = 3 }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const e: Pt = [a[0] + dx * k, a[1] + dy * k];
  const h0 = w / 2, h1 = w / 2 + flare;
  const P = (p: Pt, h: number, sgn: number): string => `${p[0] + nx * h * sgn},${p[1] + ny * h * sgn}`;
  const body = `M${P(a, h0, 1)} L${P(e, h1, 1)} L${P(e, h1, -1)} L${P(a, h0, -1)} Z`;
  return (
    <g>
      <path d={body} fill={col} />
      <circle cx={a[0]} cy={a[1]} r={h0} fill={col} />
      <line x1={e[0] + nx * (h1 + ink * 0.5)} y1={e[1] + ny * (h1 + ink * 0.5)} x2={e[0] - nx * (h1 + ink * 0.5)} y2={e[1] - ny * (h1 + ink * 0.5)} stroke={INKC} strokeWidth={ink * 1.1} strokeLinecap="round" />
      <path d={`M${P(a, h0 + ink * 0.6, 1)} L${P(e, h1 + ink * 0.6, 1)} M${P(a, h0 + ink * 0.6, -1)} L${P(e, h1 + ink * 0.6, -1)}`} stroke={INKC} strokeWidth={ink * 1.1} strokeLinecap="round" fill="none" />
    </g>
  );
};

export type Eye = "open" | "soft" | "down" | "shut" | "wide" | "none";   // none: the scene draws its own eyes (Day 10)
export type StickProps = {
  x: number; y: number; s?: number; flip?: boolean; look: Look; legs?: "stand" | "walk" | "sit" | "lounge"; lean?: number; tilt?: number;
  armB?: Arm; armF?: Arm; holdF?: React.ReactNode; holdB?: React.ReactNode; dim?: number; shadow?: boolean; legsCustom?: LegSet;
  eye?: Eye; ink?: number; worn?: boolean;
  /** Eyebrows, only drawn when set: 1 = sad/hurt (inner ends up), -1 = frustrated (inner ends down). */ brow?: number;
  /** One tear sliding down the cheek, 0..1 = its progress. */ tear?: number;
  /** Day 2: 1 = watch on the front wrist, -1 = bare wrist with the strap mark. */ watch?: number;
  /** Day 2: hoodie hood behind the neck + drawstrings. */ hood?: boolean;
  /** Day 2: open cardigan over a light shirt (Dad). */ cardigan?: boolean;
  /** Custom hair path (overrides look.style). */ hairD?: string;
  /** Day 3: work apron over the front of the body. */ apron?: boolean;
  /** Day 3: hair bun at the back of the head (drawn behind the head). */ bun?: boolean;
  /** Day 3: flat cap (old man). */ cap?: boolean;
  /** Day 3: bandage wrapped round the front hand. */ wrap?: boolean;
  /** Day 4: 0..1 round belly (heavier build: belly out front, thicker limbs). */ belly?: number;
  /** Day 4: running shorts (bare lower legs) and a short-sleeved tee (bare forearms). */ shorts?: boolean; tee?: boolean;
  /** Day 4: race bib on the chest; the number shown. */ bib?: string;
  /** Day 4 running: shoes tip with the lower leg (foot stays square to the shin). Off = flat shoes as before. */ footRoll?: boolean;
  /** Walk gait shoe angles in degrees (walkGait footAngleF/B): - = toe up (heel strike), 0 = flat, + = heel up (toe-off). Wins over footRoll. */ footAngleF?: number; footAngleB?: number;
  /** Arms that grip ANOTHER figure (hand-holding): no breathing drift, so the grip never slips. */ pin?: "F" | "B" | "FB";
  /** Day 7: false = no hand circles (gloves are drawn by the caller). Default true. */ hands?: boolean;
  /** Day 5: something held between the arms: drawn over the body, under the front arm (a cradled baby). */ holdM?: React.ReactNode;
  /** Day 5: round glasses (old grandpa). */ glasses?: boolean;
  /** Day 5: head shawl in this colour (1956 mother). */ shawl?: string;
  /** Day 5: bridal veil (translucent, behind the head). */ veil?: boolean;
  /** Day 5: dress skirt in this colour, waist to mid-shin. */ skirt?: string;
  /** Day 5: burn scar on the front hand; 0 = none, 1 = scar, >1 = fresh burn with an orange glow (flashback). */ scar?: number;
};

const HAIR: Record<string, string> = {
  short: "M-38,-438 C-40,-478 -6,-492 24,-486 C40,-482 50,-470 50,-458 C34,-468 14,-470 0,-466 C-14,-462 -26,-452 -34,-430 Z",
  messy: "M-40,-432 C-46,-470 -20,-494 8,-490 L14,-500 L22,-488 L34,-494 L36,-480 C46,-476 52,-466 50,-456 C36,-466 18,-468 2,-464 C-12,-460 -24,-448 -32,-428 Z",
  grey: "M-38,-436 C-40,-470 -14,-486 14,-484 C0,-474 -12,-462 -20,-446 C-26,-438 -32,-432 -38,-436 Z",
};

/** Shoe. worn = sole peeling off at the toe with a hole. Origin = heel bottom, pointing right. */
export const Shoe: React.FC<{ x: number; y: number; c: string; worn?: boolean; ink: number; open?: number; r?: number }> = ({ x, y, c, worn, ink, open = 1, r = 0 }) => (
  <g transform={r ? `translate(${x} ${y}) rotate(${r})` : `translate(${x} ${y})`}>
    {worn ? (
      <g>
        <path d={`M-10,-2 L28,-2 L44,${4 + 4 * open} Q50,${8 + 4 * open} 42,${10 + 4 * open} L-12,4 Z`} fill="#2a2d31" stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />
        <path d="M-12,-2 C-14,-20 6,-24 22,-20 C34,-16 44,-10 44,-4 L-12,-2 Z" fill={c} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />
        <circle cx={6} cy={-12} r={3.5} fill={INKC} />
        <path d="M14,-20 q6,-10 14,-6" fill="none" stroke={INKC} strokeWidth={2.5} strokeLinecap="round" />
      </g>
    ) : (
      <path d="M-12,0 C-14,-20 6,-24 22,-20 C36,-16 46,-10 46,-2 L46,0 Z" fill={c} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />
    )}
  </g>
);

export const Stick: React.FC<StickProps> = ({ x, y, s = 1, flip, look, legs = "stand", lean = 0, tilt = 0,
  armB: armB0 = [[-6, -290], [-4, -212]], armF: armF0 = [[6, -290], [8, -212]], holdF: holdF0, holdB: holdB0, holdM: holdM0, dim = 1, shadow = false, legsCustom, eye = "open", ink = 3.2, worn, brow, tear, watch = 0, hood, cardigan, hairD, apron, bun, cap, wrap, belly = 0, shorts, tee, bib, footRoll, glasses, shawl, veil, skirt, scar = 0, pin, footAngleF, footAngleB, hands = true }) => {
  const L = legsCustom ?? LEGS[legs];
  const life = React.useContext(LifeCtx);
  const seed = life.on ? seedOf(x, y) : 0;
  const br = life.on ? breath(life.f, seed) : 0;                     // 0..1, chest rises, head follows a beat later
  const brH = life.on ? breath(life.f - 8, seed) : 0;
  const shut = life.on && eye !== "shut" && !(tear && tear > 0) ? blink(life.f, seed) : 0;
  // breathing-linked micro-motion of the arms (opt-in via LifeCtx.limbs): hands rise and settle a beat after the chest,
  // with a slow sideways sway; elbows move half as much. Held props ride with the hand so nothing slips.
  const lm = life.on && life.limbs;
  const mv = (k: number): Pt => lm ? [1.8 * Math.sin(life.f * 0.07 + seed * 6.3 + k), -3.2 * (breath(life.f - 12 - 4 * k, seed) - 0.5)] : [0, 0];
  const dF = pin?.includes("F") ? [0, 0] as Pt : mv(0), dB = pin?.includes("B") ? [0, 0] as Pt : mv(1.7);
  const nudge = (a: [Pt, Pt], d: Pt): [Pt, Pt] => lm ? [[a[0][0] + d[0] / 2, a[0][1] + d[1] / 2], [a[1][0] + d[0], a[1][1] + d[1]]] : a;
  const armF = nudge(armF0, dF), armB = nudge(armB0, dB);
  const ride = (el: React.ReactNode, d: Pt) => (lm && el ? <g transform={`translate(${d[0]} ${d[1]})`}>{el}</g> : el);
  const holdF = ride(holdF0, dF), holdB = ride(holdB0, dB), holdM = ride(holdM0, [(dF[0] + dB[0]) / 2, (dF[1] + dB[1]) / 2]);
  const LW = 18 + 10 * belly, AW = 15 + 7 * belly;
  const back = (c: string) => tone(c, 0.82 * dim), front = (c: string) => tone(c, dim);
  const st = { stroke: INKC, strokeWidth: ink * 2, strokeLinejoin: "round" as const, paintOrder: "stroke" as const };
  const R = `rotate(${lean} 0 -214)`;
  const hand = (p: Pt, c: string) => <circle cx={p[0]} cy={p[1]} r={11} fill={c} {...st} />;
  const ex = 0, hy = -440;
  const eyes = () => {
    const e1: Pt = [24, hy - 4], e2: Pt = [44, hy - 2];
    const k = brow ?? 0;
    const brows = brow === undefined ? null : (
      <g stroke={INKC} strokeWidth={4.2} strokeLinecap="round" fill="none">
        <path d={`M${e1[0] - 8},${e1[1] - 15 + k * 2} L${e1[0] + 6},${e1[1] - 17 - k * 7}`} />
        <path d={`M${e2[0] - 5},${e2[1] - 17 - k * 7} L${e2[0] + 8},${e2[1] - 15 + k * 2}`} />
      </g>
    );
    const drop = tear && tear > 0 ? (() => { const ty = e1[1] + 10 + tear * 42; return (
      <path d={`M${e1[0]},${ty - 10} Q${e1[0] + 7},${ty + 2} ${e1[0]},${ty + 5} Q${e1[0] - 7},${ty + 2} ${e1[0]},${ty - 10} Z`} fill="#bfe0ff" stroke={INKC} strokeWidth={2} opacity={tear > 0.85 ? (1 - tear) / 0.15 : 1} />); })() : null;
    if (eye === "none") return <g>{brows}</g>;
    if (eye === "shut" || shut > 0.8) return <g>{brows}<g fill="none" stroke={INKC} strokeWidth={3.5} strokeLinecap="round"><path d={`M${e1[0] - 6},${e1[1]} q6,5 12,0`} /><path d={`M${e2[0] - 5},${e2[1]} q5,5 10,0`} /></g>{drop}</g>;
    const dy = eye === "down" ? 7 : eye === "soft" ? 3 : 0, ry = (eye === "wide" ? 8 : eye === "down" ? 4.5 : eye === "soft" ? 5.5 : 6.5) * (1 - 0.75 * shut);
    return (
      <g>
        <ellipse cx={e1[0] + ex} cy={e1[1] + dy} rx={4.6} ry={ry} fill={INKC} />
        <ellipse cx={e2[0] + ex} cy={e2[1] + dy} rx={4} ry={ry * 0.92} fill={INKC} />
        {brows}{drop}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow && legs !== "sit" && legs !== "lounge" && <ellipse cx={6} cy={2} rx={46} ry={6} fill="#000" opacity={0.25} />}
      <g transform={`translate(0 ${L.off})`}>
        {/* back leg + shoe */}
        <Limb foot a={HIP} b={L.B[0]} c={L.B[1]} w={LW} col={back(shorts ? look.skin : look.bottom)} ink={ink} />
        {shorts && <Trunk a={HIP} b={L.B[0]} w={LW} col={back(look.bottom)} ink={ink} />}
        <Shoe x={L.B[1][0]} y={L.B[1][1]} c={back(look.shoe)} worn={worn} ink={ink} r={footAngleB ?? (footRoll ? roll(L.B, L.off) : 0)} />
        <g transform={`${R} translate(0 ${-2.2 * br})`}>
          {/* back arm */}
          <Limb a={SH} b={armB[0]} c={armB[1]} w={AW} col={back(tee ? look.skin : look.top)} ink={ink} />
          {tee && <Trunk a={SH} b={armB[0]} w={AW} col={back(look.top)} ink={ink} k={0.5} />}
          {hands && hand(armB[1], back(look.skin))}
          {holdB}
          {hood && <path d="M-34,-394 C-52,-372 -42,-338 -12,-346 L-2,-390 Z" fill={back(look.top)} {...st} />}
          {/* neck + body */}
          <line x1={2} y1={-372} x2={4} y2={-404} stroke={INKC} strokeWidth={14 + ink * 2} strokeLinecap="round" />
          <line x1={2} y1={-372} x2={4} y2={-404} stroke={front(look.skin)} strokeWidth={14} strokeLinecap="round" />
          <path d={belly > 0 ? `M${-24 - 6 * belly},-386 Q0,-396 ${26 + 4 * belly},-386 C${28 + 26 * belly},-356 ${30 + 66 * belly},-318 ${28 + 50 * belly},-268 Q${26 + 30 * belly},-236 24,-230 Q0,-224 ${-22 - 12 * belly},-236 Z` : "M-24,-386 Q0,-396 26,-386 L24,-236 Q0,-226 -22,-236 Z"} fill={front(look.top)} {...st} />
          <path d={`M${-22 - 12 * belly},-246 L${24 + 10 * belly},-246 L${24 + 6 * belly},-208 Q0,-200 ${-22 - 12 * belly},-208 Z`} fill={front(look.bottom)} {...st} />
          {bib && <g transform={`translate(${8 + 30 * belly} -318) rotate(${-4 - 20 * belly})`}><rect x={-22} y={-20} width={44} height={38} rx={3} fill="#f6f7f8" stroke={INKC} strokeWidth={2.5} /><rect x={-22} y={-20} width={44} height={8} fill="#2f8cff" /><text x={0} y={12} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={15} fill="#1c5fb8">{bib}</text></g>}
          {cardigan && <g><path d="M8,-390 Q18,-386 26,-386 L24,-238 Q18,-236 12,-236 Z" fill={front("#c9cdd1")} stroke={INKC} strokeWidth={ink * 1.4} strokeLinejoin="round" />
            {[-360, -320, -280].map((k) => <circle key={k} cx={6} cy={k} r={3.5} fill={INKC} />)}</g>}
          {hood && <g stroke={INKC} strokeWidth={3} strokeLinecap="round"><line x1={8} y1={-382} x2={6} y2={-344} /><line x1={18} y1={-382} x2={18} y2={-348} /></g>}
          {apron && <g>
            <path d="M-22,-294 C-38,-306 -42,-284 -24,-290 C-40,-280 -36,-262 -22,-288" fill="none" stroke={INKC} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4,-394 L10,-352 M20,-390 L22,-352" stroke={INKC} strokeWidth={3} strokeLinecap="round" />
            <path d="M0,-354 L26,-354 L30,-190 Q12,-184 -4,-190 Z" fill={front("#d5d9dd")} stroke={INKC} strokeWidth={ink * 1.4} strokeLinejoin="round" />
            <rect x={6} y={-262} width={18} height={20} rx={3} fill="none" stroke={INKC} strokeWidth={2.5} />
            <circle cx={18} cy={-318} r={5} fill="#fff" opacity={0.85} /><circle cx={10} cy={-214} r={4} fill="#fff" opacity={0.8} />
          </g>}
        </g>
        {/* front leg + shoe */}
        <Limb foot a={HIP} b={L.F[0]} c={L.F[1]} w={LW} col={front(shorts ? look.skin : look.bottom)} ink={ink} />
        {shorts && <Trunk a={HIP} b={L.F[0]} w={LW} col={front(look.bottom)} ink={ink} />}
        <Shoe x={L.F[1][0]} y={L.F[1][1]} c={front(look.shoe)} worn={worn} ink={ink} r={footAngleF ?? (footRoll ? roll(L.F, L.off) : 0)} />
        {skirt && (() => { const fx = Math.max(L.F[0][0], L.B[0][0]) + 10, bx = Math.min(L.F[0][0], L.B[0][0]) - 10, by = Math.max(L.F[0][1], L.B[0][1]) + 50;
          return <g transform={R}><path d={`M-26,-246 L26,-246 Q${fx + 24},${by - 40} ${fx + 30},${by} Q${(fx + bx) / 2},${by + 14} ${bx - 30},${by} Q${bx - 24},${by - 40} -26,-246 Z`} fill={front(skirt)} {...st} /></g>; })()}
        <g transform={`${R} translate(0 ${-2.2 * br})`}>
          {/* head */}
          <g transform={`rotate(${tilt + 1.2 * (brH - 0.5) * (life.on ? 1 : 0)} 4 -400)`}>
            {veil && <path d="M-20,-482 C-70,-470 -96,-380 -110,-250 L-40,-250 C-52,-340 -40,-420 -4,-478 Z" fill="#f2f4f6" opacity={0.72} stroke={INKC} strokeWidth={ink} strokeOpacity={0.5} />}
            {bun && <circle cx={-44} cy={hy - 24} r={21} fill={front(look.hair)} stroke={INKC} strokeWidth={ink * 1.6} />}
            <circle cx={4} cy={hy} r={46} fill={front(look.skin)} {...st} />
            {(hairD ?? HAIR[look.style]) && <path d={hairD ?? HAIR[look.style]} fill={front(look.hair)} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />}
            {cap && <path d="M-44,-452 C-46,-494 20,-506 44,-474 L72,-468 Q66,-456 44,-460 C14,-470 -20,-468 -44,-452 Z" fill={front("#5c6268")} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />}
            {shawl && <path d="M-56,-420 C-62,-500 30,-516 52,-462 L40,-458 C24,-488 -30,-488 -40,-432 C-42,-404 -36,-386 -24,-372 L-46,-366 C-58,-380 -58,-400 -56,-420 Z" fill={front(shawl)} stroke={INKC} strokeWidth={ink * 1.6} strokeLinejoin="round" />}
            {eyes()}
            {glasses && <g fill="none" stroke={INKC} strokeWidth={3.2}><circle cx={24} cy={hy - 4} r={12} /><circle cx={46} cy={hy - 2} r={11} /><path d="M36,-445 L35,-445 M12,-446 L-24,-452" strokeLinecap="round" /><circle cx={24} cy={hy - 4} r={12} fill="#fff" fillOpacity={0.12} stroke="none" /></g>}
          </g>
          {holdM}
          {/* front arm */}
          <Limb a={SH} b={armF[0]} c={armF[1]} w={AW} col={front(tee ? look.skin : look.top)} ink={ink} />
          {tee && <Trunk a={SH} b={armF[0]} w={AW} col={front(look.top)} ink={ink} k={0.5} />}
          {watch !== 0 && (() => {
            const [e, h] = armF, t = 0.74, wx = e[0] + (h[0] - e[0]) * t, wy = e[1] + (h[1] - e[1]) * t;
            const ang = Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI;
            return <g transform={`translate(${wx} ${wy}) rotate(${ang})`}>
              {watch > 0
                ? <g><rect x={-6} y={-12} width={12} height={24} rx={3} fill="#6b4a3a" stroke={INKC} strokeWidth={2.5} /><circle cx={0} cy={-11} r={8} fill="#f6f7f8" stroke="#8c939a" strokeWidth={3.5} /><circle cx={0} cy={-11} r={8} fill="none" stroke={INKC} strokeWidth={1.5} /></g>
                : <rect x={-6} y={-9.5} width={12} height={19} rx={3} fill="#9aa0a6" opacity={0.55} />}
            </g>;
          })()}
          {hands && hand(armF[1], front(look.skin))}
          {wrap && (() => {
            const [e, h] = armF, ang = Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI;
            return <g transform={`translate(${h[0]} ${h[1]}) rotate(${ang})`}>
              <defs><clipPath id="wrapc"><rect x={-40} y={-14} width={42} height={28} rx={4} /><circle cx={2} cy={0} r={17} /></clipPath></defs>
              <path d="M-30,10 q-4,16 6,26 q4,4 -2,10" fill="none" stroke={INKC} strokeWidth={7} strokeLinecap="round" />
              <path d="M-30,10 q-4,16 6,26 q4,4 -2,10" fill="none" stroke="#f4f4f4" strokeWidth={4} strokeLinecap="round" />
              <rect x={-40} y={-14} width={42} height={28} rx={4} fill="#f4f4f4" stroke={INKC} strokeWidth={3} />
              <circle cx={2} cy={0} r={17} fill="#f4f4f4" stroke={INKC} strokeWidth={3} />
              <g clipPath="url(#wrapc)" stroke="#7a8086" strokeWidth={2.6} strokeLinecap="round">
                {[-34, -24, -14, -4, 6, 16].map((k) => <line key={k} x1={k - 8} y1={-20} x2={k + 8} y2={20} />)}
              </g>
              <rect x={-40} y={-14} width={42} height={28} rx={4} fill="none" stroke={INKC} strokeWidth={3} />
              <circle cx={2} cy={0} r={17} fill="none" stroke={INKC} strokeWidth={3} />
            </g>;
          })()}
          {scar > 0 && <g>
            {scar > 1 && <circle cx={armF[1][0]} cy={armF[1][1]} r={30} fill="#ff7a2e" opacity={0.35 * Math.min(1, scar - 1)} />}
            <path d={`M${armF[1][0] - 9},${armF[1][1] - 5} q8,-8 17,0 q-3,9 -12,9 q-7,-2 -5,-9 Z`} fill={scar > 1 ? "#e8805a" : "#d9b8ae"} stroke={INKC} strokeWidth={1.6} />
          </g>}
          {holdF}
        </g>
      </g>
    </g>
  );
};

/* ---------- character sheet ---------- */
const HERO: Look = { skin: "#ffffff", hair: "#d4d8dc", style: "bald", top: "#ffffff", bottom: "#e4e7ea", shoe: "#c4c9ce" };
const SON: Look = { skin: "#b8bdc2", hair: "#3e4349", style: "messy", top: "#6B7178", bottom: "#4a4f55", shoe: "#8d939a" };
export const CS_W = 2000, CS_H = 900;
export const Day01CastSheet: React.FC = () => {
  const w = walk(1.2, 0.7);
  const cell = (i: number, label: string, el: React.ReactNode) => (
    <g key={i}>
      <rect x={30 + i * 390} y={90} width={360} height={680} rx={16} fill="#2a2e33" />
      <g transform={`translate(${30 + i * 390 + 180} 720)`}>{el}</g>
      <text x={30 + i * 390 + 180} y={810} textAnchor="middle" fontFamily={BOLD} fontWeight={800} fontSize={24} fill="#ccc">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#141418" }}>
      <svg viewBox={`0 0 ${CS_W} ${CS_H}`} width="100%" height="100%">
        <text x={30} y={56} fontFamily={BOLD} fontWeight={800} fontSize={34} fill="#eee">Day 1 cast · stickman style (Dad = white, Son = slate)</text>
        {cell(0, "Dad · standing", <Stick x={-10} y={0} s={1.2} look={HERO} />)}
        {cell(1, "Dad · walking, broken shoes", <Stick x={-20} y={0} s={1.2} look={HERO} legsCustom={w.legs} armF={w.armF} armB={w.armB} worn eye="down" />)}
        {cell(2, "Dad · tired, sitting", <Stick x={-60} y={0} s={1.2} look={HERO} legs="sit" lean={14} tilt={16} eye="shut" armF={[[60, -290], [104, -240]]} />)}
        {cell(3, "Son · head in hands", <Stick x={60} y={0} s={1.2} flip look={SON} legs="sit" lean={22} tilt={24} eye="down" armF={[[86, -316], [40, -404]]} armB={[[78, -320], [30, -412]]} />)}
        {cell(4, "Son · looking up", <Stick x={60} y={0} s={1.2} flip look={SON} legs="sit" lean={4} eye="soft" armF={[[70, -300], [124, -306]]} />)}
      </svg>
    </AbsoluteFill>
  );
};
export const _w = W;
