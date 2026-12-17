// Stickbelievable Short #19: Violet Jessop, "Miss Unsinkable": aboard Olympic when HMS Hawke rammed it (1911), survived Titanic
// (1912, lifeboat 16, handed a baby) and the hospital ship Britannic (1916, mine; jumped from a lifeboat being drawn into the
// propellers, hit her head on the keel, saved her toothbrush). Rig v13 physics: planted feet on tilting decks, a tray carried level,
// a baby handed over (anticipation reach -> transfer -> cradle), a stumble after the impact, a crouch -> leap -> splash, an underwater
// pull and a CLONK. Running tally DISASTERS 1/2/3. Loop: the last night-sea shot dissolves into the first one on Titanic's deck.
import React from "react";
import { INK, Kit, RIG } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { cutOf, kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, fly, gait, kick, mixS, spr, stand } from "./motion";
import { DustPuff, ImpactFlash, Sparks } from "./fx";
import { Tx } from "./saccharin-kit";
import type { Cam } from "./ShortVideo";
import { Baby, Bubbles, Clouds2, Corridor, DaySky, Davit, Deck, Iceberg, Lifeboat, Liner, Mine, NightSky, Plate, Propeller, Sea, SeaFront, ShipCard, Splash, Tally, Toothbrush, Tray, Underwater, Warship, BUFF } from "./jessop-kit";

type PP = Partial<Pose>;
type V2 = [number, number];
const sn = Math.sin, GND = RIG.GND;
// ---------- cast (rig v13 + face v12) ----------
const V = { soft: true, body: "v13" as const, face: "v12" as const, cuffs: "#F4F0E6" };
const VIOLET: Kit = { ...V, gown: "#2B3352", shirt: "#2B3352", sleeve: "#2B3352", apron: "#F6F3EA", lace: true, hair: "bun", hairC: "#4A3022", lips: true, lashes: true, shoe: "#1E1A1A" };
const NURSE: Kit = { ...VIOLET, gown: "#6F8DB4", shirt: "#6F8DB4", sleeve: "#6F8DB4", hat: "veil", lace: false };
const OFFICER: Kit = { ...V, shirt: "#1E2638", sleeve: "#1E2638", pants: "#1E2638", coat: "suit", tie: "#111111", hat: "navy", hair: "crew", hairC: "#3A2A1E", shoe: "#111111" };
const MOTHER: Kit = { ...V, gown: "#7A4A3A", shirt: "#7A4A3A", sleeve: "#7A4A3A", puff: true, hat: "lady", hair: "bun", hairC: "#2A1E16", lips: true, lashes: true, shoe: "#2A1E1A" };
const PASS: Kit = { ...V, shirt: "#5A6A4A", sleeve: "#5A6A4A", pants: "#3A3A3A", hat: "flat", hair: "crew", hairC: "#3A2A1E", stache: true, shoe: "#2A2A2A" };
const SAILOR: Kit = { ...V, shirt: "#EDEDE6", sleeve: "#EDEDE6", pants: "#1E2638", hat: "navy", hair: "crew", hairC: "#5A3A22", shoe: "#111111" };

const SEAT: PP = { hipY: -60, lean: -4, tilt: 2, legL: [80, -85], legR: [86, -90], armL: [30, 70], armR: [40, 66] };
// sitting in a boat that rocks: the body counter-leans a little against the roll (keeps the head steady, like a real passenger)
const sit = (t: number, roll = 0, extra: PP = {}): PP => ({ ...SEAT, tilt: 2 - roll * 0.6 + 1.5 * sn(t * 0.08), ...extra });
const goStop = (X: (tt: number) => number, x0: number, s: number, tt: number, stop: number, base: PP = {}, run = false): PP => {
  const g = gait((X(tt) - x0) / s, { run }), f = gait((X(stop) - x0) / s, { run });
  const st = stand(tt, 0.3, { ...base, footL: [f.footL![0], GND], footR: [f.footR![0], GND] }), k = kick(tt, stop, 0.3, 0.14);
  return mixS({ ...g, ...base, armL: base.armL ?? g.armL, armR: base.armR ?? g.armR }, { ...st, lean: (st.lean ?? 0) - 5 * k, hipY: (st.hipY ?? 0) - 8 * Math.abs(k) }, tt, stop);
};
const Bubble: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tail?: number }> = ({ x, y, k, text, size = 46, tail = -1 }) => {
  if (k <= 0) return null; const w = text.length * size * 0.6 + 60, h = size * 1.7;
  return <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d={`M${-w / 2} ${-h / 2} H ${w / 2} Q ${w / 2 + 20} ${-h / 2} ${w / 2 + 20} 0 Q ${w / 2 + 20} ${h / 2} ${w / 2} ${h / 2} H ${tail * 30 + 20} L ${tail * 70} ${h / 2 + 50} L ${tail * 30 - 20} ${h / 2} H ${-w / 2} Q ${-w / 2 - 20} ${h / 2} ${-w / 2 - 20} 0 Q ${-w / 2 - 20} ${-h / 2} ${-w / 2} ${-h / 2} Z`}
      fill="#FFFDF6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <Tx x={0} y={size * 0.36} size={size} w={w} c={INK}>{text}</Tx>
  </g>;
};
// a big buff funnel (with optional red cross) for deck backgrounds
const Funnel: React.FC<{ x: number; y: number; s: number; cross?: boolean; t: number; night?: boolean }> = ({ x, y, s, cross, t, night }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  {Array.from({ length: 5 }).map((_, i) => { const q = (t * 0.012 + i / 5) % 1; return <circle key={i} cx={-60 - q * 500} cy={-640 - q * 200} r={60 + q * 120} fill={night ? "#3E4250" : "#6A6A70"} opacity={(1 - q) * 0.5} />; })}
  <path d="M-110 0 L -170 -640 H 70 L 130 0 Z" fill={BUFF} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-156 -500 L -170 -640 H 70 L 84 -500 Z" fill="#1E1E1E" />
  {cross && <g transform="translate(-30 -300)"><rect x={-60} y={-20} width={120} height={40} fill="#C8302A" /><rect x={-20} y={-60} width={40} height={120} fill="#C8302A" /></g>}
  {night && <path d="M-110 0 L -170 -640 H 70 L 130 0 Z" fill="#0E1A33" opacity={0.35} />}
</g>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: This woman survived the Titanic. | It wasn't her last shipwreck.   Night, the deck tilting under her feet; she grips the
// rail and leans uphill (feet planted), a lifeboat already on the water below. Then she turns to us: NOT HER LAST.
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, tilt = 5 + 4 * kk(u, 0, 1) + 0.6 * sn(t * 0.06);
  const P = (tt: number): PP => stand(tt, 0.35, { armR: [74, 16], armL: [64, 22], lean: -9 - 3 * kk(tt / d, 0, 1), tilt: -7 + 3 * sn(tt * 0.05) });
  const fe = feel(t, [[-1e3, "scared"], [0.3 * d, "shocked"], [0.74 * d, "determined"]]);
  return <Lit l="night">
    <NightSky id="s1n" t={t} />
    <Lyr id="s1s" z={0.85}><Sea y={1150} t={t} night={1} id="s1sea" />
      <Lifeboat x={250} y={1210} s={0.34} rot={2 * sn(t * 0.07)} part="all" /><SeaFront y={1222} x0={120} x1={380} h={60} t={t} night={1} amp={4} /></Lyr>
    <Lyr id="s1d" z={0}><g transform={`rotate(${tilt.toFixed(3)} 540 1700)`}>
      <Funnel x={-120} y={1330} s={1.1} t={t} night />
      <Deck y={1760} railY={330} night={0.75} />
      {ST({ t, x: 560, y: 1720, s: 1.35, id: "s1v", kit: VIOLET, ...fe, look: t < 0.74 * d ? -4 : 0, gr: "fist", gl: "fist", pose: P(t), motion: P })}
      {[260, 860].map((lx) => <g key={lx}><circle cx={lx} cy={1270} r={18} fill="#FFE9A8" stroke={INK} strokeWidth={4} /><circle cx={lx} cy={1270} r={90} fill="#FFE9A8" opacity={0.12} /></g>)}
    </g></Lyr>
    <Screen><Tag x={60} y={1560} k={kk(u, 0.26, 0.38) * (1 - kk(u, 0.7, 0.77))} text="TITANIC · 1912" size={52} />
      <Burst x={560} y={1420} s={popS(t, 0.78 * d) * 0.6} text="NOT HER LAST!" size={86} /></Screen>
  </Lit>;
};
// 2. Violet Jessop. | Ship stewardess.   She walks down a first-class corridor carrying a tea tray (held level), stops, smiles.
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, stop = 0.66 * d, X = (tt: number) => 120 + 420 * kk(Math.min(tt, stop) / d, 0, 0.66);
  const P = (tt: number) => goStop(X, 120, 1.25, tt, stop, { armR: [34, 84], armL: [26, 90], tilt: 0 });
  const fe = feel(t, [[-1e3, "calm"], [stop + 2, "happy"]]);
  return <Lit l="inside">
    <Lyr id="s2c" z={0.3}><Corridor t={t} /></Lyr>
    <Lyr id="s2m" z={0}>{ST({ t, x: X(t), y: 1740, s: 1.25, id: "s2v", kit: VIOLET, ...fe, look: u > 0.72 ? -2 : 6, gr: "hold", gl: "hold", pose: P(t), motion: P, path: (tt) => [X(tt), 1740], holdAt: "fixed",
      hold: <g transform="translate(10 6)"><Tray s={1.05} /></g> })}</Lyr>
    <Screen><Tag x={60} y={1580} k={kk(u, 0.03, 0.16)} text="VIOLET JESSOP" size={54} /><Tag x={60} y={1680} k={kk(u, 0.6, 0.72)} text="STEWARDESS · WHITE STAR LINE" size={38} /></Screen>
  </Lit>;
};
// 3. 1911: her ship, the Olympic, | rams a warship. | She's fine.   (a) HMS Hawke's ram bow drives into Olympic's stern quarter:
// flash, sparks, both hulls shudder. (b) inside: Violet thrown off balance, the tray flies and smashes; she steadies, dusts off. Tally 1.
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.52]), hit = 0.45 * d, q = t - hit;
  if (c === 0) {
    const hx = q < 0 ? lerp(-560, 230, kk(u, 0, 0.45)) : 230 - 22 * spr(t, hit) + 6 * kick(t, hit, 0.3, 0.1), j = kick(t, hit, 0.35, 0.08);
    return <Lit l="morning">
      <DaySky id="s3k" /><Clouds2 t={t} y={300} />
      <Lyr id="s3s" z={0.6}><Sea y={1230} t={t} id="s3sea" /></Lyr>
      <Lyr id="s3o" z={0.2}><Liner x={640 + 30 * kk(u, 0, 1)} y={1250} s={0.55} t={t} kind="olympic" rot={-1.2 * j} id="s3ol" /><SeaFront y={1262} t={t} amp={6} h={60} /></Lyr>
      <Lyr id="s3h" z={0}><Warship x={hx} y={1380} s={0.5} t={t} rot={1.5 * j} dent={q > 0 ? 1 : 0} /><SeaFront y={1392} t={t * 1.1} amp={8} ph={1} /></Lyr>
      {q > 0 && q < 16 && <><ImpactFlash x={390} y={1250} k={q / 16} /><Sparks x={390} y={1250} k={q / 16} n={14} s={1.1} /></>}
      <Screen><Tag x={60} y={1580} k={kk(u, 0.08, 0.18)} text="HMS HAWKE" size={46} /><Tag x={600} y={1580} k={kk(u, 0.3, 0.4)} text="OLYMPIC" size={46} />
        <Burst x={420} y={1080} s={popS(t, hit) * 0.55} text="CRUNCH!" size={96} /></Screen>
    </Lit>;
  }
  const t0 = 0.52 * d, X = 420;
  const P = (tt: number): PP => act(stand(tt, 0.3, { lean: 22, tilt: 18, armR: [150, 40], armL: [120, 70], hipX: 14 }), stand(tt, 0.3, { lean: 0, tilt: -4, armR: [24, 50], armL: [20, 60] }), tt, 0.7 * d, 0.12);
  const P2 = (tt: number): PP => act(P(tt), stand(tt, 0.3, { armR: [60, 90], armL: [8, 10], tilt: 6 }), tt, 0.84 * d, 0.06);
  const fe = feel(t, [[-1e3, "shocked"], [0.7 * d, "worried"], [0.84 * d, "smug"]]);
  const [tx, ty, tr] = fly(t, t0 - 6, [X + 120, 1480], [9, -12], { g: 1.1, floor: 1730, bounce: 0.2, spin: 16 });
  return <Lit l="inside">
    <Lyr id="s3c" z={0.3}><g transform={`rotate(${2.5 * kick(t, t0 - 8, 0.3, 0.08)} 540 1700)`}><Corridor t={t} /></g></Lyr>
    <Lyr id="s3m" z={0}>
      {ST({ t, x: X, y: 1740, s: 1.25, id: "s3v", kit: VIOLET, ...fe, look: 6, gr: "open", gl: "open", pose: P2(t), motion: P2 })}
      <g transform={`translate(${tx} ${ty}) rotate(${tr})`}><Tray s={1.05} /></g>
      {ty >= 1728 && <Sparks x={tx} y={1730} k={Math.min(1, (t - (t0 + 6)) / 12)} n={10} s={0.8} color="#FFFFFF" seed={3} />}</Lyr>
    <Screen><Tag x={60} y={1580} k={kk(u, 0.84, 0.92)} text="SHE'S FINE" size={56} /><Tally x={540} y={1720} n={1} k={popS(t, 0.86 * d) * 0.8} t={t} t0={0.86 * d} /></Screen>
  </Lit>;
};
// 4. 1912: she moves to its sister ship... | the Titanic.   The Olympic's ghost fades at "sister ship"; Titanic sails in, Violet waves.
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, x = lerp(-180, 640, kk(u, 0, 0.9)), s = 0.6, ghost = kk(u, 0.32, 0.46) * (1 - kk(u, 0.62, 0.78));
  return <Lit l="morning">
    <DaySky id="s4k" /><Clouds2 t={t} y={260} seed={4} />
    <Lyr id="s4g" z={0.7}><Sea y={1180} t={t} id="s4sea" /><g opacity={0.55 * ghost}><Liner x={760} y={1190} s={0.3} t={t} kind="olympic" id="s4o" /></g></Lyr>
    <Lyr id="s4m" z={0}>
      <Liner x={x} y={1300} s={s} t={t} kind="titanic" rot={0.5 * sn(t * 0.05)} id="s4t" />
      {ST({ t, x: x + 280 * s, y: 1300 - 150 * s - 2, s: 0.16, id: "s4v", kit: VIOLET, expr: "happy", look: 0, pose: stand(t, 0.4, { armR: [150 + 20 * sn(t * 0.4), 20] }) })}
      <SeaFront y={1312} t={t} amp={7} /></Lyr>
    <Screen><Tag x={600} y={1000} k={ghost} text="SISTER SHIP" size={40} /><Tag x={60} y={1580} k={kk(u, 0.72, 0.82)} text="TITANIC" size={64} /></Screen>
  </Lit>;
};
// 5. Iceberg. | An officer hands her a baby | and lowers her in lifeboat sixteen.   (a) the berg scrapes the hull, ice tumbles;
// (b) on deck the officer reaches out (anticipation), the bundle changes hands, she cradles it; (c) boat 16 lowers down the hull, swaying.
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.2, 0.52]);
  if (c === 0) {
    const ix = lerp(-120, 340, kk(u, 0, 0.2));
    return <Lit l="night"><NightSky id="s5n" t={t} />
      <Lyr id="s5s" z={0.5}><Sea y={1250} t={t} night={1} id="s5sea" /></Lyr>
      <Lyr id="s5h" z={0.15}><Liner x={760} y={1300} s={0.95} t={t} kind="titanic" lit={1} id="s5t" /></Lyr>
      <Lyr id="s5i" z={0}><Iceberg x={ix} y={1360} s={1.15} />
        {[0, 1, 2, 3].map((k) => { const t0 = 0.03 * d + k * 4, [cx, cy, cr] = fly(t, t0, [ix + 120, 1000 + k * 40], [3 + k, -6], { g: 0.9, floor: 1360, spin: 12 }); return t > t0 ? <rect key={k} x={cx - 16} y={cy - 12} width={32} height={24} fill="#F4FAFF" stroke={INK} strokeWidth={3} transform={`rotate(${cr} ${cx} ${cy})`} /> : null; })}
        <SeaFront y={1372} t={t} night={1} amp={8} /></Lyr>
      <Screen><Burst x={540} y={1040} s={popS(t, 0.02 * d) * 0.6} text="ICEBERG!" size={96} /></Screen>
    </Lit>;
  }
  if (c === 1) {
    const give = 0.45 * d, s = 1.2;
    const O = (tt: number): PP => act(stand(tt, 0.3, { armR: [44, 70], armL: [40, 74] }), stand(tt, 0.3, { armR: [84, 12], armL: [80, 16], lean: 8 }), tt, 0.36 * d, 0.1);
    const O2 = (tt: number): PP => act(O(tt), stand(tt, 0.3, { armR: [30, 40], armL: [20, 30], tilt: -6 }), tt, give + 8, 0.08);
    const W = (tt: number): PP => act(stand(tt, 0.4, { armR: [20, 40], armL: [14, 40] }), stand(tt, 0.4, { armR: [80, 14], armL: [76, 18], lean: 6 }), tt, 0.4 * d, 0.08);
    const W2 = (tt: number): PP => act(W(tt), stand(tt, 0.4, { armR: [44, 76], armL: [38, 80], tilt: 6, lean: -2 }), tt, give + 4, 0.1);
    const fe = feel(t, [[-1e3, "worried"], [give - 6, "shocked"], [give + 12, "determined"]]);
    return <Lit l="night"><NightSky id="s5n2" t={t} />
      <Lyr id="s5d" z={0}><Deck y={1760} railY={340} night={0.8} />
        {ST({ t, x: 760, y: 1730, s: 1.25, id: "s5o", kit: OFFICER, expr: t < give ? "worried" : "determined", look: -6, flip: true, gr: "hold", pose: O2(t), motion: O2, holdAt: "fixed", hold: t < give ? <Baby s={1.1} t={t} cry={0.6} /> : undefined })}
        {ST({ t, x: 380, y: 1730, s: 1.25 * 0.94, id: "s5v", kit: VIOLET, ...fe, look: 6, gr: "hold", pose: W2(t), motion: W2, holdAt: "fixed", hold: t >= give ? <Baby s={1.1 / 0.94} t={t} /> : undefined })}</Lyr>
      <Screen><Tag x={60} y={1580} k={kk(u, 0.22, 0.3)} text="OFFICER JAMES MOODY" size={40} /></Screen>
    </Lit>;
  }
  const v = kk(u, 0.54, 1), by = lerp(820, 1480, v), roll = 4 * sn(t * 0.11) * (0.4 + v), s = 0.95;
  return <Lit l="night"><NightSky id="s5n3" t={t} moon={[200, 240]} />
    <Lyr id="s5w" z={0.5}><Sea y={1500} t={t} night={1} id="s5sea3" /></Lyr>
    <Lyr id="s5b" z={0}>
      <rect x={830} y={-200} width={900} height={1760} fill="#1E2028" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={900 + (i % 2) * 70} cy={300 + i * 100} r={14} fill="#FFE08A" />)}
      <Davit x={860} y={300} s={1.1} flip /><Davit x={860} y={300} s={1.1} flip />
      <path d={`M${770 - 0} 0 L ${540 - 170 * s} ${by} M 800 0 L ${540 + 170 * s} ${by}`} stroke="#D9CBA8" strokeWidth={5} />
      <g transform={`rotate(${roll.toFixed(3)} 540 ${by})`}>
        <Lifeboat x={540} y={by} s={s} part="back" />
        {ST({ t, x: 400, y: by + 93 * s, s: 0.82, id: "s5p1", kit: PASS, expr: "scared", look: 6, pose: sit(t, roll), shadow: false })}
        {ST({ t, x: 560, y: by + 93 * s, s: 0.85, id: "s5v3", kit: VIOLET, ...feel(t, [[-1e3, "worried"], [0.8 * d, "determined"]]), look: 6, gr: "hold", pose: sit(t, roll, { armR: [44, 76], armL: [38, 80] }), holdAt: "fixed", hold: <Baby s={1.2} t={t} />, shadow: false })}
        <Lifeboat x={540} y={by} s={s} part="front" num="16" />
      </g>
      <SeaFront y={1520} t={t} night={1} amp={8} /></Lyr>
    <Screen><Tag x={60} y={1640} k={kk(u, 0.8, 0.88)} text="LIFEBOAT 16" size={58} /></Screen>
  </Lit>;
};
// 6. On the rescue ship, | a woman grabs the baby | and runs off. Not a word.   Dawn on Carpathia: a woman runs in (distance-driven
// run, no skating), snatches the bundle, runs out; Violet left frozen with empty arms.
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, grab = 0.34 * d, s = 1.2;
  const WX = (tt: number) => tt < grab ? lerp(-260, 300, kk(tt / d, 0.12, 0.34)) : tt < grab + 6 ? 300 : lerp(300, 1500, kk((tt - grab - 6) / d, 0, 0.3));
  const W = (tt: number): PP => { const g = gait((WX(tt) + 260) / s, { run: true }); return { ...g, armR: tt > grab - 6 ? [60, 80] : g.armR, armL: tt > grab - 6 ? [54, 84] : g.armL }; };
  const V1 = (tt: number): PP => act(stand(tt, 0.3, { armR: [44, 76], armL: [38, 80] }), stand(tt, 0.3, { armR: [70, 30], armL: [66, 34], lean: 6 }), tt, grab, 0.03);
  const fe = feel(t, [[-1e3, "calm"], [grab - 4, "shocked"], [0.7 * d, "sad"]]);
  return <Lit l="dawn"><DaySky id="s6k" dawn={1} />
    <Lyr id="s6s" z={0.7}><Sea y={1050} t={t} id="s6sea" dawn={1} /><Iceberg x={900} y={1060} s={0.25} /></Lyr>
    <Lyr id="s6d" z={0}><Deck y={1760} railY={340} />
      {ST({ t, x: 470, y: 1730, s, id: "s6v", kit: VIOLET, ...fe, look: t < grab ? 2 : 6, gr: t < grab ? "hold" : "open", pose: V1(t), motion: V1, holdAt: "fixed", hold: t < grab ? <Baby s={1.1} t={t} /> : undefined })}
      {t > 0.1 * d && ST({ t, x: WX(t), y: 1770, s: s * 1.02, id: "s6m", kit: MOTHER, expr: t < grab ? "worried" : "sad", fx: ["tears"], look: 6, gr: "hold", pose: W(t), motion: W, path: (tt) => [WX(tt), 1770], holdAt: "fixed", hold: t >= grab ? <Baby s={1.08} t={t} cry={1} /> : undefined })}</Lyr>
    <Screen><Tag x={60} y={1580} k={kk(u, 0.04, 0.14)} text="RESCUE SHIP CARPATHIA" size={42} />
      <Bubble x={470} y={1000} k={popS(t, 0.74 * d)} text="...?!" size={60} tail={-1} /><Tag x={60} y={1680} k={kk(u, 0.76, 0.84)} text="NOT A WORD" size={50} /></Screen>
  </Lit>;
};
// 7. World War One. | Now she's a nurse, | on the third sister: | the Britannic.   (a) the white hospital ship at sea in grey war light;
// (b) Violet in nurse's uniform on its deck, rolling a bandage, red-cross funnel behind her.
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.36]);
  if (c === 0) return <Lit l="morning"><DaySky id="s7k" war={1} /><Clouds2 t={t} y={250} c="#D8DAD6" seed={7} />
    <Lyr id="s7s" z={0.6}><Sea y={1230} t={t} id="s7sea" /></Lyr>
    <Lyr id="s7m" z={0}><Liner x={lerp(300, 620, u / 0.36)} y={1290} s={0.6} t={t} kind="britannic" id="s7b" /><SeaFront y={1302} t={t} amp={7} /></Lyr>
    <Screen><Tag x={60} y={1580} k={kk(u, 0.02, 0.1)} text="WORLD WAR ONE" size={56} /><Tag x={60} y={1680} k={kk(u, 0.16, 0.24)} text="HOSPITAL SHIP" size={44} /></Screen>
  </Lit>;
  const P = (tt: number): PP => stand(tt, 0.5, { armR: [46 + 8 * sn(tt * 0.3), 80], armL: [40 - 8 * sn(tt * 0.3), 84], tilt: 4 });
  const fe = feel(t, [[-1e3, "determined"], [0.78 * d, "happy"]]);
  return <Lit l="morning"><DaySky id="s7k2" war={1} />
    <Lyr id="s7f" z={0.4}><Sea y={1150} t={t} id="s7sea2" /><Funnel x={160} y={1360} s={1.05} cross t={t} /></Lyr>
    <Lyr id="s7d" z={0}><Deck y={1760} railY={330} />
      {ST({ t, x: 600, y: 1730, s: 1.3, id: "s7v", kit: NURSE, ...fe, look: -4, gr: "hold", pose: P(t), motion: P, holdAt: "fixed", hold: <g><rect x={-30} y={-22} width={60} height={44} rx={20} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><path d="M-10 -20 v40" stroke="#E4DCCB" strokeWidth={4} /></g> })}</Lyr>
    <Screen><Tag x={60} y={1580} k={kk(u, 0.4, 0.48)} text="NURSE" size={56} /><Tag x={500} y={1580} k={kk(u, 0.55, 0.62)} text="THIRD SISTER" size={44} />
      <Tag x={60} y={1680} k={kk(u, 0.78, 0.86)} text="BRITANNIC · 1916" size={58} /></Screen>
  </Lit>;
};
// 8. 1916: a mine. | It sinks in under an hour.   Cut-away: the hull glides over a moored mine; BOOM (flash, water column), then the
// bow goes down and the whole ship tilts and sinks.
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, boom = 0.36 * d, q = t - boom, wl = 1100;
  const sx = lerp(80, 470, kk(u, 0, 0.36)) + (q > 0 ? 40 * kk(u, 0.36, 1) : 0), rot = q > 0 ? 9 * kk(u, 0.4, 1) + 2 * kick(t, boom, 0.3, 0.06) : 0, sy = wl + (q > 0 ? 160 * kk(u, 0.45, 1) : 0);
  return <Lit l="morning">
    <DaySky id="s8k" war={1} />
    <defs><clipPath id="s8uw"><rect x={-900} y={wl} width={2900} height={2000} /></clipPath></defs>
    <g clipPath="url(#s8uw)"><Underwater id="s8u" t={t} /><Bubbles x={680} y={1600} t={t} n={14} k={q > 0 ? 1 : 0.3} h={500} /></g>
    <Lyr id="s8s" z={0}>
      <Liner x={sx} y={sy} s={0.5} t={t} kind="britannic" rot={rot} id="s8b" />
      <path d={`M-900 ${wl} H 2000`} stroke="#EAF4FA" strokeWidth={6} opacity={0.8} />
      <g opacity={0.32}><rect x={-900} y={wl} width={2900} height={1200} fill="#2E6A8E" /></g>
      {q < 4 && <Mine x={700} y={wl + 260} s={1.2} t={t} />}
      {q > 0 && <><ImpactFlash x={700} y={wl + 150} k={Math.min(1, q / 18)} /><Splash x={700} y={wl} k={Math.min(1, q / 40)} s={1.8} /><Sparks x={700} y={wl + 150} k={Math.min(1, q / 14)} n={16} s={1.3} color="#FFB040" /></>}
    </Lyr>
    <Screen><Burst x={600} y={800} s={popS(t, boom) * 0.66} text="BOOM!" size={110} />
      <Tag x={60} y={1660} k={kk(u, 0.62, 0.72)} text="SINKS IN 55 MINUTES" size={50} /></Screen>
  </Lit>;
};
// 9. Her lifeboat is dragged | toward the spinning propellers.   The stern rises as the bow sinks, the huge bronze screws churn half
// out of the water; the boat drifts toward them, rocking harder the closer it gets.
const PROPS = (t: number, k: number) => <g>
  <path d="M520 -300 L 1500 -300 L 1500 1300 L 1120 1300 Q 980 1180 900 960 Q 780 640 520 400 Z" fill="#F6F4EC" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M560 330 Q 820 560 940 940" stroke="#3B8A55" strokeWidth={24} fill="none" />
  <path d="M1040 1030 L 1160 1030 L 1160 1340 L 1060 1300 Z" fill="#E4E0D2" stroke={INK} strokeWidth={8} />
  <Propeller x={860} y={1140} s={1.0} a={t * 16} blur={0.5} /><Propeller x={1150} y={980} s={0.85} a={-t * 16 + 40} blur={0.5} />
  {Array.from({ length: 10 }).map((_, i) => { const q = (t * 0.04 + i / 10) % 1; return <circle key={i} cx={860 - q * 380 + 30 * sn(i * 3)} cy={1290 - 30 * sn(i * 1.3 + t * 0.2)} r={(30 + q * 60) * k} fill="#FFFFFF" opacity={(1 - q) * 0.8} />; })}
</g>;
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, bx = lerp(130, 440, kk(u, 0.05, 1)), near = kk(u, 0.2, 1), roll = (3 + 9 * near) * sn(t * (0.12 + 0.12 * near)), by = 1300, s = 0.9;
  const fe = feel(t, [[-1e3, "worried"], [0.42 * d, "scared"], [0.75 * d, "shocked"]]);
  return <Lit l="morning"><DaySky id="s9k" war={1} />
    <Lyr id="s9s" z={0.4}><Sea y={1180} t={t} id="s9sea" /></Lyr>
    <Lyr id="s9p" z={0.1}>{PROPS(t, 1)}</Lyr>
    <Lyr id="s9b" z={0}><g transform={`rotate(${roll.toFixed(3)} ${bx} ${by})`}>
      <Lifeboat x={bx} y={by} s={s} part="back" />
      {ST({ t, x: bx - 130, y: by + 93 * s, s: 0.8, id: "s9a", kit: SAILOR, expr: "scared", look: 6, pose: sit(t, roll, { armR: [80, 10], armL: [70, 20] }), shadow: false })}
      {ST({ t, x: bx + 60, y: by + 93 * s, s: 0.84, id: "s9v", kit: NURSE, ...fe, look: 6, pose: sit(t, roll, { armR: [60, 30], armL: [100, 20], tilt: -8 * near }), shadow: false })}
      <Lifeboat x={bx} y={by} s={s} part="front" /></g>
      <SeaFront y={by + 24} t={t * 1.4} amp={10 + 10 * near} /></Lyr>
    <Screen><Burst x={760} y={760} s={popS(t, 0.74 * d) * 0.5} text="PROPELLERS!" size={80} /></Screen>
  </Lit>;
};
// 10. She jumps, | gets sucked under the ship, | and cracks her head.   (a) crouch (anticipation) -> leap -> splash; (b) underwater: the
// current pulls her up under the dark keel; CLONK, stars.
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.25]), jump = 0.06 * d, s = 0.84;
  if (c === 0) {
    const bx = 440, by = 1300, roll = 9 * sn(t * 0.24);
    const crouchP: PP = { hipY: -40, lean: 24, tilt: 10, armR: [-30, 40], armL: [-36, 44], footL: [-20, GND], footR: [24, GND] };
    const [jx, jy, jr] = fly(t, jump, [bx + 60, by - 10], [-10, -20], { g: 1.1, spin: -5 });
    const inAir = t >= jump, splashT = jump + 21;
    const P: PP = inAir ? { lean: 30, tilt: 20, armR: [170, 10], armL: [165, 14], legL: [10, 0], legR: [-6, 0] } : crouchP;
    return <Lit l="morning"><DaySky id="s10k" war={1} />
      <Lyr id="s10s" z={0.4}><Sea y={1180} t={t} id="s10sea" /></Lyr>
      <Lyr id="s10p" z={0.1}>{PROPS(t, 1)}</Lyr>
      <Lyr id="s10b" z={0}><g transform={`rotate(${roll.toFixed(3)} ${bx} ${by})`}><Lifeboat x={bx} y={by} s={0.9} part="back" />
        {!inAir && ST({ t, x: bx + 60, y: by + 20, s, id: "s10v", kit: NURSE, expr: "determined", look: -6, flip: true, pose: { ...crouchP, hipY: -40 + 30 * kk(t, 0, jump) } })}
        <Lifeboat x={bx} y={by} s={0.9} part="front" /></g>
        {inAir && t < splashT && <g transform={`translate(${jx} ${jy}) rotate(${-jr - 30})`}>{ST({ t, x: 0, y: 0, s, id: "s10j", kit: NURSE, expr: "scared", look: -6, flip: true, pose: P })}</g>}
        <Splash x={lerp(bx + 60, jx, 1)} y={1330} k={t > splashT ? (t - splashT) / 26 : 0} s={1.1} />
        <SeaFront y={by + 24} t={t * 1.4} amp={18} /></Lyr>
    </Lit>;
  }
  const clonk = 0.68 * d, q = t - clonk, up = kk(u, 0.25, 0.68);
  const vy = q < 0 ? lerp(1500, 860, up * up) : 860 + 90 * spr(t, clonk) - 20 * kick(t, clonk, 0.4, 0.1), vx = 540 + 40 * sn(t * 0.08);
  const fe = feel(t, [[-1e3, "scared"], [clonk + 1, "shocked"], [clonk + 14, "sad"]]);
  const flail = (tt: number): PP => ({ lean: 6, tilt: -14, hipY: -10, armR: [150 + 30 * sn(tt * 0.5), 40], armL: [130 + 30 * sn(tt * 0.5 + 2), 50], legL: [20 + 20 * sn(tt * 0.4), -30], legR: [-10 + 20 * sn(tt * 0.4 + 1), -20] });
  return <Lit l="noon"><Underwater id="s10u" t={t} />
    <Lyr id="s10k" z={0.1}><path d={`M-900 ${-200} H 2000 V 520 Q 1400 640 540 660 Q -300 640 -900 520 Z`} fill="#1E2A36" stroke={INK} strokeWidth={10} transform={`translate(${-t * 1.5} 0)`} />
      <path d="M-900 560 Q 540 700 2000 560" stroke="#3B4A58" strokeWidth={10} fill="none" transform={`translate(${-t * 1.5} 0)`} /></Lyr>
    <Lyr id="s10m" z={0}>
      <g transform={`translate(${vx} ${vy}) rotate(${-8 + 6 * sn(t * 0.2)})`}>{ST({ t, x: 0, y: 330, s: 0.95, id: "s10w", kit: NURSE, ...fe, look: 0, pose: flail(t), motion: flail, fx: q > 0 ? ["dizzy"] : undefined, shadow: false })}</g>
      <Bubbles x={vx} y={vy - 20} t={t} n={12} h={600} />
      {q > 0 && q < 16 && <ImpactFlash x={vx} y={vy + 20} k={q / 16} />}</Lyr>
    <Screen><Burst x={760} y={760} s={popS(t, clonk) * 0.6} text="CLONK!" size={100} /></Screen>
  </Lit>;
};
// 11. She survives. | And this time, she saved her toothbrush.   She bursts up out of the water gasping, dazed; then, smug, raises the
// one thing she rescued: her toothbrush. DING.
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, pop = 0.04 * d, raise = 0.7 * d, y = 1300 + 260 * (1 - spr(t, pop)) + 8 * sn(t * 0.12);
  const P = (tt: number): PP => act({ lean: 0, tilt: 4 * sn(tt * 0.1), hipY: 0, armR: [100 + 10 * sn(tt * 0.3), 60], armL: [96 - 10 * sn(tt * 0.3), 66], legL: [6, 0], legR: [-6, 0] },
    { lean: -4, tilt: -8, hipY: 0, armR: [140, 24], armL: [90, 60], legL: [6, 0], legR: [-6, 0] }, tt, raise, 0.08);
  const fe = feel(t, [[-1e3, "shocked"], [0.2 * d, "worried"], [raise - 2, "smug"]]);
  return <Lit l="morning"><DaySky id="s11k" war={1} /><Clouds2 t={t} y={300} c="#D8DAD6" seed={11} />
    <Lyr id="s11s" z={0.3}><Sea y={1120} t={t} id="s11sea" />
      <g transform={`translate(${200 + 20 * sn(t * 0.05)} ${1250 + 6 * sn(t * 0.1)})`}><ellipse rx={70} ry={22} fill="none" stroke="#E04A3A" strokeWidth={22} /><ellipse rx={70} ry={22} fill="none" stroke={INK} strokeWidth={3} /></g>
      <rect x={760} y={1230 + 5 * sn(t * 0.09)} width={180} height={22} rx={6} fill="#8A5A30" stroke={INK} strokeWidth={4} transform={`rotate(-6 850 1240)`} /></Lyr>
    <Lyr id="s11m" z={0}>
      {ST({ t, x: 500, y: y + 210, s: 1.2, id: "s11v", kit: NURSE, ...fe, look: 0, pose: P(t), motion: P, fx: t < 0.3 * d ? ["dizzy"] : undefined, gr: t > raise ? "hold" : "open", holdAt: "hand", hold: t > raise ? <g transform="rotate(90)"><Toothbrush s={1.6} shine={kk(t, raise, raise + 8)} /></g> : undefined, shadow: false })}
      <SeaFront y={1330} t={t} amp={10} />
      <Splash x={540} y={1320} k={t > pop ? (t - pop) / 26 : 0} s={1.1} /></Lyr>
    <Screen><Burst x={330} y={1480} s={popS(t, raise + 3) * 0.5} text="SAVED IT!" size={82} /></Screen>
  </Lit>;
};
// 12. Three sister ships. | Three disasters. | She kept sailing for thirty more years.   (a) three cards stamped CRASH / SANK / SANK,
// tally 3; (b) Violet back in her stewardess uniform, tray in hand, walking a sunny deck.
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.52]);
  if (c === 0) {
    const cards: [number, "olympic" | "titanic" | "britannic", string, string, number, string][] = [[200, "olympic", "OLYMPIC", "1911", 0.02, "CRASH"], [540, "titanic", "TITANIC", "1912", 0.09, "SANK"], [880, "britannic", "BRITANNIC", "1916", 0.16, "SANK"]];
    return <Lit l="morning"><rect x={-900} y={-900} width={2900} height={3800} fill="#2A3550" />
      <g opacity={0.25}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-900 ${200 + i * 150} H 2000`} stroke="#4A5878" strokeWidth={3} />)}</g>
      <Lyr id="s12m" z={0}>{cards.map(([x, kind, name, yr, k0, st], i) => <g key={i} transform={`rotate(${(i - 1) * 3} ${x} 1150)`}>
        <ShipCard x={x} y={1150} k={popS(t, k0 * d) * 0.95} t={t} kind={kind} name={name} year={yr} id={`s12c${i}`} />
        <Stamp x={x} y={1080} s={popS(t, (0.22 + i * 0.03) * d) * 0.7} text={st} rot={-12} size={64} w={260} color="#C8302A" /></g>)}</Lyr>
      <Screen><Tally x={540} y={1560} n={3} k={popS(t, 0.29 * d)} t={t} t0={0.29 * d} /></Screen>
    </Lit>;
  }
  const X = (tt: number) => lerp(-80, 1180, kk(tt / d, 0.52, 1));
  const P = (tt: number): PP => { const g = gait((X(tt) + 80) / 1.2); return { ...g, armR: [34, 84], armL: [26, 90] }; };
  return <Lit l="noon"><DaySky id="s12k" /><Clouds2 t={t} y={260} seed={12} />
    <Lyr id="s12s" z={0.6}><Sea y={1150} t={t} id="s12sea" /></Lyr>
    <Lyr id="s12d" z={0}><Deck y={1760} railY={330} />
      {ST({ t, x: X(t), y: 1730, s: 1.2, id: "s12v", kit: VIOLET, expr: "happy", look: 6, gr: "hold", gl: "hold", pose: P(t), motion: P, path: (tt) => [X(tt), 1730], holdAt: "fixed", hold: <g transform="translate(10 6)"><Tray s={1.0} /></g> })}</Lyr>
    <Screen><Tag x={60} y={1580} k={kk(u, 0.68, 0.76)} text="30 MORE YEARS AT SEA" size={52} /><Tag x={60} y={1680} k={kk(u, 0.76, 0.84)} text="1920 → 1950" size={46} /></Screen>
  </Lit>;
};
// 13. And today, people still call her: | Miss Unsinkable.   Calm night sea, Violet at the rail; the brass nameplate. LOOP: the camera
// sinks to the night sea and shot 1 (Titanic's tilting deck) dissolves in.
const LOOP_AT = 0.84;
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, mix = kk(u, LOOP_AT, 0.97);
  const P = (tt: number): PP => stand(tt, 0.4, { armR: [12, 14], armL: [8, 16], lean: 2 });
  return <Lit l="night">
    <g opacity={1 - mix}>
      <NightSky id="s13n" t={t} moon={[760, 340]} />
      <Lyr id="s13s" z={0.8}><Sea y={1150} t={t * 0.5} night={1} id="s13sea" /><path d="M760 1160 L 700 1700 H 820 Z" fill="#FFF6D8" opacity={0.12} /></Lyr>
      <Lyr id="s13d" z={0}><Deck y={1760} railY={330} night={0.8} />
        {ST({ t, x: 380, y: 1730, s: 1.25, id: "s13v", kit: VIOLET, ...feel(t, [[-1e3, "calm"], [0.5 * d, "smug"]]), look: t > 0.5 * d ? 0 : 6, pose: P(t), motion: P })}</Lyr>
      <Screen><Plate x={540} y={1300} k={popS(t, 0.52 * d) * 0.95} text="MISS UNSINKABLE" sub="VIOLET JESSOP · 1887–1971" /></Screen>
    </g>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 98;

export const JESSOP_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "night" }, { fn: S2, light: "interior" }, { fn: S3, light: "day" }, { fn: S4, light: "day" }, { fn: S5, light: "night" },
  { fn: S6, light: "dawn" }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "day" }, { fn: S10, light: "day" },
  { fn: S11, light: "day" }, { fn: S12, light: "day" }, { fn: S13, light: "night" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips?: number[], hits?: number[], glide?: boolean): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 560, 1180, 1.6, -2];
export const JESSOP_CAMS: Cam[] = [
  C([S1K, [0.7, 560, 1240, 1.25, -1], [1, 540, 1260, 1.1, 0]], [], [0.3, 0.78], true),
  C([[0, 300, 1300, 1.15, 0], [1, 520, 1320, 1.3, 0]], [0], [0.65]),
  C([[0, 420, 1240, 1.0, 0], [0.44, 420, 1250, 1.15, 0], [0.515, 420, 1240, 1.0, 0], [0.52, 460, 1330, 1.15, 0], [1, 480, 1360, 1.25, 0]], [0, 0.52], [0.45, 0.86]),
  C([[0, 360, 1180, 1.0, 0], [1, 700, 1150, 1.1, 0]], [0], [0.44, 0.75]),
  C([[0, 460, 1150, 1.0, 0], [0.195, 400, 1180, 1.1, 0], [0.2, 560, 1320, 1.1, 0], [0.515, 560, 1330, 1.2, 0], [0.52, 560, 1100, 1.0, 0], [1, 560, 1400, 1.15, 0]], [0, 0.2, 0.52], [0.03, 0.46, 0.82]),
  C([[0, 520, 1300, 1.05, 0], [0.5, 480, 1320, 1.1, 0], [1, 470, 1300, 1.25, 0]], [0], [0.34, 0.76]),
  C([[0, 520, 1180, 1.0, 0], [0.355, 600, 1180, 1.1, 0], [0.36, 600, 1320, 1.15, 0], [1, 580, 1300, 1.25, 0]], [0, 0.36], [0.39, 0.8]),
  C([[0, 520, 1150, 1.0, 0], [0.36, 600, 1180, 1.05, 0], [1, 620, 1200, 1.1, 1]], [0], [0.36, 0.66]),
  C([[0, 520, 1200, 1.0, 0], [1, 640, 1220, 1.15, 0]], [0], [0.42, 0.75]),
  C([[0, 560, 1220, 1.05, 0], [0.245, 500, 1260, 1.1, 0], [0.25, 540, 1150, 1.0, 0], [1, 540, 980, 1.15, 0]], [0, 0.25], [0.06, 0.68]),
  C([[0, 540, 1200, 1.1, 0], [0.6, 540, 1180, 1.15, 0], [1, 560, 1120, 1.3, 0]], [0], [0.07, 0.72]),
  C([[0, 540, 1200, 1.0, 0], [0.515, 540, 1250, 1.05, 0], [0.52, 520, 1320, 1.1, 0], [1, 560, 1320, 1.15, 0]], [0, 0.52], [0.03, 0.1, 0.17, 0.29, 0.7]),
  C([[0, 480, 1350, 1.1, 0], [0.55, 520, 1300, 1.2, 0], [0.8, 540, 1250, 1.25, 0], [1, ...S1K.slice(1)] as K5], [0], [0.54], true),
];
export const JESSOP_KEYS: string[][] = [
  ["survived", "titanic", "shipwreck"], ["violet", "jessop", "stewardess"], ["1911", "olympic", "rams", "warship", "fine"], ["1912", "sister", "titanic"],
  ["iceberg", "officer", "baby", "lifeboat", "sixteen"], ["rescue", "grabs", "baby", "runs", "word"], ["war", "nurse", "third", "sister", "britannic"], ["1916", "mine", "sinks", "hour"],
  ["lifeboat", "dragged", "spinning", "propellers"], ["jumps", "sucked", "cracks", "head"], ["survives", "toothbrush"], ["three", "sister", "ships", "disasters", "thirty", "years"],
  ["today", "miss", "unsinkable"],
];
