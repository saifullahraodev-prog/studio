// The Ship Guy: Salamis (video #9), part 3: the battle in the narrows (section 7).
// No gore: wrecked ships and floating planks only, no bodies. The wreckage and dusk shots are quiet.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { ramp, Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, T3, clamp01, pop } from "./templates3";
import { rnd, YEL, RED } from "./templates5";
import { OpenSea } from "./templates6";
import { O, Txt, ease } from "./templates7";
import { AEGEAN, LAND, TriTop, Trireme } from "./templates9";
import { SP, StraitMap } from "./templates9b";

const Dawn: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g>
    <defs><linearGradient id="dawn9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d93c2" /><stop offset="0.7" stopColor="#f2b98a" /><stop offset="1" stopColor="#f7d9a8" /></linearGradient></defs>
    <rect width={W} height={H} fill="url(#dawn9)" opacity={k} />
  </g>
);

/** dawn: the Persian fleet enters the strait from the east */
const Dawn9: Tpl = ({ t, d }) => {
  const k = ease(t / Math.max(40, d));
  return (
    <AbsoluteFill>
      <Svg>
        <StraitMap t={t} />
        <rect width={W} height={H} fill="#f2b98a" opacity={0.25} />
        <circle cx={1820} cy={980} r={90} fill="#ffd27a" opacity={0.8} />
        {Array.from({ length: 30 }).map((_, i) => {
          const col = i % 3, row = Math.floor(i / 3), u = clamp01(k * 1.3 - row * 0.06);
          const x = 1900 - u * 700 + col * 50, y = 980 - u * 380 + col * 40;
          return <g key={i} transform={`translate(${x} ${y}) rotate(-150) scale(0.1)`} opacity={u > 0 ? 1 : 0}><TriTop side="pe" t={t + i} oars={false} /></g>;
        })}
        {Array.from({ length: 10 }).map((_, i) => <g key={`g${i}`} transform={`translate(${480 + (i % 5) * 60} ${560 + Math.floor(i / 5) * 50}) rotate(-20) scale(0.1)`}><TriTop t={t} oars={false} /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};

/** Xerxes on his throne under Mount Aegaleos, the strait below / the scribes / the Artemisia quote */
const Throne9: Tpl = ({ t, d, p, w }) => {
  const m = p.mode ?? "watch";
  if (m === "quote") {
    return (
      <AbsoluteFill>
        <Svg>
          <rect width={W} height={H} fill="#e8c88a" />
          <rect x={160} y={300} width={520} height={600} rx={16} fill="#e0b13a" {...O(8)} />
          <Actor a="talk" t={t} x={420} y={1000} s={0.72} id="xq" outfit="king" w={w} over={{ face: { eyes: "wide", brows: "up", mouth: "o" }, pose: { ...IDLE, armR: [120, 20] }, handR: "point" }} />
          <g transform={`translate(1230 470) scale(${pop(t, d * 0.35)})`}>
            <rect x={-560} y={-210} width={1120} height={420} rx={24} fill="#f4f1e6" {...O(8)} />
            <Txt x={0} y={-60} s={64}>"MY MEN HAVE BECOME WOMEN,</Txt>
            <Txt x={0} y={40} s={64}>AND MY WOMEN MEN."</Txt>
            <Txt x={300} y={150} s={34} c="#8a6a3a">HERODOTUS 8.88</Txt>
          </g>
        </Svg>
      </AbsoluteFill>
    );
  }
  const scribes = m === "scribes";
  return (
    <AbsoluteFill>
      <Svg>
        <Dawn />
        {/* the strait far below, ships in it */}
        <rect x={0} y={560} width={W} height={200} fill={AEGEAN} />
        <path d="M0 560 Q 500 520 900 560 L 0 560 Z" fill={LAND} />
        {Array.from({ length: 16 }).map((_, i) => <g key={i} transform={`translate(${200 + i * 100 + Math.sin(t * 0.05 + i) * 10} ${620 + (i % 3) * 40}) scale(0.05)`}><TriTop side={i % 4 === 0 ? "gr" : "pe"} t={t} oars={false} /></g>)}
        {/* the hillside of Aegaleos */}
        <path d="M0 1080 L 0 700 Q 600 640 1100 760 Q 1500 860 1920 820 L 1920 1080 Z" fill="#b8a878" {...O(6)} />
        <rect x={scribes ? 260 : 700} y={560} width={360} height={420} rx={14} fill="#e0b13a" {...O(8)} />
        <Actor a="watch" t={t} x={scribes ? 440 : 880} y={1000} s={0.62} id="xw" outfit="king" w={w} over={{ face: { eyes: "dot", brows: "one", mouth: "smirk", lookY: 0.3 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />
        {scribes && [0, 1].map((i) => (
          <g key={i}>
            <Actor a="talk" t={t + i * 5} x={1000 + i * 380} y={1020} s={0.5} id={`scr${i}`} outfit="greek" over={{ pose: { ...IDLE, armR: [70, 40], armL: [60, 30] }, face: { eyes: "dot", brows: "up", mouth: "flat", lookY: 0.5 } }} />
            <g transform={`translate(${1060 + i * 380} 860) rotate(-8)`}><rect x={-60} y={-40} width={120} height={84} rx={6} fill="#c9a87a" {...O(4)} />{Array.from({ length: 4 }).map((_, q) => <rect key={q} x={-46} y={-26 + q * 18} width={92 * clamp01((t - q * 12 - i * 6) / 20)} height={6} rx={3} fill="#5a3a2a" />)}</g>
          </g>
        ))}
      </Svg>
    </AbsoluteFill>
  );
};

/** top view of the strait: the Persian columns crowd in / the Greeks come out */
const Jam9: Tpl = ({ t, d, p }) => {
  const greeks = p.mode === "greeks";
  const k = greeks ? 1 : ease(t / Math.max(40, d));
  const g = greeks ? ease(t / Math.max(30, d)) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <StraitMap t={t} />
        {Array.from({ length: 45 }).map((_, i) => {
          const col = i % 5, row = Math.floor(i / 5);
          const u = clamp01(k * 1.2 - row * 0.04);
          const squeeze = 1 - u * 0.55;
          const x = 1800 - u * 640 - row * 26 * (1 - u) + col * 10, y = 1000 - u * 420 + (col - 2) * 60 * squeeze + row * 6;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${-150 + (rnd(i) - 0.5) * 40 * u}) scale(0.09)`}><TriTop side="pe" t={t + i} oars={false} /></g>;
        })}
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 520 + (i % 7) * 50 + g * 380, y = 560 + Math.floor(i / 7) * 60 + g * 40;
          return <g key={`g${i}`} transform={`translate(${x} ${y}) rotate(${-20 + g * 50}) scale(0.1)`}><TriTop t={t + i} /></g>;
        })}
        {greeks && <g opacity={ramp(t, 6, 14)}>{[0, 1, 2].map((i) => <path key={i} d={`M${900 + i * 40} ${520 + i * 50} l 120 40`} stroke={YEL} strokeWidth={10} markerEnd="" />)}</g>}
      </Svg>
    </AbsoluteFill>
  );
};

/** Plutarch's morning wind: choppy water; low Greek ships steady, tall Persian ships rock and turn side-on */
const Wind9: Tpl = ({ t, d, p }) => {
  const side = p.mode === "side";
  const hz = 600;
  const chop = ramp(t, 0, 20);
  return (
    <AbsoluteFill>
      <Svg>
        <Dawn />
        <OpenSea t={t * 3} y={hz} />
        {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${i * 300 - ((t * 6) % 300)} ${hz + 30} q 75 ${-30 - Math.sin(t * 0.15 + i) * 20 * chop} 150 0 t 150 0`} fill="#3f6f99" stroke="#fff" strokeWidth={5} />)}
        {/* wind arrows off the sea */}
        {Array.from({ length: 5 }).map((_, i) => { const u = ((t * 1.5 + i * 22) % 110) / 110; return <path key={i} d={`M${1900 - u * 1900} ${180 + i * 70} l 120 0 m -24 -16 l 24 16 l -24 16`} transform={`rotate(180 ${1900 - u * 1900 + 60} ${180 + i * 70})`} stroke="#f4f1e6" strokeWidth={8} fill="none" opacity={0.8} />; })}
        {side && <g>
          <g transform={`translate(160 ${hz + 20}) rotate(${Math.sin(t * 0.2) * 0.8})`}><Trireme L={760} t={t} /></g>
          <g transform={`translate(1040 ${hz + 10}) rotate(${Math.sin(t * 0.18) * 7} 380 -80)`}><Trireme L={760} t={t} side="pe" tall /></g>
          <T3 x={540} y={hz - 180} size={44} color="#3f9a4f" o={ramp(t, 6, 12)}>GREEK: LOW, STEADY</T3>
          <T3 x={1420} y={hz - 240} size={44} color={RED} o={ramp(t, d * 0.45, d * 0.55)}>PERSIAN: TALL, ROCKING</T3>
        </g>}
        {!side && <T3 x={960} y={300} size={60} color="#f4f1e6" o={ramp(t, d * 0.4, d * 0.5)}>PLUTARCH</T3>}
      </Svg>
    </AbsoluteFill>
  );
};

/** close top view: packed Persian ships can't turn / front ships back into the ships behind */
const Chaos9: Tpl = ({ t, d, p }) => {
  const crash = p.mode === "crash";
  const k = ease(t / Math.max(30, d));
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill={AEGEAN} />
        <path d="M0 0 L 1920 0 L 1920 200 Q 960 260 0 200 Z" fill={LAND} {...O(6)} />
        <path d="M0 1080 L 1920 1080 L 1920 880 Q 960 820 0 880 Z" fill={LAND} {...O(6)} />
        {Array.from({ length: 24 }).map((_, i) => {
          const c = i % 6, r = Math.floor(i / 6);
          const back = crash && c === 0 ? k * 120 : 0;
          const x = 520 + c * 220 + back - (crash && c === 1 ? -k * 20 : 0), y = 390 + r * 130 + Math.sin(t * 0.2 + i) * 6;
          const rot = 180 + (rnd(i) - 0.5) * 50 + Math.sin(t * 0.15 + i) * 6;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(0.18)`}><TriTop side="pe" t={t + i} /></g>;
        })}
        {crash && k > 0.5 && [0, 1, 2, 3].map((r) => <g key={r} transform={`translate(${650 + k * 40} ${390 + r * 130})`}><path d="M0 -40 L 10 -10 L 40 -14 L 16 6 L 30 36 L 0 18 L -30 36 L -16 6 L -40 -14 L -10 -10 Z" fill={YEL} {...O(4)} /></g>)}
        {!crash && [["CAN'T TURN", 520, 170], ["CAN'T SPREAD OUT", 1400, 170]].map(([lab, x, y], i) => <g key={lab as string} transform={`translate(${x} ${(y as number) + 80}) scale(${pop(t, 8 + i * (d * 0.3))})`}><rect x={-240} y={-46} width={480} height={92} rx={16} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={18} s={44} c={RED}>{lab as string}</Txt></g>)}
      </Svg>
    </AbsoluteFill>
  );
};

/** the ram strike, close: a Greek trireme punches into a Persian ship's side */
const Ramming9: Tpl = ({ t, d }) => {
  const k = ease((t - 4) / Math.max(20, d * 0.45));
  const hit = k >= 0.99;
  const ht = t - (4 + d * 0.45);
  const shake = hit && ht < 14 ? Math.sin(ht * 2) * (14 - ht) * 1.2 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(${shake} ${shake * 0.5})`}>
          <rect width={W} height={H} fill={AEGEAN} />
          {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M${(rnd(i) * W + t * 0.6) % W} ${rnd(i + 30) * H} q 14 -6 28 0`} stroke="#8cc8e4" strokeWidth={4} fill="none" />)}
          <g transform={`translate(1220 ${560 + (hit ? Math.min(30, ht * 0.8) : 0)}) rotate(${90 + (hit ? Math.min(12, ht * 0.4) : 0)}) scale(0.9)`}><TriTop side="pe" t={t} broken={hit ? 1 : 0} /></g>
          <g transform={`translate(${-380 + k * 1100} 560) scale(0.9)`}><TriTop t={t * 2} /></g>
          {hit && <g>
            {Array.from({ length: 14 }).map((_, i) => { const u = clamp01(ht / 24); return <rect key={i} x={1160 + Math.cos(i * 0.9) * u * 320} y={560 + Math.sin(i * 1.4) * u * 260} width={40} height={12} fill="#8a6a3a" {...O(2)} transform={`rotate(${i * 37 + ht * 6} ${1160 + Math.cos(i * 0.9) * u * 320} ${560 + Math.sin(i * 1.4) * u * 260})`} />; })}
            {[0, 1].map((i) => <circle key={i} cx={1160} cy={560} r={60 + clamp01(ht / 20) * (160 + i * 120)} fill="none" stroke="#f4f6f8" strokeWidth={10 - i * 4} opacity={1 - clamp01(ht / 20)} />)}
          </g>}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

/** the strait full of wreckage (quiet; planks, oars, broken hulls, no people) */
const Wreck9: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <rect width={W} height={H} fill="#3a6f8f" />
      {Array.from({ length: 70 }).map((_, i) => {
        const x = rnd(i) * W + Math.sin(t * 0.03 + i) * 10, y = rnd(i + 70) * H + Math.cos(t * 0.03 + i) * 8;
        return <rect key={i} x={x} y={y} width={40 + rnd(i + 3) * 120} height={10 + rnd(i + 5) * 10} rx={4} fill={["#6a4a2a", "#8a6a3a", "#5a4030"][i % 3]} transform={`rotate(${rnd(i + 9) * 180} ${x} ${y})`} {...O(2)} />;
      })}
      {Array.from({ length: 5 }).map((_, i) => <g key={i} transform={`translate(${200 + i * 380} ${300 + (i % 2) * 400}) rotate(${rnd(i) * 360}) scale(0.18)`} opacity={0.85}><TriTop side={i % 3 === 0 ? "gr" : "pe"} oars={false} broken={1} /></g>)}
      <rect width={W} height={H} fill="#000" opacity={0.12} />
    </Svg>
  </AbsoluteFill>
);

/** Artemisia chased by an Athenian trireme / she rams a ship from her own side */
const Artemisia9: Tpl = ({ t, d, p, w }) => {
  const ram = p.mode === "ram";
  const hz = 640;
  const k = ease(t / Math.max(30, d));
  return (
    <AbsoluteFill>
      <Svg>
        <Dawn />
        <OpenSea t={t * 2} y={hz} />
        {!ram && <g>
          <g transform={`translate(${760 + k * 120} ${hz + 10})`}><Trireme L={820} t={t * 2} side="pe" /></g>
          <Actor a="worried" t={t} x={1260 + k * 120} y={hz - 50} s={0.36} id="artA" outfit="queen" w={w} over={{ flip: true }} />
          <g transform={`translate(${-560 + k * 300} ${hz + 20})`}><Trireme L={820} t={t * 2} /></g>
          <T3 x={300 + k * 300} y={hz - 140} size={40} color="#2f6fb0" o={ramp(t, 6, 12)}>ATHENIAN</T3>
        </g>}
        {ram && (() => {
          const hit = k > 0.55, ht = (k - 0.55) / 0.45;
          return <g>
            <g transform={`translate(1240 ${hz + 10 + (hit ? ht * 140 : 0)}) rotate(${hit ? ht * 12 : 0} 300 0)`}><Trireme L={700} t={t} side="pe" oars={hit ? 0 : 1} /></g>
            <g transform={`translate(${380 + Math.min(k, 0.55) * 860} ${hz + 10})`}><Trireme L={820} t={t * 2} side="pe" /></g>
            <Actor a="worried" t={t} x={880 + Math.min(k, 0.55) * 860} y={hz - 50} s={0.36} id="artB" outfit="queen" w={w} />
            {hit && [0, 1, 2].map((i) => <circle key={i} cx={1260} cy={hz} r={40 + ht * (100 + i * 60)} fill="none" stroke="#f4f6f8" strokeWidth={8} opacity={1 - ht} />)}
            <g transform={`translate(1500 ${hz + 230}) scale(${pop(t, d * 0.4)})`}><rect x={-200} y={-46} width={400} height={92} rx={16} fill="#f4f1e6" {...O(6)} /><Txt x={0} y={18} s={40} c={RED}>A PERSIAN-SIDE SHIP</Txt></g>
          </g>;
        })()}
      </Svg>
    </AbsoluteFill>
  );
};

/** evening over the strait (quiet) */
const Dusk9: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <defs><linearGradient id="dusk9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3f5c" /><stop offset="1" stopColor="#e08a4a" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#dusk9)" />
      <circle cx={360} cy={640 + t * 0.3} r={110} fill="#ffb03a" opacity={0.9} />
      <path d="M0 620 Q 400 560 900 600 Q 1400 560 1920 610 L 1920 660 L 0 660 Z" fill="#3a3326" />
      <rect x={0} y={650} width={W} height={430} fill="#2a4a62" />
      {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={200 + rnd(i) * 1500} y={700 + rnd(i + 4) * 300} width={60 + rnd(i) * 80} height={10} rx={4} fill="#3a2a1e" opacity={0.8} />)}
      {Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${900 + i * 140} ${720 + (i % 2) * 40}) scale(0.06)`}><TriTop t={t} oars={false} /></g>)}
    </Svg>
  </AbsoluteFill>
);

/** losses: Greeks ~40 vs Persians 200+ (Diodorus) / an estimate, but the winner is clear */
const Losses9: Tpl = ({ t, d, p }) => {
  const est = p.mode === "est";
  const bars: [string, number, string][] = [["GREEKS", 40, "#2f6fb0"], ["PERSIANS", 200, RED]];
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={W} height={H} fill="#f2ead8" />
        {bars.map(([lab, v, c], i) => {
          const k = est ? 1 : ease((t - 4 - i * 10) / 20);
          return <g key={lab} transform={`translate(300 ${400 + i * 240})`}>
            <Txt x={0} y={-30} s={50} a="start">{lab}</Txt>
            <rect x={0} y={0} width={(v / 200) * 1100 * k} height={110} rx={12} fill={c} {...O(6)} />
            <Txt x={(v / 200) * 1100 * k + 30} y={74} s={64} a="start">{k > 0.95 ? (i === 0 ? "~40" : "200+") : ""}</Txt>
            {i === 1 && <Txt x={(v / 200) * 1100 * k + 30} y={140} s={30} a="start" c="#6a4a2a" o={k > 0.95 ? 1 : 0}>+ CAPTURED SHIPS</Txt>}
          </g>;
        })}
        <Txt x={300} y={900} s={34} a="start" c="#6a4a2a">DIODORUS SICULUS 11.19</Txt>
        {est && <g transform={`translate(1640 250) rotate(-6) scale(${pop(t, 4)})`}><rect x={-200} y={-56} width={400} height={112} rx={12} fill="none" stroke={RED} strokeWidth={12} /><Txt x={0} y={20} s={56} c={RED}>ESTIMATE</Txt></g>}
        {est && <g transform={`translate(1720 420) scale(${pop(t, d * 0.5)})`}><circle r={130} fill="#3f9a4f" {...O(8)} /><path d="M-90 30 Q -100 -60 -20 -100 M90 30 Q 100 -60 20 -100" stroke="#e0b13a" strokeWidth={14} fill="none" /><Txt x={0} y={20} s={44} c="#fff">GREEKS</Txt></g>}
      </Svg>
    </AbsoluteFill>
  );
};

export const TEMPLATES9C: Record<string, Tpl> = {
  dawn9: Dawn9, throne9: Throne9, jam9: Jam9, wind9: Wind9, chaos9: Chaos9, ramming9: Ramming9, wreck9: Wreck9, artemisia9: Artemisia9, dusk9: Dusk9, losses9: Losses9,
};
export const _u9c = [SP, INK];
