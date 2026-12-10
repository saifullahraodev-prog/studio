// The Ship Guy #10: "China Built Ships 7× Bigger Than Columbus's. Then It Stopped." (Zheng He), Part 1 in look v2:
// hook, the boy who became an admiral, why build a fleet, the fleet. Rules: individual characters (no noses), cinematic depth,
// quiet for violence (the capture is never shown), nobody stands in the water, captions never repeat board text.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, clamp01 } from "./templates3";
import { rnd } from "./templates5";
import { O, Txt, ease } from "./templates7";
import { Look } from "./looks";
import { BackOf, Blur, Dust, Golden, Haze, Rays } from "./styletest";
import { Grade, Push, Sea } from "./templates10";
import { Caravel, TreasureShip } from "./ships11";

// ------------------------------------------------------------------ cast (same faces all video long)
export const ZHENG: Look = { helmet: "futou", helmetC: "#a8432f", tunicC: "#a8432f", cloakC: "#f4efe2", armour: "#e0b13a", brows: "thick" }; // admiral, no beard (a eunuch)
export const BOY: Look = { hair: "topknot", hairC: "#1e1a1c", ears: true, tunicC: "#5a6a7a" };
export const ZHUDI: Look = { helmet: "futou", helmetC: "#e0b13a", beard: "full", beardC: "#1a1416", stache: "thick", brows: "thick", tunicC: "#d9a441", cloakC: "#f4efe2", armour: "#a8432f" };
export const FATHER: Look = { helmet: "cap", helmetC: "#efe9dc", beard: "full", beardC: "#2a1a14", tunicC: "#6a5a48", cloakC: "none" };
const OFFICIAL = (i: number): Look => ({ helmet: "futou", helmetC: "#1e1c22", beard: i % 3 === 2 ? "none" : "short", beardC: ["#1a1416", "#5a5550", "#2a1a14"][i % 3], stache: i % 2 ? "thin" : "none", tunicC: ["#3a6a4a", "#2f5a8a", "#8a2a24", "#5a4a7a"][i % 4], cloakC: "#f4efe2", age: i % 3 === 1 ? 2 : 0 });
const SOLDIER = (i: number): Look => ({ helmet: "minghelm", beard: i % 2 ? "stubble" : "none", beardC: "#1a1416", tunicC: "#8a2a24", armour: "#4a4a52", cloakC: "none" });

// ------------------------------------------------------------------ shared scenery
const SeaSky: React.FC<{ hz: number; grey?: boolean }> = ({ hz, grey }) => grey ? (
  <g>
    <defs><linearGradient id={`gs${hz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a8a98" /><stop offset="1" stopColor="#c8cfd4" /></linearGradient></defs>
    <rect width={W} height={H} fill={`url(#gs${hz})`} />
  </g>
) : <Golden hz={hz} />;
/** a Ming treasure ship placed with its waterline at (x, y); s = pixels per 1000 units */
const TShip: React.FC<{ x: number; y: number; s: number; t: number; flip?: boolean; masts?: number; furl?: number; seed?: number; crew?: boolean }> = ({ x, y, s, t, flip, masts = 7, furl = 0, seed = 0, crew }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><TreasureShip t={t} masts={masts} furl={furl} seed={seed} crew={crew ?? s > 0.25} /></g>
);
const CShip: React.FC<{ x: number; y: number; s: number; t: number; flip?: boolean }> = ({ x, y, s, t, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Caravel t={t} /></g>
);
/** chinese palace: red walls, golden roofs */
const Palace: React.FC<{ t: number; fire?: boolean }> = ({ t, fire }) => (
  <g>
    <rect x={0} y={560} width={W} height={520} fill="#c9b48a" />
    {[[260, 1.0], [960, 1.4], [1660, 1.0]].map(([x, k], i) => (
      <g key={i} transform={`translate(${x} 560) scale(${k})`}>
        <rect x={-220} y={-170} width={440} height={170} fill="#a8302a" {...O(5)} />
        {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={-200 + j * 76} y={-160} width={22} height={160} fill="#8a2420" />)}
        <path d="M-300 -170 Q -150 -200 0 -260 Q 150 -200 300 -170 L 270 -150 L -270 -150 Z" fill="#d9a441" {...O(5)} />
        <path d="M-300 -170 q -20 -30 -40 -20 M300 -170 q 20 -30 40 -20" stroke={INK} strokeWidth={6} fill="none" />
        {fire && <g>{Array.from({ length: 7 }).map((_, j) => <path key={j} d={`M${-200 + j * 66} -200 q 18 -${50 + Math.abs(Math.sin(t * 0.3 + j)) * 40} 0 -${90 + (j % 3) * 20} q -22 40 0 ${90 + (j % 3) * 20} Z`} fill={j % 2 ? "#ff8a2a" : "#ffc04a"} />)}</g>}
      </g>
    ))}
  </g>
);

// ================================================================== hook
/** Columbus: the Santa María alone on a grey Atlantic (ruler = a measuring tape snaps along her: ~19 m) */
const Col11: Tpl = ({ t, p }) => {
  const ruler = p.mode === "ruler", k = ease((t - 6) / 16);
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="cl11" sd={3} />
        <Push t={t} k={0.0005}>
          <SeaSky hz={560} grey />
          <rect x={0} y={560} width={W} height={520} fill="#4a6a80" />
          {Array.from({ length: 24 }).map((_, i) => { const y = 580 + Math.pow(rnd(i + 3), 1.5) * 500, x = (rnd(i) * W + t * 1.2) % W; return <path key={i} d={`M${x} ${y} q 24 -10 48 0`} stroke="#d8e4ec" strokeWidth={3 + (y - 560) / 120} fill="none" opacity={0.5} />; })}
          <g filter="url(#cl11)"><CShip x={1500} y={600} s={0.08} t={t + 9} /><CShip x={1700} y={610} s={0.07} t={t + 17} /></g>
          <CShip x={760 + t * 0.6} y={860} s={0.42} t={t} />
          {ruler && <g opacity={ease((t - 2) / 6)}>
            <line x1={760 + t * 0.6 - 210} y1={940} x2={760 + t * 0.6 - 210 + 430 * k} y2={940} stroke="#ffd23f" strokeWidth={10} />
            {[0, 1].map((e) => <line key={e} x1={760 + t * 0.6 - 210 + e * 430 * k} y1={915} x2={760 + t * 0.6 - 210 + e * 430 * k} y2={965} stroke="#ffd23f" strokeWidth={8} />)}
            {k > 0.95 && <Txt x={760 + t * 0.6} y={330} s={72} c="#ffd23f">~19 m</Txt>}
          </g>}
        </Push>
        <Dust t={t} n={10} />
        <Grade id="cl11" warm={0} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the treasure fleet: horizon = sails rising over the horizon one by one; count = the whole sea full of junk sails;
 * sail = the fleet leaving the Yangtze mouth (1405) */
const Fleet11: Tpl = ({ t, d, p }) => {
  const mode = p.mode ?? "horizon";
  const n = mode === "horizon" ? Math.round(6 + ease(t / (d * 0.8)) * 30) : 60;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ft11" sd={2.5} />
        <Push t={t} k={0.0005}>
          <Golden hz={540} />
          <Sea hz={540} t={t} />
          {mode === "sail" && <g><path d="M0 540 Q 300 500 700 530 L 700 560 L 0 560 Z" fill="#8a9a6a" /><path d="M1400 540 Q 1700 500 1920 510 L 1920 560 L 1400 560 Z" fill="#8a9a6a" /></g>}
          <g filter="url(#ft11)">{Array.from({ length: n }).map((_, i) => { const row = i % 5, x = ((i * 173) % 2000) - 40, y = 560 + row * 34 + (mode === "horizon" ? (1 - clamp01(t / 20 - rnd(i) * 0.6)) * 30 : 0), s = 0.06 + row * 0.03; return <TShip key={i} x={x} y={y} s={s} t={t + i} seed={i % 9} masts={i % 3 ? 5 : 7} crew={false} />; })}</g>
          <Haze y={560} o={0.3} />
          {mode !== "horizon" && <TShip x={mode === "sail" ? 600 + t * 1.2 : 960} y={900} s={0.55} t={t} seed={3} />}
        </Push>
        <Dust t={t} n={14} />
        <Grade id={`ft11${mode}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the History of Ming: an old bound book opening on a desk in lamplight, the 44 zhang line glowing */
const Book11: Tpl = ({ t, p }) => {
  const dusty = p.mode === "dust";
  const open = dusty ? 1 : ease(t / 18);
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="bk-l" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#8a5a30" /><stop offset="1" stopColor="#1a100a" /></radialGradient></defs>
        <Push t={t} k={0.0008}>
          <rect width={W} height={H} fill="url(#bk-l)" />
          <g transform="translate(960 600)">
            <rect x={-520} y={-300} width={1040} height={600} rx={12} fill="#2a1a12" opacity={0.4} />
            <rect x={-500 * open} y={-280} width={500 * open} height={560} fill="#e8d8b0" {...O(5)} />
            <rect x={0} y={-280} width={500} height={560} fill="#efe2bc" {...O(5)} />
            {Array.from({ length: 7 }).map((_, i) => <g key={i}>{Array.from({ length: 12 }).map((_, j) => <rect key={j} x={400 - i * 62} y={-240 + j * 40} width={26} height={26} rx={3} fill="#3a2a1a" opacity={i === 3 && j > 3 && j < 8 ? 0.9 : 0.45} />)}</g>)}
            <rect x={196 - 28} y={-90} width={60} height={200} rx={10} fill="none" stroke="#ffd23f" strokeWidth={6} opacity={ease((t - 16) / 10)} />
            <Txt x={-250} y={-150} s={44} c="#5a3a22" o={open}>明史</Txt>
            <Txt x={-250} y={-60} s={32} c="#5a3a22" o={open}>History of Ming</Txt>
            <Txt x={-250} y={0} s={32} c="#5a3a22" o={open}>(finished 1739)</Txt>
          </g>
          <circle cx={1700} cy={200} r={160} fill="#ffcf6a" opacity={0.12} />
        </Push>
        {dusty && <g><rect width={W} height={H} fill="#2a2018" opacity={0.35} /><g transform={`translate(1480 300) rotate(-8) scale(${0.6 + 0.4 * ease((t - 6) / 6)})`} opacity={ease((t - 6) / 6)}><rect x={-200} y={-80} width={400} height={160} rx={18} fill="none" stroke="#c8302a" strokeWidth={12} /><Txt x={0} y={30} s={100} c="#c8302a">1739</Txt></g><Txt x={1480} y={470} s={44} c="#f2e6c8" o={ease((t - 12) / 8)}>300+ years later</Txt></g>}
        <Dust t={t} n={dusty ? 70 : 30} />
        <Grade id={`bk11${dusty ? 1 : 0}`} warm={0.04} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** same scale, side by side: the Santa María (19 m) next to a treasure ship (legend = 130 m; mode real = 70 m) */
const Compare11: Tpl = ({ t, d, p }) => {
  const real = p.mode === "real";
  const L = real ? 70 : 130, px = 1560 / 160; // pixels per metre (both ships fit side by side)
  const grow = ease(t / (d * 0.5));
  return (
    <AbsoluteFill>
      <Svg>
        <Push t={t} k={0.0003}>
          <Golden hz={620} />
          <Sea hz={760} t={t} />
          <g transform={`translate(${120 + 19 * px / 2} 940)`}><CShip x={0} y={0} s={(19 * px) / 1000} t={t} /></g>
          <g opacity={grow}><TShip x={120 + 19 * px + 80 + (L * px) / 2 * grow} y={940} s={((L * px) / 1000) * grow} t={t} seed={4} /></g>
          <g>
            <line x1={120} y1={990} x2={120 + 19 * px} y2={990} stroke="#ffd23f" strokeWidth={8} />
            <Txt x={120 + (19 * px) / 2} y={690} s={52} c="#ffd23f">19 m</Txt>
            <line x1={200 + 19 * px} y1={990} x2={200 + 19 * px + L * px * grow} y2={990} stroke={real ? "#9fd3ee" : "#ff8a5a"} strokeWidth={8} />
            <Txt x={200 + 19 * px + (L * px * grow) / 2} y={300} s={70} c={real ? "#9fd3ee" : "#ff8a5a"} o={grow}>{real ? "60–75 m" : "130+ m ?"}</Txt>
          </g>
        </Push>
        <Grade id={`cp11${real ? 1 : 0}`} warm={0.04} />
      </Svg>
    </AbsoluteFill>
  );
};

/** two question cards on a dark sea (two = the second card turns over; go = both slide away, a map unrolls) */
const Cards11: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "one";
  const c1 = ease(t / 10), c2 = mode === "one" ? 0 : ease((t - 4) / 10), away = 0;
  const Card: React.FC<{ x: number; k: number; text: string; icon: number }> = ({ x, k, text, icon }) => (
    <g transform={`translate(${x} ${540 + away * 700}) scale(${Math.max(0.01, k)} 1)`} opacity={k}>
      <rect x={-300} y={-260} width={600} height={520} rx={26} fill="#f2e6c8" {...O(9)} />
      {icon === 0 ? <g transform="translate(0 -60) scale(0.22)"><TreasureShip t={t} crew={false} wake={false} /></g>
        : <g transform="translate(0 -60)"><path d="M-120 40 L 120 40 M-90 40 L -90 -120 M0 40 L 0 -160 M90 40 L 90 -100" stroke="#5a3a22" strokeWidth={14} /><path d="M-130 -40 L 130 -40" stroke="#c8302a" strokeWidth={22} /></g>}
      <Txt x={0} y={170} s={66} c={INK}>{text}</Txt>
    </g>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#16202e" />
        <Sea hz={760} t={t} />
        <rect width={W} height={H} fill="#0a1020" opacity={0.45} />
        <Card x={560} k={c1} text="THAT BIG?" icon={0} />
        {mode !== "one" && <Card x={1360} k={c2} text="WHY STOP?" icon={1} />}
        <Grade id="cd11" warm={0} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== the boy who became an admiral
/** Zheng He on the deck of his flagship at sunset (intro), close (proud / plan) */
const Zheng11: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "intro";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="zh11" sd={7} />
        <Push t={t} k={0.0007} cy={440}>
          <g filter="url(#zh11)"><Golden hz={620} /><Sea hz={620} t={t} />{Array.from({ length: 5 }).map((_, i) => <TShip key={i} x={200 + i * 400} y={660 + (i % 2) * 16} s={0.18} t={t + i * 7} seed={i} crew={false} />)}</g>
          <Haze y={640} o={0.3} />
          <rect x={-20} y={930} width={W + 40} height={200} fill="#5a2a1c" />
          <rect x={-20} y={910} width={W + 40} height={30} rx={8} fill="#8a3a24" {...O(7)} />
          <line x1={1560} y1={0} x2={1560} y2={930} stroke="#4a3220" strokeWidth={22} />
        </Push>
        <Actor a="talk" t={t} x={900} y={1480} s={2.0} id="zh-a" outfit="robe" w={w}
          over={{ look: ZHENG, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: mode === "plan" ? { eyes: "dot", brows: "angry", mouth: "flat", lookX: 0.6 } : { eyes: "half", brows: "none", mouth: "smile", lookX: 0.4 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
        <Dust t={t} n={20} />
        <Grade id={`zh11${mode}`} warm={0.06} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Yunnan, 1370s: green terraced hills, a village (home = the boy with his father; army = Ming banners on the ridge;
 * taken = quiet: the village from far away, smoke, an empty doorway — the capture itself is never shown) */
const Yunnan11: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "home";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="yn11" sd={4} />
        <Push t={t} k={0.0005} cy={480}>
          <defs><linearGradient id="yn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mode === "taken" ? "#6a6a7a" : "#9ac0d8"} /><stop offset="1" stopColor={mode === "taken" ? "#c8a88a" : "#e8e0c0"} /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#yn-sky)" />
          <g filter="url(#yn11)">
            <path d="M0 520 L 300 300 L 560 460 L 900 240 L 1240 440 L 1560 280 L 1920 460 L 1920 1080 L 0 1080 Z" fill="#6a8a6a" />
            {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M0 ${620 + i * 50} Q 960 ${560 + i * 56} 1920 ${640 + i * 46}`} stroke="#8aa870" strokeWidth={22} fill="none" opacity={0.7} />)}
          </g>
          <path d="M0 760 Q 960 700 1920 780 L 1920 1080 L 0 1080 Z" fill="#7a9a5a" />
          {/* the village */}
          {[[420, 760], [620, 740], [1320, 750], [1540, 770]].map(([x, y], i) => <g key={i}><rect x={x - 80} y={y - 90} width={160} height={90} fill="#d8c8a8" {...O(5)} /><path d={`M${x - 110} ${y - 90} Q ${x} ${y - 150} ${x + 110} ${y - 90} Z`} fill="#5a4a3a" {...O(5)} /><rect x={x - 22} y={y - 60} width={44} height={60} fill="#3a2a1e" /></g>)}
          {mode === "army" && <g>{Array.from({ length: 16 }).map((_, i) => { const x = 700 + i * 70 + t * 0.5, y = 300 - Math.abs(i - 8) * 6; return <g key={i}><line x1={x} y1={y} x2={x} y2={y - 90} stroke="#3a2a1a" strokeWidth={4} />{i % 4 === 0 && <path d={`M${x} ${y - 90} l 50 8 l -50 16 Z`} fill="#c8302a" />}<circle cx={x} cy={y + 10} r={10} fill="#7a7f86" /></g>; })}</g>}
          {mode === "taken" && <g filter="url(#yn11)">{Array.from({ length: 6 }).map((_, i) => { const u = ((t * 0.4 + i * 30) % 180) / 180; return <circle key={i} cx={1000 + i * 40 + u * 100} cy={680 - u * 400} r={40 + u * 120} fill="#4a4448" opacity={0.4 * (1 - u)} />; })}</g>}
        </Push>
        {mode === "home" && <g>
          <Actor a="talk" t={t} x={760} y={1320} s={1.25} id="yn-f" outfit="robe" over={{ look: FATHER, shadow: false, face: { eyes: "dot", brows: "up", mouth: "smile", lookX: 0.6 }, pose: { ...IDLE, armR: [60, 40] } }} />
          <Actor a="talk" t={t} x={1080} y={1300} s={0.8} id="yn-b" outfit="robe" flip over={{ look: BOY, shadow: false, face: { eyes: "dot", brows: "up", mouth: "grin", lookX: -0.6, lookY: -0.4 } }} />
        </g>}
        {mode === "taken" && <g>{/* an empty doorway with a dropped toy */}<circle cx={980} cy={1010} r={18} fill="#c8302a" {...O(4)} /></g>}
        <Dust t={t} n={16} />
        <Grade id={`yn11${mode}`} warm={mode === "taken" ? 0 : 0.04} v={mode === "taken" ? 0.65 : 0.5} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the prince's palace: eunuch = the boy, now in a servant's robe, carrying a tray across the courtyard; prince = Zhu Di
 * close up; grow = years later, the young man stands at the prince's shoulder, trusted */
const Palace11: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "eunuch";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="pl11" sd={mode === "prince" ? 7 : 3} />
        <Push t={t} k={0.0005} cy={480}>
          <g filter="url(#pl11)"><Golden hz={560} /><Palace t={t} /></g>
          <path d="M0 860 L 1920 860 L 1920 1080 L 0 1080 Z" fill="#b8a07a" />
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 180} y1={860} x2={i * 180 - 120} y2={1080} stroke="#a08a64" strokeWidth={4} />)}
        </Push>
        {mode === "eunuch" && <Actor a="talk" t={t} x={500 + t * 2} y={1120} s={0.85} id="pl-b" outfit="robe" over={{ look: { ...BOY, hair: "none", helmet: "eunuch", helmetC: "#5a6a7a", tunicC: "#4a5a6a" }, shadow: false, face: { eyes: "dot", brows: "worried", mouth: "flat", lookX: 0.6 }, pose: { ...IDLE, armL: [70, 70], armR: [70, 70], legL: [-12 + Math.sin(t * 0.2) * 12, 10], legR: [12 - Math.sin(t * 0.2) * 12, 10] } }} />}
        {mode === "prince" && <Actor a="talk" t={t} x={960} y={1480} s={1.9} id="pl-p" outfit="robe" w={w} over={{ look: { ...ZHUDI, tunicC: "#7a2a24", helmetC: "#1e1c22" }, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "half", brows: "angry", mouth: "smirk", lookX: 0.4 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />}
        {mode === "grow" && <g>
          <Actor a="talk" t={t} x={760} y={1400} s={1.6} id="pl-p2" outfit="robe" w={w} over={{ look: { ...ZHUDI, tunicC: "#7a2a24", helmetC: "#1e1c22" }, shadow: false, face: { eyes: "dot", brows: "one", mouth: "smile", lookX: 0.8 }, pose: { ...IDLE, armR: [80, 40] }, handR: "point" }} />
          <Actor a="talk" t={t} x={1260} y={1420} s={1.6} id="pl-z" outfit="robe" flip over={{ look: { ...ZHENG, helmet: "eunuch", helmetC: "#a8432f", armour: "#2a2420" }, shadow: false, face: { eyes: "dot", brows: "none", mouth: "flat", lookX: -0.6 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
        </g>}
        <Dust t={t} n={18} />
        <Grade id={`pl11${mode}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** 1402: Zhu Di's army at the gates of Nanjing, the imperial palace burning beyond the walls; Zheng He among the riders */
const Coup11: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="cu11" sd={3} /><Blur id="cu11s" sd={16} />
      <defs><linearGradient id="cu-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a1a24" /><stop offset="1" stopColor="#d8703a" /></linearGradient></defs>
      <Push t={t} k={0.0005}>
        <rect width={W} height={H} fill="url(#cu-sky)" />
        <g filter="url(#cu11)"><g transform="translate(0 -120) scale(1 0.8)"><Palace t={t} fire /></g></g>
        <g filter="url(#cu11s)">{Array.from({ length: 7 }).map((_, i) => { const u = ((t * 0.4 + i * 26) % 200) / 200; return <circle key={i} cx={760 + i * 70 + u * 160} cy={340 - u * 320} r={60 + u * 140} fill="#2a1c20" opacity={0.5 * (1 - u)} />; })}</g>
        {/* the city wall */}
        <rect x={0} y={640} width={W} height={120} fill="#7a6a5a" {...O(6)} />
        {Array.from({ length: 24 }).map((_, i) => <rect key={i} x={i * 84} y={612} width={50} height={30} fill="#7a6a5a" {...O(4)} />)}
        <path d="M0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#5a4a3a" />
        {/* banners of the rebel prince */}
        {Array.from({ length: 9 }).map((_, i) => { const x = 120 + i * 210; return <g key={i}><line x1={x} y1={1080} x2={x} y2={760 - (i % 2) * 40} stroke="#3a2a1a" strokeWidth={7} /><path d={`M${x} ${760 - (i % 2) * 40} l ${80 + Math.sin(t * 0.2 + i) * 10} 10 l -${80 + Math.sin(t * 0.2 + i) * 10} 50 Z`} fill="#c8302a" {...O(3)} /></g>; })}
      </Push>
      {[[320, 1400, 1.0, 0], [660, 1360, 1.15, 1], [1600, 1400, 1.0, 2]].map(([x, y, s, i]) => <Actor key={i} a="watch" t={t + i * 5} x={x} y={y} s={s} id={`cu${i}`} outfit="robe" flip={i === 2} over={{ look: SOLDIER(i), shadow: false, face: { eyes: "dot", brows: "angry", mouth: "teeth", lookX: i === 2 ? -0.5 : 0.5 }, pose: { ...IDLE, armR: [120, 20] } }} />)}
      <Actor a="watch" t={t} x={1150} y={1440} s={1.35} id="cu-z" outfit="robe" over={{ look: { ...ZHENG, helmet: "minghelm", armour: "#4a4a52" }, shadow: false, face: { eyes: "dot", brows: "angry", mouth: "flat", lookX: -0.4, lookY: -0.3 }, pose: { ...IDLE, armL: [24, 20], armR: [24, 20] } }} />
      <Dust t={t} n={40} />
      <Grade id="cu11" warm={0.03} v={0.65} />
    </Svg>
  </AbsoluteFill>
);

/** the throne room of the new Yongle emperor (crowned = on the dragon throne; name = Zheng He kneels, a scroll with his new
 * name 鄭和 unrolls; proud = the emperor looks out, sure of himself) */
const Throne11: Tpl = ({ t, p, w }) => {
  const mode = p.mode ?? "crowned";
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="tr-in" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#c8603a" /><stop offset="1" stopColor="#2a0e0a" /></radialGradient></defs>
        <Push t={t} k={0.0006} cy={440}>
          <rect width={W} height={H} fill="url(#tr-in)" />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={140 + i * 320} y={0} width={70} height={900} fill="#8a1e18" {...O(5)} />)}
          {Array.from({ length: 6 }).map((_, i) => <path key={`d${i}`} d={`M${175 + i * 320} ${200 + (i % 2) * 300} q 40 -30 0 -60 q -40 -30 0 -60`} stroke="#e0b13a" strokeWidth={8} fill="none" />)}
          <path d="M0 900 L 1920 900 L 1920 1080 L 0 1080 Z" fill="#6a2a1e" />
          {/* the throne */}
          <path d="M700 900 L 720 520 Q 960 440 1200 520 L 1220 900 Z" fill="#d9a441" {...O(10)} />
          <path d="M780 900 L 790 580 Q 960 520 1130 580 L 1140 900 Z" fill="#a8302a" />
        </Push>
        <Actor a="talk" t={t} x={960} y={mode === "name" ? 1220 : 1420} s={mode === "name" ? 1.25 : 1.7} id="tr-e" outfit="robe" w={mode === "name" ? undefined : w}
          over={{ look: ZHUDI, shadow: false, rot: Math.sin(t * 0.05) * 1, face: mode === "proud" ? { eyes: "half", brows: "angry", mouth: "smirk" } : { eyes: "dot", brows: "up", mouth: "smile", lookX: mode === "name" ? -0.5 : 0 }, pose: { ...IDLE, armL: [50, 40], armR: mode === "name" ? [80, 30] : [50, 40] }, handR: mode === "name" ? "open" : "mitt" }} />
        {mode === "name" && <g>
          <Actor a="talk" t={t} x={500} y={1300} s={1.3} id="tr-z" outfit="robe" over={{ look: { ...ZHENG, helmet: "eunuch" }, shadow: false, face: { eyes: "dot", brows: "up", mouth: "o", lookX: 0.7, lookY: -0.4 }, pose: { ...IDLE, hipY: -90, lean: 14, armL: [60, 60], armR: [60, 60] } }} />
          <g transform={`translate(1450 480)`} opacity={ease(t / 10)}>
            <rect x={-130} y={-20} width={260} height={40} rx={20} fill="#8a5a2a" {...O(5)} />
            <rect x={-110} y={0} width={220} height={360 * ease((t - 4) / 14)} fill="#f2e6c8" {...O(5)} />
            {ease((t - 4) / 14) > 0.7 && <g><text x={0} y={140} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill="#2a1a12">鄭</text><text x={0} y={270} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={110} fill="#2a1a12">和</text></g>}
          </g>
        </g>}
        <Dust t={t} n={22} />
        <Grade id={`tr11${mode}`} warm={0.03} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** court officials in black winged caps whispering behind their sleeves */
const Court11: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="ct11" sd={6} />
      <defs><radialGradient id="ct-in" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#a8503a" /><stop offset="1" stopColor="#2a0e0a" /></radialGradient></defs>
      <Push t={t} k={0.0006} cy={440}>
        <rect width={W} height={H} fill="url(#ct-in)" />
        <g filter="url(#ct11)">{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={100 + i * 340} y={0} width={70} height={900} fill="#8a1e18" />)}<path d="M760 900 L 780 520 Q 960 460 1140 520 L 1160 900 Z" fill="#d9a441" /></g>
        <path d="M0 900 L 1920 900 L 1920 1080 L 0 1080 Z" fill="#5a221a" />
      </Push>
      {[[360, 1380, 1.35, 0, false], [720, 1420, 1.45, 1, true], [1240, 1400, 1.4, 2, false], [1600, 1380, 1.3, 3, true]].map(([x, y, s, i, fl]) => (
        <Actor key={i as number} a="talk" t={t + (i as number) * 7} x={x as number} y={y as number} s={s as number} id={`ct${i}`} outfit="robe" flip={fl as boolean}
          over={{ look: OFFICIAL(i as number), shadow: false, rot: Math.sin(t * 0.05 + (i as number)) * 1.5, face: { eyes: "half", brows: (i as number) % 2 ? "worried" : "one", mouth: Math.sin(t * 0.3 + (i as number)) > 0 ? "o" : "flat", lookX: fl ? -0.7 : 0.7 }, pose: { ...IDLE, armR: [110, 70], armL: [20, 10] }, handR: "open" }} />
      ))}
      <Dust t={t} n={18} />
      <Grade id="ct11" warm={0.03} v={0.6} />
    </Svg>
  </AbsoluteFill>
);

/** a painted map of the known world on silk: China in the middle, envoys' ships converging on it */
const Map11: Tpl = ({ t, d }) => {
  const k = ease(t / (d * 0.7));
  const ports: [number, number][] = [[620, 760], [760, 900], [430, 640], [300, 520], [180, 820], [520, 880]];
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="mp-l" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#7a4a2a" /><stop offset="1" stopColor="#1a100a" /></radialGradient></defs>
        <Push t={t} k={0.0005}>
          <rect width={W} height={H} fill="url(#mp-l)" />
          <rect x={160} y={110} width={1600} height={860} rx={12} fill="#e8d8b0" {...O(8)} />
          <path d="M1120 140 Q 1500 200 1730 380 L 1730 940 Q 1400 880 1240 760 Q 1120 600 1180 420 Q 1080 300 1120 140 Z" fill="#c9b48a" {...O(5)} />
          <path d="M190 480 Q 400 400 640 470 Q 760 560 700 700 Q 520 760 420 700 Q 300 760 190 700 Z" fill="#c9b48a" {...O(5)} />
          <path d="M600 940 Q 700 760 860 820 Q 900 900 880 950 Z" fill="#c9b48a" {...O(4)} />
          <text x={1440} y={560} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={64} fill="#8a2a24">中國</text>
          <circle cx={1360} cy={540} r={60 + Math.sin(t * 0.2) * 6} fill="none" stroke="#c8302a" strokeWidth={6} />
          {ports.map(([x, y], i) => { const u = clamp01(k * 1.4 - i * 0.08); const tx = 1330, ty = 560; const cx = x + (tx - x) * u, cy = y + (ty - y) * u - Math.sin(u * Math.PI) * 120; return <g key={i}><path d={`M${x} ${y} Q ${(x + tx) / 2} ${Math.min(y, ty) - 160} ${tx} ${ty}`} stroke="#8a5a2a" strokeWidth={4} strokeDasharray="12 10" fill="none" opacity={0.6} /><g transform={`translate(${cx} ${cy}) scale(0.05)`}><TreasureShip t={t} crew={false} wake={false} /></g></g>; })}
        </Push>
        <Dust t={t} n={20} />
        <Grade id="mp11" warm={0.05} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the Nanjing shipyard on the Yangtze: hulls on the slipways, cranes, hundreds of workers (yard); Zheng He on the dock (admiral) */
const Dock11: Tpl = ({ t, p, w }) => {
  const admiral = p.mode === "admiral";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="dk11" sd={admiral ? 7 : 2} />
        <Push t={t} k={0.0005} cy={500}>
          <g filter="url(#dk11)">
            <Golden hz={520} />
            <rect x={0} y={520} width={W} height={560} fill="#8a9a7a" />
            {[[380, 0.32], [960, 0.42], [1540, 0.32]].map(([x, s], i) => <g key={i}><TShip x={x} y={760} s={s} t={0} furl={1} masts={i === 1 ? 9 : 5} seed={i} crew={false} />{Array.from({ length: 5 }).map((_, j) => <line key={j} x1={x - 300 * s * 2 + j * 160 * s * 2} y1={770} x2={x - 300 * s * 2 + j * 160 * s * 2 + 20} y2={600} stroke="#8a6a3a" strokeWidth={6} />)}</g>)}
            {Array.from({ length: 40 }).map((_, i) => { const x = (i * 53) % 1900 + 10, y = 800 + (i % 4) * 40; return <g key={i}><circle cx={x} cy={y - 26} r={8} fill="#efe9dc" /><rect x={x - 7} y={y - 18} width={14} height={24} fill={i % 3 ? "#5a6a7a" : "#8a6a4a"} /></g>; })}
          </g>
        </Push>
        {admiral && <Actor a="talk" t={t} x={900} y={1480} s={2.0} id="dk-z" outfit="robe" w={w} over={{ look: ZHENG, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "dot", brows: "angry", mouth: "smile", lookX: 0.6 }, pose: { ...IDLE, armR: [96, 10], armL: [20, 10] }, handR: "point" }} />}
        <Dust t={t} n={30} />
        <Grade id={`dk11${admiral ? 1 : 0}`} warm={0.06} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================== the fleet
/** a scholar's card on the candle-lit table: the two counts side by side (317 Britannica / ~250 others), then "~60 treasure ships" */
const Numbers11: Tpl = ({ t, p }) => {
  const second = p.mode === "crew";
  return (
    <AbsoluteFill>
      <Svg>
        <defs><radialGradient id="nb-l" cx="0.3" cy="0.2" r="0.9"><stop offset="0" stopColor="#8a5a30" /><stop offset="1" stopColor="#1a110a" /></radialGradient></defs>
        <Push t={t} k={0.0005}>
          <rect width={W} height={H} fill="url(#nb-l)" />
          <rect x={300} y={180} width={1320} height={720} rx={14} fill="#efe2bc" {...O(8)} transform="rotate(-1 960 540)" />
          {second ? <g>
            <Txt x={960} y={420} s={150} c="#8a2a24">~60</Txt><Txt x={960} y={500} s={46} c="#5a3a22">TREASURE SHIPS</Txt>
            <Txt x={960} y={700} s={120} c="#2f5a8a" o={ease((t - 14) / 8)}>~28,000</Txt><Txt x={960} y={770} s={46} c="#5a3a22" o={ease((t - 14) / 8)}>MEN ON BOARD</Txt>
          </g> : <g>
            {[[640, "317", "BRITANNICA"], [1280, "~250", "OTHER SOURCES"]].map(([x, n, src], i) => <g key={i} opacity={ease((t - i * 14) / 8)}><Txt x={x as number} y={520} s={170} c={i ? "#2f5a8a" : "#8a2a24"}>{n}</Txt><Txt x={x as number} y={620} s={44} c="#5a3a22">{src}</Txt></g>)}
            <Txt x={960} y={330} s={52} c="#5a3a22">HOW MANY SHIPS?</Txt>
          </g>}
        </Push>
        <Dust t={t} n={20} />
        <Grade id={`nb11${second ? 1 : 0}`} warm={0.05} v={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the fleet's other ships, each one tagged as it sails past: horses, troops, supplies, water */
const Types11: Tpl = ({ t, d }) => {
  const tags = ["HORSES", "TROOPS", "SUPPLIES", "WATER"];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ty11" sd={2} />
        <Push t={t} k={0.0004}>
          <Golden hz={480} />
          <Sea hz={480} t={t} />
          <g filter="url(#ty11)">{Array.from({ length: 20 }).map((_, i) => <TShip key={i} x={((i * 151) % 1900) + 20} y={500 + (i % 3) * 20} s={0.06} t={t + i} seed={i % 9} masts={4} crew={false} />)}</g>
          {tags.map((tag, i) => { const x = 240 + i * 480, y = 760 + (i % 2) * 90, at = 6 + i * ((d - 20) / 4), k = ease((t - at) / 8); return <g key={i}><TShip x={x} y={y} s={0.2} t={t + i * 5} seed={i} masts={i === 3 ? 3 : 5} />
            <g opacity={k} transform={`translate(${x} ${y - 260}) scale(${0.6 + 0.4 * k})`}><rect x={-130} y={-40} width={260} height={74} rx={16} fill="#f2e6c8" {...O(6)} /><Txt x={0} y={14} s={44} c={INK}>{tag}</Txt><line x1={0} y1={34} x2={0} y2={90} stroke="#f2e6c8" strokeWidth={6} /></g>
            {i === 0 && k > 0 && <g transform={`translate(${x + 20} ${y - 110})`}>{[0, 1, 2].map((j) => <path key={j} d={`M${-60 + j * 40} 0 q 6 -30 20 -34 q 10 -2 12 10 l -6 24 Z`} fill="#8a5a3a" {...O(3)} />)}</g>}
            {i === 3 && k > 0 && <g transform={`translate(${x} ${y - 120})`}>{[0, 1, 2].map((j) => <ellipse key={j} cx={-50 + j * 50} cy={0} rx={20} ry={26} fill="#6a4a2a" {...O(3)} />)}</g>}
          </g>; })}
        </Push>
        <Grade id="ty11" warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** first person: you push through the crowded main deck (a doctor with a medicine box, an interpreter with scrolls, an
 * astrologer with a star chart, sailors hauling ropes, soldiers) */
const Deck11: Tpl = ({ t }) => {
  const walk = t * 3;
  const people: [number, number, number, Look, string][] = [
    [-260, 1220, 1.4, { helmet: "futou", helmetC: "#1e1c22", beard: "short", beardC: "#5a5550", age: 2, tunicC: "#3a6a4a", cloakC: "#f4efe2" }, "doctor"],
    [380, 1180, 1.1, { hair: "topknot", hairC: "#1a1416", beard: "stubble", beardC: "#1a1416", tunicC: "#8a7a62", cloakC: "none" }, "sailor"],
    [760, 1260, 1.5, { helmet: "cap", helmetC: "#efe9dc", beard: "full", beardC: "#2a1a14", tunicC: "#2f5a8a", cloakC: "#f4efe2" }, "interpreter"],
    [1220, 1200, 1.2, SOLDIER(1), "soldier"],
    [1620, 1240, 1.45, { helmet: "futou", helmetC: "#1e1c22", beard: "long", beardC: "#b8b0a8", age: 2, tunicC: "#5a4a7a", cloakC: "#f4efe2" }, "astrologer"],
  ];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="dc11" sd={4} />
        <Push t={t} k={0.0012} cy={600}>
          <Golden hz={520} />
          <g filter="url(#dc11)">{[0, 1, 2, 3].map((i) => <g key={i}><line x1={200 + i * 520} y1={0} x2={200 + i * 520} y2={760} stroke="#4a3220" strokeWidth={22} /><path d={`M${80 + i * 520} 80 L ${340 + i * 520} 60 L ${360 + i * 520} 620 L ${100 + i * 520} 640 Z`} fill="#b8573a" opacity={0.9} /></g>)}</g>
          {/* the deck in perspective */}
          <path d="M0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#8a5a36" />
          {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={960 + (i - 7) * 60} y1={760} x2={960 + (i - 7) * 320} y2={1080} stroke="#6a4226" strokeWidth={4} />)}
          {Array.from({ length: 5 }).map((_, i) => { const y = 780 + ((i * 70 + walk) % 300); return <line key={`h${i}`} x1={0} y1={y} x2={W} y2={y} stroke="#6a4226" strokeWidth={3} opacity={0.6} />; })}
        </Push>
        {people.map(([x, y, s, L, role], i) => (
          <Actor key={i} a="talk" t={t + i * 9} x={x + Math.sin(t * 0.03 + i) * 10} y={y} s={s} id={`dc${i}`} outfit="robe" flip={x > 960}
            over={{ look: L, shadow: false, rot: Math.sin(t * 0.05 + i) * 1.5, face: { eyes: "dot", brows: i % 2 ? "one" : "up", mouth: Math.sin(t * 0.3 + i) > 0 ? "smile" : "flat", lookX: x > 960 ? -0.6 : 0.6 },
              pose: role === "sailor" ? { ...IDLE, armL: [150, 0], armR: [140, 10], lean: -8 } : role === "doctor" || role === "astrologer" ? { ...IDLE, armL: [60, 70], armR: [60, 70] } : IDLE }} />
        ))}
        {/* the props they carry */}
        <rect x={-120} y={760} width={120} height={80} fill="#6a3424" {...O(5)} />
        <rect x={1500} y={760} width={170} height={110} fill="#2a2a4a" {...O(5)} />
        {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={1520 + (i % 4) * 40} cy={790 + Math.floor(i / 4) * 40} r={4} fill="#f4f0dc" />)}
        <Dust t={t} n={20} />
        <Grade id="dc11" warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the technology, as a cutaway: intro = the ship glows; bulk = watertight compartments: one floods, the ship stays up;
 * rudder = the huge stern rudder turns her; sail = a battened sail folds down like a fan; compass = a compass on a chart */
const Xray11: Tpl = ({ t, p }) => {
  const mode = p.mode ?? "intro";
  if (mode === "compass") {
    const needle = Math.sin(t * 0.08) * 8;
    return (
      <AbsoluteFill>
        <Svg>
          <defs><radialGradient id="cp-l" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stopColor="#7a5a3a" /><stop offset="1" stopColor="#140c08" /></radialGradient></defs>
          <Push t={t} k={0.0008}>
            <rect width={W} height={H} fill="url(#cp-l)" />
            <rect x={240} y={160} width={1440} height={760} rx={10} fill="#e8d8b0" {...O(6)} transform="rotate(2 960 540)" />
            {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={300 + rnd(i) * 1300} cy={200 + rnd(i + 4) * 680} r={4 + rnd(i + 8) * 5} fill="#3a2a1a" />)}
            {Array.from({ length: 10 }).map((_, i) => <line key={`l${i}`} x1={300 + rnd(i) * 1300} y1={200 + rnd(i + 4) * 680} x2={300 + rnd(i + 1) * 1300} y2={200 + rnd(i + 5) * 680} stroke="#3a2a1a" strokeWidth={2} opacity={0.5} />)}
            <g transform="translate(960 560)">
              <circle r={240} fill="#c98a3a" {...O(9)} /><circle r={200} fill="#f2e6c8" {...O(5)} />
              {Array.from({ length: 24 }).map((_, i) => <line key={i} x1={0} y1={-200} x2={0} y2={-176} stroke="#5a3a22" strokeWidth={4} transform={`rotate(${i * 15})`} />)}
              <g transform={`rotate(${needle})`}><path d="M0 -160 L 16 0 L 0 160 L -16 0 Z" fill="#c8302a" {...O(4)} /><path d="M0 0 L 16 0 L 0 160 L -16 0 Z" fill="#2a2420" /></g>
              <circle r={14} fill="#e0b13a" {...O(3)} />
            </g>
          </Push>
          <Dust t={t} n={24} />
          <Grade id="xr11c" warm={0.04} v={0.6} />
        </Svg>
      </AbsoluteFill>
    );
  }
  const flood = mode === "bulk" ? ease((t - 8) / 20) : 0;
  const turn = mode === "rudder" ? Math.sin(t * 0.06) * 8 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <defs><linearGradient id="xr-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a3e" /><stop offset="1" stopColor="#0e1624" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#xr-bg)" />
        {Array.from({ length: 20 }).map((_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={H} stroke="#2a3a52" strokeWidth={1} />)}
        {Array.from({ length: 11 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 100} x2={W} y2={i * 100} stroke="#2a3a52" strokeWidth={1} />)}
        <Push t={t} k={0.0005} cx={mode === "rudder" ? 500 : mode === "sail" ? 1100 : 960} cy={mode === "sail" ? 380 : 640}>
          <g transform={`translate(960 760) rotate(${turn * 0.2})`}>
            <g transform="scale(1.4)" opacity={mode === "sail" ? 1 : 0.95}><TreasureShip t={t} furl={mode === "sail" ? (Math.sin(t * 0.06) * 0.5 + 0.5) : 0} crew={false} wake={false} seed={6} /></g>
            {mode === "bulk" && <g transform="scale(1.4)">
              {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-420 + i * 100} y1={-138} x2={-420 + i * 100} y2={40} stroke="#9fd3ee" strokeWidth={6} />)}
              <rect x={-20} y={40 - 178 * flood} width={100} height={178 * flood} fill="#3a83ad" opacity={0.85} />
              <circle cx={30} cy={20} r={14} fill="#0e1624" stroke="#9fd3ee" strokeWidth={4} />
            </g>}
            {mode === "rudder" && <g transform="scale(1.4)"><path d="M-500 -120 L -560 -110 L -570 60 L -500 50 Z" fill="#ffd23f" opacity={0.5 + Math.sin(t * 0.3) * 0.2} /><path d="M-620 -20 q -30 30 0 60" stroke="#ffd23f" strokeWidth={6} fill="none" /></g>}
          </g>
          <rect x={0} y={768} width={W} height={312} fill="#3a83ad" opacity={0.35} />
          <line x1={0} y1={768} x2={W} y2={768} stroke="#9fd3ee" strokeWidth={4} strokeDasharray="20 14" />
        </Push>
        <Grade id={`xr11${mode}`} warm={0} v={0.55} />
      </Svg>
    </AbsoluteFill>
  );
};

export const TEMPLATES11: Record<string, Tpl> = {
  col11: Col11, fleet11: Fleet11, book11: Book11, compare11: Compare11, cards11: Cards11, zheng11: Zheng11, yunnan11: Yunnan11,
  palace11: Palace11, coup11: Coup11, throne11: Throne11, court11: Court11, map11: Map11, dock11: Dock11, numbers11: Numbers11,
  types11: Types11, deck11: Deck11, xray11: Xray11,
};
export const _u11 = [BackOf, Haze, Rays, SeaSky];
