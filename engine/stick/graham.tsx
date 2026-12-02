// Stickbelievable Short #4: Bette Nesmith Graham and Liquid Paper (vertical 1080x1920).
// Owner 2026-12-03: better objects (props.tsx), richer expressions (char.tsx v4: laugh/wink/scared/furious/starry, blinks,
// sweat/blush/vein/steam/tears/sparkle, talking mouths), more close-ups and actions (every shot cuts between a wide,
// a close-up of the hands/object and a face reaction), and a seamless loop: shot 15 ends on the exact first frame of shot 1
// while the narration runs straight on ("...at a bank in Dallas, / a secretary signed a letter...").
import React from "react";
import { Bulb, INK, Kit, PAPER, Pose, shadeOf, Stick } from "./char";
import { Bokeh, Depth, Glow, LIGHT, Light, Rays, Sky } from "./cine";
import { Toon } from "./coover";
import { cl, ez, O, P, popS, rnd, SH, SW, T, walkP } from "./morgan";
import { Blender, Bottle, Box, Calendar, CapBrush, Cheque, Clock, Conveyor, Crumple, Desk, Hand, HangBulb, MONO, PaintBrush, Sheet, Typewriter, TypeT, Bin } from "./props";

type ShotFn = React.FC<{ t: number; d: number }>;
const RED = "#D7263D", GOLD = "#D9B44A", TEAL = "#2F7F86";
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
const typed = (s: string, k: number) => s.slice(0, Math.floor(s.length * cl(k)));
// which sub-shot (cut) we are in: cuts = start fractions after the first
const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };

// ---------- cast ----------
const BETTE: Kit = { hair: "curls", hairC: "#7A4A2A", dress: TEAL, shirt: TEAL, lips: true, lashes: true, pearls: true };
const BETTE_K: Kit = { ...BETTE, apron: "#F1E3C8" };
const BETTE_75: Kit = { ...BETTE, dress: "#3B3F6B", shirt: "#3B3F6B" };
const BOSS: Kit = { hair: "side", hairC: "#9A9A9A", glasses: true, stache: true, shirt: "#4A4F57", coat: "suit", tie: "#9E2A2B" };
const SECS: Kit[] = [
  { hair: "bun", hairC: "#D9B44A", dress: "#C05A6A", shirt: "#C05A6A", lips: true, lashes: true },
  { hair: "curls", hairC: "#2A1E18", dress: "#7A6AA8", shirt: "#7A6AA8", lips: true, lashes: true, glasses: true, skin: "#C99A6E" },
  { hair: "bun", hairC: "#8A4A2A", dress: "#D9A441", shirt: "#D9A441", lips: true, lashes: true },
  { hair: "curls", hairC: "#BDB6A6", dress: "#5E8C5A", shirt: "#5E8C5A", lips: true, lashes: true, glasses: true },
  { hair: "bun", hairC: "#2A1E18", dress: "#3F6FA8", shirt: "#3F6FA8", lips: true, lashes: true, skin: "#8E6244" },
];
const MIKE: Kit = { hair: "crew", hairC: "#7A4A2A", shirt: "#C94A3A", stripes: true };
const FRIEND1: Kit = { hair: "side", hairC: "#D9B44A", shirt: "#3F6FA8" };
const FRIEND2: Kit = { hair: "crew", hairC: "#2A1E18", shirt: "#5E8C5A", skin: "#A06F4C" };
const EXEC: Kit = { hair: "side", hairC: "#8A8A8A", glasses: true, shirt: "#2F3540", coat: "suit", tie: "#3F6FA8" };
const SIT: Partial<Pose> = { hipY: -80, legL: [86, -86], legR: [94, -94] };
const TYPE = (t: number, sp = 1): Partial<Pose> => ({ armR: [66 + Math.sin(t * 1.3 * sp) * 9, 34], armL: [60 + Math.cos(t * 1.3 * sp) * 9, 40] });

// ---------- sets ----------
// 1950s bank office: panelled wall, venetian-blind window, frosted door
const Office: React.FC<{ t: number; win?: number; door?: number; floor?: number }> = ({ t, win = 640, door = 90, floor = 1640 }) => (
  <g>
    <rect x={-300} y={-300} width={SW + 600} height={1500} fill="#CDB896" />
    {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={-300 + i * 120} y={-300} width={40} height={1500} fill="#C2AC88" opacity={0.5} />)}
    <rect x={-300} y={1130} width={SW + 600} height={floor - 1130} fill="#6E4A30" />
    <rect x={-300} y={1120} width={SW + 600} height={24} fill="#5A3C26" {...O(4)} />
    {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-260 + i * 240} y={1180} width={200} height={floor - 1240} fill="none" stroke="#5A3C26" strokeWidth={6} />)}
    <rect x={-300} y={floor} width={SW + 600} height={600} fill="#4A3324" />
    {/* window with blinds */}
    <rect x={win - 20} y={540} width={420} height={540} fill="#7A5236" {...O(5)} />
    <rect x={win} y={560} width={380} height={500} fill="#BFD8E8" />
    {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={win} y={566 + i * 31} width={380} height={18} fill="#EFE7D2" stroke="#BCA98A" strokeWidth={2} />)}
    <rect x={win + 186} y={560} width={8} height={500} fill="#BCA98A" />
    {/* frosted door */}
    {door > -200 && <g><rect x={door - 20} y={500} width={320} height={640} fill="#7A5236" {...O(5)} />
      <rect x={door} y={520} width={280} height={330} fill="#DCE5E8" opacity={0.9} />
      <T x={door + 140} y={640} size={34} w={900} color={GOLD}>PRESIDENT</T>
      <rect x={door} y={860} width={280} height={270} fill="#8A6040" {...O(4)} /><circle cx={door + 250} cy={900} r={12} fill={GOLD} {...O(3)} /></g>}
  </g>
);
const Chair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-110} width={150} height={22} rx={8} fill="#3A2A1E" {...O(4)} />
    <rect x={-80} y={-300} width={26} height={200} rx={10} fill="#3A2A1E" {...O(4)} />
    <path d="M0 -90 V -10 M-50 0 L 50 0" stroke="#22252A" strokeWidth={12} strokeLinecap="round" />
  </g>
);
// Bette at her desk, side view (she faces right). typing = arms bounce
const AtDesk: React.FC<{ t: number; x: number; y: number; s: number; expr?: any; fx?: any[]; typing?: boolean; paper?: React.ReactNode; look?: number; armR?: [number, number]; armL?: [number, number]; hold?: React.ReactNode; holdL?: React.ReactNode; id: string; kit?: Kit; car?: number; extra?: React.ReactNode }> =
  ({ t, x, y, s, expr = "determined", fx, typing = true, paper, look, armR, armL, hold, holdL, id, kit = BETTE, car = 0, extra }) => {
  const tp = typing ? TYPE(t) : {};
  return (
    <g>
      <Chair x={x - 10 * s} y={y} s={s} />
      <Stick trait="none" pose={P({ ...SIT, lean: 8, tilt: 6, ...tp, ...(armR ? { armR } : {}), ...(armL ? { armL } : {}) })} expr={expr} fx={fx} id={id} x={x} y={y} s={s} t={t} kit={kit} look={look} hold={hold} holdL={holdL} />
      <Desk x={x + 90 * s} y={y - 150 * s} w={620 * s} h={150 * s + 200} id={`${id}d`} />
      <Typewriter x={x + 250 * s} y={y - 150 * s} s={0.42 * s} id={`${id}t`} press={typing ? Math.floor(t / 2) % 40 : -1} car={car} strike={typing ? (t % 3) / 3 : 0} paper={paper} />
      {extra}
    </g>
  );
};
const Partition: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-300} y={y} width={SW + 600} height={SH - y + 300} fill="#7A5236" />
    <rect x={-300} y={y - 220} width={SW + 600} height={220} fill="#DCE5E8" opacity={0.75} />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-300 + i * 300} y={y - 230} width={18} height={SH} fill="#5A3C26" {...O(4)} />)}
    <rect x={-300} y={y - 236} width={SW + 600} height={20} fill="#5A3C26" {...O(4)} />
    <rect x={-300} y={y - 10} width={SW + 600} height={24} fill="#5A3C26" {...O(4)} />
  </g>
);
const Burst: React.FC<{ x: number; y: number; s: number; text: string; size?: number; fill?: string; color?: string; rot?: number }> = ({ x, y, s, text, size = 120, fill = "#FFD23F", color = RED, rot = -6 }) => {
  const pts = Array.from({ length: 24 }).map((_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 190 : 290; return `${Math.cos(a) * r * 1.3} ${Math.sin(a) * r * 0.75}`; });
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={s > 0 ? 1 : 0}>
    <path d={`M${pts.join(" L")} Z`} fill={fill} {...O(8)} />
    <T x={0} y={size * 0.36} size={size} w={900} color={color} outline>{text}</T>
  </g>;
};
const Stamp: React.FC<{ x: number; y: number; s: number; text: string; rot?: number; color?: string; w?: number; size?: number }> = ({ x, y, s, text, rot = -10, color = RED, w = 620, size = 110 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={s > 0 ? 0.94 : 0}>
    <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.7} rx={16} fill="none" stroke={color} strokeWidth={16} />
    <T x={0} y={size * 0.36} size={size} color={color} w={900}>{text}</T>
  </g>
);
const Bubble: React.FC<{ x: number; y: number; s: number; text: string; size?: number; tail?: [number, number] }> = ({ x, y, s, text, size = 52, tail = [-60, 90] }) => {
  const w = text.length * size * 0.62 + 70;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={s > 0 ? 1 : 0}>
    <path d={`M${-w / 2} -50 H ${w / 2} Q ${w / 2 + 20} -50 ${w / 2 + 20} -30 V 30 Q ${w / 2 + 20} 50 ${w / 2} 50 H ${tail[0] + 40} L ${tail[0]} ${tail[1]} L ${tail[0] + 10} 50 H ${-w / 2} Q ${-w / 2 - 20} 50 ${-w / 2 - 20} 30 V -30 Q ${-w / 2 - 20} -50 ${-w / 2} -50 Z`} fill="#FBF8F1" {...O(6)} />
    <T x={0} y={size * 0.36} size={size} w={900} color={INK}>{text}</T>
  </g>;
};
const Tag: React.FC<{ x: number; y: number; k: number; text: string; size?: number }> = ({ x, y, k, text, size = 46 }) => (
  <g opacity={k} transform={`translate(${x} ${y})`}>
    <rect x={0} y={-size * 1.05} width={Math.max(1, text.length * size * 0.66 * k + 40)} height={size * 1.5} fill={INK} opacity={0.82} />
    <text x={20} y={0} fontFamily={MONO} fontWeight={700} fontSize={size} fill="#F6E7B8">{typed(text, k * 1.2)}</text>
  </g>
);
// the letter that got her fired
const LETTER = ["TEXAS BANK AND TRUST", "Dallas, Texas", "", "Dear Sir,", "Thank you for your letter.", "", "Sincerely,"];
const SIGN = "THE MISTAKE OUT COMPANY";

// ---------- shots ----------
// 1 (hook): ECU the signature being typed -> the boss reads it, furious -> FIRED! -> Bette shocked. Frame 0 = loop target.
const G1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.5, 0.88]);
  if (c === 0) {
    const kT = cl((u - 0.04) / 0.36), n = Math.floor(SIGN.length * kT), typing = kT > 0 && kT < 1;
    const paper = <Sheet x={0} y={-226} w={460} h={560} size={22} y0={52} lines={[...LETTER, typed(SIGN, kT) + (Math.floor(t / 8) % 2 || typing ? "_" : "")]} />;
    return (
      <g>
        <Sky l="interior" id="g1s" />
        <Depth id="g1b" z={2.2} haze={LIGHT.interior.haze}><Office t={t} /></Depth>
        <Glow id="g1g" x={860} y={900} r={520} color="#FFC98A" op={0.45} />
        <Typewriter x={560} y={2060} s={2.1} id="g1t" press={typing ? (n * 7) % 40 : -1} car={30 - n * 3} strike={typing ? (t % 3) / 3 : 0} paper={paper} />
        <Depth id="g1h" z={-1.4}>
          <Hand x={300} y={1900 + (typing ? Math.abs(Math.sin(t * 0.9)) * -40 : 0)} rot={-62} s={1.5} grip="point" arm={500} />
          <Hand x={820} y={1900 + (typing ? Math.abs(Math.cos(t * 0.9)) * -40 : 0)} rot={-118} s={1.5} grip="point" arm={500} />
        </Depth>
      </g>
    );
  }
  if (c === 1) {
    const v = (u - 0.5) / 0.38, mad = v > 0.45;
    return (
      <g>
        <Sky l="interior" id="g1s2" />
        <Depth id="g1o" z={2.4} haze={LIGHT.interior.haze}><Office t={t} door={-400} win={120} /></Depth>
        <Glow id="g1g2" x={300} y={700} r={600} color="#FFC98A" op={0.4} />
        <Stick trait="none" pose={P({ lean: mad ? 10 : 0, tilt: mad ? 8 : -8, armR: [mad ? 125 : 100, mad ? 15 : 10], armL: [40, 70] })} expr={mad ? "furious" : "angry"} fx={mad ? ["vein", "steam"] : []}
          talk={mad ? Math.abs(Math.sin(t * 0.8)) : 0} id="g1b" x={430} y={2350} s={2.7} t={t} kit={BOSS} look={mad ? 4 : 2}
          hold={<Sheet x={40} y={60} w={120} h={150} size={8} y0={22} lead={1.6} rot={-12} lines={["TEXAS BANK", "", "Dear Sir,", "", "Sincerely,", "THE MISTAKE", "OUT COMPANY"]} />} />
        <Burst x={560} y={830} s={popS(t, d * 0.69)} text="FIRED!" />
      </g>
    );
  }
  return (
    <g>
      <Sky l="interior" id="g1s3" />
      <Depth id="g1o3" z={2.4} haze={LIGHT.interior.haze}><Office t={t} door={600} /></Depth>
      <Stick trait="none" pose={P({ lean: -8, tilt: -10, armR: [150, 20], armL: [-150, -20] })} expr="scared" fx={["sweat"]} id="g1be" x={520} y={2330} s={2.6} t={t} kit={BETTE} look={-2} />
    </g>
  );
};
// 2: ECU the signature circled in red -> Bette, busted, shows the little bottle
const G2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.5]);
  if (c === 0) {
    const ring = kk(u, 0.12, 0.34);
    return (
      <g>
        <Sky l="interior" id="g2s" />
        <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#5E4230" />
        <Glow id="g2g" x={540} y={1200} r={800} color="#FFD08A" op={0.35} />
        <Sheet x={560} y={2150} w={1000} h={1500} size={46} y0={120} lead={1.55} rot={-4} lines={[...LETTER.slice(3), SIGN]} />
        <g transform="rotate(-4 560 2150)">
          <ellipse cx={420} cy={1040} rx={400} ry={62} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-2 420 1040)" />
          <g opacity={kk(u, 0.34, 0.4)}><T x={860} y={930} size={110} w={900} color={RED} rot={8}>?!</T></g>
        </g>
      </g>
    );
  }
  const v = (u - 0.5) / 0.5, show = kk(v, 0.25, 0.45);
  return (
    <g>
      <Sky l="interior" id="g2s2" />
      <Depth id="g2o" z={2.4} haze={LIGHT.interior.haze}><Office t={t} door={500} win={-120} /></Depth>
      <Glow id="g2g2" x={760} y={1000} r={500} color="#FFE0A8" op={0.35 * show} />
      <Stick trait="none" pose={P({ lean: -4, tilt: 6, armR: [lerp(20, 110, show), lerp(20, 20, show)], armL: [-20, 40] })} expr={v < 0.3 ? "worried" : v < 0.75 ? "smug" : "wink"} fx={v < 0.3 ? ["sweat", "blush"] : ["sparkle"]}
        id="g2b" x={420} y={2400} s={2.6} t={t} kit={BETTE} look={v < 0.3 ? -3 : 5}
        hold={<Bottle x={20} y={60} s={1.0} id="g2bt" label="MISTAKE OUT" />} />
    </g>
  );
};
// 3: REWIND -> the 1951 bank office, Bette typing, photo of her son, "DALLAS 1951"
const G3: ShotFn = ({ t, d }) => {
  const u = t / d, rw = u < 0.2;
  const scene = (
    <g>
      <Sky l="interior" id="g3s" />
      <Depth id="g3b" z={1.6} haze={LIGHT.interior.haze}>
        <Office t={t} win={660} />
        {[0, 1].map((i) => <Stick key={i} trait="none" pose={P({ ...SIT, lean: 8, ...TYPE(t + i * 7) })} expr="calm" id={`g3o${i}`} x={170 + i * 300} y={1430} s={0.6} t={t} kit={SECS[i + 1]} />)}
      </Depth>
      <Rays id="g3r" x={850} y={600} angle={30} spread={22} len={1400} color="#FFE7B8" op={0.3} />
      <AtDesk t={t} x={300} y={1720} s={1.35} id="g3a" expr="determined" />
      {/* photo of her son on the desk */}
      <g transform="translate(940 1460) rotate(6)"><rect x={-70} y={-110} width={140} height={160} rx={6} fill={GOLD} {...O(5)} /><rect x={-54} y={-94} width={108} height={128} fill="#E9E2CF" />
        <Stick trait="none" pose={P({ armR: [150, 10], armL: [-30, 20] })} expr="happy" id="g3k" x={0} y={30} s={0.27} t={0} kit={MIKE} shadow={false} blinks={false} /></g>
      <Tag x={60} y={760} k={kk(u, 0.3, 0.5)} text="DALLAS · 1951" />
      <g opacity={kk(u, 0.62, 0.7)}><path d="M940 1330 Q 960 1240 1000 1220" fill="none" stroke="#F6E7B8" strokeWidth={6} /><T x={960} y={1200} size={36} w={900} color="#F6E7B8" outline>HER SON</T></g>
    </g>
  );
  if (!rw) return scene;
  // VHS rewind: sliced, shifted, tinted, with the REWIND label
  const j = (i: number) => Math.sin(t * 3.1 + i * 1.7) * 60 + (i % 3 === 0 ? -120 : 0);
  return (
    <g>
      <defs>{Array.from({ length: 8 }).map((_, i) => <clipPath key={i} id={`g3c${i}`}><rect x={-300} y={i * 240} width={SW + 600} height={240} /></clipPath>)}</defs>
      {Array.from({ length: 8 }).map((_, i) => <g key={i} clipPath={`url(#g3c${i})`} transform={`translate(${j(i)} 0)`}>{scene}</g>)}
      <rect width={SW} height={SH} fill="#3A5BFF" opacity={0.16} style={{ mixBlendMode: "screen" }} />
      {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={0} y={i * 48} width={SW} height={6} fill="#000" opacity={0.18} />)}
      <rect x={0} y={((t * 90) % SH)} width={SW} height={60} fill="#ffffff" opacity={0.25} />
      <text x={80} y={330} fontFamily={MONO} fontWeight={700} fontSize={90} fill="#ffffff" stroke={INK} strokeWidth={8} paintOrder="stroke fill">◀◀ REWIND</text>
    </g>
  );
};
// 4: low-angle ECU keys hammering -> "Dear Sirr," typo -> eraser smears it -> rack focus to her horrified face
const G4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.32, 0.55]);
  if (c === 0) {
    return (
      <g>
        <Sky l="interior" id="g4s" />
        <Depth id="g4b" z={2.4} haze={LIGHT.interior.haze}><Office t={t} /></Depth>
        <Glow id="g4g" x={540} y={1100} r={700} color="#FFD08A" op={0.3} />
        <Typewriter x={540} y={1960} s={2.6} id="g4t" press={Math.floor(t / 2) * 13 % 40} car={-((t * 6) % 300)} strike={(t % 2) / 2} />
        {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI - Math.PI, r0 = 520 + ((t * 40 + i * 70) % 400); return <path key={i} d={`M${540 + Math.cos(a) * r0} ${1500 + Math.sin(a) * r0 * 0.6} l ${Math.cos(a) * 120} ${Math.sin(a) * 72}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />; })}
        <Hand x={250} y={2000 - Math.abs(Math.sin(t * 1.4)) * 70} rot={-58} s={1.6} grip="point" arm={600} />
        <Hand x={830} y={2000 - Math.abs(Math.cos(t * 1.4)) * 70} rot={-122} s={1.6} grip="point" arm={600} />
      </g>
    );
  }
  const typo = <tspan><tspan>Dear Sir</tspan><tspan fill={RED}>r</tspan><tspan>,</tspan></tspan>;
  if (c === 1) {
    const v = (u - 0.32) / 0.23;
    return (
      <g>
        <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#5E4230" />
        <Glow id="g4g2" x={540} y={1200} r={800} color="#FFD08A" op={0.35} />
        <Sheet x={540} y={2200} w={1100} h={1600} size={64} y0={160} lead={1.5} lines={["TEXAS BANK AND TRUST", "", <TypeT key="x" x={0} y={0} size={64}>{typo}</TypeT>]} />
        <circle cx={356} cy={930} r={62} fill="none" stroke={RED} strokeWidth={9} opacity={kk(v, 0.3, 0.45)} />
        <g opacity={kk(v, 0.45, 0.6)}><T x={560} y={880} size={80} w={900} color={RED} rot={10}>OOPS</T></g>
      </g>
    );
  }
  const v = (u - 0.55) / 0.45, rub = Math.sin(t * 1.5) * 50, smear = kk(v, 0.05, 0.6), f = lerp(0, 1.6, kk(v, 0.68, 0.82));
  return (
    <g>
      <Sky l="interior" id="g4s3" />
      <Depth id="g4bf" z={1.6} focus={f} haze={LIGHT.interior.haze}>
        <Office t={t} door={-400} />
        <Stick trait="none" pose={P({ lean: 10, tilt: 12, armR: [40, 40], armL: [20, 40] })} expr="scared" fx={v > 0.75 ? ["sweat"] : []} id="g4be" x={300} y={1500} s={1.9} t={t} kit={BETTE} look={-2} />
      </Depth>
      <Depth id="g4p" z={0} focus={f}>
        <Sheet x={540} y={2500} w={1200} h={1300} size={64} y0={140} x0={300} lead={1.5} lines={["", <TypeT key="x" x={0} y={0} size={64}>{typo}</TypeT>]} />
        <g filter="url(#g4sm)"><defs><filter id="g4sm" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={14} /></filter></defs>
          <ellipse cx={560} cy={1410} rx={60 + 200 * smear} ry={30 + 40 * smear} fill="#3A3A40" opacity={0.15 + 0.6 * smear} /></g>
        <g transform={`translate(${600 + rub * (1 - kk(v, 0.6, 0.7))} 1400)`}>
          <Hand x={240} y={-330} rot={-150} s={1.5} grip="pinch" arm={700} />
          <g transform="rotate(30)"><rect x={-22} y={-420} width={44} height={380} rx={10} fill="#7FB07A" {...O(5)} /><path d="M-22 -420 L 0 -470 L 22 -420" fill="#E8C8A0" {...O(4)} />
            <circle cx={0} cy={-10} r={64} fill="#E7909A" {...O(6)} /><circle cx={0} cy={-10} r={20} fill="#C9CDD0" {...O(4)} /></g>
        </g>
      </Depth>
    </g>
  );
};
// 5: time-lapse frustration: clock spins, crumpled pages fly into an overflowing bin, her mood sinks to boiling
const G5: ShotFn = ({ t, d }) => {
  const u = t / d, n = 12, thrown = u * n * 1.05;
  const expr = u < 0.3 ? "determined" : u < 0.62 ? "worried" : "furious";
  const fx = u < 0.3 ? [] : u < 0.62 ? ["sweat"] : ["steam", "vein"];
  return (
    <g>
      <Sky l="interior" id="g5s" />
      <Depth id="g5b" z={1.3} haze={LIGHT.interior.haze}><Office t={t} door={-400} win={560} /></Depth>
      <Rays id="g5r" x={760} y={600} angle={10 + u * 50} spread={22} len={1500} color="#FFE7B8" op={0.32} />
      <Clock x={240} y={760} r={110} h={9 + u * 9} />
      <Bin x={930} y={1880} s={1.05} n={Math.min(14, thrown)} />
      <AtDesk t={t} x={260} y={1760} s={1.3} id="g5a" expr={expr} fx={fx as any} typing={(thrown % 1) < 0.55}
        armR={(thrown % 1) >= 0.55 ? [150 - ((thrown % 1) - 0.55) * 200, 20] : undefined}
        paper={<Sheet x={0} y={-226} w={460} h={300 + (thrown % 1) * 200} size={22} lines={["Dear Sir,", "Thank yuo"]} />} />
      {Array.from({ length: n }).map((_, i) => { const k = thrown - i - 0.55; if (k < 0 || k > 0.45) return null; const q = k / 0.45;
        return <Crumple key={i} x={lerp(560, 930, q)} y={lerp(1330, 1700, q) - Math.sin(q * Math.PI) * 360} r={30} rot={q * 400} seed={i + 3} />; })}
      {/* stack of retyped pages grows */}
      {Array.from({ length: Math.floor(u * 10) }).map((_, i) => <rect key={i} x={700} y={1490 - i * 9} width={150} height={10} fill="#FBF8F1" {...O(2.5)} transform={`rotate(${(i % 3) - 1} 775 ${1490 - i * 9})`} />)}
    </g>
  );
};
// 6: painting the bank's holiday window -> a slip -> she paints over it (ECU) -> lightbulb, starry eyes
const WindowArt: React.FC<{ slip: number; cover: number; id: string }> = ({ slip, cover, id }) => (
  <g>
    <path d="M540 640 L 580 760 L 710 760 L 606 836 L 646 960 L 540 884 L 434 960 L 474 836 L 370 760 L 500 760 Z" fill="#F6D04D" stroke="#C9952A" strokeWidth={8} strokeLinejoin="round" />
    {[[300, 1080], [780, 1080]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={70} ry={34} fill="#3F8F4A" transform={`rotate(${i ? 30 : -30} ${x} ${y})`} /><ellipse cx={x + (i ? -50 : 50)} cy={y + 10} rx={70} ry={34} fill="#3F8F4A" transform={`rotate(${i ? -30 : 30} ${x} ${y})`} />
      {[0, 1, 2].map((k) => <circle key={k} cx={x - 20 + k * 22} cy={y + 30 + (k % 2) * 10} r={16} fill={RED} />)}</g>)}
    <text x={540} y={1230} fontFamily="'Brush Script MT', cursive" fontSize={110} fill={RED} textAnchor="middle">Season's Greetings</text>
    {slip > 0 && <path d="M560 700 Q 640 760 600 830 Q 560 900 700 980" fill="none" stroke={RED} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - slip} />}
    {cover > 0 && <g><defs><clipPath id={`wc-${id}`}><rect x={500} y={660} width={260} height={360 * cover} /></clipPath></defs>
      <g clipPath={`url(#wc-${id})`}><path d="M560 700 Q 640 760 600 830 Q 560 900 700 980" fill="none" stroke="#FBF8F1" strokeWidth={40} strokeLinecap="round" />
        <path d="M540 640 L 580 760 L 710 760 L 606 836 L 646 960 L 540 884 Z" fill="#F6D04D" opacity={0.9} /></g></g>}
  </g>
);
const G6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.48, 0.76]);
  const glass = (
    <g>
      <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#22304A" />
      <Bokeh t={t} y0={500} y1={1500} n={30} />
      <rect x={-300} y={1500} width={SW + 600} height={800} fill="#151C2B" />
    </g>
  );
  if (c === 0) {
    const slip = kk(u, 0.2, 0.26), cover = kk(u, 0.36, 0.46), paintY = u < 0.2 ? Math.sin(t * 0.6) * 30 : 0;
    return (
      <g>
        <Sky l="night" id="g6s" />
        <Depth id="g6o" z={1.4} haze={LIGHT.night.haze}>{glass}</Depth>
        <WindowArt slip={slip} cover={cover} id="g6a" />
        <path d={`M-300 -300 H ${SW + 300} V ${SH + 300} H -300 Z M120 520 H 960 V 1400 H 120 Z`} fill="#6E4A30" fillRule="evenodd" />
        <path d="M120 520 H 960 V 1400 H 120 Z" fill="none" stroke="#5A3C26" strokeWidth={24} />
        <rect x={-300} y={1400} width={SW + 600} height={800} fill="#4A3324" />
        {/* step ladder + Bette painting */}
        <path d="M190 1880 L 260 1460 L 330 1880 M210 1760 H 310 M230 1620 H 290" fill="none" stroke="#8A6040" strokeWidth={16} strokeLinecap="round" />
        <Stick trait="none" pose={P({ lean: 6, tilt: 4, armR: [140 + paintY / 6, 20], armL: [-10, 30], legL: [-4, 2], legR: [4, -2] })} expr={u > 0.24 && u < 0.36 ? "shocked" : "determined"}
          fx={u > 0.24 && u < 0.36 ? ["sweat"] : []} id="g6b" x={260} y={1470} s={1.05} t={t} kit={BETTE} look={4}
          hold={<PaintBrush s={0.8} rot={-150} paint={u > 0.3 ? "#FBF8F1" : RED} />} />
        <g transform="translate(120 1460)"><rect x={-40} y={-60} width={80} height={60} rx={8} fill="#C9CDD0" {...O(4)} /><rect x={-40} y={-60} width={80} height={16} fill={RED} /></g>
      </g>
    );
  }
  if (c === 1) {
    const v = (u - 0.48) / 0.28, cover = kk(v, 0.1, 0.85), bx = 600 + Math.sin(v * 9) * 70, by = lerp(500, 1000, cover);
    return (
      <g>
        <Sky l="night" id="g6s2" />
        <g transform="translate(540 820) scale(2.0) translate(-600 -830)">
          <Depth id="g6o2" z={1.4} haze={LIGHT.night.haze}>{glass}</Depth>
          <WindowArt slip={1} cover={cover} id="g6b2" />
        </g>
        <g transform={`translate(${bx * 2 - 660} ${by * 2 - 900})`}>
          <Hand x={120} y={-200} rot={-130} s={1.6} grip="pinch" arm={900} />
          <PaintBrush s={2.2} rot={-20} paint="#FBF8F1" />
        </g>
      </g>
    );
  }
  const v = (u - 0.76) / 0.24;
  return (
    <g>
      <Sky l="night" id="g6s3" />
      <Depth id="g6o3" z={1.6} haze={LIGHT.night.haze}>{glass}</Depth>
      <Glow id="g6g" x={600} y={1000} r={600} color="#FFE7A8" op={0.5 * kk(v, 0.1, 0.3)} />
      <Stick trait="none" pose={P({ lean: -4, tilt: -8, armR: [150, 30], armL: [-20, 40] })} expr="starry" fx={["sparkle"]} id="g6c" x={470} y={2330} s={2.6} t={t} kit={BETTE} look={5} />
      <g transform={`translate(820 1000) scale(${popS(t, d * 0.8) * 1.7})`} opacity={popS(t, d * 0.8) > 0 ? 1 : 0}><Bulb x={0} y={0} acc="#F2B705" /></g>
    </g>
  );
};
// 7: night kitchen: paint powder into the blender, whirr, a splat on her face -> she laughs. Her little boy peeks in.
const Kitchen: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-300} y={-300} width={SW + 600} height={1700} fill="#3F6B66" />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-300 + i * 140} y={980} width={136} height={60} fill={i % 2 ? "#E9E5DA" : "#D8D2C2"} />)}
    <rect x={640} y={420} width={340} height={420} fill="#1D2B4A" {...O(6)} /><path d="M810 420 V 840 M640 630 H 980" {...O(5)} /><circle cx={900} cy={500} r={40} fill="#F4F1EA" />
    {[0, 1, 2].map((i) => <g key={i}><rect x={-120 + i * 260} y={420} width={230} height={300} rx={8} fill="#9FCDBA" {...O(5)} /><circle cx={-20 + i * 260} cy={660} r={10} fill="#C9CDD0" {...O(3)} /></g>)}
    <rect x={-40} y={760} width={120} height={500} fill="#2A3A3A" {...O(5)} />
  </g>
);
const G7: ShotFn = ({ t, d }) => {
  const u = t / d, pour = kk(u, 0.02, 0.28), on = u > 0.33, splat = u > 0.7, lvl = lerp(0.15, 0.55, pour);
  return (
    <g>
      <Sky l="lamp" id="g7s" />
      <Depth id="g7b" z={1.6} haze={LIGHT.lamp.haze}><Kitchen t={t} />
        <Stick trait="none" pose={P({ lean: -6, tilt: -10, armR: [20, 10], armL: [10, 20] })} expr="calm" id="g7k" x={90} y={1260} s={0.55} t={t} kit={{ ...MIKE, stripes: false, shirt: "#9CC8FF" }} />
      </Depth>
      <Rays id="g7r" x={810} y={460} angle={30} spread={22} len={1500} color="#9CC8FF" op={0.22} />
      <HangBulb x={520} y={-40} len={360} sway={Math.sin(t * 0.05) * 3} />
      <Glow id="g7g" x={520} y={380} r={560} color="#FFB45A" op={0.7} />
      <Stick trait="none" pose={P({ lean: 8, tilt: splat ? -14 : 8, armR: u < 0.3 ? [150, 10] : on && !splat ? [110, 0] : [60, 60], armL: [40, 50] })}
        expr={splat ? "laugh" : on ? "determined" : "calm"} fx={splat ? ["blush"] : []} id="g7b2" x={400} y={1700} s={1.6} t={t} kit={BETTE_K} look={4}
        hold={u < 0.3 ? <g transform="translate(70 -70) rotate(115)"><path d="M-46 -70 L 46 -70 L 56 70 L -56 70 Z" fill="#E9DCC0" {...O(5)} /><T x={0} y={10} size={24} w={900} color={TEAL}>PAINT</T></g> : undefined} />
      <Toon id="g7c" d="M-60 1330 H 1140 V 1960 H -60 Z" fill="#E9E5DA" off={[0, 16]} hi="M0 1345 H 900" />
      <rect x={-60} y={1310} width={1200} height={28} fill="#C9CDD0" {...O(5)} />
      {u < 0.3 && <g opacity={pour < 1 ? 1 : 0}>{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={690 + Math.sin(i * 2 + t) * 10} cy={1000 + ((t * 5 + i * 9) % 90)} r={6} fill="#ffffff" />)}</g>}
      <Blender x={730} y={1330} s={0.7} id="g7bl" spin={t} on={on} level={lvl} />
      {splat && <g>{[[470, 1140], [510, 1170], [440, 1190], [500, 1100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9 + (i % 2) * 5} fill="#ffffff" {...O(2.5)} />)}</g>}
      {u > 0.66 && u < 0.76 && Array.from({ length: 8 }).map((_, i) => { const q = (u - 0.66) / 0.1; return <circle key={i} cx={lerp(730, 440 + i * 12, q)} cy={lerp(1020, 1110 + i * 10, q) - Math.sin(q * Math.PI) * 120} r={9} fill="#fff" {...O(2)} />; })}
    </g>
  );
};
// 8: ECU pouring into a tiny bottle -> next morning she sneaks it into the office, wink
const G8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.48]);
  if (c === 0) {
    const fill = lerp(0.05, 0.85, kk(u, 0.06, 0.42));
    return (
      <g>
        <Sky l="lamp" id="g8s" />
        <Depth id="g8b" z={2.2} haze={LIGHT.lamp.haze}><Kitchen t={t} /></Depth>
        <Glow id="g8g" x={540} y={700} r={700} color="#FFB45A" op={0.55} />
        <Toon id="g8c" d="M-60 1640 H 1140 V 1960 H -60 Z" fill="#E9E5DA" off={[0, 16]} />
        <g transform="translate(200 300) rotate(-120)"><path d="M-80 0 L -110 -300 L 110 -300 L 80 0 Z" fill="#DCE7EC" opacity={0.6} {...O(6)} /><rect x={-104} y={-300} width={208} height={120} fill="#FBFBF6" /></g>
        <path d={`M430 ${560} Q ${520 + Math.sin(t * 0.8) * 6} 900 ${560 + Math.sin(t) * 4} 1300`} fill="none" stroke="#FBFBF6" strokeWidth={16} strokeLinecap="round" {...{ opacity: u < 0.44 ? 1 : 0 }} />
        <Bottle x={560} y={1660} s={2.6} id="g8bt" cap={false} fill={fill} />
        <path d="M480 1330 L 640 1330 L 580 1390 L 540 1390 Z" fill="#C9CDD0" {...O(4)} />
      </g>
    );
  }
  const v = (u - 0.48) / 0.52, walk = kk(v, 0, 0.5), x = lerp(-100, 420, walk), stop = v > 0.5;
  return (
    <g>
      <Sky l="interior" id="g8s2" />
      <Depth id="g8o" z={1.4} haze={LIGHT.interior.haze}><Office t={t} /></Depth>
      <Rays id="g8r" x={850} y={600} angle={30} spread={22} len={1400} color="#FFE7B8" op={0.35} />
      <Desk x={560} y={1440} w={600} h={600} id="g8d" />
      <Typewriter x={800} y={1440} s={0.5} id="g8t" />
      <Stick trait="none" pose={stop ? P({ lean: 6, tilt: 10, armR: [v > 0.72 ? 70 : 100, 20], armL: [-20, 40] }) : walkP(t, 7)} expr={stop ? "wink" : "sly"} fx={stop && v > 0.75 ? ["sparkle"] : []}
        id="g8b" x={x} y={1720} s={1.45} t={t} kit={BETTE} look={stop ? -2 : Math.sin(t * 0.3) * 5}
        hold={v < 0.72 ? <Bottle x={0} y={70} s={0.55} id="g8b2" /> : undefined}
        holdL={<g><path d="M-50 -10 Q 0 -60 50 -10" fill="none" stroke="#7A2E3A" strokeWidth={8} /><rect x={-60} y={-10} width={120} height={90} rx={14} fill="#7A2E3A" {...O(5)} /></g>} />
      {stop && v > 0.72 && <g><rect x={600} y={1500} width={240} height={30} fill="#2A1C14" /><Bottle x={720} y={1520} s={0.5} id="g8b3" /></g>}
    </g>
  );
};
// 9: ECU "Dear Sri," -> dab -> gone -> retyped; then the calendar flies 1951 -> 1956 while she says "shh"
const G9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42]);
  if (c === 0) {
    const v = u / 0.42, dab = kk(v, 0.25, 0.32), retype = kk(v, 0.62, 0.9), bx = lerp(1400, 400, kk(v, 0.08, 0.25)) + (v > 0.4 ? kk(v, 0.4, 0.55) * 900 : 0);
    return (
      <g>
        <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#5E4230" />
        <Glow id="g9g" x={540} y={1200} r={800} color="#FFD08A" op={0.35} />
        <Sheet x={540} y={2200} w={1100} h={1600} size={80} y0={240} lead={1.5} lines={["", <TypeT key="x" x={0} y={0} size={80}>Dear S<tspan fill={dab > 0.5 ? "none" : RED}>ri</tspan>,</TypeT>]} />
        {dab > 0 && <ellipse cx={366} cy={934} rx={58 * popS(t, 0.25 * 0.42 * d)} ry={48 * popS(t, 0.25 * 0.42 * d)} fill="#FDFCF8" stroke="#E9E4D6" strokeWidth={4} />}
        {retype > 0 && <TypeT x={318} y={960} size={80}>{typed("ir", retype * 1.01)}</TypeT>}
        <g opacity={kk(v, 0.9, 0.95)}><T x={760} y={1180} size={90} w={900} color={TEAL} rot={-6} outline>GONE!</T></g>
        <g transform={`translate(${bx} ${880 - (v > 0.25 && v < 0.32 ? 20 : 0)})`}>
          <CapBrush s={2.2} rot={-30} />
          <Hand x={60} y={-160} rot={-150} s={1.5} grip="pinch" arm={900} />
        </g>
      </g>
    );
  }
  const v = (u - 0.42) / 0.58, pr = kk(v, 0.02, 0.6) * 5, yr = 1951 + Math.min(5, Math.floor(pr)), fl = pr >= 5 ? 0 : pr % 1, bossX = lerp(-200, 1300, kk(v, 0.25, 0.95));
  return (
    <g>
      <Sky l="interior" id="g9s" />
      <Depth id="g9b" z={1.4} haze={LIGHT.interior.haze}>
        <Office t={t} door={-400} win={700} />
        <Calendar x={300} y={600} s={1.25} year={yr} next={yr + 1} flip={fl} />
        <Stick trait="none" pose={walkP(t, 8)} expr="calm" id="g9boss" x={bossX} y={1520} s={1.0} t={t} kit={BOSS} look={4}
          hold={<g transform="rotate(-10)"><rect x={-90} y={-160} width={200} height={140} fill="#E9E2CF" {...O(4)} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-70 ${-136 + i * 28} H 90`} {...O(3)} opacity={0.4} />)}</g>} />
      </Depth>
      <Stick trait="none" pose={P({ lean: 4, tilt: 8, armR: [124, 128], armL: [-60, -40] })} expr="wink" fx={["blush"]} id="g9be" x={480} y={2350} s={2.4} t={t} kit={BETTE} look={6}
        holdL={<Bottle x={0} y={40} s={0.7} id="g9bt" label="" />} />
      <g opacity={kk(v, 0.7, 0.78)}><T x={820} y={1240} size={80} w={900} color="#F6E7B8" outline rot={-8}>SHH...</T></g>
    </g>
  );
};
// 10: three secretaries pop up over the partition, starry eyed -> then everyone crowds her desk
const G10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.44]);
  if (c === 0) {
    const v = u / 0.44;
    return (
      <g>
        <Sky l="interior" id="g10s" />
        <Depth id="g10b" z={1.8} haze={LIGHT.interior.haze}><Office t={t} /></Depth>
        {[0, 1, 2].map((i) => { const k = kk(v, 0.05 + i * 0.22, 0.15 + i * 0.22), x = 200 + i * 340; return <g key={i}>
          <Stick trait="none" pose={P({ armR: [150, 20], armL: [-150, -20] })} expr={k > 0.9 ? "starry" : "shocked"} fx={k > 0.9 ? ["sparkle"] : []} id={`g10s${i}`} x={x} y={lerp(2150, 1560, k)} s={1.25} t={t} kit={SECS[i]} flip={i === 2} look={i === 2 ? -2 : 3} />
          {k > 0.9 && <T x={x + 60} y={880} size={110} w={900} color={RED} outline>!</T>}</g>; })}
        <Partition y={1560} />
        <g transform="translate(540 1900) scale(2)"><Bottle x={0} y={0} s={1} id="g10bt" label="" /></g>
        <Glow id="g10g" x={540} y={1620} r={300} color="#FFF4D6" op={0.6} />
      </g>
    );
  }
  const v = (u - 0.44) / 0.56;
  return (
    <g>
      <Sky l="interior" id="g10s2" />
      <Depth id="g10b2" z={1.8} haze={LIGHT.interior.haze}><Office t={t} door={-400} win={330} /></Depth>
      {SECS.map((k, i) => { const x = [130, 300, 800, 960, 560][i], y = [1560, 1520, 1520, 1560, 1440][i], reach = Math.sin(t * 0.5 + i) * 10;
        return <Stick key={i} trait="none" pose={P({ lean: i < 2 ? 12 : -12, armR: [150 + reach, 10], armL: [120, 20] })} expr={i % 2 ? "happy" : "starry"} id={`g10c${i}`} x={x} y={y} s={1.0} t={t} kit={k} flip={i >= 2 && i < 4} look={i < 2 ? 4 : -4} />; })}
      <Desk x={190} y={1560} w={700} h={500} id="g10d" />
      <Stick trait="none" pose={P({ lean: 0, tilt: -10, armR: [150, 20], armL: [-150, -20] })} expr="laugh" fx={["sweat"]} id="g10be" x={540} y={1960} s={1.45} t={t} kit={BETTE} />
      <Bubble x={240} y={1020} s={popS(t, d * 0.5)} text="ME!" />
      <Bubble x={820} y={940} s={popS(t, d * 0.6)} text="ME TOO!" tail={[60, 90]} />
      <Bubble x={500} y={760} s={popS(t, d * 0.72)} text="ONE FOR ME!" size={46} />
      {[0, 1, 2, 3].map((i) => { const q = ((v * 3 + i * 0.25) % 1); return <Bottle key={i} x={lerp(540, [200, 360, 760, 900][i], q)} y={lerp(1300, 1000, q) - Math.sin(q * Math.PI) * 200} s={0.45} rot={q * 360} id={`g10f${i}`} label="" />; })}
    </g>
  );
};
// 11: slap on the "MISTAKE OUT" label (ECU) -> the garage line: son + friends fill, cap and label, $1 / HOUR
const G11: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.28]);
  if (c === 0) {
    const v = u / 0.28, slap = kk(v, 0.25, 0.4);
    return (
      <g>
        <Sky l="day" id="g11s" />
        <Depth id="g11b" z={2.4} haze={LIGHT.day.haze}><rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#9C8F7E" /><Box x={200} y={1300} s={1.2} id="g11bx" /></Depth>
        <Toon id="g11t" d="M-60 1600 H 1140 V 1960 H -60 Z" fill="#B88A55" off={[0, 14]} />
        <Bottle x={540} y={1640} s={3.2} id="g11bt" label={slap > 0.5 ? "MISTAKE OUT" : ""} labelC={TEAL} />
        {slap > 0.5 && <g transform="translate(540 1640) scale(3.2)">{[[-70, -150], [70, -170], [0, -230]].map(([x, y], i) => { const k = 0.6 + 0.4 * Math.sin(t * 0.4 + i * 2); return <path key={i} d={`M${x} ${y - 14 * k} Q ${x + 2} ${y - 2} ${x + 14 * k} ${y} Q ${x + 2} ${y + 2} ${x} ${y + 14 * k} Q ${x - 2} ${y + 2} ${x - 14 * k} ${y} Q ${x - 2} ${y - 2} ${x} ${y - 14 * k} Z`} fill="#FFE27A" stroke={INK} strokeWidth={2} />; })}</g>}
        <g transform={`translate(${lerp(1300, 620, slap) + kk(v, 0.55, 0.8) * 600} ${lerp(1100, 1300, slap) - kk(v, 0.55, 0.8) * 300})`}><Hand x={0} y={0} rot={-150} s={1.8} grip="open" arm={800} /></g>
      </g>
    );
  }
  const v = (u - 0.28) / 0.72, made = Math.floor(kk(v, 0, 0.9) * 12);
  return (
    <g>
      <Sky l="day" id="g11s2" />
      <Depth id="g11g" z={1.5} haze={LIGHT.day.haze}>
        <rect x={-300} y={-300} width={SW + 600} height={1800} fill="#A8A29A" />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M-300 ${200 + i * 140} H ${SW + 300}`} stroke="#958F86" strokeWidth={4} />)}
        <rect x={-120} y={420} width={420} height={900} fill="#F7E9C6" {...O(6)} />
        <rect x={700} y={520} width={330} height={24} fill="#7A5236" {...O(4)} />
        {[0, 1, 2].map((i) => <rect key={i} x={720 + i * 100} y={440} width={70} height={80} fill={["#C94A3A", "#3F6FA8", "#D9B44A"][i]} {...O(4)} />)}
      </Depth>
      <Rays id="g11r" x={80} y={420} angle={-28} spread={30} len={1600} color="#FFF4D6" op={0.42} />
      <HangBulb x={560} y={-40} len={300} />
      <g transform={`translate(760 760) rotate(-4) scale(${popS(t, d * (0.28 + 0.72 * 0.72))})`} opacity={v > 0.72 ? 1 : 0}>
        <rect x={-170} y={-90} width={340} height={180} fill="#C99A62" {...O(6)} /><T x={0} y={30} size={88} w={900} color={INK}>$1 / HOUR</T></g>
      {[[240, MIKE, "a"], [540, FRIEND1, "b"], [820, FRIEND2, "c"]].map(([x, k, id], i) => <Stick key={i} trait="none" pose={P({ lean: 12, tilt: 14, armR: [80 + Math.sin(t * 0.5 + i) * 14, 40], armL: [50, 50] })}
        expr={v > 0.75 && i === 0 ? "happy" : i === 1 ? "determined" : "calm"} id={`g11${id}`} x={x as number} y={1560} s={1.25} t={t} kit={k as Kit} look={v > 0.75 && i === 0 ? -6 : 4}
        hold={i === 0 ? <path d="M-30 20 L 30 20 L 6 70 L -6 70 Z" fill="#C9CDD0" {...O(4)} /> : undefined} />)}
      <Toon id="g11w" d="M-60 1420 H 1140 V 1500 H -60 Z" fill="#8A6040" off={[0, 10]} hi="M0 1432 H 900" />
      <rect x={-60} y={1500} width={1200} height={500} fill="#5A3C26" />
      {Array.from({ length: made }).map((_, i) => <Bottle key={i} x={60 + i * 84} y={1420} s={0.5} id={`g11m${i}`} label="MISTAKE OUT" />)}
      {[0, 1].map((i) => <text key={i} x={880 + i * 60} y={1100 - ((t * 3 + i * 40) % 160)} fontSize={60} fill={INK} opacity={0.6}>♪</text>)}
    </g>
  );
};
// 12: swamped (phone + orders) she signs the bank letter wrong -> boss: FIRED stamp -> walks out with her box... and grins
const G12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.36, 0.6]);
  if (c === 0) {
    const v = u / 0.36, ring = Math.sin(t * 2.5) * 6;
    return (
      <g>
        <Sky l="interior" id="g12s" />
        <Depth id="g12b" z={1.4} haze={LIGHT.interior.haze}><Office t={t} /></Depth>
        <AtDesk t={t} x={260} y={1760} s={1.3} id="g12a" expr="worried" fx={["sweat"]} look={-5}
          paper={<Sheet x={0} y={-226} w={460} h={420} size={22} lines={["Dear Sir,", "", "Sincerely,", typed(SIGN, kk(v, 0.2, 0.9))]} />} />
        {[0, 1, 2].map((i) => <g key={i}>{Array.from({ length: 6 + i * 2 }).map((_, k) => <rect key={k} x={560 + i * 150} y={1500 - k * 14} width={130} height={14} fill={k % 3 ? "#FBF8F1" : "#F6E7B8"} {...O(2.5)} transform={`rotate(${((k + i) % 3) - 1} ${620 + i * 150} ${1500 - k * 14})`} />)}
          <T x={625 + i * 150} y={1460 - (6 + i * 2) * 14} size={24} w={900} color={RED}>ORDER</T></g>)}
        <g transform={`translate(${880 + ring} 1250)`}><rect x={-80} y={-30} width={160} height={70} rx={16} fill="#2B2E31" {...O(5)} /><path d="M-90 -40 Q 0 -90 90 -40 L 70 -20 L -70 -20 Z" fill="#2B2E31" {...O(5)} />
          {[0, 1].map((k) => <path key={k} d={`M${110 + k * 30} -70 q 20 20 0 40`} fill="none" {...O(5)} />)}</g>
      </g>
    );
  }
  if (c === 1) {
    const v = (u - 0.36) / 0.24;
    return (
      <g>
        <Sky l="interior" id="g12s2" />
        <Depth id="g12b2" z={1.6} haze={LIGHT.interior.haze}><Office t={t} door={-400} win={120} /></Depth>
        <Stick trait="none" pose={P({ lean: -4, tilt: -12, armR: [150, 20], armL: [-150, -20] })} expr="scared" fx={["sweat"]} id="g12be" x={260} y={1900} s={1.3} t={t} kit={BETTE} />
        <Stick trait="none" pose={P({ lean: 6, tilt: 10, armR: [95, -5], armL: [150, 10] })} expr="furious" fx={["vein", "steam"]} talk={Math.abs(Math.sin(t * 0.9))} id="g12bo" x={820} y={2050} s={1.8} t={t} kit={BOSS} flip />
        <Stamp x={540} y={1050} s={popS(t, d * 0.44)} text="FIRED" rot={-12} />
      </g>
    );
  }
  const v = (u - 0.6) / 0.4, walk = kk(v, 0, 0.45), turn = v > 0.5;
  return (
    <g>
      <Sky l="day" id="g12s3" />
      <Depth id="g12x" z={1.2} haze={LIGHT.day.haze}>
        <rect x={-300} y={-300} width={SW + 600} height={1900} fill="#D9CDB4" />
        {[60, 820].map((x) => <rect key={x} x={x} y={300} width={160} height={1300} fill="#E9E0CC" {...O(6)} />)}
        <rect x={300} y={600} width={480} height={1000} fill="#5A3C26" {...O(6)} />
        <rect x={180} y={420} width={720} height={110} fill="#2B2E31" {...O(5)} /><T x={540} y={495} size={54} w={900} color={GOLD}>TEXAS BANK & TRUST</T>
      </Depth>
      <rect x={-300} y={1600} width={SW + 600} height={600} fill="#B5AA94" />
      <Rays id="g12r" x={1000} y={100} angle={40} spread={30} len={2000} color="#FFF4D6" op={0.4 * kk(v, 0.5, 0.7)} />
      <Stick trait="none" pose={turn ? P({ lean: -4, tilt: -6, armR: [60, 80], armL: [40, 80] }) : walkP(t, 9)} expr={turn ? (v > 0.7 ? "smug" : "calm") : "sad"} fx={turn && v > 0.7 ? ["sparkle"] : []}
        id="g12w" x={lerp(470, 560, walk)} y={lerp(1640, 1880, walk)} s={lerp(1.1, 1.7, walk)} t={t} kit={BETTE} look={turn ? -6 : 4} flip={turn}
        hold={<g transform="translate(-20 -40)"><Box x={0} y={140} s={0.55} id="g12bx" /></g>} />
      <g opacity={kk(v, 0.78, 0.86)}><T x={540} y={1050} size={84} w={900} color="#FFF4D6" outline>BEST MISTAKE</T><T x={540} y={1150} size={84} w={900} color="#FFF4D6" outline>EVER</T></g>
    </g>
  );
};
// 13: the label peels: MISTAKE OUT -> LIQUID PAPER (ECU) -> 1975 factory, 25,000,000 bottles a year, Bette on the catwalk
const fmt = (n: number) => Math.floor(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const G13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.3]);
  if (c === 0) {
    const v = u / 0.3, peel = kk(v, 0.2, 0.6);
    return (
      <g>
        <Sky l="day" id="g13s" />
        <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#2F4A5A" />
        <Glow id="g13g" x={540} y={1100} r={700} color="#9CE0F0" op={0.4} />
        <Bottle x={540} y={1700} s={3.4} id="g13bt" label="LIQUID PAPER" labelC="#1F5FA8" />
        {peel < 1 && <g transform={`translate(${540 + peel * 500} ${1530 - peel * 700}) rotate(${peel * 140}) scale(3.4)`} opacity={1 - peel * 0.6}>
          <rect x={-38} y={-23} width={76} height={46} rx={6} fill={TEAL} {...O(3)} /><T x={0} y={-4} size={13} w={900} color={PAPER}>MISTAKE</T><T x={0} y={12} size={13} w={900} color={PAPER}>OUT</T></g>}
        {peel > 0.8 && <g transform="translate(540 1700) scale(3.4)">{[[-70, -150], [70, -170], [0, -230]].map(([x, y], i) => { const k = 0.6 + 0.4 * Math.sin(t * 0.4 + i * 2); return <path key={i} d={`M${x} ${y - 14 * k} Q ${x + 2} ${y - 2} ${x + 14 * k} ${y} Q ${x + 2} ${y + 2} ${x} ${y + 14 * k} Q ${x - 2} ${y + 2} ${x - 14 * k} ${y} Q ${x - 2} ${y - 2} ${x} ${y - 14 * k} Z`} fill="#FFE27A" stroke={INK} strokeWidth={2} />; })}</g>}
      </g>
    );
  }
  const v = (u - 0.3) / 0.7, cnt = kk(v, 0.25, 0.85) * 25e6;
  return (
    <g>
      <Sky l="day" id="g13s2" />
      <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#C8D3D8" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-200 + i * 260} y={-300} width={200} height={700} fill="#E8F0F3" {...O(4)} />)}
      <Rays id="g13r" x={540} y={-100} angle={0} spread={60} len={2000} color="#FFFFFF" op={0.35} n={6} />
      <Depth id="g13c1" z={2.2} haze={LIGHT.day.haze}><Conveyor x={-40} y={1060} w={1300} s={0.55} t={t} speed={9} id="g13a" /></Depth>
      <Depth id="g13c2" z={1.1} haze={LIGHT.day.haze}><Conveyor x={-60} y={1280} w={1500} s={0.75} t={t + 30} speed={9} id="g13b" /></Depth>
      {/* counter board */}
      <g transform="translate(540 760)"><rect x={-430} y={-120} width={860} height={230} rx={20} fill="#1E1E1E" {...O(6)} />
        <text x={0} y={30} fontFamily={MONO} fontWeight={700} fontSize={110} fill="#F2B705" textAnchor="middle">{fmt(cnt)}</text>
        <T x={0} y={92} size={40} w={900} color="#F6E7B8">BOTTLES A YEAR · 1975</T></g>
      {/* catwalk + Bette */}
      <rect x={-300} y={1540} width={SW + 600} height={30} fill="#8A9096" {...O(4)} />
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-40 + i * 100} y={1420} width={8} height={130} fill="#8A9096" />)}
      <rect x={-300} y={1420} width={SW + 600} height={12} fill="#8A9096" {...O(3)} />
      <Stick trait="none" pose={P({ lean: -2, tilt: -6, armR: [40, 100], armL: [30, 100] })} expr={v > 0.8 ? "laugh" : "smug"} fx={v > 0.8 ? ["sparkle"] : []} id="g13be" x={540} y={1540} s={1.15} t={t} kit={BETTE_75} look={-2} />
      <Conveyor x={-80} y={1760} w={1600} s={1.15} t={t + 60} speed={9} id="g13c" />
    </g>
  );
};
// 14: boardroom: the cheque slides across the long table (rack focus) -> her jaw drops -> she laughs
const G14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.58]);
  if (c === 0) {
    const slide = kk(u, 0.08, 0.42), f = lerp(1.6, 0, kk(u, 0.3, 0.42));
    return (
      <g>
        <Sky l="day" id="g14s" />
        <Depth id="g14b" z={1.6} focus={f} haze={LIGHT.day.haze}>
          <rect x={-300} y={-300} width={SW + 600} height={1600} fill="#5A3C26" />
          <rect x={160} y={300} width={760} height={560} fill="#9EC3DD" {...O(6)} />
          {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={180 + i * 104} y={860 - (180 + rnd(i) * 300)} width={80} height={180 + rnd(i) * 300} fill="#7F95A8" />)}
          <Stick trait="none" pose={P({ ...SIT, lean: 4, armR: [100, -20], armL: [60, 30] })} expr="smug" id="g14e" x={540} y={1180} s={0.95} t={t} kit={EXEC} flip look={-3} />
          <path d="M300 1020 L 780 1020 L 1100 1960 L -20 1960 Z" fill="#7A5236" {...O(6)} />
        </Depth>
        <Depth id="g14q" z={0} focus={f}>
          <Cheque x={540} y={lerp(1100, 1560, slide)} s={lerp(0.3, 1.25, slide)} rot={lerp(-20, -4, slide)} from="THE GILLETTE COMPANY" payee="LIQUID PAPER CORPORATION" amount="$47,500,000.00" words="Forty-seven million five hundred thousand dollars" />
        </Depth>
      </g>
    );
  }
  const v = (u - 0.58) / 0.42, laugh = v > 0.45;
  return (
    <g>
      <Sky l="day" id="g14s2" />
      <Depth id="g14b2" z={2} haze={LIGHT.day.haze}><rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill="#5A3C26" /><rect x={500} y={300} width={760} height={560} fill="#9EC3DD" {...O(6)} /></Depth>
      <Glow id="g14g" x={540} y={1200} r={700} color="#FFD970" op={0.45} />
      <Stick trait="none" pose={P({ lean: laugh ? -10 : -2, tilt: laugh ? -14 : 0, armR: laugh ? [160, 10] : [100, 40], armL: laugh ? [-160, -10] : [40, 60] })} expr={laugh ? "laugh" : "shocked"} fx={laugh ? ["sparkle", "blush"] : []}
        id="g14be" x={470} y={2320} s={2.6} t={t} kit={BETTE_75} look={4} />
      {laugh && Array.from({ length: 26 }).map((_, i) => <rect key={i} x={rnd(i) * SW} y={((rnd(i + 9) * 1600 + t * (6 + rnd(i) * 6)) % 1700) + 300} width={18} height={30} fill={["#F2B705", RED, TEAL, "#ffffff"][i % 4]} transform={`rotate(${t * 6 + i * 40} ${rnd(i) * SW} ${((rnd(i + 9) * 1600 + t * 8) % 1700) + 300})`} />)}
    </g>
  );
};
// 15 (loop): dusk outside the bank -> push into a lit window -> into her desk -> lands exactly on frame 0 of shot 1
const BankDusk: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Sky l="sunset" id="g15sk" />
    <Glow id="g15sun" x={900} y={500} r={600} color="#FFB45A" op={0.5} />
    <rect x={40} y={260} width={1000} height={1400} fill="#C9B89A" {...O(6)} />
    <path d="M0 260 L 540 80 L 1080 260 Z" fill="#B8A688" {...O(6)} />
    <rect x={120} y={320} width={840} height={110} fill="#2B2E31" {...O(5)} /><T x={540} y={395} size={56} w={900} color={GOLD}>TEXAS BANK & TRUST</T>
    {[90, 330, 570, 810].map((x) => <rect key={x} x={x} y={460} width={70} height={1200} fill="#E3D6BC" {...O(5)} />)}
    {[[180, 620], [420, 620], [660, 620], [180, 1080], [660, 1080]].map(([x, y], i) => <rect key={i} x={x} y={y} width={130} height={260} fill={i === 3 ? "#5A4A44" : "#F6C978"} {...O(5)} />)}
    {/* the window we fly into */}
    <rect x={420} y={1080} width={130} height={260} fill="#FFD58A" {...O(5)} />
    <Stick trait="none" pose={P({ ...SIT, lean: 8, ...TYPE(t) })} expr="calm" id="g15sil" x={455} y={1320} s={0.32} t={t} kit={{ ...BETTE, hairC: "#2A1E18", dress: "#2A1E18", shirt: "#2A1E18", skin: "#2A1E18" }} shadow={false} blinks={false} />
    <Glow id="g15w" x={485} y={1210} r={220} color="#FFD58A" op={0.7} />
    <rect x={-300} y={1660} width={SW + 600} height={600} fill="#3E2E3A" />
    {/* a 1950s car rolls by */}
    <g transform={`translate(${lerp(-500, 1500, (t % 140) / 140)} 1820)`}>
      <Toon id="g15car" d="M-220 0 L -230 -70 Q -220 -110 -150 -116 L -90 -180 Q -60 -200 40 -200 Q 110 -196 140 -120 Q 220 -110 240 -60 L 236 0 Z" fill="#7FB3C9" hi="M-150 -100 H 160" />
      <path d="M-80 -170 L -40 -126 L 100 -126 L 80 -178 Z" fill="#2A3550" {...O(4)} />
      {[-130, 140].map((x) => <circle key={x} cx={x} cy={0} r={40} fill="#22252A" {...O(5)} />)}
      <Glow id="g15hl" x={236} y={-50} r={160} color="#FFF1C2" op={0.7} />
    </g>
  </g>
);
const G15: ShotFn = ({ t, d }) => {
  const u = t / d;
  if (u >= 0.84) return <G1 t={0} d={d} />;
  if (u < 0.5) {
    const z = 1 + 1.6 * ez(u / 0.5);
    return <g transform={`translate(485 1210) scale(${z}) translate(-485 -1210)`}><BankDusk t={t} /></g>;
  }
  // inside: medium of her desk pushing in to the paper (G1 frame 0 framing) with a white flash across the cut
  const v = (u - 0.5) / 0.34, z = 1 + 2.2 * ez(v);
  return (
    <g>
      <g transform={`translate(760 1380) scale(${z}) translate(-760 -1380)`}>
        <Sky l="interior" id="g15s" />
        <Depth id="g15b" z={1.4} haze={LIGHT.interior.haze}><Office t={t} /></Depth>
        <AtDesk t={t} x={300} y={1720} s={1.35} id="g15a" expr="calm" paper={<Sheet x={0} y={-226} w={460} h={560} size={22} y0={52} lines={[...LETTER, "_"]} />} />
      </g>
      <rect width={SW} height={SH} fill="#FFF4D6" opacity={Math.max(0, 1 - v * 6) * 0.8 + Math.max(0, (v - 0.85) / 0.15) * 0.9} />
    </g>
  );
};

export const GRAHAM_SHOTS: { fn: ShotFn; light: Light }[] = [
  { fn: G1, light: "interior" }, { fn: G2, light: "interior" }, { fn: G3, light: "interior" }, { fn: G4, light: "interior" },
  { fn: G5, light: "interior" }, { fn: G6, light: "night" }, { fn: G7, light: "lamp" }, { fn: G8, light: "interior" },
  { fn: G9, light: "interior" }, { fn: G10, light: "interior" }, { fn: G11, light: "day" }, { fn: G12, light: "interior" },
  { fn: G13, light: "day" }, { fn: G14, light: "day" }, { fn: G15, light: "interior" },
];
export { SH, shadeOf };
