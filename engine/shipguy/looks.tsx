// Character kit v2 (owner 2026-12-03: "the characters are just one individual, make them different").
// A `Look` adds hair, facial hair, age marks, ears and open-face helmets to the round Ship Guy head.
// Everything is drawn in head space: head circle r = 106 at (0,0); eyes at y = -6 (x = +-34), brows at y = -32, mouth at y = 44.
// Rules kept: nothing covers the eyes or the mouth (no props/helmets over faces).
import React from "react";
import { INK } from "./art";

export type Hair = "none" | "short" | "curly" | "bowl" | "long" | "topknot" | "spiky" | "receding" | "wavy";
export type Beard = "none" | "stubble" | "short" | "full" | "long" | "goatee";
export type Stache = "none" | "thin" | "thick" | "droopy" | "curled";
export type Helmet = "none" | "attic" | "pilos" | "corinthian" | "tiara" | "cap" | "headband" | "futou" | "eunuch" | "minghelm" | "straw";
export type Look = {
  hair?: Hair; hairC?: string; beard?: Beard; beardC?: string; stache?: Stache;
  helmet?: Helmet; helmetC?: string; crest?: string; age?: number; ears?: boolean; scar?: boolean; freckles?: boolean; brows?: "thick" | "normal";
  nose?: "none" | "small" | "big" | "hook"; tunicC?: string; cloakC?: string; armour?: string;
};

export const HAIR_C = ["#2a1a14", "#5a3a22", "#8a5a2a", "#c9a23a", "#3a2a20", "#7a7068", "#b8b0a8", "#e8e4dc"];

const S = (w = 6) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

/** drawn BEFORE the face (beard mass sits under the mouth line, with a skin-coloured lip area) */
export const LookBack: React.FC<{ look?: Look; skin: string; lx?: number }> = ({ look, skin, lx = 0 }) => {
  if (!look) return null;
  const c = look.beardC ?? look.hairC ?? HAIR_C[1];
  const b = look.beard ?? "none";
  return (
    <g>
      {look.ears && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * 104} cy={2} rx={20} ry={28} fill={skin} {...S(7)} />)}
      {b === "stubble" && <g opacity={0.55}>{Array.from({ length: 46 }).map((_, i) => { const a = Math.PI * (0.12 + (i / 46) * 0.76); const r = 70 + (i % 3) * 10; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r + 6} r={2.6} fill={c} />; })}</g>}
      {(b === "short" || b === "full" || b === "long") && (() => {
        // owner 2026-12-03: "the beard is not covering the whole face": a real full beard = sideburns from the ears, both cheeks
        // below the eyes, the jaw and chin, with only a small open area around the mouth. Soft scalloped lower edge + strands.
        const depth = b === "short" ? 128 : b === "full" ? 156 : 196;
        const n = 7, ys = (u: number) => 70 + Math.pow(Math.sin(u * Math.PI), 0.6) * (depth - 70);
        let edge = "";
        for (let i = 0; i < n; i++) {
          const u1 = (i + 1) / n, um = (i + 0.5) / n;
          edge += ` Q ${-92 + um * 184} ${ys(um) + 18} ${-92 + u1 * 184} ${ys(u1)}`;
        }
        const d = `M-106 -14 Q -122 40 -92 ${ys(0)}${edge} Q 122 40 106 -14 Q 92 4 76 18 Q 56 30 34 26 Q 0 20 -34 26 Q -56 30 -76 18 Q -92 4 -106 -14 Z`;
        return (
          <g>
            <path d={d} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M-100 40 Q -60 ${depth - 10} 0 ${depth} Q 60 ${depth - 10} 100 40 Q 60 ${depth - 50} 0 ${depth - 40} Q -60 ${depth - 50} -100 40 Z`} fill="#000" opacity={0.1} />
            {Array.from({ length: 16 }).map((_, i) => { const x = -84 + i * 11.2; const y0 = 30 + Math.abs(x) * 0.25 + (i % 3) * 8; return <path key={i} d={`M${x} ${y0} q ${i % 2 ? 4 : -4} ${(depth - y0) * 0.35} ${x * 0.06} ${(depth - y0) * 0.7}`} stroke="#000" strokeOpacity={0.2} strokeWidth={4} fill="none" strokeLinecap="round" />; })}
            {/* lips area */}
            <ellipse cx={lx * 0.7} cy={46} rx={26} ry={13} fill={skin} />
          </g>
        );
      })()}
      {look.ears && (b === "short" || b === "full" || b === "long") && [-1, 1].map((sd) => <ellipse key={`e${sd}`} cx={sd * 106} cy={-6} rx={18} ry={26} fill={skin} {...S(7)} />)}
      {b === "goatee" && <g><path d="M-26 64 Q 0 120 26 64 Q 0 76 -26 64 Z" fill={c} {...S(5)} /></g>}
    </g>
  );
};

/** drawn AFTER the face: age marks, scar, mustache, hair, helmet */
export const LookFront: React.FC<{ look?: Look; skin: string; lx?: number }> = ({ look, skin, lx = 0 }) => {
  if (!look) return null;
  const hc = look.hairC ?? HAIR_C[0];
  const sc = look.beardC ?? hc;
  const hair = look.helmet && look.helmet !== "none" && look.helmet !== "headband" ? "none" : (look.hair ?? "none");
  const st = look.stache ?? "none";
  const age = look.age ?? 0;
  return (
    <g>
      {/* age: forehead lines + crow's feet */}
      {age > 0 && <g stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55}>
        <path d="M-30 -58 Q 0 -64 30 -58" />{age > 1 && <path d="M-22 -70 Q 0 -75 22 -70" />}
        {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 58} -14 l ${sd * 10} -6 M${sd * 58} -4 l ${sd * 12} 0`} />)}
      </g>}
      {look.freckles && <g fill="#c9895a" opacity={0.7}>{[-1, 1].map((sd) => [0, 1, 2].map((i) => <circle key={`${sd}${i}`} cx={sd * (44 + i * 8)} cy={18 + (i % 2) * 6} r={3} />))}</g>}
      {look.scar && <path d="M40 -44 L 58 4 M44 -30 l 10 -4 M50 -16 l 10 -4" stroke="#b8505a" strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* owner 2026-12-04: no noses ("they are good without the nose"); the mustache moves WITH the mouth (same lookX shift) */}
      <g transform={`translate(${lx * 0.8} 0)`}>
      {/* mustache: between the nose line and the mouth (y 18..36), never over the mouth */}
      {st === "thin" && <path d="M-34 30 Q -16 18 0 26 Q 16 18 34 30" stroke={sc} strokeWidth={8} fill="none" strokeLinecap="round" />}
      {st === "thick" && <path d="M-46 34 Q -40 12 -12 16 Q 0 22 12 16 Q 40 12 46 34 Q 24 26 0 30 Q -24 26 -46 34 Z" fill={sc} {...S(5)} />}
      {st === "droopy" && <path d="M-50 58 Q -46 14 -10 18 Q 0 24 10 18 Q 46 14 50 58 Q 34 34 0 30 Q -34 34 -50 58 Z" fill={sc} {...S(5)} />}
      {st === "curled" && <path d="M-60 16 q -10 -16 6 -18 q 14 2 26 16 Q 0 22 28 14 q 12 -14 26 -16 q 16 2 6 18 Q 30 34 0 30 Q -30 34 -60 16 Z" fill={sc} {...S(5)} />}
      </g>
      {/* hair */}
      {hair === "short" && <path d="M-100 -30 Q -104 -104 -10 -112 Q 92 -112 102 -36 Q 80 -70 50 -62 Q 30 -80 0 -70 Q -30 -82 -50 -64 Q -80 -72 -100 -30 Z" fill={hc} {...S(6)} />}
      {hair === "bowl" && <path d="M-102 -34 Q -110 -116 0 -116 Q 110 -116 102 -34 L 94 -48 L -94 -48 Z" fill={hc} {...S(6)} />}
      {hair === "curly" && <g>{Array.from({ length: 11 }).map((_, i) => { const a = Math.PI * (1.05 + (i / 10) * 0.9); return <circle key={i} cx={Math.cos(a) * 98} cy={Math.sin(a) * 98 - 10} r={20} fill={hc} {...S(5)} />; })}<path d="M-90 -50 Q -96 -112 0 -116 Q 96 -112 90 -50 Q 0 -80 -90 -50 Z" fill={hc} {...S(5)} /></g>}
      {hair === "wavy" && <path d="M-104 -16 Q -114 -70 -80 -100 Q -30 -130 30 -118 Q 100 -100 106 -30 Q 108 -10 100 0 Q 96 -30 80 -50 Q 60 -66 20 -68 Q -30 -62 -60 -50 Q -88 -34 -96 4 Q -104 -2 -104 -16 Z" fill={hc} {...S(6)} />}
      {hair === "long" && <g><path d="M-108 120 Q -124 -40 -80 -96 Q -30 -128 30 -120 Q 104 -104 112 -10 Q 118 70 104 128 L 84 128 Q 92 40 82 -30 Q 60 -64 0 -66 Q -60 -64 -82 -30 Q -92 40 -84 128 Z" fill={hc} {...S(6)} /></g>}
      {hair === "topknot" && <g><path d="M-100 -30 Q -104 -104 -10 -112 Q 92 -112 102 -36 Q 70 -66 0 -68 Q -70 -66 -100 -30 Z" fill={hc} {...S(6)} /><circle cx={0} cy={-122} r={26} fill={hc} {...S(5)} /></g>}
      {hair === "spiky" && <path d="M-102 -30 Q -106 -70 -88 -92 L -96 -110 L -64 -100 Q -50 -124 -22 -116 L -14 -136 L 8 -114 Q 40 -126 62 -104 L 88 -112 L 84 -86 Q 104 -66 102 -32 Q 60 -64 0 -66 Q -60 -64 -102 -30 Z" fill={hc} {...S(6)} />}
      {hair === "receding" && <g>{[-1, 1].map((sd) => <path key={sd} d={`M${sd * 104} 10 Q ${sd * 112} -50 ${sd * 70} -86 Q ${sd * 82} -40 ${sd * 84} 12 Z`} fill={hc} {...S(5)} />)}<path d="M-30 -100 q 30 -14 60 0" stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" /></g>}
      {look.helmet === "headband" && <path d="M-102 -42 Q 0 -78 102 -42" stroke={look.helmetC ?? "#b8432f"} strokeWidth={16} fill="none" />}
      <HelmetArt look={look} skin={skin} />
    </g>
  );
};

const HelmetArt: React.FC<{ look: Look; skin: string }> = ({ look }) => {
  const h = look.helmet ?? "none";
  const c = look.helmetC ?? "#d9a441";
  const crest = look.crest;
  if (h === "none" || h === "headband") return null;
  if (h === "attic") return (
    <g>
      {crest && <path d="M-70 -110 Q -30 -190 60 -176 Q 110 -160 120 -110 Q 60 -134 0 -132 Q -40 -130 -70 -110 Z" fill={crest} {...S(6)} />}
      {/* bronze dome with a brow ridge and open cheek guards at the sides (face stays clear) */}
      <path d="M-112 6 Q -120 -120 0 -124 Q 120 -120 112 6 L 92 30 L 82 -30 Q 0 -60 -82 -30 L -92 30 Z" fill={c} {...S(7)} />
      <path d="M-86 -36 Q 0 -66 86 -36" stroke="#a8782a" strokeWidth={8} fill="none" />
      <path d="M-40 -96 Q 0 -110 40 -96" stroke="#f2d27a" strokeWidth={6} fill="none" opacity={0.8} />
    </g>
  );
  if (h === "corinthian") return (
    // a Corinthian helmet pushed up on top of the head (as Greeks wore it between fights), so the face is free
    <g transform="translate(0 -70)">
      {crest && <path d="M-60 -70 Q -20 -150 60 -140 Q 100 -126 110 -84 Q 50 -98 0 -96 Q -30 -94 -60 -70 Z" fill={crest} {...S(6)} />}
      <path d="M-100 20 Q -108 -86 0 -92 Q 108 -86 100 20 Q 60 4 30 10 L 20 40 L -20 40 L -30 10 Q -60 4 -100 20 Z" fill={c} {...S(7)} />
      <path d="M-60 -10 q 20 -10 40 0 M20 -10 q 20 -10 40 0" stroke={INK} strokeWidth={6} fill="none" />
    </g>
  );
  if (h === "pilos") return (
    <g>
      <path d="M-100 -36 Q -70 -170 0 -186 Q 70 -170 100 -36 Q 0 -66 -100 -36 Z" fill={c} {...S(7)} />
      <path d="M-104 -34 Q 0 -70 104 -34" stroke="#a8782a" strokeWidth={10} fill="none" />
    </g>
  );
  if (h === "tiara") return (
    // Persian soft felt cap with side flaps hanging beside the cheeks (the face stays open)
    <g>
      <path d="M-104 -30 Q -110 -130 -20 -142 Q 50 -150 96 -110 Q 120 -70 104 -30 Q 0 -66 -104 -30 Z" fill={c} {...S(7)} />
      <path d="M-20 -142 Q 40 -170 70 -132" fill={c} {...S(6)} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 104} -32 Q ${sd * 118} 40 ${sd * 96} 92 L ${sd * 80} 80 Q ${sd * 92} 20 ${sd * 86} -26 Z`} fill={c} {...S(6)} />)}
    </g>
  );
  // ---- Ming China (Zheng He video)
  if (h === "futou") return (
    // official's black gauze cap with two flat wings sticking out sideways (the emperor's version gets gold trim via helmetC)
    <g>
      <path d="M-96 -40 Q -100 -118 0 -122 Q 100 -118 96 -40 Q 0 -66 -96 -40 Z" fill="#1e1c22" {...S(7)} />
      <path d="M-50 -110 Q 0 -150 50 -110 Z" fill="#1e1c22" {...S(6)} />
      {[-1, 1].map((sd) => <rect key={sd} x={sd > 0 ? 92 : -172} y={-92} width={80} height={16} rx={6} fill="#1e1c22" {...S(5)} />)}
      {c !== "#d9a441" && <path d="M-94 -46 Q 0 -72 94 -46" stroke={c} strokeWidth={8} fill="none" />}
    </g>
  );
  if (h === "eunuch") return (
    // palace eunuch's tall black hat with a flat crown
    <g>
      <path d="M-92 -40 L -84 -150 Q 0 -166 84 -150 L 92 -40 Q 0 -64 -92 -40 Z" fill="#26242c" {...S(7)} />
      <path d="M-90 -50 Q 0 -74 90 -50" stroke={c === "#d9a441" ? "#a8432f" : c} strokeWidth={10} fill="none" />
    </g>
  );
  if (h === "minghelm") return (
    // Ming soldier: round iron helmet with a spike and a red tassel, cloth neck guard at the sides
    <g>
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 100} -30 Q ${sd * 118} 30 ${sd * 96} 70 L ${sd * 80} 60 Q ${sd * 92} 20 ${sd * 86} -26 Z`} fill="#8a2a24" {...S(5)} />)}
      <path d="M-104 -30 Q -106 -128 0 -132 Q 106 -128 104 -30 Q 0 -58 -104 -30 Z" fill="#7a7f86" {...S(7)} />
      <line x1={0} y1={-132} x2={0} y2={-176} stroke={INK} strokeWidth={8} />
      <path d="M0 -170 q -26 10 -18 40 q 18 -14 18 -40 q 26 10 18 40 q -18 -14 -18 -40 Z" fill="#c8302a" {...S(3)} />
    </g>
  );
  if (h === "straw") return (
    // conical straw hat (sailors, farmers)
    <g><path d="M-170 -50 Q 0 -190 170 -50 Q 0 -30 -170 -50 Z" fill="#d8b870" {...S(6)} /><path d="M-120 -66 Q 0 -150 120 -66" stroke="#b8984a" strokeWidth={4} fill="none" /></g>
  );
  if (h === "cap") return (
    <g><path d="M-102 -34 Q -104 -118 0 -120 Q 104 -118 102 -34 Q 0 -64 -102 -34 Z" fill={c} {...S(7)} /><circle cx={0} cy={-122} r={12} fill={c} {...S(5)} /></g>
  );
  return null;
};

// ------------------------------------------------------------------ deterministic random extras
const r = (i: number) => { const x = Math.sin(i * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };
const pick = <T,>(arr: T[], i: number) => arr[Math.floor(r(i) * arr.length) % arr.length];
/** a varied Greek look from a seed (crowds: every extra different) */
export const greekLook = (seed: number, opts: { helmet?: boolean } = {}): Look => {
  const age = Math.floor(r(seed + 1) * 3);
  const hairC = age === 2 ? pick(["#7a7068", "#b8b0a8", "#e8e4dc"], seed + 2) : pick(HAIR_C.slice(0, 5), seed + 2);
  const hair = pick<Hair>(["short", "curly", "bowl", "wavy", "receding", "spiky", "topknot", "short", "curly"], seed + 3);
  const hc = hair === "spiky" && hairC === "#c9a23a" ? "#5a3a22" : hairC;
  return {
    hair,
    hairC: hc, beardC: hc,
    beard: pick<Beard>(["none", "stubble", "short", "full", "none", "full", "long", "goatee"], seed + 4),
    stache: pick<Stache>(["none", "none", "thin", "thick", "droopy", "none"], seed + 5),
    age, ears: r(seed + 6) > 0.6, scar: r(seed + 7) > 0.88, freckles: r(seed + 8) > 0.85, brows: r(seed + 9) > 0.7 ? "thick" : "normal",
    helmet: opts.helmet ? pick<Helmet>(["attic", "pilos", "corinthian", "attic", "pilos"], seed + 10) : r(seed + 10) > 0.8 ? "headband" : "none",
    helmetC: pick(["#d9a441", "#c98a3a", "#b8b0a0"], seed + 11),
    nose: pick(["none", "small", "big", "hook", "none", "small"] as const, seed + 14),
    tunicC: pick(["#f4f1e6", "#d8c29a", "#a8b8c8", "#d9b46a", "#c9c3b0", "#b8a080", "#9ab08a"], seed + 15),
    cloakC: pick(["#b8432f", "#2f5f8a", "none", "#8a5a3a", "none", "#5a7a4a"], seed + 16),
    armour: opts.helmet ? pick(["#e8dcc0", "#d9c08a", "#c9a86a"], seed + 17) : undefined,
    crest: opts.helmet && r(seed + 12) > 0.45 ? pick(["#c94a3a", "#2f2a26", "#f4f1e6", "#2f6fb0"], seed + 13) : undefined,
  };
};
/** a varied Persian / Phoenician look */
export const persianLook = (seed: number): Look => {
  const hairC = pick(["#1a1410", "#2a1a14", "#3a2a20"], seed + 2);
  return {
    hair: "curly", hairC, beardC: hairC, beard: pick<Beard>(["full", "long", "full", "short"], seed + 4), stache: pick<Stache>(["thick", "curled", "thick"], seed + 5),
    age: Math.floor(r(seed + 1) * 2), ears: r(seed + 6) > 0.7, helmet: pick<Helmet>(["tiara", "tiara", "cap"], seed + 10),
    helmetC: pick(["#7a5a8a", "#c9a87a", "#b8432f", "#e8dcc0"], seed + 11),
  };
};
