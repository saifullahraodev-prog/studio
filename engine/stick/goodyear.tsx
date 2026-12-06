// Stickbelievable Short #8: Charles Goodyear and vulcanized rubber (vertical 1080x1920).
// Owner 2026-12-06: "more smoothness... camera movement and character design perfection and objects more good looking and
// professional and the story that keeps the audience in loop". -> char v8 (mitten hands), camera v8 (glides through its keys,
// whips settle), goodyear-kit (material gradients, one shadow side, one highlight, contact shadows), heat/goo FX (fx.tsx).
// Loop: "...one blob of rubber on a hot stove. / This blob of rubber just landed on a red-hot stove." Shot 14 ends on the blob
// sliding off the spoon (StoveECU p -1 -> 0); shot 1 starts on the same frame and lets it fall (p 0 -> 1).
import React from "react";
import { INK, Kit, Pose, Stick } from "./char";
import { Glow, LIGHT, Light, Lyr, Rain, Rays, Screen, Sky, Snowfall } from "./cine";
import { cl, ez, O, P, lerpP, popS, rnd, T, walkP } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { Doc } from "./cochrane-kit";
import { Calendar, Hand } from "./props";
import { AerialRoads, Gavel, RED } from "./benedictus-kit";
import { DustPuff, Drips, FallStreaks, Glints, ImpactFlash, Shatter, Shimmer, Sizzle, Sparks, SteamRise, Strand, CrackWeb } from "./fx";
import { Anvil, Ball, Bars, Blob, Books, Boot, BRICK, CellWall, Chair, Coat, Coin, CURED, GOO, Headstone, Hose, IOU, Jar, Kitchen, KIT_FLOOR, KTable,
  MailBag, mixC, PawnShop, Pot, RAW, ShopFront, Spoon, Stove, StoveGlow, STOVE_TOP, SULFUR, Teacup, Tire, Factory, WOOD, WOOD_D, Tx } from "./goodyear-kit";
import { shadeOf } from "./char";
import type { Cam } from "./ShortVideo";

type ShotFn = React.FC<{ t: number; d: number }>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };
const spr = (q: number) => (q <= 0 ? 0 : 1 - Math.exp(-5 * q) * Math.cos(9 * q)); // overshoot-and-settle 0..1
const eo = (x: number) => 1 - Math.pow(1 - cl(x), 3);

// ---------- cast (v8: smooth bodies + mitten hands) ----------
const V8 = { soft: true, body: "v8" as const, shoe: "#2E2420" };
export const GOODYEAR: Kit = { ...V8, coat: "suit", shirt: "#3A4152", sleeve: "#3A4152", pants: "#5A4A3C", bow: true, hair: "side", hairC: "#4A3424" };
const GY_POOR: Kit = { ...GOODYEAR, shirt: "#4A4A4E", sleeve: "#4A4A4E", pants: "#5E5246" };
const WIFE: Kit = { ...V8, gown: "#6E5A78", shirt: "#6E5A78", sleeve: "#6E5A78", puff: true, hair: "bun", hairC: "#5A3A2A", lips: true, lashes: true, apron: "#EDE3CF" };
const GENT: Kit = { ...V8, hat: "top", stache: true, shirt: "#2A2D33", coat: "suit", tie: "#6E2F45", sleeve: "#2A2D33", pants: "#3A3A44", skin: "#E8C9A8" };
const LADY: Kit = { ...V8, gown: "#5B7A8C", shirt: "#5B7A8C", sleeve: "#5B7A8C", puff: true, hat: "lady", lips: true, lashes: true };
const WORKER: Kit = { ...V8, hat: "cap", shirt: "#7A6A52", sleeve: "#7A6A52", pants: "#3E3A36", stache: true };
const PAWN: Kit = { ...V8, shirt: "#5A4A3A", sleeve: "#5A4A3A", glasses: true, hair: "bald", stache: true, apron: "#3E3A36", pants: "#3A3A44" };
const COPY = (c: string, tie: string): Kit => ({ ...V8, hat: "top", shirt: c, coat: "suit", tie, sleeve: c, pants: c, stache: true });
const BRONZE = "#A8743E";
const VULCAN: Kit = { ...V8, still: true, skin: "#C08A50", shirt: BRONZE, sleeve: BRONZE, pants: BRONZE, shoe: shadeOf(BRONZE, 0.8), hair: "curls", hairC: shadeOf(BRONZE, 0.7), apron: shadeOf(BRONZE, 0.85) };
const ST = (o: { kit?: Kit; t: number; x: number; y: number; s: number; id: string; pose?: Partial<Pose> | Pose; expr?: any; fx?: any[]; look?: number; hold?: React.ReactNode; holdL?: React.ReactNode; flip?: boolean; talk?: number; shadow?: boolean }) =>
  <Stick trait="none" pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit ?? GOODYEAR} look={o.look} hold={o.hold} holdL={o.holdL} flip={o.flip} talk={o.talk} shadow={o.shadow} />;
// pose blends: PB eases, PS overshoots and settles (follow-through, no dead stops)
const PB = (a: Partial<Pose>, b: Partial<Pose>, k: number) => lerpP(P(a), P(b), ez(k));
const PS = (a: Partial<Pose>, b: Partial<Pose>, q: number) => lerpP(P(a), P(b), spr(q));
const handAt = (x: number, y: number, s: number, a: [number, number]): [number, number] => {
  const r = Math.PI / 180, sy = y - 246 * s;
  return [x + (Math.sin(a[0] * r) * 64 + Math.sin((a[0] + a[1]) * r) * 60) * s, sy + (Math.cos(a[0] * r) * 64 + Math.cos((a[0] + a[1]) * r) * 60) * s];
};
// arm presets that read well side-on (the front arm never crosses the face)
const AKIMBO = { armR: [62, -122] as [number, number], armL: [-58, 118] as [number, number] }; // hands on hips
const HANDS_UP = { armR: [100, 60] as [number, number], armL: [-100, -60] as [number, number] }; // shock / panic, hands beside the head
const CHEER = { armR: [110, 30] as [number, number], armL: [-110, -30] as [number, number] };
// fixed size rules: stove and blob are always the same size against the man at scale s
const SREL = 0.62, BREL = 0.5;

// ---------- the Woburn workroom (1839): brick wall, window, bench of jars. Floor at KIT_FLOOR ----------
const Workroom: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={mixC(BRICK, "#6E5A50", 0.45)} />
    {Array.from({ length: 30 }).map((_, r) => Array.from({ length: 12 }).map((_, c) => <rect key={`${r}-${c}`} x={-400 + c * 170 + (r % 2) * 85} y={-400 + r * 70} width={160} height={60} rx={6}
      fill={mixC(mixC(BRICK, "#6E5A50", 0.45), "#3A2A24", rnd(r * 12 + c) * 0.25)} />))}
    <rect x={620} y={420} width={360} height={480} fill="#C9D7E3" stroke={WOOD_D} strokeWidth={20} />
    <path d="M800 420 V 900 M 620 660 H 980" stroke={WOOD_D} strokeWidth={12} />
    <path d="M620 900 V 820 Q 700 780 780 830 Q 880 790 980 820 V 900 Z" fill="#E9EEF2" />
    <path d="M640 440 L 760 440 L 640 600 Z" fill="#fff" opacity={0.3} />
    <rect x={40} y={700} width={460} height={24} fill={WOOD} stroke={INK} strokeWidth={5} />
    {[["SULFUR", SULFUR], ["LIME", "#EFEAE0"], ["GUM", RAW], ["LEAD", "#B8B4AE"]].map(([l, c], i) => <Jar key={i} x={100 + i * 110} y={700} s={0.9} label={l} powder={c} id={`${id}-j${i}`} />)}
    <rect x={-400} y={1300} width={1900} height={420} fill={WOOD_D} /><rect x={-400} y={1290} width={1900} height={16} fill={WOOD} stroke={INK} strokeWidth={4} />
    <defs><linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3E2A" /><stop offset="1" stopColor="#3A281B" /></linearGradient></defs>
    <rect x={-400} y={KIT_FLOOR} width={1900} height={800} fill={`url(#${id}-fl)`} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M-400 ${KIT_FLOOR + 40 + i * i * 22} H 1500`} stroke="#2E2016" strokeWidth={5} />)}
    <path d={`M-400 ${KIT_FLOOR} H 1500`} stroke={INK} strokeWidth={5} />
    <ellipse cx={380} cy={560} rx={260} ry={200} fill="#FFE7A8" opacity={0.08 + 0.02 * Math.sin(t * 0.2)} />
  </g>
);

// a close-up arm coming in from off screen: sleeve tube + white mitten hand with an ink edge (points along +x at rot 0)
const ArmHand: React.FC<{ x: number; y: number; rot: number; s?: number; grip?: "point" | "pinch" | "open" | "fist"; sleeve?: string; len?: number }> = ({ x, y, rot, s = 1, grip = "fist", sleeve = "#3A4152", len = 900 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M${-len} 0 L -20 0`} stroke={INK} strokeWidth={74} strokeLinecap="round" /><path d={`M${-len} 0 L -20 0`} stroke={sleeve} strokeWidth={64} strokeLinecap="round" />
    <path d={`M${-len} -18 L -40 -18`} stroke="#fff" strokeWidth={6} opacity={0.15} strokeLinecap="round" />
    <rect x={-40} y={-34} width={26} height={68} rx={10} fill="#F4EEDF" stroke={INK} strokeWidth={5} />
    <g transform="translate(-4 0) scale(1.07)"><Hand x={0} y={0} s={1} rot={0} grip={grip} c={INK} arm={8} /></g>
    <Hand x={0} y={0} s={1} rot={0} grip={grip} c="#FBF8F1" arm={8} />
  </g>
);
// thermometer on a wall: k = 0..1 level (hot = red, cold = blue)
const Thermo: React.FC<{ x: number; y: number; k: number; hot?: boolean }> = ({ x, y, k, hot }) => {
  const c = hot ? "#D7263D" : "#2F6FB5";
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-330} width={92} height={400} rx={20} fill="#F4EEDF" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M14 ${-270 + i * 50} h 20`} stroke={INK} strokeWidth={4} />)}
    <rect x={-12} y={-290} width={24} height={300} rx={12} fill="#fff" stroke={INK} strokeWidth={4} />
    <rect x={-6} y={-290 * k} width={12} height={290 * k + 10} fill={c} />
    <circle cx={0} cy={22} r={26} fill={c} stroke={INK} strokeWidth={5} /><circle cx={-8} cy={14} r={7} fill="#fff" opacity={0.6} />
  </g>;
};
// ---------- THE STOVE MOMENT (shared by shot 14's ending, shot 1's hook and shot 7) ----------
// ECU of the stovetop. p -1..0: the blob slides off the spoon; 0..1: it falls onto the plate (contact at p = 1).
// after contact: tau = frames since contact; melt / cure / poke drive the blob; heat = stove glow
const PLATE_Y = 1330, STS = 3.0, BS = STS * (BREL / SREL);
const StoveECU: React.FC<{ t: number; id: string; p?: number; tau?: number; melt?: number; cure?: number; poke?: number; heat?: number; sulfur?: boolean; drip?: number; steam?: number; fire?: number; behind?: React.ReactNode }> =
  ({ t, id, p = 1, tau = -1, melt = 0, cure = 0, poke = 0, heat = 0.75, sulfur = true, drip = 0, steam = 0, fire = 0.75, behind }) => {
  const slide = cl(p + 1), fall = cl(p), bx = p < 0 ? 770 - slide * slide * 70 : 700 - fall * 160, by = p < 0 ? 610 + slide * slide * 30 : 640 + fall * fall * (PLATE_Y - 640);
  const rot = p < 0 ? -20 + slide * 30 : 10 + fall * 25 - (fall >= 1 ? 35 : 0), landed = p >= 1;
  const sq = tau < 0 ? 0 : Math.exp(-tau / 5) * Math.cos(tau * 0.8), wob = tau < 0 ? 0 : Math.exp(-tau / 14) * 2;
  return (
    <g>
      <Sky l="interior" id={`${id}-s`} />
      <Lyr id={`${id}-b`} z={2.6} haze={LIGHT.interior.haze}><g transform="translate(540 900) scale(1.7) translate(-400 -900)"><Workroom t={t} id={`${id}-w`} /></g></Lyr>
      <StoveGlow x={540} y={PLATE_Y + 300} r={700} t={t} amt={heat * 0.8} id={`${id}-g`} />
      {behind}
      <Lyr id={`${id}-st`} z={0}><Stove x={480} y={PLATE_Y + STOVE_TOP * STS} s={STS} t={t} heat={heat} fire={fire} id={`${id}-stv`} pipe={false} /></Lyr>
      <Shimmer x={540} y={PLATE_Y - 20} w={520} h={700} t={t} amt={heat * 0.8} />
      {/* the spoon (only before the drop) */}
      {p < 0.5 && (() => { const sr = -62 + slide * 22 + (p > 0 ? p * 30 : 0), a = (sr * Math.PI) / 180, L = 140 * 2.2, ox = p > 0 ? p * 260 : 0, oy = p > 0 ? -p * 160 : 0;
        const tipX = 770 + ox, tipY = 620 + oy; // the bowl centre
        return <g transform={`translate(${tipX - Math.sin(a) * L} ${tipY + Math.cos(a) * L})`}><ArmHand x={0} y={0} rot={sr - 90} s={1.4} grip="fist" /><Spoon s={2.2} rot={sr} /></g>; })()}
      {!landed && <FallStreaks x={bx} y={by - 260} k={fall > 0.15 && fall < 0.97 ? 1 : 0} w={160} len={300} />}
      {landed && <Drips pts={[[540 - 120 * (1 + melt * 0.9), PLATE_Y], [540 + 110 * (1 + melt * 0.9), PLATE_Y], [540 + 30, PLATE_Y]]} t={t} grow={drip} len={160} color={mixC(RAW, CURED, cure)} w={26} />}
      <Blob x={landed ? 540 : bx} y={landed ? PLATE_Y : by} s={BS} id={`${id}-bl`} t={t} rot={landed ? 0 : rot} melt={melt} cure={cure} poke={poke} wob={wob} sq={sq} />
      {sulfur && <g opacity={1 - cure * 0.6}>{Array.from({ length: 12 }).map((_, i) => { const a = rnd(i + 2) * Math.PI, r = rnd(i + 5) * 0.8;
        return <circle key={i} cx={(landed ? 540 : bx) + Math.cos(a) * 90 * r * (1 + melt * 0.8)} cy={(landed ? PLATE_Y : by) - Math.sin(a) * 90 * r * (1 - melt * 0.5) - 6} r={5} fill={SULFUR} stroke={INK} strokeWidth={2} />; })}</g>}
      {landed && <Sizzle x0={540 - 150 * (1 + melt * 0.8)} x1={540 + 150 * (1 + melt * 0.8)} y={PLATE_Y} t={t} amt={tau < 0 ? 0 : Math.max(0.35, 1 - tau / 40) * (1 - cure * 0.5)} n={18} />}
      {landed && <SteamRise x={540} y={PLATE_Y - 60} t={t} amt={Math.max(steam, tau < 0 ? 0 : Math.exp(-tau / 30))} h={760} w={220} id={`${id}-sm`} />}
      {tau >= 0 && <ImpactFlash x={560} y={PLATE_Y - 40} k={tau / 10} r={240} color="#FFE2B0" />}
    </g>
  );
};

// ============ SHOTS ============
// 1 HOOK: the blob drops onto the red-hot plate (camera rides down) -> SIZZLE -> it starts to sag and drip ("it should melt")
//   -> the drips pull back, it firms and darkens; a finger pokes it and it springs back ("it doesn't")
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, hit = 0.26, tau = t - hit * d;
  if (u < hit) return <StoveECU t={t} id="s1" p={u / hit} />;
  const sag = kk(u, 0.56, 0.74) * (1 - kk(u, 0.8, 0.88)), cure = kk(u, 0.8, 0.95), pk = u > 0.89 ? Math.sin(cl((u - 0.89) / 0.07) * Math.PI) : 0;
  return <g>
    <StoveECU t={t} id="s1" tau={tau} melt={sag * 0.42} cure={cure * 0.55} poke={pk * 0.8} drip={sag} steam={0.35} />
    <Burst x={780} y={1000} s={popS(t, hit * d + 1) * 0.42 * (u < 0.45 ? 1 : 0)} text="SSSS!" size={120} fill="#FFD23F" color={RED} rot={8} />
    {u > 0.85 && <ArmHand x={700 - 34 * pk + 60 * (1 - kk(u, 0.85, 0.89))} y={1100 + 50 * pk - 90 * (1 - kk(u, 0.85, 0.89))} s={1.25} rot={125} grip="point" />}
    {u > 0.89 && <Glints t={t} pts={[[470, 1260], [600, 1240]]} s={1.1 * kk(u, 0.9, 0.96)} />}
  </g>;
};
// 2: the 1830s rubber craze (shop window: boots, coat, mailbag pop in) -> SUMMER: a boot slumps into a puddle, a shoe sticks
//    -> WINTER: a frozen boot is bent: CRACK, it breaks
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.63, 0.8]);
  if (c === 0) return <g>
    <Sky l="day" id="s2s" />
    <Lyr id="s2far" z={1.6} haze={LIGHT.day.haze}>{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-300 + i * 300} y={500 + (i % 3) * 60} width={260} height={1400} fill={["#B59A82", "#A88A74", "#C2A890"][i % 3]} stroke={INK} strokeWidth={5} />)}</Lyr>
    <Lyr id="s2shop" z={0}>
      <ShopFront x={40} y={1720} w={1000} sign="INDIA RUBBER GOODS" id="s2f">
        <g transform={`translate(140 -140) scale(${spr((u - 0.36) * 5)})`}><Boot x={0} y={0} s={1.5} id="s2b1" /></g>
        <g transform={`translate(330 -140) scale(${spr((u - 0.43) * 5)})`}><Coat x={0} y={0} s={1.2} id="s2c1" /></g>
        <g transform={`translate(510 -140) scale(${spr((u - 0.52) * 5)})`}><MailBag x={0} y={0} s={1.2} id="s2m1" /></g>
      </ShopFront>
      <rect x={-400} y={1720} width={1900} height={600} fill="#8A8278" /><path d="M-400 1720 H 1500" stroke={INK} strokeWidth={5} />
    </Lyr>
    {ST({ t, x: 960, y: 1880, s: 1.3, id: "s2g", kit: GENT, expr: "happy", look: -6, flip: true, pose: { armR: [40, 60] } })}
    {ST({ t, x: 760, y: 1900, s: 1.3, id: "s2l", kit: LADY, expr: "starry", look: -6, flip: true, pose: { armR: [100, 20] } })}
    <Screen><Tag x={60} y={1700} k={kk(u, 0.03, 0.15)} text="AMERICA · 1830s" size={52} /></Screen>
  </g>;
  if (c === 1) { const v = (u - 0.63) / 0.17, m = kk(v, 0.05, 0.85);
    return <g>
      <Sky l="sunset" id="s2s2" />
      <Glow id="s2sun" x={820} y={420} r={260} color="#FFE08A" op={0.9} />
      <circle cx={820} cy={420} r={110} fill="#FFD56A" stroke={INK} strokeWidth={5} />
      <Lyr id="s2st" z={0}><rect x={-400} y={1500} width={1900} height={900} fill="#C9B79A" /><path d="M-400 1500 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      <Shimmer x={540} y={1500} w={900} h={900} t={t} amt={1} />
      <Boot x={420} y={1500} s={2.6} id="s2mb" melt={m} />
      <Thermo x={860} y={1380} k={0.92} hot />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.35)} text="SUMMER" size={56} /></Screen>
    </g>; }
  const v = (u - 0.8) / 0.2, bendK = kk(v, 0.1, 0.45), br = v > 0.48 ? (t - (0.8 + 0.48 * 0.2) * d) : -1;
  return <g>
    <Sky l="snow" id="s2s3" />
    <Lyr id="s2fs" z={1.4} haze={LIGHT.snow.haze}><Snowfall t={t} layer="far" n={40} /></Lyr>
    <Lyr id="s2gr" z={0}><rect x={-400} y={1500} width={1900} height={900} fill="#EEF2F6" /><path d="M-400 1500 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
    {ST({ t, x: 300, y: 1560, s: 1.7, id: "s2w", kit: GENT, expr: br < 0 ? "determined" : "shocked", look: 6, pose: br < 0 ? { armR: [lerp(60, 100, bendK), 40], armL: [lerp(40, 80, bendK), 50] } : HANDS_UP })}
    <Thermo x={900} y={1420} k={0.1} />
    {br < 0 ? <g transform={`translate(570 1220) rotate(${-bendK * 18})`}><Boot x={0} y={0} s={1.8} id="s2fb" frost={1} crack={kk(v, 0.3, 0.48)} /></g>
      : <g>{[0, 1].map((k) => <g key={k} transform={`translate(${570 + (k ? 1 : -1) * br * 6} ${1220 + br * br * 0.9}) rotate(${(k ? 1 : -1) * br * 3})`}>
        <clipPath id={`s2cl${k}`}><rect x={k ? -4 : -200} y={-400} width={200} height={600} /></clipPath><g clipPath={`url(#s2cl${k})`}><Boot x={0} y={0} s={1.8} id={`s2fh${k}`} frost={1} crack={1} /></g></g>)}
        <Shatter x={570} y={1080} r={70} tau={br} seed={5} fill="#3E3A36" power={0.8} />
        <ImpactFlash x={570} y={1080} k={br / 10} r={200} color="#DCEBF5" /></g>}
    {br >= 0 && <Burst x={780} y={1060} s={popS(t, (0.8 + 0.48 * 0.2) * d) * 0.45} text="CRACK!" size={120} fill="#FFD23F" color={RED} rot={-6} />}
    <Lyr id="s2fn" z={-0.5}><Snowfall t={t} layer="near" n={14} /></Lyr>
    <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.35)} text="WINTER" size={56} /></Screen>
  </g>;
};
// 3: outside his closed hardware shop: empty pockets, a moth -> the kitchen: his wife watches him take over her stove
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.64]);
  if (c === 0) { const v = u / 0.64, pk = kk(v, 0.45, 0.62);
    return <g>
      <Sky l="day" id="s3s" />
      <Lyr id="s3shop" z={0.6} haze={LIGHT.day.haze}><ShopFront x={60} y={1720} w={960} sign="GOODYEAR & SON · HARDWARE" c="#4E5A6A" id="s3f" closed>
        {[0, 1, 2].map((i) => <rect key={i} x={80 + i * 150} y={-260} width={110} height={120} rx={8} fill="#C9C2B4" stroke={INK} strokeWidth={4} opacity={0.5} />)}</ShopFront>
        <rect x={-400} y={1720} width={1900} height={600} fill="#8A8278" /><path d="M-400 1720 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      {ST({ t, x: 470, y: 1820, s: 1.9, id: "s3g", kit: GY_POOR, expr: pk > 0.5 ? (v > 0.8 ? "determined" : "sad") : "worried", look: v > 0.8 ? 6 : 0,
        pose: v < 0.8 ? PB({ armR: [12, -6], armL: [-12, 6] }, { armR: [34, -20], armL: [-34, 20], hipY: 4 }, pk) : PS({ armR: [40, 30], armL: [-40, 30] }, { armR: [100, 40], armL: [-30, 20], tilt: 6 }, (v - 0.8) * 4),
        hold: v > 0.8 ? <g transform="translate(14 -10) rotate(-8)"><Boot x={0} y={70} s={0.6} id="s3hb" melt={0.1} /></g> : undefined })}
      {pk > 0 && v < 0.8 && [[-1, 410], [1, 540]].map(([sd, px]) => <path key={px} d={`M${px} 1560 q ${sd * 30} 6 ${sd * 22} 60 q ${-sd * 26} 10 ${-sd * 40} -8 Z`} fill="#F4EEDF" stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={pk} />)}
      {pk > 0.3 && v < 0.85 && (() => { const q = cl((v - 0.5) / 0.35), mx = 560 + q * 220 + Math.sin(t * 1.3) * 30, my = 1640 - q * 520;
        return <g transform={`translate(${mx} ${my})`}><ellipse cx={-14} cy={0} rx={18} ry={8 + 6 * Math.abs(Math.sin(t * 1.6))} fill="#BFB6A0" stroke={INK} strokeWidth={3} /><ellipse cx={14} cy={0} rx={18} ry={8 + 6 * Math.abs(Math.sin(t * 1.6 + 0.4))} fill="#BFB6A0" stroke={INK} strokeWidth={3} /><ellipse rx={5} ry={12} fill={INK} /></g>; })()}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.08, 0.3)} text="CHARLES GOODYEAR" size={50} /></Screen>
    </g>; }
  const v = (u - 0.64) / 0.36, put = kk(v, 0.2, 0.5);
  return <g>
    <Sky l="interior" id="s3s2" />
    <Lyr id="s3k" z={0}><Kitchen t={t} id="s3kit" /></Lyr>
    <Stove x={780} y={KIT_FLOOR} s={1.75 * SREL} t={t} heat={0.5} id="s3stv" />
    {ST({ t, x: 210, y: 1860, s: 1.75, id: "s3w", kit: WIFE, expr: v < 0.45 ? "sly" : "angry", look: 6, pose: { ...AKIMBO, lean: -3 } })}
    {ST({ t, x: 560, y: 1860, s: 1.75, id: "s3g2", expr: "happy", look: 6, pose: PB({ armR: [60, 40], armL: [40, 50] }, { armR: [80, 20], armL: [60, 30], lean: 8 }, put),
      hold: put < 1 ? <g transform="translate(20 0)"><Pot x={0} y={40} s={0.55} t={t} id="s3pot" boil={0} /></g> : undefined })}
    {put >= 1 && <Pot x={800} y={KIT_FLOOR - STOVE_TOP * 1.75 * SREL} s={0.62} t={t} id="s3pot2" boil={0.4} />}
    <Screen><Tag x={60} y={1600} k={kk(v, 0.12, 0.35)} text="HIS LAB?" size={52} /></Screen>
    <Screen><Tag x={60} y={1700} k={kk(v, 0.45, 0.65)} text="HIS WIFE'S KITCHEN" size={52} /></Screen>
  </g>;
};
// 4: powders tipped into the bubbling pot -> the spoon lifts a string of goo that sags and drips -> time-lapse: failed batches pile up, stink
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) { const v = u / 0.45, tip1 = kk(v, 0.05, 0.25) * (1 - kk(v, 0.45, 0.55)), tip2 = kk(v, 0.5, 0.7);
    return <g>
      <Sky l="interior" id="s4s" />
      <Lyr id="s4k" z={1.8} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.6) translate(-640 -1200)"><Kitchen t={t} id="s4kit" /></g></Lyr>
      <StoveGlow x={540} y={1600} r={600} t={t} amt={0.6} id="s4g" />
      <Stove x={540} y={2300} s={2.2} t={t} heat={0.6} id="s4stv" pipe={false} />
      <Pot x={540} y={2300 - STOVE_TOP * 2.2} s={2.4} t={t} id="s4pot" boil={1} />
      <SteamRise x={540} y={1260} t={t} amt={0.7} h={700} w={260} id="s4sm" />
      <g transform={`translate(${260 + tip1 * 80} ${900 - tip1 * 40}) rotate(${tip1 * 120})`}><ArmHand x={-150} y={-60} rot={0} grip="fist" /><Jar x={0} y={0} s={2} label="MAGNESIA" powder="#EFEAE0" id="s4j1" /></g>
      {tip1 > 0.6 && Array.from({ length: 22 }).map((_, i) => { const q = ((t * 0.05 + i / 22) % 1); return <circle key={i} cx={430 + q * 40 + Math.sin(i) * 14} cy={860 + q * 380} r={6} fill="#EFEAE0" stroke={INK} strokeWidth={2} />; })}
      <g transform={`translate(${820 - tip2 * 80} ${900 - tip2 * 40}) rotate(${-tip2 * 120})`}><ArmHand x={150} y={-60} rot={180} grip="fist" /><Jar x={0} y={0} s={2} label="LIME" powder="#E3E7D9" id="s4j2" /></g>
      {tip2 > 0.6 && Array.from({ length: 22 }).map((_, i) => { const q = ((t * 0.05 + i / 22) % 1); return <circle key={i} cx={650 - q * 40 + Math.sin(i) * 14} cy={860 + q * 380} r={6} fill="#E3E7D9" stroke={INK} strokeWidth={2} />; })}
    </g>; }
  const v = (u - 0.45) / 0.55, lift = kk(v, 0.0, 0.3), lap = kk(v, 0.45, 1), n = Math.floor(lap * 7);
  return <g>
    <Sky l="interior" id="s4s2" />
    <Lyr id="s4k2" z={0}><Kitchen t={t} id="s4kit2" furn={0} /></Lyr>
    <Stove x={800} y={KIT_FLOOR} s={1.75 * SREL} t={t} heat={0.6} id="s4stv2" />
    <Pot x={820} y={KIT_FLOOR - STOVE_TOP * 1.75 * SREL} s={0.62} t={t} id="s4pot2" boil={0.8} />
    {/* failed batches pile up on the table (time-lapse) */}
    <KTable x={330} y={KIT_FLOOR} s={1}>{Array.from({ length: n }).map((_, i) => <Blob key={i} x={-110 + (i % 4) * 70} y={-Math.floor(i / 4) * 30} s={0.75} id={`s4fb${i}`} melt={0.6 + rnd(i) * 0.3} t={t} rot={(rnd(i + 4) - 0.5) * 10} />)}</KTable>
    {ST({ t, x: 600, y: 1860, s: 1.75, id: "s4g", expr: lap > 0.5 ? "sad" : "worried", look: 6, pose: PB({ armR: [70, 30] }, { armR: [112, -18], lean: -2 }, lift),
      hold: <g transform="rotate(40)"><Spoon s={0.55} rot={0} goo={GOO} /></g> })}
    {lift > 0 && lap < 0.4 && (() => { const hx = 600 + 150, hy = 1600 - lift * 260; return <Strand a={[820, KIT_FLOOR - STOVE_TOP * 1.75 * SREL - 60]} b={[hx + 40, hy - 40]} w={16} sag={40 + lift * 60} color={GOO} snap={kk(v, 0.3, 0.42)} />; })()}
    {ST({ t, x: 150, y: 1860, s: 1.75, id: "s4w", kit: WIFE, expr: lap > 0.2 ? "worried" : "calm", look: 6, pose: lap > 0.2 ? { armR: [92 + Math.sin(t * 0.5) * 14, 48], armL: [-58, 118], lean: -6 } : AKIMBO })}
    {lap > 0.1 && [0, 1, 2].map((i) => { const q = (t * 0.02 + i / 3) % 1; return <path key={i} d={`M${760 + i * 40} ${1200 - q * 300} q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke="#7BA05B" strokeWidth={8} strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.9} />; })}
    <Screen><Tag x={60} y={1700} k={kk(v, 0.5, 0.7)} text={`BATCH No. ${12 + n * 9}`} size={50} /></Screen>
  </g>;
};
// 5: the chair and table slide out -> schoolbooks on the pawn counter -> the empty kitchen: only the teacups -> he mixes in a teacup
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.2, 0.47, 0.72]);
  if (c === 0) { const v = u / 0.2, go = kk(v, 0.25, 0.85);
    return <g>
      <Sky l="interior" id="s5s" />
      <Lyr id="s5k" z={0}><Kitchen t={t} id="s5kit" furn={0} /></Lyr>
      <g transform={`translate(${go * 1100} 0)`}><Chair x={160} y={KIT_FLOOR} s={1} rot={go * 8} /><KTable x={330} y={KIT_FLOOR} s={1} rot={go * 4} /></g>
      {go > 0.05 && go < 0.95 && [0, 1, 2].map((i) => <path key={i} d={`M${100 + go * 1100 - 120} ${1520 + i * 60} h -160`} stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
      {ST({ t, x: 760, y: 1860, s: 1.75, id: "s5g", kit: GY_POOR, flip: true, expr: "sad", look: -6, pose: { armR: [lerp(20, 112, kk(v, 0.6, 0.9)), lerp(10, 42, kk(v, 0.6, 0.9)) + Math.sin(t * 0.6) * 18] } })}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.1, 0.4)} text="SOLD" size={56} /></Screen>
    </g>; }
  if (c === 1) { const v = (u - 0.2) / 0.27, slam = 0.55, bk = kk(v, 0.2, slam);
    return <g>
      <Sky l="interior" id="s5s2" />
      <Lyr id="s5p" z={0}><PawnShop t={t} id="s5pawn" /></Lyr>
      {ST({ t, x: 700, y: 1500, s: 1.6, id: "s5pb", kit: PAWN, flip: true, expr: "smug", look: -6, pose: { armR: [70, 40] } })}
      <rect x={-400} y={1380} width={1900} height={60} fill={WOOD} stroke={INK} strokeWidth={5} />
      <Books x={lerp(-100, 420, bk)} y={1380 - (1 - bk) * 120} s={1.3} n={4} rot={(1 - bk) * -20} />
      {v > slam && <DustPuff x={420} y={1380} k={(v - slam) * 4} s={0.9} />}
      {[0, 1, 2].map((i) => <Coin key={i} x={680 - kk(v, 0.66 + i * 0.08, 0.8 + i * 0.07) * 200} y={1360} r={26} flat={1} />)}
      <Screen><Stamp x={540} y={1050} s={popS(t, (0.2 + 0.27 * 0.6) * d) * 0.85} text="PAWNED" rot={-8} /></Screen>
    </g>; }
  if (c === 2) { const v = (u - 0.47) / 0.25;
    return <g>
      <Sky l="interior" id="s5s3" />
      <Lyr id="s5k3" z={0}><Kitchen t={t} id="s5kit3" furn={0} /></Lyr>
      <Rays id="s5r" x={800} y={600} angle={30} spread={30} op={0.35} />
      <Glints t={t} pts={[[100, 690], [276, 690], [452, 690]]} s={kk(v, 0.7, 0.9)} />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.15, 0.4)} text="KEPT: THE TEACUPS" size={50} /></Screen>
    </g>; }
  const v = (u - 0.72) / 0.28;
  return <g>
    <Sky l="interior" id="s5s4" />
    <Lyr id="s5k4" z={1.4} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.4) translate(-540 -1100)"><Kitchen t={t} id="s5kit4" furn={0} /></g></Lyr>
    {ST({ t, x: 380, y: 2060, s: 2.1, id: "s5g4", kit: GY_POOR, expr: "determined", look: 6, pose: { armR: [100 + Math.sin(t * 0.7) * 12, 60], armL: [70, 70] },
      holdL: <Teacup x={30} y={40} s={1.3} id="s5cup" goo={1} />, hold: <g transform={`rotate(${-150 + Math.sin(t * 0.7) * 10})`}><Spoon s={0.9} /></g> })}
    {ST({ t, x: 860, y: 2060, s: 2.1, id: "s5w4", kit: WIFE, flip: true, expr: "worried", look: -6, pose: { ...AKIMBO, tilt: -8 } })}
  </g>;
};
// 6: bars SLAM down -> in the cell he is still kneading a lump of rubber, determined
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.53]), slam = 0.2, dr = eo(u / slam), tau = t - slam * d;
  if (c === 0) return <g>
    <Sky l="interior" id="s6s" />
    <Lyr id="s6c" z={0.4} haze={LIGHT.interior.haze}><CellWall t={t} id="s6cw" /></Lyr>
    {ST({ t, x: 540, y: 1780, s: 1.8, id: "s6g", kit: GY_POOR, expr: u > slam ? "shocked" : "worried", look: 0, pose: u > slam ? { ...HANDS_UP, hipY: 10 } : {} })}
    <Bars drop={dr} id="s6b" />
    {tau >= 0 && <DustPuff x={540} y={1720} k={tau / 26} s={1.6} spread={2.4} />}
    <Burst x={800} y={1120} s={popS(t, slam * d + 1) * 0.42} text="CLANG!" size={120} fill="#FFD23F" color={RED} rot={-6} />
    <Screen><Tag x={60} y={1700} k={kk(u, 0.25, 0.4)} text="DEBTORS' PRISON" size={50} /></Screen>
  </g>;
  const v = (u - 0.53) / 0.47, kn = Math.sin(t * 0.35);
  return <g>
    <Sky l="interior" id="s6s2" />
    <Lyr id="s6c2" z={1.2} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.3) translate(-500 -1100)"><CellWall t={t} id="s6cw2" /></g></Lyr>
    <Rays id="s6r" x={760} y={300} angle={20} spread={20} op={0.4} />
    {ST({ t, x: 480, y: 2050, s: 2.2, id: "s6g2", kit: GY_POOR, expr: "determined", look: 4, pose: { armR: [55 + kn * 8, 75], armL: [45 - kn * 8, 85], lean: 4 },
      hold: <g transform="translate(30 -20)"><Blob x={0} y={0} s={0.9} id="s6bl" t={t} stretch={0.5 + 0.5 * kn} wob={1} /></g> })}
    <Lyr id="s6fg" z={-0.6}><Bars drop={1} id="s6b2" x0={-300} x1={1400} /></Lyr>
  </g>;
};
// 7: WOBURN 1839 (the workroom) -> he talks, waving a spoon of rubber + sulfur -> it flies off and lands on the stove
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.48, 0.84]);
  if (c === 0) { const v = u / 0.48;
    return <g>
      <Sky l="snow" id="s7s" />
      <Lyr id="s7far" z={1.4} haze={LIGHT.snow.haze}>{Array.from({ length: 5 }).map((_, i) => <g key={i}><rect x={-300 + i * 340} y={1000 + (i % 2) * 80} width={300} height={900} fill={["#C9B79A", "#B9A688", "#D2C2A6"][i % 3]} stroke={INK} strokeWidth={5} />
        <path d={`M${-320 + i * 340} ${1000 + (i % 2) * 80} L ${-150 + i * 340} ${880 + (i % 2) * 80} L ${20 + i * 340} ${1000 + (i % 2) * 80} Z`} fill="#F2F5F8" stroke={INK} strokeWidth={5} /></g>)}</Lyr>
      <Lyr id="s7fac" z={0}><g transform="translate(540 1720)"><path d="M-420 0 V -620 L 0 -860 L 420 -620 V 0 Z" fill={BRICK} stroke={INK} strokeWidth={5} />
        <path d="M-440 -620 L 0 -880 L 440 -620" fill="none" stroke="#F2F5F8" strokeWidth={26} strokeLinejoin="round" />
        {[-280, -100, 80, 260].map((wx) => <rect key={wx} x={wx} y={-440} width={100} height={150} rx={8} fill="#F2D58A" stroke={INK} strokeWidth={5} />)}
        <rect x={-80} y={-240} width={160} height={240} fill={WOOD_D} stroke={INK} strokeWidth={5} />
        <rect x={-300} y={-600} width={600} height={90} rx={8} fill="#F4EEDF" stroke={INK} strokeWidth={5} /><Tx x={0} y={-541} size={40} ls={2}>EAGLE INDIA RUBBER CO.</Tx></g>
        <rect x={-400} y={1720} width={1900} height={600} fill="#EEF2F6" /><path d="M-400 1720 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      <SteamRise x={760} y={780} t={t} amt={0.6} h={500} w={120} color="#E9EEF2" id="s7ch" />
      <Lyr id="s7sn" z={-0.3}><Snowfall t={t} layer="mid" n={30} /></Lyr>
      <Screen><Tag x={60} y={1600} k={kk(v, 0.6, 0.8)} text="WOBURN, MASSACHUSETTS" size={46} /><Tag x={60} y={1700} k={kk(v, 0.02, 0.15)} text="1839" size={56} /></Screen>
    </g>; }
  if (c === 1) { const v = (u - 0.48) / 0.36, fling = 0.55, fq = cl((v - fling) / 0.4);
    const sx = 690, sy = 1250, ex = 880, ey = KIT_FLOOR - STOVE_TOP * 1.7 * SREL, bx = lerp(sx, ex, fq), by = lerp(sy, ey, fq) - Math.sin(fq * Math.PI) * 340;
    return <g>
      <Sky l="interior" id="s7s2" />
      <Lyr id="s7w" z={0}><Workroom t={t} id="s7wr" /></Lyr>
      <StoveGlow x={880} y={1500} r={420} t={t} amt={0.6} id="s7g" />
      <Stove x={880} y={KIT_FLOOR} s={1.7 * SREL} t={t} heat={0.7} id="s7stv" />
      {ST({ t, x: 460, y: 1860, s: 1.7, id: "s7g", expr: v < fling ? "happy" : "shocked", talk: v < fling ? Math.abs(Math.sin(t * 0.55)) : undefined, look: 6,
        pose: v < fling ? { armR: [88 + Math.sin(t * 0.5) * 22, 24 + Math.sin(t * 0.5) * 16], armL: [-40, 50], lean: 4 } : PS({ armR: [132, -20] }, { armR: [96, 24], armL: [-60, -30] }, (v - fling) * 4),
        hold: <g transform={`rotate(${v < fling ? 25 + Math.sin(t * 0.5) * 20 : 60})`}><Spoon s={0.55} goo={v < fling ? RAW : undefined} /></g> })}
      {v >= fling && fq < 1 && <g><Blob x={bx} y={by} s={1.7 * BREL} id="s7fly" rot={fq * 300} t={t} /><FallStreaks x={bx} y={by - 80} k={1} w={60} len={120} /></g>}
      <Jar x={200} y={1300} s={1} label="SULFUR" powder={SULFUR} id="s7sj" />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.12, 0.5)} text="RUBBER + SULFUR" size={50} /></Screen>
    </g>; }
  const tau = t - 0.84 * d;
  return <g><StoveECU t={t} id="s7e" tau={tau} steam={0.4} /><Burst x={760} y={1000} s={popS(t, 0.84 * d + 1) * 0.4} text="SSSS!" size={120} fill="#FFD23F" color={RED} rot={8} /></g>;
};
// 8: it doesn't melt (he leans in, amazed) -> he opens the damper, the fire roars, it darkens and hardens -> HOT | COLD: it stays rubber
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.18, 0.56]);
  if (c === 0) { const v = u / 0.18;
    return <g>
      <StoveECU t={t} id="s8a" tau={60 + t} heat={0.75} steam={0.3} behind={ST({ t, x: 260, y: 1720, s: 2.6, id: "s8g", expr: "shocked", look: 8, pose: { lean: 18 + 4 * kk(v, 0, 0.6), armR: [70, 40], armL: [50, 50] }, fx: ["sparkle"] })} />
      <Glints t={t} pts={[[500, 1270], [590, 1250]]} s={kk(v, 0.2, 0.5)} />
    </g>; }
  if (c === 1) { const v = (u - 0.18) / 0.38, op = kk(v, 0.05, 0.25), roar = kk(v, 0.2, 0.4), cure = kk(v, 0.3, 0.9);
    return <g>
      <Sky l="interior" id="s8s" />
      <Lyr id="s8w" z={1.2} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.3) translate(-540 -1100)"><Workroom t={t} id="s8wr" /></g></Lyr>
      <StoveGlow x={600} y={1400} r={500 + roar * 300} t={t} amt={0.5 + roar * 0.5} id="s8g2" />
      <Stove x={600} y={2080} s={2.4 * SREL * 1.4} t={t} heat={0.6 + roar * 0.4} fire={0.6 + roar * 0.4} damper={op} id="s8stv" />
      <Blob x={612} y={2080 - STOVE_TOP * 2.4 * SREL * 1.4} s={2.4 * BREL * 1.4} id="s8bl" t={t} cure={cure} wob={0.4} />
      <SteamRise x={612} y={2080 - STOVE_TOP * 2.4 * SREL * 1.4 - 40} t={t} amt={0.3 + roar * 0.5} h={600} w={160} color={mixC("#F4F1EA", "#8A8278", cure * 0.6)} id="s8sm" />
      <Sparks x={600} y={1660} k={((t * 0.03) % 1) * roar} n={10} s={0.8} />
      {ST({ t, x: 210, y: 2000, s: 2.4, id: "s8g2", expr: cure > 0.5 ? "starry" : "determined", look: 6, pose: PB({ armR: [40, 40] }, { armR: [80, 30], lean: 10 }, op) })}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.62, 0.8)} text="IT HARDENS" size={56} /></Screen>
    </g>; }
  const v = (u - 0.56) / 0.44, pull = Math.abs(Math.sin(v * Math.PI * 2.2)), bend = Math.abs(Math.sin(v * Math.PI * 2));
  return <g>
    <Sky l="interior" id="s8s3" />
    <clipPath id="s8L"><rect x={-400} y={-400} width={940} height={2800} /></clipPath><clipPath id="s8R"><rect x={540} y={-400} width={940} height={2800} /></clipPath>
    <g clipPath="url(#s8L)"><rect x={-400} y={-400} width={940} height={2800} fill="#5A3324" /><StoveGlow x={270} y={1500} r={600} t={t} amt={1} id="s8hl" />
      <Shimmer x={270} y={1700} w={500} h={1200} t={t} amt={1} />
      {(() => { const aR: [number, number] = [70 + pull * 22, 20 - pull * 20], aL: [number, number] = [-6, 92], hR = handAt(190, 1900, 1.7, aR), hL = handAt(190, 1900, 1.7, aL);
        return <g>{ST({ t, x: 190, y: 1900, s: 1.7, id: "s8h", kit: { ...GOODYEAR, still: true }, expr: "happy", look: 6, pose: { armR: aR, armL: aL } })}
          <Strand a={hL} b={hR} w={34} sag={8} color={CURED} />
          <circle cx={hR[0]} cy={hR[1]} r={13} fill="#FBF8F1" stroke={INK} strokeWidth={4.5} /></g>; })()}</g>
    <g clipPath="url(#s8R)"><rect x={540} y={-400} width={940} height={2800} fill="#B9C7D3" /><Snowfall t={t} layer="mid" n={30} />
      {(() => { const aR: [number, number] = [84 - bend * 12, 6 + bend * 30], aL: [number, number] = [-4 + bend * 10, 92 - bend * 12], hR = handAt(720, 1900, 1.7, aR), hL = handAt(720, 1900, 1.7, aL);
        return <g>{ST({ t, x: 720, y: 1900, s: 1.7, id: "s8c", kit: { ...GOODYEAR, still: true }, expr: "happy", look: 6, pose: { armR: aR, armL: aL } })}
          <Strand a={hL} b={hR} w={34} sag={-30 - bend * 90} color={CURED} />
          <circle cx={hR[0]} cy={hR[1]} r={13} fill="#FBF8F1" stroke={INK} strokeWidth={4.5} /></g>; })()}
      <rect x={540} y={1700} width={940} height={700} fill="#EEF2F6" /></g>
    <path d="M540 -400 V 2400" stroke={INK} strokeWidth={10} />
    <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.25)} text="HOT" size={56} /><Tag x={600} y={1700} k={kk(v, 0.2, 0.4)} text="COLD" size={56} /></Screen>
  </g>;
};
// 9: VULCANIZATION slams in, letter by letter -> a bronze Vulcan hammers at his anvil, sparks
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.58]);
  if (c === 0) { const v = u / 0.58, W = "VULCANIZATION";
    return <g>
      <Sky l="lamp" id="s9s" />
      <StoveGlow x={540} y={1200} r={900} t={t} amt={0.9} id="s9g" />
      {Array.from({ length: 30 }).map((_, i) => { const q = ((t * 0.01 + rnd(i)) % 1); return <circle key={i} cx={rnd(i + 3) * 1080} cy={1900 - q * 1400} r={3 + rnd(i + 6) * 4} fill="#FFB347" opacity={Math.sin(q * Math.PI)} />; })}
      {W.split("").map((ch, i) => { const at = 0.5 + i * 0.028, q = (v - at) / 0.06, k = spr(q);
        return q > 0 ? <g key={i} transform={`translate(${130 + i * 68} ${1100 - (1 - Math.min(1, k)) * 300}) scale(${0.5 + 0.5 * k})`}><Tx x={0} y={0} size={104} c="#FFE2B0" w={900}>{ch}</Tx></g> : null; })}
      <Sparks x={540} y={1080} k={(v - 0.86) * 3} n={20} s={1.2} />
    </g>; }
  const v = (u - 0.58) / 0.42, hm = Math.pow(Math.abs(Math.sin(t * 0.18)), 3), strike = Math.sin(t * 0.18) > 0.98;
  const ph = ((t * 0.18) / Math.PI) % 1;
  return <g>
    <Sky l="lamp" id="s9s2" />
    <StoveGlow x={600} y={1500} r={700} t={t} amt={1} id="s9g2" />
    <Lyr id="s9pl" z={0}><rect x={140} y={1720} width={800} height={160} rx={10} fill="#6A645C" stroke={INK} strokeWidth={6} /><rect x={100} y={1880} width={880} height={300} fill="#5A544C" stroke={INK} strokeWidth={6} /></Lyr>
    {ST({ t, x: 400, y: 1720, s: 2.1, id: "s9v", kit: VULCAN, expr: "determined", look: 6, pose: { armR: [lerp(118, 62, hm), lerp(-30, 10, hm)], armL: [30, 40], lean: 6 },
      hold: <g transform={`rotate(${lerp(20, 100, hm)})`}><rect x={-6} y={-130} width={12} height={130} fill={WOOD} stroke={INK} strokeWidth={4} /><rect x={-34} y={-160} width={68} height={40} rx={6} fill="#3A3634" stroke={INK} strokeWidth={4} /></g> })}
    <Anvil x={760} y={1720} s={1.4} id="s9an" glow={1} />
    <Sparks x={740} y={1480} k={ph < 0.5 ? ph * 2 : -1} n={18} s={1} seed={Math.floor((t * 0.18) / Math.PI)} />
    {strike && <ImpactFlash x={740} y={1480} k={0.3} r={160} color="#FFD38A" />}
    <Screen><Tag x={60} y={1600} k={kk(v, 0.1, 0.35)} text="VULCAN" size={56} /><Tag x={60} y={1700} k={kk(v, 0.3, 0.6)} text="ROMAN GOD OF FIRE" size={46} /></Screen>
  </g>;
};
// 10: the patent (No. 3,633, 1844) + PATENTED stamp -> boots, balls, hoses pop in on the words -> a big tire rolls in
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.38]);
  if (c === 0) { const v = u / 0.38;
    return <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill={WOOD} />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M-400 ${-300 + i * 180} H 1500`} stroke={WOOD_D} strokeWidth={4} opacity={0.6} />)}
      <Doc x={540} y={1000} w={700} h={980} rot={-3}>
        <T x={0} y={-370} size={34} w={800}>UNITED STATES PATENT OFFICE</T>
        <T x={0} y={-300} size={54} w={900}>No. 3,633</T>
        <T x={0} y={-220} size={38} w={800}>CHARLES GOODYEAR</T>
        <T x={0} y={-150} size={28} w={600}>Improvement in India-Rubber Fabrics</T>
        <T x={0} y={-100} size={30} w={700}>June 15, 1844</T>
        {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-270} y={-40 + i * 56} width={540 - (i % 3) * 60} height={12} rx={6} fill={INK} opacity={0.18} />)}
      </Doc>
      <Screen><Stamp x={560} y={1380} s={popS(t, 0.25 * d) * 0.72} text="PATENTED" rot={-10} /></Screen>
    </g>; }
  const v = (u - 0.38) / 0.62, ats = [0.08, 0.23, 0.4], tr = cl((v - 0.66) / 0.2), tx = lerp(1600, 540, eo(tr));
  const bounce = Math.abs(Math.sin(cl((v - ats[1]) / 0.3) * Math.PI * 3)) * Math.exp(-cl((v - ats[1]) / 0.3) * 2);
  return <g>
    <Sky l="day" id="s10s" />
    <Lyr id="s10fl" z={0}><rect x={-400} y={1500} width={1900} height={900} fill="#C9BBA0" /><path d="M-400 1500 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
    <g transform={`translate(220 1500) scale(${spr((v - ats[0]) * 5) * (1 - kk(v, 0.66, 0.76))})`}><Boot x={0} y={0} s={2.0} id="s10b" /></g>
    <Ball x={540} y={1500 - 90 - bounce * 380} r={90} id="s10ba" squash={bounce < 0.05 && v > ats[1] ? 0.5 : 0} rot={t * 6} />
    <g opacity={v > ats[1] ? 1 - kk(v, 0.66, 0.76) : 0} />
    <g transform={`translate(840 1500) scale(${spr((v - ats[2]) * 5) * (1 - kk(v, 0.66, 0.76))})`}><Hose x={0} y={0} s={1.3} spray={kk(v, ats[2] + 0.05, ats[2] + 0.12)} t={t} /></g>
    {tr > 0 && <g><Tire x={tx} y={1500 - 380} r={380} id="s10t" rot={(tx - 540) * -0.15} brand="TIRE" />
      {tr > 0.05 && tr < 1 && [0, 1, 2].map((i) => <path key={i} d={`M${tx + 400} ${1200 + i * 90} h 260`} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={0.5} />)}
      {tr >= 1 && <DustPuff x={540} y={1500} k={(v - 0.86) * 4} s={0.9} spread={2.2} rise={0.5} />}</g>}
  </g>;
};
// 11: Rich? (coins rain) No. (they vanish) -> copycats -> lawsuits (gavel) -> more debt (IOUs pile up) -> more prison (bars again)
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.29, 0.45, 0.62, 0.79]);
  if (c === 0) { const v = u / 0.29, no = v > 0.55;
    return <g>
      <Sky l="interior" id="s11s" />
      <Lyr id="s11k" z={1.4} haze={LIGHT.interior.haze}><Workroom t={t} id="s11w" /></Lyr>
      {ST({ t, x: 540, y: 1900, s: 2.1, id: "s11g", expr: no ? "sad" : "starry", look: 0, pose: no ? { armR: [20, 10], armL: [-20, 10], hipY: 6 } : CHEER })}
      {Array.from({ length: 16 }).map((_, i) => { const q = cl(v * 1.6 - rnd(i) * 0.6), x = 100 + rnd(i + 3) * 880, y = -100 + q * 1500;
        return no ? <DustPuff key={i} x={x} y={Math.min(y, 1300)} k={(v - 0.55) * 3} s={0.4} n={4} seed={i} /> : <Coin key={i} x={x} y={y} r={34} spin={(t * 0.05 + rnd(i)) % 1} />; })}
    </g>; }
  if (c === 1) { const v = (u - 0.29) / 0.16;
    return <g>
      <Sky l="interior" id="s11s2" />
      <Lyr id="s11k2" z={1.4} haze={LIGHT.interior.haze}><Workroom t={t} id="s11w2" /></Lyr>
      {[["#2A2D33", "#6E2F45"], ["#3A3A44", "#2F5E8A"], ["#4A3A2A", "#7A6A2A"]].map(([cc, tie], i) => <g key={i}>{ST({ t, x: 500 + i * 230, y: 1860 - i * 30, s: 1.4, id: `s11c${i}`, kit: COPY(cc, tie), expr: "sly", look: -6, flip: true,
        pose: { armR: [38 + Math.sin(t * 0.3 + i) * 6, 82], armL: [-20, 40] }, hold: <Blob x={10} y={0} s={0.7} id={`s11cb${i}`} cure={1} t={t} /> })}</g>)}
      {ST({ t, x: 130, y: 1880, s: 1.5, id: "s11g2", expr: "furious", fx: ["vein"], look: 6, pose: PS({ armR: [40, 30] }, { armR: [90, 0], lean: 6 }, v * 3) })}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="COPYCATS" size={56} /></Screen>
    </g>; }
  if (c === 2) { const v = (u - 0.45) / 0.17, sl = 0.3, gv = v < sl ? lerp(125, 180, Math.pow(cl(v / sl), 2)) : 180 - Math.sin(cl((v - sl) * 6) * Math.PI) * 6;
    return <g>
      <rect x={-400} y={-400} width={1900} height={2800} fill="#4A3A2E" />
      <rect x={-400} y={1300} width={1900} height={1200} fill={WOOD} stroke={INK} strokeWidth={5} />
      <g transform={`translate(565 1115) rotate(${gv})`}><Gavel s={2.2} /></g>
      <rect x={480} y={1270} width={170} height={40} rx={8} fill={WOOD_D} stroke={INK} strokeWidth={5} />
      {v > sl && <ImpactFlash x={560} y={1280} k={(v - sl) * 4} r={260} />}
      {v > sl && Array.from({ length: 8 }).map((_, i) => { const q = cl((v - sl) * 2), a = -Math.PI / 2 + (rnd(i) - 0.5) * 2.4;
        return <g key={i} transform={`translate(${560 + Math.cos(a) * 520 * q} ${1240 + Math.sin(a) * 520 * q + 500 * q * q}) rotate(${q * 300 * (rnd(i + 2) - 0.5)})`}><rect x={-50} y={-66} width={100} height={132} fill="#F4EEDF" stroke={INK} strokeWidth={4} /></g>; })}
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="LAWSUITS" size={56} /></Screen>
    </g>; }
  if (c === 3) { const v = (u - 0.62) / 0.17;
    return <g>
      <Sky l="interior" id="s11s4" />
      <Lyr id="s11k4" z={1.4} haze={LIGHT.interior.haze}><Workroom t={t} id="s11w4" /></Lyr>
      {ST({ t, x: 540, y: 1900, s: 1.9, id: "s11g4", kit: GY_POOR, expr: "scared", fx: ["sweat"], look: 0, pose: { ...HANDS_UP, hipY: 10 } })}
      {Array.from({ length: 22 }).map((_, i) => { const q = cl(v * 1.5 - rnd(i) * 0.5), x = 100 + rnd(i + 5) * 880, land = 1880 - Math.floor(i / 6) * 50;
        return <IOU key={i} x={x} y={lerp(-100, land, eo(q))} s={1} rot={(rnd(i + 8) - 0.5) * 60 + (1 - q) * 200} amt={`$${(1 + Math.floor(rnd(i) * 9)) * 100}`} />; })}
      <Screen><Tag x={60} y={1600} k={kk(v, 0.05, 0.3)} text="MORE DEBT" size={56} /></Screen>
    </g>; }
  const v = (u - 0.79) / 0.21, dr = eo(v / 0.3), tau = t - (0.79 + 0.3 * 0.21) * d;
  return <g>
    <Sky l="interior" id="s11s5" />
    <Lyr id="s11c5" z={0.4} haze={LIGHT.interior.haze}><CellWall t={t} id="s11cw" /></Lyr>
    {ST({ t, x: 540, y: 1780, s: 1.8, id: "s11g5", kit: GY_POOR, expr: "sad", look: 0, pose: { hipY: 6, tilt: -8 } })}
    <Bars drop={dr} id="s11b" />
    {tau >= 0 && <DustPuff x={540} y={1720} k={tau / 26} s={1.6} spread={2.4} />}
    <Screen><Tag x={60} y={1600} k={kk(v, 0.25, 0.5)} text="MORE PRISON" size={56} /></Screen>
  </g>;
};
// 12: rain on the headstone (1800-1860) -> a ledger counting up to $200,000
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.45]);
  if (c === 0) return <g>
    <Sky l="night" id="s12s" />
    <Lyr id="s12far" z={1.6} haze={LIGHT.night.haze}>{Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M${-200 + i * 220} 1500 V ${1300 - (i % 3) * 40} Q ${-140 + i * 220} ${1240 - (i % 3) * 40} ${-80 + i * 220} ${1300 - (i % 3) * 40} V 1500 Z`} fill="#4A556A" />)}
      <rect x={-400} y={1500} width={1900} height={900} fill="#34405A" /></Lyr>
    <Lyr id="s12g" z={0}><rect x={-400} y={1720} width={1900} height={700} fill="#3E5A3A" /><Headstone x={540} y={1760} s={1.6} id="s12hs" /></Lyr>
    <Rain t={t} n={90} op={0.5} />
    <Screen><Tag x={60} y={1700} k={kk(u, 0.05, 0.2)} text="1860" size={56} /></Screen>
  </g>;
  const v = (u - 0.45) / 0.55, n = Math.round(200000 * eo(kk(v, 0.05, 0.75))), str = "$" + n.toLocaleString("en-US");
  return <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#3A2E26" />
    <Doc x={540} y={1050} w={760} h={1000} rot={2}>
      <T x={0} y={-380} size={44} w={900}>DEBTS · C. GOODYEAR</T>
      {Array.from({ length: 9 }).map((_, i) => <g key={i}><rect x={-300} y={-300 + i * 56} width={360 - (i % 3) * 50} height={12} rx={6} fill={INK} opacity={0.2} /><rect x={160} y={-300 + i * 56} width={130} height={12} rx={6} fill={INK} opacity={0.2} /></g>)}
      <path d="M-320 230 H 320" stroke={INK} strokeWidth={6} />
      <T x={0} y={340} size={96} w={900} color="#B0453A">{str}</T>
    </Doc>
    <Rain t={t} n={30} op={0.25} />
  </g>;
};
// 13: calendar 1860 -> 1898; the Akron factory, the sign drops in -> a single coin rolls past his headstone and falls flat
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.24, 0.7]);
  if (c === 0) { const v = u / 0.24;
    return <g><rect x={-400} y={-400} width={1900} height={2800} fill="#E9E2D2" /><Calendar x={540} y={800} s={2.2} year={1860} next={1898} flip={kk(v, 0.25, 0.75)} />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="38 YEARS LATER" size={52} /></Screen></g>; }
  if (c === 1) { const v = (u - 0.24) / 0.46, sg = spr((v - 0.7) * 3.5);
    return <g>
      <Sky l="sunset" id="s13s" />
      <Lyr id="s13fac" z={0}><Factory x={540} y={1700} s={1.0} sign={Math.min(1, sg)} id="s13f" text="GOODYEAR TIRE & RUBBER CO." sub="AKRON, OHIO · 1898" />
        <rect x={-400} y={1700} width={1900} height={700} fill="#8A8278" /><path d="M-400 1700 H 1500" stroke={INK} strokeWidth={5} /></Lyr>
      <SteamRise x={200} y={760} t={t} amt={0.8} h={700} w={140} color="#8A8278" id="s13sm1" />
      <SteamRise x={880} y={660} t={t} amt={0.8} h={700} w={140} color="#8A8278" id="s13sm2" seed={4} />
      {v > 0.72 && v < 0.98 && <DustPuff x={540} y={890} k={(v - 0.74) * 4} s={1.2} spread={2} />}
      {[0, 1].map((i) => ST({ t, x: 240 + i * 600, y: 1880, s: 1.2, id: `s13w${i}`, kit: WORKER, flip: i === 1, expr: "happy", pose: walkP(t + i * 9, 9) }))}
    </g>; }
  const v = (u - 0.7) / 0.3, rl = cl(v / 0.6), cx = lerp(1200, 700, eo(rl)), fall = cl((v - 0.6) / 0.25);
  return <g>
    <Sky l="day" id="s13s3" />
    <Lyr id="s13g" z={0}><rect x={-400} y={1720} width={1900} height={700} fill="#5E7A4A" /><Headstone x={400} y={1760} s={1.5} id="s13hs" wet={0} /></Lyr>
    <Coin x={cx} y={1712 - 55 * (1 - fall * 0.6)} r={55} rot={-(cx - 700) * 1.4 + fall * 70} flat={0} spin={fall * 0.42 + Math.sin(fall * 18) * 0.04 * (1 - fall)} />
    <Screen><Tag x={60} y={1600} k={kk(v, 0.12, 0.4)} text="HE NEVER SAW A CENT" size={46} /></Screen>
  </g>;
};
// 14: TODAY: drone pull-back over roads -> a tire rolls past, close -> 1839 again: the blob slides off the spoon (= shot 1's first frame)
const S14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.2, 0.45]);
  if (c === 0) return <g><AerialRoads t={t} /><Glints t={t} pts={[[300, 380], [700, 980], [880, 1560], [330, 1590]]} s={0.9} /><Screen><Tag x={60} y={1700} k={kk(u, 0.04, 0.2)} text="TODAY" size={56} /></Screen></g>;
  if (c === 1) { const v = (u - 0.2) / 0.25;
    return <g>
      <Sky l="day" id="s14s" />
      <Lyr id="s14bg" z={1.8} haze={LIGHT.day.haze}>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={((i * 260 - t * 30) % 2100 + 2100) % 2100 - 500} y={900 + (i % 3) * 80} width={220} height={900} fill={["#B59A82", "#9CB0C2", "#C2A890"][i % 3]} />)}</Lyr>
      <Lyr id="s14rd" z={0}><rect x={-400} y={1500} width={1900} height={900} fill="#5A5F66" />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={((i * 400 - t * 60) % 2400 + 2400) % 2400 - 600} y={1660} width={200} height={20} fill="#F4EEDF" />)}</Lyr>
      <Tire x={540} y={1500 - 360} r={360} id="s14t" rot={t * 9} />
      <Shimmer x={540} y={1500} w={600} h={300} t={t} amt={0.4} />
      <Screen><Tag x={60} y={1700} k={kk(v, 0.05, 0.3)} text="BILLIONS OF TIRES" size={52} /></Screen>
    </g>; }
  return <StoveECU t={t} id="s14e" p={lerp(-1, 0, (u - 0.45) / 0.55)} />;
};

const LINEUP: ShotFn = ({ t }) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#E9E2D2" />
    {[GOODYEAR, GY_POOR, WIFE, GENT].map((k, i) => ST({ t, x: 150 + i * 260, y: 900, s: 0.95, id: `ln${i}`, kit: k, expr: ["happy", "determined", "sly", "smug"][i], pose: [{ armR: [100, 30] }, { armR: [120, 30] }, { ...AKIMBO }, { armR: [60, 60], armL: [-40, 40] }][i] }))}
    {[LADY, WORKER, PAWN, VULCAN].map((k, i) => ST({ t, x: 150 + i * 260, y: 1600, s: 0.95, id: `lm${i}`, kit: k, expr: ["laugh", "happy", "smug", "determined"][i], pose: [{ armR: [100, 30] }, walkP(t, 8), { armR: [70, 50] }, { armR: [110, -20] }][i] }))}
    <Stove x={300} y={1880} s={0.95 * SREL} t={t} id="lns" /><Blob x={300} y={1880 - STOVE_TOP * 0.95 * SREL} s={0.95 * BREL} id="lnb" t={t} cure={0.6} /><Teacup x={700} y={1880} s={0.95} id="lnc" goo={1} /><Tire x={900} y={1800} r={80} id="lnt" />
  </g>
);

export const GOODYEAR_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "lamp" }, { fn: S2, light: "day" }, { fn: S3, light: "interior" }, { fn: S4, light: "interior" }, { fn: S5, light: "sepia" },
  { fn: S6, light: "lab" }, { fn: S7, light: "interior" }, { fn: S8, light: "lamp" }, { fn: S9, light: "lamp" }, { fn: S10, light: "interior" },
  { fn: S11, light: "interior" }, { fn: S12, light: "night" }, { fn: S13, light: "sunset" }, { fn: S14, light: "lamp" }, { fn: LINEUP },
];

// cameras (v8: glides through [u, lookX, lookY, zoom, roll]; keys < 0.004 apart = a cut). Shot 1 starts and shot 14 ends on K0.
const K0: [number, number, number, number, number] = [0, 600, 900, 1.0, 0];
export const GOODYEAR_CAMS: Cam[] = [
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, hits: [0.26, 0.89], kr: [K0, [0.18, 580, 1080, 1.05, 2], [0.26, 560, 1240, 1.2, 0], [0.56, 545, 1260, 1.42, -2], [0.76, 545, 1250, 1.6, 0], [0.88, 560, 1240, 1.48, 2], [1, 555, 1250, 1.62, -1]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.63, 0.8], hits: [0.896], kr: [[0, 540, 560, 1.3, 0], [0.24, 540, 1100, 1.0, 0], [0.62, 380, 1450, 1.25, -2], [0.63, 480, 1300, 1.0, 0], [0.79, 440, 1380, 1.35, 2], [0.8, 560, 1250, 1.1, 0], [1, 620, 1100, 1.45, -3]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.64], kr: [[0, 540, 1200, 1.05, 0], [0.34, 500, 1300, 1.25, 0], [0.63, 470, 1250, 1.5, 2], [0.64, 540, 1350, 1.0, 0], [0.84, 600, 1350, 1.12, 0], [1, 450, 1400, 1.25, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.45], kr: [[0, 540, 1000, 1.0, 0], [0.24, 500, 1050, 1.12, 2], [0.44, 560, 1150, 1.35, -2], [0.45, 600, 1350, 1.2, 0], [0.73, 560, 1450, 1.05, 0], [1, 420, 1500, 1.3, 2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.2, 0.47, 0.72], hits: [0.35], kr: [[0, 600, 1350, 1.2, 0], [0.19, 760, 1350, 1.05, 0], [0.2, 420, 1250, 1.15, 0], [0.46, 460, 1300, 1.3, 2], [0.47, 540, 1100, 1.0, 0], [0.71, 300, 760, 1.5, 0], [0.72, 560, 1350, 1.05, 0], [1, 600, 1300, 1.18, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, hits: [0.2], kr: [[0, 540, 1150, 1.1, 0], [0.2, 540, 1250, 1.2, 0], [0.52, 540, 1300, 1.3, 2], [0.53, 560, 1350, 1.15, 0], [1, 600, 1400, 1.45, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.48], hits: [0.84], kr: [[0, 540, 760, 1.25, 0], [0.47, 540, 1150, 1.0, 0], [0.48, 520, 1350, 1.15, 0], [0.68, 560, 1300, 1.25, 0], [0.83, 760, 1300, 1.3, 3], [0.84, 560, 1260, 1.25, 0], [1, 545, 1250, 1.45, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.56], kr: [[0, 500, 1250, 1.2, 0], [0.17, 520, 1250, 1.45, 2], [0.18, 500, 1400, 1.0, 0], [0.55, 560, 1300, 1.25, -2], [0.56, 540, 1450, 1.05, 0], [1, 540, 1420, 1.15, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, hits: [0.37, 0.75], kr: [[0, 540, 1050, 1.15, 0], [0.57, 540, 1050, 1.0, -2], [0.58, 520, 1000, 1.0, 0], [1, 560, 1400, 1.3, 2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, hits: [0.25, 0.92], whips: [0.38], kr: [[0, 540, 900, 1.1, -3], [0.25, 560, 1100, 1.2, 0], [0.37, 560, 1200, 1.3, 2], [0.38, 540, 1250, 1.0, 0], [0.75, 540, 1300, 1.0, 0], [1, 540, 1200, 1.12, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.29, 0.45, 0.62, 0.79], hits: [0.5, 0.853], kr: [[0, 540, 1100, 1.0, 0], [0.28, 540, 1300, 1.2, 0], [0.29, 540, 1420, 1.0, 0], [0.44, 520, 1440, 1.1, 0], [0.45, 560, 1200, 1.1, 0], [0.61, 560, 1250, 1.3, 2], [0.62, 540, 1300, 1.0, 0], [0.78, 540, 1350, 1.2, 0], [0.79, 540, 1300, 1.05, 0], [1, 540, 1300, 1.25, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr: [[0, 540, 1100, 1.0, 0], [0.44, 540, 1350, 1.3, 0], [0.45, 540, 1300, 1.25, 0], [1, 540, 1300, 1.0, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, whips: [0.24, 0.7], hits: [0.6], kr: [[0, 540, 960, 1.1, 0], [0.23, 540, 960, 1.0, 0], [0.24, 540, 1500, 1.15, 0], [0.69, 540, 950, 1.0, 0], [0.7, 900, 1600, 1.4, 0], [0.88, 640, 1620, 1.3, 0], [1, 520, 1580, 1.25, -2]] },
  { f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, kr: [[0, 540, 960, 2.0, 0], [0.19, 540, 960, 1.0, 8], [0.2, 540, 1250, 1.2, 0], [0.44, 540, 1200, 1.05, 0], [0.45, 580, 1100, 1.25, 0], [0.85, 600, 920, 1.06, 0], [1, 600, 900, 1.0, 0]] },
];

// words lit in the caption colour (lower case, letters/digits only)
export const GOODYEAR_KEYS: string[][] = [["blob", "rubber", "red-hot", "redhot", "stove", "melt", "doesn't", "doesnt"], ["1830s", "boots", "coats", "mailbags", "melts", "summer", "cracks", "winter"],
  ["charles", "goodyear", "broke", "lab", "wife's", "wifes", "kitchen"], ["everything", "batch", "stinking", "goo"], ["furniture", "pawns", "schoolbooks", "teacups", "mixing", "bowls"],
  ["prison", "quit"], ["1839", "woburn", "massachusetts", "sulfur", "stove"], ["doesn't", "doesnt", "melt", "heat", "hardens", "hot", "cold", "rubber"],
  ["vulcanization", "vulcan", "fire"], ["1844", "patents", "boots", "balls", "hoses", "tires"], ["rich", "no", "copycats", "lawsuits", "debt", "prison"],
  ["1860", "dies", "two", "hundred", "thousand", "debt"], ["thirty-eight", "thirtyeight", "tire", "goodyear", "never", "cent"], ["billions", "tires", "idea", "blob", "stove"]];
