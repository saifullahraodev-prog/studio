// Stickbelievable Short #9: Wilson Greatbatch and the implantable pacemaker (vertical 1080x1920).
// Owner 2026-12-07: "keep the good design consistent" -> same char v8 cast style, camera v8, kit rules of Short #8 (greatbatch-kit).
// Loop: "...All because he grabbed the wrong part. / He reached into a box for one tiny part..." Shot 14 ends on the hand reaching
// into the parts box (BoxECU p -1 -> 0); shot 1 starts on the same frame and lets it pinch the wrong resistor (p 0 -> 1).
import React from "react";
import { INK, Kit, Pose, Stick } from "./char";
import { Glow, LIGHT, Light, Lyr, Rays, Screen, Sky, Snowfall } from "./cine";
import { cl, ez, P, lerpP, popS, rnd, walkP } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { Box, Calendar, Hand, HangBulb } from "./props";
import { AerialRoads } from "./benedictus-kit";
import { DustPuff, Glints, ImpactFlash, Sparks, SteamRise } from "./fx";
import { Ball, Factory, KTable, Stove, StoveGlow, STOVE_TOP } from "./goodyear-kit";
import { Bench, BedBack, BedFront, beatK, Barn, BRASS, Cash, CRT, Dog, EPOXY, ExtPacer, GOWN, Heart, HEART, IRON, IRON_L, KIT_FLOOR, Lab, Mat, mixC, OK_BANDS,
  Outlet, PANEL, PAPERC, PartsBox, Pacer, Pencil, PHOSPHOR, Pin, RED, Resistor, SolderIron, Scope, Trace, TraceMode, Tx, WOOD, WOOD_D, WRONG_BANDS } from "./greatbatch-kit";
import { shadeOf } from "./char";
import type { Cam } from "./ShortVideo";

type ShotFn = React.FC<{ t: number; d: number }>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };
const spr = (q: number) => (q <= 0 ? 0 : 1 - Math.exp(-5 * q) * Math.cos(9 * q)); // overshoot-and-settle 0..1
const eo = (x: number) => 1 - Math.pow(1 - cl(x), 3);

// ---------- cast (v8: smooth bodies + mitten hands, same build as Short #8) ----------
const V8 = { soft: true, body: "v8" as const, shoe: "#2E2420" };
export const WILSON: Kit = { ...V8, shirt: "#EEF0F2", sleeve: "#EEF0F2", tie: "#2F4A6E", pants: "#4A4E56", glasses: true, hair: "side", hairC: "#3A2A20" };
const WILSON_LAB: Kit = { ...WILSON, coat: "lab" };
const ELEANOR: Kit = { ...V8, dress: "#B85C6E", shirt: "#B85C6E", sleeve: "#B85C6E", hair: "curls", hairC: "#6A4430", lips: true, lashes: true, pearls: true };
const CHARDACK: Kit = { ...V8, coat: "lab", shirt: "#6FA38E", sleeve: "#E9ECEE", pants: "#5A6068", hair: "crew", hairC: "#8A847C", stache: true };
const HENEFELT: Kit = { ...V8, hair: "bald", hairC: "#E8E4DA", stache: true, shirt: "#8A7A62", sleeve: "#8A7A62", pants: "#5A5248", skin: "#EBCBB0" };
const HEN_GOWN: Kit = { ...HENEFELT, shirt: GOWN, sleeve: GOWN, pants: "#7A8A9A" };
const BOWLER: Kit = { ...V8, shirt: "#2E7D8C", sleeve: "#2E7D8C", pants: "#3E3A36", hair: "crew", hairC: "#4A3424", hat: "cap" };
const BOWLER_OLD: Kit = { ...BOWLER, hat: "none", hairC: "#BDB8AE", stache: true, shirt: "#8C3A4A", sleeve: "#8C3A4A", glasses: true };
const SUIT = (c: string, tie: string, hat?: "bowler" | "none"): Kit => ({ ...V8, coat: "suit", shirt: c, sleeve: c, pants: c, tie, hat, stache: hat === "bowler" });
const ST = (o: { kit?: Kit; t: number; x: number; y: number; s: number; id: string; pose?: Partial<Pose> | Pose; expr?: any; fx?: any[]; look?: number; hold?: React.ReactNode; holdL?: React.ReactNode; flip?: boolean; talk?: number; shadow?: boolean }) =>
  <Stick trait="none" pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit ?? WILSON} look={o.look} hold={o.hold} holdL={o.holdL} flip={o.flip} talk={o.talk} shadow={o.shadow} />;
const PB = (a: Partial<Pose>, b: Partial<Pose>, k: number) => lerpP(P(a), P(b), ez(k));
const PS = (a: Partial<Pose>, b: Partial<Pose>, q: number) => lerpP(P(a), P(b), spr(q));
// arm presets that read well side-on (the front arm never crosses the face)
const AKIMBO = { armR: [62, -122] as [number, number], armL: [-58, 118] as [number, number] };
const HANDS_UP = { armR: [100, 60] as [number, number], armL: [-100, -60] as [number, number] };
const CHEER = { armR: [110, 30] as [number, number], armL: [-110, -30] as [number, number] };
const OFFER = { armR: [96, 8] as [number, number], armL: [-14, 10] as [number, number] }; // holding something out in front
const BEAT = 30; // the circuit's rhythm: one pulse a second

// close-up arm from off screen with a white mitten hand (same as Short #8)
const ArmHand: React.FC<{ x: number; y: number; rot: number; s?: number; grip?: "point" | "pinch" | "open" | "fist"; sleeve?: string; len?: number }> = ({ x, y, rot, s = 1, grip = "fist", sleeve = "#EEF0F2", len = 900 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M${-len} 0 L -20 0`} stroke={INK} strokeWidth={74} strokeLinecap="round" /><path d={`M${-len} 0 L -20 0`} stroke={sleeve} strokeWidth={64} strokeLinecap="round" />
    <path d={`M${-len} -18 L -40 -18`} stroke="#fff" strokeWidth={6} opacity={0.2} strokeLinecap="round" />
    <path d={`M${-len} 18 L -40 18`} stroke="#000" strokeWidth={8} opacity={0.08} strokeLinecap="round" />
    <rect x={-40} y={-34} width={26} height={68} rx={10} fill="#F4EEDF" stroke={INK} strokeWidth={5} />
    <g transform="translate(-4 0) scale(1.07)"><Hand x={0} y={0} s={1} rot={0} grip={grip} c={INK} arm={8} /></g>
    <Hand x={0} y={0} s={1} rot={0} grip={grip} c="#FBF8F1" arm={8} />
  </g>
);
// wrist position that puts the pinch fingertip of an ArmHand at (tx, ty)
const wristFor = (tx: number, ty: number, rot: number, s: number): [number, number] => {
  const R = (rot * Math.PI) / 180;
  return [tx - (150 * Math.cos(R) + 20 * Math.sin(R)) * s, ty - (150 * Math.sin(R) - 20 * Math.cos(R)) * s];
};

// ---------- THE PARTS-BOX MOMENT (shot 1's hook, shot 14's ending). p -1..0: the hand reaches in; 0..1: it pinches the wrong resistor and lifts it ----------
const BOX_X = 540, BOX_Y = 1600, BOX_S = 1.7, PICK = 3;
const BoxECU: React.FC<{ t: number; id: string; p: number }> = ({ t, id, p }) => {
  const rx = BOX_X + (-230 + rnd(PICK + 3) * 460) * BOX_S, ry = BOX_Y + (-200 + rnd(PICK + 7) * 34) * BOX_S, r0 = (rnd(PICK + 11) - 0.5) * 160;
  const a = ez(cl(p + 1)), lift = cl((p - 0.22) / 0.78), e = ez(lift);
  const tx = p < 0 ? lerp(1260, rx + 6, a) : lerp(rx, 560, e), ty = p < 0 ? lerp(560, ry - 24, a) : lerp(ry, 860, e) - Math.sin(e * Math.PI) * 40;
  const hr = p < 0 ? lerp(132, 142, a) : lerp(142, 160, e), hs = 1.45, [wx, wy] = wristFor(tx, ty, hr, hs);
  return (
    <g>
      <Sky l="lab" id={`${id}-s`} />
      <Lyr id={`${id}-b`} z={2.6} haze={LIGHT.lab.haze}><g transform="translate(540 900) scale(1.6) translate(-540 -1100)"><Lab t={t} id={`${id}-lab`} /></g></Lyr>
      <Lyr id={`${id}-bench`} z={0.6}><rect x={-400} y={1380} width={1900} height={1200} fill={WOOD} /><path d="M-400 1380 H 1500" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M-400 ${1440 + i * i * 30} H 1500`} stroke={WOOD_D} strokeWidth={4} opacity={0.4} />)}
        <Scope x={1040} y={1420} s={0.9} t={t} id={`${id}-sc`} mode="flat" /></Lyr>
      <PartsBox x={BOX_X} y={BOX_Y} s={BOX_S} id={`${id}-box`} gone={p > 0.02 ? PICK : -1} />
      {p > 0.02 && <Resistor x={tx} y={ty} s={lerp(0.42 * BOX_S, 1.9, e)} id={`${id}-pick`} bands={WRONG_BANDS} rot={lerp(r0, -8, e)} ring={lift > 0.9 ? 2 : -1} />}
      <ArmHand x={wx} y={wy} rot={hr} s={hs} grip={p > -0.2 ? "pinch" : "open"} />
      {lift > 0.9 && <Glints t={t} pts={[[tx - 40, ty - 20]]} s={1.2 * kk(lift, 0.9, 1)} />}
    </g>
  );
};
// the scope screen filling the frame (a big CRT). ofs = frame of the first pulse
const CRTBig: React.FC<{ t: number; id: string; mode: TraceMode; ofs?: number; period?: number; win?: number; children?: React.ReactNode }> = ({ t, id, mode, ofs = 0, period = BEAT, win = 90, children }) => {
  const g = mode === "flat" ? 0 : beatK(t, period, ofs);
  return (
    <g>
      <Mat id={`${id}-p`} c={PANEL} hi={1.2} lo={0.6} />
      <rect x={-400} y={-400} width={1900} height={2800} fill={`url(#${id}-p)`} />
      <circle cx={540} cy={960} r={500} fill={IRON} stroke={INK} strokeWidth={8} />
      <circle cx={540} cy={960} r={455} fill={CRT} />
      <clipPath id={`${id}-c`}><circle cx={540} cy={960} r={452} /></clipPath>
      <g clipPath={`url(#${id}-c)`}>
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${540 + i * 100} 400 V 1520`} stroke={PHOSPHOR} strokeWidth={3} opacity={0.12} /><path d={`M80 ${960 + i * 100} H 1000`} stroke={PHOSPHOR} strokeWidth={3} opacity={0.12} /></g>)}
        <Trace x={540} y={1040} w={880} h={300} t={t - ofs} mode={mode} period={period} width={10} win={win} />
        {children}
        <Glow id={`${id}-g`} x={540} y={960} r={520} color={PHOSPHOR} op={0.12 + g * 0.3} />
      </g>
      <path d="M200 700 Q 280 560 440 530" stroke="#fff" strokeWidth={18} opacity={0.22} fill="none" strokeLinecap="round" />
    </g>
  );
};
// a plain room: wall colour, optional wallpaper stripes, wainscot, window, floor (floor line KIT_FLOOR)
const Room: React.FC<{ id: string; t: number; wall: string; floor?: string; stripes?: boolean; win?: "snow" | "day" | "none"; trim?: string }> = ({ id, t, wall, floor = "#7A5A40", stripes, win = "day", trim }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={wall} />
    {stripes && Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-400 + i * 100} y={-400} width={36} height={1800} fill={shadeOf(wall, 0.93)} />)}
    <rect x={-400} y={1260} width={1900} height={460} fill={trim ?? shadeOf(wall, 0.8)} /><rect x={-400} y={1250} width={1900} height={16} fill={shadeOf(wall, 0.6)} stroke={INK} strokeWidth={4} />
    {win !== "none" && <g><rect x={620} y={420} width={340} height={460} fill={win === "snow" ? "#C9D7E3" : "#BFE0F2"} stroke="#EDE6D6" strokeWidth={22} />
      <path d="M790 420 V 880 M 620 650 H 960" stroke="#EDE6D6" strokeWidth={12} />
      {win === "snow" && <path d="M620 880 V 810 Q 710 770 790 820 Q 880 780 960 810 V 880 Z" fill="#EEF2F6" />}
      <path d="M640 440 L 760 440 L 640 600 Z" fill="#fff" opacity={0.3} /></g>}
    <defs><linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={floor} /><stop offset="1" stopColor={shadeOf(floor, 0.65)} /></linearGradient></defs>
    <rect x={-400} y={KIT_FLOOR} width={1900} height={800} fill={`url(#${id}-fl)`} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${KIT_FLOOR + 40 + i * i * 22} H 1500`} stroke={shadeOf(floor, 0.6)} strokeWidth={5} />)}
    <path d={`M-400 ${KIT_FLOOR} H 1500`} stroke={INK} strokeWidth={5} />
    <ellipse cx={380} cy={560} rx={300} ry={240} fill="#FFF1C8" opacity={0.08 + 0.02 * Math.sin(t * 0.2)} />
  </g>
);
// an institutional building front (research centre, hospital): brick, columns, a sign. Origin = bottom centre; 900 wide
const Building: React.FC<{ x: number; y: number; s: number; id: string; text: string; sub?: string; c?: string; door?: number }> = ({ x, y, s, id, text, sub, c = "#9A5A44", door = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-b`} c={c} hi={1.15} lo={0.72} />
    <rect x={-450} y={-900} width={900} height={900} fill={`url(#${id}-b)`} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 24 }).map((_, r) => <path key={r} d={`M-450 ${-880 + r * 37} H 450`} stroke={shadeOf(c, 0.8)} strokeWidth={3} opacity={0.6} />)}
    <rect x={-470} y={-940} width={940} height={50} fill="#D9CDB4" stroke={INK} strokeWidth={5} />
    {[-330, -110, 110, 330].map((wx) => [-760, -520].map((wy) => <g key={`${wx}${wy}`}><rect x={wx - 60} y={wy} width={120} height={160} fill="#F2D58A" stroke={INK} strokeWidth={5} /><path d={`M${wx} ${wy} V ${wy + 160} M ${wx - 60} ${wy + 80} H ${wx + 60}`} stroke="#E9E4D6" strokeWidth={6} /></g>))}
    <rect x={-300} y={-340} width={600} height={110} rx={8} fill="#F4EEDF" stroke={INK} strokeWidth={5} />
    <Tx x={0} y={sub ? -288 : -272} size={text.length > 22 ? 34 : 42} ls={2}>{text}</Tx>
    {sub && <Tx x={0} y={-248} size={24} ls={3} c="#6E5A50">{sub}</Tx>}
    <rect x={-110} y={-210} width={220} height={210} fill={WOOD_D} stroke={INK} strokeWidth={5} />
    <rect x={-110} y={-210} width={110 * (1 - door)} height={210} fill={WOOD} stroke={INK} strokeWidth={5} /><rect x={110 - 110 * (1 - door)} y={-210} width={110 * (1 - door)} height={210} fill={WOOD} stroke={INK} strokeWidth={5} />
    <rect x={-170} y={-12} width={340} height={20} fill="#C9C2B4" stroke={INK} strokeWidth={5} />
  </g>
);
// a 1950s table radio (for "as big as a radio"). Origin = bottom centre; 320 x 232 (the same box size as ExtPacer's cabinet)
const Radio: React.FC<{ x: number; y: number; s: number; id: string }> = ({ x, y, s, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Mat id={`${id}-r`} c="#8A5A34" hi={1.25} lo={0.66} />
    <path d="M-160 0 V -170 Q -160 -232 -90 -232 H 90 Q 160 -232 160 -170 V 0 Z" fill={`url(#${id}-r)`} stroke={INK} strokeWidth={5} />
    <rect x={-130} y={-190} width={150} height={160} rx={14} fill="#D9C9A0" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M-120 ${-176 + i * 22} H 10`} stroke="#A8946A" strokeWidth={6} />)}
    <circle cx={90} cy={-150} r={40} fill="#F4EEDF" stroke={INK} strokeWidth={5} /><path d="M90 -150 L 110 -178" stroke={RED} strokeWidth={4} />
    {[60, 120].map((kx) => <circle key={kx} cx={kx} cy={-60} r={18} fill={IRON_L} stroke={INK} strokeWidth={5} />)}
    <path d="M-146 -160 Q -146 -214 -96 -218" fill="none" stroke="#fff" strokeWidth={6} opacity={0.3} strokeLinecap="round" />
  </g>
);
// the X-ray view of a chest: torso outline, ribs, the heart; the pacemaker slides in (k 0..1) and its wire reaches the heart
const XRay: React.FC<{ t: number; id: string; k: number; wire: number; beat: number }> = ({ t, id, k, wire, beat }) => {
  const px = lerp(1350, 640, eo(k)), py = 1420, hx = 560, hy = 1040;
  const body = "M330 400 Q 330 250 540 250 Q 750 250 750 400 Q 750 520 660 560 L 660 620 Q 900 650 930 800 L 960 1900 H 120 L 150 800 Q 180 650 420 620 L 420 560 Q 330 520 330 400 Z";
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill="#0E2438" />
      {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M-400 ${-400 + i * 100} H 1500`} stroke="#1E3A56" strokeWidth={2} />)}
      <path d={body} fill="#7FB0D8" opacity={0.28} /><path d={body} fill="none" stroke="#CFE8FF" strokeWidth={6} opacity={0.8} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${330 - i * 6} ${820 + i * 80} Q 540 ${760 + i * 80} ${750 + i * 6} ${820 + i * 80}`} fill="none" stroke="#CFE8FF" strokeWidth={8} opacity={0.3} />)}
      <path d="M540 700 V 1360" stroke="#CFE8FF" strokeWidth={18} opacity={0.22} />
      <Glow id={`${id}-hg`} x={hx} y={hy} r={260} color="#FF7A8A" op={0.2 + beat * 0.4} />
      <Heart x={hx} y={hy} s={1.0} id={`${id}-h`} beat={beat} />
      {wire > 0 && (() => { const d = `M${px - 30} ${py - 40} C ${px - 80} ${py - 200} ${hx + 140} ${hy + 240} ${hx + 20} ${hy + 70}`;
        return <g><path d={d} fill="none" stroke="#FFE7A0" strokeWidth={8} strokeDasharray={`${wire * 900} 900`} strokeLinecap="round" />
          {beat > 0.3 && wire >= 1 && <circle cx={lerp(px - 30, hx + 20, 1 - beat)} cy={lerp(py - 40, hy + 70, 1 - beat)} r={14} fill="#FFF6C8" />}</g>; })()}
      <Pacer x={px} y={py} s={1.5} id={`${id}-p`} glow={wire >= 1 ? beat : 0} leads={0} />
    </g>
  );
};
// a crowd of people (today), each with a tiny heart that blinks on its own rhythm
const Crowd: React.FC<{ t: number; rows?: number }> = ({ t, rows = 7 }) => (
  <g>{Array.from({ length: rows }).map((_, r) => { const sc = 0.45 + r * 0.16, yy = 1000 + r * r * 22 + r * 60, n = 12 - Math.floor(r / 2);
    return <g key={r}>{Array.from({ length: n }).map((_, i) => { const x = -60 + (i + (r % 2) * 0.5) * (1200 / n) + (rnd(r * 20 + i) - 0.5) * 40, c = ["#5B7A8C", "#8C5A4A", "#6A7A4A", "#7A6A8C", "#B08A4A", "#4A5A6A"][(i + r) % 6];
      const b = beatK(t, 24 + rnd(r * 9 + i) * 16, rnd(i + r * 3) * 30);
      return <g key={i} transform={`translate(${x} ${yy}) scale(${sc})`}>
        <path d="M-60 0 Q -64 -150 0 -158 Q 64 -150 60 0 Z" fill={c} stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-210} r={52} fill="#F4E4CC" stroke={INK} strokeWidth={6} /><circle cx={-16} cy={-216} r={7} fill={INK} /><circle cx={16} cy={-216} r={7} fill={INK} /><path d="M-14 -190 Q 0 -178 14 -190" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <g transform="translate(8 -110)"><Heart x={0} y={0} s={0.16 + b * 0.04} id={`cr${r}-${i}`} beat={b} /></g>
        <circle cx={8} cy={-110} r={40} fill="#FF9AA6" opacity={b * 0.35} />
      </g>; })}</g>; })}</g>
);

// ============ SHOTS ============
// 1 HOOK: the hand pinches one tiny resistor out of the box -> it's the wrong one (red ring) -> the scope starts to blip -> blip = a heartbeat
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.55, 0.8]);
  if (c === 0) return <g><BoxECU t={t} id="s1" p={kk(u, 0.06, 0.42)} />
    <Screen><Tag x={60} y={1700} k={kk(u, 0.42, 0.52)} text="THE WRONG ONE" size={52} /></Screen></g>;
  if (c === 1) { const ofs = (0.68 - 0.55) * d;
    return <g><CRTBig t={t - 0.55 * d} id="s1c" mode={u < 0.68 ? "flat" : "pulse"} ofs={ofs} />
      {u > 0.68 && <ImpactFlash x={540} y={960} k={(t - 0.68 * d) / 10} r={420} color="#CFFFE2" />}</g>; }
  const v = (u - 0.8) / 0.2, b = beatK(t, BEAT, 0.68 * d);
  return <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={CRT} />
    <Glow id="s1g" x={540} y={1250} r={600} color="#FF7A8A" op={0.15 + b * 0.35} />
    <Trace x={540} y={620} w={900} h={200} t={t - 0.68 * d} mode="pulse" period={BEAT} width={9} win={90} />
    <path d={`M995 620 C 1060 800 900 980 ${540 + 40} 1110`} fill="none" stroke={PHOSPHOR} strokeWidth={8} opacity={0.6} strokeDasharray="20 16" />
    <g transform={`translate(540 1260) scale(${Math.max(0.001, spr(v * 3))}) translate(-540 -1260)`}><Heart x={540} y={1260} s={2.4} id="s1h" beat={b} /></g>
    <Screen><Tag x={60} y={1700} k={kk(v, 0.3, 0.55)} text="LIKE A HEART" size={56} /></Screen>
  </g>;
};
// 2: BUFFALO 1956, snow on a research building -> inside: Wilson at his bench, building a machine to record heart sounds
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.4]);
  if (c === 0) { const v = u / 0.4;
    return <g>
      <Sky l="snow" id="s2s" />
      <Lyr id="s2far" z={1.6} haze={LIGHT.snow.haze}>{Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-300 + i * 260} y={760 + (i % 3) * 90} width={230} height={1200} fill={["#9AA4AE", "#A89A8C", "#8C98A4"][i % 3]} stroke={INK} strokeWidth={5} />)}</Lyr>
      <Lyr id="s2b" z={0}><Building x={540} y={1720} s={1.05} id="s2bd" text="CHRONIC DISEASE RESEARCH" sub="MAIN STREET · BUFFALO" />
        <rect x={-400} y={1720} width={1900} height={600} fill="#EEF2F6" /><path d="M-400 1720 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      <Lyr id="s2sn" z={-0.3}><Snowfall t={t} layer="mid" n={40} /></Lyr>
      <Screen><Tag x={60} y={1600} k={kk(v, 0.02, 0.2)} text="1956" size={56} /><Tag x={60} y={1700} k={kk(v, 0.5, 0.7)} text="BUFFALO, NEW YORK" size={50} /></Screen>
    </g>; }
  const v = (u - 0.4) / 0.6, sol = Math.sin(t * 0.5);
  return <g>
    <Sky l="lab" id="s2s2" />
    <Lyr id="s2lab" z={0}><Lab t={t} id="s2l" /></Lyr>
    {ST({ t, x: 330, y: 1880, s: 1.8, id: "s2w", kit: WILSON_LAB, expr: "determined", look: 6, pose: { armR: [70 + sol * 4, 36], armL: [40, 60], lean: 8 },
      hold: <SolderIron s={0.5} rot={60} /> })}
    <Bench x={600} y={1460} w={760} h={420} id="s2bn" />
    <Scope x={760} y={1460} s={0.8} t={t} id="s2sc" mode="flat" />
    <g transform="translate(470 1460)"><rect x={-90} y={-60} width={180} height={60} rx={6} fill="#3E6A4A" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-70 + i * 40} y={-46} width={22} height={30} rx={4} fill={i % 2 ? "#C9CDD2" : "#3A3634"} stroke={INK} strokeWidth={3} />)}</g>
    <SteamRise x={520} y={1400} t={t} amt={0.35} h={260} w={40} id="s2sm" color="#E8EEF0" />
    {v > 0.66 && <g opacity={kk(v, 0.66, 0.78)}><Heart x={850} y={1080} s={0.35 + beatK(t, BEAT) * 0.03} id="s2h" beat={beatK(t, BEAT)} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${910 + i * 26} ${1040 - i * 10} q 20 40 0 80`} fill="none" stroke={INK} strokeWidth={5} opacity={0.6} strokeLinecap="round" />)}</g>}
    <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="WILSON GREATBATCH" size={50} /><Tag x={60} y={1600} k={kk(v, 0.7, 0.88)} text="RECORDING HEART SOUNDS" size={44} /></Screen>
  </g>;
};
// engineering paper with grid lines (the resistor lesson)
const Paper: React.FC = () => <g><rect x={-400} y={-400} width={1900} height={2800} fill={PAPERC} />
  {Array.from({ length: 40 }).map((_, i) => <g key={i}><path d={`M${-400 + i * 60} -400 V 2400`} stroke="#9CC3D8" strokeWidth={2} opacity={0.5} /><path d={`M-400 ${-400 + i * 60} H 1500`} stroke="#9CC3D8" strokeWidth={2} opacity={0.5} /></g>)}</g>;
const BandLbl: React.FC<{ x: number; y: number; txt: string; k: number; c?: string }> = ({ x, y, txt, k, c = INK }) => k > 0 ? <g opacity={k} transform={`translate(${x} ${y + (1 - k) * 20})`}>
  <path d="M0 -60 V -10" stroke={INK} strokeWidth={4} /><Tx x={0} y={36} size={44} c={c}>{txt}</Tx></g> : null;
// 3: what he needed (10,000 ohms: brown-black-ORANGE) -> what he grabbed (1,000,000: brown-black-GREEN, x100) -> one wrong stripe
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.36, 0.72]), RS = 3.4;
  if (c < 2) { const v1 = c === 0 ? u / 0.36 : 1, v2 = c === 1 ? (u - 0.36) / 0.36 : 0, y1 = c === 0 ? 900 : lerp(900, 700, kk(v2, 0, 0.3)), sx = lerp(1500, 540, eo(v2 * 2.2));
    return <g>
      <Paper />
      <g transform={`translate(0 ${(1 - spr(v1 * 2.5)) * 300})`} opacity={kk(v1, 0, 0.12)}>
        <Resistor x={540} y={y1} s={RS} id="s3r1" bands={OK_BANDS} />
        <BandLbl x={540 - 45 * RS} y={y1 + 140} txt="1" k={kk(v1, 0.35, 0.5)} /><BandLbl x={540 - 19 * RS} y={y1 + 140} txt="0" k={kk(v1, 0.45, 0.6)} /><BandLbl x={540 - 1 * RS + 40} y={y1 + 140} txt="×1,000" k={kk(v1, 0.55, 0.7)} c="#C4621A" />
        <Tx x={540} y={y1 - 130} size={64} w={900}>10,000 Ω</Tx>
      </g>
      {c === 1 && <g transform={`translate(${sx - 540} 0)`}>
        <Resistor x={540} y={1300} s={RS} id="s3r2" bands={WRONG_BANDS} />
        <Tx x={540} y={1170} size={64} w={900} c={RED}>1,000,000 Ω</Tx>
        <BandLbl x={540 - 1 * RS + 40} y={1440} txt="×100,000" k={kk(v2, 0.45, 0.6)} c="#1E7A3A" />
      </g>}
      {c === 1 && <Screen><Burst x={800} y={1560} s={popS(t, (0.36 + 0.36 * 0.55) * d) * 0.5} text="×100!" size={130} fill="#FFD23F" color={RED} rot={-8} /></Screen>}
    </g>; }
  const v = (u - 0.72) / 0.28;
  return <g>
    <Paper />
    <Resistor x={540} y={760} s={5.6} id="s3r3" bands={OK_BANDS} ring={-1} />
    <Resistor x={540} y={1260} s={5.6} id="s3r4" bands={WRONG_BANDS} ring={v > 0.25 ? 2 : -1} />
    <Tx x={170} y={620} size={52} w={900} a="start">NEEDED</Tx><Tx x={170} y={1120} size={52} w={900} a="start" c={RED}>GRABBED</Tx>
    {v > 0.25 && <ImpactFlash x={540 - 1 * 5.6} y={1260} k={(v - 0.25) * 4} r={260} color="#FFE2E2" />}
    <Screen><Tag x={60} y={1700} k={kk(v, 0.3, 0.55)} text="ONE WRONG STRIPE" size={52} /></Screen>
  </g>;
};
// 4: he solders it in -> the scope BLIPS (he jumps) -> a big screen: pulse ... one second of silence ... pulse, over and over
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.22]), on = 0.12 * d;
  if (c === 0) { const v = u / 0.22, jump = t > on ? spr((t - on) / 14) : 0;
    return <g>
      <Sky l="lab" id="s4s" />
      <Lyr id="s4lab" z={1.4} haze={LIGHT.lab.haze}><g transform="translate(540 960) scale(1.3) translate(-540 -1100)"><Lab t={t} id="s4l" /></g></Lyr>
      {ST({ t, x: 300, y: 2010, s: 2.2, id: "s4w", kit: WILSON_LAB, expr: t > on ? "shocked" : "determined", look: 6,
        pose: PB({ armR: [74, 36], armL: [40, 60], lean: 10 }, { armR: [40, 40], armL: [20, 50], lean: -8, hipY: 4 }, jump), hold: <SolderIron s={0.5} rot={60} hot={1} /> })}
      <Bench x={640} y={1560} w={800} h={420} id="s4bn" />
      <Scope x={720} y={1560} s={1.05} t={t - on} id="s4sc" mode={t > on ? "pulse" : "flat"} />
      {t > on && <ImpactFlash x={668} y={1350} k={(t - on) / 10} r={260} color="#CFFFE2" />}
      {v > 0.55 && <Glints t={t} pts={[[640, 1320]]} s={0.8} color={PHOSPHOR} />}
    </g>; }
  const v = (u - 0.22) / 0.78, ofs = (0.31 - 0.22) * d, tt = t - 0.22 * d, p1 = ofs, p2 = ofs + BEAT;
  return <g>
    <CRTBig t={tt} id="s4c" mode="pulse" ofs={ofs} win={60}>
      {tt > p1 && tt < p1 + 50 && <g opacity={kk(tt, p1, p1 + 6)}><Tx x={540 + 440 - ((tt - p1) / 60) * 880} y={640} size={46} c={PHOSPHOR}>PULSE</Tx></g>}
      {tt > p2 && tt < p2 + 40 && (() => { const xa = 540 + 440 - ((tt - p1) / 60) * 880, xb = 540 + 440 - ((tt - p2) / 60) * 880;
        return <g><path d={`M${xa + 10} 1120 H ${xb - 10} M ${xa + 10} 1100 V 1140 M ${xb - 10} 1100 V 1140`} stroke={PHOSPHOR} strokeWidth={5} /><Tx x={(xa + xb) / 2} y={1200} size={40} c={PHOSPHOR}>1 SECOND</Tx></g>; })()}
    </CRTBig>
    <Screen><Tag x={60} y={1700} k={kk(v, 0.7, 0.85)} text="OVER AND OVER" size={52} /></Screen>
  </g>;
};
// 5: he stares, green light on his face -> the idea: the blip runs down a wire into a heart, and the heart beats on every pulse
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.52]);
  if (c === 0) { const v = u / 0.52, b = beatK(t, BEAT);
    return <g>
      <Sky l="lab" id="s5s" />
      <Lyr id="s5lab" z={2.2} haze={LIGHT.lab.haze}><g transform="translate(540 960) scale(1.8) translate(-540 -1100)"><Lab t={t} id="s5l" /></g></Lyr>
      <rect x={-400} y={-400} width={1900} height={2800} fill="#0C241D" opacity={0.35} />
      {ST({ t, x: 420, y: 2500, s: 3.6, id: "s5w", kit: WILSON_LAB, expr: v < 0.6 ? "shocked" : "starry", look: 8, pose: { lean: 6 + 4 * kk(v, 0, 1), armR: [40, 40], armL: [20, 50] }, fx: v > 0.6 ? ["sparkle"] : undefined })}
      <Glow id="s5g" x={1000} y={1150} r={700} color={PHOSPHOR} op={0.18 + b * 0.32} />
      <Scope x={1080} y={1700} s={1.4} t={t} id="s5sc" mode="pulse" />
    </g>; }
  const v = (u - 0.52) / 0.48, b = beatK(t, BEAT), go = kk(v, 0.05, 0.4);
  return <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={CRT} />
    <Trace x={540} y={560} w={900} h={160} t={t} mode="pulse" period={BEAT} width={9} win={60} />
    <path d={`M990 560 C 1080 760 760 860 ${600} 1060`} fill="none" stroke={PHOSPHOR} strokeWidth={10} strokeDasharray={`${go * 900} 900`} strokeLinecap="round" />
    {go >= 1 && b > 0.25 && <circle cx={lerp(990, 600, 1 - b)} cy={lerp(560, 1060, 1 - b)} r={18} fill="#EFFFF6" />}
    <Glow id="s5hg" x={540} y={1260} r={520} color="#FF7A8A" op={go >= 1 ? 0.15 + b * 0.35 : 0.1} />
    <Heart x={540} y={1280} s={2.5} id="s5h" beat={go >= 1 ? b : 0} />
    <Screen><Tag x={60} y={1700} k={kk(v, 0.35, 0.6)} text="THIS COULD DRIVE A HEART" size={44} /></Screen>
  </g>;
};
// 6: back then the pacemaker lived OUTSIDE the body: a box on a cart, plugged into the wall -> as big as a radio
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.62]);
  if (c === 0) { const v = u / 0.62, roll = Math.sin(t * 0.12) * 20;
    return <g>
      <Sky l="sepia" id="s6s" />
      <Lyr id="s6r" z={0}><Room id="s6rm" t={t} wall="#D9D2BC" trim="#A8B4A0" floor="#8A8070" /></Lyr>
      <Outlet x={1020} y={1520} s={0.9} />
      <path d={`M${830 + roll} 1220 C ${960 + roll} 1200 1020 1400 1020 1560`} fill="none" stroke={INK} strokeWidth={14} /><path d={`M${830 + roll} 1220 C ${960 + roll} 1200 1020 1400 1020 1560`} fill="none" stroke={IRON} strokeWidth={8} />
      <ExtPacer x={680 + roll} y={1880} s={1.0} t={t} id="s6ep" />
      {[0, 1].map((k) => <path key={k} d={`M${530 + roll} ${1300 + k * 20} C ${440 + roll} ${1380 + k * 20} 420 ${1500 + k * 10} ${330} ${1470 + k * 14}`} fill="none" stroke={k ? "#D8D2C4" : "#B9B2A2"} strokeWidth={8} />)}
      {ST({ t, x: 280 + roll * 0.6, y: 1880, s: 1.6, id: "s6p", kit: HEN_GOWN, expr: "worried", look: 6, pose: { armR: [50, 30], armL: [-20, 20], lean: 2 } })}
      <Screen><Tag x={60} y={1600} k={kk(v, 0.05, 0.25)} text="THE 1950s" size={50} /><Tag x={60} y={1700} k={kk(v, 0.55, 0.75)} text="OUTSIDE THE BODY" size={52} /></Screen>
    </g>; }
  const v = (u - 0.62) / 0.38;
  return <g>
    <Sky l="sepia" id="s6s2" />
    <Lyr id="s6r2" z={0.8} haze={LIGHT.sepia.haze}><Room id="s6rm2" t={t} wall="#D9D2BC" trim="#A8B4A0" floor="#8A8070" win="none" /></Lyr>
    <ExtPacer x={300} y={1720} s={1.0} t={t} id="s6ep2" />
    <Bench x={780} y={1300} w={460} h={420} id="s6bn" c={WOOD_D} />
    <g transform={`translate(0 ${(1 - spr(v * 2)) * -500})`}><Radio x={780} y={1300} s={1.0} id="s6rd" /></g>
    <Tx x={540} y={1140} size={120} w={900}>=</Tx>
    <Screen><Tag x={60} y={1700} k={kk(v, 0.25, 0.5)} text="AS BIG AS A RADIO" size={52} /></Screen>
  </g>;
};
// 7: calendar 1956 -> 1958 -> three suits say NO to the little box -> Dr. Chardack says YES (handshake)
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.22, 0.48]);
  if (c === 0) { const v = u / 0.22;
    return <g><Sky l="interior" id="s7s0" /><rect x={-400} y={-400} width={1900} height={2800} fill="#E9E2D2" />
      <Calendar x={540} y={760} s={2.2} year={1956} next={1958} flip={kk(v, 0.2, 0.85)} />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.4, 0.7)} text="ALMOST 2 YEARS" size={52} /></Screen></g>; }
  if (c === 1) { const v = (u - 0.22) / 0.26;
    return <g>
      <Sky l="interior" id="s7s" />
      <Lyr id="s7r" z={1.2} haze={LIGHT.interior.haze}><Room id="s7rm" t={t} wall="#C9C2B0" stripes floor="#6A5A48" /></Lyr>
      {[["#2A2D33", "#6E2F45", "bowler"], ["#3A3A44", "#2F5E8A", "none"], ["#4A3A2A", "#7A6A2A", "none"]].map(([cc, tie, hat], i) => {
        const no = v > 0.2 + i * 0.18;
        return <g key={i}>{ST({ t, x: 560 + i * 190, y: 1780 - i * 20, s: 1.4, id: `s7m${i}`, kit: SUIT(cc, tie, hat as any), expr: no ? "smug" : "calm", look: -6, flip: true,
          pose: no ? { ...AKIMBO, tilt: Math.sin(t * 0.7 + i) * 7 } : { armR: [20, 10], armL: [-20, 10] } })}</g>; })}
      <Bench x={720} y={1520} w={640} h={360} id="s7dk" c={WOOD_D} />
      {ST({ t, x: 200, y: 1880, s: 1.6, id: "s7w", expr: v > 0.75 ? "sad" : "happy", look: 6, pose: v > 0.75 ? { armR: [30, 20], armL: [-20, 10], hipY: 6 } : OFFER,
        hold: v <= 0.75 ? <g transform="rotate(-90)"><Pacer x={0} y={-30} s={0.5} id="s7p" leads={0.4} /></g> : undefined })}
      <Screen>{[0, 1, 2].map((i) => <Stamp key={i} x={420 + i * 200} y={420 - i * 30} s={popS(t, (0.22 + 0.26 * (0.2 + i * 0.18)) * d) * 0.6} text="NO" rot={-10 + i * 8} />)}</Screen>
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="NOBODY WANTS IT" size={52} /></Screen>
    </g>; }
  const v = (u - 0.48) / 0.52, shake = kk(v, 0.6, 0.75), sh = Math.sin(t * 0.9) * 8 * kk(v, 0.6, 0.7) * (1 - kk(v, 0.9, 1));
  return <g>
    <Sky l="interior" id="s7s2" />
    <Lyr id="s7r2" z={1.2} haze={LIGHT.interior.haze}><Room id="s7rm2" t={t} wall="#CFE0D8" floor="#7A7A70" win="snow" /></Lyr>
    {ST({ t, x: 300, y: 1880, s: 1.7, id: "s7w2", expr: "happy", look: 6, pose: PB(OFFER, { armR: [84, -4 + sh], armL: [-14, 10] }, shake) })}
    {ST({ t, x: 760, y: 1880, s: 1.7, id: "s7c", kit: CHARDACK, expr: v < 0.4 ? "calm" : "starry", look: -6, flip: true, pose: PB({ armR: [70, 50], armL: [-20, 10] }, { armR: [84, -4 - sh], armL: [-20, 10] }, shake),
      hold: shake < 0.5 ? <g transform="rotate(-90)"><Pacer x={0} y={-30} s={0.55} id="s7p2" leads={0.4} /></g> : undefined })}
    <Burst x={560} y={1180} s={popS(t, (0.48 + 0.52 * 0.68) * d) * 0.5} text="YES!" size={130} fill="#FFD23F" color={RED} rot={-6} />
    <Screen><Tag x={60} y={1600} k={kk(v, 0.35, 0.5)} text="DR. WILLIAM CHARDACK" size={46} /><Tag x={60} y={1700} k={kk(v, 0.45, 0.6)} text="CHIEF OF SURGERY · VA HOSPITAL" size={36} /></Screen>
  </g>;
};
// 8: he walks out of his job with a box -> all his savings: $2,000 -> the barn: wood stove, a bench, pacemakers built one by one
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.19, 0.5]);
  if (c === 0) { const v = u / 0.19;
    return <g>
      <Sky l="day" id="s8s" />
      <Lyr id="s8f" z={0}><Factory x={540} y={1700} s={1.0} sign={1} id="s8fa" text="TABER INSTRUMENT CORP." sub="NORTH TONAWANDA, N.Y." />
        <rect x={-400} y={1700} width={1900} height={700} fill="#8A8278" /><path d="M-400 1700 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      {ST({ t, x: lerp(420, 780, v), y: 1880, s: 1.6, id: "s8w", expr: "determined", look: 6, pose: { ...walkP(t, 8), armR: [70, 60], armL: [50, 70] },
        hold: <g transform="translate(30 30)"><Box x={0} y={60} s={0.6} id="s8bx" /></g> })}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.1, 0.4)} text="QUITS HIS JOB" size={52} /></Screen>
    </g>; }
  if (c === 1) { const v = (u - 0.19) / 0.31, grab = kk(v, 0.55, 0.85), [wx, wy] = wristFor(lerp(1300, 600, kk(v, 0.1, 0.45)), lerp(700, 1150, kk(v, 0.1, 0.45)) - grab * 260, lerp(150, 165, grab), 1.4);
    return <g>
      <Sky l="interior" id="s8s2" />
      <rect x={-400} y={-400} width={1900} height={2800} fill={WOOD} />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M-400 ${-300 + i * 160} H 1500`} stroke={WOOD_D} strokeWidth={4} opacity={0.5} />)}
      <g transform={`translate(${lerp(1300, 600, kk(v, 0.1, 0.45)) - 600} ${-grab * 260})`} opacity={v > 0.08 ? 1 : 0}><Cash x={560} y={1200} s={1.6} id="s8c" /></g>
      {v < 0.5 && <Cash x={560} y={1200} s={1.6} id="s8c0" />}
      <ArmHand x={wx} y={wy} rot={lerp(150, 165, grab)} s={1.4} grip={v > 0.4 ? "pinch" : "open"} />
      <Screen><Tag x={60} y={1600} k={kk(v, 0.1, 0.35)} text="ALL HIS SAVINGS" size={50} /><Tag x={60} y={1700} k={kk(v, 0.65, 0.85)} text="$2,000" size={64} /></Screen>
    </g>; }
  const v = (u - 0.5) / 0.5, n = Math.min(7, Math.floor(kk(v, 0.05, 0.85) * 8)), sol = Math.sin(t * 0.6);
  return <g>
    <Sky l="lamp" id="s8s3" />
    <Lyr id="s8b" z={0}><Barn t={t} id="s8barn" /></Lyr>
    <HangBulb x={430} y={-60} len={420} sway={Math.sin(t * 0.05) * 3} />
    <StoveGlow x={900} y={1500} r={420} t={t} amt={0.6} id="s8sg" />
    <Stove x={920} y={KIT_FLOOR} s={1.0} t={t} heat={0.5} id="s8stv" />
    {ST({ t, x: 300, y: 1880, s: 1.7, id: "s8w2", kit: { ...WILSON, sleeve: "#C9C2B4", shirt: "#C9C2B4" }, expr: "determined", look: 6,
      pose: { armR: [80 + sol * 4, 30], armL: [50, 50], lean: 10 }, hold: <SolderIron s={0.5} rot={50} /> })}
    <Bench x={440} y={1400} w={520} h={320} id="s8bn" />
    {Array.from({ length: n }).map((_, i) => <Pacer key={i} x={290 + i * 48} y={1372} s={0.32} id={`s8p${i}`} leads={0} glow={beatK(t, BEAT, i * 4)} />)}
    <Sparks x={500} y={1330} k={((t * 0.05) % 1)} n={8} s={0.6} />
    <Screen><Tag x={60} y={1600} k={kk(v, 0.25, 0.5)} text="BUILT BY HAND" size={50} /><Tag x={60} y={1700} k={kk(v, 0.7, 0.9)} text="IN HIS BARN" size={52} /></Screen>
  </g>;
};
// 9: Eleanor tests them -> ECU: tap, tap, tap with a pencil; the little box keeps blinking
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) { const v = u / 0.45;
    return <g>
      <Sky l="interior" id="s9s" />
      <Lyr id="s9r" z={0.8} haze={LIGHT.interior.haze}><Room id="s9rm" t={t} wall="#EFE3B8" stripes floor="#8A6A4A" win="snow" /></Lyr>
      {ST({ t, x: 760, y: 1880, s: 1.7, id: "s9e", kit: ELEANOR, expr: "sly", look: -6, flip: true, pose: { armR: [lerp(30, 120, kk(v, 0.3, 0.7)), lerp(20, 30, kk(v, 0.3, 0.7))], armL: [-20, 10] },
        hold: <Pencil s={0.5} rot={20} /> })}
      {ST({ t, x: 200, y: 1880, s: 1.7, id: "s9w", expr: "worried", fx: ["sweat"], look: 6, pose: { armR: [30, 20], armL: [-20, 10] } })}
      <KTable x={500} y={KIT_FLOOR} s={1.1}>{[0, 1, 2].map((i) => <Pacer key={i} x={-80 + i * 80} y={-22} s={0.36} id={`s9p${i}`} leads={0} />)}</KTable>
      <Screen><Tag x={60} y={1700} k={kk(v, 0.1, 0.4)} text="ELEANOR GREATBATCH" size={48} /></Screen>
    </g>; }
  const v = (u - 0.45) / 0.55, taps = [0.12, 0.4, 0.68], last = taps.filter((a) => v >= a).pop() ?? -1, q = last >= 0 ? (v - last) * d * 0.55 : 99;
  const hit = q < 3 ? 1 - q / 3 : 0, lift = last < 0 ? 1 : Math.min(1, q / 8), pr = 148 + 10 * lift, R = (pr * Math.PI) / 180, tipX = 560 + 40 * lift, tipY = 1105 - 140 * lift, wx = tipX - Math.cos(R) * 250 * 1.3, wy = tipY - Math.sin(R) * 250 * 1.3;
  return <g>
    <Sky l="interior" id="s9s2" />
    <rect x={-400} y={-400} width={1900} height={2800} fill="#EFE3B8" />
    <rect x={-400} y={1200} width={1900} height={1200} fill={WOOD} /><path d="M-400 1200 H 1500" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${1260 + i * i * 30} H 1500`} stroke={WOOD_D} strokeWidth={4} opacity={0.4} />)}
    <Pacer x={540} y={1270} s={3.0} id="s9pb" leads={0.8} glow={beatK(t, BEAT)} rot={-6} />
    {hit > 0 && <ImpactFlash x={560} y={1140} k={1 - hit} r={180} />}
    <g transform={`translate(${wx} ${wy}) rotate(${pr}) scale(1.3)`}><g transform="translate(60 -4)"><Pencil s={1} rot={90} /></g></g>
    <ArmHand x={wx} y={wy} rot={pr} s={1.3} grip="fist" sleeve="#B85C6E" />
    {taps.map((a, i) => v > a && v < a + 0.22 ? <Screen key={i}><Burst x={760 - i * 80} y={980 + i * 60} s={popS(t, (0.45 + a * 0.55) * d) * 0.32} text="TAP!" size={110} fill="#FFD23F" color={RED} rot={-8 + i * 8} /></Screen> : null)}
    <Screen><Tag x={60} y={1700} k={kk(v, 0.75, 0.95)} text="STILL WORKING" size={52} /></Screen>
  </g>;
};
// 10: the first test: a happy dog -> close: its heart (X-ray inset) beats in rhythm with the little box, the monitor steady
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.34]);
  if (c === 0) { const v = u / 0.34;
    return <g>
      <Sky l="lab" id="s10s" />
      <Lyr id="s10l" z={0}><Lab t={t} id="s10lab" /></Lyr>
      {ST({ t, x: 180, y: 1880, s: 1.6, id: "s10w", kit: WILSON_LAB, expr: "worried", look: 6, pose: { armR: [30, 20], armL: [-20, 10] } })}
      {ST({ t, x: 880, y: 1880, s: 1.6, id: "s10c", kit: CHARDACK, expr: "calm", look: -6, flip: true, pose: { armR: [40, 30], armL: [-20, 10] } })}
      <Dog x={520} y={1860} s={1.05} id="s10d" t={t} wag={0.6 + 0.4 * kk(v, 0.3, 0.8)} />
      <Screen><Tag x={60} y={1600} k={kk(v, 0.05, 0.3)} text="1958" size={56} /><Tag x={60} y={1700} k={kk(v, 0.25, 0.55)} text="THE FIRST TEST" size={52} /></Screen>
    </g>; }
  const v = (u - 0.34) / 0.66, b = beatK(t, 26);
  return <g>
    <Sky l="lab" id="s10s2" />
    <Lyr id="s10l2" z={1.6} haze={LIGHT.lab.haze}><g transform="translate(540 960) scale(1.5) translate(-540 -1100)"><Lab t={t} id="s10lab2" /></g></Lyr>
    <Dog x={420} y={1900} s={1.9} id="s10d2" t={t * 1.4} wag={1} look={1} />
    <g transform="translate(470 1440)"><circle r={150} fill="#0E2438" stroke={INK} strokeWidth={8} /><clipPath id="s10xc"><circle r={146} /></clipPath>
      <g clipPath="url(#s10xc)"><Glow id="s10xg" x={0} y={0} r={160} color="#FF7A8A" op={0.2 + b * 0.4} /><Heart x={-20} y={-10} s={0.62} id="s10h" beat={b} /><Pacer x={70} y={80} s={0.45} id="s10p" leads={0} glow={b} /></g></g>
    <Scope x={900} y={1180} s={0.85} t={t} id="s10sc" mode="ekg" period={26} />
    <Screen><Tag x={60} y={1700} k={kk(v, 0.5, 0.75)} text="IN RHYTHM" size={56} /></Screen>
  </g>;
};
// 11: 1960, Frank Henefelt at home, 77 -> he sways and blacks out -> his heart trace: erratic
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.48, 0.72]);
  const cane = <g transform="rotate(-6)"><path d="M0 -10 V 190 M0 -10 Q 0 -40 -26 -40" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M0 -10 V 190 M0 -10 Q 0 -40 -26 -40" fill="none" stroke={WOOD_D} strokeWidth={8} strokeLinecap="round" /></g>;
  if (c < 2) { const v = c === 0 ? u / 0.48 : (u - 0.48) / 0.24, fall = c === 1 ? eo(kk(v, 0.35, 0.8)) : 0, sway = c === 1 ? Math.sin(t * 0.35) * 8 * (1 - fall) : Math.sin(t * 0.1) * 2;
    return <g>
      <Sky l="interior" id="s11s" />
      <Lyr id="s11r" z={c === 0 ? 0 : 1.2} haze={LIGHT.interior.haze}><Room id="s11rm" t={t} wall="#B8C4A8" stripes floor="#7A5A40" /></Lyr>
      <g transform={`rotate(${fall * -82 + sway} 540 1880)`}>{ST({ t, x: 540, y: 1880, s: 1.8, id: "s11h", kit: HENEFELT, expr: c === 1 ? (fall > 0.2 ? "scared" : "worried") : "calm", look: 4,
        fx: c === 1 && v > 0.2 ? ["dizzy"] : undefined, pose: c === 1 ? { armR: [50 + 40 * fall, 30], armL: [-60 * fall, 20], lean: -4 } : { armR: [20, 10], armL: [-20, 10] }, hold: fall < 0.3 ? cane : undefined })}</g>
      {c === 1 && fall > 0.95 && <DustPuff x={300} y={1880} k={(v - 0.8) * 4} s={1.3} spread={2.4} />}
      {c === 1 && <rect x={-400} y={-400} width={1900} height={2800} fill="#000" opacity={kk(v, 0.25, 0.75) * 0.7 * (1 - kk(v, 0.85, 1) * 0.4)} />}
      <Screen>{c === 0 ? <g><Tag x={60} y={1600} k={kk(v, 0.02, 0.2)} text="1960" size={56} /><Tag x={60} y={1700} k={kk(v, 0.3, 0.6)} text="FRANK HENEFELT, 77" size={50} /></g>
        : <Tag x={60} y={1700} k={kk(v, 0.1, 0.35)} text="BLACKING OUT" size={52} />}</Screen>
    </g>; }
  const v = (u - 0.72) / 0.28;
  return <g>
    <CRTBig t={t} id="s11c" mode="erratic" period={26} />
    <Screen><Tag x={60} y={1700} k={kk(v, 0.15, 0.45)} text="OUT OF RHYTHM" size={52} /></Screen>
  </g>;
};
// 12: X-ray: the box slides into his body, the wire reaches his heart -> hospital bed, the monitor steady -> he walks home
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.36, 0.8]);
  if (c === 0) { const v = u / 0.36, b = v > 0.7 ? beatK(t, BEAT) : Math.abs(Math.sin(t * 0.2)) * 0.3 * (rnd(Math.floor(t / 9)) > 0.5 ? 1 : 0);
    return <g><XRay t={t} id="s12x" k={kk(v, 0.05, 0.45)} wire={kk(v, 0.45, 0.7)} beat={b} />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.1, 0.35)} text="JUNE 1960" size={52} /></Screen></g>; }
  if (c === 1) { const v = (u - 0.36) / 0.44;
    return <g>
      <Sky l="day" id="s12s" />
      <Lyr id="s12r" z={0.8} haze={LIGHT.day.haze}><Room id="s12rm" t={t} wall="#E3EBE6" floor="#9AA09A" trim="#C9D6CE" /></Lyr>
      <BedBack x={500} y={1880} s={1.0} id="s12bd" />
      {ST({ t, x: 430, y: 1790, s: 1.35, id: "s12h", kit: HEN_GOWN, expr: v > 0.3 ? "happy" : "calm", look: 6, pose: { armR: [lerp(20, 110, kk(v, 0.5, 0.8)), 20], armL: [-20, 10] } })}
      <BedFront x={500} y={1880} s={1.0} id="s12bf" />
      <Scope x={900} y={1500} s={0.85} t={t} id="s12sc" mode="ekg" period={BEAT} label="HEART MONITOR" />
      <Bench x={900} y={1500} w={300} h={380} id="s12tb" c="#C9CDD2" />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.35, 0.6)} text="STRONG AND STEADY" size={52} /></Screen>
    </g>; }
  const v = (u - 0.8) / 0.2;
  return <g>
    <Sky l="day" id="s12s3" />
    <Lyr id="s12bg" z={0}><Building x={540} y={1720} s={1.0} id="s12hs" text="MILLARD FILLMORE HOSPITAL" sub="BUFFALO, N.Y." c="#B8A27E" door={1} />
      <rect x={-400} y={1720} width={1900} height={600} fill="#9A948A" /><path d="M-400 1720 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
    {ST({ t, x: lerp(540, 860, v), y: 1880, s: 1.5, id: "s12h2", kit: HENEFELT, expr: "laugh", look: 6, pose: { ...walkP(t, 8), armR: [140, 20] } })}
    <Screen><Tag x={60} y={1700} k={kk(v, 0.25, 0.55)} text="HE GOES HOME" size={52} /></Screen>
  </g>;
};
// bowling: the lane (side view) and a strike. ball rolls a 0..1, pins fly after impact (tau frames)
const Lane: React.FC<{ t: number; id: string; a: number; tau: number; kit: Kit; age?: boolean }> = ({ t, id, a, tau, kit }) => {
  const bx = lerp(330, 900, a), throwK = kk(a, -0.3, 0.05);
  return <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#2E4A5A" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-400 + i * 260} y={300} width={180} height={300} rx={20} fill="#3E6A7A" stroke={INK} strokeWidth={5} />)}
    <rect x={-400} y={680} width={1900} height={80} fill="#D9394A" /><Tx x={540} y={736} size={48} c="#FFF3C8" ls={8}>BOWL · BOWL · BOWL</Tx>
    <defs><linearGradient id={`${id}-ln`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9C48A" /><stop offset="1" stopColor="#B88A54" /></linearGradient></defs>
    <rect x={-400} y={1640} width={1900} height={800} fill={`url(#${id}-ln)`} /><path d="M-400 1640 H 1500" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-400 + i * 160} 1640 L ${-500 + i * 190} 2400`} stroke="#A87A44" strokeWidth={3} opacity={0.5} />)}
    {Array.from({ length: 6 }).map((_, i) => { const tau2 = Math.max(0, tau), vx = (rnd(i + 2) * 2 + 0.6) * 9, vy = -(rnd(i + 5) * 14 + 8), px = 880 + i * 38 + (i % 2) * 10, py = 1640 - (i % 2) * 30;
      return <Pin key={i} x={px + vx * tau2} y={Math.min(1640, py + vy * tau2 + 0.9 * tau2 * tau2)} s={1.1} id={`${id}-p${i}`} rot={tau2 * (rnd(i) - 0.3) * 30} />; })}
    {ST({ t, x: 220, y: 1800, s: 1.5, id: `${id}-b`, kit, expr: tau > 0 ? "laugh" : "determined", look: 6, pose: tau > 0 ? CHEER : PB({ armR: [-60, 20], lean: 10, hipY: 20 }, { armR: [100, -10], lean: 20, hipY: 30 }, throwK) })}
    {a > 0 && a < 1.05 && <Ball x={bx} y={1640 - 70} r={70} id={`${id}-ball`} c="#2A2D5A" rot={a * 700} />}
    {tau > 0 && tau < 12 && <ImpactFlash x={900} y={1560} k={tau / 12} r={260} />}
  </g>;
};
// 13: a young factory worker with a pacemaker -> joins a bowling team: STRIKE -> 30 years later, older, still bowling: STRIKE
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.34, 0.6]);
  if (c === 0) { const v = u / 0.34, b = beatK(t, BEAT);
    return <g>
      <Sky l="day" id="s13s" />
      <Lyr id="s13f" z={0}><Factory x={540} y={1700} s={1.0} sign={1} id="s13fa" text="BUFFALO WORKS" sub="EST. 1902" />
        <rect x={-400} y={1700} width={1900} height={700} fill="#8A8278" /><path d="M-400 1700 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      {ST({ t, x: lerp(260, 620, v), y: 1880, s: 1.7, id: "s13w", kit: BOWLER, expr: "happy", look: 6, pose: walkP(t, 8) })}
      <g transform={`translate(${lerp(260, 620, v) + 20} ${1880 - 1.7 * 220})`}><circle r={46} fill="#FF9AA6" opacity={b * 0.5} /><Heart x={0} y={0} s={0.2} id="s13hb" beat={b} /></g>
      <Screen><Tag x={60} y={1700} k={kk(v, 0.25, 0.55)} text="A YOUNG FACTORY WORKER" size={44} /></Screen>
    </g>; }
  if (c === 1) { const v = (u - 0.34) / 0.26, a = kk(v, 0.15, 0.6), tau = (v - 0.6) * 0.26 * d;
    return <g><Lane t={t} id="s13l" a={a} tau={tau} kit={BOWLER} />
      {tau > 0 && <Burst x={760} y={1000} s={popS(t, (0.34 + 0.6 * 0.26) * d) * 0.5} text="STRIKE!" size={120} fill="#FFD23F" color={RED} rot={-6} />}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="JOINS A BOWLING TEAM" size={46} /></Screen></g>; }
  const v = (u - 0.6) / 0.4, a = kk(v, 0.35, 0.7), tau = (v - 0.7) * 0.4 * d;
  return <g><Lane t={t} id="s13l2" a={a} tau={tau} kit={BOWLER_OLD} />
    {tau > 0 && <Burst x={760} y={1000} s={popS(t, (0.6 + 0.7 * 0.4) * d) * 0.5} text="STRIKE!" size={120} fill="#FFD23F" color={RED} rot={6} />}
    <Screen><Tag x={60} y={1600} k={kk(v, 0.02, 0.2)} text="30 YEARS LATER" size={52} /><Tag x={60} y={1700} k={kk(v, 0.45, 0.65)} text="STILL GOING STRONG" size={48} /></Screen></g>;
};
// 14: TODAY: a crowd, hearts blinking everywhere -> back to the box: the hand reaches in again (= shot 1's first frame)
const S14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.56]);
  if (c === 0) { const v = u / 0.56;
    return <g>
      <Sky l="day" id="s14s" />
      <Lyr id="s14city" z={1.8} haze={LIGHT.day.haze}>{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-300 + i * 200} y={500 + (i % 3) * 120} width={170} height={1200} fill={["#9CB0C2", "#B59A82", "#A8B8A0"][i % 3]} stroke={INK} strokeWidth={5} />)}</Lyr>
      <rect x={-400} y={1000} width={1900} height={1400} fill="#B8B0A0" />
      <Crowd t={t} />
      <Screen><Tag x={60} y={1600} k={kk(v, 0.02, 0.15)} text="TODAY" size={56} /><Tag x={60} y={1700} k={kk(v, 0.2, 0.45)} text="HUNDREDS OF THOUSANDS A YEAR" size={40} /></Screen>
    </g>; }
  return <BoxECU t={t} id="s14e" p={lerp(-1, 0, (u - 0.56) / 0.44)} />;
};

const LINEUP: ShotFn = ({ t }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[WILSON, WILSON_LAB, ELEANOR, CHARDACK].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 900, s: 0.95, id: `ln${i}`, kit: k, expr: ["happy", "determined", "sly", "calm"][i], pose: [OFFER, { armR: [70, 40] }, AKIMBO, { armR: [40, 30] }][i] })}</g>)}
    {[HENEFELT, HEN_GOWN, BOWLER, BOWLER_OLD].map((k, i) => <g key={i}>{ST({ t, x: 150 + i * 260, y: 1600, s: 0.95, id: `lm${i}`, kit: k, expr: ["worried", "happy", "laugh", "happy"][i], pose: i === 2 ? walkP(t, 8) : { armR: [30, 20] as [number, number] } })}</g>)}
    <Pacer x={200} y={1760} s={0.8} id="lnp" glow={beatK(t, BEAT)} /><Resistor x={500} y={1760} s={0.8} id="lnr" bands={WRONG_BANDS} /><Heart x={800} y={1760} s={0.5} id="lnh" beat={beatK(t, BEAT)} />
    <Dog x={300} y={2050} s={0.5} id="lnd" t={t} /><Scope x={760} y={2080} s={0.5} t={t} id="lnsc" mode="pulse" />
  </g>
);

export const GREATBATCH_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "lab" }, { fn: S2, light: "snow" }, { fn: S3, light: "interior" }, { fn: S4, light: "lab" }, { fn: S5, light: "lab" },
  { fn: S6, light: "sepia" }, { fn: S7, light: "interior" }, { fn: S8, light: "lamp" }, { fn: S9, light: "interior" }, { fn: S10, light: "lab" },
  { fn: S11, light: "interior" }, { fn: S12, light: "day" }, { fn: S13, light: "day" }, { fn: S14, light: "lab" }, { fn: LINEUP },
];

// cameras (v8: glides through [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut). Shot 1 starts and shot 14 ends on K0.
const K0: [number, number, number, number, number] = [0, 640, 1180, 1.25, 0];
const C = (kr: [number, number, number, number, number][], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr, whips, hits });
export const GREATBATCH_CAMS: Cam[] = [
  C([K0, [0.22, 620, 1200, 1.35, 1], [0.44, 580, 1000, 1.5, -1], [0.54, 570, 920, 1.62, 0], [0.55, 540, 960, 1.15, 0], [0.79, 540, 980, 1.0, 0], [0.8, 540, 900, 1.15, 0], [1, 540, 1000, 1.0, 0]], [0.55, 0.8], [0.68]),
  C([[0, 540, 600, 1.3, 0], [0.22, 540, 1000, 1.05, 0], [0.39, 540, 1150, 1.0, 0], [0.4, 420, 1350, 1.25, 0], [0.72, 520, 1350, 1.12, 2], [1, 640, 1250, 1.3, -2]], [0.4]),
  C([[0, 540, 960, 1.0, 0], [0.35, 540, 960, 1.08, 0], [0.36, 540, 1000, 0.95, 0], [0.71, 600, 1150, 1.0, 0], [0.72, 540, 1000, 1.0, 0], [1, 500, 1260, 1.6, 0]], [0.36, 0.72], [0.56]),
  C([[0, 520, 1350, 1.15, 0], [0.11, 600, 1300, 1.3, 0], [0.21, 560, 1300, 1.2, 2], [0.22, 540, 960, 1.0, 0], [0.6, 540, 1000, 1.1, 0], [1, 540, 960, 1.2, 0]], [0.22], [0.12, 0.31]),
  C([[0, 520, 1150, 1.2, 0], [0.51, 560, 1050, 1.5, 2], [0.52, 540, 900, 1.0, 0], [0.8, 540, 1100, 1.1, 0], [1, 540, 1200, 1.25, 0]], [0.52]),
  C([[0, 760, 1400, 1.25, 0], [0.32, 560, 1450, 1.15, 0], [0.61, 420, 1450, 1.3, -2], [0.62, 540, 1300, 1.1, 0], [1, 560, 1250, 1.2, 0]], [0.62], [0.66]),
  C([[0, 540, 900, 1.1, 0], [0.21, 540, 900, 1.0, 0], [0.22, 600, 1350, 1.1, 0], [0.47, 520, 1400, 1.2, -2], [0.48, 540, 1350, 1.2, 0], [0.8, 540, 1300, 1.25, 0], [1, 540, 1250, 1.45, 2]], [0.22, 0.48], [0.83]),
  C([[0, 560, 1350, 1.1, 0], [0.18, 680, 1350, 1.2, 0], [0.19, 600, 1150, 1.15, 0], [0.49, 580, 1050, 1.35, 0], [0.5, 540, 1250, 1.0, 0], [0.8, 520, 1300, 1.15, 0], [1, 480, 1320, 1.3, -2]], [0.19, 0.5]),
  C([[0, 500, 1400, 1.1, 0], [0.44, 520, 1350, 1.25, 2], [0.45, 560, 1180, 1.35, 0], [1, 560, 1200, 1.5, 0]], [0.45], [0.52, 0.67, 0.82]),
  C([[0, 540, 1450, 1.15, 0], [0.33, 520, 1450, 1.25, 0], [0.34, 560, 1400, 1.1, 0], [1, 600, 1350, 1.25, 0]], [0.34]),
  C([[0, 540, 1350, 1.05, 0], [0.47, 540, 1300, 1.2, 0], [0.48, 540, 1350, 1.2, 0], [0.71, 480, 1500, 1.35, -6], [0.72, 540, 960, 1.0, 0], [1, 540, 1000, 1.15, 0]], [0.72], [0.67]),
  C([[0, 600, 1100, 1.0, 0], [0.35, 560, 1150, 1.15, 0], [0.36, 520, 1400, 1.1, 0], [0.79, 620, 1380, 1.25, 2], [0.8, 560, 1450, 1.05, 0], [1, 680, 1450, 1.15, 0]], [0.36, 0.8]),
  C([[0, 440, 1450, 1.15, 0], [0.33, 560, 1450, 1.2, 0], [0.34, 420, 1450, 1.15, 0], [0.48, 640, 1500, 1.15, 0], [0.59, 820, 1450, 1.25, 0], [0.6, 420, 1450, 1.1, 0], [0.78, 640, 1500, 1.15, 0], [1, 820, 1450, 1.25, 0]], [0.34, 0.6], [0.5, 0.88]),
  C([[0, 540, 1100, 1.5, 0], [0.55, 540, 1300, 1.0, 0], [0.56, 640, 1180, 1.0, 0], [0.85, 640, 1180, 1.15, 0], [1, 640, 1180, 1.25, 0]], [0.56]),
];

// words lit in the caption colour (lower case, letters/digits only)
export const GREATBATCH_KEYS: string[][] = [["box", "tiny", "wrong", "beat", "heart"], ["1956", "buffalo", "wilson", "greatbatch", "heart"],
  ["tenthousandohm", "ten-thousand-ohm", "hundred", "wrong", "stripe"], ["blips", "pulse", "silence", "over"], ["stares", "realizes", "heart"],
  ["outside", "body", "radio"], ["two", "nobody", "chardack", "yes"], ["quits", "savings", "thousand", "hand", "barn"], ["wife", "tapping", "pencil"],
  ["dog", "rhythm"], ["1960", "henefelt", "seventyseven", "seventy-seven", "blacking", "beat"], ["inside", "pulse", "strong", "steady", "home"],
  ["factory", "bowling", "thirty", "strong"], ["today", "hundreds", "thousands", "pacemaker", "wrong", "part"]];
