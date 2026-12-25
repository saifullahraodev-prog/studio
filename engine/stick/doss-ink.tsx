// Stickbelievable Short #28: Desmond Doss, the true story behind Hacksaw Ridge (script approved 2026-12-25). Ink stickman, rig v17, real clothes.
// Bright layered world; the battle is smoke and dust, never blood (white bandages only). Red ONLY on Doss's medic cross and the SAVED counter.
// Layout: design px = screen px at zoom 1 (camera looks at 540,960). Captions keep y 380-560, labels sit at y ~ 640. Time t, d in 30-fps units.
// Beat lengths are estimates (owner's ~2.65 words/s) until the voice arrives; every shot scales its keys to its real length with mk().
import React from "react";
import { fontFamily } from "../shipguy/scenes";
import { kk, lerp, ShotFn } from "./benz";
import { Screen } from "./cine";
import type { Light } from "./cine";
import { Bubble } from "./emu-kit";
import { Burst, Tag } from "./graham";
import type { InkExpr, InkKit, InkPose } from "./ink";
import { Ink, InkHand, INKC, inkStand } from "./ink";
import { fc, Far, LensLeaves, Mid, Near, Room, Shade, Shafts, Tufts, WDefs, WHills, WSky } from "./ink-world";
import { BandageRoll, Barracks, Blast, Boot, Litter, BULLY, BULLY2, BULLY_HELMET, Bunk, Cliff, Coil, DOSS, DOSS_CAMP, GI, GLOVER, GLOVER_CAMP, Pole, RED, Rifle, Rope, SARGE, Smoke, Stump } from "./doss-kit";
import { popS } from "./morgan";
import { act, fly, gait, kick, say, spr } from "./motion";
import { Tx } from "./saccharin-kit";
import type { Cam } from "./ShortVideo";
import { Counter } from "./sully-kit";

type V2 = [number, number];
const sn = Math.sin, ink = INKC.ink;
// estimated beat lengths (30-fps units): words / 2.65 words per s + a short pause; beat 9 carries the 2 s silence
export const DOSS_D = [139, 139, 139, 105, 127, 139, 139, 105, 187, 82, 116, 116, 127];
export const DOSS_LINES = [
  "He refused to carry a gun in the middle of a war. Why?", "Because he believed saving a life mattered more than taking one.", "So he became a medic. The other soldiers threw shoes at him.",
  "His captain wanted him gone. But he told him...", "\"I will be right by your side, saving life while you take life.\"", "Then they climbed a cliff in Okinawa, straight into enemy fire.",
  "The others were driven back. Seventy-five wounded men were left on top.", "He stayed. No gun, and not enough rope.", "He lowered one man down. \"Please, Lord... help me get one more.\" (2 s silence)",
  "For twelve hours, he kept going back.", "Seventy-five men. Even some who had laughed at him.", "And the captain who wanted him gone? Saved too.", "Not one bullet. Just a rope. Do you know his name?"];
const mk = (i: number, d: number) => (f: number) => (f / DOSS_D[i]) * d;
const CounterAt: React.FC<{ v: number; t: number; pop: number; k?: number }> = ({ v, t, pop, k = 1 }) => <g transform="translate(905 700)"><Counter v={v} label="SAVED" s={0.62} pulse={Math.max(0, kick(t, pop)) * 0.8} k={k} c={RED} /></g>;
const face = (t: number, keys: [number, InkExpr][], ph = 0) => fc(t, keys, ph);

// a figure lying on its back on the ground, head to the left; up = how far the upper body is raised (degrees)
const Lying: React.FC<{ id: string; x: number; y: number; s: number; t: number; kit: InkKit; f: InkExpr; up?: number; pose?: InkPose; look?: V2; ph?: number }> = ({ id, x, y, s, t, kit, f, up = 0, pose = {}, look = [2, -6], ph = 0 }) =>
  <g transform={`translate(${x} ${y - 15 * s}) rotate(${-90 + up})`}><Ink id={id} x={0} y={0} s={s} t={t} kit={kit} pose={{ legR: [4, 2], legL: [-4, 6], armR: [14, 10], armL: [-10, 16], ...pose }} {...face(t, [[0, f]], ph)} look={look} shadow={false} /></g>;

// ---------------------------------------------------------------- the training camp (shots 1, 2, 4, 5)
const Camp: React.FC<{ id: string; t: number; g?: number }> = ({ id, t, g = 1400 }) => <g>
  <Far id={`${id}f`}><WSky t={t} sun={[860, 220]} /><WHills y={1060} /></Far>
  <Mid id={`${id}m`}><g transform="translate(0 70) scale(1 0.92)"><Barracks y={g} /></g><Pole x={960} y={g + 20} t={t} /></Mid>
  <path d={`M-900 ${g} Q 540 ${g - 30} 2000 ${g} V2700 H-900 Z`} fill="#DCC796" stroke={ink} strokeWidth={5} /><path d={`M-900 ${g + 40} Q 540 ${g + 10} 2000 ${g + 40}`} fill="none" stroke="#C4AC74" strokeWidth={8} opacity={0.7} />
  <Tufts y={g + 70} n={6} c="#8AA048" t={t} /><Shafts x={980} a={28} t={t} /></g>;

// 1. HOOK: an officer shoves a rifle at him; his open hands stay open; it drops.
const Hook: React.FC<{ t: number; d: number }> = ({ t, d }) => {
  const m = mk(0, d), push = spr(t, -12), shove = m(52), drop = shove + 6, G = 1990, S = 2.6, rx = lerp(300, 360, push) + 26 * spr(t, shove) * (t < drop ? 1 : 0);
  const r = fly(t, drop, [rx, 1470], [-0.6, -1.5], { g: 0.9, spin: -1.2 }), held = t < drop;
  const ox = 220, sb = (wx: number, wy: number): V2 => [(wx - ox) / S, (wy - G) / S];
  const O = act(inkStand(t, 0.4, { lean: 6 + 6 * push }), inkStand(t, 0.4, { lean: -2, armR: [60, 50], armL: [-30, 90] }), t, drop + 2, 0.1);
  const opose: InkPose = held ? { ...O, tR: sb(rx + 10, 1478), tL: sb(rx + 196, 1466) } : O;
  const D0 = inkStand(t, 0.7, { lean: -2 }), dp: InkPose = { ...D0, tR: [52 + 4 * sn(t * 0.05), -258 + 10 * kick(t, shove)], tL: [34, -246 + 8 * kick(t, shove)] };
  return <g><WDefs /><Camp id="d1" t={t} />
    <Shade x={300} y={G} rx={200} /><Shade x={860} y={G} rx={200} />
    {held && <g transform={`translate(${rx} 1470)`}><Rifle s={1.5} /></g>}
    <Ink id="d1o" x={ox} y={G} s={S} t={t} kit={{ ...SARGE, wear: { ...SARGE.wear!, hat: undefined }, hair: "side", hairC: "#3A2A20" }} pose={opose} {...face(t, [[0, "angry"], [drop + 2, "furious"]], 1)} talk={say(m(8), m(40), 0.3)(t) * 0.8} look={[8, 0]} gripR={held ? "fist" : "open"} gripL={held ? "fist" : "point"} shadow={false} />
    <Ink id="d1d" x={860} y={G} s={S} t={t} flip kit={DOSS_CAMP} pose={dp} {...face(t, [[0, "calm"], [m(30), "determined"], [m(108), "calm"]], 2)} look={t > m(108) ? [3, 2] : [8, 1]} gripR="open" gripL="open" shadow={false} />
    {!held && r[1] < 2200 && <g transform={`translate(${r[0]} ${r[1]}) rotate(${r[2]})`}><Rifle s={1.5} /></g>}
    <Near id="d1n"><LensLeaves x={1090} y={1990} k={1.3} r={-28} t={t} c="#6E8A3A" /></Near>
  </g>;
};
const S1: ShotFn = ({ t, d }) => <Hook t={t} d={d} />;

// 2. saving a life mattered more than taking one: he winds a bandage round a man's arm; the rifle lies in the dirt at the lens
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), G = 1900, S = 2.5, w = t * 0.16, wrap = Math.min(1, t / m(110)), arm: V2 = [598, 1432];
  const sb = (x0: number, wx: number, wy: number): V2 => [(wx - x0) / S, (wy - G) / S];
  const dp: InkPose = { ...inkStand(t, 0.2, { lean: 6 }), tR: sb(360, arm[0] - 34 + 16 * Math.cos(w), arm[1] + 6 + 18 * sn(w)), tL: sb(360, arm[0] + 30, arm[1] - 10) };
  const sp: InkPose = { ...inkStand(t, 0.9, { lean: -3 }), tR: [(780 - arm[0] - 46) / S, (arm[1] - G) / S], armL: [-18, 24] };
  return <g><WDefs /><Camp id="d2" t={t} />
    <Shade x={380} y={G} rx={190} /><Shade x={780} y={G} rx={190} />
    <Ink id="d2s" x={780} y={G} s={S} t={t} flip kit={{ ...BULLY2, wear: { ...BULLY2.wear!, style: "work" } }} pose={sp} {...face(t, [[0, "worried"], [m(70), "calm"], [m(112), "happy"]], 1)} look={[6, 2]} gripR="fist" shadow={false} />
    {/* the bandage: turns already wound round the forearm, and the strip running to the roll */}
    {Array.from({ length: Math.max(1, Math.round(5 * wrap)) }).map((_, i) => <path key={i} d={`M${arm[0] - 34 + i * 13} ${arm[1] - 16} l 9 32`} stroke={ink} strokeWidth={15} strokeLinecap="round" />)}
    {Array.from({ length: Math.max(1, Math.round(5 * wrap)) }).map((_, i) => <path key={i} d={`M${arm[0] - 34 + i * 13} ${arm[1] - 16} l 9 32`} stroke="#FBFAF5" strokeWidth={10} strokeLinecap="round" />)}
    <Ink id="d2d" x={360} y={G} s={S} t={t} kit={DOSS_CAMP} pose={dp} {...face(t, [[0, "determined"], [m(80), "calm"], [m(114), "happy"]], 2)} look={[8, 5]} gripR="pinch" gripL="pinch" shadow={false}
      hold={<g transform="translate(20 -2)"><BandageRoll s={1.1} /></g>} />
    <Near id="d2n"><g transform="translate(230 1985) rotate(-4)"><Rifle s={2.2} /></g></Near>
    <Screen><Tag x={60} y={640} k={kk(t, m(30), m(40))} text="SAVE, DON'T TAKE" size={42} /></Screen></g>;
};

// 3. the barracks: he prays at his bunk; a man throws boots at his back and laughs
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), G = 1860, S = 2.3, th = [m(40), m(92)], hits = th.map((x) => x + 9), flinch = hits.reduce((a, h) => a + Math.max(0, kick(t, h)), 0);
  const throwArm = (t0: number) => act(inkStand(t, 0.4, { armR: [-40, 70] }), inkStand(t, 0.4, { lean: 8, armR: [110, 20] }), t, t0, 0.2);
  const T = t < th[0] - 8 ? inkStand(t, 0.4, { armR: [-10, 30] }) : t < th[1] - 10 ? (t < th[0] + 14 ? throwArm(th[0]) : inkStand(t, 0.4, { armR: [-40, 70] })) : throwArm(th[1]);
  return <g><WDefs /><Room id="d3" floor={1640}><rect x={640} y={720} width={300} height={340} fill="#BFE3F6" stroke={ink} strokeWidth={14} /><path d="M790 720 V1060 M640 880 H940" stroke="#fff" strokeWidth={7} /></Room>
    <Bunk x={-120} y={1700} />
    <Shade x={430} y={G} rx={160} c="#3A1E08" /><Shade x={770} y={G} rx={150} c="#3A1E08" /><Shade x={980} y={G} rx={150} c="#3A1E08" />
    <Ink id="d3d" x={430} y={G} s={S} t={t} flip kit={DOSS_CAMP} pose={{ ...inkStand(t, 0.1, { lean: 5, tilt: 9 + 4 * flinch }), tR: [34, -214], tL: [30, -206] }} face="calm" blink={1} look={[4, 6]} gripR="fist" gripL="fist" shadow={false} talk={say(m(4), d, 0.2, 0.3)(t) * 0.35} />
    <Ink id="d3b" x={770} y={G} s={S} t={t} flip kit={BULLY} pose={T} {...face(t, [[0, "smug"], [th[0] + 8, "laugh"], [m(70), "smug"], [th[1] + 8, "laugh"]], 1)} look={[8, 0]} gripR={t < th[0] - 2 || (t > th[0] + 2 && t < th[1] - 2) ? "fist" : "open"} shadow={false} />
    <Ink id="d3c" x={990} y={G} s={S} t={t} flip kit={BULLY2} pose={act(inkStand(t, 0.8, { armR: [-6, 14] }), inkStand(t, 0.8, { lean: -6, armR: [90, 20], armL: [-30, 100] }), t, th[0] + 6)} {...face(t, [[0, "smug"], [th[0] + 8, "laugh"]], 2)} look={[8, 0]} gripR={t > th[0] + 6 ? "point" : "rest"} gripL="fist" shadow={false} />
    {th.map((t0, i) => { if (t < t0) return null; const b = fly(t, t0, [700, 1330 - i * 30], [-24, -5], { g: 1.1, floor: G - 16, spin: -24, bounce: 0.3 }), hit = t > t0 + 9;
      const p = hit ? fly(t, t0 + 9, [484, 1330 - i * 30 + 10], [4, -2], { g: 1.1, floor: G - 16 - i * 4, spin: 14, bounce: 0.3 }) : b;
      return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]}) scale(1.6)`}><Boot /></g>; })}
    <Screen><Tag x={60} y={640} k={kk(t, m(6), m(14))} text="ARMY MEDIC" size={44} /></Screen></g>;
};

// 4. the captain points him out of the unit
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), G = 1900, S = 2.5, pt = m(18);
  return <g><WDefs /><Camp id="d4" t={t} />
    <Shade x={320} y={G} rx={190} /><Shade x={770} y={G} rx={190} />
    <Ink id="d4d" x={320} y={G} s={S} t={t} kit={DOSS_CAMP} pose={act(inkStand(t, 0.2), inkStand(t, 0.2, { lean: 3, armR: [-6, 30], armL: [10, 20] }), t, m(70))} {...face(t, [[0, "calm"], [pt + 6, "worried"], [m(70), "determined"]], 2)} look={[8, -1]} talk={say(m(84), d, 0.4)(t) * 0.7} shadow={false} />
    <Ink id="d4c" x={770} y={G} s={S} t={t} flip kit={GLOVER_CAMP} pose={act(inkStand(t, 0.6, { armR: [-4, 14], armL: [-10, 16] }), inkStand(t, 0.6, { lean: 4, armR: [146, -6], armL: [-30, 98] }), t, pt, 0.2)} {...face(t, [[0, "angry"], [pt, "furious"], [m(66), "angry"]], 1)} talk={say(pt, m(64), 0.1)(t)} look={[9, 0]} gripR={t > pt ? "point" : "rest"} gripL="fist" shadow={false} />
    <Screen><Tag x={560} y={640} k={kk(t, m(6), m(14))} text="HIS CAPTAIN" size={42} /></Screen></g>;
};

// 5. "I will be right by your side, saving life while you take life."
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), G = 1960, S = 2.75;
  return <g><WDefs /><Camp id="d5" t={t} g={1440} />
    <Shade x={300} y={G} rx={200} /><Shade x={820} y={G} rx={200} />
    <Ink id="d5c" x={830} y={G} s={S} t={t} flip kit={GLOVER_CAMP} pose={act(inkStand(t, 0.6, { armR: [-10, 30], armL: [-30, 98] }), inkStand(t, 0.6, { lean: -6, armR: [-8, 14], armL: [-14, 20] }), t, m(76))} {...face(t, [[0, "angry"], [m(76), "shocked"], [m(100), "curious"]], 1)} look={[9, -1]} gripL="fist" shadow={false} />
    <Ink id="d5d" x={290} y={G} s={S} t={t} kit={DOSS_CAMP} pose={act(inkStand(t, 0.2, { armR: [-6, 30] }), inkStand(t, 0.2, { lean: 5, armR: [40, 70], armL: [10, 20] }), t, m(24))} {...face(t, [[0, "determined"], [m(70), "calm"], [m(100), "happy"]], 2)} talk={say(m(2), m(118), 0.2)(t)} look={[9, -1]} gripR={t > m(24) ? "open" : "rest"} shadow={false} />
    <Screen><Bubble x={560} y={760} k={popS(t, m(6)) * 0.86} tx={-210} ty={230}><Tx x={0} y={-62} size={34} w={900}>I'LL BE RIGHT BY YOUR SIDE,</Tx><Tx x={0} y={20} size={72} w={900}>SAVING LIFE</Tx><Tx x={0} y={84} size={36} w={900}>WHILE YOU TAKE LIFE.</Tx></Bubble></Screen></g>;
};

// ---------------------------------------------------------------- the battlefield (shots 6-13)
const WarSky: React.FC<{ id: string; t: number; dusk?: number; hy?: number }> = ({ id, t, dusk = 0, hy = 1200 }) => <Far id={`${id}f`}>
  <WSky t={t} sun={[860, 260]} />{dusk > 0 && <g opacity={dusk}><WSky t={t} dusk sun={[880, 1000]} /></g>}<WHills y={hy} dusk={dusk > 0.5} />
  <rect x={-900} y={-700} width={2900} height={3400} fill="#EFE6D6" opacity={0.28} />
  <Smoke x={-200} y={hy - 300} k={1.8} t={t} o={0.55} /><Smoke x={900} y={hy - 380} k={2.2} t={t * 0.7} o={0.5} c="#CFC8BC" /></Far>;
const Ground: React.FC<{ g: number; t: number; edge?: number }> = ({ g, t, edge }) => <g>
  <path d={`M-900 ${g} Q 540 ${g - 30} ${edge ?? 2000} ${g} ${edge ? `L${edge + 40} 2700` : "V2700"} H-900 Z`} fill="#A89D66" stroke={ink} strokeWidth={6} strokeLinejoin="round" />
  {edge && <path d={`M${edge} ${g} L${edge + 40} 2700 H${edge - 140} Z`} fill="#8E7656" opacity={0.5} />}
  {[[160, 70, 120], [720, 160, 90], [420, 330, 150]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={g + y} rx={r} ry={r * 0.22} fill="#7E7046" stroke={ink} strokeWidth={4} /><ellipse cx={x} cy={g + y + 6} rx={r * 0.7} ry={r * 0.12} fill="#5E5434" opacity={0.6} /></g>)}
  <Tufts y={g + 40} n={6} c="#7E7A3E" t={t} /></g>;
const Splinter: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-18 0 L-14 -150 L-4 -190 L2 -160 L10 -200 L14 -150 L20 0 Z" fill="#6E5236" stroke={ink} strokeWidth={5} strokeLinejoin="round" /><path d="M2 -120 L50 -170" stroke={ink} strokeWidth={10} strokeLinecap="round" /><path d="M2 -120 L50 -170" stroke="#6E5236" strokeWidth={5} strokeLinecap="round" /></g>;

// 6. they climb the cargo nets up the escarpment, into fire
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), top = 830, bot = 1780, fx = 600, lean = -70, S = 1.25;
  const climber = (i: number, kit: InkKit, x0: number, y0: number, f: InkExpr) => { const y = y0 - t * 1.05, v = (y - top) / (bot - top), wx = fx + lean * v - 34 * S, p = t * 0.09 + i * 1.7, c = sn(p);
    return <Ink key={i} id={`d6${i}`} x={wx - 44} y={y} s={S} t={t} kit={kit} pose={{ ...inkStand(t, i, { lean: 10, hipY: -10 }), tR: [56, -300 + 26 * c], tL: [50, -262 - 26 * c], footR: [44, -34 - 24 * Math.max(0, -c)], footL: [36, -6 - 24 * Math.max(0, c)] }} {...face(t, [[0, f]], i)} look={[7, -7]} gripR="fist" gripL="fist" shadow={false} />; };
  return <g><WDefs /><WarSky id="d6" t={t} hy={1300} />
    <Blast x={760} y={top - 30} t={t} t0={m(36)} s={0.8} /><Blast x={1040} y={top - 60} t={t} t0={m(96)} s={0.9} />
    <Cliff fx={fx} top={top} bottom={bot} lean={lean} net t={t} />
    <Smoke x={700} y={top - 60} k={1.1} t={t} o={0.85} />
    <path d={`M-900 ${bot} Q 400 ${bot - 20} 2000 ${bot + 10} V2700 H-900 Z`} fill="#A89D66" stroke={ink} strokeWidth={6} />
    {climber(0, GI(0), 0, 1250, "scared")}{climber(2, DOSS, 0, 1800, "determined")}
    <Near id="d6n"><Smoke x={-120} y={2000} k={2.2} t={t} o={0.7} /></Near>
    <Screen><Tag x={60} y={640} k={kk(t, m(14), m(24))} text="OKINAWA · MAY 1945" size={40} /></Screen></g>;
};

// 7. on top: the others fall back, the wounded are left lying in the smoke
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), G = 1500;
  const runner = (i: number, x0: number, sc: number) => { const x = x0 + t * (9 + i), dist = (x - x0) / sc; return <Ink key={i} id={`d7r${i}`} x={x} y={G + 20 + i * 30} s={sc} t={t} kit={GI(i + 4)} pose={gait(dist, { run: true, lean: 10 })} {...face(t, [[0, "scared"]], i)} look={[9, 0]} gripR="fist" gripL="fist" />; };
  return <g><WDefs /><WarSky id="d7" t={t} hy={1260} />
    <Blast x={300} y={G - 120} t={t} t0={m(20)} s={0.7} /><Blast x={820} y={G - 160} t={t} t0={m(84)} s={0.8} />
    <Ground g={G} t={t} /><Splinter x={980} y={G + 20} k={1.2} /><Splinter x={120} y={G + 10} k={0.9} />
    {runner(0, 260, 1.3)}{runner(1, 40, 1.4)}{runner(2, -180, 1.35)}
    <Lying id="d7a" x={520} y={1660} s={1.25} t={t} kit={GI(1)} f="scared" up={6} pose={{ armR: [160, 10] }} ph={1} />
    <Lying id="d7b" x={1060} y={1760} s={1.3} t={t} kit={GI(2)} f="worried" ph={2} />
    <Lying id="d7c" x={700} y={1890} s={1.4} t={t} kit={GI(3)} f="sad" up={4} ph={3} />
    <Smoke x={-100} y={G - 40} k={1.2} t={t} o={0.7} />
    <Near id="d7n"><Smoke x={900} y={2050} k={2} t={t} o={0.6} /></Near>
    <Screen><Bubble x={340} y={1150} k={popS(t, m(58)) * 0.42 * (1 - kk(t, m(118), m(128)))} tx={-40} ty={260}><Tx x={0} y={24} size={96} w={900}>MEDIC!</Tx></Bubble>
      <Tag x={560} y={640} k={kk(t, m(70), m(80))} text="75 WOUNDED LEFT" size={40} /></Screen></g>;
};

// 8. he stays at the edge, the rope too short; then his hands double it into two loops
const S8_CUT = 0.56;
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), q = d * S8_CUT, G = 1500, edge = 880;
  if (t < q) return <g><WDefs /><WarSky id="d8" t={t} hy={1260} /><Blast x={260} y={G - 160} t={t} t0={m(16)} s={0.7} />
    <Ground g={G} t={t} edge={edge} />
    <Rope d={`M${edge - 90} ${G - 250} Q ${edge + 10} ${G - 120} ${edge + 6} ${G + 4} Q ${edge + 30} ${G + 180} ${edge + 44 + 4 * sn(t * 0.1)} ${G + 300}`} w={10} />
    <Shade x={edge - 170} y={G} rx={150} />
    <Ink id="d8d" x={edge - 170} y={G} s={2.2} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.3, { lean: 18, hipY: -46 }), tR: [74, -180], tL: [52, -160] }} {...face(t, [[0, "determined"], [m(30), "worried"]], 2)} look={[7, 8]} gripR="fist" gripL="pinch" shadow={false} hold={<g transform="translate(10 6) rotate(70)"><Coil s={0.8} /></g>} />
    <Lying id="d8a" x={430} y={1720} s={1.6} t={t} kit={GI(1)} f="worried" up={8} ph={1} />
    <Near id="d8n"><Smoke x={-80} y={2050} k={2} t={t} o={0.6} /></Near>
    <Screen><Tag x={60} y={640} k={kk(t, m(30), m(40))} text="NOT ENOUGH ROPE" size={42} /></Screen></g>;
  // close-up: two hands fold the rope back on itself and tie it so it makes two loops
  const u = t - q, k = Math.min(1, u / 30), k2 = kk(u, 14, 36), cx = 540, cy = 1180;
  return <g><WDefs /><WarSky id="d8c" t={t} hy={1500} /><rect x={-900} y={1500} width={2900} height={1300} fill="#A89D66" />
    <Rope d={`M${cx - 30} 2300 Q ${cx - 40} 1700 ${cx - 14} 1330`} w={16} /><Rope d={`M${cx + 30} 2300 Q ${cx + 40} 1700 ${cx + 14} 1330`} w={16} />
    <Rope d={`M${cx - 14} 1330 C ${cx - 220 * k} ${cy - 20} ${cx - 260 * k} ${cy - 300 * k} ${cx - 40} ${cy - 250 * k} C ${cx} ${cy - 220 * k} ${cx} ${cy - 60} ${cx} 1330`} w={16} />
    <Rope d={`M${cx + 14} 1330 C ${cx + 220 * k2} ${cy - 10} ${cx + 270 * k2} ${cy - 290 * k2} ${cx + 40} ${cy - 250 * k2} C ${cx} ${cy - 220 * k2} ${cx} ${cy - 60} ${cx} 1330`} w={16} />
    <circle cx={cx} cy={1336} r={30} fill="#D9BC80" stroke={ink} strokeWidth={6} />
    {[[-1, 350, 1050, -60], [1, 730, 1050, 240]].map(([sd, x, y, a]) => <g key={sd}><path d={`M${(sd as number) < 0 ? -200 : 1280} 2100 L${x} ${y}`} stroke={ink} strokeWidth={96} strokeLinecap="round" /><path d={`M${(sd as number) < 0 ? -200 : 1280} 2100 L${x} ${y}`} stroke="#7B7D4E" strokeWidth={84} strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(${(a as number) + 8 * sn(u * 0.2 + (sd as number))}) scale(5.2)`}><InkHand grip="fist" th={sd as number} /></g></g>)}
  </g>;
};

// 9. he lowers the first man down the cliff, praying; then 2 s of silence: only the rope and the counter
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), G = 1500, edge = 640, low = kk(t, m(6), m(108)), my = lerp(1760, 2420, low), mx = edge + 74, pr = m(56), hit = m(108);
  const pull = 6 * sn(t * 0.22) * (low > 0 && low < 1 ? 1 : 0);
  const dp: InkPose = { ...inkStand(t, 0.2, { lean: -14, hipY: -14 }), footR: [40, 0], footL: [-46, 0], tR: [88 + pull * 0.4, -210], tL: [56 + pull * 0.4, -196] };
  const hx = 330 + 2.1 * 80, hy = G - 2.1 * 205;
  return <g><WDefs /><WarSky id="d9" t={t} hy={1700} />
    <Smoke x={980} y={1900} k={1.6} t={t} o={0.7} />
    {/* the hanging man in the two loops, facing the rock, looking up */}
    <Ink id="d9m" x={mx + 30} y={my} s={1.75} t={t} flip kit={GI(2)} pose={{ ...inkStand(t, 2), footR: undefined, footL: undefined, legR: [80, -80], legL: [70, -66], hR: [52, -92], hL: [38, -98] }} {...face(t, [[0, "scared"], [m(60), "worried"]], 1)} look={[3, -8]} gripR="fist" gripL="fist" shadow={false} />
    <Rope d={`M${mx + 10} ${my - 1.75 * 260} Q ${mx - 6} ${my - 1.75 * 200} ${mx - 30} ${my - 1.75 * 150} Q ${mx + 20} ${my - 1.75 * 120} ${mx + 50} ${my - 1.75 * 168}`} w={8} />
    <Rope d={`M${mx + 10} ${my - 1.75 * 260} L${edge + 8} ${G + 6}`} w={9} />
    <path d={`M-900 ${G} Q 200 ${G - 20} ${edge} ${G} L${edge + 30} 2700 H-900 Z`} fill="#A89D66" stroke={ink} strokeWidth={6} strokeLinejoin="round" /><path d={`M${edge} ${G} L${edge + 30} 2700 H${edge - 150} Z`} fill="#8E7656" opacity={0.55} />
    {[[180, 1640], [430, 1760], [260, 1900]].map(([x, y]) => <path key={x} d={`M${x} ${y} l 60 -14 l 40 20 l -70 10 Z`} fill="#8E7656" stroke={ink} strokeWidth={4} />)}
    <g transform={`translate(120 ${G + 4})`}><Stump s={1.3} /></g>
    <Rope d={`M${edge + 8} ${G + 4} L${hx} ${hy}`} w={9} /><Rope d={`M${hx - 20} ${hy + 6} Q 300 ${G - 200} 168 ${G - 72} Q 120 ${G - 52} 80 ${G - 78}`} w={9} />
    <Shade x={330} y={G} rx={150} />
    <Ink id="d9d" x={330} y={G} s={2.1} t={t} kit={DOSS} pose={dp} {...face(t, [[0, "determined"], [pr - 4, "worried"], [m(124), "sad"]], 2)} blink={t > pr && t < m(120) ? 0.92 : 0} look={t > pr ? [2, -9] : [8, 6]} talk={say(pr, m(120), 0.2, 0.3)(t) * 0.45} gripR="fist" gripL="fist" shadow={false} />
    <Screen><CounterAt v={t > hit ? 1 : 0} t={t} pop={hit} k={spr(t, m(4))} /></Screen></g>;
};

// 10. twelve hours: he drags man after man to the edge while the sun crosses the sky; the counter runs
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), G = 1520, k = t / d, half = d / 2, ph = Math.floor(t / half), dx = lerp(860, 200, (t % half) / half), S = 2.1, n = Math.round(lerp(1, 62, Math.min(1, t / m(76))));
  const pose: InkPose = { ...gait((860 - dx) / S, { lean: 14 }), lean: 16, tR: [-14, -232], tL: [-6, -226] };
  const lx = dx + 120, ly = G + 30, hand: V2 = [dx - 14 * -S, G - 232 * S];
  return <g><WDefs /><WarSky id="d10" t={t} dusk={kk(k, 0.2, 0.95)} hy={1290} />
    <circle cx={lerp(200, 980, k)} cy={lerp(700, 980, k) - 160 * sn(Math.PI * k)} r={50} fill="#FFF3C4" opacity={0.9} />
    <Ground g={G} t={t} /><Splinter x={980} y={G + 10} k={1.1} />
    <g transform={`translate(${lx} ${ly}) rotate(-4)`}><Litter w={430} /></g>
    <Lying id="d10m" x={lx + 440} y={ly - 10} s={1.1} t={t} kit={GI(ph + 5)} f="sad" up={-4} />
    <Rope d={`M${lx - 14} ${ly - 4} Q ${lx - 40} ${ly - 160} ${hand[0]} ${hand[1]}`} w={8} />
    <Shade x={dx} y={G + 20} rx={140} />
    <Ink id="d10d" x={dx} y={G + 20} s={S} t={t} flip kit={DOSS} pose={pose} {...face(t, [[0, "determined"]], 2)} look={[9, 2]} gripR="fist" gripL="fist" shadow={false} />
    <Near id="d10n"><Smoke x={-60} y={2060} k={2} t={t} o={0.6} /></Near>
    <Screen><Tag x={60} y={640} k={kk(t, m(6), m(14))} text="12 HOURS" size={46} /><CounterAt v={n} t={t} pop={-99} /></Screen></g>;
};

// 11. dusk at the foot of the cliff: rows of rescued men in bandages; the man who threw the boots looks up at the cliff
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), G = 1720, n = Math.round(lerp(62, 75, kk(t, m(4), m(40)))), done = m(42);
  const sit = (ph: number, o: InkPose = {}): InkPose => ({ ...inkStand(t, ph, { hipY: -96, armR: [40, 70], armL: [30, 80], lean: 8, ...o }), footR: [64, 0], footL: [56, -2] });
  const band = (x: number, y: number, w = 40) => <path d={`M${x - w / 2} ${y} h${w}`} stroke="#FBFAF5" strokeWidth={14} strokeLinecap="round" />;
  return <g><WDefs /><WarSky id="d11" t={t} dusk={1} hy={1300} />
    <g transform="translate(0 0)"><Cliff fx={820} top={520} bottom={G} lean={-60} t={t} /></g>
    <Rope d={`M${830} 520 Q ${780 + 6 * sn(t * 0.06)} 1100 ${770} ${G - 10}`} w={8} />
    <path d={`M-900 ${G} Q 400 ${G - 20} 2000 ${G + 10} V2700 H-900 Z`} fill="#8E8A5A" stroke={ink} strokeWidth={6} />
    
    <Ink id="d11c" x={300} y={G + 60} s={1.7} t={t} kit={GI(7)} pose={sit(1)} {...face(t, [[0, "sad"], [done, "calm"]], 2)} look={[6, -4]} shadow={false} />
    <Shade x={590} y={G + 190} rx={160} />
    <Ink id="d11b" x={590} y={G + 190} s={2.2} t={t} kit={BULLY_HELMET} pose={sit(3, { armL: [20, 90] })} {...face(t, [[0, "worried"], [m(52), "sad"], [m(84), "calm"]], 3)} look={t > m(46) ? [9, -9] : [5, 3]} shadow={false} />
    {band(560, G + 190 - 2.2 * 205, 54)}
    <Near id="d11n"><LensLeaves x={60} y={2010} k={1.2} r={30} t={t} c="#6E7A3A" /></Near>
    <Screen><CounterAt v={n} t={t} pop={done} /><Burst x={540} y={760} s={popS(t, done) * 0.6 * (1 - kk(t, m(70), m(80)))} text="75 MEN" size={110} rot={-5} fill="#FFFFFF" color={RED} /></Screen></g>;
};

// 12. the captain who wanted him gone, hanging in the loops, looks up at the medic lowering him
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d), E = 1320, wall = 420, cy = lerp(2110, 2210, kk(t, 0, d)), cx = 640;
  return <g><WDefs /><WarSky id="d12" t={t} dusk={0.8} hy={1700} />
    <Smoke x={900} y={1700} k={1.4} t={t} o={0.6} />
    <path d={`M-900 ${E} H${wall} L${wall + 30} 2700 H-900 Z`} fill="#B9A07A" stroke={ink} strokeWidth={7} strokeLinejoin="round" />
    {[1200, 1450, 1700, 1980].map((y, i) => <path key={y} d={`M${wall + 6 * (i % 2)} ${y} q -160 -20 -420 0`} fill="none" stroke="#8E7656" strokeWidth={7} strokeLinecap="round" />)}
    <path d={`M-900 ${E} H${wall + 10}`} stroke="#8A7A4A" strokeWidth={16} strokeLinecap="round" />
    <Rope d={`M${wall + 76} ${E + 70} Q ${cx - 10} ${E + 300} ${cx + 4} ${cy - 2.15 * 260}`} w={9} />
    <Ink id="d12c" x={cx + 30} y={cy} s={2.15} t={t} flip kit={GLOVER} pose={{ ...inkStand(t, 2), footR: undefined, footL: undefined, legR: [80, -80], legL: [70, -66], hR: [52, -92], hL: [38, -98] }} {...face(t, [[0, "shocked"], [m(40), "sad"], [m(76), "happy"]], 1)} look={[-6, -9]} gripR="fist" gripL="fist" shadow={false} />
    <Rope d={`M${cx + 4} ${cy - 2.15 * 260} Q ${cx - 30} ${cy - 2.15 * 190} ${cx - 40} ${cy - 2.15 * 150}`} w={7} />
    <Ink id="d12d" x={wall - 120} y={E} s={1.8} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.4, { lean: 36, hipY: -36 }), tR: [104, -118], tL: [94, -104] }} {...face(t, [[0, "determined"], [m(70), "happy"]], 2)} look={[6, 9]} gripR="fist" gripL="fist" shadow={false} />
    <Screen><Tag x={600} y={640} k={kk(t, m(8), m(16))} text="HIS CAPTAIN" size={42} /><CounterAt v={75} t={t} pop={-99} /></Screen></g>;
};

// 13. sunset: he sits at the edge and looks at his empty hands; a red "?"; then back to the first picture (loop)
const S13_CUT = 0.5, LOOP_AT = 0.86;
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), u = t / d, mix = kk(u, LOOP_AT, 0.99), q = d * S13_CUT, G = 1560;
  const wide = <g><WDefs /><WarSky id="d13" t={t} dusk={1} hy={1360} />
    <Ground g={G} t={t} edge={900} /><g transform={`translate(700 ${G + 4})`}><Coil s={1.1} /></g>
    <Shade x={480} y={G + 6} rx={140} />
    <Ink id="d13d" x={480} y={G + 6} s={2.2} t={t} kit={DOSS} pose={{ ...inkStand(t, 0.2, { hipY: -96, lean: 14 }), footR: [70, 0], footL: [60, -2], tR: [64, -150], tL: [52, -140] }} {...face(t, [[0, "calm"], [m(30), "sad"], [m(50), "calm"]], 2)} look={[6, 7]} gripR="open" gripL="open" shadow={false} /></g>;
  const hands = <g><WDefs /><WarSky id="d13h" t={t} dusk={1} hy={1700} /><rect x={-900} y={1640} width={2900} height={1100} fill="#8E8A5A" />
    {[[-1, 360, 1360, -78], [1, 720, 1360, -102]].map(([sd, x, y, a]) => <g key={sd}><path d={`M${(sd as number) < 0 ? 60 : 1020} 2300 L${x} ${y + 60}`} stroke={ink} strokeWidth={96} strokeLinecap="round" /><path d={`M${(sd as number) < 0 ? 60 : 1020} 2300 L${x} ${y + 60}`} stroke="#7B7D4E" strokeWidth={84} strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(${(a as number) + 2 * sn(t * 0.08 + (sd as number))}) scale(6)`}><InkHand grip="open" th={-(sd as number)} /></g></g>)}
    <Rope d={`M-200 1330 Q 360 1300 540 1340 T 1300 1300`} w={18} o={0.95} /></g>;
  return <g>{mix < 1 && (t < q ? wide : hands)}
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={DOSS_D[0]} /></g>}
    {mix < 1 && <Screen><text x={540} y={880} fontFamily={fontFamily} fontWeight={700} fontSize={260 * popS(t, m(96))} textAnchor="middle" fill={RED} stroke={ink} strokeWidth={22} paintOrder="stroke fill" strokeLinejoin="round" opacity={1 - mix}>?</text></Screen>}</g>;
};

export const DOSS_SHOTS: { fn: ShotFn; light?: Light }[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13].map((fn) => ({ fn, light: "bright" as Light }));
type K5 = [number, number, number, number, number];
const C = (kr: K5[], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips: [], hits, glide } as Cam);
export const DOSS_CAMS: Cam[] = [
  C([[0, 540, 1380, 1.3, 0], [0.45, 540, 1280, 1.14, 0], [1, 540, 1140, 1.0, 0]], [0.4]),
  C([[0, 520, 1080, 1.0, 0], [1, 560, 1180, 1.08, 0]]),
  C([[0, 600, 1000, 1.0, 0], [1, 560, 1040, 1.06, 0]], [0.32, 0.7]),
  C([[0, 540, 980, 1.0, 0], [1, 520, 1030, 1.06, 0]], [0.2]),
  C([[0, 520, 1040, 1.02, 0], [1, 440, 1090, 1.1, 0]]),
  C([[0, 520, 1220, 1.04, 0], [1, 560, 1040, 1.0, 0]], [], true),
  C([[0, 540, 1000, 1.0, 0], [1, 560, 1060, 1.06, 0]], [0.18, 0.62]),
  C([[0, 600, 1000, 1.02, 0], [S8_CUT - 0.0045, 640, 1060, 1.08, 0], [S8_CUT, 540, 1180, 1.0, 0], [1, 540, 1200, 1.06, 0]]),
  C([[0, 420, 1000, 1.08, 0], [0.45, 520, 1120, 1.02, 0], [1, 540, 1040, 1.0, 0]], [], true),
  C([[0, 520, 1040, 1.0, 0], [1, 560, 1060, 1.04, 0]]),
  C([[0, 560, 1000, 1.0, 0], [1, 540, 1080, 1.06, 0]], [0.36]),
  C([[0, 540, 1240, 1.04, 0], [1, 520, 1200, 1.0, 0]], [], true),
  C([[0, 520, 1100, 1.0, 0], [S13_CUT - 0.0045, 500, 1160, 1.06, 0], [S13_CUT, 540, 1180, 1.0, 0], [LOOP_AT, 540, 1220, 1.06, 0], [1, 540, 1380, 1.3, 0]]),
];
export const DOSS_KEYS: string[][] = [
  ["gun", "war", "why"], ["saving", "life", "taking"], ["medic", "shoes"], ["captain", "gone"], ["side", "saving", "life"], ["cliff", "okinawa", "fire"],
  ["back", "seventy-five", "wounded"], ["stayed", "no", "gun", "rope"], ["one", "lord", "more"], ["twelve", "hours"], ["seventy-five", "laughed"], ["captain", "saved"], ["bullet", "rope", "name"]];
