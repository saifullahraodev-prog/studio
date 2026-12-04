// The Ship Guy: Salamis REMAKE (owner 2026-12-03) in the approved look v2: individual characters (looks.tsx), "you are there"
// first-person shots, cinematic depth (blur layers, golden haze, dust), short shots. Part 1: hook, the silver, Themistocles, the trireme.
// Rules: no props/helmets over faces, nobody stands in water, quiet shots for war, no gore. Maps/diagrams from video #9 are reused
// on a candle-lit table (table10) so they share the new look.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { FACES, IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, clamp01 } from "./templates3";
import { rnd } from "./templates5";
import { O, ease } from "./templates7";
import { BRONZE, TEMPLATES9, TriTop } from "./templates9";
import { Trireme2 } from "./ships10";
import { TEMPLATES9B } from "./templates9b";
import { TEMPLATES9C } from "./templates9c";
import { TEMPLATES9D } from "./templates9d";
import { greekLook, Look } from "./looks";
import { BackOf, Blur, Dust, Golden, Haze, MyFist, Rays, SK } from "./styletest";

// ------------------------------------------------------------------ cast (same faces all video long)
export const THEM: Look = { hair: "short", hairC: "#2a1a14", beard: "short", beardC: "#2a1a14", brows: "thick", nose: "hook", tunicC: "#e8e0cc", cloakC: "#a8432f" };
export const VET: Look = { hair: "receding", hairC: "#8f8a84", beard: "full", beardC: "#8f8a84", stache: "thick", age: 2, scar: true, brows: "thick", nose: "big", tunicC: "#c9c3b0", cloakC: "#2f5f8a" };
export const YOUNG: Look = { hair: "wavy", hairC: "#4a2e1c", freckles: true, ears: true, nose: "small", tunicC: "#d8c29a" };
export const XERX: Look = { hair: "long", hairC: "#1a1410", beard: "long", beardC: "#1a1410", stache: "thick", brows: "thick", nose: "big" };
export const MINER: Look = { hair: "curly", hairC: "#3a2a20", beard: "stubble", beardC: "#3a2a20", nose: "big", tunicC: "#8a7a62", ears: true };

// ------------------------------------------------------------------ shared camera + grade
/** slow push-in on every shot, so nothing is ever a still picture */
export const Push: React.FC<{ t: number; k?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ t, k = 0.0005, cx = 960, cy = 540, children }) => (
  <g transform={`translate(${cx} ${cy}) scale(${1 + t * k}) translate(${-cx} ${-cy})`}>{children}</g>
);
/** the film grade every shot ends with: round vignette + optional warm wash */
export const Grade: React.FC<{ id: string; warm?: number; v?: number }> = ({ id, warm = 0.06, v = 0.5 }) => (
  <g>
    <defs><radialGradient id={`vg-${id}`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity={v} /></radialGradient></defs>
    <rect width={W} height={H} fill="#ffb060" opacity={warm} />
    <rect width={W} height={H} fill={`url(#vg-${id})`} />
  </g>
);
export const Sea: React.FC<{ hz: number; t: number }> = ({ hz, t }) => (
  <g>
    <defs><linearGradient id={`sea${hz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6aa0bf" /><stop offset="1" stopColor="#245c80" /></linearGradient></defs>
    <rect x={0} y={hz} width={W} height={H - hz} fill={`url(#sea${hz})`} />
    <rect x={0} y={hz} width={W} height={14} fill="#f7dcae" opacity={0.45} />
    {Array.from({ length: 22 }).map((_, i) => { const y = hz + 20 + Math.pow(rnd(i + 5), 1.6) * (H - hz); const x = (rnd(i) * W + t * (0.4 + rnd(i + 2))) % W; return <path key={i} d={`M${x} ${y} q 20 -6 40 0`} stroke="#d8eef8" strokeWidth={2 + (y - hz) / 120} fill="none" opacity={0.5} />; })}
  </g>
);
/** the inside of a ship's side: rail on top, planks below (camera on deck) */
export const Bulwark: React.FC<{ y: number; t: number }> = ({ y, t }) => {
  const sway = Math.sin(t * 0.05) * 4;
  return (
    <g transform={`translate(0 ${sway})`}>
      <rect x={-20} y={y + 24} width={W + 40} height={H - y} fill="#7a5230" />
      {Array.from({ length: 4 }).map((_, i) => <line key={i} x1={0} y1={y + 64 + i * 44} x2={W} y2={y + 64 + i * 44} stroke="#5e3d22" strokeWidth={5} />)}
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={60 + i * 300} y={y + 24} width={26} height={H - y} fill="#5e3d22" />)}
      <rect x={-20} y={y} width={W + 40} height={34} rx={10} fill="#9a6a3c" stroke={INK} strokeWidth={8} />
      <rect x={-20} y={y + 4} width={W + 40} height={8} fill="#c4935a" opacity={0.7} />
    </g>
  );
};
/** a side-view trireme placed with its waterline at (x, y), bow to the right unless flip */
export const Ship: React.FC<{ x: number; y: number; s: number; t: number; side?: "gr" | "pe"; flip?: boolean; sail?: number; oars?: number; sea?: string; crew?: boolean }> = ({ x, y, s, t, side = "gr", flip, sail = 0, oars = 1, sea, crew }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Trireme2 t={t} side={side} sail={sail} oars={oars} sea={sea ?? (y < 640 ? "#4f8cb0" : "#2f6f96")} seed={Math.round(y * 7 + s * 100) % 7} crew={crew ?? s > 0.2} /></g>
);

// ================================================================== HOOK
/** first person on a Greek deck, hands on the rail: a few friendly ships / the horizon filling with the enemy */

const RailShot: React.FC<{ t: number; d: number; many: boolean; count?: boolean }> = ({ t, d, many, count }) => {
  const grow = many ? ease(t / (d * 0.6)) : 0;
  const n = count ? 60 : 44;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="r10f" sd={3} /><Blur id="r10m" sd={1.4} />
        <Push t={t}>
          <Golden hz={560} />
          <Sea hz={560} t={t} />
          {many ? (
            <g filter="url(#r10f)">
              {Array.from({ length: n }).map((_, i) => {
                const row = i % 3, x = ((i * 137) % 2100) - 90, appear = clamp01(grow * 1.6 - rnd(i + 11) * 0.6);
                return <g key={i} opacity={appear}><Ship x={x} y={572 + row * 14} s={0.12 + row * 0.02} t={t + i} side="pe" flip /></g>;
              })}
            </g>
          ) : (
            <g>
              <g filter="url(#r10f)">{[[300, 600, 0.16], [1500, 596, 0.14], [1180, 610, 0.2]].map(([x, y, s], i) => <Ship key={i} x={x} y={y} s={s} t={t + i * 7} />)}</g>
              <g filter="url(#r10m)">{[[560, 680, 0.42], [1560, 700, 0.5]].map(([x, y, s], i) => <Ship key={i} x={x} y={y} s={s} t={t + i * 5} />)}</g>
            </g>
          )}
          <Haze y={570} o={0.3} />
          <Rays x={1380} y={400} />
          <Bulwark y={880} t={t} />
        </Push>
        {/* a marine beside you: calm with friends around, staring when the horizon fills */}
        <Actor a="watch" t={t} x={1620} y={1500} s={1.5} id="r10m" outfit="greek"
          over={{ look: { ...greekLook(12, { helmet: true }), helmet: "pilos" }, flip: true, shadow: false, face: many ? { eyes: "wide", brows: "worried", mouth: "o", lookX: -0.8, lookY: -0.2 } : { eyes: "half", brows: "none", mouth: "flat", lookX: -0.8 }, pose: { ...IDLE, armL: [24, 20], armR: [24, 20] } }} />
        {[[640, -1], [1120, 1]].map(([x, sd]) => <MyFist key={x} x={x} y={900 + Math.sin(t * 0.05) * 4} side={sd as -1 | 1} />)}
        <Dust t={t} n={26} />
        <Grade id="r10" />
      </Svg>
    </AbsoluteFill>
  );
};
const RailT: Tpl = ({ t, d, p }) => <RailShot t={t} d={d} many={p.mode === "many" || p.mode === "count"} count={p.mode === "count"} />;

/** two triremes, same shape: Greek (dark, red trim) vs Persian-side (brown, tall, shields). fewer = 3 against 8. */
const Twin10: Tpl = ({ t, p }) => {
  const fewer = p.mode === "fewer";
  const glide = t * 0.8;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="tw10" sd={2.4} />
        <Push t={t} k={0.0004}>
          <Golden hz={600} />
          <Sea hz={600} t={t} />
          <Haze y={610} o={0.3} />
          {fewer ? (
            <g>
              <g filter="url(#tw10)">{Array.from({ length: 8 }).map((_, i) => <Ship key={i} x={1180 + (i % 4) * 190 - glide * 0.3} y={640 + Math.floor(i / 4) * 60} s={0.2 + Math.floor(i / 4) * 0.04} t={t + i * 4} side="pe" flip />)}</g>
              {Array.from({ length: 3 }).map((_, i) => <Ship key={i} x={260 + i * 220 + glide * 0.3} y={720 + i * 40} s={0.3 + i * 0.03} t={t + i * 6} />)}
            </g>
          ) : (
            <g>
              <Ship x={1380 - glide * 0.6} y={720} s={0.55} t={t + 9} side="pe" flip />
              <Ship x={560 + glide} y={900} s={0.92} t={t} />
            </g>
          )}
        </Push>
        <Dust t={t} n={20} />
        <Grade id="tw10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** quiet (owner 2026-12-04: "the fire scene can be better"): dusk on the beach of Salamis. Across the water the whole hill of the
 * Acropolis burns; a huge smoke column, lit orange from below, spreads over the sky; the glow streaks across the water;
 * embers drift. Families stand at the waterline (on the sand) in silhouette: a mother with a child's hand, an old man, a couple. */
const Burn10: Tpl = ({ t }) => {
  const fl = (i: number) => Math.abs(Math.sin(t * 0.35 + i * 1.7));
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="bn10" sd={2.5} /><Blur id="bn10s" sd={22} /><Blur id="bn10g" sd={40} />
        <defs><filter id="bn-sil" x="-10%" y="-10%" width="120%" height="120%"><feFlood floodColor="#2a1c20" /><feComposite in2="SourceAlpha" operator="in" /></filter></defs>
        <defs>
          <linearGradient id="bn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e1424" /><stop offset="0.55" stopColor="#6a2e2a" /><stop offset="0.9" stopColor="#e07a3a" /></linearGradient>
          <linearGradient id="bn-smoke" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#c8602a" stopOpacity="0.9" /><stop offset="0.35" stopColor="#4a2a26" stopOpacity="0.9" /><stop offset="1" stopColor="#1a1218" stopOpacity="0.8" /></linearGradient>
          <linearGradient id="bn-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a36" /><stop offset="1" stopColor="#120e18" /></linearGradient>
        </defs>
        <Push t={t} k={0.0004} cy={520}>
          <rect width={W} height={H} fill="url(#bn-sky)" />
          {/* the smoke column: billows rising from the hill and spreading out over the sky */}
          <g filter="url(#bn10s)">
            {Array.from({ length: 16 }).map((_, i) => { const u = ((t * 0.35 + i * 22) % 340) / 340; const x = 1000 + Math.sin(i * 1.3) * 60 + u * u * 520 * (i % 2 ? 1 : -0.4); const y = 470 - u * 520; return <circle key={i} cx={x} cy={y} r={70 + u * 260} fill="url(#bn-smoke)" opacity={0.85 - u * 0.35} />; })}
          </g>
          {/* the glow behind the hill */}
          <g filter="url(#bn10g)"><ellipse cx={1000} cy={480} rx={520} ry={130} fill="#ff8a3a" opacity={0.55 + fl(0) * 0.1} /></g>
          {/* Athens across the water: the city, the hill, the temples on top, in flames */}
          <g filter="url(#bn10)">
            <path d="M300 560 L 360 540 L 420 548 L 480 530 L 560 540 L 620 520 L 700 530 Q 820 430 960 420 Q 1120 410 1230 470 L 1300 530 L 1380 520 L 1440 540 L 1520 530 L 1600 548 L 1700 552 L 1700 570 L 300 570 Z" fill="#1e1416" />
            <rect x={880} y={392} width={200} height={14} fill="#1e1416" />
            {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={890 + i * 22} y={350} width={9} height={44} fill="#1e1416" />)}
            <path d="M880 352 L 1080 352 L 980 328 Z" fill="#1e1416" />
            {Array.from({ length: 22 }).map((_, i) => { const x = 700 + i * 30 + Math.sin(i) * 10, base = i > 5 && i < 16 ? 420 + Math.abs(i - 10.5) * 6 : 520; const h = 24 + fl(i) * 34 + (i > 5 && i < 16 ? 30 : 0); return <path key={i} d={`M${x - 10} ${base} q 10 -${h} 0 -${h + 20} q 16 ${h * 0.6} 10 ${h + 20} Z`} fill={i % 3 ? "#ffb03a" : "#ff6a2a"} />; })}
          </g>
          {/* the strait: dark water with the fire reflected in long streaks */}
          <rect x={0} y={570} width={W} height={510} fill="url(#bn-sea)" />
          {Array.from({ length: 18 }).map((_, i) => { const y = 584 + i * 14 + i * i * 0.8, w = 40 + Math.sin(t * 0.2 + i) * 20 + i * 8; return <rect key={i} x={980 - w + Math.sin(t * 0.1 + i * 2) * 30} y={y} width={w * 2} height={3 + i * 0.3} rx={2} fill="#ff9a4a" opacity={0.55 - i * 0.025} />; })}
          {/* embers drifting over the water */}
          {Array.from({ length: 34 }).map((_, i) => { const u = ((t * (0.6 + rnd(i) * 0.6) + i * 40) % 400) / 400; return <circle key={i} cx={760 + rnd(i + 3) * 500 + u * 300 * (rnd(i + 5) - 0.3)} cy={520 - u * 420} r={1.5 + rnd(i + 7) * 2.5} fill="#ffc06a" opacity={0.9 * (1 - u)} />; })}
        </Push>
        {/* the beach of Salamis, close and dark */}
        <path d="M0 860 Q 960 820 1920 870 L 1920 1080 L 0 1080 Z" fill="#0e080a" />
        <path d="M0 862 Q 960 822 1920 872" stroke="#c8703a" strokeWidth={4} opacity={0.6} fill="none" />
        {/* families in silhouette, rim-lit by the fire */}
        {[[300, 1040, 1.0, "#3a2a2a", 0, false], [470, 1060, 0.62, "#3a2a2a", -3, false], [820, 1070, 1.12, "#2a2020", 2, true], [1290, 1050, 1.0, "#2a1e1e", -2, false], [1480, 1060, 1.08, "#3a2a2a", 3, false], [1720, 1040, 0.9, "#2a2020", 0, false]].map(([x, y, s, c, lean, bald], i) => (
          <g key={i}>
            <g filter="url(#bn-sil)"><BackOf x={x as number} y={y as number} s={s as number} hairC="#140e10" lean={(lean as number) + Math.sin(t * 0.03 + i) * 1} bald={bald as boolean} tunic={c as string} /></g>
            <g transform={`translate(${x} ${y}) scale(${s}) rotate(${lean})`}><path d="M-74 -306 A 86 86 0 0 1 74 -306" stroke="#ff9a4a" strokeWidth={7} fill="none" opacity={0.75} /><path d="M-62 -184 Q 0 -204 62 -184" stroke="#ff9a4a" strokeWidth={5} fill="none" opacity={0.5} /></g>
          </g>
        ))}
        {/* a mother holding the child's hand */}
        <path d="M352 900 Q 400 920 440 910" stroke="#2a1c20" strokeWidth={14} strokeLinecap="round" fill="none" />
        {/* an arm around a shoulder */}
        <path d="M1340 800 Q 1400 780 1460 800" stroke="#2a1c20" strokeWidth={16} strokeLinecap="round" fill="none" />
        <Grade id="bn10" warm={0.03} v={0.7} />
      </Svg>
    </AbsoluteFill>
  );
};

/** close two-shot on deck: the veteran and the young rower. odds = grim; cheer = after the battle */
const Grim10: Tpl = ({ t, p, w }) => {
  const cheer = p.mode === "cheer";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="gr10" sd={7} />
        <Push t={t} k={0.0006} cy={500}>
          <Golden hz={640} />
          <g filter="url(#gr10)">
            <rect x={0} y={600} width={W} height={480} fill="#3a83ad" />
            {cheer ? Array.from({ length: 5 }).map((_, i) => <g key={i} opacity={0.8}><Ship x={200 + i * 380} y={680 + (i % 2) * 20} s={0.24} t={t + i * 9} /></g>)
              : Array.from({ length: 7 }).map((_, i) => <Ship key={i} x={-40 + i * 300} y={650 + (i % 2) * 18} s={0.28} t={t + i * 3} side="pe" flip />)}
          </g>
          <Haze y={630} o={0.3} />
          <Bulwark y={936} t={t} />
        </Push>
        <Actor a={cheer ? "cheer" : "watch"} t={t} x={680} y={1420} s={1.6} id="g10y" outfit="rower"
          over={{ rot: Math.sin(t * 0.05 + 9) * 1.4, look: YOUNG, shadow: false, emote: undefined, hat: undefined,
            face: cheer ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "wide", brows: "worried", mouth: "wavy", lookX: -0.9 },
            pose: cheer ? { ...IDLE, armL: [150, -10], armR: [150, -10] } : { ...IDLE, lean: -4, armL: [22, 34], armR: [22, 34] }, handL: cheer ? "open" : "mitt", handR: cheer ? "open" : "mitt" }} />
        <Actor a="talk" t={t} x={1440} y={1330} s={1.85} id="g10v" outfit="greek" flip w={w}
          over={{ rot: Math.sin(t * 0.05 + 9) * 1.4, look: VET, shadow: false,
            face: cheer ? { eyes: "happy", brows: "up", mouth: "smile" } : { eyes: "half", brows: "worried", mouth: "frown", lookX: -0.6 },
            pose: cheer ? { ...IDLE, armR: [60, 90], armL: [40, -60] } : { ...IDLE, armL: [30, -120], armR: [30, -120] }, handR: "mitt" }} />
        <Dust t={t} n={22} />
        <Grade id="gr10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** the ram strike, seen from above (owner: side views overlapped and didn't read): a Greek trireme drives its bronze ram
 * into the side of an enemy ship; planks and spray fly, the camera shakes, the enemy hull cracks */
const Ram10: Tpl = ({ t, d, p }) => {
  const own = p.mode === "own"; // Artemisia: a Persian-side ship rams its own side
  const hitAt = Math.min(18, d * 0.35);
  const k = ease(t / hitAt), after = Math.max(0, t - hitAt);
  const shake = after > 0 && after < 12 ? Math.sin(after * 2.6) * (12 - after) * 1.2 : 0;
  const push = Math.min(1, after / 30);
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="rm-sea" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#3f88b0" /><stop offset="1" stopColor="#1c4e6e" /></radialGradient></defs>
        <g transform={`translate(${shake} ${shake * 0.5})`}>
          <Push t={t} k={0.0008} cx={1000} cy={560}>
            <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="url(#rm-sea)" />
            {Array.from({ length: 40 }).map((_, i) => { const x = (rnd(i) * 2100 + t * 0.6) % 2100 - 90, y = rnd(i + 9) * 1080; return <path key={i} d={`M${x} ${y} q 18 -6 36 0`} stroke="#cfe9f5" strokeWidth={3} fill="none" opacity={0.35} />; })}
            {/* the enemy ship lying across the frame, pushed sideways by the blow */}
            <g transform={`translate(${1180 + push * 40} ${520}) rotate(${-90 + push * 8})`}>
              <ellipse cx={0} cy={0} rx={560} ry={150} fill="#0e2a3a" opacity={0.25} />
              <TriTop s={0.95} side="pe" t={t} broken={after > 0 ? Math.min(1, after / 8) : 0} />
            </g>
            {/* the Greek ship coming in from the left, its wake behind it */}
            <g transform={`translate(${-420 + k * 980} 560)`}>
              {[0, 1, 2].map((i) => <path key={i} d={`M-480 ${-70 + i * 70} Q -900 ${-110 + i * 110} -1300 ${-150 + i * 150}`} stroke="#e8f6fc" strokeWidth={10 - i * 2} fill="none" opacity={0.35} />)}
              <ellipse cx={0} cy={0} rx={520} ry={110} fill="#0e2a3a" opacity={0.25} />
              <TriTop s={0.95} t={t} side={own ? "pe" : "gr"} />
            </g>
            {/* impact: spray + planks from the point of the ram */}
            {after > 0 && Array.from({ length: 22 }).map((_, i) => {
              const u = Math.min(1, after / 24), a = rnd(i) * Math.PI * 2, r = 60 + rnd(i + 3) * 380;
              const x = 1100 + Math.cos(a) * r * u, y = 560 + Math.sin(a) * r * u;
              return i % 3 === 0
                ? <circle key={i} cx={x} cy={y} r={12 + rnd(i + 7) * 18} fill="#eef8fc" opacity={1 - u} />
                : <rect key={i} x={x} y={y} width={52} height={15} fill="#8a6a3a" {...O(4)} transform={`rotate(${i * 47 + after * 9} ${x} ${y})`} opacity={1 - u * 0.5} />;
            })}
            {after > 0 && <circle cx={1100} cy={560} r={40 + Math.min(1, after / 16) * 220} fill="none" stroke="#eef8fc" strokeWidth={14} opacity={Math.max(0, 0.8 - after / 20)} />}
          </Push>
        </g>
        {after > 0 && after < 4 && <rect width={W} height={H} fill="#fff" opacity={(4 - after) / 6} />}
        <Grade id="rm10" warm={0.04} />
      </Svg>
    </AbsoluteFill>
  );
};

/** three lamp-lit still lifes on a table, appearing on "silver", "riddle", "trick" */
const Three10: Tpl = ({ t, d, w }) => {
  const go = (i: number) => {
    if (w && w.length > 6) { const idx = [Math.floor(w.length * 0.35), Math.floor(w.length * 0.6), Math.floor(w.length * 0.85)][i]; return w[Math.min(idx, w.length - 1)][0]; }
    return 6 + i * (d / 4);
  };
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="th-lamp" cx="0.5" cy="0.35" r="0.7"><stop offset="0" stopColor="#b8804a" /><stop offset="1" stopColor="#2a1a10" /></radialGradient></defs>
        <Push t={t} k={0.0004}>
          <rect width={W} height={H} fill="url(#th-lamp)" />
          <path d="M0 700 L 1920 700 L 1920 1080 L 0 1080 Z" fill="#5a3a22" />
          {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={740 + i * 70} x2={W} y2={740 + i * 70} stroke="#3e2816" strokeWidth={5} />)}
          {[0, 1, 2].map((i) => {
            const k = ease((t - go(i)) / 9), x = 420 + i * 540;
            return <g key={i} opacity={k} transform={`translate(${x} ${780 - k * 20}) scale(1.5)`}>
              <ellipse cx={0} cy={40} rx={230} ry={40} fill="#000" opacity={0.25} />
              <circle cx={0} cy={-120} r={240} fill="#ffd98a" opacity={0.16} />
              {i === 0 && <g>{Array.from({ length: 22 }).map((_, q) => <ellipse key={q} cx={((q * 53) % 260) - 130 + (q % 2) * 10} cy={20 - Math.floor(q / 6) * 30} rx={40} ry={14} fill="#d6dbe0" {...O(4)} />)}<ellipse cx={0} cy={-90} rx={40} ry={14} fill="#eef1f3" {...O(4)} /></g>}
              {i === 1 && <g><path d="M-60 30 L -20 -120 M60 30 L 20 -120 M0 30 L 0 -120" stroke="#c98a3a" strokeWidth={14} /><ellipse cx={0} cy={-124} rx={80} ry={20} fill={BRONZE} {...O(5)} />{Array.from({ length: 4 }).map((_, q) => { const u = ((t * 0.5 + q * 25) % 100) / 100; return <circle key={q} cx={Math.sin(u * 6 + q) * 30} cy={-150 - u * 260} r={30 + u * 50} fill="#d8d0c8" opacity={0.4 * (1 - u)} />; })}</g>}
              {i === 2 && <g><rect x={-130} y={-60} width={260} height={110} rx={10} fill="#e8d6a6" {...O(5)} transform="rotate(-8)" /><path d="M-90 -30 L 70 -50 M-90 0 L 50 -16" stroke="#6a5a48" strokeWidth={6} transform="rotate(-8)" /><circle cx={80} cy={20} r={26} fill="#b8432f" {...O(4)} /></g>}
            </g>;
          })}
        </Push>
        <Dust t={t} n={34} />
        <Grade id="th10" v={0.6} warm={0.03} />
      </Svg>
    </AbsoluteFill>
  );
};

/** first person: a silver coin held up to the sun (one) / ten coins dropping into your palm (ten) */
const Coin10: Tpl = ({ t, d, p }) => {
  const ten = p.mode === "ten";
  const Owl: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <circle r={100} fill="#d6dbe0" {...O(8)} /><circle r={82} fill="none" stroke="#a8b0b8" strokeWidth={6} />
      <ellipse cx={0} cy={14} rx={42} ry={52} fill="#b8c0c8" {...O(5)} />
      <circle cx={-18} cy={-10} r={14} fill="#eef1f3" {...O(4)} /><circle cx={18} cy={-10} r={14} fill="#eef1f3" {...O(4)} />
      <circle cx={-18} cy={-10} r={5} fill={INK} /><circle cx={18} cy={-10} r={5} fill={INK} />
      <path d="M-6 6 L 0 16 L 6 6 Z" fill="#8a9098" />
      <circle cx={-60} cy={-50} r={18} fill="#fff" opacity={0.5} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="cn10" sd={10} />
        <Push t={t} k={0.0005}>
          <g filter="url(#cn10)">
            <Golden hz={640} />
            <rect x={0} y={640} width={W} height={440} fill="#c9b08a" />
            {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={160 + i * 200} y={300} width={50} height={340} fill="#efe6d2" />)}
            <rect x={120} y={260} width={1700} height={50} fill="#efe6d2" />
          </g>
          <Rays x={1380} y={380} />
        </Push>
        {ten ? (
          <g>
            {/* your open palm from below */}
            <path d="M700 1180 Q 760 960 960 930 Q 1160 960 1220 1180 Z" fill={SK} {...O(10)} />
            {[-120, -50, 20, 90].map((fx, i) => <rect key={fx} x={960 + fx - 30} y={860 - [10, 40, 36, 0][i]} width={64} height={150} rx={30} fill={SK} {...O(8)} />)}
            <ellipse cx={1250} cy={990} rx={46} ry={80} fill={SK} {...O(8)} transform="rotate(40 1250 990)" />
            {Array.from({ length: 10 }).map((_, i) => {
              const at = 4 + i * Math.max(2.5, (d * 0.6) / 10), u = clamp01((t - at) / 8);
              return u > 0 ? <Owl key={i} x={900 + ((i * 37) % 120)} y={-120 + u * (1080 - 120 - i * 12)} s={0.42} r={i * 33} /> : null;
            })}
          </g>
        ) : (
          <g>
            <path d="M980 1200 Q 1000 900 1080 760" stroke={INK} strokeWidth={130} fill="none" strokeLinecap="round" />
            <path d="M980 1200 Q 1000 900 1080 760" stroke={SK} strokeWidth={112} fill="none" strokeLinecap="round" />
            <Owl x={1090 + Math.sin(t * 0.06) * 6} y={560} s={1.3} r={Math.sin(t * 0.04) * 6} />
            <rect x={1010} y={660} width={150} height={120} rx={50} fill={SK} {...O(8)} />
            <ellipse cx={1000} cy={640} rx={34} ry={60} fill={SK} {...O(8)} transform="rotate(-20 1000 640)" />
            <circle cx={1150} cy={470} r={60 + Math.sin(t * 0.2) * 10} fill="#fff" opacity={0.3} />
          </g>
        )}
        <Dust t={t} n={30} />
        <Grade id="cn10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** the Laurium mine: an oil-lamp tunnel, a miner strikes and silver glitters (rich = carts of silver ore heading out to the light) */
const Mine10: Tpl = ({ t, d, p }) => {
  const rich = p.mode === "rich";
  const hitAt = rich ? -100 : p.mode === "dig" ? 1e9 : Math.min(10, d * 0.3), hit = t > hitAt;
  const swing = Math.sin(t * 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="mn10" sd={4} />
        <defs><radialGradient id="mn-lamp" cx="0.55" cy="0.4" r="0.6"><stop offset="0" stopColor="#8a6238" /><stop offset="1" stopColor="#120c08" /></radialGradient></defs>
        <Push t={t} k={0.0006}>
          <rect width={W} height={H} fill="url(#mn-lamp)" />
          {/* tunnel going away, lit at the end */}
          <ellipse cx={rich ? 960 : 360} cy={470} rx={140} ry={170} fill={rich ? "#f7dcae" : "#2a1e14"} filter="url(#mn10)" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + i * 90} ${180 + i * 40} L ${200 + i * 90} ${900 - i * 40} M${200 + i * 90 - 30} ${180 + i * 40} L ${1720 - i * 90 + 30} ${180 + i * 40} M${1720 - i * 90} ${180 + i * 40} L ${1720 - i * 90} ${900 - i * 40}`} stroke="#5a3c22" strokeWidth={34 - i * 7} fill="none" opacity={0.9} />)}
          <path d="M0 900 Q 960 860 1920 900 L 1920 1080 L 0 1080 Z" fill="#3a2a1e" />
          {!rich && <g>
            <path d="M1180 200 Q 1500 260 1760 220 L 1920 200 L 1920 900 L 1260 900 Q 1180 600 1180 200 Z" fill="#4a3a2e" {...O(6)} />
            <path d="M1300 300 Q 1420 460 1390 600 Q 1440 720 1520 860" stroke="#e8eef2" strokeWidth={hit ? 30 : 10} fill="none" opacity={hit ? 1 : 0.35} />
            {hit && Array.from({ length: 16 }).map((_, i) => { const u = clamp01((t - hitAt) / 18); return <path key={i} d={`M${1400 + Math.cos(i) * u * 260} ${560 + Math.sin(i * 1.7) * u * 240} l 8 -18 l 8 18 l -8 18 Z`} fill="#fff" opacity={1 - u * 0.7} />; })}
          </g>}
          {/* oil lamps */}
          {[[520, 300], [1180, 260]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={90} fill="#ffb03a" opacity={0.12} /><ellipse cx={x} cy={y + 10} rx={22} ry={10} fill="#8a6a3a" {...O(4)} /><path d={`M${x + 14} ${y + 2} q 6 -22 0 -30 q -8 12 0 30 Z`} fill="#ffcf6a" /></g>)}
          {rich && Array.from({ length: 3 }).map((_, i) => { const x = 360 + i * 520 + ((t * 2) % 120); return <g key={i}><rect x={x - 110} y={760} width={220} height={110} rx={10} fill="#6a4a2a" {...O(6)} />{Array.from({ length: 7 }).map((_, q) => <circle key={q} cx={x - 80 + q * 26} cy={752 - (q % 2) * 16} r={22} fill="#c9cfd5" {...O(4)} />)}<circle cx={x - 70} cy={880} r={22} fill="#3a2a1e" {...O(5)} /><circle cx={x + 70} cy={880} r={22} fill="#3a2a1e" {...O(5)} /></g>; })}
        </Push>
        {!rich && <Actor a="dig" t={t} x={1120} y={1130} s={0.95} id="mn10a" outfit="rower" over={{ rot: Math.sin(t * 0.05 + 9) * 1.4, look: MINER, shadow: false, face: hit ? { eyes: "wide", brows: "up", mouth: "o", lookX: 0.8 } : { eyes: "half", brows: "angry", mouth: "teeth", lookX: 0.8 }, pose: hit ? { ...IDLE, armL: [40, 20], armR: [40, 20] } : { ...IDLE, lean: 10 + swing * 8, armR: [70 + swing * 40, 50], armL: [80 + swing * 40, 30] } }} />}
        {rich && [[520, 1180, 0.9, 3], [1420, 1220, 1.0, 21]].map(([x, y, s, sd], i) => <Actor key={i} a="cheer" t={t + i * 7} x={x} y={y} s={s} id={`mnr${i}`} outfit="rower" over={{ look: greekLook(sd), shadow: false, hat: undefined }} />)}
        <Dust t={t} n={46} />
        <Grade id="mn10" warm={0.04} v={0.65} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the Assembly on the Pnyx hill: a packed crowd of citizens (share = cheering about the money; stand = one man rises on the
 * speaker's stone and the crowd turns; vote = hands up) */
const Pnyx10: Tpl = ({ t, d, p, w }) => {
  const mode = p.mode ?? "share";
  const stand = mode === "stand", vote = mode === "vote";
  const turn = stand ? ease(t / 14) : 1;
  const crowd: [number, number, number][] = [];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) crowd.push([120 + i * (220 + r * 20) + r * 70 + (r % 2) * 40, 760 + r * 120, 0.36 + r * 0.14]);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="px10f" sd={4} /><Blur id="px10n" sd={2.5} />
        <Push t={t} k={0.0005} cy={460}>
          <Golden hz={520} />
          <g filter="url(#px10f)">
            {/* Athens below: the Acropolis on its rock */}
            <path d="M0 520 Q 500 470 960 500 Q 1400 470 1920 520 L 1920 620 L 0 620 Z" fill="#b8a07a" />
            <path d="M1100 520 Q 1180 420 1300 430 Q 1420 430 1480 520 Z" fill="#a88a64" />
            {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={1220 + i * 22} y={392} width={10} height={40} fill="#efe6d2" />)}
            <path d="M1210 392 L 1390 392 L 1300 370 Z" fill="#efe6d2" />
          </g>
          <path d="M0 620 Q 960 580 1920 640 L 1920 1080 L 0 1080 Z" fill="#a8946a" />
          {/* the speaker's stone */}
          <path d="M860 700 L 1060 700 L 1080 780 L 840 780 Z" fill="#c9bfa8" {...O(6)} />
        </Push>
        {stand && <Actor a="point" t={t} x={960} y={700} s={0.5} id="px10t" outfit="greek" w={w} over={{ look: THEM, pose: { ...IDLE, armR: [150, -10] }, handR: "open", face: { eyes: "dot", brows: "angry", mouth: "teeth" }, shadow: false }} />}
        {crowd.map(([x, y, s], i) => {
          const L = greekLook(40 + i);
          const raise = vote && i % 5 !== 2 ? ease((t - 4 - (i % 7) * 2) / 8) : 0;
          const ch = mode === "share" ? Math.abs(Math.sin(t * 0.3 + i)) : 0;
          return <g key={i} filter={s > 0.6 ? "url(#px10n)" : undefined}>
            <Actor a="talk" t={t + i * 5} x={x} y={y + 260 * s} s={s} id={`px${i}`} outfit="greek"
              over={{ look: L, shadow: false, flip: stand ? turn > 0.5 === (x > 960) : i % 2 === 0,
                face: stand ? { eyes: "wide", brows: "up", mouth: "o", lookX: x > 960 ? -0.7 : 0.7 } : vote ? { eyes: "happy", brows: "up", mouth: "smile" } : { eyes: "happy", brows: "up", mouth: ch > 0.5 ? "grin" : "smile" },
                pose: vote ? { ...IDLE, armR: [30 + raise * 120, -10] } : mode === "share" ? { ...IDLE, armL: [40 + ch * 60, 30], armR: [40 + ch * 60, 30], hipY: ch * 8 } : IDLE,
                handR: vote ? "open" : "mitt" }} />
          </g>;
        })}
        <Dust t={t} n={26} />
        <Grade id="px10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** Themistocles close up, the Assembly soft behind him (ships = he calls for warships; tags = clever; east = looks east) */
const Them10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "intro";
  const face = mode === "ships" ? { eyes: "dot", brows: "angry", mouth: "teeth" } as const
    : mode === "east" ? { eyes: "half", brows: "one", mouth: "flat", lookX: 1 } as const
    : mode === "tags" ? { eyes: "half", brows: "one", mouth: "smirk", lookX: -0.4 } as const
    : { eyes: "half", brows: "one", mouth: "smirk" } as const;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="th10b" sd={8} />
        <Push t={t} k={0.0007} cy={420}>
          <g filter="url(#th10b)">
            <Golden hz={560} />
            {mode === "east" ? <g><rect x={0} y={560} width={W} height={520} fill="#3a83ad" /><rect x={1500} y={540} width={420} height={30} fill="#8a7a62" /></g>
              : <g><path d="M0 560 Q 960 520 1920 580 L 1920 1080 L 0 1080 Z" fill="#a8946a" />{Array.from({ length: 10 }).map((_, i) => <Actor key={i} a="talk" t={t + i * 4} x={100 + i * 190} y={900 + (i % 2) * 40} s={0.4} id={`thc${i}`} outfit="greek" over={{ look: greekLook(70 + i), shadow: false, flip: i % 2 === 0 }} />)}</g>}
          </g>
          <Rays x={1500} y={300} />
        </Push>
        <Actor a="talk" t={t} x={mode === "east" ? 760 : 900} y={1500} s={2.1} id="th10" outfit="greek" w={w} flip={mode === "east" ? false : undefined}
          over={{ look: THEM, shadow: false, face,
            pose: mode === "ships" ? { ...IDLE, armR: [118, 30], armL: [30, 10] } : mode === "tags" ? { ...IDLE, armR: [129, 159], armL: [16, 10] } : mode === "east" ? { ...IDLE, armL: [30, -120], armR: [30, -120] } : { ...IDLE, armL: [62, -128], armR: [16, 10] },
            handR: mode === "ships" ? "open" : "mitt" }} />
        <Dust t={t} n={24} />
        <Grade id="th10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** Xerxes on his throne, from low down; purple banners; an army soft behind (coming = it starts to march) */
const Xerxes10: Tpl = ({ t, p, w }) => {
  const score = p.mode === "score";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="xx10" sd={6} />
        <defs><linearGradient id="xx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4a6a" /><stop offset="0.7" stopColor="#d89a6a" /><stop offset="1" stopColor="#f0c890" /></linearGradient></defs>
        <Push t={t} k={0.0007} cy={420}>
          <rect width={W} height={H} fill="url(#xx-sky)" />
          <g filter="url(#xx10)">
            <rect x={0} y={700} width={W} height={380} fill="#b89a6a" />
            {Array.from({ length: 60 }).map((_, i) => { const x = (i * 71) % 2000 - 40, y = 720 + (i % 4) * 30; return <g key={i}><line x1={x} y1={y - 90} x2={x} y2={y} stroke="#4a3a2a" strokeWidth={4} /><circle cx={x} cy={y - 40} r={16} fill="#3a3040" /></g>; })}
          </g>
          {[260, 1660].map((x) => <g key={x}><line x1={x} y1={120} x2={x} y2={1080} stroke="#6a4a2a" strokeWidth={16} /><path d={`M${x} 140 L ${x + (x < 960 ? 220 : -220)} 160 L ${x + (x < 960 ? 200 : -200)} 520 L ${x} 500 Z`} fill="#5a2a6a" {...O(6)} /><circle cx={x + (x < 960 ? 110 : -110)} cy={320} r={50} fill="#e0b13a" {...O(5)} /></g>)}
          {/* the throne */}
          <path d="M700 1080 L 720 560 Q 960 480 1200 560 L 1220 1080 Z" fill="#c99a3a" {...O(10)} />
          <path d="M760 1080 L 776 600 Q 960 540 1144 600 L 1160 1080 Z" fill="#6a2a5a" />
        </Push>
        <Actor a="talk" t={t} x={960} y={1460} s={1.75} id="xx10x" outfit="king" w={w}
          over={{ rot: Math.sin(t * 0.05 + 10) * 1.4, look: XERX, shadow: false, face: score ? { eyes: "half", brows: "angry", mouth: "frown" } : { eyes: "half", brows: "angry", mouth: "smirk" }, pose: { ...IDLE, armL: [50, 40], armR: score ? [100, 10] : [50, 40] }, handR: score ? "point" : "mitt" }} />
        <Dust t={t} n={30} />
        <Grade id="xx10" warm={0.03} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** from a Greek clifftop: the Persian fleet along the coast, then filling the sea (count) */
const Horizon10: Tpl = ({ t, d, p }) => {
  const count = p.mode === "count";
  const n = count ? Math.round(12 + ease(t / (d * 0.7)) * 70) : 18;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="hz10" sd={2} /><Blur id="hz10n" sd={9} />
        <Push t={t} k={0.0004}>
          <Golden hz={480} />
          <Sea hz={480} t={t} />
          <path d="M1300 480 Q 1600 420 1920 440 L 1920 560 Q 1600 520 1300 480 Z" fill="#8a7a5a" />
          <g filter="url(#hz10)">{Array.from({ length: n }).map((_, i) => { const row = i % 5; return <Ship key={i} x={((i * 97 + row * 40) % 1900) + 20} y={500 + row * 34} s={0.09 + row * 0.03} t={t + i} side="pe" flip />; })}</g>
          <Haze y={490} o={0.3} />
        </Push>
        {/* the clifftop with two Greek scouts (we stand behind them) */}
        <g filter="url(#hz10n)"><path d="M0 820 Q 400 760 760 840 L 900 1080 L 0 1080 Z" fill="#6a5a42" /></g>
        <path d="M0 900 Q 300 860 560 920 L 640 1080 L 0 1080 Z" fill="#5a4a36" {...O(8)} />
        <BackOf x={300} y={1080} s={1.1} hairC="#2a1a14" lean={0} tunic="#b8432f" />
        <BackOf x={560} y={1110} s={0.95} hairC="#8a5a2a" lean={-3} tunic="#d8c29a" />
        <Dust t={t} n={22} />
        <Grade id="hz10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** the crews of the empire, one face at a time on a lineup: 0 = a Persian, 1 = a Phoenician sailor, 2 = an Egyptian and an Ionian Greek */
const Peoples10: Tpl = ({ t, p }) => {
  const st = Number(p.stage ?? 0);
  const cast: { look: Look; outfit: "king" | "greek" | "rower"; tunic?: string }[] = [
    { look: { beard: "full", beardC: "#1a1410", stache: "thick", hair: "long", hairC: "#1a1410", tunicC: "#6a4a8a" }, outfit: "greek" },
    { look: { beard: "long", beardC: "#2a1a14", stache: "thick", hair: "curly", hairC: "#2a1a14", helmet: "cap", helmetC: "#b8432f", tunicC: "#7a2a4a", nose: "hook" }, outfit: "greek" },
    { look: { hair: "none", helmet: "headband", helmetC: "#e8e0cc", nose: "small", tunicC: "#efe6d2" }, outfit: "rower" },
    { look: { hair: "curly", hairC: "#5a3a22", beard: "short", beardC: "#5a3a22", helmet: "pilos", helmetC: "#c98a3a", tunicC: "#2f6fb0" }, outfit: "greek" },
  ];
  const focus = st === 0 ? [0] : st === 1 ? [1] : [2, 3];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="pp10" sd={6} />
        <Push t={t} k={0.0005} cy={460}>
          <Golden hz={620} />
          <g filter="url(#pp10)"><rect x={0} y={620} width={W} height={460} fill="#3a83ad" />{Array.from({ length: 6 }).map((_, i) => <Ship key={i} x={100 + i * 360} y={680} s={0.3} t={t + i * 4} side="pe" flip />)}</g>
          <Haze y={640} o={0.3} />
          <Bulwark y={936} t={t} />
        </Push>
        {cast.map((c, i) => {
          const on = focus.includes(i);
          const x = st === 2 ? [0, 0, 700, 1240][i] : 960;
          if (!on) return null;
          return <Actor key={i} a="talk" t={t + i * 9} x={x} y={1400} s={1.7} id={`pp${i}`} outfit={c.outfit}
            over={{ look: c.look, shadow: false, flip: i === 3, face: i === 0 ? { eyes: "half", brows: "angry", mouth: "flat" } : i === 1 ? { eyes: "dot", brows: "one", mouth: "smirk" } : i === 2 ? { eyes: "dot", brows: "none", mouth: "flat" } : { eyes: "half", brows: "worried", mouth: "frown" },
              pose: i === 1 ? { ...IDLE, armL: [30, -120], armR: [30, -120] } : IDLE }} />;
        })}
        <Dust t={t} n={22} />
        <Grade id="pp10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** the trireme, cinematic: title = gliding past low over the water; long = full length passing the camera; sail = the sail
 * comes down; ram = close on the bronze ram cutting through the water */
const Tri10: Tpl = ({ t, d, p }) => {
  const mode = p.mode ?? "title";
  const sail = mode === "sail" ? 1 - ease((t - 6) / 24) : mode === "sailup" ? 1 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="tr10" sd={3} />
        <Push t={t} k={mode === "ram" ? 0.001 : 0.0004} cx={mode === "ram" ? 1300 : 960} cy={mode === "ram" ? 760 : 540}>
          <Golden hz={560} />
          <Sea hz={560} t={t} />
          <g filter="url(#tr10)">{Array.from({ length: 4 }).map((_, i) => <Ship key={i} x={200 + i * 520} y={590} s={0.14} t={t + i * 9} />)}</g>
          <Haze y={570} o={0.3} />
          {mode === "ram" ? (
            <g>
              <g transform="translate(-1300 -260)"><Ship x={1700} y={1100} s={2.6} t={t} oars={0.8} /></g>
              {Array.from({ length: 10 }).map((_, i) => { const u = ((t * 1.6 + i * 12) % 60) / 60; return <circle key={i} cx={1660 - u * 300} cy={834 - Math.sin(u * Math.PI) * 60} r={10 + u * 16} fill="#e8f6fc" opacity={0.9 - u} />; })}
            </g>
          ) : mode === "long" ? (
            <Ship x={1500 - t * 4} y={860} s={1.6} t={t} />
          ) : (
            <Ship x={820 + t * 1.2} y={830} s={1.05} t={t} sail={sail} />
          )}
          <rect x={0} y={mode === "ram" ? 840 : 850} width={W} height={240} fill="#245c80" opacity={0.75} />
        </Push>
        <Dust t={t} n={20} />
        <Grade id="tr10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** below deck, first person (from the approved style test): faces = the rowers on the bench opposite look up at you;
 * flute = the whole line pulls in time, a flute player at the stern in the light */
const Hull10: Tpl = ({ t, p }) => {
  const faces = p.mode === "faces";
  const beat = Math.sin(t * 0.35);
  if (faces) {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="hl10" sd={5} />
          <defs><radialGradient id="hl-glow" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#b8804a" /><stop offset="1" stopColor="#24180e" /></radialGradient></defs>
          <Push t={t} k={0.0006}>
            <rect width={W} height={H} fill="url(#hl-glow)" />
            {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 300 - 40} y={0} width={30} height={H} fill="#3a2818" opacity={0.6} />)}
            {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={160 + i * 320} cy={300} rx={18} ry={34} fill="#fff2c8" opacity={0.8} />)}
            <rect x={0} y={760} width={W} height={60} fill="#6e4a2a" {...O(6)} />
          </Push>
          {[[300, 4], [760, 9], [1200, 17], [1640, 26]].map(([x, sd], i) => (
            <g key={i} filter={i === 0 || i === 3 ? "url(#hl10)" : undefined}>
              <Actor a="talk" t={t + i * 11} x={x} y={1240 + (i % 2) * 30} s={i === 1 || i === 2 ? 1.15 : 0.95} id={`hlf${i}`} outfit="rower"
                over={{ look: { ...greekLook(sd), cloakC: "none", tunicC: ["#c9c3b0", "#a8b8c8", "#d8c29a", "#9ab08a"][i] }, shadow: false,
                  face: [{ eyes: "half", brows: "none", mouth: "flat" }, { eyes: "dot", brows: "up", mouth: "smile" }, { eyes: "half", brows: "angry", mouth: "teeth" }, { eyes: "dot", brows: "worried", mouth: "wavy" }][i] as never,
                  pose: { ...IDLE, lean: beat * 6, armL: [14, 24], armR: [14, 24] } }} />
              {(() => { const sc = i === 1 || i === 2 ? 1.15 : 0.95, yy = 1240 + (i % 2) * 30 - 170 * sc + beat * 8; return <path d={`M${x - 300 * sc} ${yy} L ${x + 300 * sc} ${yy}`} stroke="#8a6038" strokeWidth={40 * sc} strokeLinecap="round" />; })()}
            </g>
          ))}
          <Dust t={t} n={36} />
          <Grade id="hl10" v={0.6} />
        </Svg>
      </AbsoluteFill>
    );
  }
  // flute: reuse the approved first-person oar shot, plus the flute player in the light at the far end
  const ST = STYLE2;
  return (
    <AbsoluteFill>
      <ST t={t} d={300} p={{}} />
      <AbsoluteFill>
        <Svg>
          <Actor a="talk" t={t} x={905} y={640} s={0.26} id="flute" outfit="greek"
            over={{ look: { hair: "short", hairC: "#5a3a22", beard: "short", beardC: "#5a3a22", tunicC: "#efe6d2" }, shadow: false, face: { eyes: "closed", brows: "up", mouth: "o" }, blink: true, pose: { ...IDLE, armL: [70, 80], armR: [70, 80] } }} />
          <circle cx={905} cy={520} r={70 + Math.abs(beat) * 10} fill="#fff2c8" opacity={0.12} />
        </Svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** any map or diagram from video #9 laid on a candle-lit table: same facts, new look (of = template id) */
const Table10: Tpl = (props) => {
  const { t, p } = props;
  const of = p.of ?? "map9";
  const Inner = ({ ...TEMPLATES9, ...TEMPLATES9B, ...TEMPLATES9C, ...TEMPLATES9D } as Record<string, Tpl>)[of];
  const flick = 0.92 + Math.sin(t * 0.7) * 0.03 + Math.sin(t * 1.9) * 0.02;
  return (
    <AbsoluteFill style={{ background: "#1a110a" }}>
      <AbsoluteFill>
        <Svg>
          <defs><radialGradient id="tb-glow" cx="0.3" cy="0.2" r="0.9"><stop offset="0" stopColor="#8a5a30" /><stop offset="1" stopColor="#1a110a" /></radialGradient></defs>
          <rect width={W} height={H} fill="url(#tb-glow)" />
          {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={0} y1={i * 130} x2={W} y2={i * 130 + 40} stroke="#2a1a0e" strokeWidth={6} />)}
        </Svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${0.84 + t * 0.0003}) rotate(-0.8deg)`, borderRadius: 16, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.7)", filter: `sepia(0.35) saturate(0.85) brightness(${flick})` }}>
        {Inner ? <Inner {...props} /> : null}
      </AbsoluteFill>
      <AbsoluteFill>
        <Svg>
          <defs><radialGradient id="tb-candle" cx="0.08" cy="0.12" r="0.5"><stop offset="0" stopColor="#ffcf6a" stopOpacity={0.35 * flick} /><stop offset="1" stopColor="#ffcf6a" stopOpacity="0" /></radialGradient></defs>
          <rect width={W} height={H} fill="url(#tb-candle)" />
          <Dust t={t} n={24} />
          <Grade id="tb10" warm={0.05} v={0.6} />
        </Svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// the approved first-person oar shot lives in the style test
import { STYLETEST } from "./styletest";
const STYLE2 = STYLETEST.st2;

export const TEMPLATES10: Record<string, Tpl> = {
  rail10: RailT, twin10: Twin10, burn10: Burn10, grim10: Grim10, ram10: Ram10, three10: Three10, coin10: Coin10, mine10: Mine10,
  pnyx10: Pnyx10, them10: Them10, xerxes10: Xerxes10, horizon10: Horizon10, peoples10: Peoples10, tri10: Tri10, hull10: Hull10, table10: Table10,
};
export const _u10 = [FACES];
