// The Ship Guy: Salamis REMAKE, Part 3 in look v2: the battle in the narrows.
// Rules: no gore (wrecked ships and planks only, no bodies), the wreckage and dusk shots are quiet, nobody stands in the water.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, clamp01 } from "./templates3";
import { rnd } from "./templates5";
import { O, ease } from "./templates7";
import { Trireme2 } from "./ships10";
import { greekLook, persianLook, Look } from "./looks";
import { Blur, Dust, Haze, MyFist } from "./styletest";
import { Bulwark, Grade, Push, Sea, Ship, THEM, XERX } from "./templates10";

const ARTEMISIA: Look = { hair: "long", hairC: "#2a1a14", helmet: "attic", helmetC: "#c98a3a", crest: "#2a2420", tunicC: "#8a2a4a" };
const SCRIBE = (i: number): Look => ({ ...persianLook(30 + i), helmet: "cap", helmetC: "#e8dcc0", beard: "short", beardC: "#2a1a14", tunicC: "#efe6d2" });

/** dawn light: pale gold low sky */
const Dawn: React.FC<{ hz: number }> = ({ hz }) => (
  <g>
    <defs>
      <linearGradient id={`dw${hz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6a8a" /><stop offset="0.6" stopColor="#e8b48a" /><stop offset="1" stopColor="#f8d8a8" /></linearGradient>
      <radialGradient id={`dws${hz}`} cx="0.25" cy="0.62" r="0.4"><stop offset="0" stopColor="#fff0c8" stopOpacity="0.8" /><stop offset="1" stopColor="#fff0c8" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={W} height={H} fill={`url(#dw${hz})`} />
    <rect width={W} height={H} fill={`url(#dws${hz})`} />
    <circle cx={480} cy={hz - 20} r={60} fill="#fff4d8" />
  </g>
);
/** the strait between two dark shores (mainland right, Salamis left) */
const Strait: React.FC<{ hz: number; t: number }> = ({ hz, t }) => (
  <g>
    <Sea hz={hz} t={t} />
    <path d={`M0 ${hz} Q 300 ${hz - 70} 620 ${hz - 30} L 760 ${hz} Z`} fill="#6a5a4a" />
    <path d={`M1200 ${hz} Q 1500 ${hz - 120} 1920 ${hz - 90} L 1920 ${hz} Z`} fill="#7a6a52" />
  </g>
);

// ================================================================== dawn, Xerxes on the hill
/** dawn = sunrise over the empty strait; enter = the Persian fleet streams into the strait in long lines */
const Dawn10: Tpl = ({ t, d, p }) => {
  const enter = p.mode === "enter";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="dn10" sd={2} />
        <Push t={t} k={0.0004}>
          <Dawn hz={560} />
          <Strait hz={560} t={t} />
          <Haze y={560} o={0.4} />
          {enter && <g filter="url(#dn10)">{Array.from({ length: 24 }).map((_, i) => { const row = i % 3, k = clamp01(t / (d * 0.9) * 1.2 - (Math.floor(i / 3) * 0.06)); const x = 2000 - k * (1200 + row * 200) + Math.floor(i / 3) * 140, y = 600 + row * 70, s = 0.16 + row * 0.07; return <Ship key={i} x={x} y={y} s={s} t={t + i * 3} side="pe" flip />; })}</g>}
          {!enter && <g>{[[300, 640, 0.18], [520, 660, 0.2]].map(([x, y, s], i) => <Ship key={i} x={x} y={y} s={s} t={t} oars={0} crew={false} />)}</g>}
          {/* the near Salamis shore with a Greek ship pulled up on the beach, crew waiting */}
          <path d="M0 900 Q 600 860 1100 940 L 1100 1080 L 0 1080 Z" fill="#5a4a38" />
        </Push>
        <Dust t={t} n={14} />
        <Grade id={`dn${enter ? 1 : 0}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Xerxes on the slope of Mount Aegaleos: hill = wide, his throne and parasol tiny above the strait; watch = close, smug;
 * scribes = scribes with wax tablets beside him; pleased = he points down, delighted; quote = he scowls */
const Throne10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "hill";
  if (mode === "hill") {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="th10f" sd={2.5} />
          <Push t={t} k={0.0006} cx={1500} cy={400}>
            <Dawn hz={620} />
            <g filter="url(#th10f)"><Strait hz={620} t={t} />{Array.from({ length: 20 }).map((_, i) => <Ship key={i} x={300 + (i % 10) * 120} y={650 + Math.floor(i / 10) * 40} s={0.08} t={t + i} side={i % 4 === 0 ? "gr" : "pe"} flip={i % 4 !== 0} crew={false} />)}</g>
            {/* the hillside */}
            <path d="M1100 1080 Q 1300 520 1920 380 L 1920 1080 Z" fill="#8a7a5a" {...O(6)} />
            {/* throne + parasol + guards */}
            <g transform="translate(1540 470)">
              <line x1={30} y1={-10} x2={30} y2={-170} stroke="#5a3a22" strokeWidth={6} />
              <path d="M-50 -160 Q 30 -210 110 -160 Z" fill="#6a2a6a" {...O(4)} />
              <rect x={-20} y={-70} width={60} height={70} fill="#c99a3a" {...O(4)} />
            </g>
            {[1440, 1660].map((x, i) => <g key={i}><line x1={x + 10} y1={390 + i * 10} x2={x + 10} y2={480 + i * 10} stroke="#3a2a1a" strokeWidth={4} /><rect x={x - 8} y={440 + i * 10} width={16} height={40} fill="#4a5a7a" /><circle cx={x} cy={430 + i * 10} r={10} fill="#efe9dc" /></g>)}
          </Push>
          <Actor a="talk" t={t} x={1550} y={470} s={0.22} id="th-x" outfit="king" over={{ look: XERX, shadow: false, pose: { ...IDLE, hipY: -60 } }} />
          <Grade id="th10h" warm={0.05} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const face = mode === "worry" ? { eyes: "wide", brows: "worried", mouth: "wavy", lookX: 0.6, lookY: -0.3 } : mode === "quote" ? { eyes: "dot", brows: "angry", mouth: "teeth" } : mode === "pleased" ? { eyes: "happy", brows: "up", mouth: "grin" } : { eyes: "half", brows: "one", mouth: "smirk", lookX: -0.7, lookY: 0.4 };
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="th10b" sd={7} />
        <Push t={t} k={0.0007} cy={420}>
          <g filter="url(#th10b)"><Dawn hz={640} /><Strait hz={640} t={t} />{Array.from({ length: 12 }).map((_, i) => <Ship key={i} x={100 + i * 160} y={680 + (i % 2) * 30} s={0.12} t={t + i} side={i % 3 === 0 ? "gr" : "pe"} flip={i % 3 !== 0} crew={false} />)}</g>
          <path d="M600 1080 L 640 560 Q 960 480 1280 560 L 1320 1080 Z" fill="#c99a3a" {...O(10)} />
          <path d="M680 1080 L 700 600 Q 960 540 1220 600 L 1240 1080 Z" fill="#6a2a5a" />
          <path d="M760 220 Q 960 120 1160 220 Z" fill="#6a2a6a" {...O(6)} />
        </Push>
        {mode === "scribes" && [[300, 1240, 1.1, 0], [1640, 1240, 1.1, 1]].map(([x, y, s, i]) => (
          <g key={i}>
            <Actor a="talk" t={t + i * 9} x={x} y={y} s={s} id={`scr${i}`} outfit="greek" flip={i === 1} over={{ look: SCRIBE(i), shadow: false, face: { eyes: "dot", brows: "one", mouth: "flat", lookX: i ? -0.4 : 0.4, lookY: 0.6 }, pose: { ...IDLE, armL: [60, 80], armR: [50, 60 + Math.sin(t * 0.6 + i) * 10] } }} />
            <g transform={`translate(${x + (i ? -60 : 60)} ${y - 250 * s}) rotate(${i ? 10 : -10})`}><rect x={-70} y={-48} width={140} height={96} rx={8} fill="#8a5a2a" {...O(5)} /><rect x={-58} y={-36} width={116} height={72} fill="#e0cc98" />{[0, 1, 2].map((k) => <line key={k} x1={-46} y1={-20 + k * 20} x2={-46 + Math.min(92, ((t * 2 + k * 30 + i * 20) % 120))} y2={-20 + k * 20} stroke="#5a4028" strokeWidth={4} />)}</g>
          </g>
        ))}
        <Actor a="talk" t={t} x={960} y={1420} s={mode === "scribes" ? 1.5 : 1.75} id="th-xx" outfit="king" w={w}
          over={{ look: XERX, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: face as never, pose: mode === "pleased" ? { ...IDLE, armR: [100, -10], armL: [40, 40] } : mode === "scribes" ? { ...IDLE, armR: [90, 20], armL: [40, 40] } : { ...IDLE, armL: [50, 40], armR: [50, 40] }, handR: mode === "pleased" || mode === "scribes" ? "point" : "mitt" }} />
        <Dust t={t} n={20} />
        <Grade id={`th10${mode}`} warm={0.04} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== the jam and the wind
/** on a Persian deck: ships packed all around, so close their oars clash; the crew look about, worried */
const Crowd10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="cw10" sd={2} />
      <Push t={t} k={0.0006}>
        <Dawn hz={480} />
        <Strait hz={480} t={t} />
        <g filter="url(#cw10)">{Array.from({ length: 18 }).map((_, i) => { const row = i % 4, x = ((i * 233) % 2100) - 100 + Math.sin(t * 0.03 + i) * 10, y = 520 + row * 90, s = 0.25 + row * 0.12; return <Ship key={i} x={x} y={y} s={s} t={t + i * 5} side="pe" flip={i % 2 === 0} />; })}</g>
        <Bulwark y={920} t={t} />
      </Push>
      {[[360, 1420, 1.3, 40], [1500, 1420, 1.35, 41]].map(([x, y, s, sd], i) => <Actor key={i} a="talk" t={t + i * 7} x={x} y={y} s={s} id={`cw${i}`} outfit="greek" flip={i === 1}
        over={{ look: { ...persianLook(sd), helmet: "tiara", helmetC: i ? "#e8dcc0" : "#6a4a8a", tunicC: i ? "#4a5a7a" : "#b8a070" }, shadow: false, rot: Math.sin(t * 0.05 + i) * 1.5, face: { eyes: "wide", brows: "worried", mouth: "wavy", lookX: i ? -0.8 : 0.8 }, pose: { ...IDLE, armL: [24, 20], armR: [24, 20] } }} />)}
      <Dust t={t} n={18} />
      <Grade id="cw10" warm={0.05} />
    </Svg>
  </AbsoluteFill>
);

/** them = Themistocles on deck at dawn, waiting, the wind in his cloak; wind = the wind comes off the sea: waves and spray;
 * steady = a Greek ship sits low and steady; rock = a tall Persian ship rocks and swings side-on */
const Wind10: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "wind";
  const gust = ease(t / 20);
  if (mode === "them") {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="wd10t" sd={7} />
          <Push t={t} k={0.0006} cy={460}>
            <g filter="url(#wd10t)"><Dawn hz={640} /><Strait hz={640} t={t} /></g>
            <Haze y={640} o={0.35} />
            <Bulwark y={936} t={t} />
          </Push>
          <Actor a="talk" t={t} x={900} y={1440} s={1.85} id="wd-th" outfit="greek" w={w}
            over={{ look: THEM, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "half", brows: "one", mouth: "flat", lookX: -0.6, lookY: -0.3 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
          {/* a wind streamer on the mast behind him */}
          <line x1={1500} y1={200} x2={1500} y2={960} stroke="#5a3a22" strokeWidth={14} />
          <path d={`M1500 220 q -${60 + Math.sin(t * 0.3) * 20} 10 -${140 + Math.sin(t * 0.25) * 30} ${-6 + Math.sin(t * 0.4) * 12} l 0 34 q ${70} -10 ${140 + Math.sin(t * 0.25) * 30} 6 Z`} fill="#b8432f" {...O(4)} />
          <Dust t={t} n={20} />
          <Grade id="wd10t" warm={0.05} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const rock = mode === "rock";
  const roll = rock ? Math.sin(t * 0.12) * 7 : Math.sin(t * 0.08) * 0.6;
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0005}>
          <Dawn hz={560} />
          <Sea hz={560} t={t} />
          {/* choppy water: wave crests that grow with the wind */}
          {Array.from({ length: 26 }).map((_, i) => { const y = 600 + (i % 7) * 70, x = ((i * 157 + t * (2 + gust * 4)) % 2100) - 100; return <path key={i} d={`M${x} ${y} q 30 ${-14 - gust * 18} 60 0 q -24 -6 -60 0 Z`} fill="#e8f6fc" opacity={0.25 + gust * 0.45} />; })}
          {Array.from({ length: 30 }).map((_, i) => { const x = (rnd(i) * 2000 + t * (6 + gust * 10)) % 2000 - 40, y = 300 + rnd(i + 4) * 300; return <line key={i} x1={x} y1={y} x2={x - 60 - gust * 60} y2={y + 4} stroke="#fff" strokeWidth={2} opacity={0.25 * gust} />; })}
          {mode !== "wind" && <g transform={`rotate(${roll} 960 840)`}><g transform={`translate(${960} ${840 + (rock ? Math.sin(t * 0.12 + 1) * 16 : 0)}) scale(${rock ? -1.05 : 1.05} 1.05)`}><Trireme2 t={t} side={rock ? "pe" : "gr"} oars={0.8} seed={4} /></g></g>}
          {mode !== "wind" && <rect x={0} y={870} width={W} height={210} fill="#2f6f96" opacity={0.5} />}
          {mode !== "wind" && Array.from({ length: 6 }).map((_, i) => { const u = ((t * 1.2 + i * 14) % 60) / 60; return <circle key={i} cx={rock ? 1500 - i * 40 : 1500} cy={860 - u * 120} r={10 + u * 12} fill="#eef8fc" opacity={(rock ? 0.9 : 0.3) * (1 - u)} />; })}
        </Push>
        <Dust t={t} n={0} />
        <Grade id={`wd10${mode}`} warm={0.04} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== the battle
/** first person on a Greek bow: the ram cutting the water, oars thrashing below, the Persian line straight ahead getting closer */
const Charge10: Tpl = ({ t, d }) => {
  const k = ease(t / d);
  const pitch = Math.sin(t * 0.25) * 6;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ch10" sd={2.5} />
        <g transform={`translate(0 ${pitch})`}>
          <Push t={t} k={0.0016} cy={560}>
            <Dawn hz={500} />
            <Sea hz={500} t={t * 3} />
            <g filter="url(#ch10)">{Array.from({ length: 12 }).map((_, i) => <Ship key={i} x={80 + i * 160} y={540 + (i % 2) * 14} s={0.14 + k * 0.08} t={t + i} side="pe" flip={i % 2 === 0} />)}</g>
            {/* spray streaks rushing past */}
            {Array.from({ length: 40 }).map((_, i) => { const u = ((t * (2 + rnd(i)) + i * 9) % 60) / 60; const a = (rnd(i + 3) - 0.5) * 2; return <line key={i} x1={960 + a * u * 900} y1={700 + u * 380} x2={960 + a * (u + 0.05) * 900} y2={700 + (u + 0.05) * 380} stroke="#e8f6fc" strokeWidth={3 + u * 6} opacity={u * 0.7} />; })}
          </Push>
          {/* the bow of your ship: the deck narrowing to the stem, the eye on each side */}
          <path d="M360 1080 L 900 620 L 1020 620 L 1560 1080 Z" fill="#3a2a20" {...O(10)} />
          <path d="M420 1080 L 920 650 L 1000 650 L 1500 1080 Z" fill="#7a5c3c" />
          {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={960 - 70 - i * 90} y1={1080} x2={960 - 10 - i * 8} y2={650} stroke="#5a4028" strokeWidth={4} opacity={0.6} />)}
          {Array.from({ length: 6 }).map((_, i) => <line key={`r${i}`} x1={960 + 70 + i * 90} y1={1080} x2={960 + 10 + i * 8} y2={650} stroke="#5a4028" strokeWidth={4} opacity={0.6} />)}
          <path d="M940 620 Q 960 560 980 620 Z" fill="#c98a3a" {...O(5)} />
          <circle cx={560} cy={960} r={34} fill="#efe9dc" {...O(5)} /><circle cx={560} cy={960} r={14} fill="#2f6fb0" />
          <circle cx={1360} cy={960} r={34} fill="#efe9dc" {...O(5)} /><circle cx={1360} cy={960} r={14} fill="#2f6fb0" />
        </g>
        <Dust t={t} n={0} />
        <Grade id="ch10" warm={0.04} v={0.55} />
      </Svg>
    </AbsoluteFill>
  );
};

/** chaos in the narrows, close: ships of both sides tangled at every angle, oars snapping, splashes, smoke drifting */
const Chaos10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="cs10" sd={2} /><Blur id="cs10s" sd={14} />
      <Push t={t} k={0.0007}>
        <Dawn hz={460} />
        <Strait hz={460} t={t} />
        <g filter="url(#cs10)">{Array.from({ length: 10 }).map((_, i) => <g key={i} transform={`rotate(${(rnd(i) - 0.5) * 14} ${100 + i * 190} 520)`}><Ship x={100 + i * 190} y={520 + (i % 3) * 20} s={0.16} t={t + i * 4} side={i % 3 === 0 ? "gr" : "pe"} flip={i % 2 === 0} /></g>)}</g>
        {[[420, 760, 0.55, "pe", false, -6], [1300, 720, 0.5, "pe", true, 8], [880, 880, 0.7, "gr", false, -2], [1620, 900, 0.62, "pe", true, 12]].map(([x, y, s, side, fl, r], i) => <g key={i} transform={`rotate(${(r as number) + Math.sin(t * 0.1 + i) * 2} ${x} ${y})`}><Ship x={x as number} y={y as number} s={s as number} t={t + i * 7} side={side as "gr" | "pe"} flip={fl as boolean} oars={i === 2 ? 1 : 0.5} /></g>)}
        {Array.from({ length: 12 }).map((_, i) => { const u = ((t * 1.1 + i * 13) % 50) / 50; return <circle key={i} cx={200 + rnd(i) * 1500} cy={900 - u * 160} r={10 + u * 20} fill="#eef8fc" opacity={0.8 * (1 - u)} />; })}
        <g filter="url(#cs10s)">{Array.from({ length: 6 }).map((_, i) => { const u = ((t * 0.5 + i * 30) % 180) / 180; return <circle key={i} cx={300 + i * 280 + u * 100} cy={600 - u * 400} r={60 + u * 140} fill="#5a4a4a" opacity={0.3 * (1 - u)} />; })}</g>
        {Array.from({ length: 14 }).map((_, i) => { const x = 100 + rnd(i + 20) * 1700, y = 940 + rnd(i + 30) * 120; return <rect key={i} x={x} y={y} width={70} height={12} rx={3} fill="#6a4a2a" {...O(3)} transform={`rotate(${i * 41} ${x} ${y})`} />; })}
      </Push>
      <Grade id="cs10" warm={0.04} />
    </Svg>
  </AbsoluteFill>
);

/** front ships back water and crash stern-first into the ships behind them */
const Crash10: Tpl = ({ t, d }) => {
  const hitAt = Math.min(24, d * 0.45), k = ease(t / hitAt), after = Math.max(0, t - hitAt);
  const shake = after > 0 && after < 10 ? Math.sin(after * 2.8) * (10 - after) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(${shake} 0)`}>
          <Push t={t} k={0.0006}>
            <Dawn hz={520} />
            <Sea hz={520} t={t} />
            {/* the ship behind, waiting */}
            <g transform={`rotate(${after > 0 ? Math.min(5, after * 0.3) : 0} 600 820)`}><Ship x={560} y={820} s={0.72} t={t} side="pe" flip oars={0.4} /></g>
            {/* the front ship rowing backwards into it */}
            <Ship x={1500 - k * 360} y={860} s={0.8} t={-t} side="pe" flip oars={1} />
            {after > 0 && Array.from({ length: 16 }).map((_, i) => { const u = Math.min(1, after / 22), a = -Math.PI * rnd(i), r = 60 + rnd(i + 3) * 260; const x = 900 + Math.cos(a) * r * u, y = 760 + Math.sin(a) * r * u + u * u * 120; return i % 3 === 0 ? <circle key={i} cx={x} cy={y} r={10 + rnd(i) * 12} fill="#eef8fc" opacity={1 - u} /> : <rect key={i} x={x} y={y} width={44} height={12} fill="#8a6a3a" {...O(3)} transform={`rotate(${i * 50 + after * 8} ${x} ${y})`} />; })}
          </Push>
        </g>
        <Grade id="cr10" warm={0.04} />
      </Svg>
    </AbsoluteFill>
  );
};

/** quiet: the sea covered with wreckage, broken oars and planks, a snapped stern ornament, smoke; a Greek ship rows slowly through */
const Wreck10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="wk10" sd={12} />
      <Push t={t} k={0.0004}>
        <Dawn hz={460} />
        <rect x={0} y={460} width={W} height={620} fill="#3a6a86" />
        <g filter="url(#wk10)">{Array.from({ length: 6 }).map((_, i) => { const u = ((t * 0.3 + i * 40) % 240) / 240; return <circle key={i} cx={200 + i * 320} cy={460 - u * 300} r={80 + u * 160} fill="#6a6060" opacity={0.35 * (1 - u)} />; })}</g>
        <Ship x={1300 - t * 0.6} y={560} s={0.3} t={t * 0.5} oars={0.6} />
        {Array.from({ length: 90 }).map((_, i) => {
          const y = 480 + Math.pow(rnd(i + 2), 0.8) * 600, sc = 0.4 + (y - 480) / 600 * 1.6, x = (rnd(i) * 2100 - 90 + Math.sin(t * 0.02 + i) * 6);
          const bob = Math.sin(t * 0.05 + i) * 3 * sc;
          return <rect key={i} x={x} y={y + bob} width={(30 + rnd(i + 5) * 70) * sc} height={(6 + rnd(i + 6) * 6) * sc} rx={2} fill={rnd(i + 8) > 0.7 ? "#3a2a20" : "#7a5634"} stroke={INK} strokeWidth={1.5 * sc} transform={`rotate(${(rnd(i + 9) - 0.5) * 140} ${x} ${y})`} />;
        })}
        <path d="M600 960 Q 560 900 600 860 Q 640 840 650 880" fill="none" stroke="#3a2a20" strokeWidth={22} strokeLinecap="round" />
      </Push>
      <Grade id="wk10" warm={0.02} v={0.6} />
    </Svg>
  </AbsoluteFill>
);

/** Queen Artemisia: intro = on her quarterdeck, helmet on, calm; chase = her ship flees, an Athenian trireme close behind */
const Artemisia10: Tpl = ({ t, p, w }) => {
  const chase = p.mode === "chase";
  if (chase) {
    return (
      <AbsoluteFill>
        <Svg>
          <Blur id="am10" sd={2} />
          <Push t={t} k={0.0005}>
            <Dawn hz={540} />
            <Sea hz={540} t={t * 2} />
            <g filter="url(#am10)">{Array.from({ length: 8 }).map((_, i) => <Ship key={i} x={100 + i * 250} y={570} s={0.12} t={t + i} side={i % 2 ? "pe" : "gr"} flip={i % 2 === 1} crew={false} />)}</g>
            <Ship x={1300 + t * 0.8} y={800} s={0.62} t={t * 1.4} side="pe" />
            <Ship x={460 + t * 1.1} y={860} s={0.66} t={t * 1.4} />
            {Array.from({ length: 10 }).map((_, i) => { const u = ((t * 1.5 + i * 9) % 40) / 40; return <circle key={i} cx={1300 + t * 0.8 + 320 - u * 60} cy={800 - u * 40} r={8 + u * 10} fill="#eef8fc" opacity={0.8 * (1 - u)} />; })}
          </Push>
          <Grade id="am10c" warm={0.04} />
        </Svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="am10b" sd={7} />
        <Push t={t} k={0.0007} cy={460}>
          <g filter="url(#am10b)"><Dawn hz={640} /><Strait hz={640} t={t} />{Array.from({ length: 6 }).map((_, i) => <Ship key={i} x={150 + i * 330} y={690} s={0.22} t={t + i} side={i % 2 ? "pe" : "gr"} flip={i % 2 === 1} />)}</g>
          <Bulwark y={936} t={t} />
        </Push>
        <Actor a="talk" t={t} x={940} y={1420} s={1.75} id="am-q" outfit="queen" w={w}
          over={{ look: ARTEMISIA, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "half", brows: "one", mouth: "flat", lookX: 0.6 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] }, hat: { dx: 0, dy: -40000, rot: 0 } }} />
        <Dust t={t} n={20} />
        <Grade id="am10i" warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** quiet: sunset over the strait, smoke drifting, the Greek ships rowing home in a line */
const Dusk10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="dk10" sd={16} />
      <defs><linearGradient id="dk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2440" /><stop offset="0.6" stopColor="#b8604a" /><stop offset="1" stopColor="#f0a060" /></linearGradient></defs>
      <Push t={t} k={0.0003}>
        <rect width={W} height={H} fill="url(#dk-sky)" />
        <circle cx={1400} cy={560} r={80} fill="#ffd8a0" />
        <g filter="url(#dk10)">{Array.from({ length: 5 }).map((_, i) => <ellipse key={i} cx={300 + i * 360 + t * 0.3} cy={300 + (i % 2) * 60} rx={260} ry={50} fill="#4a3a44" opacity={0.4} />)}</g>
        <rect x={0} y={600} width={W} height={480} fill="#3a3a52" />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={1400 - 40 - i * 6} y={612 + i * 26} width={80 + i * 12} height={4} fill="#ffd8a0" opacity={0.5 - i * 0.03} />)}
        <path d="M0 600 Q 300 540 700 580 L 760 600 Z" fill="#2a2430" />
        {Array.from({ length: 6 }).map((_, i) => <g key={i} opacity={0.9}><Ship x={300 + i * 230 + t * 0.4} y={680 + (i % 2) * 18} s={0.16} t={t * 0.6 + i} oars={0.7} crew={false} /></g>)}
      </Push>
      <Grade id="dk10" warm={0} v={0.6} />
    </Svg>
  </AbsoluteFill>
);

export const TEMPLATES10C: Record<string, Tpl> = {
  dawn10: Dawn10, throne10: Throne10, crowd10: Crowd10, wind10: Wind10, charge10: Charge10, chaos10: Chaos10, crash10: Crash10,
  wreck10: Wreck10, artemisia10: Artemisia10, dusk10: Dusk10,
};
export const _u10c = [greekLook, MyFist];
