// The Ship Guy: Salamis REMAKE, Part 2 in look v2 (the riddle, Athens burns, the argument, the trick).
// Same rules as templates10.tsx: individual characters, cinematic depth, quiet scenes for war (no gore, nobody in the water),
// maps/diagrams from video #9 go on the candle-lit table (table10).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, clamp01 } from "./templates3";
import { rnd } from "./templates5";
import { O, ease } from "./templates7";
import { TriTop } from "./templates9";
import { greekLook, persianLook, Look } from "./looks";
import { BackOf, Blur, Dust, Golden, Haze, Rays } from "./styletest";
import { Bulwark, Grade, Push, Sea, Ship, THEM } from "./templates10";

// ------------------------------------------------------------------ cast for Part 2
const PYTHIA: Look = { hair: "long", hairC: "#3a2a20", tunicC: "#efe9dc" };
const EURY: Look = { hair: "long", hairC: "#5a3a22", beard: "full", beardC: "#5a3a22", stache: "thick", brows: "thick", tunicC: "#b8432f", cloakC: "#8a2a20", nose: "big" }; // Spartan commander
const ADEI: Look = { helmet: "corinthian", helmetC: "#c98a3a", crest: "#2a2420", beard: "short", beardC: "#2a1a14", tunicC: "#d8c29a", cloakC: "#4f6a8a", nose: "hook" }; // Corinthian commander
const SICIN: Look = { hair: "curly", hairC: "#2a1a14", nose: "small", ears: true, tunicC: "#8a7a62" }; // Themistocles' servant
const ARIST: Look = { hair: "short", hairC: "#9a948c", beard: "short", beardC: "#9a948c", age: 1, brows: "thick", tunicC: "#c9c3b0", cloakC: "#3a3a4a", nose: "big" };
const PADM: Look = { ...persianLook(3), helmet: "tiara", helmetC: "#6a4a8a", beard: "full", beardC: "#1a1410", stache: "thick" }; // Persian commander

const NightSky: React.FC<{ hz: number; moon?: boolean }> = ({ hz, moon = true }) => (
  <g>
    <defs><linearGradient id={`ns${hz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1424" /><stop offset="1" stopColor="#24344e" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#ns${hz})`} />
    {Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 30) * hz * 0.9} r={1 + rnd(i + 7) * 2} fill="#e8eef8" opacity={0.3 + rnd(i + 3) * 0.5} />)}
    {moon && <g><circle cx={1460} cy={170} r={58} fill="#f4f0dc" /><circle cx={1460} cy={170} r={150} fill="#f4f0dc" opacity={0.06} /></g>}
  </g>
);
const NightSea: React.FC<{ hz: number; t: number }> = ({ hz, t }) => (
  <g>
    <rect x={0} y={hz} width={W} height={H - hz} fill="#142236" />
    {Array.from({ length: 18 }).map((_, i) => { const y = hz + 16 + Math.pow(rnd(i + 5), 1.6) * (H - hz); const x = (rnd(i) * W + t * 0.3) % W; return <path key={i} d={`M${x} ${y} q 18 -5 36 0`} stroke="#5a7aa0" strokeWidth={2 + (y - hz) / 140} fill="none" opacity={0.5} />; })}
    <path d={`M1400 ${hz + 4} L 1520 ${hz + 4} L 1540 ${H} L 1380 ${H} Z`} fill="#f4f0dc" opacity={0.05} />
  </g>
);
/** a lantern on a ship at night, reflected on the water */
const Lamp: React.FC<{ x: number; y: number; s?: number; t: number; i: number }> = ({ x, y, s = 1, t, i }) => {
  const f = 0.85 + Math.sin(t * 0.4 + i) * 0.1;
  return <g><circle cx={x} cy={y} r={30 * s} fill="#ffcf6a" opacity={0.18 * f} /><circle cx={x} cy={y} r={5 * s} fill="#ffe2a0" /><path d={`M${x - 3 * s} ${y + 14 * s} L ${x + 3 * s} ${y + 14 * s} L ${x + 1 * s} ${y + 70 * s} L ${x - 1 * s} ${y + 70 * s} Z`} fill="#ffcf6a" opacity={0.25 * f} /></g>;
};
/** lamp-lit tent interior for the commanders' council */
const Tent: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => {
  const f = 0.92 + Math.sin(t * 0.7) * 0.04;
  return (
    <g>
      <defs><radialGradient id={`tn${night ? 1 : 0}`} cx="0.5" cy="0.4" r="0.75"><stop offset="0" stopColor={night ? "#8a5a30" : "#c49058"} /><stop offset="1" stopColor={night ? "#160e08" : "#3a2414"} /></radialGradient></defs>
      <rect width={W} height={H} fill={`url(#tn${night ? 1 : 0})`} />
      {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${i * 320 - 60} 0 Q ${i * 320 + 100} 300 ${i * 320 - 20} 760`} stroke="#000" strokeWidth={16} opacity={0.12} fill="none" />)}
      <line x1={960} y1={0} x2={960} y2={760} stroke="#4a3018" strokeWidth={26} />
      <circle cx={960} cy={300} r={220 * f} fill="#ffcf6a" opacity={0.1} />
      <path d="M940 300 L 980 300 L 970 330 L 950 330 Z" fill="#8a6a3a" {...O(4)} /><path d={`M960 296 q 8 -18 0 -30 q -8 12 0 30 Z`} fill="#ffd27a" />
    </g>
  );
};
/** the council table with a map on it */
const Table: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M120 ${y} L 1800 ${y} L 1920 ${H} L 0 ${H} Z`} fill="#6a4426" stroke={INK} strokeWidth={8} />
    <path d={`M700 ${y + 20} L 1220 ${y + 20} L 1260 ${y + 110} L 660 ${y + 110} Z`} fill="#e8d6a6" stroke={INK} strokeWidth={5} />
    <path d={`M760 ${y + 60} Q 900 ${y + 30} 980 ${y + 70} Q 1080 ${y + 100} 1180 ${y + 60}`} stroke="#3a83ad" strokeWidth={10} fill="none" />
  </g>
);

// ================================================================== the riddle
/** Delphi: envoys climbing to the temple on the mountainside (out) / inside, the Pythia on her tripod in the vapours (in) */
const Delphi10: Tpl = ({ t, p }) => {
  if (p.mode === "in") return <Oracle10 t={t} d={120} p={{ mode: "intro" }} />;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="dl10" sd={4} />
        <Push t={t} k={0.0005} cy={380}>
          <Golden hz={700} />
          <g filter="url(#dl10)">
            <path d="M0 520 L 300 260 L 560 420 L 820 180 L 1180 400 L 1500 220 L 1920 480 L 1920 1080 L 0 1080 Z" fill="#9a8a72" />
            <path d="M0 640 L 400 480 L 760 600 L 1100 470 L 1500 560 L 1920 520 L 1920 1080 L 0 1080 Z" fill="#b8a07a" />
          </g>
          <Haze y={560} o={0.3} />
          {/* the temple on its terrace */}
          <g transform="translate(1120 430)">
            <rect x={-260} y={60} width={520} height={30} fill="#efe6d2" {...O(5)} />
            {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-230 + i * 64} y={-80} width={26} height={140} fill="#f4efe2" {...O(4)} />)}
            <path d="M-270 -80 L 270 -80 L 0 -150 Z" fill="#efe6d2" {...O(5)} />
            <rect x={-270} y={-96} width={540} height={18} fill="#e0d6c0" {...O(4)} />
          </g>
          {/* the sacred way: steps up the slope */}
          <path d="M240 1080 Q 700 860 1000 560" stroke="#d8c8a0" strokeWidth={90} fill="none" />
          {Array.from({ length: 10 }).map((_, i) => { const u = i / 10; return <path key={i} d={`M${240 + u * 760 - 40} ${1080 - u * 520} l 80 -20`} stroke="#b8a880" strokeWidth={5} />; })}
        </Push>
        {/* three envoys from Athens, climbing */}
        {[[620, 1010, 0.55, 200], [760, 940, 0.48, 203], [880, 870, 0.42, 207]].map(([x, y, s, sd], i) => (
          <Actor key={i} a="talk" t={t + i * 9} x={x + t * 0.4} y={y - t * 0.25} s={s} id={`env${i}`} outfit="greek" over={{ look: greekLook(sd), shadow: false, flip: true, pose: { ...IDLE, lean: -6, legL: [-14 + Math.sin(t * 0.2 + i) * 14, 10], legR: [14 - Math.sin(t * 0.2 + i) * 14, 10] }, face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 0.6, lookY: -0.4 } }} />
        ))}
        <Dust t={t} n={26} />
        <Grade id="dl10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** the Pythia in the vapours; her vision floats in the smoke behind her (burn = Athens in flames, wall = a wall of wooden ships,
 * island = Salamis glowing; intro = the envoys kneel in front of her) */
const Oracle10: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "intro";
  const vis = ease(t / 18);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="or10" sd={10} /><Blur id="or10v" sd={3} />
        <defs><radialGradient id="or-in" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#6a5a6a" /><stop offset="1" stopColor="#120c12" /></radialGradient></defs>
        <Push t={t} k={0.0007} cy={460}>
          <rect width={W} height={H} fill="url(#or-in)" />
          {/* vapour rising from the crack in the floor */}
          <g filter="url(#or10)">{Array.from({ length: 10 }).map((_, i) => { const u = ((t * 0.4 + i * 18) % 180) / 180; return <circle key={i} cx={960 + Math.sin(u * 5 + i) * 120} cy={900 - u * 800} r={80 + u * 200} fill="#c8c0d8" opacity={0.22 * (1 - u)} />; })}</g>
          {/* the vision inside the smoke */}
          {mode !== "intro" && <g opacity={vis * 0.85} filter="url(#or10v)" transform="translate(960 330)">
            <circle r={250} fill="#2a2030" opacity={0.5} />
            {mode === "burn" && <g>{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-180 + i * 60} y={-40 - (i % 3) * 30} width={44} height={140 + (i % 3) * 30} fill="#3a2a22" />)}{Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-190 + i * 40} ${-50 - (i % 3) * 30} q 12 -40 0 -70 q -16 30 0 70 Z`} fill="#ff9a3a" opacity={0.6 + Math.sin(t * 0.5 + i) * 0.3} />)}</g>}
            {mode === "wall" && <g>{Array.from({ length: 4 }).map((_, i) => <g key={i} transform={`translate(${-40 + (i % 2) * 40} ${-90 + i * 56}) scale(0.32)`}><Ship x={0} y={0} s={1} t={t + i * 9} oars={0.6} /></g>)}</g>}
            {mode === "island" && <g><ellipse cx={0} cy={40} rx={220} ry={60} fill="#5a7a5a" /><path d="M-160 40 Q -60 -60 40 -20 Q 120 -50 180 40 Z" fill="#7a9a6a" /><circle cx={0} cy={-80} r={60 + Math.sin(t * 0.1) * 6} fill="#ffe2a0" opacity={0.35} /></g>}
          </g>}
          {/* tripod */}
          <path d="M880 1080 L 930 760 M1040 1080 L 990 760 M960 1080 L 960 760" stroke="#c98a3a" strokeWidth={16} />
          <ellipse cx={960} cy={760} rx={110} ry={26} fill="#b8803a" {...O(6)} />
        </Push>
        <Actor a="talk" t={t} x={960} y={1040} s={0.9} id="pythia" outfit="queen"
          over={{ look: PYTHIA, shadow: false, face: { eyes: mode === "intro" ? "closed" : "wide", brows: "up", mouth: mode === "burn" ? "o" : "flat", lookY: -0.4 }, blink: mode === "intro", pose: { ...IDLE, armL: [120 + Math.sin(t * 0.08) * 10, 20], armR: [120 + Math.sin(t * 0.08 + 1) * 10, 20], hipY: -30 }, handL: "open", handR: "open", rot: Math.sin(t * 0.05) * 2, hat: { dx: 0, dy: -40000, rot: 0 } }} />
        {mode === "intro" && [[420, 1120, 1.0, 200], [1500, 1140, 1.05, 203]].map(([x, y, s, sd], i) => <BackOf key={i} x={x} y={y} s={s} hairC={greekLook(sd).hairC ?? "#5a3a22"} lean={i ? -4 : 4} tunic={greekLook(sd).tunicC} />)}
        <Dust t={t} n={30} />
        <Grade id="or10" warm={0.02} v={0.65} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Athenians arguing in the Agora (default = two groups shouting; fence = old men point up at the Acropolis, a wooden fence drawn
 * round it; ships = Themistocles points down to the harbour full of ships) */
const Argue10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "argue";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ag10" sd={5} />
        <Push t={t} k={0.0005} cy={420}>
          <Golden hz={640} />
          <g filter="url(#ag10)">
            <path d="M0 640 Q 960 600 1920 650 L 1920 1080 L 0 1080 Z" fill="#c9b08a" />
            {/* the Acropolis on its rock / the harbour */}
            {mode !== "ships" ? <g>
              <path d="M1100 640 Q 1180 470 1340 470 Q 1520 470 1600 640 Z" fill="#a88a64" />
              {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={1250 + i * 26} y={420} width={12} height={50} fill="#efe6d2" />)}
              <path d="M1240 420 L 1450 420 L 1345 396 Z" fill="#efe6d2" />
            </g> : <g>
              <rect x={900} y={600} width={1020} height={60} fill="#3a83ad" />
              {Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${980 + i * 110} ${632}) scale(0.1)`}><Ship x={0} y={0} s={1} t={t + i * 5} oars={0} /></g>)}
            </g>}
          </g>
          {mode === "fence" && <g opacity={ease(t / 14)}>{Array.from({ length: 16 }).map((_, i) => <rect key={i} x={1170 + i * 24} y={470 - Math.sin((i / 15) * Math.PI) * 24} width={14} height={60} fill="#8a5a2a" {...O(3)} />)}</g>}
          <Haze y={640} o={0.25} />
        </Push>
        {mode === "ships"
          ? <Actor a="point" t={t} x={760} y={1380} s={1.6} id="ag-th" outfit="greek" w={w} over={{ look: THEM, shadow: false, pose: { ...IDLE, armR: [96, 10], armL: [20, 10] }, handR: "point", face: { eyes: "dot", brows: "up", mouth: "smirk", lookX: 0.8 }, rot: Math.sin(t * 0.05) * 1.2 }} />
          : [[260, 1150, 0.85, 120, false], [560, 1200, 0.95, 121, false], [1460, 1180, 0.9, 122, true], [1720, 1150, 0.8, 123, true], [900, 1080, 0.6, 124, false]].map(([x, y, s, sd, fl], i) => {
            const shout = Math.abs(Math.sin(t * 0.3 + i)) > 0.5;
            return <Actor key={i} a="talk" t={t + i * 7} x={x as number} y={y as number} s={s as number} id={`ag${i}`} outfit="greek"
              over={{ look: greekLook(sd as number), shadow: false, flip: fl as boolean,
                face: mode === "fence" ? { eyes: "dot", brows: "up", mouth: "smile", lookX: 0.7, lookY: -0.6 } : { eyes: "dot", brows: "angry", mouth: shout ? "teeth" : "frown", lookX: (fl ? -0.6 : 0.6) },
                pose: mode === "fence" && i < 2 ? { ...IDLE, armR: [130, 0] } : { ...IDLE, armR: [60 + Math.sin(t * 0.3 + i) * 30, 30], armL: [20, 10] }, handR: mode === "fence" && i < 2 ? "point" : "open" }} />;
          })}
        <Dust t={t} n={24} />
        <Grade id="ag10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** Themistocles close up at dusk with a wax tablet (divine = he taps the word; dark = the light drops, darker word) */
const Them10b: Tpl = ({ t, p, w }) => {
  const dark = p.mode === "dark";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="tb10" sd={8} />
        <Push t={t} k={0.0007} cy={420}>
          <g filter="url(#tb10)">
            <Golden hz={600} />
            <path d="M0 600 Q 960 560 1920 610 L 1920 1080 L 0 1080 Z" fill="#a8946a" />
            {Array.from({ length: 8 }).map((_, i) => <Actor key={i} a="talk" t={t + i * 4} x={120 + i * 240} y={920} s={0.4} id={`tbc${i}`} outfit="greek" over={{ look: greekLook(150 + i), shadow: false, flip: i % 2 === 0 }} />)}
          </g>
          <Rays x={1500} y={300} />
        </Push>
        {dark && <rect width={W} height={H} fill="#1a1020" opacity={ease(t / 20) * 0.45} />}
        <Actor a="talk" t={t} x={860} y={1500} s={2.0} id="tb-th" outfit="greek" w={w}
          over={{ look: THEM, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: dark ? { eyes: "half", brows: "angry", mouth: "frown" } : { eyes: "dot", brows: "up", mouth: "smile", lookX: 0.6 }, pose: { ...IDLE, armR: [118, 30], armL: [20, 10] }, handR: "point" }} />
        {/* wax tablet with the word */}
        <g transform={`translate(1420 ${560 + Math.sin(t * 0.05) * 6}) rotate(6)`}>
          <rect x={-200} y={-120} width={400} height={240} rx={14} fill="#8a5a2a" {...O(8)} />
          <rect x={-176} y={-96} width={352} height={192} rx={8} fill={dark ? "#3a3030" : "#e8d6a6"} />
          <text x={0} y={22} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={64} fill={dark ? "#b8432f" : "#3a2a1a"}>{dark ? "CURSED" : "DIVINE"}</text>
        </g>
        <Dust t={t} n={22} />
        <Grade id="tb10" v={dark ? 0.7 : 0.5} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== Athens burns
/** the Persian army on the road to Athens: rows of soldiers, banners, dust; Athens small on the horizon */
const Road10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="rd10" sd={3} />
      <Push t={t} k={0.0006} cy={500}>
        <Golden hz={560} />
        <path d="M0 560 Q 960 520 1920 570 L 1920 1080 L 0 1080 Z" fill="#b8a07a" />
        <g filter="url(#rd10)"><path d="M1500 560 Q 1560 500 1640 500 Q 1720 500 1760 560 Z" fill="#a88a64" />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={1600 + i * 14} y={478} width={8} height={24} fill="#efe6d2" />)}</g>
        <path d="M-100 1080 Q 800 700 1560 570 L 1600 580 Q 900 760 400 1080 Z" fill="#d8c8a0" />
        <Haze y={600} o={0.35} />
        {Array.from({ length: 70 }).map((_, i) => {
          const row = i % 7, k = Math.floor(i / 7), u = clamp01((k * 0.1 + ((t * 0.004) % 0.1)));
          const x = -60 + u * 1500 + row * 26, y = 1080 - u * 500 + row * 14 - (1 - u) * 40, s = 1.1 - u * 0.85;
          return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <line x1={14} y1={-140} x2={14} y2={-20} stroke="#4a3a2a" strokeWidth={5} />
            <rect x={-14} y={-90} width={28} height={70} rx={8} fill={["#6a4a8a", "#b8a070", "#4a5a7a"][i % 3]} {...O(3)} />
            <circle cx={0} cy={-108} r={16} fill="#efe9dc" {...O(3)} />
            <path d="M-17 -112 Q 0 -140 17 -112 Z" fill="#e8dcc0" {...O(2)} />
          </g>;
        })}
        {[300, 900].map((x, i) => <g key={i} transform={`translate(${x + (t * 0.6) % 40} ${900 - i * 200})`}><line x1={0} y1={0} x2={0} y2={-260} stroke="#4a3a2a" strokeWidth={8} /><path d="M0 -260 L 120 -240 L 110 -150 L 0 -170 Z" fill="#5a2a6a" {...O(4)} /></g>)}
      </Push>
      <Dust t={t} n={50} />
      <Grade id="rd10" />
    </Svg>
  </AbsoluteFill>
);

/** Artemisium: default = two fleets clash off the headland (seen from the cliff); head = closer, ships locked together, smoke;
 * storm = night storm wrecking ships; wreck = calm morning, broken planks drifting (no people) */
const Art10: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "far";
  if (mode === "storm" || mode === "wreck") {
    const storm = mode === "storm";
    const flash = storm && (t % 50) < 3;
    return (
      <AbsoluteFill>
        <Svg>
          <Push t={t} k={0.0005}>
            {storm ? <g><rect width={W} height={H} fill="#1a2230" />{Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={rnd(i) * W} cy={100 + rnd(i + 3) * 200} rx={300} ry={80} fill="#2a3444" />)}</g> : <Golden hz={560} />}
            {storm ? <g>
              <rect x={0} y={560} width={W} height={520} fill="#1c3040" />
              {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-100 ${620 + i * 70 + Math.sin(t * 0.15 + i) * 30} Q 300 ${560 + i * 70} 700 ${630 + i * 70} T 1500 ${620 + i * 70} T 2100 ${630 + i * 70}`} stroke="#4a6a80" strokeWidth={10} fill="none" />)}
              {[[500, 700, 0.5, 12], [1300, 760, 0.6, -18], [900, 640, 0.3, 30]].map(([x, y, s, r], i) => <g key={i} transform={`rotate(${r + Math.sin(t * 0.12 + i) * 10} ${x} ${y})`}><Ship x={x} y={y + Math.sin(t * 0.15 + i) * 30} s={s} t={t} side="pe" oars={0} /></g>)}
              {Array.from({ length: 80 }).map((_, i) => { const x = (rnd(i) * W + t * 12) % W, y = (rnd(i + 5) * H + t * 30) % H; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 40} stroke="#a8b8c8" strokeWidth={2} opacity={0.4} />; })}
              {flash && <path d="M1200 0 L 1150 180 L 1210 200 L 1120 420" stroke="#fff" strokeWidth={8} fill="none" />}
            </g> : <g>
              <Sea hz={560} t={t} />
              {Array.from({ length: 14 }).map((_, i) => { const x = 140 + i * 130 + Math.sin(i) * 20, y = 640 + (i % 4) * 90; return <rect key={i} x={x} y={y} width={90 - (i % 3) * 16} height={14} rx={4} fill="#6a4a2a" {...O(3)} transform={`rotate(${i * 37} ${x} ${y})`} />; })}
            </g>}
          </Push>
          {flash && <rect width={W} height={H} fill="#fff" opacity={0.35} />}
          <Dust t={t} n={storm ? 0 : 20} />
          <Grade id="ar10s" warm={storm ? 0 : 0.04} v={0.6} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const head = mode === "head";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ar10" sd={2} /><Blur id="ar10m" sd={12} />
        <Push t={t} k={0.0005}>
          <Golden hz={560} />
          <Sea hz={560} t={t} />
          {!head && <path d="M1400 560 Q 1620 470 1920 480 L 1920 600 Q 1700 590 1400 560 Z" fill="#8a7a5a" />}
          <g filter={head ? undefined : "url(#ar10)"}>
            {Array.from({ length: head ? 4 : 16 }).map((_, i) => { const s = head ? 0.5 + (i % 2) * 0.15 : 0.12 + (i % 3) * 0.03; const y = head ? 760 + (i % 2) * 120 : 600 + (i % 3) * 30; const greek = i % 2 === 0; return <Ship key={i} x={head ? 380 + i * 380 : 300 + Math.floor(i / 2) * 150 + (greek ? 0 : 60)} y={y} s={s} t={t + i * 4} side={greek ? "gr" : "pe"} flip={!greek} />; })}
          </g>
          <g filter="url(#ar10m)">{Array.from({ length: 5 }).map((_, i) => { const u = ((t * 0.5 + i * 30) % 150) / 150; return <circle key={i} cx={head ? 700 + i * 200 : 700 + i * 120} cy={(head ? 640 : 560) - u * 300} r={40 + u * 100} fill="#4a4040" opacity={0.35 * (1 - u)} />; })}</g>
          <Haze y={570} o={0.25} />
        </Push>
        {!head && <g><path d="M0 860 Q 400 800 760 880 L 860 1080 L 0 1080 Z" fill="#5a4a36" {...O(8)} /><BackOf x={330} y={1100} s={1.0} hairC="#2a1a14" lean={0} tunic="#b8432f" /></g>}
        <Dust t={t} n={20} />
        <Grade id="ar10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** leaving Athens: families with bundles walk down to the boats at the pier (men = the men climb aboard the triremes) */
const Leave10: Tpl = ({ t, p }) => {
  const men = p.mode === "men";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="lv10" sd={4} />
        <Push t={t} k={0.0005}>
          <Golden hz={560} />
          <Sea hz={600} t={t} />
          <g filter="url(#lv10)"><path d="M0 560 Q 400 480 800 560 L 800 610 L 0 610 Z" fill="#a88a64" />{Array.from({ length: 5 }).map((_, i) => <rect key={i} x={160 + i * 110} y={500} width={70} height={70} fill="#efe6d2" />)}</g>
          {men ? <g>
            <Ship x={1260} y={760} s={0.9} t={t} oars={0} />
            <path d="M560 1080 L 900 740 L 960 760 L 640 1080 Z" fill="#8a6a44" {...O(5)} />
          </g> : <g>
            <rect x={1000} y={720} width={920} height={40} fill="#8a6a44" {...O(5)} />
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={1020 + i * 150} y={760} width={16} height={120} fill="#5a3a22" />)}
            {Array.from({ length: 3 }).map((_, i) => <g key={i} transform={`translate(${1160 + i * 260} ${800})`}><path d="M-110 0 Q 0 40 110 0 L 90 -36 L -90 -36 Z" fill="#6a4a2a" {...O(4)} /></g>)}
          </g>}
          <path d="M0 1080 L 0 760 Q 600 740 1000 760 L 1000 1080 Z" fill="#c9b08a" />
        </Push>
        {(men
          ? [[700, 1080, 0.75, 300], [400, 1150, 0.9, 301], [180, 1110, 0.8, 302]]
          : [[260, 1110, 0.8, 310], [520, 1160, 0.95, 311], [800, 1100, 0.7, 312], [960, 1060, 0.5, 313]]
        ).map(([x, y, s, sd], i) => (
          <Actor key={i} a="talk" t={t + i * 9} x={x + t * (men ? 1.2 : 0.8)} y={y - (men && i === 0 ? t * 0.6 : 0)} s={s} id={`lv${i}`} outfit="greek"
            over={{ look: men ? { ...greekLook(sd), cloakC: "none" } : greekLook(sd), shadow: false, flip: false,
              face: men ? { eyes: "half", brows: "angry", mouth: "flat", lookX: 0.6 } : { eyes: "dot", brows: "worried", mouth: "frown", lookX: 0.6 },
              pose: { ...IDLE, armL: men ? [160, 10] : [40, 60], armR: men ? [160, 10] : [30, 80], legL: [-12 + Math.sin(t * 0.2 + i) * 14, 10], legR: [12 - Math.sin(t * 0.2 + i) * 14, 10] }, prop: men ? undefined : "label" }} />
        ))}
        {men && [0, 1, 2].map((i) => { const x = 700 + i * -300 + t * 1.2, y = 1080 - (i === 0 ? t * 0.6 : 0) - 0.75 * 520; return <line key={i} x1={x - 150} y1={y + 30} x2={x + 150} y2={y - 30} stroke="#c4a070" strokeWidth={10} />; })}
        <Dust t={t} n={22} />
        <Grade id="lv10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** quiet: Persian soldiers in the empty streets (march) / the temples on the Acropolis burning at dusk (burn) */
const Acro10: Tpl = ({ t, p }) => {
  const burn = p.mode === "burn";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ac10" sd={10} />
        <defs><linearGradient id="ac-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={burn ? "#2a1a22" : "#7a6a7a"} /><stop offset="1" stopColor={burn ? "#c8603a" : "#d8b08a"} /></linearGradient></defs>
        <Push t={t} k={0.0004}>
          <rect width={W} height={H} fill="url(#ac-sky)" />
          {burn ? <g>
            <path d="M200 1080 Q 400 640 960 600 Q 1520 640 1720 1080 Z" fill="#3a2a22" />
            <g transform="translate(960 600)">
              <rect x={-360} y={-20} width={720} height={30} fill="#5a4a42" />
              {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-330 + i * 70} y={-210} width={30} height={190} fill="#6a5a50" />)}
              <path d="M-370 -210 L 370 -210 L 0 -290 Z" fill="#5a4a42" />
              {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${-340 + i * 45} ${-20 - (i % 3) * 40} q 20 -${70 + Math.abs(Math.sin(t * 0.3 + i)) * 50} 0 -${130 + (i % 4) * 30} q -26 50 0 ${130 + (i % 4) * 30} Z`} fill={i % 2 ? "#ff8a2a" : "#ffc04a"} opacity={0.85} />)}
            </g>
            <g filter="url(#ac10)">{Array.from({ length: 8 }).map((_, i) => { const u = ((t * 0.5 + i * 25) % 200) / 200; return <circle key={i} cx={960 + Math.sin(i) * 200 + u * 200} cy={420 - u * 400} r={80 + u * 160} fill="#1a1416" opacity={0.5 * (1 - u)} />; })}</g>
          </g> : <g>
            {/* an empty street of Athens: walls, doors shut, a dropped basket */}
            <path d="M0 0 L 620 380 L 620 760 L 0 1080 Z" fill="#d8c8a8" {...O(5)} />
            <path d="M1920 0 L 1300 380 L 1300 760 L 1920 1080 Z" fill="#c8b898" {...O(5)} />
            <path d="M0 1080 L 620 760 L 1300 760 L 1920 1080 Z" fill="#b8a07a" />
            {[[200, 600], [420, 520], [1500, 520], [1700, 600]].map(([x, y], i) => <rect key={i} x={x - 40} y={y - 80} width={80} height={160} fill="#5a3a22" {...O(4)} />)}
            <ellipse cx={1080} cy={1000} rx={50} ry={20} fill="#8a6a3a" {...O(4)} />
            <rect x={620} y={380} width={680} height={380} fill="#e8d0b0" opacity={0.6} />
          </g>}
        </Push>
        {!burn && Array.from({ length: 5 }).map((_, i) => (
          <Actor key={i} a="watch" t={t + i * 6} x={760 + (i % 3) * 180 + t * 0.2} y={820 + Math.floor(i / 3) * 140} s={0.35 + Math.floor(i / 3) * 0.12} id={`ps${i}`} outfit="greek"
            over={{ look: { ...persianLook(i + 10), helmet: "tiara", helmetC: "#e8dcc0", tunicC: ["#6a4a8a", "#4a5a7a", "#b8a070"][i % 3] }, shadow: false, flip: i % 2 === 0, face: { eyes: "dot", brows: "one", mouth: "flat", lookX: i % 2 ? 0.6 : -0.6 } }} />
        ))}
        <Dust t={t} n={burn ? 40 : 20} />
        <Grade id="ac10" warm={burn ? 0 : 0.04} v={0.65} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== the argument
/** the Greek fleet gathered in the bay of Salamis: ships pulled up on the beach and at anchor, camp tents (cities = flags of
 * many cities on the sterns, closer) */
const Bay10: Tpl = ({ t, p }) => {
  const cities = p.mode === "cities";
  const flags = ["#b8432f", "#2f6fb0", "#e0b13a", "#4f8a5b", "#8a5aa8", "#efe9dc"];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="by10" sd={2.5} />
        <Push t={t} k={0.0005} cy={600}>
          <Golden hz={480} />
          <Sea hz={480} t={t} />
          <path d="M0 480 Q 500 430 900 480 L 900 500 L 0 500 Z" fill="#8a7a5a" />
          <g filter="url(#by10)">{Array.from({ length: cities ? 0 : 40 }).map((_, i) => { const row = i % 4; return <Ship key={i} x={((i * 151) % 1900) + 20} y={520 + row * 40} s={0.09 + row * 0.03} t={t + i} oars={0} />; })}</g>
          {cities && Array.from({ length: 6 }).map((_, i) => { const x = 160 + i * 320, y = 620 + (i % 2) * 120, s = 0.32 + (i % 2) * 0.08; return <g key={i}><Ship x={x} y={y} s={s} t={t + i * 9} oars={0} /><line x1={x - 470 * s} y1={y - 180 * s} x2={x - 470 * s} y2={y - 380 * s} stroke="#4a3220" strokeWidth={5} /><path d={`M${x - 470 * s} ${y - 380 * s} l ${70 + Math.sin(t * 0.2 + i) * 8} 12 l -${70 + Math.sin(t * 0.2 + i) * 8} 26 Z`} fill={flags[i]} {...O(3)} /></g>; })}
          {/* the beach with tents and the ships pulled up */}
          <path d="M0 820 Q 960 760 1920 830 L 1920 1080 L 0 1080 Z" fill="#c9b08a" />
          {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${120 + i * 270} 900 l 70 -100 l 70 100 Z`} fill={i % 2 ? "#e8dcc0" : "#d8c8a0"} {...O(4)} />)}
        </Push>
        <Dust t={t} n={20} />
        <Grade id="by10" />
      </Svg>
    </AbsoluteFill>
  );
};

/** the commanders' council in a lamp-lit tent: Eurybiades the Spartan (red cloak), Adeimantus of Corinth (helmet pushed up),
 * Themistocles. Modes: argue / them (Themistocles speaks) / threat (fist on the table) / stay (they sit back, sulking) /
 * night (still arguing, late) / fight (everyone stands, decided) */
const Council10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "argue";
  const night = mode === "night" || mode === "fight";
  const slam = mode === "threat" ? Math.max(0, 1 - Math.abs(t - 20) / 6) : 0;
  const shout = (i: number) => Math.abs(Math.sin(t * 0.32 + i)) > 0.45;
  const thFace = mode === "threat" ? { eyes: "dot", brows: "angry", mouth: "teeth" } : mode === "stay" ? { eyes: "half", brows: "none", mouth: "smirk" } : mode === "fight" ? { eyes: "dot", brows: "angry", mouth: "flat" } : { eyes: "dot", brows: "angry", mouth: shout(0) ? "teeth" : "flat" };
  const other = (i: number) => mode === "stay" ? { eyes: "half", brows: "angry", mouth: "frown" } : mode === "threat" ? { eyes: "wide", brows: "up", mouth: "o", lookX: i ? -0.6 : 0.6 } : mode === "fight" ? { eyes: "dot", brows: "angry", mouth: "flat" } : { eyes: "dot", brows: "angry", mouth: shout(i + 1) ? "teeth" : "frown", lookX: i ? -0.6 : 0.6 };
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(0 ${slam * 8})`}>
          <Push t={t} k={mode === "them" ? 0.0009 : 0.0005} cx={mode === "them" ? 960 : 960} cy={460}>
            <Tent t={t} night={night} />
          </Push>
          <Actor a="talk" t={t} x={420} y={mode === "stay" ? 1240 : 1180} s={1.2} id="c-eury" outfit="greek" flip={false}
            over={{ look: EURY, shadow: false, face: other(0) as never, pose: mode === "stay" ? { ...IDLE, armL: [30, -120], armR: [30, -120] } : { ...IDLE, armR: [70 + Math.sin(t * 0.3) * 20, 40], armL: [20, 10] }, handR: "open", rot: Math.sin(t * 0.05) * 1.2 }} />
          <Actor a="talk" t={t} x={1500} y={mode === "stay" ? 1240 : 1180} s={1.2} id="c-adei" outfit="greek" flip
            over={{ look: ADEI, shadow: false, face: other(1) as never, pose: mode === "stay" ? { ...IDLE, armL: [30, -120], armR: [30, -120] } : { ...IDLE, armR: [80 + Math.sin(t * 0.35) * 20, 30], armL: [20, 10] }, handR: "point", rot: Math.sin(t * 0.05 + 1) * 1.2 }} />
          <Actor a="talk" t={t} x={960} y={mode === "them" ? 1380 : 1250} s={mode === "them" ? 1.7 : 1.3} id="c-them" outfit="greek" w={w}
            over={{ look: THEM, shadow: false, face: thFace as never, pose: mode === "threat" ? { ...IDLE, armR: [40 + slam * 40, 40], armL: [20, 10] } : mode === "fight" ? { ...IDLE, armR: [150, -10], armL: [20, 10] } : { ...IDLE, armR: [90, 30], armL: [20, 10] }, handR: mode === "fight" ? "open" : "point", rot: Math.sin(t * 0.05 + 2) * 1.2 }} />
          <Table y={mode === "them" ? 960 : 900} />
        </g>
        <Dust t={t} n={26} />
        <Grade id={`cn${mode}`} warm={0.03} v={night ? 0.7 : 0.55} />
      </Svg>
    </AbsoluteFill>
  );
};

/** overhead: in the narrows only a few ships can meet at once; the big fleet jams up behind its own front line */
const Narrows10: Tpl = ({ t }) => {
  const k = ease(t / 40);
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0004}>
          <rect width={W} height={H} fill="#2f6f96" />
          {Array.from({ length: 30 }).map((_, i) => { const x = (rnd(i) * 2000 + t * 0.4) % 2000 - 40, y = 260 + rnd(i + 9) * 560; return <path key={i} d={`M${x} ${y} q 16 -5 32 0`} stroke="#cfe9f5" strokeWidth={3} fill="none" opacity={0.3} />; })}
          {/* the two shores */}
          <path d="M0 0 L 1920 0 L 1920 230 Q 1400 300 960 260 Q 500 220 0 300 Z" fill="#b8a07a" {...O(8)} />
          <path d="M0 1080 L 1920 1080 L 1920 860 Q 1400 800 960 830 Q 500 860 0 800 Z" fill="#a8946a" {...O(8)} />
          <text x={1500} y={200} fontFamily="Georgia, serif" fontSize={44} fill="#5a4a32" opacity={0.8}>MAINLAND</text>
          <text x={1460} y={980} fontFamily="Georgia, serif" fontSize={44} fill="#5a4a32" opacity={0.8}>SALAMIS</text>
          {/* Greek line across the strait */}
          {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${520} ${340 + i * 110}) rotate(0)`}><TriTop s={0.16} t={t} /></g>)}
          {/* the Persian mass, packed and pressing in */}
          {Array.from({ length: 30 }).map((_, i) => { const col = Math.floor(i / 5), row = i % 5; return <g key={i} transform={`translate(${880 + col * 150 - k * 100 + (row % 2) * 40} ${330 + row * 110 + Math.sin(i) * 14}) rotate(${180 + Math.sin(i * 2) * 14})`}><TriTop s={0.16} side="pe" t={t} /></g>; })}
          {/* the "front": only 5 against 5 */}
          <rect x={600} y={300} width={360} height={560} rx={30} fill="none" stroke="#ffd23f" strokeWidth={8} strokeDasharray="20 14" opacity={ease((t - 20) / 12)} />
        </Push>
        <Grade id="nr10" warm={0.03} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== the trick
/** think = Themistocles alone at night by a lamp; send = he whispers to his servant Sicinnus; boat = a small boat rows toward
 * the Persian lights; msg = Sicinnus kneels in a Persian tent; trap = the Persian commander points at the map, smiling;
 * believe = the Persian commanders laugh, sure of themselves */
const Trick10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "think";
  if (mode === "boat") {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="tk10" sd={3} />
          <Push t={t} k={0.0006}>
            <NightSky hz={520} />
            <NightSea hz={520} t={t} />
            <g filter="url(#tk10)">{Array.from({ length: 22 }).map((_, i) => <Lamp key={i} x={100 + i * 84 + (i % 3) * 10} y={530 + (i % 2) * 10} s={0.6} t={t} i={i} />)}</g>
            {/* the small boat */}
            <g transform={`translate(${520 + t * 2} ${820 + Math.sin(t * 0.1) * 4})`}>
              <path d="M-150 0 Q 0 50 150 0 L 130 -30 L -130 -30 Z" fill="#3a2a1e" {...O(5)} />
              <line x1={-40} y1={-20} x2={-180} y2={40} stroke="#6a5a48" strokeWidth={7} />
              <line x1={40} y1={-20} x2={-100} y2={40} stroke="#6a5a48" strokeWidth={7} />
            </g>
          </Push>
          <Actor a="talk" t={t} x={520 + t * 2} y={800 + Math.sin(t * 0.1) * 4} s={0.42} id="tk-sic" outfit="rower"
            over={{ look: { ...SICIN, cloakC: "#2a2a3a" }, shadow: false, flip: false, face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 0.7 }, pose: { ...IDLE, hipY: -90, legL: [-80, -6], legR: [-74, -10], armL: [70 + Math.sin(t * 0.2) * 20, 20], armR: [70 + Math.sin(t * 0.2) * 20, 20] } }} />
          <Grade id="tk10b" warm={0} v={0.7} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const persian = mode === "msg" || mode === "trap" || mode === "believe";
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0007} cy={420}>
          {persian ? <g>
            <defs><radialGradient id="pt-in" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#8a5a6a" /><stop offset="1" stopColor="#1a0e16" /></radialGradient></defs>
            <rect width={W} height={H} fill="url(#pt-in)" />
            {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${i * 380} 0 L ${i * 380 + 190} 0 L ${i * 380 + 150} 760 L ${i * 380 + 40} 760 Z`} fill="#5a2a6a" opacity={0.35} />)}
            {[300, 1620].map((x) => <g key={x}><circle cx={x} cy={360} r={120} fill="#ffcf6a" opacity={0.12} /><path d={`M${x} 360 q 10 -24 0 -38 q -10 14 0 38 Z`} fill="#ffd27a" /></g>)}
          </g> : <Tent t={t} night />}
        </Push>
        {(mode === "think" || mode === "send") && <Actor a="talk" t={t} x={mode === "send" ? 700 : 900} y={1420} s={1.8} id="tk-th" outfit="greek" w={w}
          over={{ look: THEM, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: mode === "think" ? { eyes: "half", brows: "one", mouth: "flat", lookX: 0.4, lookY: -0.3 } : { eyes: "half", brows: "one", mouth: "smirk", lookX: 0.8 }, pose: mode === "think" ? { ...IDLE, armR: [129, 159], armL: [16, 10] } : { ...IDLE, armR: [70, 70], armL: [20, 10] } }} />}
        {mode === "send" && <Actor a="talk" t={t} x={1380} y={1440} s={1.6} id="tk-sic" outfit="rower" flip
          over={{ look: SICIN, shadow: false, rot: Math.sin(t * 0.05 + 1) * 1.2, face: { eyes: "wide", brows: "worried", mouth: "wavy", lookX: -0.6 }, pose: { ...IDLE, armL: [20, 10], armR: [20, 10] } }} />}
        {mode === "msg" && <g>
          <Actor a="talk" t={t} x={1320} y={1300} s={1.4} id="tk-pa" outfit="king" flip over={{ look: PADM, shadow: false, face: { eyes: "half", brows: "one", mouth: "flat", lookX: -0.6, lookY: 0.4 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] }, hat: { dx: 0, dy: -40000, rot: 0 } }} />
          <Actor a="talk" t={t} x={620} y={1240} s={1.15} id="tk-sic2" outfit="rower" w={w} over={{ look: SICIN, shadow: false, face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 0.6, lookY: -0.4 }, pose: { ...IDLE, hipY: -60, lean: 14, armR: [80, 60], armL: [20, 10] }, handR: "open" }} />
        </g>}
        {(mode === "trap" || mode === "believe") && <g>
          {mode === "trap" && <Table y={880} />}
          <Actor a="talk" t={t} x={960} y={1360} s={1.7} id="tk-pa2" outfit="king" w={w}
            over={{ look: PADM, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: mode === "believe" ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "half", brows: "angry", mouth: "smirk", lookY: 0.4 }, pose: mode === "trap" ? { ...IDLE, armR: [60, 40], armL: [20, 10] } : { ...IDLE, armL: [40, 60], armR: [40, 60] }, handR: mode === "trap" ? "point" : "open", hat: { dx: 0, dy: -40000, rot: 0 } }} />
          {mode === "believe" && [[420, 1260, 1.2, 21], [1500, 1260, 1.2, 22]].map(([x, y, s, sd], i) => <Actor key={i} a="talk" t={t + i * 5} x={x} y={y} s={s} id={`tk-pb${i}`} outfit="king" flip={i === 1}
            over={{ look: { ...persianLook(sd), helmet: "tiara", helmetC: i ? "#2f6fb0" : "#b8432f", beard: "full", beardC: "#1a1410" }, shadow: false, face: { eyes: "happy", brows: "up", mouth: Math.sin(t * 0.4 + i) > 0 ? "grin" : "smile" }, pose: { ...IDLE, hipY: Math.abs(Math.sin(t * 0.4 + i)) * 8 }, hat: { dx: 0, dy: -40000, rot: 0 } }} />)}
        </g>}
        <Dust t={t} n={24} />
        <Grade id={`tk${mode}`} warm={0.02} v={0.65} />
      </Svg>
    </AbsoluteFill>
  );
};

/** night: Persian ships with lanterns slide across to block the exits (block); the whole fleet waits in lines (wait);
 * below deck at night the Persian rowers can barely keep their eyes open (row) */
const Night10: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "block";
  if (mode === "row") {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="nt10" sd={5} />
          <defs><radialGradient id="nt-in" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#5a4030" /><stop offset="1" stopColor="#0c0806" /></radialGradient></defs>
          <Push t={t} k={0.0006}>
            <rect width={W} height={H} fill="url(#nt-in)" />
            {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={i * 300 - 40} y={0} width={30} height={H} fill="#2a1a10" opacity={0.6} />)}
            <circle cx={960} cy={200} r={160} fill="#ffcf6a" opacity={0.1} />
            <rect x={0} y={760} width={W} height={60} fill="#4a3220" {...O(6)} />
          </Push>
          {[[300, 9], [760, 14], [1200, 19], [1640, 24]].map(([x, sd], i) => {
            const sc = i === 1 || i === 2 ? 1.15 : 0.95, beat = Math.sin(t * 0.08 + i * 0.3);
            return <g key={i} filter={i === 0 || i === 3 ? "url(#nt10)" : undefined}>
              <Actor a="talk" t={t + i * 11} x={x} y={1240 + (i % 2) * 30} s={sc} id={`nr${i}`} outfit="rower"
                over={{ look: { ...persianLook(sd), helmet: "none", cloakC: "none", tunicC: ["#6a5a7a", "#5a6a7a", "#7a6a5a", "#6a7a6a"][i] }, shadow: false, blink: i === 2,
                  face: [{ eyes: "half", brows: "worried", mouth: "flat" }, { eyes: "half", brows: "none", mouth: "o" }, { eyes: "closed", brows: "worried", mouth: "flat" }, { eyes: "half", brows: "worried", mouth: "wavy" }][i] as never,
                  pose: { ...IDLE, lean: beat * 4, tilt: i === 2 ? 8 : 0, armL: [14, 24], armR: [14, 24] } }} />
              <path d={`M${x - 300 * sc} ${1240 + (i % 2) * 30 - 170 * sc + beat * 6} L ${x + 300 * sc} ${1240 + (i % 2) * 30 - 170 * sc + beat * 6}`} stroke="#6a4a2a" strokeWidth={40 * sc} strokeLinecap="round" />
            </g>;
          })}
          <Dust t={t} n={20} />
          <Grade id="nt10r" warm={0} v={0.7} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const wait = mode === "wait";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="nt10b" sd={2} />
        <Push t={t} k={0.0005}>
          <NightSky hz={540} />
          <NightSea hz={540} t={t} />
          <path d="M0 540 Q 300 470 700 520 L 700 560 L 0 560 Z" fill="#0e1622" />
          <path d="M1300 540 Q 1600 480 1920 500 L 1920 560 L 1300 560 Z" fill="#0e1622" />
          <g filter="url(#nt10b)">
            {Array.from({ length: wait ? 30 : 12 }).map((_, i) => {
              const row = i % 3, x = wait ? 60 + Math.floor(i / 3) * 190 + row * 40 : 200 + i * 130 - (1 - ease(t / 60)) * 300 + row * 20, y = 580 + row * 60, s = 0.14 + row * 0.05;
              return <g key={i}><Ship x={x} y={y} s={s} t={t + i * 3} side="pe" flip oars={wait ? 0 : 0.6} crew={false} /><Lamp x={x - 380 * s} y={y - 200 * s} s={1.2 + row * 0.4} t={t} i={i} /></g>;
            })}
          </g>
        </Push>
        <Grade id={`nt${mode}`} warm={0} v={0.7} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Aristides: default = close in torchlight, an older man in a dark cloak; boat = his small boat slipping between the dark
 * Persian ships; news = at the tent entrance, the commanders turn round */
const Aristides10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "intro";
  if (mode === "boat") {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="ai10" sd={3} />
          <Push t={t} k={0.0006}>
            <NightSky hz={480} moon={false} />
            <NightSea hz={480} t={t} />
            <g filter="url(#ai10)">{[[300, 640, 0.42], [1500, 660, 0.5]].map(([x, y, s], i) => <g key={i}><Ship x={x} y={y} s={s} t={t} side="pe" flip={i === 1} oars={0} crew={false} /><Lamp x={x} y={y - 160 * s} s={1.2} t={t} i={i} /></g>)}</g>
            <g transform={`translate(${700 + t * 2.4} ${860})`}><path d="M-130 0 Q 0 44 130 0 L 112 -28 L -112 -28 Z" fill="#1e1612" {...O(4)} /></g>
          </Push>
          <Actor a="talk" t={t} x={700 + t * 2.4} y={840} s={0.4} id="ai-b" outfit="greek" over={{ look: ARIST, shadow: false, face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 0.7 }, pose: { ...IDLE, hipY: -90, legL: [-80, -6], legR: [-74, -10], armL: [70 + Math.sin(t * 0.18) * 20, 20], armR: [70 + Math.sin(t * 0.18) * 20, 20] } }} />
          <rect width={W} height={H} fill="#0a1020" opacity={0.2} />
          <Grade id="ai10b" warm={0} v={0.75} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const news = mode === "news";
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0007} cy={420}><Tent t={t} night /></Push>
        {news && [[380, 1260, 1.05, EURY], [1560, 1260, 1.05, ADEI]].map(([x, y, s, L], i) => <Actor key={i} a="talk" t={t} x={x as number} y={y as number} s={s as number} id={`an${i}`} outfit="greek" flip={i === 1}
          over={{ look: L as Look, shadow: false, face: { eyes: "wide", brows: "up", mouth: "o", lookX: i ? -0.8 : 0.8 }, pose: { ...IDLE, armL: [30, 20], armR: [30, 20] } }} />)}
        <Actor a="talk" t={t} x={960} y={news ? 1360 : 1460} s={news ? 1.5 : 1.9} id="ai-a" outfit="greek" w={w}
          over={{ look: ARIST, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: news ? { eyes: "dot", brows: "angry", mouth: "flat" } : { eyes: "half", brows: "worried", mouth: "flat", lookX: -0.3 }, pose: news ? { ...IDLE, armR: [100, 10], armL: [20, 10] } : IDLE, handR: news ? "open" : "mitt" }} />
        <Dust t={t} n={20} />
        <Grade id={`ai${mode}`} warm={0.02} v={0.7} />
      </Svg>
    </AbsoluteFill>
  );
};

export const TEMPLATES10B: Record<string, Tpl> = {
  delphi10: Delphi10, oracle10: Oracle10, argue10: Argue10, them10b: Them10b, road10: Road10, art10: Art10, leave10: Leave10, acro10: Acro10,
  bay10: Bay10, council10: Council10, narrows10: Narrows10, trick10: Trick10, night10: Night10, aristides10: Aristides10,
};
export const _u10b = [Bulwark, Haze];
