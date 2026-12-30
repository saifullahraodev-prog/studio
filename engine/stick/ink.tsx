// "Ink" stickman, rig v17 (owner 2026-12-25: "our original character was thinner, get back the stickman, design perfection to the next level").
// The ORIGINAL Scarf stickman (docs/stickbelievable/A-scarf.png): thin charcoal limbs, round paper head, crimson scarf, two-hair cowlick.
// Redrawn: slimmer tapered limbs with a real elbow / knee, small hands with separate fingers that wrap round props, small shoes, no ears,
// a thick-and-thin head line, and a face made of NUMBERS, so expressions melt into each other instead of swapping.
// Same pose angles and rig sizes as motion.tsx, so gait() / stand() / act() / spr() work unchanged. Old rigs and old videos are untouched.
import React from "react";
import type { Hat, Pose } from "./char";
import { HatArt, shadeOf } from "./char";
import { INKC, limbPts, stroke } from "./ink-geo";
import { stand } from "./motion";
import type { Wear } from "./ink-wear";
import { InkHatArt, Pelvis, PantLeg, Sleeve, Tails, TorsoWear, WearDefs, WearShoe } from "./ink-wear";

type P = [number, number];
export { INKC };
const D = Math.PI / 180, THIGH = 74, SHIN = 72, HIP = 152, TORSO = 104, UPPER = 60, LOWER = 58, HR = 64;
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]], sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]], mul = (a: P, k: number): P => [a[0] * k, a[1] * k];
const lp = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const dv = (a: number, L: number): P => [Math.sin(a * D) * L, Math.cos(a * D) * L];
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v)), f1 = (v: number) => v.toFixed(2);
const wrap = (a: number) => ((a + 540) % 360) - 180;
const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 997; return h; };

const taper = (w0: number, wm: number, w1: number) => (s: number) => (s < 0.5 ? w0 + (wm - w0) * s * 2 : wm + (w1 - wm) * (s - 0.5) * 2);

// ---------- hands ----------
// Local frame: wrist at 0,0, +x = away from the wrist, thumb side = -y (th = 1 flips it). Small: about a third of the head.
export type InkGrip = "rest" | "open" | "fist" | "hold" | "point" | "pinch" | "thumb" | "none";
const Finger: React.FC<{ d: string; w?: number; c: string }> = ({ d, w = 6.4, c }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">
  <path d={d} stroke={INKC.ink} strokeWidth={w + 4.4} /><path d={d} stroke={c} strokeWidth={w} /></g>;
export const InkHand: React.FC<{ grip?: InkGrip; c?: string; th?: number; part?: "all" | "back" | "front" }> = ({ grip = "rest", c = INKC.paper, th = -1, part = "all" }) => {
  const F = (d: string, w?: number, k?: string) => <Finger key={k ?? d} d={d} w={w} c={c} />;
  // palm: outline first, then fingers, then the palm fill on top, so the roots of the fingers join the palm without a seam
  const Palm = ({ rx = 9.5, ry = 9, x = 8 }) => <><ellipse cx={x} cy={0} rx={rx + 2.2} ry={ry + 2.2} fill={INKC.ink} /><ellipse cx={x} cy={0} rx={rx} ry={ry} fill={c} /></>;
  const fill = (rx = 9.2, ry = 8.6, x = 8) => <ellipse cx={x} cy={0} rx={rx} ry={ry} fill={c} />;
  const back = part !== "front", front = part !== "back";
  let g: React.ReactNode = null;
  switch (grip) {
    case "none": break; // the hand is drawn with the prop (binoculars)
    case "open": g = back && <><Palm />{F("M12 -6 L23 -14.5", 5.8)}{F("M14 -2.5 L28.5 -5.5", 5.8)}{F("M14 2.5 L27.5 4.5", 5.8)}{F("M11 6.5 L21 13", 5.2)}{F("M4 -7 L6.5 -18.5", 6)}{fill()}</>; break;
    case "point": g = back && <><Palm rx={9} ry={9.4} />{[-1.2, 3, 7].map((y, i) => F(`M8 ${y} H${[18, 17.4, 15.4][i]}`, 4.4, `k${i}`))}{F("M10 -5.6 L31 -6.4", 5.4)}{fill(8, 8.6, 6)}{F("M3 -4 Q 9 -4 13.5 0.5", 4.8)}</>; break;
    case "fist": g = back && <><Palm rx={9.6} ry={9.6} />{[-6.4, -2, 2.4, 6.6].map((y, i) => F(`M8 ${y} H${[17.5, 18.6, 18, 16][i]}`, 4.4, `k${i}`))}{fill(8.2, 8.8, 6)}{F("M3.5 -5.5 Q 10 -6.5 14.5 -0.5", 4.8)}</>; break;
    case "thumb": g = back && <><Palm rx={9.6} ry={9.6} />{F("M6.5 -7 L5 -19.5", 5.8)}{[-6.4, -2, 2.4, 6.6].map((y, i) => F(`M8 ${y} H${[17.5, 18.6, 18, 16][i]}`, 4.4, `k${i}`))}{fill(8.2, 8.8, 6)}</>; break;
    case "pinch": g = <>{back && <><Palm />{F("M12 4 Q 21 6 18 9.5", 5.2)}{F("M9 7 Q 16 11 12.5 13", 5)}{F("M4.5 -6 Q 12 -15 24 -10", 5.6)}{fill()}</>}{front && F("M12 -1 Q 21 -1 24.5 -7", 5.6)}</>; break;
    // hold: the thumb and palm sit behind the prop, four fingers fold over it (handle runs along y through x = 13)
    case "hold": g = <>{back && <><Palm rx={9} ry={9.5} x={7} />{F("M5 -8 Q 12 -15 21 -11", 5.6)}{fill(8.6, 9, 7)}</>}
      {front && <>{[-6.6, -1.2, 4.2, 9].map((y, i) => F(`M9 ${y} Q 19 ${y - 1.5} 20 ${y + 0.6}`, i === 3 ? 4.6 : 5, `h${i}`))}</>}</>; break;
    default: g = back && <><Palm />{F("M12 5.5 Q 19 9 20.5 13", 5)}{F("M13.5 2.5 Q 22 4.5 24.5 9", 5.4)}{F("M13 -1.5 Q 22 -1 26 3.5", 5.6)}{F("M4.5 -6 Q 10 -12 17 -8", 5.4)}{fill()}</>;
  }
  return <g transform={`scale(1 ${th > 0 ? -1 : 1})`}>{g}</g>;
};

// ---------- face: every expression is a row of numbers ----------
// lid = how far the upper lid is down (0..1), low = lower lid up, slant = lid/brow inner end down (+ angry) or up (- worried), size, pupil,
// brow = height, arc = arch, cock = extra lift of one brow; mouth: w half-width, smile, open, round (0 = lips, 1 = "o"), teeth, side = shift
export type FaceN = { lid: number; low: number; slant: number; size: number; pupil: number; brow: number; arc: number; cock: number;
  w: number; smile: number; open: number; round: number; teeth: number; side: number; tilt: number };
const FN = (o: Partial<FaceN> = {}): FaceN => ({ lid: 0, low: 0, slant: 0, size: 1, pupil: 1, brow: 0, arc: 5, cock: 0, w: 13, smile: 0.35, open: 0, round: 0, teeth: 0, side: 0, tilt: 0, ...o });
export const FACES = {
  calm: FN(), happy: FN({ low: 0, brow: 4, arc: 8, w: 18, smile: 0.9, open: 0.62, tilt: 2 }),
  laugh: FN({ lid: 1, low: 0.4, brow: 5, arc: 9, w: 22, smile: 1, open: 1.05, teeth: 1, tilt: -5 }),
  shocked: FN({ lid: 0, size: 1.2, pupil: 0.62, brow: 11, arc: 9, w: 8, smile: 0, open: 1, round: 1, tilt: -3 }),
  scared: FN({ lid: 0, size: 1.16, pupil: 0.5, slant: -0.75, brow: 10, arc: 3, w: 18, smile: -0.5, open: 0.7, teeth: 2, tilt: -4 }),
  worried: FN({ slant: -0.85, brow: 3, arc: 2, w: 11, smile: -0.55, tilt: 4 }),
  sad: FN({ lid: 0.36, slant: -1, brow: 0, arc: 1, w: 12, smile: -0.95, tilt: 9 }),
  angry: FN({ lid: 0.22, low: 0.12, slant: 1, brow: -5, arc: 0, w: 14, smile: -0.8, tilt: 3 }),
  furious: FN({ lid: 0.2, low: 0.2, slant: 1.3, pupil: 0.75, brow: -7, arc: 0, w: 19, smile: -0.7, open: 1, teeth: 2, tilt: 5 }),
  determined: FN({ lid: 0.24, slant: 0.7, brow: -3, arc: 1, w: 12, smile: 0.05, side: 2, tilt: 2 }),
  smug: FN({ lid: 0.5, brow: 0, cock: 10, arc: 4, w: 13, smile: 0.55, side: 7, tilt: -5 }),
  curious: FN({ lid: 0, size: 1.06, cock: 9, brow: 3, arc: 7, w: 5, smile: 0, open: 0.35, round: 1, side: 4, tilt: 8 }),
  aha: FN({ lid: 0, size: 1.14, brow: 9, arc: 9, w: 20, smile: 1, open: 0.95, teeth: 1, tilt: -4 }),
  // serious faces for hard stories (Short #28, owner 2026-12-25: "add some emotion... he is smiling in all the scenes"): none of them smiles
  grim: FN({ lid: 0.2, slant: 0.45, brow: -2, arc: 1, w: 11, smile: -0.3, tilt: 2 }),
  pain: FN({ lid: 0.78, low: 0.35, slant: -1.2, brow: 5, arc: 1, w: 17, smile: -0.75, open: 0.55, teeth: 2, tilt: 7 }),
  strain: FN({ lid: 0.5, low: 0.28, slant: 1, brow: -5, arc: 0, w: 18, smile: -0.55, open: 0.42, teeth: 2, tilt: 4 }),
  exhausted: FN({ lid: 0.52, slant: -0.65, brow: -1, arc: 2, w: 10, smile: -0.4, open: 0.28, tilt: 8 }),
  pray: FN({ lid: 1, slant: -0.75, brow: 2, arc: 2, w: 8, smile: -0.2, tilt: 7 }),
  guilt: FN({ lid: 0.36, slant: -1, brow: 1, arc: 1, w: 10, smile: -0.7, tilt: 10, side: -3 }),
  relief: FN({ lid: 0.24, slant: -0.85, brow: 5, arc: 5, w: 11, smile: -0.05, open: 0.32, tilt: 4 }),
  // Grampsake (2026-12-27): quiet emotional smiles, never comedic. warm = soft closed smile; moved = eyes heavy, small brave smile
  warm: FN({ lid: 0.22, brow: 3, arc: 4, w: 12, smile: 0.6, open: 0, tilt: 3 }),
  moved: FN({ lid: 0.34, slant: -0.7, brow: 3, arc: 3, w: 11, smile: 0.32, open: 0, tilt: 7 }),
  // Grampsake #8 (owner 2026-12-30: "more mature and serious that reflect chivalry"): resolve = brave steady look; solemn = quiet gravity; alarm = worry without the cartoon O-mouth
  resolve: FN({ lid: 0.3, slant: 0.4, brow: -1, arc: 1, w: 11, smile: -0.12, tilt: 1 }),
  solemn: FN({ lid: 0.4, slant: -0.35, brow: 1, arc: 2, w: 10, smile: -0.22, tilt: 5 }),
  alarm: FN({ lid: 0.04, size: 1.05, slant: -0.65, brow: 6, arc: 3, w: 12, smile: -0.45, open: 0.22, tilt: -2 }),
} satisfies Record<string, FaceN>;
export type InkExpr = keyof typeof FACES;
export const mixF = (a: FaceN, b: FaceN, k: number): FaceN => { const o = { ...a }; (Object.keys(a) as (keyof FaceN)[]).forEach((q) => { o[q] = a[q] + (b[q] - a[q]) * k; }); return o; };
// face timeline: keys [time, expression]; each change melts over ~6 frames, brows lead, with a blink inside the change
export const faceAt = (t: number, keys: [number, InkExpr][]): { face: FaceN; blink: number } => {
  let i = 0; keys.forEach((k, j) => { if (t >= k[0]) i = j; });
  if (i === 0) return { face: FACES[keys[0][1]], blink: 0 };
  const s = t - keys[i][0], e = (u: number) => { const c = cl(u, 0, 1); return c * c * (3 - 2 * c); }, a = FACES[keys[i - 1][1]], b = FACES[keys[i][1]];
  const m = mixF(a, b, e(s / 6)), br = mixF(a, b, e((s + 1.5) / 5) + 0.12 * Math.exp(-s / 5) * Math.sin(Math.max(0, s - 4) * 0.7));
  return { face: { ...m, brow: br.brow, slant: br.slant, cock: br.cock, arc: br.arc }, blink: s < 5 ? Math.sin(Math.PI * s / 5) : 0 };
};

export type InkKit = { scarf?: string | null; skin?: string; hair?: "cowlick" | "side" | "bun" | "none"; hairC?: string; hat?: Hat; glasses?: boolean; stache?: boolean; tie?: string; skirt?: string; wear?: Wear };
export const InkHead: React.FC<{ face: FaceN; id: string; kit?: InkKit; look?: P; blink?: number; talk?: number; sway?: number }> = ({ face: F, id, kit = {}, look = [4, 1], blink = 0, talk = 0, sway = 0 }) => {
  const skin = kit.skin ?? INKC.paper, dark = !!kit.skin && parseInt(kit.skin.slice(1, 3), 16) < 170, shade = kit.skin ? shadeOf(kit.skin, 0.86) : INKC.shade, hc = kit.hairC ?? INKC.ink, ink = INKC.ink;
  const tx = 7.5 + look[0] * 0.7, ty = -2 + look[1] * 0.6; // the whole face slides with the gaze: the head reads as a ball that turns
  const eyes: [number, number][] = [[tx - 20, -1], [tx + 21, 1]];
  const lid = Math.max(F.lid, blink), open = Math.max(F.open, talk * (F.round > 0.5 ? 0.9 : 0.62)), mw = F.w * (1 + 0.1 * talk);
  const Eye = ({ x, side }: { x: number; side: number }) => {
    const rx = 12.5 * F.size, ry = 16.5 * F.size, y = ty - 6, inn = -side, top = y - ry + 2 * ry * lid, dy = F.slant * 6.5 * (1 - lid * 0.5);
    const a = x - side * -rx * 1.25, yi = top + (F.slant > 0 ? dy : 0), yo = top + (F.slant < 0 ? -dy * 0.9 : 0), xi = x + inn * rx * 1.25;
    if (lid > 0.86) return <path d={`M${f1(x - rx)} ${f1(y + 3)} Q ${f1(x)} ${f1(y + (F.smile > 0.8 ? -12 : 10))} ${f1(x + rx)} ${f1(y + 3)}`} fill="none" stroke={ink} strokeWidth={4.6} strokeLinecap="round" />;
    const cid = `${id}e${side}`, lowY = y + ry - 2 * ry * F.low, pr = 6.6 * F.pupil, px = x + cl(look[0], -9, 9) * 0.62, py = y + 2 + cl(look[1], -8, 8) * 0.7 + lid * 3;
    return <g><defs><clipPath id={cid}><ellipse cx={x} cy={y} rx={rx} ry={ry} /></clipPath></defs>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" />
      <g clipPath={`url(#${cid})`}>
        <ellipse cx={x} cy={y - ry} rx={rx * 1.2} ry={ry * 0.62} fill="#1E1E1E" opacity={0.07} />
        <circle cx={px} cy={py} r={pr} fill={ink} /><circle cx={px + pr * 0.34} cy={py - pr * 0.38} r={pr * 0.33} fill="#fff" /><circle cx={px - pr * 0.36} cy={py + pr * 0.42} r={pr * 0.15} fill="#fff" />
        <path d={`M${f1(a)} ${f1(yo)} L${f1(xi)} ${f1(yi)} V${f1(y - ry - 9)} H${f1(a)} Z`} fill={skin} />
        {(lid > 0.05 || Math.abs(F.slant) > 0.1) && <path d={`M${f1(a)} ${f1(yo)} L${f1(xi)} ${f1(yi)}`} stroke={ink} strokeWidth={4} />}
        {F.low > 0.02 && <path d={`M${f1(x - rx - 3)} ${f1(lowY + 5)} Q ${f1(x)} ${f1(lowY - 4)} ${f1(x + rx + 3)} ${f1(lowY + 5)} V${f1(y + ry + 9)} H${f1(x - rx - 3)} Z`} fill={skin} stroke={ink} strokeWidth={2.6} />}
      </g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={ink} strokeWidth={3} />
      {/* heavier upper lash line: the classic ink "thick on top" */}
      <path d={`M${f1(x - rx)} ${f1(y - 1)} A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(x + rx)} ${f1(y - 1)}`} fill="none" stroke={ink} strokeWidth={4.6} strokeLinecap="round" /></g>;
  };
  const Brow = ({ x, side }: { x: number; side: number }) => {
    const y = ty - (kit.wear?.hat ? 28 : 31) - F.brow * (kit.wear?.hat ? 0.35 : 1) - (side > 0 ? F.cock : 0) - talk * 2.5, inn = -side, a: P = [x - inn * (side > 0 ? 10 : 13), y + (F.slant < 0 ? -F.slant * 5 : -F.slant * 4)], b: P = [x + inn * 11, y + F.slant * 7], c: P = [x, (a[1] + b[1]) / 2 - F.arc * 1.6];
    const pts = Array.from({ length: 9 }).map((_, i) => { const k = i / 8; return lp(lp(a, c, k), lp(c, b, k), k); });
    return <path d={stroke(pts, (s) => 3.2 + 3.8 * Math.sin(Math.PI * (0.16 + 0.66 * s)))} fill={dark ? "#120D0A" : kit.hairC ? shadeOf(kit.hairC, 0.55) : ink} />;
  };
  // mouth
  const mx = tx + 1 + F.side * 0.6, my = ty + 27;
  const mouth = (() => {
    if (F.round > 0.5) return <ellipse cx={mx} cy={my + 3} rx={5 + 3.5 * open} ry={4 + 8.5 * open} fill={ink} />;
    const cy = my - F.smile * 5, l: P = [mx - mw, cy + F.side * 0.35], r: P = [mx + mw, cy - F.side * 0.55], up = my + F.smile * 6 - open * 4, dn = up + open * 27;
    if (open < 0.06) return <g fill="none" stroke={ink} strokeLinecap="round"><path d={`M${f1(l[0])} ${f1(l[1])} Q ${f1(mx)} ${f1(up + 2)} ${f1(r[0])} ${f1(r[1])}`} strokeWidth={4.4} />
      {F.side > 4 && <path d={`M${f1(r[0] + 3)} ${f1(r[1] - 5)} q 3.5 4 0.5 8`} strokeWidth={2.6} />}</g>;
    const cid = `${id}m`, d = `M${f1(l[0])} ${f1(l[1])} Q ${f1(mx)} ${f1(up)} ${f1(r[0])} ${f1(r[1])} Q ${f1(r[0] - 1)} ${f1(dn)} ${f1(mx)} ${f1(dn)} Q ${f1(l[0] + 1)} ${f1(dn)} ${f1(l[0])} ${f1(l[1])} Z`;
    return <g><defs><clipPath id={cid}><path d={d} /></clipPath></defs><path d={d} fill="#2A1416" />
      <g clipPath={`url(#${cid})`}><ellipse cx={mx + 1} cy={dn - 1} rx={mw * 0.62} ry={6.5} fill="#D4555C" />
        {F.teeth > 0.5 && <path d={`M${f1(l[0])} ${f1(l[1] - 6)} L${f1(l[0])} ${f1(l[1])} Q ${f1(mx)} ${f1(up + 7)} ${f1(r[0])} ${f1(r[1])} V${f1(r[1] - 6)} Z`} fill="#fff" stroke={ink} strokeWidth={1.6} />}
        {F.teeth > 1.5 && <rect x={l[0]} y={dn - 10} width={mw * 2} height={8} fill="#fff" stroke={ink} strokeWidth={1.6} />}</g>
      <path d={d} fill="none" stroke={ink} strokeWidth={4} strokeLinejoin="round" /></g>;
  })();
  const hair = (x: number, a: number, L: number, k: number) => { const s = sway * k; const p0: P = [x, -HR + 5], p1: P = [x + a * 0.15 + s * 0.3, -HR - L], p2: P = [x + a + s, -HR - L * 0.82], p3: P = [x + a * 1.35 + s * 1.3, -HR - L * 0.5];
    return stroke(Array.from({ length: 13 }).map((_, i) => { const u = i / 12; return lp(lp(lp(p0, p1, u), lp(p1, p2, u), u), lp(lp(p1, p2, u), lp(p2, p3, u), u), u); }), (u) => 6.4 - 4 * u); };
  const hid = `${id}h`;
  return <g>
    <defs><clipPath id={hid}><ellipse cx={1.2} cy={-1.1} rx={HR - 3} ry={HR - 4} /></clipPath></defs>
    {kit.hair === "bun" && <g><circle cx={-44} cy={-72} r={22} fill={hc} stroke={ink} strokeWidth={4.5} /><path d="M-55 -79 q 9 -8 18 -1" fill="none" stroke="#fff" strokeWidth={3} opacity={0.3} strokeLinecap="round" /></g>}
    {(kit.hair ?? "cowlick") === "cowlick" && !kit.hat && !kit.wear?.hat && <g fill={hc}><path d={hair(-9, 21, 25, 1)} /><path d={hair(5, 25, 19, 0.8)} /></g>}
    {/* thick-and-thin line: the paper ellipse sits slightly up-right inside the ink ellipse, so the line is heavier low-left */}
    <ellipse cx={0} cy={0} rx={HR + 2.6} ry={HR + 1.6} fill={ink} />
    <ellipse cx={1.2} cy={-1.1} rx={HR - 3} ry={HR - 4} fill={skin} />
    <g clipPath={`url(#${hid})`}><path d={`M-80 -80 H80 V80 H-80 Z M16 -10 m-66 0 a66 65 0 1 0 132 0 a66 65 0 1 0 -132 0 Z`} fillRule="evenodd" fill={shade} />
      {F.smile > 0.8 && [eyes[0][0] - 9, eyes[1][0] + 8].map((x) => <ellipse key={x} cx={x} cy={ty + 17} rx={8} ry={4.6} fill="#E8705F" opacity={dark ? 0.32 : 0.24} />)}
    </g>
    {(kit.hair === "side" || kit.hair === "bun") && <g><path d="M-63 16 C -80 -30 -58 -80 -6 -82 C 32 -84 60 -64 61 -33 C 48 -48 26 -53 4 -49 C -18 -45 -36 -40 -44 -18 C -49 -4 -56 8 -63 16 Z" fill={hc} stroke={ink} strokeWidth={4.6} strokeLinejoin="round" />
      <path d="M-46 -52 Q -26 -72 6 -71 M-52 -30 Q -44 -44 -30 -52" fill="none" stroke="#fff" strokeWidth={3} opacity={0.28} strokeLinecap="round" /></g>}
    <Eye x={eyes[0][0]} side={-1} /><Eye x={eyes[1][0]} side={1} />
    {kit.glasses && <g fill="none" stroke={ink} strokeWidth={4}><circle cx={eyes[0][0]} cy={ty - 6} r={20} fill="#fff" fillOpacity={0.12} /><circle cx={eyes[1][0]} cy={ty - 6} r={20} fill="#fff" fillOpacity={0.12} /><path d={`M${eyes[0][0] + 19} ${ty - 8} Q ${tx + 0.5} ${ty - 13} ${eyes[1][0] - 19} ${ty - 8} M${eyes[0][0] - 20} ${ty - 9} L${-HR + 3} ${ty - 13}`} /></g>}
    <Brow x={eyes[0][0]} side={-1} /><Brow x={eyes[1][0]} side={1} />
    {mouth}
    {kit.stache && <path d={`M${mx} ${my - 9} Q ${mx - 9} ${my - 15} ${mx - 21} ${my - 3} Q ${mx - 9} ${my - 1} ${mx} ${my - 5} Q ${mx + 9} ${my - 1} ${mx + 21} ${my - 4} Q ${mx + 9} ${my - 15} ${mx} ${my - 9} Z`} fill={hc} stroke={ink} strokeWidth={2} />}
    {kit.wear?.hat && <g transform={`translate(0 ${kit.wear.hat === "kerchief" ? 0 : -9})`}><InkHatArt hat={kit.wear.hat} c={kit.wear.hatC} /></g>}
    {kit.hat && kit.hat !== "none" && <g transform={`scale(${HR / 72})`}><HatArt hat={kit.hat} lamp={0} id={`${id}hat`} /></g>}
  </g>;
};

// ---------- the whole figure ----------
// stand() for this rig: feet closer together and almost straight legs, so he stands instead of looking mid-step
export const inkStand = (t: number, ph = 0, base: InkPose = {}): InkPose => stand(t, ph, { ...base, hipY: (base.hipY ?? 0) + 3 }, 1, 0.62) as InkPose;
export type InkPose = Partial<Pose> & { tR?: P; tL?: P }; // tR / tL = hand targets in body space (0,0 = ground under the hips)
export type InkProps = { id: string; x: number; y: number; s?: number; t?: number; flip?: boolean; pose: InkPose; face: FaceN | InkExpr; blink?: number; look?: P; talk?: number;
  kit?: InkKit; wind?: number; gripR?: InkGrip; gripL?: InkGrip; hold?: React.ReactNode; mid?: React.ReactNode; shadow?: boolean; halo?: string; air?: number; headProp?: React.ReactNode;
  // war wounds (Short #28, opt-in): field bandages wrapped round the real limb, a chest wrap, an arm sling, torn cloth; stain = dark blood spot
  wound?: InkWound };
export type InkWound = { legR?: number; legL?: number; armR?: number; armL?: number; chest?: boolean; sling?: boolean; tear?: boolean; dirt?: number; stain?: string | null };
const bone2 = (a: P, tg: P, l1: number, l2: number, side: number) => {
  const dx = tg[0] - a[0], dy = tg[1] - a[1], d0 = Math.hypot(dx, dy) || 1, d = cl(d0, 22, l1 + l2 - 0.5), e: P = d0 > l1 + l2 - 0.5 ? add(a, mul([dx, dy], d / d0)) : tg;
  const phi = Math.atan2(dx, dy) / D, al = Math.acos(cl((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)) / D; return { b: add(a, dv(phi + side * al, l1)), c: e };
};
// where the ankles really end up (leg length included): used by the foot-slide check, tools/ink-feet.mjs
export const inkAnkles = (p: InkPose): [P, P] => { const h: P = [p.hipX ?? 0, -HIP - (p.hipY ?? 0)]; return [bone2(add(h, [-2.5, 0]), p.footL ?? [0, 0], THIGH, SHIN, 1).c, bone2(add(h, [2.5, 0]), p.footR ?? [0, 0], THIGH, SHIN, 1).c]; };
export const Ink: React.FC<InkProps> = ({ id, x, y, s = 1, t = 0, flip, pose: p, face, blink = 0, look, talk = 0, kit = {}, wind = 0.1, gripR = "rest", gripL = "rest", hold, mid, shadow = true, halo, air = 0, headProp, wound }) => {
  const F = typeof face === "string" ? FACES[face] : face, h0 = hash(id), lean = p.lean ?? 0, tilt = (p.tilt ?? 0) + F.tilt * 0.7 + talk * 2 + Math.sin(t * 0.07 + h0) * 1.1;
  const br = Math.sin(t * 0.11 + h0) * 1.2, hip: P = [p.hipX ?? 0, -HIP - (p.hipY ?? 0)], u: P = [Math.sin(lean * D), -Math.cos(lean * D)], r: P = [-u[1], u[0]];
  const neck = add(hip, mul(u, TORSO + br)), sh = add(hip, mul(u, TORSO - 17 + br)), ha = lean * 0.45 + tilt, hu: P = [Math.sin(ha * D), -Math.cos(ha * D)], hc = add(neck, mul(hu, HR + 3));
  const headPt = (o: P): P => add(hc, [o[0] * Math.cos(ha * D) - o[1] * Math.sin(ha * D), o[0] * Math.sin(ha * D) + o[1] * Math.cos(ha * D)]);
  const leg = (side: number, a: P, foot?: P, pit?: number) => { const h = add(hip, [side * 2.5, 0]); if (foot) { const q = bone2(h, foot, THIGH, SHIN, 1); return { a: h, ...q, pit: pit ?? 0 }; }
    const b = add(h, dv(a[0], THIGH)); return { a: h, b, c: add(b, dv(a[0] + a[1], SHIN)), pit: pit ?? -(a[0] + a[1]) * 0.6 }; };
  const arm = (side: number, a: P, tg?: P, hd?: P) => { const o = add(sh, mul(r, side * 5)), g = tg ?? (hd ? headPt(hd) : undefined);
    if (g) { const q1 = bone2(o, g, UPPER, LOWER, 1), q2 = bone2(o, g, UPPER, LOWER, -1); return { a: o, ...(q1.b[1] > q2.b[1] ? q1 : q2) }; }
    const b = add(o, dv(a[0], UPPER)); return { a: o, b, c: add(b, dv(a[0] + a[1], LOWER)) }; };
  const lL = leg(-1, p.legL ?? [-6, 2], p.footL, p.ftL), lR = leg(1, p.legR ?? [6, -2], p.footR, p.ftR), aL = arm(1, p.armL ?? [10, 10], p.tL, p.hL), aR = arm(-1, p.armR ?? [-8, 8], p.tR, p.hR);
  const hAng = (q: { b: P; c: P }, g: InkGrip, w?: number) => { const a = Math.atan2(q.c[1] - q.b[1], q.c[0] - q.b[0]) / D; return a + (w ?? (g === "rest" ? cl(wrap(90 - a) * 0.3, -24, 24) : 0)); };
  const LW = taper(12.5, 10.5, 9), AW = taper(10.5, 9, 8), cut = (q: { a: P; b: P; c: P }) => limbPts(q.a, q.b, q.c);
  const spine = Array.from({ length: 9 }).map((_, i) => { const k = i / 8, b = Math.sin(Math.PI * k) * (lean * 0.12 + 2.2); return add(add(hip, mul(u, (TORSO + br + 2) * k)), mul(r, -b)); });
  const Shoe = ({ q, c }: { q: { c: P; pit: number }; c: string }) => <g transform={`translate(${f1(q.c[0])} ${f1(q.c[1])}) rotate(${f1(q.pit)})`}>
    {W ? <WearShoe c={W.boots ?? W.shoe ?? "#26262B"} far={c === INKC.far} /> : <><path d="M-7 -7 Q 0 -9.5 6 -6 Q 10 -2.5 16 -1.6 Q 23 -0.4 22.5 5 Q 22.4 7 20 7 H-7 Q-9.5 7 -9.2 3 Q-9 -4 -7 -7 Z" fill={c} /><path d="M9 -2.6 Q 15 -0.8 18.4 1" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" opacity={0.3} /></>}</g>;
  const handF = (q: { b: P; c: P }, g: InkGrip, far: boolean, part: "all" | "back" | "front", w?: number) => { const a = hAng(q, g, w), up = Math.cos(a * D) < -0.05 ? 1 : -1;
    return <g transform={`translate(${f1(q.c[0])} ${f1(q.c[1])}) rotate(${f1(a)}) scale(0.98)`}><InkHand grip={g} part={part} th={up} c={kit.skin ? (far ? shadeOf(kit.skin, 0.88) : kit.skin) : far ? "#DDD5C6" : INKC.paper} /></g>; };
  const wrapG = (g: InkGrip) => g === "hold" || g === "pinch";
  // scarf tails: hang down the back when still, stream out behind when moving; a travelling wave gives the cloth its lag
  const sc = kit.scarf === undefined ? (kit.wear ? null : INKC.scarf) : kit.scarf, W = kit.wear;
  const tails = W && (W.skirt || W.style === "lab" || W.style === "coat" || W.style === "kappogi"), local = `translate(${f1(hip[0])} ${f1(hip[1])}) rotate(${f1(lean)}) scale(1 ${f1((TORSO + br) / TORSO)})`;
  const Tail = ({ L, k, w, da }: { L: number; k: number; w: number; da: number }) => {
    const pts: P[] = []; let q = add(neck, add(mul(hu, 2), [-15, 2 + da * 0.2])), a0 = -(16 + 70 * cl(wind, 0, 1)) + da * (0.2 + 0.8 * wind);
    for (let i = 0; i <= 16; i++) { const v = i / 16; pts.push(q); const a = a0 - lean * 0.2 * v + (7 + 15 * wind) * v * Math.sin(t * (0.11 + 0.2 * wind) + h0 + k - v * 4.6) + (1 - wind) * 9 * v; q = add(q, dv(a, L / 16)); }
    const dir = Math.atan2(pts[16][1] - pts[14][1], pts[16][0] - pts[14][0]) / D, col = k ? shadeOf(sc!, 0.8) : sc!;
    return <g><g transform={`translate(${f1(pts[16][0])} ${f1(pts[16][1])}) rotate(${f1(dir)})`} stroke={INKC.ink} strokeWidth={3} strokeLinecap="round">{[-6, 0, 6].map((v) => <path key={v} d={`M0 ${v} l11 ${v * 0.25}`} />)}</g>
      <path d={stroke(pts, (v) => w * (0.8 + 0.25 * v), true)} fill={col} stroke={INKC.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={"M" + pts.slice(2, 13).map((v) => `${f1(v[0])} ${f1(v[1] + 2)}`).join("L")} fill="none" stroke={INKC.ink} strokeWidth={1.8} strokeLinecap="round" opacity={0.28} /></g>; };
  // a field bandage round limb segment a->b at k (0..1): white wrap across the limb, two wrap lines, an optional dark stain
  const BandAt = ({ a, b, k, w = 30, st }: { a: P; b: P; k: number; w?: number; st?: string | null }) => { const c = add(a, mul(add(b, mul(a, -1)), k)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) / D;
    return <g transform={`translate(${f1(c[0])} ${f1(c[1])}) rotate(${f1(ang)})`}><rect x={-15} y={-w / 2} width={30} height={w} rx={5} fill="#F4F1E8" stroke={INKC.ink} strokeWidth={3.2} />
      <path d={`M-6 ${-w / 2 + 2} L-2 ${w / 2 - 2} M6 ${-w / 2 + 2} L10 ${w / 2 - 2}`} stroke="#BDB6A6" strokeWidth={2.2} />{st && <ellipse cx={2} cy={2} rx={7} ry={5.5} fill={st} opacity={0.85} />}</g>; };
  const WN = wound, wst = WN?.stain === undefined ? "#7A2A20" : WN.stain;
  const legW = WN && <g>{WN.legR !== undefined && <BandAt a={lR.a} b={lR.b} k={WN.legR} w={34} st={wst} />}{WN.legL !== undefined && <BandAt a={lL.a} b={lL.b} k={WN.legL} w={34} st={null} />}
    {WN.tear && <path d={`M${f1(lR.b[0] - 12)} ${f1(lR.b[1] + 4)} l 6 10 l 5 -7 l 6 9 l 6 -8`} fill="#3A3A2A" stroke={INKC.ink} strokeWidth={2.4} strokeLinejoin="round" />}</g>;
  const torsoW = WN && <g transform={local}>{WN.dirt && <g fill="#3A2E22" opacity={0.22 * WN.dirt}><ellipse cx={-6} cy={-40} rx={14} ry={9} /><ellipse cx={8} cy={-76} rx={10} ry={6} /><ellipse cx={-10} cy={-12} rx={9} ry={6} /></g>}
    {WN.chest && <g><path d="M-22 -62 L22 -78 L24 -60 L-20 -44 Z" fill="#F4F1E8" stroke={INKC.ink} strokeWidth={3.2} strokeLinejoin="round" /><path d="M-8 -66 L-6 -50 M8 -71 L10 -56" stroke="#BDB6A6" strokeWidth={2.2} />{wst && <ellipse cx={4} cy={-62} rx={8} ry={6} fill={wst} opacity={0.85} />}</g>}
    {WN.sling && <path d="M-16 -98 L16 -36 L-14 -30 Z" fill="#F4F1E8" stroke={INKC.ink} strokeWidth={3.2} strokeLinejoin="round" opacity={0.95} />}</g>;
  const armW = WN && <g>{WN.armR !== undefined && <BandAt a={aR.a} b={aR.b} k={WN.armR} w={27} st={wst} />}{WN.armL !== undefined && <BandAt a={aL.a} b={aL.b} k={WN.armL} w={27} st={null} />}</g>;
  const raised = !headProp && aR.c[1] < neck[1] - 12;
  const lift = Math.max(0, air), fx = (lL.c[0] + lR.c[0]) / 2 + 6;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {shadow && <ellipse cx={fx} cy={2 + lift} rx={cl(40 + Math.abs(lL.c[0] - lR.c[0]) * 0.42, 40, 92) * (1 - cl(lift / 260, 0, 0.5))} ry={7.5} fill="#1E1E1E" opacity={0.17 * (1 - cl(lift / 260, 0, 0.6))} />}
    <g transform={p.sx || p.sy ? `scale(${p.sx ?? 1} ${p.sy ?? 1})` : undefined}>
      {/* night scenes: a pale rim round the dark limbs so the figure stays readable */}
      {halo && <g fill={halo} stroke={halo} strokeWidth={5} strokeLinejoin="round">{[lL, lR].map((q, i) => <path key={i} d={stroke(cut(q), LW)} />)}{[aL, aR].map((q, i) => <path key={i} d={stroke(cut(q), AW)} />)}<path d={stroke(spine, taper(15, 13.5, 13))} /><circle cx={hc[0]} cy={hc[1]} r={HR + 2} /></g>}
      {sc && <><Tail L={104} k={1.3} w={16} da={10} /><Tail L={122} k={0} w={18} da={-6} /></>}
      <path d={stroke(cut(aL), AW)} fill={INKC.far} />{W && <><WearDefs w={W} id={id} /><Sleeve w={W} q={aL} far id={id} /></>}{handF(aL, gripL, true, wrapG(gripL) ? "back" : "all", p.wrL)}
      <path d={stroke(cut(lL), LW)} fill={INKC.far} />{W && <PantLeg w={W} q={lL} far />}<Shoe q={lL} c={INKC.far} />
      <path d={stroke(cut(lR), LW)} fill={INKC.ink} />{W && <PantLeg w={W} q={lR} />}<Shoe q={lR} c={INKC.ink} />
      <path d={stroke(spine, taper(13.5, 13, 12.6))} fill={INKC.ink} />
      {W && <><g transform={local}><Pelvis w={W} /></g>{W.skirt && <Tails c={W.skirt} hip={hip} kn={[lL.b, lR.b]} len={W.style === "kappogi" ? 112 : 78} from={10} folds={3} />}
        {tails && W.style !== "shirt" && !(W.skirt && W.style !== "kappogi") && <Tails c={W.c} hip={hip} kn={[lL.b, lR.b]} len={W.style === "kappogi" ? 78 : 70} open={W.style !== "kappogi"} from={14} />}<g transform={local}><TorsoWear w={W} id={id} /></g></>}
      {kit.skirt && (() => { const w = add(hip, mul(u, 30)), k = (lL.b[0] + lR.b[0]) / 2, hy = hip[1] + 78, a = Math.min(lL.b[0], lR.b[0]) - 20, b = Math.max(lL.b[0], lR.b[0]) + 18;
        return <g><path d={`M${f1(w[0] - 12)} ${f1(w[1])} Q ${f1(hip[0] - 22)} ${f1(hip[1])} ${f1(a)} ${f1(hy)} Q ${f1(k)} ${f1(hy + 10)} ${f1(b)} ${f1(hy)} Q ${f1(hip[0] + 24)} ${f1(hip[1])} ${f1(w[0] + 12)} ${f1(w[1])} Z`} fill={kit.skirt} stroke={INKC.ink} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M${f1(hip[0] - 4)} ${f1(hip[1] - 4)} L${f1(k - 12)} ${f1(hy - 4)} M${f1(hip[0] + 8)} ${f1(hip[1] + 4)} L${f1(k + 12)} ${f1(hy - 6)}`} stroke={INKC.ink} strokeWidth={2.4} opacity={0.35} strokeLinecap="round" /></g>; })()}
      {kit.tie && <path d={`M0 0 L7 7 L4 12 L9 46 L0 56 L-9 46 L-4 12 L-7 7 Z`} transform={`translate(${f1(neck[0] + 5)} ${f1(neck[1] + 4)}) rotate(${f1(lean)})`} fill={kit.tie} stroke={INKC.ink} strokeWidth={3.4} strokeLinejoin="round" />}
      {legW}{torsoW}
      {raised && <><path d={stroke(cut(aR), AW)} fill={INKC.ink} />{W && <Sleeve w={W} q={aR} id={id} />}</>}
      <g transform={`translate(${f1(hc[0])} ${f1(hc[1])}) rotate(${f1(ha)})`}><InkHead face={F} id={id} kit={kit} look={look} blink={blink} talk={talk} sway={-7 * wind + 2.5 * Math.sin(t * 0.13 + h0) - lean * 0.15} />{headProp}</g>
      {sc && <g transform={`translate(${f1(neck[0] + hu[0] * 2)} ${f1(neck[1] + hu[1] * 2)}) rotate(${f1(ha * 0.6)})`}>
        <path d="M-24 -9 Q 0 3 25 -9 Q 31 -2 27 8 Q 2 20 -24 9 Q -31 0 -24 -9 Z" fill={sc} stroke={INKC.ink} strokeWidth={4.4} strokeLinejoin="round" />
        <path d="M-15 0 Q 2 9 19 0 M-6 9 Q 6 12 14 8" fill="none" stroke={INKC.ink} strokeWidth={2} strokeLinecap="round" opacity={0.35} /><path d="M-19 -3 Q -6 3 4 3" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.35} /></g>}
      {wrapG(gripR) && handF(aR, gripR, false, "back", p.wrR)}
      {hold && <g transform={`translate(${f1(aR.c[0])} ${f1(aR.c[1])}) rotate(${f1(hAng(aR, gripR, p.wrR))})`}>{hold}</g>}
      {mid}{wrapG(gripL) && handF(aL, gripL, true, "front", p.wrL)}
      {!raised && <><path d={stroke(cut(aR), AW)} fill={INKC.ink} />{W && <Sleeve w={W} q={aR} id={id} />}</>}{handF(aR, gripR, false, wrapG(gripR) ? "front" : "all", p.wrR)}{armW}
    </g>
  </g>;
};
