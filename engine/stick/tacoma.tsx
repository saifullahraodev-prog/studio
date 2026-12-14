// Stickbelievable Short #16: "Galloping Gertie", the Tacoma Narrows Bridge (opened 1 Jul 1940, collapsed 7 Nov 1940).
// Owner brief 2026-12-14: a fast, hot cold open (frame 1 = the bridge twisting with a man crawling on it), smooth motion,
// a world that moves (flowing water, whitecaps, wind, clouds, turning wheels, a twisting deck), accurate cars (cars.tsx).
import React from "react";
import { CheckCtx, INK, Kit } from "./char";
import { Glow, Light, Lyr, Screen } from "./cine";
import { popS, rnd } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { crawl, fallen, idle, mix, reach, REST, smooth, talk, walk } from "./motion";
import { Car, carPt } from "./cars";
import { Bridge, BridgeProps, bridgeImpacts, Clouds, deckAt, Fire, Spaniel, Splash, Water, Wind } from "./world";
import { Tx, mixC } from "./saccharin-kit";
import type { Cam } from "./ShortVideo";

// ---------- cast (char v11 body + face v12, plain 1940 clothes) ----------
const V = { soft: true, body: "v11" as const, face: "v12" as const, shoe: "#2A221E", cuffs: "#F4F0E6" };
// Leonard Coatsworth, newspaper editor: brown suit, tie
const LEN: Kit = { ...V, coat: "suit", shirt: "#6A4E36", sleeve: "#6A4E36", pants: "#5A422E", tie: "#2E4A6A", hair: "side", hairC: "#3A2A1E" };
const WORKER: Kit = { ...V, shirt: "#4A6A8A", sleeve: "#4A6A8A", pants: "#34465A", hat: "cap", hair: "crew", hairC: "#2A1E16" };
const ENG: Kit = { ...V, shirt: "#F2EFE8", sleeve: "#F2EFE8", pants: "#4A4A52", tie: "#8A2A2A", hair: "side", hairC: "#2A2420", glasses: true };
const ENG2: Kit = { ...V, coat: "lab", shirt: "#F2EFE8", sleeve: "#F2EFE8", pants: "#3A3A42", hair: "curls", hairC: "#6A4A30", lips: true, lashes: true };

const FAR = 2.4, NEAR = -0.7;
const STEEL = "#5E7A6A";
// backdrop seen from deck level, in two depth layers: sky + clouds far (soft), hills + moving water nearer (clearer)
const Backdrop: React.FC<{ id: string; t: number; hz: number; calm?: boolean }> = ({ id, t, hz, calm }) => (
  <>
    <Lyr id={`${id}-sky`} z={FAR} haze={calm ? "#E3EEF2" : "#9AA6B2"}>
      <defs><linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={calm ? "#6FA0C8" : "#3E4A5C"} /><stop offset="0.7" stopColor={calm ? "#BFD8E6" : "#7A8898"} /><stop offset="1" stopColor={calm ? "#E3EEF2" : "#A8B4BE"} /></linearGradient></defs>
      <rect x={-600} y={-600} width={2300} height={hz + 620} fill={`url(#${id}-sk)`} />
      <Clouds t={t} y0={hz - 1000} y1={hz - 300} n={9} speed={calm ? 0.5 : 3.2} c={calm ? "#FFFFFF" : "#6E7A88"} op={calm ? 0.9 : 0.85} seed={3} s={1.3} />
    </Lyr>
    <Lyr id={`${id}-sea`} z={0.9} haze={calm ? "#E3EEF2" : "#9AA6B2"}>
      <path d={`M-600 ${hz + 4} L -400 ${hz - 70} L -150 ${hz - 40} L 120 ${hz - 110} L 420 ${hz - 50} L 760 ${hz - 120} L 1100 ${hz - 60} L 1700 ${hz - 90} V ${hz + 4} Z`} fill={calm ? "#5E7E66" : "#4A5A52"} />
      <path d={`M-600 ${hz + 4} L -300 ${hz - 30} L 200 ${hz - 50} L 640 ${hz - 25} L 1700 ${hz - 40} V ${hz + 4} Z`} fill={calm ? "#3E5E4A" : "#38463E"} />
      <Water id={`${id}-w`} t={t} y={hz} h={1500} x0={-600} x1={1700} c={calm ? ["#6E9CB8", "#1E4A64"] : ["#55707E", "#16303C"]} speed={calm ? 1 : 3} rough={calm ? 0.6 : 2} sky={calm ? "#E3EEF2" : "#A8B4BE"} />
    </Lyr>
  </>
);
// close deck: the bridge's local geometry (xa 0 .. xb 1000, deck y 0) scaled S times; ox = local x at the screen centre
type CD = { S: number; ox: number; X0: number; Y0: number; bp: BridgeProps };
const cd = (t: number, ox: number, twist: number, gallop = 0, S = 4, Y0 = 1560): CD =>
  ({ S, ox, X0: 540, Y0, bp: { id: "", t, y: 0, xa: 0, xb: 1000, side: 300, towerH: 260, twist, gallop, far: 30, girder: 9, n: 150, col: STEEL } });
const CloseDeck: React.FC<{ c: CD; id: string }> = ({ c, id }) => (
  <g transform={`translate(${c.X0 - c.S * c.ox} ${c.Y0}) scale(${c.S})`}><Bridge {...c.bp} id={id} /></g>
);
// where a body stands on the close deck at local x (k 0 = far edge, 1 = near edge), and the deck slope there
const onDeck = (c: CD, lx: number, k = 0.55) => {
  const d = deckAt(c.bp, lx), a = deckAt(c.bp, lx - 4), b = deckAt(c.bp, lx + 4);
  const yl = d.far + (d.near - d.far) * k, ya = a.far + (a.near - a.far) * k, yb = b.far + (b.near - b.far) * k;
  return { x: c.X0 + c.S * (lx - c.ox), y: c.Y0 + c.S * yl, rot: Math.atan2(yb - ya, 8) * 180 / Math.PI };
};
const Tilt: React.FC<{ x: number; y: number; r: number; children: React.ReactNode }> = ({ x, y, r, children }) => <g transform={`rotate(${r} ${x} ${y})`}>{children}</g>;

// foreground shore bank (grass, rocks, a fence) for people standing near the water
const Shore: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs><linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7E9A5A" /><stop offset="0.35" stopColor="#5E7A42" /><stop offset="1" stopColor="#3E5230" /></linearGradient></defs>
    <path d="M-400 2150 Q -100 2080 200 2110 Q 540 2140 820 2095 Q 1100 2060 1500 2110 V 2700 H -400 Z" fill={`url(#${id}-g)`} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 40 }).map((_, i) => { const x = -380 + i * 48 + rnd(i) * 20, y = 2125 + rnd(i * 3) * 30; return <path key={i} d={`M${x} ${y} q 4 -18 10 -24 M${x + 8} ${y} q 2 -14 -4 -20`} stroke="#9AB46E" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
    {[[-60, 2190, 46], [380, 2210, 34], [1000, 2180, 52]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.6} fill="#8A8A84" stroke={INK} strokeWidth={4} /><path d={`M${x - r * 0.5} ${y - r * 0.25} q ${r * 0.4} ${-r * 0.3} ${r * 0.8} 0`} stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" /></g>)}
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-300 + i * 230} y={2040} width={16} height={90} rx={4} fill="#7A5A3A" stroke={INK} strokeWidth={3} />)}
    <path d="M-300 2060 H 1400 M -300 2095 H 1400" stroke="#7A5A3A" strokeWidth={8} />
    <g transform="translate(520 2200)"><rect x={-60} y={-46} width={120} height={46} rx={6} fill="#A8342E" stroke={INK} strokeWidth={4} /><path d="M-30 -46 q 30 -30 60 0" fill="none" stroke={INK} strokeWidth={5} /></g>
  </g>
);
// wide view of the whole bridge over the Narrows
const WIDE = { y: 1450, xa: 70, xb: 1010, water: 1710 };
const WideBridge: React.FC<{ id: string; t: number; gallop?: number; twist?: number; broken?: number; w?: number }> = ({ id, t, gallop = 0, twist = 0, broken = 0, w = 1 }) =>
  <Bridge id={id} t={t} y={WIDE.y} xa={WIDE.xa} xb={WIDE.xb} side={520} towerH={420} gallop={gallop} twist={twist} broken={broken} far={16} girder={7} n={110} w={w} col={STEEL} waterY={WIDE.water} />;
const wideCar = (t: number, lx: number, bp: BridgeProps) => { const d = deckAt(bp, lx), a = deckAt(bp, lx - 6), b = deckAt(bp, lx + 6);
  return { x: lx, y: (d.near + d.far) / 2 + 2, rot: Math.atan2(b.mid - a.mid, 12) * 180 / Math.PI }; };

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This bridge is twisting itself apart, | and a man is crawling across it.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.53]), tw = 40 + 5 * Math.sin(t * 0.05);
  const C = cd(t + 40, 240 - t * 0.12, tw);
  const me = onDeck(C, C.ox + (c === 0 ? 40 : 0));
  return <Lit l="morning">
    <Backdrop id="s1b" t={t} hz={1600} />
    <Lyr id="s1d" z={0}>
      <CloseDeck c={C} id="s1cd" />
      <Tilt x={me.x} y={me.y} r={me.rot}>{ST({ t, x: me.x, y: me.y, s: c === 0 ? 0.85 : 1.25, id: "s1l", kit: LEN, flip: true, expr: "scared", look: -4, pose: crawl(t, 0, 0.24), fx: ["sweat"] })}</Tilt>
    </Lyr>
    <Lyr id="s1w" z={NEAR}><Wind t={t} n={26} op={0.75} speed={2.2} dir={-1} y0={600} y1={2300} /></Lyr>
  </Lit>;
};
// 2. Washington State, 1940. | The new Tacoma Narrows Bridge is slim and cheap.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42]);
  if (c === 0) { const bp: BridgeProps = { id: "", t, y: WIDE.y, xa: WIDE.xa, xb: WIDE.xb, far: 16 }; const car = wideCar(t, -60 + t * 4.2, bp);
    return <Lit l="morning">
      <Backdrop id="s2b" t={t} hz={1470} calm />
      <Lyr id="s2m" z={0}><WideBridge id="s2br" t={t} />
        <Car x={car.x} y={car.y} s={0.12} id="s2car" t={t} moving dist={t * 4.2} tilt={car.rot} /></Lyr>
      <Screen><Tag x={60} y={1640} k={kk(u, 0.03, 0.18)} text="WASHINGTON STATE · 1940" size={52} /></Screen></Lit>; }
  const v = (u - 0.42) / 0.58;
  // blueprint: the deep truss that was planned vs the thin plate girder that was built
  return <Lit l="morning">
    <rect x={-400} y={-400} width={1900} height={2800} fill="#1F4A73" />
    {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${-400 + i * 60} -400 V 2400 M-400 ${-400 + i * 70} H 1500`} stroke="#fff" strokeWidth={1.5} opacity={0.12} />)}
    <g transform="translate(540 1180)">
      <Tx x={0} y={-240} size={40} w={900} c="#E9F2FA">PLANNED: 25-FT DEEP TRUSS</Tx>
      <rect x={-380} y={-200} width={760} height={190} fill="none" stroke="#E9F2FA" strokeWidth={6} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M${-380 + i * 95} -200 L ${-285 + i * 95} -10 M${-285 + i * 95} -200 L ${-380 + i * 95} -10`} stroke="#E9F2FA" strokeWidth={4} opacity={0.8} />)}
      <path d={`M-400 -220 L ${lerp(-400, 400, kk(v, 0.25, 0.45))} ${lerp(-220, 10, kk(v, 0.25, 0.45))}`} stroke="#E8443A" strokeWidth={16} strokeLinecap="round" opacity={kk(v, 0.25, 0.3)} />
      <Tx x={0} y={180} size={40} w={900} c="#FFE7A0">BUILT: 8-FT PLATE GIRDER</Tx>
      <rect x={-380} y={220} width={760} height={lerp(190, 60, kk(v, 0.05, 0.3))} fill="#FFE7A0" opacity={0.25} stroke="#FFE7A0" strokeWidth={6} />
    </g>
    <Screen><Stamp x={330} y={1580} s={popS(t, (0.42 + 0.58 * 0.55) * d)} text="SLIM" w={380} size={90} rot={-8} color="#2E7A4A" />
      <Stamp x={760} y={1600} s={popS(t, (0.42 + 0.58 * 0.75) * d)} text="CHEAP" w={420} size={90} rot={6} /></Screen>
  </Lit>;
};
// 3. In wind, the road bounces like a wave. | Workers call it Galloping Gertie.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.6]);
  if (c === 0) { const C = cd(t, 300 + t * 0.6, 0, 16, 2.2, 1500), lx = 290 + t * 0.75, me = onDeck(C, lx, 0.5);
    return <Lit l="morning">
      <Backdrop id="s3b" t={t} hz={1560} calm />
      <Lyr id="s3m" z={0}><CloseDeck c={C} id="s3cd" />
        <Car x={me.x} y={me.y} s={0.34} id="s3car" t={t} moving dist={t * 1.65 * 2.2} tilt={me.rot} /></Lyr>
      <Lyr id="s3w" z={NEAR}><Wind t={t} n={8} op={0.35} speed={0.8} /></Lyr>
      <Screen><Tag x={60} y={1700} k={kk(u, 0.12, 0.3)} text="THE ROAD BOUNCES" size={52} /></Screen></Lit>; }
  const v = (u - 0.6) / 0.4, bp: BridgeProps = { id: "", t, y: WIDE.y, xa: WIDE.xa, xb: WIDE.xb, gallop: 22, far: 16 };
  return <Lit l="morning">
    <Backdrop id="s3b2" t={t} hz={1470} calm />
    <Lyr id="s3m2" z={0}><WideBridge id="s3br" t={t} gallop={22} />
      {[0, 1].map((i) => { const car = wideCar(t, 200 + i * 380 + t * (i ? -3 : 3), bp); return <Car key={i} x={car.x} y={car.y} s={0.12} id={`s3c${i}`} t={t} moving dist={t * 3} tilt={car.rot} flip={!!i} c={i ? "#7A2E2A" : "#2F3A4A"} />; })}</Lyr>
    <Lyr id="s3wk" z={-0.3}><Shore id="s3sh" />{[0, 1].map((i) => <g key={i}>{ST({ t, x: 180 + i * 700, y: 2240, s: 1.25, id: `s3k${i}`, kit: WORKER, flip: !!i, expr: "laugh", look: i ? -6 : 6,
      pose: { ...idle(t, i * 1.7), armR: talk(t, i, [100, 40], 1.2) } })}</g>)}</Lyr>
    <Screen><Burst x={540} y={1040} s={popS(t, 0.71 * d)} text="GALLOPING GERTIE" size={78} /></Screen></Lit>;
};
// 4. November seventh. Forty-mile winds. | The road starts twisting.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, tw = 26 * kk(u, 0.55, 0.85), bp: BridgeProps = { id: "", t, y: WIDE.y, xa: WIDE.xa, xb: WIDE.xb, twist: tw, far: 16 };
  return <Lit l="morning">
    <Backdrop id="s4b" t={t} hz={1470} />
    <Lyr id="s4m" z={0}><WideBridge id="s4br" t={t} twist={tw} w={1.3} />
      {(() => { const car = wideCar(t, 120 + t * 2.2, bp); return <Car x={car.x} y={car.y} s={0.12} id="s4car" t={t} moving dist={t * 2.2} tilt={car.rot} />; })()}</Lyr>
    <Lyr id="s4w" z={NEAR}><Wind t={t} n={26} op={0.6} speed={2.6} dir={-1} /></Lyr>
    <Screen><Tag x={60} y={1600} k={kk(u, 0.02, 0.14)} text="NOV 7, 1940" size={60} /><Tag x={60} y={1720} k={kk(u, 0.22, 0.34)} text="40 MPH WINDS" size={60} /></Screen></Lit>;
};
// 5. Newspaper editor Leonard Coatsworth is driving across. | His car slides. | He jumps out.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.77]), C = cd(t + 120, 420, 22);
  const slide = 60 * kk(u, 0.56, 0.72), drive = 52 * kk(u, 0, 0.56), cx = 360 + drive + slide * 0.3, me = onDeck(C, cx, 0.62), cs = 0.9, rolling = u < 0.56;
  const drv = carPt(0, 0, cs, 0, -142), dog = carPt(0, 0, cs, -150, -142), jump = kk(u, 0.77, 0.9);
  return <Lit l="morning">
    <Backdrop id="s5b" t={t} hz={1600} />
    <Lyr id="s5m" z={0}><CloseDeck c={C} id="s5cd" />
      <g transform={`translate(${me.x} ${me.y}) rotate(${me.rot + (c === 0 ? 3 * Math.sin(t * 0.3) * kk(u, 0.56, 0.66) : 0)})`}>
        <Car x={0} y={0} s={cs} id="s5car" part="back" t={t} moving={rolling} />
        {c === 0 && ST({ t, x: drv[0], y: drv[1] + 151, s: 0.55, id: "s5ld", kit: LEN, expr: u > 0.56 ? "shocked" : "worried", look: 6, pose: { ...REST, hipY: -60, armL: [70, 40], armR: [76, 34] } })}
        <Spaniel x={dog[0]} y={dog[1]} s={0.4} t={t} bark={u > 0.56 ? 1 : 0.3} />
        <Car x={0} y={0} s={cs} id="s5car" part="front" t={t} moving={rolling} dist={drive * C.S} />
      </g>
      {c === 1 && (() => { const p = onDeck(C, cx + 25 + 30 * jump, 1.0); return <Tilt x={p.x} y={p.y} r={p.rot}>{ST({ t, x: p.x, y: p.y, s: 0.62, id: "s5lo", kit: LEN, expr: "scared", look: 4,
        pose: mix({ hipY: -40, lean: 30, armL: [60, 40], armR: [80, 30] }, { ...idle(t, 0.3), armL: [-80, -20], armR: [90, 20], lean: -6 }, jump) })}</Tilt>; })()}
    </Lyr>
    <Lyr id="s5w" z={NEAR}><Wind t={t} n={18} op={0.5} speed={2.4} dir={-1} /></Lyr>
    <Screen><Tag x={60} y={1840} k={kk(u, 0.04, 0.18)} text="LEONARD COATSWORTH · EDITOR" size={44} /></Screen></Lit>;
};
// 6. His daughter's dog Tubby is still inside, | but he's thrown down before he reaches it.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.47]);
  if (c === 0) { const cs = 1.7, pos = carPt(780, 2350, cs, -150, -146);
    return <Lit l="morning">
      <Backdrop id="s6b" t={t} hz={1500} />
      <Lyr id="s6m" z={0}><g transform={`rotate(${3 * Math.sin(t * 0.2)} 700 2350)`}>
        <Car x={780} y={2350} s={cs} id="s6car" part="back" t={t} />
        <Spaniel x={pos[0] + 10} y={pos[1]} s={0.95} t={t} bark={1} />
        <Car x={780} y={2350} s={cs} id="s6car" part="front" t={t} /></g></Lyr>
      <Screen><Tag x={60} y={1640} k={kk(u, 0.1, 0.25)} text="TUBBY" size={70} /></Screen></Lit>; }
  const v = (u - 0.47) / 0.53, C = cd(t + 200, 400, 30), fall = kk(v, 0.2, 0.45), me = onDeck(C, 380 - 10 * kk(v, 0, 0.35), 0.85), car = onDeck(C, 525 + 3 * Math.sin(t * 0.23), 0.5);
  return <Lit l="morning">
    <Backdrop id="s6b2" t={t} hz={1600} />
    <Lyr id="s6m2" z={0}><CloseDeck c={C} id="s6cd" />
      <Car x={car.x} y={car.y} s={0.9} id="s6c2" tilt={car.rot + 2 * Math.sin(t * 0.4)} t={t} dist={12 * Math.sin(t * 0.23)} />
      <Tilt x={me.x} y={me.y} r={me.rot}>{ST({ t, x: me.x, y: me.y, s: 0.7, id: "s6l", kit: LEN, flip: false, expr: fall > 0.5 ? "scared" : "determined", look: 6,
        pose: mix(reach(t, kk(v, 0, 0.3), walk(t, 0, 0.3), [100, 10]), fallen(1), fall), fx: fall > 0.5 ? ["sweat"] : undefined })}</Tilt></Lyr>
    <Lyr id="s6w" z={NEAR}><Wind t={t} n={24} op={0.7} speed={2.6} dir={-1} /></Lyr>
    <Screen><Tag x={60} y={1720} k={kk(v, 0.25, 0.4)} text="THROWN DOWN" size={56} /></Screen></Lit>;
};
// 7. So he crawls five hundred yards on his hands and knees.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, C = cd(t + 300, 330 - u * 170, 28), me = onDeck(C, C.ox + 10, 0.6);
  return <Lit l="morning">
    <Backdrop id="s7b" t={t} hz={1600} />
    <Lyr id="s7m" z={0}><CloseDeck c={C} id="s7cd" />
      <Tilt x={me.x} y={me.y} r={me.rot}>{ST({ t, x: me.x, y: me.y, s: 0.85, id: "s7l", kit: LEN, flip: true, expr: "determined", look: -6, pose: crawl(t, 0.5, 0.26), fx: ["sweat"] })}</Tilt></Lyr>
    <Lyr id="s7w" z={NEAR}><Wind t={t} n={26} op={0.75} speed={2.6} dir={-1} /></Lyr>
    <Screen><Tag x={60} y={1720} k={kk(u, 0.08, 0.2)} text={`${Math.round(lerp(0, 500, kk(u, 0.08, 0.9)))} YARDS`} size={70} /></Screen></Lit>;
};
// 8. Then the middle crashes into the water, with his car.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, br = Math.max(0, Math.min(1, (u - 0.15) / 0.4)), U = (b: number) => 0.15 + 0.4 * b;
  const bp: BridgeProps = { id: "", t, y: WIDE.y, xa: WIDE.xa, xb: WIDE.xb, side: 520, n: 110, twist: 26 * (1 - br), far: 16 };
  const car = wideCar(t, 470 + 6 * Math.sin(t * 0.2) * (1 - br), bp), cdy = br * br * 3200 * 0.8, cHit = Math.sqrt((WIDE.water - car.y) / 2560);
  const hits = bridgeImpacts(bp, WIDE.water, 7);
  return <Lit l="morning">
    <Backdrop id="s8b" t={t} hz={1470} />
    <Lyr id="s8m" z={0}><WideBridge id="s8br" t={t} twist={26 * (1 - br)} broken={br} w={1.3} />
      {br < cHit && <Car x={car.x} y={car.y + cdy} s={0.12} id="s8car" t={t} tilt={car.rot + br * 140} />}
      {hits.map((h, i) => <Splash key={i} x={h.x} y={WIDE.water} k={(u - U(h.at)) / 0.28} s={0.45 + 0.2 * rnd(i)} />)}
      <Splash x={car.x} y={WIDE.water} k={(u - U(cHit)) / 0.3} s={0.85} /></Lyr>
    <Lyr id="s8w" z={NEAR}><Wind t={t} n={20} op={0.5} speed={2.6} dir={-1} /></Lyr>
    <Screen><Tag x={60} y={1840} k={kk(u, 0.55, 0.7)} text="11:00 A.M." size={60} /></Screen></Lit>;
};
// 9. Now big bridges are tested in wind tunnels before they're built.
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, fan = t * 22;
  return <Lit l="inside">
    <Lyr id="s9f" z={FAR}><rect x={-400} y={-400} width={1900} height={2800} fill="#C9C4B8" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-380 + i * 220} y={300} width={160} height={900} fill="#B8B2A4" />)}
      <rect x={-400} y={1900} width={1900} height={600} fill="#8A847A" /></Lyr>
    <Lyr id="s9m" z={0}>
      {/* the tunnel: fan on the left, glass box, smoke lines flowing over a model bridge */}
      <rect x={-140} y={1080} width={1360} height={520} rx={20} fill="#26323C" stroke={INK} strokeWidth={6} />
      <g transform="translate(-40 1340)"><circle r={230} fill="#4A4E54" stroke={INK} strokeWidth={6} />
        <g transform={`rotate(${fan})`}>{[0, 1, 2, 3].map((i) => <path key={i} d="M0 0 C 40 -60 60 -170 0 -210 C -40 -170 -30 -60 0 0 Z" fill="#9AA2AA" stroke={INK} strokeWidth={4} transform={`rotate(${i * 90})`} />)}</g>
        <circle r={30} fill="#2A2E34" /></g>
      {Array.from({ length: 9 }).map((_, i) => { const y0 = 1150 + i * 50, bump = Math.abs(i - 4.5) < 2 ? -34 : 0;
        return <path key={i} d={`M200 ${y0} C 420 ${y0} 500 ${y0 + bump} 640 ${y0 + bump} S 900 ${y0} 1200 ${y0}`} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={-t * 9} opacity={0.85} />; })}
      <g transform="translate(380 1500) scale(0.42)"><Bridge id="s9mdl" t={t} y={0} xa={0} xb={1000} side={180} towerH={300} twist={6 * Math.sin(t * 0.1) * (1 - kk(u, 0.4, 0.8))} far={14} girder={10} n={60} col="#A8823A" /></g>
      <rect x={-140} y={1080} width={1360} height={520} rx={20} fill="none" stroke={INK} strokeWidth={6} />
      <path d="M-100 1100 L 160 1580" stroke="#fff" strokeWidth={30} opacity={0.18} />
      {ST({ t, x: 260, y: 2250, s: 1.35, id: "s9e1", kit: ENG, expr: "determined", look: 6, pose: { ...idle(t, 0.4), armR: talk(t, 0.3, [90, 30], 0.8) }, gr: "point" })}
      {ST({ t, x: 820, y: 2260, s: 1.3, id: "s9e2", kit: ENG2, flip: true, expr: "happy", look: -6, pose: idle(t, 1.6, { armL: [30, 80], armR: [20, 90] }) })}
    </Lyr>
    <Screen><Tag x={60} y={1720} k={kk(u, 0.35, 0.5)} text="WIND TUNNEL TEST" size={60} /></Screen></Lit>;
};
// 10. So was Gertie bad luck, | or bad engineering?
const LOOP_AT = 0.53;
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, out = 1 - kk(u, 0.93, 1);
  const tags = <Screen><Tag x={60} y={1860} k={kk(u, 0.3, 0.4) * out} text="BAD LUCK?" size={60} /><Tag x={560} y={1860} k={kk(u, 0.6, 0.7) * out} text="BAD ENGINEERING?" size={52} />
    <Burst x={540} y={1650} s={popS(t, 0.76 * d) * 0.75 * out} text="YOU DECIDE" size={86} /></Screen>;
  // seamless loop: the cold open (shot 1) plays its lead-in here, so the last frame flows straight into frame 1
  if (u >= LOOP_AT) return <g><S1 t={t - d} d={150} />{tags}</g>;
  return <Lit l="morning">
    <Backdrop id="s10b" t={t} hz={1470} /><Lyr id="s10f" z={1.4}><WideBridge id="s10br" t={t} broken={1} /></Lyr>
    <Lyr id="s10m" z={0}>{ST({ t, x: 540, y: 2250, s: 1.9, id: "s10l", kit: LEN, expr: "worried", look: -7,
      pose: { ...idle(t, 0.3), armR: talk(t, 0.2, [70, 40], 0.8) } })}</Lyr>
    <Lyr id="s10w" z={NEAR}><Wind t={t} n={10} op={0.35} speed={1.5} dir={-1} /></Lyr>
    {tags}</Lit>;
};

// ---------- design + motion check (not in the video) ----------
const LINEUP: ShotFn = ({ t }) => (
  <Lit l="morning"><CheckCtx.Provider value={true}>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#E9E2D2" />
    <Car x={300} y={520} s={0.62} id="lc1" kind="sedan38" t={t} moving dist={t * 4} />
    <Car x={300} y={820} s={0.62} id="lc2" kind="hatch89" t={t} moving dist={t * 4} />
    <Car x={300} y={1160} s={0.5} id="lc3" kind="truck38" t={t} moving dist={t * 4} />
    {ST({ t, x: 820, y: 900, s: 0.8, id: "llen", kit: LEN, expr: "worried", pose: idle(t) })}
    {ST({ t, x: 760, y: 1240, s: 0.7, id: "lcr", kit: LEN, expr: "scared", pose: crawl(t) })}
    <Spaniel x={880} y={420} s={0.6} t={t} bark={1} />
    <Fire x={540} y={1900} s={0.6} t={t} id="lf" />
    <g transform="translate(0 1450)"><rect x={-100} y={-40} width={1300} height={400} fill="#9AB" /><Water id="lw" t={t} y={0} h={300} x0={-100} x1={1200} rough={1.8} /></g>
  </CheckCtx.Provider></Lit>
);

export const TACOMA_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "snow" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "snow" }, { fn: S5, light: "snow" },
  { fn: S6, light: "snow" }, { fn: S7, light: "snow" }, { fn: S8, light: "snow" }, { fn: S9, light: "lab" }, { fn: S10, light: "snow" },
  { fn: LINEUP, light: "day" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[]): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, kr, whips, hits } as Cam);
// estimates until the voice arrives: keys < 0.006 apart = a cut
export const TACOMA_CAMS: Cam[] = [
  C([[0, 600, 1420, 1.18, -2], [0.525, 520, 1460, 1.28, 2], [0.53, 560, 1400, 1.0, 0], [1, 540, 1420, 1.12, -1]], [], [0.53]),
  C([[0, 460, 1300, 1.0, 0], [0.415, 620, 1340, 1.06, 0], [0.42, 540, 1200, 1.0, 0], [1, 540, 1280, 1.05, 0]], [0, 0.42], [0.72, 0.85]),
  C([[0, 520, 1360, 1.0, 0], [0.595, 600, 1380, 1.08, 0], [0.6, 540, 1350, 1.0, 0], [1, 540, 1400, 1.06, 0]], [0.6], [0.71]),
  C([[0, 540, 1300, 1.06, 0], [1, 560, 1380, 1.0, 0]], [0], [0.2, 0.58]),
  C([[0, 600, 1420, 1.0, 0], [0.765, 640, 1440, 1.1, 1], [0.77, 640, 1420, 1.0, 0], [1, 660, 1420, 1.08, 0]], [0, 0.77], [0.58, 0.8]),
  C([[0, 460, 1780, 1.15, 0], [0.465, 430, 1790, 1.25, 0], [0.47, 560, 1450, 1.0, 0], [1, 560, 1480, 1.08, 2]], [0.47], [0.6]),
  C([[0, 540, 1440, 1.08, -1], [1, 540, 1420, 1.18, 1]], [0], [0.3]),
  C([[0, 540, 1350, 1.0, 0], [0.4, 540, 1380, 1.06, 0], [1, 540, 1480, 0.96, 0]], [0], [0.27, 0.45]),
  C([[0, 480, 1500, 1.0, 0], [1, 560, 1520, 1.1, 0]], [0], [0.47]),
  C([[0, 540, 1450, 1.0, 0], [0.525, 540, 1430, 1.05, 0], [0.53, 640, 1400, 1.12, -3], [1, 600, 1420, 1.18, -2]], [0], [0.33]),
];
export const TACOMA_KEYS: string[][] = [
  ["bridge", "twisting", "crawling"], ["1940", "tacoma", "slim", "cheap"], ["wind", "wave", "galloping", "gertie"], ["november", "forty", "twisting"],
  ["coatsworth", "slides", "jumps"], ["tubby", "inside", "thrown"], ["crawls", "five", "hundred", "knees"], ["middle", "crashes", "water", "car"],
  ["wind", "tunnels"], ["luck", "engineering"],
];
