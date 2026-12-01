// The Ship Guy: Salamis (video #9), part 4: what it changed (Xerxes goes home, Plataea, Aeschylus, the alliance, the Parthenon)
// and back to the silver (the wooden wall, the end card).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { FACES, IDLE } from "./guy";
import { ramp, Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, T3, clamp01, pop } from "./templates3";
import { rnd, YEL, RED } from "./templates5";
import { DaySky } from "./templates6";
import { O, Txt, ease } from "./templates7";
import { AegeanMap, AP, Place, TriTop, Trireme } from "./templates9";
import { StraitMap } from "./templates9b";

/** the bridge of boats at the Hellespont; Xerxes worries about the Greek fleet / goes home */
const Retreat9: Tpl = ({ t, d, p, w }) => {
  const home = p.mode === "home";
  const k = ease(t / Math.max(30, d));
  const [hx, hy] = AP.HELLESPONT;
  return (
    <AbsoluteFill>
      <Svg>
        <AegeanMap t={t} />
        {/* the bridge of boats across the strait */}
        <g transform={`translate(${hx} ${hy})`}>{Array.from({ length: 9 }).map((_, i) => <g key={i} transform={`translate(${-60 + i * 14} ${-20 + i * 8}) scale(0.035)`}><TriTop side="pe" oars={false} /></g>)}<line x1={-70} y1={-30} x2={70} y2={50} stroke="#c9a87a" strokeWidth={6} /></g>
        <Place n="HELLESPONT" label="THE BRIDGE" o={1} size={34} c={YEL} below />
        <Place n="SALAMIS" size={30} c="#2f6fb0" />
        {!home && <g>
          <path d={`M720 640 Q 900 420 ${720 + (hx - 720) * k} ${640 + (hy - 640) * k}`} stroke="#2f6fb0" strokeWidth={12} fill="none" strokeDasharray="20 14" />
          <g transform={`translate(${720 + (hx - 720) * k} ${640 + (hy - 640) * k}) rotate(-50) scale(0.07)`}><TriTop t={t} /></g>
          <g transform={`translate(${hx + 140} ${hy + 120}) scale(${pop(t, d * 0.5)})`}><circle r={60} fill={RED} {...O(6)} /><Txt x={0} y={22} s={70} c="#fff">!</Txt></g>
        </g>}
        {home && <g>
          <path d={`M640 420 Q 1000 260 ${640 + (hx + 200 - 640) * k} ${420 + (hy - 420) * k}`} stroke={RED} strokeWidth={14} fill="none" strokeDasharray="22 14" />
          <Actor a="sad" t={t} x={640 + (hx + 200 - 640) * k} y={420 + (hy + 40 - 420) * k} s={0.25} id="xh" outfit="king" w={w} />
          <g transform={`translate(560 520) scale(${pop(t, d * 0.45)})`}><rect x={-160} y={-46} width={320} height={92} rx={14} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={16} s={34}>GENERAL STAYS</Txt></g>
        </g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** Plataea 479 BC: the land battle; the invasion arrow reverses */
const Plataea9: Tpl = ({ t, d, p }) => {
  const over = p.mode === "over";
  const k = ease(t / Math.max(30, d));
  return (
    <AbsoluteFill>
      <Svg>
        <DaySky hz={620} />
        <path d="M0 620 Q 500 520 1000 580 Q 1500 520 1920 600 L 1920 1080 L 0 1080 Z" fill="#b8a878" {...O(5)} />
        {/* two lines of shields facing each other */}
        {Array.from({ length: 12 }).map((_, i) => <g key={i} transform={`translate(${200 + i * 60 + (over ? 0 : k * 120)} ${640 + (i % 2) * 30})`}><circle r={44} fill="#c98a3a" {...O(5)} /><path d="M-14 -10 L 14 -10 L 0 18 Z" fill={RED} /><line x1={20} y1={-100} x2={20} y2={30} stroke="#6a4a2a" strokeWidth={6} /></g>)}
        {Array.from({ length: 12 }).map((_, i) => <g key={`p${i}`} transform={`translate(${1100 + i * 60 + (over ? k * 700 : k * 80)} ${640 + (i % 2) * 30})`} opacity={over ? 1 - k * 0.8 : 1}><rect x={-32} y={-50} width={64} height={86} rx={10} fill="#7a5a8a" {...O(5)} /><line x1={-20} y1={-110} x2={-20} y2={30} stroke="#6a4a2a" strokeWidth={6} /></g>)}
        <T3 x={500} y={800} size={44}>GREEKS</T3><T3 x={1450} y={800} size={44}>PERSIANS</T3>
        <g transform="translate(960 300)"><rect x={-210} y={-56} width={420} height={112} rx={16} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={22} s={60}>PLATAEA</Txt></g>
        {over && <g transform={`translate(1500 300) scale(${pop(t, 6)})`}><rect x={-260} y={-56} width={520} height={112} rx={14} fill="none" stroke="#3f9a4f" strokeWidth={14} /><Txt x={0} y={22} s={56} c="#3f9a4f">479 BC</Txt></g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** Aeschylus' The Persians (472 BC): the theatre / a veteran / the numbers in the play */
const Play9: Tpl = ({ t, d, p, w }) => {
  const m = p.mode ?? "theatre";
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#c9b98a" />
        <DaySky hz={460} />
        {/* stone seats of an open-air theatre */}
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${120 - i * 20} ${480 + i * 28} Q 960 ${360 + i * 28} ${1800 + i * 20} ${480 + i * 28}`} stroke="#d9d0b8" strokeWidth={22} fill="none" />)}
        {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={200 + (i % 15) * 110 + (Math.floor(i / 15) % 2) * 50} cy={470 + Math.floor(i / 15) * 50 - Math.sin((i % 15) / 14 * Math.PI) * 60} r={14} fill={["#c94a3a", "#3a73b8", "#e0a23b", "#4f8a5b"][i % 4]} {...O(2)} />)}
        <ellipse cx={960} cy={900} rx={700} ry={160} fill="#e8d6a6" {...O(6)} />
        {m === "theatre" && <g>
          <Actor a="talk" t={t} x={760} y={920} s={0.5} id="act1" outfit="king" over={{ face: { eyes: "closed", brows: "worried", mouth: "frown" }, blink: true, pose: { ...IDLE, armL: [140, 10], armR: [140, 10] } }} />
          <Actor a="talk" t={t + 5} x={1160} y={920} s={0.5} id="act2" outfit="greek" over={{ face: { eyes: "dot", brows: "up", mouth: "o" }, flip: true }} />
          <g transform={`translate(960 260) scale(${pop(t, 8)})`}><rect x={-280} y={-60} width={560} height={120} rx={14} fill="#1d2025" {...O(6)} /><Txt x={0} y={22} s={56} c={YEL}>"THE PERSIANS"</Txt></g>
        </g>}
        {m === "vet" && <g>
          <Actor a="talk" t={t} x={960} y={960} s={0.62} id="aesch" outfit="greek" w={w} over={{ face: { eyes: "half", brows: "one", mouth: "flat" } }} />
          <g transform={`translate(1400 520) scale(${pop(t, 8)})`}><circle r={110} fill="#c98a3a" {...O(8)} /><path d="M-40 -30 L 40 -30 L 0 50 Z" fill={RED} /><Txt x={0} y={170} s={38}>MARATHON, 490 BC</Txt></g>
          <T3 x={520} y={500} size={50} o={ramp(t, 4, 10)}>AESCHYLUS</T3>
        </g>}
        {m === "nums" && <g>
          {[["PERSIAN FLEET", "1,000", RED], ["GREEK FLEET", "~300", "#2f6fb0"]].map(([lab, n, c], i) => <g key={lab} transform={`translate(${620 + i * 680} 640) scale(${pop(t, 4 + i * d * 0.35)})`}><rect x={-280} y={-150} width={560} height={300} rx={20} fill="#f4f1e6" {...O(8)} /><Txt x={0} y={-60} s={44}>{lab}</Txt><Txt x={0} y={80} s={130} c={c}>{n}</Txt></g>)}
          <T3 x={960} y={300} size={40} o={ramp(t, 2, 8)}>AESCHYLUS, "THE PERSIANS"</T3>
        </g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** the alliance: cities linked to Athens, money flowing into a shared treasury */
const League9: Tpl = ({ t, d }) => {
  const k = ease(t / Math.max(30, d * 0.7));
  const cities = Array.from({ length: 14 }).map((_, i) => [980 + Math.cos(i * 0.6) * (260 + (i % 3) * 120), 600 + Math.sin(i * 0.6) * (220 + (i % 2) * 90)] as [number, number]);
  const [ax, ay] = AP.ATHENS;
  return (
    <AbsoluteFill>
      <Svg>
        <AegeanMap t={t} />
        {cities.map(([x, y], i) => { const v = clamp01(k * 1.4 - i * 0.05); return <g key={i} opacity={v}><line x1={ax} y1={ay} x2={x} y2={y} stroke={YEL} strokeWidth={5} /><circle cx={x} cy={y} r={12} fill="#3f9a4f" {...O(3)} />{v > 0.5 && (() => { const u = ((t * 1.2 + i * 9) % 40) / 40; return <circle cx={x + (ax - x) * u} cy={y + (ay - y) * u} r={9} fill="#e0b13a" {...O(2)} />; })()}</g>; })}
        <Place n="ATHENS" below size={44} />
        <g transform={`translate(${ax - 160} ${ay - 160}) scale(${pop(t, d * 0.3)})`}><rect x={-80} y={-60} width={160} height={110} rx={12} fill="#c98a3a" {...O(6)} /><rect x={-80} y={-60} width={160} height={30} fill="#a86a2a" {...O(4)} /><Txt x={0} y={30} s={30}>TREASURY</Txt></g>
        {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${880 + (i % 4) * 60} ${720 + Math.floor(i / 4) * 40}) rotate(-20) scale(0.06)`} opacity={k}><TriTop t={t} oars={false} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};

/** the Parthenon rises on the burned Acropolis / paid for in part by the alliance */
const Parthenon9: Tpl = ({ t, d, p }) => {
  const paid = p.mode === "paid";
  const k = paid ? 1 : ease((t - 4) / Math.max(30, d * 0.8));
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#9ab07a" />
        <DaySky hz={800} />
        <path d="M120 1080 Q 220 700 560 640 L 1360 640 Q 1700 700 1800 1080 Z" fill="#b8a878" {...O(6)} />
        <g transform="translate(960 640)">
          {/* columns rise one by one, then the roof */}
          {Array.from({ length: 8 }).map((_, i) => { const h = 300 * clamp01(k * 8 - i * 0.6); return <rect key={i} x={-380 + i * 100} y={-h} width={56} height={h} fill="#f4f1e6" {...O(4)} />; })}
          <g opacity={clamp01(k * 3 - 2)}><rect x={-420} y={-340} width={840} height={44} fill="#f4f1e6" {...O(5)} /><path d="M-430 -340 L 0 -450 L 430 -340 Z" fill="#f4f1e6" {...O(6)} /></g>
          <rect x={-440} y={0} width={880} height={30} fill="#e8e3d6" {...O(5)} />
        </g>
        {!paid && <T3 x={960} y={1000} size={44} o={ramp(t, d * 0.7, d * 0.8)}>447–432 BC</T3>}
        {paid && <g>{Array.from({ length: 10 }).map((_, i) => { const u = ((t * 1.4 + i * 12) % 60) / 60; return <ellipse key={i} cx={1700 - u * 760} cy={300 + Math.sin(u * Math.PI) * -120 + u * 220} rx={22} ry={9} fill="#e0b13a" {...O(3)} />; })}<g transform="translate(1700 300)"><rect x={-100} y={-70} width={200} height={130} rx={12} fill="#c98a3a" {...O(6)} /><Txt x={0} y={20} s={30}>ALLIANCE</Txt></g></g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** the coins become ships, the ships form a wooden wall across the strait */
const Wall9: Tpl = ({ t, d }) => {
  const k = ease(t / Math.max(30, d * 0.7));
  return (
    <AbsoluteFill>
      <Svg>
        <StraitMap t={t} />
        {Array.from({ length: 16 }).map((_, i) => {
          const fx = 760 + (i % 4) * 40, fy = 860 + Math.floor(i / 4) * 30; // coin pile
          const tx = 820 + i * 26, ty = 540 + i * 22; // line across the strait
          const x = fx + (tx - fx) * k, y = fy + (ty - fy) * k;
          return k < 0.4 ? <ellipse key={i} cx={x} cy={y} rx={24} ry={9} fill="#c9cfd5" {...O(3)} /> : <g key={i} transform={`translate(${x} ${y}) rotate(-60) scale(0.12)`}><TriTop t={t + i} /></g>;
        })}
        <g opacity={ramp(t, d * 0.6, d * 0.7)}><path d="M800 520 L 1240 900" stroke={YEL} strokeWidth={8} strokeDasharray="16 12" fill="none" /><T3 x={1420} y={700} size={50} color={YEL}>THE WOODEN WALL</T3></g>
      </Svg>
    </AbsoluteFill>
  );
};

/** the end: Themistocles and the vote, at sunset */
const End9: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <defs><linearGradient id="end9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3f5c" /><stop offset="1" stopColor="#e08a4a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#end9)" />
      <rect x={0} y={760} width={W} height={320} fill="#8a7a5a" />
      <path d="M760 760 L 820 640 L 1100 640 L 1160 760 Z" fill="#9a8a6a" {...O(6)} />
      <Actor a="talk" t={t} x={960} y={660} s={0.5} id="themE" outfit="greek" w={w} over={{ pose: { ...IDLE, armR: [140, -20] }, handR: "open", face: { eyes: "dot", brows: "up", mouth: "smile" } }} />
      {Array.from({ length: 10 }).map((_, i) => <Actor key={i} a="talk" t={t + i * 6} x={120 + i * 190 + (i > 4 ? 60 : 0)} y={1070} s={0.3} id={`ev${i}`} outfit="greek" over={{ pose: { ...IDLE, armR: [140, -20] }, face: FACES.happy }} />)}
    </Svg>
  </AbsoluteFill>
);

/** end screen: the Trireme video + subscribe */
const Endcard9: Tpl = ({ t, w }) => (
  <AbsoluteFill>
    <Svg>
      <rect width={W} height={H} fill="#f3f1ea" />
      <g transform={`translate(560 470) scale(${pop(t, 4)})`}>
        <rect x={-430} y={-250} width={860} height={500} rx={24} fill="#1d2025" {...O(10)} />
        <g transform="translate(-380 120) scale(0.75)"><Trireme L={1000} t={t} water={false} /></g>
        <g transform="translate(0 -140) rotate(-4)"><rect x={-260} y={-56} width={520} height={112} rx={14} fill={YEL} {...O(6)} /><Txt x={0} y={22} s={60}>170 ROWERS</Txt></g>
      </g>
      <g transform={`translate(1450 ${520 + Math.sin(t * 0.2) * 4})`}>
        <rect x={-300} y={-60} width={600} height={120} rx={60} fill={RED} {...O(8)} />
        <Txt x={0} y={22} s={64} c="#fff">SUBSCRIBE</Txt>
      </g>
      <Actor a="point" t={t} x={1450} y={1060} s={0.55} id="end9c" w={w} flip />
    </Svg>
  </AbsoluteFill>
);

export const TEMPLATES9D: Record<string, Tpl> = { retreat9: Retreat9, plataea9: Plataea9, play9: Play9, league9: League9, parthenon9: Parthenon9, wall9: Wall9, end9: End9, endcard9: Endcard9 };
export const _u9d = [rnd, INK, H];
