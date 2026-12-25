// Clothes for the Ink stickman, rig v17 (owner 2026-12-25: "give full cloths to the characters according to the scripts that they realistically have").
// Garments follow the thin body: slim sleeves and trouser legs drawn as outlined cloth over the ink limb, a narrow fitted top. He must still read
// as a stickman, so nothing here is wider than about a quarter of the head. Local torso frame: 0,0 = hips, -104 = neck, +x = the way he faces.
import React from "react";
import { shadeOf } from "./char";
import { INKC, limbPts, stroke } from "./ink-geo";

type P = [number, number];
const ink = INKC.ink, L = { fill: "none", stroke: ink, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
export type Style = "shirt" | "suit" | "uniform" | "work" | "lab" | "vest" | "cardigan" | "sweater" | "puffer" | "coat" | "kappogi" | "hivis";
export type InkHat = "hardhat" | "bucket" | "straw" | "beanie" | "kerchief" | "crewcap" | "pilot" | "helmet" | "medic" | "capt";
export type Wear = { style: Style; c: string; sleeve?: string; short?: boolean; inner?: string; tie?: string; cuff?: string; pants?: string; belt?: string; shoe?: string; boots?: string;
  skirt?: string; check?: string; stripes?: number; badge?: boolean; pens?: boolean; towel?: string; scarfC?: string; life?: boolean; strap?: boolean; hat?: InkHat; hatC?: string; wings?: boolean };

const offs = (pts: P[], d: number): P[] => pts.map((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)], dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1; return [p[0] - (dy / l) * d, p[1] + (dx / l) * d]; });
// one cloth tube over a limb: outline, soft shade on the back edge, a crease inside the bent joint, an optional cuff
const ClothLimb: React.FC<{ q: { a: P; b: P; c: P }; w0: number; w1: number; c: string; end: number; cuff?: string; pat?: string }> = ({ q, w0, w1, c, end, cuff, pat }) => {
  const all = limbPts(q.a, q.b, q.c, 0.2), n = Math.round((all.length - 1) * end), pts = all.slice(0, n + 1), w = (s: number) => w0 + (w1 - w0) * s, d = stroke(pts, w), cp = pts.slice(-4);
  const ux = q.b[0] - q.a[0], uy = q.b[1] - q.a[1], vx = q.c[0] - q.b[0], vy = q.c[1] - q.b[1], cr = (ux * vy - uy * vx) / (Math.hypot(ux, uy) * Math.hypot(vx, vy) || 1), sgn = cr > 0 ? 1 : -1, k = Math.min(1, Math.abs(cr) * 1.4);
  const m = offs(all.slice(8, 15), sgn * w0 * 0.42), t = offs(all.slice(8, 15), sgn * w0 * -0.02);
  return <g><path d={d} fill={c} stroke={ink} strokeWidth={3.8} strokeLinejoin="round" />{pat && <path d={d} fill={`url(#${pat})`} />}
    <path d={stroke(offs(pts, w0 * 0.27), (s) => w(s) * 0.34)} fill={ink} opacity={0.13} />
    {k > 0.25 && <path d={`M${m[1]} L${t[2]} M${m[4]} L${t[4]}`} {...L} strokeWidth={1.9} opacity={0.5 * k} />}
    {cuff && <path d={stroke(cp, () => w1 + 1.6, true)} fill={cuff} stroke={ink} strokeWidth={3.2} strokeLinejoin="round" />}</g>;
};
export const checkId = (id: string) => `${id}chk`;
export const WearDefs: React.FC<{ w: Wear; id: string }> = ({ w, id }) => w.check ? <defs><pattern id={checkId(id)} width={13} height={13} patternUnits="userSpaceOnUse"><path d="M3 0 V13 M0 3 H13" stroke={w.check} strokeWidth={3} opacity={0.75} /><path d="M9.5 0 V13 M0 9.5 H13" stroke={w.check} strokeWidth={1.2} opacity={0.7} /></pattern></defs> : null;

export const Sleeve: React.FC<{ w: Wear; q: { a: P; b: P; c: P }; far?: boolean; id: string }> = ({ w, q, far, id }) => {
  const c0 = w.sleeve ?? w.c, c = far ? shadeOf(c0, 0.8) : c0, puff = w.style === "puffer" ? 4 : w.style === "kappogi" ? 2.5 : 0, cu = w.cuff ?? (["suit", "uniform", "lab"].includes(w.style) ? w.inner : w.style === "work" ? c0 : undefined);
  const gold = w.style === "uniform" && w.stripes ? limbPts(q.a, q.b, q.c, 0.2) : null;
  return <g><ClothLimb q={q} w0={16 + puff} w1={12.5 + puff} c={c} end={w.short ? 0.42 : 0.93} cuff={w.short ? undefined : cu ? (far ? shadeOf(cu, 0.85) : cu) : undefined} pat={w.check ? checkId(id) : undefined} />
    {gold && Array.from({ length: w.stripes! }).map((_, i) => { const j = 17 - i * 1, p = gold[j], o = gold[j - 1], dx = p[0] - o[0], dy = p[1] - o[1], l = Math.hypot(dx, dy) || 1; return <path key={i} d={`M${p[0] - (dy / l) * 5.6} ${p[1] + (dx / l) * 5.6} L${p[0] + (dy / l) * 5.6} ${p[1] - (dx / l) * 5.6}`} stroke="#F2C230" strokeWidth={2.8} />; })}</g>;
};
export const PantLeg: React.FC<{ w: Wear; q: { a: P; b: P; c: P }; far?: boolean }> = ({ w, q, far }) => { const s = (c: string) => (far ? shadeOf(c, 0.78) : c);
  return <g>{w.pants && <ClothLimb q={q} w0={19} w1={14.5} c={s(w.pants)} end={0.97} />}
    {w.boots && <path d={stroke(limbPts(q.a, q.b, q.c, 0.2).slice(15), () => 17.5, true)} fill={s(w.boots)} stroke={ink} strokeWidth={3.8} strokeLinejoin="round" />}</g>; };
export const WearShoe: React.FC<{ c: string; far?: boolean }> = ({ c, far }) => { const k = far ? shadeOf(c, 0.78) : c; return <g>
  <path d="M-8.5 -8 Q 0 -11 7 -7 Q 11 -3.2 17 -2.2 Q 25 -0.8 24.6 5 H-10.5 Q-11 -4 -8.5 -8 Z" fill={k} stroke={ink} strokeWidth={3} strokeLinejoin="round" /><path d="M-11 6.4 H25" stroke={ink} strokeWidth={4} strokeLinecap="round" /><path d="M10 -3 Q 16 -1.4 20 0.4" {...L} stroke="#fff" strokeWidth={1.9} opacity={0.45} /></g>; };
export const Pelvis: React.FC<{ w: Wear }> = ({ w }) => w.pants ? <g><path d="M-10.5 -14 H11 L12 4 Q 0 10 -11.5 4 Z" fill={w.pants} /><path d="M-10.8 -14 L-11.6 3 M11.2 -14 L12.2 3" {...L} strokeWidth={3.6} /></g> : null;

// a tail that hangs from the hips over the thighs (lab coat, long coat, skirt, kappogi): the hem follows both knees
export const Tails: React.FC<{ c: string; hip: P; kn: [P, P]; len: number; open?: boolean; from?: number; folds?: number }> = ({ c, hip, kn, len, open, from = 6, folds = 2 }) => {
  const k = len / 74, at = (p: P): P => [hip[0] + (p[0] - hip[0]) * k, hip[1] + (p[1] - hip[1]) * k], A = at(kn[0]), B = at(kn[1]), bk = A[0] < B[0] ? A : B, fr = A[0] < B[0] ? B : A;
  const b: P = [bk[0] - 13, bk[1] + 2], f: P = [fr[0] + (open ? 9 : 13), fr[1] + 2], t = hip[1] - from;
  return <g><path d={`M${hip[0] - 13} ${t} Q ${hip[0] - 17} ${hip[1] + 14} ${b[0]} ${b[1]} Q ${(b[0] + f[0]) / 2} ${Math.max(b[1], f[1]) + 7} ${f[0]} ${f[1]} Q ${hip[0] + 19} ${hip[1] + 12} ${hip[0] + 13} ${t} Z`} fill={c} stroke={ink} strokeWidth={3.8} strokeLinejoin="round" />
    {Array.from({ length: folds }).map((_, i) => { const u = (i + 1) / (folds + 1); return <path key={i} d={`M${hip[0] - 7 + 15 * u} ${hip[1] + 8} L${b[0] + (f[0] - b[0]) * u} ${b[1] + (f[1] - b[1]) * u - 5}`} {...L} strokeWidth={1.9} opacity={0.35} />; })}
    {open && <path d={`M${hip[0] + 9} ${t} L${f[0] - 9} ${f[1] - 1}`} {...L} strokeWidth={2.8} />}</g>;
};

const Collar: React.FC<{ c: string }> = ({ c }) => <path d="M-8 -104 L-9 -93 L4 -88 L6 -95 L14 -88 L16 -99 L11 -105 Z" fill={c} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" />;
const Tie: React.FC<{ c: string; to?: number }> = ({ c, to = -34 }) => <g><path d={`M3 -93 L11 -93 L9.4 -85 L13 ${to - 8} L7.5 ${to} L2 ${to - 8} L5 -85 Z`} fill={c} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" /><path d={`M5.5 -72 L10.5 -77 M4.8 -58 L11.4 -64`} stroke="#fff" strokeWidth={2} opacity={0.4} /></g>;
const Btn = ({ x, y, c = "#fff" }: { x: number; y: number; c?: string }) => <circle cx={x} cy={y} r={2.3} fill={c} stroke={ink} strokeWidth={1.5} />;
const Pocket = ({ x, y, w = 10, h = 11, c = "none" }: { x: number; y: number; w?: number; h?: number; c?: string }) => <path d={`M${x} ${y} h${w} v${h} h${-w} Z M${x} ${y + 3.6} h${w}`} fill={c} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />;
const V: React.FC<{ inner: string; tie?: string; d?: string }> = ({ inner, tie, d = "M-6 -103 L15 -103 L8 -56 Z" }) => <g><path d={d} fill={inner} stroke={ink} strokeWidth={2.4} strokeLinejoin="round" />{tie && <Tie c={tie} to={-54} />}<Collar c={inner} /></g>;

export const TorsoWear: React.FC<{ w: Wear; id: string }> = ({ w, id }) => {
  const S = w.style, tucked = S === "shirt" || S === "hivis" ? !!w.belt : false, hem = tucked ? -9 : S === "vest" || S === "work" || S === "suit" || S === "uniform" || S === "puffer" || S === "cardigan" || S === "hivis" ? 12 : 6;
  const wd = S === "puffer" ? 4 : S === "coat" || S === "kappogi" ? 2 : 0, sh = 15.5 + wd, ws = 12.5 + wd, c = w.c;
  const body = `M-7 -103 Q ${-sh} -101 ${-sh} -88 Q ${-ws - 2.5} -58 ${-ws} -34 L${-ws - 1.5} ${hem} Q 0 ${hem + 5} ${ws + 2.5} ${hem} L${ws + 1} -36 Q ${sh + 3} -62 ${sh + 1.5} -88 Q ${sh} -102 9 -103 Z`, cid = `${id}tw`;
  return <g>
    <defs><clipPath id={cid}><path d={body} /></clipPath></defs>
    <path d={body} fill={c} stroke={ink} strokeWidth={3.8} strokeLinejoin="round" />
    <g clipPath={`url(#${cid})`}>
      {w.check && S !== "vest" && <rect x={-30} y={-110} width={60} height={140} fill={`url(#${checkId(id)})`} />}
      <path d={`M-30 -110 H-8 Q -5 -50 -7 30 H-30 Z`} fill={ink} opacity={0.13} />
      {S === "puffer" && [-84, -66, -48, -30, -12].map((y) => <path key={y} d={`M-24 ${y} Q 0 ${y + 7} 24 ${y}`} {...L} strokeWidth={2.2} opacity={0.6} />)}
      {S === "sweater" && <><path d={`M-24 ${hem - 7} Q 0 ${hem - 2} 24 ${hem - 7}`} {...L} strokeWidth={2} opacity={0.55} />{[-9, -3, 3, 9].map((x) => <path key={x} d={`M${x} ${hem - 4} v9`} {...L} strokeWidth={1.5} opacity={0.4} />)}</>}
      {S === "hivis" && <><path d="M-24 -40 Q 0 -35 24 -40" fill="none" stroke="#E8ECEE" strokeWidth={8} /><path d="M-7 -104 L-7 -38 M13 -104 L13 -38" fill="none" stroke="#E8ECEE" strokeWidth={6} /></>}
      {S === "kappogi" && <><path d="M-24 -30 Q 0 -25 24 -30" {...L} strokeWidth={2} opacity={0.4} /></>}
    </g>
    {S === "shirt" && <><path d={`M7.5 -90 L7 ${hem + 2}`} {...L} strokeWidth={1.9} opacity={0.6} />{!w.tie && [-78, -60, -42, -24].map((y) => <circle key={y} cx={7.4} cy={y} r={1.6} fill={ink} />)}<Collar c={shadeOf(c, 1)} />{w.tie && <Tie c={w.tie} />}<Pocket x={-9} y={-70} w={9} /></>}
    {(S === "suit" || S === "lab" || S === "coat") && <><V inner={w.inner ?? "#F6F3EC"} tie={w.tie} />
      <path d={`M-7 -103 L-12 -84 L-5 -80 L-8 -76 L8 -54 L-1 -80 Z M14 -103 L19 -85 L14 -80 L16 -76 L8 -54 L12 -80 Z`} fill={shadeOf(c, S === "lab" ? 0.95 : 0.84)} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" />
      <path d={`M8 -54 L7.5 ${hem + 3}`} {...L} strokeWidth={2.4} /><Btn x={4} y={-46} c={S === "lab" ? "#fff" : shadeOf(c, 0.6)} /><Btn x={4} y={-28} c={S === "lab" ? "#fff" : shadeOf(c, 0.6)} /><path d="M-11 -18 h10" {...L} strokeWidth={2.2} opacity={0.7} /></>}
    {S === "uniform" && <><V inner="#F8F6F0" tie={w.tie ?? "#151A26"} /><path d={`M-7 -103 L-12 -84 L-5 -80 L-8 -76 L9 -52 L-1 -80 Z M14 -103 L19 -85 L14 -80 L16 -76 L9 -52 L12 -80 Z`} fill={shadeOf(c, 1.25)} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" />
      {[-44, -28, -12].map((y) => <g key={y}><Btn x={-1} y={y} c="#F2C230" /><Btn x={11} y={y} c="#F2C230" /></g>)}{w.wings && <path d="M-13 -66 q 5 -5 9 0 q 1.5 -3 3 0 q 4 -5 8 0" transform="translate(-3 0)" fill="none" stroke="#F2C230" strokeWidth={3} strokeLinecap="round" />}</>}
    {S === "work" && <><V inner={w.inner ?? "#F6F3EC"} tie={w.tie} d="M-6 -103 L15 -103 L8 -74 Z" /><path d="M-8 -104 L-12 -90 L2 -80 L4 -92 Z M15 -104 L19 -91 L11 -80 L10 -92 Z" fill={shadeOf(c, 0.9)} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" />
      <path d={`M8 -76 L7.5 ${hem + 3}`} {...L} strokeWidth={2.4} /><path d={`M8 -76 L7.5 ${hem + 3}`} stroke="#E8ECEE" strokeWidth={1} strokeDasharray="2 3" /><Pocket x={-11} y={-62} w={12} h={13} c={shadeOf(c, 0.94)} /><path d="M-11 -20 l9 5" {...L} strokeWidth={2.2} /></>}
    {S === "vest" && <><path d="M-6 -103 L15 -103 L9 -70 L3 -70 Z" fill={w.inner ?? w.sleeve ?? "#fff"} stroke={ink} strokeWidth={2.4} strokeLinejoin="round" />{w.check && <path d="M-6 -103 L15 -103 L9 -70 L3 -70 Z" fill={`url(#${checkId(id)})`} />}<Collar c={w.sleeve ?? "#fff"} /><path d={`M6.5 -70 L6.5 ${hem + 3}`} {...L} strokeWidth={2.4} />
      <Pocket x={-12} y={-64} w={12} h={12} c={shadeOf(c, 0.92)} /><Pocket x={-12.5} y={-26} w={14} h={17} c={shadeOf(c, 0.92)} /><Pocket x={9} y={-26} w={6} h={16} c={shadeOf(c, 0.92)} /></>}
    {S === "cardigan" && <><path d="M-6 -103 L15 -103 L7 -52 Z" fill={w.inner ?? "#F6F3EC"} stroke={ink} strokeWidth={2.4} strokeLinejoin="round" /><Collar c={w.inner ?? "#F6F3EC"} /><path d={`M7 -52 L7 ${hem + 3}`} {...L} strokeWidth={2.4} />{[-44, -28, -12].map((y) => <Btn key={y} x={3} y={y} />)}</>}
    {S === "sweater" && <path d="M-9 -101 Q 3 -91 16 -101 L15 -106 Q 3 -98 -8 -106 Z" fill={shadeOf(c, 0.86)} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" />}
    {S === "puffer" && <><path d="M-11 -99 Q 3 -90 18 -99 L17 -110 Q 3 -102 -10 -110 Z" fill={shadeOf(c, 0.88)} stroke={ink} strokeWidth={3} strokeLinejoin="round" /><path d={`M8 -94 L8 ${hem + 3}`} {...L} strokeWidth={2.6} /></>}
    {S === "kappogi" && <><path d="M-8 -104 L-7 -84 H13 L15 -104 Z" fill={w.inner ?? "#46618F"} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" /><path d="M0 -104 L6 -90 L11 -104" fill="#fff" stroke={ink} strokeWidth={2.2} strokeLinejoin="round" /><Pocket x={-2} y={-22} w={13} h={13} /></>}
    {S === "hivis" && <><path d={`M3 -98 L3 ${hem + 2}`} {...L} strokeWidth={2.4} /><Collar c={w.inner ?? "#33415C"} /></>}
    {w.pens && <path d="M-8 -66 v7 M-4.5 -66 v7" stroke="#2F6DB5" strokeWidth={2.6} strokeLinecap="round" />}
    {w.badge && <g><rect x={-12} y={-82} width={11} height={7} rx={1.5} fill="#fff" stroke={ink} strokeWidth={1.8} /><path d="M-9.5 -78.5 h6" stroke="#2F6DB5" strokeWidth={1.8} /></g>}
    {tucked && <g><path d="M-13.5 -11 Q 0 -7 14.5 -11 L14.5 -4.5 Q 0 -0.5 -13.5 -4.5 Z" fill={w.belt} stroke={ink} strokeWidth={2.4} strokeLinejoin="round" /><rect x={3} y={-10} width={8} height={7} rx={1.4} fill="#D9C27A" stroke={ink} strokeWidth={1.7} /></g>}
    {w.life && <g><path d="M-9 -106 Q-17 -100 -14 -52 Q-13 -46 -6 -46 L4 -46 Q 4 -76 -1 -96 Q 4 -91 9 -96 Q 6 -76 6 -46 L13 -46 Q 19 -47 19 -54 Q 22 -98 15 -106 Q 3 -96 -9 -106 Z" fill="#FFD426" stroke={ink} strokeWidth={3} strokeLinejoin="round" /><path d="M-14 -58 H19" stroke={ink} strokeWidth={3} /><rect x={1} y={-61} width={8} height={7} fill="#fff" stroke={ink} strokeWidth={1.7} /></g>}
    {w.towel && <path d="M-11 -106 Q 3 -92 17 -106 L20 -98 Q 17 -90 15 -88 L17 -62 L8 -60 L7 -88 Q -2 -88 -5 -84 L-4 -58 L-13 -60 L-13 -96 Z" fill={w.towel} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" />}
    {w.scarfC && <g><path d="M-10 -106 Q 3 -96 17 -106 L18 -96 Q 4 -85 -11 -96 Z" fill={w.scarfC} stroke={ink} strokeWidth={2.8} strokeLinejoin="round" /><path d="M6 -92 L0 -74 L9 -78 L15 -72 L12 -92 Z" fill={w.scarfC} stroke={ink} strokeWidth={2.6} strokeLinejoin="round" /></g>}
    {w.strap && <path d="M-7 -103 Q -6 -74 5 -58 M14 -103 Q 16 -76 9 -58" {...L} strokeWidth={2.6} />}
  </g>;
};

export const InkHatArt: React.FC<{ hat: InkHat; c?: string }> = ({ hat, c }) => {
  const o = { stroke: ink, strokeWidth: 4.6, strokeLinejoin: "round" as const }, hi = { ...L, stroke: "#fff", strokeWidth: 4, opacity: 0.45 };
  switch (hat) {
    case "hardhat": return <g><path d="M-61 -40 C -64 -92 -28 -108 4 -108 C 40 -108 64 -84 62 -42 Z" fill={c ?? "#FFC72E"} {...o} /><path d="M-14 -107 Q -4 -84 -8 -44 M14 -108 Q 26 -84 26 -44" {...L} strokeWidth={2.6} opacity={0.5} /><path d="M-66 -46 Q 4 -34 70 -48 Q 88 -46 88 -38 Q 6 -22 -66 -34 Z" fill={c ? shadeOf(c, 0.9) : "#F2B51A"} {...o} /><path d="M-44 -74 Q -36 -92 -20 -97" {...hi} /></g>;
    case "bucket": return <g><path d="M-50 -58 L-41 -102 Q 4 -114 46 -102 L55 -58 Z" fill={c ?? "#B9A777"} {...o} /><path d="M-52 -64 Q 2 -52 57 -64" {...L} strokeWidth={2.4} opacity={0.6} /><path d="M-53 -62 Q 2 -50 58 -62 L 82 -40 Q 4 -22 -76 -40 Z" fill={c ? shadeOf(c, 0.9) : "#A89668"} {...o} /><path d="M-62 -46 Q 2 -32 68 -46" {...L} strokeWidth={1.8} strokeDasharray="6 5" opacity={0.5} /><path d="M-32 -92 Q -14 -99 4 -99" {...hi} /></g>;
    case "straw": return <g><path d="M-48 -52 C -46 -104 -18 -110 4 -110 C 30 -110 50 -100 52 -52 Z" fill={c ?? "#EBCB7A"} {...o} /><path d="M-49 -62 Q 2 -48 53 -62 L52 -50 Q 2 -36 -48 -50 Z" fill="#3E5F8F" {...o} strokeWidth={3} /><path d="M-104 -42 Q -50 -64 -48 -52 Q 2 -36 52 -52 Q 58 -64 110 -44 Q 100 -26 2 -28 Q -94 -26 -104 -42 Z" fill={c ?? "#EBCB7A"} {...o} />
      <path d="M-84 -40 Q 2 -24 90 -42 M-36 -92 Q 2 -82 42 -92 M-42 -76 Q 2 -66 47 -76" {...L} strokeWidth={1.8} opacity={0.4} /></g>;
    case "beanie": return <g><path d="M-60 -44 C -62 -96 -26 -110 4 -110 C 38 -110 62 -92 61 -46 Z" fill={c ?? "#3E6FA6"} {...o} /><path d="M-64 -56 Q 2 -42 66 -57 L64 -36 Q 2 -22 -62 -36 Z" fill={c ? shadeOf(c, 0.85) : "#345E8C"} {...o} />{[-44, -24, -4, 16, 36, 52].map((x) => <path key={x} d={`M${x} ${-49 + Math.abs(x) * -0.06} v12`} {...L} strokeWidth={2} opacity={0.45} />)}<circle cx={4} cy={-114} r={13} fill="#fff" {...o} strokeWidth={4} /></g>;
    case "kerchief": return <g><path d="M-58 -10 L-84 6 L-80 -10 L-92 -20 L-62 -24 Z" fill={c ?? "#fff"} {...o} /><path d="M-63 -4 C -74 -44 -52 -84 -4 -84 C 34 -85 60 -66 61 -37 Q 8 -56 -40 -34 Q -56 -24 -63 -4 Z" fill={c ?? "#fff"} {...o} />{[[-44, -44], [-24, -64], [2, -66], [28, -64], [46, -52], [-52, -24], [-8, -78 + 4], [-28, -48]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill="#3E5F8F" />)}</g>;
    case "pilot": return <g><path d="M-58 -58 C -74 -66 -84 -84 -70 -96 C -34 -116 40 -118 74 -98 C 88 -86 76 -66 62 -58 Z" fill={c ?? "#22335A"} {...o} /><path d="M-58 -66 Q 2 -54 62 -66 L61 -46 Q 2 -34 -57 -46 Z" fill={c ? shadeOf(c, 0.7) : "#141E38"} {...o} />
      <path d="M-57 -57 Q 2 -45 61 -57" fill="none" stroke="#F2C230" strokeWidth={4} /><path d="M4 -46 Q 40 -44 61 -52 Q 92 -46 96 -34 Q 60 -32 6 -38 Z" fill="#15161B" {...o} /><path d="M40 -44 Q 66 -44 80 -39" {...hi} strokeWidth={3} /><path d="M-6 -82 q 10 -8 18 0 q 3 -5 7 0 q 8 -8 18 0 q -12 8 -21 5 q -10 3 -22 -5 Z" fill="#F2C230" stroke={ink} strokeWidth={2.2} strokeLinejoin="round" /></g>;
    // US M1 steel helmet (WWII): deep dome, narrow rim all round. "medic" = white disc with a red cross (Doss wore the medic's cross: the one
    // red object besides the counter), "capt" = an officer's two white bars painted on the front.
    case "helmet": case "medic": case "capt": { const h = c ?? "#5F6A3C"; return <g><path d="M-58 -50 Q -50 -38 -62 -26" {...L} strokeWidth={3.4} opacity={0.75} />
      <path d="M-63 -40 C -66 -98 -30 -114 4 -114 C 42 -114 68 -96 65 -42 Z" fill={h} {...o} /><path d="M-40 -96 Q -22 -108 0 -109" {...hi} strokeWidth={4.5} opacity={0.35} />
      <path d="M-30 -48 Q -40 -84 -18 -104 M28 -50 Q 42 -84 24 -105" {...L} strokeWidth={2} opacity={0.25} />
      <path d="M-70 -46 Q 2 -32 74 -46 Q 80 -42 76 -36 Q 2 -22 -72 -36 Q -76 -42 -70 -46 Z" fill={shadeOf(h, 0.82)} {...o} strokeWidth={4} />
      {hat === "medic" && <g transform="translate(20 -78)"><circle r={19} fill="#FBFAF5" stroke={ink} strokeWidth={3.4} /><path d="M-4.5 -13 H4.5 V-4.5 H13 V4.5 H4.5 V13 H-4.5 V4.5 H-13 V-4.5 H-4.5 Z" fill="#E0392B" stroke={ink} strokeWidth={1.6} strokeLinejoin="round" /></g>}
      {hat === "capt" && <g fill="#F4F1E6" stroke={ink} strokeWidth={2.2}><rect x={8} y={-92} width={6.5} height={24} rx={1.5} /><rect x={19} y={-92} width={6.5} height={24} rx={1.5} /></g>}</g>; }
    case "crewcap": return <g><path d="M-60 -42 C -62 -90 -30 -100 2 -100 C 38 -100 62 -84 61 -44 Q 2 -34 -60 -42 Z" fill={c ?? "#1F3A63"} {...o} /><path d="M24 -48 Q 66 -58 96 -42 Q 98 -34 88 -34 Q 58 -44 26 -38 Z" fill={c ? shadeOf(c, 0.8) : "#172C4C"} {...o} /><circle cx={2} cy={-100} r={5} fill={c ?? "#1F3A63"} {...o} strokeWidth={3} /></g>;
  }
};
