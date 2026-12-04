// The Ship Guy: Salamis REMAKE, Part 4 in look v2: what it changed + back to the silver.
// Rules as before: individual characters, cinematic depth, no gore, no props over faces (theatre masks are held, never worn).
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H } from "./art";
import { IDLE } from "./guy";
import { Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor } from "./templates3";
import { rnd } from "./templates5";
import { O, ease } from "./templates7";
import { greekLook, Look } from "./looks";
import { BackOf, Blur, Dust, Golden, Haze, Hoplon, Rays } from "./styletest";
import { Grade, Push, Sea, Ship, THEM } from "./templates10";

const AESCH: Look = { hair: "receding", hairC: "#6a625a", beard: "full", beardC: "#6a625a", age: 2, brows: "thick", nose: "big", tunicC: "#e8e0cc", cloakC: "#5a6a4a", scar: true };

/** Plataea, 479 BC: fight = a Greek shield wall advancing through the dust; over = the dust settles, the men lower their spears */
const Phalanx10: Tpl = ({ t, p }) => {
  const over = p.mode === "over";
  const step = over ? 0 : Math.sin(t * 0.18);
  const shieldC = ["#b8432f", "#2f6fb0", "#2a2420", "#4f8a5b", "#d9a441", "#8a5aa8", "#b8432f"];
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="ph10" sd={4} /><Blur id="ph10d" sd={18} />
        <Push t={t} k={0.0006} cy={520}>
          <Golden hz={620} />
          <path d="M0 620 Q 960 580 1920 630 L 1920 1080 L 0 1080 Z" fill="#b8a07a" />
          <g filter="url(#ph10)">{Array.from({ length: 26 }).map((_, i) => <g key={i} transform={`translate(${60 + i * 72} ${640})`}><line x1={0} y1={-90} x2={over ? 0 : 6} y2={0} stroke="#4a3a2a" strokeWidth={3} /><rect x={-10} y={-40} width={20} height={36} fill={["#6a4a8a", "#4a5a7a"][i % 2]} /></g>)}</g>
          {!over && <g filter="url(#ph10d)">{Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={(i * 260 + t * 2) % 2100 - 90} cy={700 + (i % 3) * 30} r={120} fill="#d8c8a0" opacity={0.45} />)}</g>}
          <Haze y={660} o={0.35} />
        </Push>
        {/* the front rank: helmets, spears, round shields overlapping */}
        {Array.from({ length: 7 }).map((_, i) => {
          const x = 180 + i * 260, y = 1180 + (i % 2) * 20 + step * 6;
          return <g key={i}>
            <line x1={x + 70} y1={y - 120} x2={x + (over ? 60 : 200)} y2={y - (over ? 760 : 620)} stroke="#6a4a2a" strokeWidth={9} />
            <Actor a="talk" t={t + i * 5} x={x} y={y} s={0.95} id={`ph${i}`} outfit="greek"
              over={{ look: { ...greekLook(500 + i, { helmet: true }), helmet: i % 3 === 0 ? "corinthian" : i % 3 === 1 ? "attic" : "pilos" }, shadow: false, face: over ? { eyes: "half", brows: "none", mouth: "smile" } : { eyes: "dot", brows: "angry", mouth: "teeth" }, pose: { ...IDLE, armL: [40, 60], armR: [60, 40], lean: over ? 0 : -4 } }} />
            <Hoplon x={x - 30} y={y - 260} s={1.15} c={shieldC[i]} emblem={i % 4} />
          </g>;
        })}
        <Dust t={t} n={over ? 20 : 60} />
        <Grade id={`ph${over ? 1 : 0}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the theatre of Dionysus, 472 BC: play = from the back rows, the audience on stone seats, actors on stage holding masks;
 * vet = Aeschylus himself, an old soldier, close up in the stands */
const Theater10: Tpl = ({ t, p, w }) => {
  const vet = p.mode === "vet";
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="tt10" sd={vet ? 8 : 3} />
        <Push t={t} k={0.0006} cy={460}>
          <g filter={vet ? "url(#tt10)" : undefined}>
            <Golden hz={520} />
            {/* the stage building and the orchestra */}
            <rect x={620} y={360} width={680} height={200} fill="#e8dcc0" {...O(5)} />
            {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={660 + i * 110} y={380} width={26} height={180} fill="#f4efe2" {...O(3)} />)}
            <rect x={900} y={440} width={120} height={120} fill="#5a3a22" {...O(4)} />
            <ellipse cx={960} cy={640} rx={420} ry={90} fill="#d8c8a0" {...O(5)} />
            {/* actors holding masks (never wearing them over their faces) */}
            {[[820, 0.42, 600], [960, 0.45, 601], [1100, 0.42, 602]].map(([x, s, sd], i) => (
              <g key={i}>
                <Actor a="talk" t={t + i * 9} x={x} y={660} s={s} id={`ac${i}`} outfit="king" over={{ look: { ...greekLook(sd), tunicC: "#6a4a8a" }, shadow: false, face: { eyes: "dot", brows: "worried", mouth: "o" }, pose: { ...IDLE, armR: [120 + Math.sin(t * 0.2 + i) * 15, 20] }, hat: { dx: 0, dy: -40000, rot: 0 } }} />
                <g transform={`translate(${x + 70} ${480 + Math.sin(t * 0.2 + i) * 6})`}><ellipse rx={26} ry={34} fill="#f4efe2" {...O(4)} /><path d="M-12 -6 h8 M4 -6 h8 M-10 14 q 10 -10 20 0" stroke={INK} strokeWidth={4} fill="none" /></g>
              </g>
            ))}
            {/* rows of stone seats rising toward us, full of people seen from behind */}
            {Array.from({ length: 5 }).map((_, r) => <path key={r} d={`M${-100 - r * 80} ${720 + r * 80} Q 960 ${640 + r * 90} ${2020 + r * 80} ${720 + r * 80}`} stroke="#c9bfa8" strokeWidth={40} fill="none" />)}
            {Array.from({ length: 34 }).map((_, i) => { const r = i % 4, k = Math.floor(i / 4); const x = 80 + k * 210 + (r % 2) * 100, y = 860 + r * 80 - Math.sin((x / 1920) * Math.PI) * 60; return <BackOf key={i} x={x} y={y + 120} s={0.3 + r * 0.1} hairC={["#2a1a14", "#5a3a22", "#8a5a2a", "#b8b0a8"][i % 4]} lean={Math.sin(t * 0.04 + i) * 2} bald={i % 9 === 0} tunic={["#d8c29a", "#a8b8c8", "#c9c3b0", "#9ab08a", "#b8432f"][i % 5]} />; })}
          </g>
        </Push>
        {vet && <Actor a="talk" t={t} x={900} y={1460} s={1.9} id="aesch" outfit="greek" w={w}
          over={{ look: AESCH, shadow: false, rot: Math.sin(t * 0.05) * 1.2, face: { eyes: "half", brows: "one", mouth: "flat", lookX: 0.6 }, pose: { ...IDLE, armL: [30, -120], armR: [30, -120] } }} />}
        <Dust t={t} n={22} />
        <Grade id={`tt${vet ? 1 : 0}`} warm={0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the Piraeus: Athens' harbour packed with triremes, long ship-sheds on the shore, a new ship being launched */
const Piraeus10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="pr10" sd={2.5} />
      <Push t={t} k={0.0005} cy={560}>
        <Golden hz={480} />
        <Sea hz={480} t={t} />
        {/* ship-sheds: long roofs down to the water */}
        <g filter="url(#pr10)">{Array.from({ length: 12 }).map((_, i) => <g key={i}><path d={`M${80 + i * 150} 480 L ${160 + i * 150} 430 L ${240 + i * 150} 480 Z`} fill="#c9b08a" {...O(3)} /><rect x={86 + i * 150} y={480} width={148} height={30} fill="#3a2a20" opacity={0.5} /></g>)}</g>
        {Array.from({ length: 16 }).map((_, i) => { const row = i % 4; return <Ship key={i} x={((i * 263) % 1900) + 40} y={560 + row * 70} s={0.14 + row * 0.07} t={t + i * 4} oars={row > 1 ? 0.8 : 0} />; })}
        <path d="M0 960 Q 960 920 1920 960 L 1920 1080 L 0 1080 Z" fill="#a8946a" />
      </Push>
      <Rays x={1400} y={300} />
      <Dust t={t} n={18} />
      <Grade id="pr10" warm={0.05} />
    </Svg>
  </AbsoluteFill>
);

/** the Parthenon: build = scaffolding, workers hauling a column drum up with a crane; gold = finished, gleaming at sunrise,
 * people climbing the steps */
const Parth10: Tpl = ({ t, p }) => {
  const gold = p.mode === "gold";
  const lift = (t * 1.2) % 160;
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="pt10" sd={4} />
        <Push t={t} k={0.0005} cy={460}>
          <Golden hz={700} />
          <g filter="url(#pt10)"><path d="M0 700 Q 400 640 960 660 Q 1500 640 1920 700 L 1920 1080 L 0 1080 Z" fill="#b8a07a" /></g>
          <path d="M200 1080 Q 400 700 960 680 Q 1520 700 1720 1080 Z" fill="#a88a64" {...O(6)} />
          <g transform="translate(960 640)">
            <rect x={-440} y={-10} width={880} height={40} fill="#f4efe2" {...O(5)} />
            <rect x={-420} y={-40} width={840} height={30} fill="#efe6d2" {...O(4)} />
            {Array.from({ length: 12 }).map((_, i) => { const built = gold || i < 8; const h = built ? 300 : 120 + (i % 3) * 40; return <rect key={i} x={-400 + i * 70} y={-40 - h} width={36} height={h} fill="#f4efe2" {...O(4)} />; })}
            {gold ? <g><rect x={-430} y={-360} width={860} height={30} fill="#efe6d2" {...O(4)} /><path d="M-440 -360 L 440 -360 L 0 -450 Z" fill="#efe6d2" {...O(5)} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-380 + i * 170} y={-326} width={90} height={22} fill="#2f6fb0" opacity={0.7} />)}</g>
              : <g>{/* scaffolding + a crane lifting a drum */}
                {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={200 + i * 40} y1={-40} x2={200 + i * 40} y2={-420} stroke="#8a6a3a" strokeWidth={6} />)}
                {Array.from({ length: 4 }).map((_, i) => <line key={`h${i}`} x1={190} y1={-100 - i * 90} x2={370} y2={-100 - i * 90} stroke="#8a6a3a" strokeWidth={5} />)}
                <line x1={320} y1={-40} x2={120} y2={-520} stroke="#6a4a2a" strokeWidth={12} />
                <line x1={130} y1={-500} x2={130} y2={-60 - lift} stroke="#3a2a1a" strokeWidth={3} />
                <ellipse cx={130} cy={-40 - lift} rx={30} ry={14} fill="#f4efe2" {...O(3)} /><rect x={100} y={-40 - lift} width={60} height={40} fill="#f4efe2" {...O(3)} />
              </g>}
          </g>
          {gold && <Rays x={1500} y={260} />}
        </Push>
        {[[460, 1140, 0.7, 700], [700, 1180, 0.8, 701], [1300, 1160, 0.75, 702], [1540, 1120, 0.6, 703]].map(([x, y, s, sd], i) => (
          <Actor key={i} a="talk" t={t + i * 9} x={x} y={y} s={s} id={`pw${i}`} outfit={gold ? "greek" : "rower"}
            over={{ look: { ...greekLook(sd), cloakC: gold ? greekLook(sd).cloakC : "none" }, shadow: false, flip: i > 1, face: gold ? { eyes: "dot", brows: "up", mouth: "smile", lookX: i > 1 ? -0.5 : 0.5, lookY: -0.5 } : { eyes: "half", brows: "angry", mouth: "teeth" },
              pose: gold ? IDLE : { ...IDLE, lean: i > 1 ? 14 : -14, armL: [150, 0], armR: [150, 0] } }} />
        ))}
        {!gold && [460, 700].map((x, i) => <line key={i} x1={x} y1={1180 - 0.75 * 560} x2={1090} y2={600 - 20} stroke="#3a2a1a" strokeWidth={3} />)}
        <Dust t={t} n={26} />
        <Grade id={`pt${gold ? 1 : 0}`} warm={gold ? 0.07 : 0.05} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the wooden wall: at sunrise, from the beach of Salamis, the Greek ships in one long line across the strait */
const Wall10: Tpl = ({ t, d }) => {
  const k = ease(t / (d * 0.7));
  return (
    <AbsoluteFill>
      <Svg>
        <Blur id="wl10" sd={1.5} />
        <Push t={t} k={0.0005}>
          <Golden hz={540} />
          <Sea hz={540} t={t} />
          <path d="M1200 540 Q 1500 440 1920 470 L 1920 560 Z" fill="#8a7a5a" />
          <g filter="url(#wl10)">{Array.from({ length: 16 }).map((_, i) => { const on = k * 16 > i; return on ? <Ship key={i} x={60 + i * 118} y={620 - i * 2} s={0.2} t={t + i * 3} /> : null; })}</g>
          {Array.from({ length: 7 }).map((_, i) => <Ship key={`n${i}`} x={180 + i * 270} y={760 + (i % 2) * 24} s={0.34} t={t + i * 5} />)}
          <Haze y={560} o={0.3} />
        </Push>
        <Rays x={1400} y={360} />
        <Dust t={t} n={20} />
        <Grade id="wl10" warm={0.06} />
      </Svg>
    </AbsoluteFill>
  );
};

/** the last image: Themistocles from behind on the clifftop at sunset, the fleet of Athens below him */
const End10: Tpl = ({ t }) => (
  <AbsoluteFill>
    <Svg>
      <Blur id="ed10" sd={2} />
      <defs><linearGradient id="ed-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a5a" /><stop offset="0.6" stopColor="#d8885a" /><stop offset="1" stopColor="#f4c080" /></linearGradient></defs>
      <Push t={t} k={0.0004} cy={600}>
        <rect width={W} height={H} fill="url(#ed-sky)" />
        <circle cx={1300} cy={560} r={70} fill="#ffe0a8" />
        <rect x={0} y={600} width={W} height={480} fill="#4a5a7a" />
        {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={1300 - 40 - i * 6} y={612 + i * 24} width={80 + i * 12} height={4} fill="#ffe0a8" opacity={0.5 - i * 0.03} />)}
        <g filter="url(#ed10)">{Array.from({ length: 12 }).map((_, i) => <Ship key={i} x={500 + (i % 6) * 220 + Math.floor(i / 6) * 90} y={660 + Math.floor(i / 6) * 50} s={0.12 + Math.floor(i / 6) * 0.04} t={t + i * 3} crew={false} />)}</g>
      </Push>
      {/* the cliff and the man */}
      <path d="M0 760 Q 300 700 620 740 Q 760 760 820 1080 L 0 1080 Z" fill="#2a2420" />
      <BackOf x={440} y={940} s={1.05} hairC="#2a1a14" lean={Math.sin(t * 0.03) * 1} tunic="#a8432f" />
      <path d={`M380 790 Q 300 ${880 + Math.sin(t * 0.12) * 10} ${280 - Math.sin(t * 0.15) * 14} 980 L 380 990 Z`} fill="#8a2a20" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Grade id="ed10" warm={0.03} v={0.6} />
    </Svg>
  </AbsoluteFill>
);

export const TEMPLATES10D: Record<string, Tpl> = { phalanx10: Phalanx10, theater10: Theater10, piraeus10: Piraeus10, parth10: Parth10, wall10: Wall10, end10: End10 };
export const _u10d = [THEM, rnd, Haze, Sea];
