// Stickbelievable Short #22: Apollo 13 (April 1970), the box of tape, plastic bags and a sock that saved three astronauts.
// Playbook 2b (owner analytics 2026-12-19): frame 0 = hands working on an object + an open question; the date only on screen;
// cause -> effect story with stakes; curious read. Playbook 4b/4c/4d: rig v13, every move eased with follow-through, camera glides,
// clean cuts, props checked alone on the apollo-props sheet first.
// Loop: shot 15 is the finished box in the empty lander; it dissolves into shot 1's opening (hands taping the box).
import React from "react";
import { Hand4 } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, kick, spr, stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { Bubble } from "./emu-kit";
import { Tx } from "./saccharin-kit";
import { rnd } from "./morgan";
import { Bag, Breath, BuiltFor, Chutes, Earth, Gauge, Hatch, Hose, LMCabin, Manual, MissionControl, Moon, Ocean, Rocket, RoundCan, RoundHole,
  Ship, ShipDeck, Sock, SpaceBg, Splash, SquareCan, SUIT, SUIT_D, TapeRoll, WarnLight, Waves } from "./apollo-kit";
import { ASTRO, ENG, SMYLIE } from "./apollo-props";

type PP = Partial<Pose>;
const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// real beat lengths (30-fps units) from the voice; word marks are written in these units and scaled to the beat
const D = [219, 119, 130.5, 143.5, 167.5, 123, 101.5, 169, 142, 134.5, 177.5, 175, 173, 163, 112];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;
const LOVELL = ASTRO, SWIGERT = { ...ASTRO, belt: "#9A9A90" }, HAISE = { ...ASTRO, belt: "#A8A89C" };
// zero-g float: slow bob + drift, legs relaxed
const flt = (t: number, ph: number, base: PP = {}): PP => ({ ...stand(t, ph, { legL: [-14, 18], legR: [10, 22], ...base }, 0.6) });
const bob = (t: number, ph: number, a = 10) => a * sn(t * 0.05 + ph);
// a big white-gloved POV arm: suit sleeve from (x0,y0) to the wrist (x,y), glove pointing along the arm (or at angle a)
const BigArm: React.FC<{ x0: number; y0: number; x: number; y: number; grip?: "rest" | "open" | "fist" | "hold" | "point"; s?: number; a?: number; th?: number }> =
  ({ x0, y0, x, y, grip = "hold", s = 4, a, th = -1 }) => {
  const ang = a ?? Math.atan2(y - y0, x - x0) * 180 / Math.PI, mx = (x0 + x) / 2 + 30, my = (y0 + y) / 2 + 40;
  return <g>
    <path d={`M${x0} ${y0} Q ${mx} ${my} ${x} ${y}`} stroke="#1E1E22" strokeWidth={34 * s + 12} fill="none" strokeLinecap="round" />
    <path d={`M${x0} ${y0} Q ${mx} ${my} ${x} ${y}`} stroke={SUIT} strokeWidth={34 * s} fill="none" strokeLinecap="round" />
    <path d={`M${x0 + 14} ${y0 + 10} Q ${mx + 14} ${my + 10} ${x + 6} ${y + 8}`} stroke={SUIT_D} strokeWidth={9 * s} fill="none" strokeLinecap="round" opacity={0.35} />
    <g transform={`translate(${x} ${y}) rotate(${ang})`}><Hand4 grip={grip} s={s} th={th} />
      <rect x={-10 * s} y={-15 * s} width={11 * s} height={30 * s} rx={4 * s} fill="#B9B6AC" stroke="#1E1E22" strokeWidth={6} /></g>
  </g>;
};
const Say: React.FC<{ x: number; y: number; k: number; text: string; size?: number; tx?: number; ty?: number }> = ({ x, y, k, text, size = 52, tx, ty }) =>
  <Bubble x={x} y={y} k={k} tx={tx} ty={ty}><Tx x={0} y={14} size={size} w={900}>{text}</Tx></Bubble>;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: Three astronauts are slowly poisoning their own air. The fix? Tape, a plastic bag... and a sock.
// Frame 0: two gloved hands in the dark lander wrap a square filter in a bag; a red CO2 light blinks; grey breath clouds drift up.
// "Tape": a strip slaps on. "plastic bag": the bag glints. "sock": a striped sock is stuffed in. The question: how?
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d);
  const pull = 0.45 + 0.45 * Math.max(0, sn(t * 0.07)) * (1 - kk(t, m(118), m(124))), tape = 0.25 + 0.5 * kk(t, m(120), m(128)) + 0.25 * kk(t, m(165), m(175));
  const sock = kk(t, m(186), m(200)), glint = Math.max(0, sn(((t - m(148)) / 24) * Math.PI)) * (t > m(148) && t < m(172) ? 1 : 0);
  const jig = 6 * kick(t, m(122)) + 5 * kick(t, m(196));
  return <Lit l="night">
    <Lyr id="s1b" z={0.6}><LMCabin t={t} cold={0.6} /></Lyr>
    <Lyr id="s1m" z={0}>
      <WarnLight x={880} y={900} on={1} t={t} s={0.8} />
      {Array.from({ length: 7 }).map((_, i) => <Breath key={i} x={200 + 110 * i} y={1650} k={((t + i * 23) % 110) / 110} s={1.3} co2 />)}
      <g transform={`translate(560 ${1180 + jig}) rotate(${-3 + 1.5 * sn(t * 0.04)})`}>
        <SquareCan s={1.15} bag={1} cover={kk(t, m(96), m(116))} tape={tape} sock={sock} t={t} />
        {glint > 0 && <path d="M-160 -120 Q -60 -190 60 -150" stroke="#FFFFFF" strokeWidth={22} opacity={0.8 * glint} fill="none" strokeLinecap="round" />}
      </g>
      <BigArm x0={-120} y0={1960} x={300 + 4 * sn(t * 0.05)} y={1260} grip="open" s={4.2} a={-30} />
      <g transform={`translate(${780 + 20 * pull} ${1010 - 30 * pull})`}><TapeRoll s={0.7} pull={pull} rot={160} /></g>
      <BigArm x0={1200} y0={1960} x={830 + 20 * pull} y={1080 - 30 * pull} grip="hold" s={4.2} a={-140} th={1} />
    </Lyr>
  </Lit>;
};

// 2. April 1970. | Apollo Thirteen is on its way to the Moon.   The rocket climbs past a big Earth, the Moon waits top right.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), u = t / d;
  const q = kk(t, 0, d), rx = lerp(300, 760, q), ry = lerp(1700, 760, q), rr = lerp(10, 42, q);
  return <Lit l="night">
    <Lyr id="s2b" z={0.5}><SpaceBg t={t} seed={2} /><Moon x={900} y={360} r={70 + 20 * spr(t, m(100))} /></Lyr>
    <Lyr id="s2e" z={0.25}><Earth x={300} y={2050} r={620} t={t} /></Lyr>
    <Lyr id="s2m" z={0}><g transform={`translate(${rx} ${ry}) rotate(${rr})`}><Rocket s={0.62} fire={1} t={t} /></g></Lyr>
    <Screen><Tag x={60} y={1640} k={kk(u, 0.02, 0.1) * (1 - kk(u, 0.85, 0.95))} text="APOLLO 13 · APRIL 1970" size={44} /></Screen>
  </Lit>;
};

// 3. Then an oxygen tank explodes. | "Houston, we've had a problem."   The ship coasts; BANG: a panel blows off, oxygen vents.
// Cut inside: Lovell at the mic, the lights flicker, a speech bubble.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), u = t / d, boom = kk(t, m(42), m(64)), shake = 18 * kick(t, m(44), 0.9, 0.12);
  if (u < 0.55) return <Lit l="night">
    <Lyr id="s3b" z={0.5}><SpaceBg t={t} seed={3} /><Earth x={160} y={1600} r={170} t={t} /></Lyr>
    <Lyr id="s3m" z={0}><g transform={`translate(${520 + 1.2 * t + shake} ${980 + shake * 0.6}) rotate(${-4 + 0.4 * shake + 10 * boom})`}><Ship s={0.95} t={t} boom={boom} vent={kk(t, m(46), m(56))} /></g></Lyr>
  </Lit>;
  const fl = t > m(72) && t < m(90) && sn(t * 2.4) > 0 ? 0.35 : 0;
  const LP = (tt: number): PP => stand(tt, 0.3, { armR: [110, 120], armL: [20, 30], tilt: -4 });
  return <Lit l="night">
    <Lyr id="s3c" z={0.5}><LMCabin t={t} /></Lyr>
    <Lyr id="s3n" z={0}>
      {ST({ t, x: 560, y: 1830 + bob(t, 0, 6), s: 1.55, id: "s3l", kit: LOVELL, ...feel(t, [[-1e3, "shocked"], [m(96), "worried"]]), talk: t > m(78) && t < m(110) ? 1 : 0, pose: LP(t), motion: LP, gr: "fist" })}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000000" opacity={fl} />
    </Lyr>
    <Screen><Say x={600} y={700} k={popS(t, m(78))} text="Houston, we've had a problem." size={40} tx={-60} ty={260} /></Screen>
  </Lit>;
};

// 4. Their ship is dying. | So they climb into the moon lander. It's their lifeboat now.   The lights die; the three float one by
// one through the round tunnel hatch into the small lander. "LIFEBOAT".
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d);
  const dim = (t < m(46) && sn(t * 1.9) > 0.3 ? 0.45 : 0.15) * (1 - kk(t, m(46), m(60)));
  const who = [LOVELL, SWIGERT, HAISE];
  return <Lit l="night">
    <Lyr id="s4b" z={0.45}><LMCabin t={t} cold={0.3} /><g transform="translate(140 1150)"><Hatch s={1.1} /></g></Lyr>
    <Lyr id="s4m" z={0}>
      {who.map((k, i) => { const t0 = m(-6) + i * 22, q = kk(t, t0, t0 + 70), x = lerp(-60, 330 + 260 * i, q), y = 1700 - 140 * (i % 2) + bob(t, i, 12);
        const PP0 = (tt: number): PP => flt(tt, i, { armR: [70, 60], armL: [40, 40], lean: 14 * (1 - kk(tt, t0 + 30, t0 + 50)) });
        return t > t0 - 2 && <g key={i} transform={`rotate(${10 * (1 - q)} ${x} ${y - 200})`}>{ST({ t, x, y, s: 1.0, id: `s4a${i}`, kit: k, ...feel(t, [[-1e3, "worried"], [m(110), "determined"]]), pose: PP0(t), motion: PP0, gr: "open", gl: "open" })}</g>; })}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000000" opacity={dim} />
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(108)) * 0.42} text="LIFEBOAT" size={92} /></Screen>
  </Lit>;
};

// 5. But the lander was built for two men, for two days. | Now: three men, four days.   The sign on the wall; on "Now" a red
// line strikes it and "3 MEN · 4 DAYS" stamps on; below, three astronauts squeeze shoulder to shoulder (bump, wobble).
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d);
  const x = kk(t, m(92), m(112)) * 0.5 + kk(t, m(112), m(138)) * 0.5, squeeze = spr(t, m(112));
  const xs = [lerp(330, 300, squeeze), 540, lerp(750, 780, squeeze)];
  return <Lit l="night">
    <Lyr id="s5b" z={0.45}><LMCabin t={t} cold={0.35} /></Lyr>
    <Lyr id="s5m" z={0}>
      <g transform={`translate(540 ${800 + 6 * kick(t, m(138))})`}><BuiltFor s={1.05} x={x} /></g>
      {[LOVELL, SWIGERT, HAISE].map((k, i) => { const S = (tt: number): PP => flt(tt, i * 1.3, { armL: [16, 10], armR: [-16, -8], tilt: (i - 1) * 6 * spr(tt, m(115)), lean: (1 - i) * 6 * kick(tt, m(116)) });
        return i === 1 && t < m(112) ? null : <g key={i}>{ST({ t, x: xs[i], y: 1900 + bob(t, i, 8) - (i === 1 ? 60 * (1 - spr(t, m(112))) : 0), s: 0.98, id: `s5a${i}`, kit: k, flip: i === 2,
          ...feel(t, [[-1e3, "worried"], [m(116), "shocked"], [m(136), "worried"]]), pose: S(t), motion: S })}</g>; })}
      {t > m(108) && <g opacity={kk(t, m(108), m(114))}>{ST({ t, x: xs[1], y: 1900 - 60 * (1 - spr(t, m(112))) + bob(t, 1, 8), s: 0.98, id: "s5mid", kit: SWIGERT, expr: "scared", pose: flt(t, 2, { armL: [150, 90], armR: [-150, -90] }) })}</g>}
    </Lyr>
  </Lit>;
};

// 6. Every breath out is carbon dioxide. | The filters can't keep up.   Close on two faces breathing out grey CO2 puffs that pile up
// into a haze; on "filters" the small round filter shakes and wheezes.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), haze = 0.12 + 0.3 * kk(t, m(10), m(110)), wz = t > m(78) ? 5 * sn(t * 1.6) * (1 - kk(t, m(110), m(123))) : 0;
  const BP = (tt: number): PP => flt(tt, 0, { armL: [16, 10], armR: [-16, -8] });
  return <Lit l="night">
    <Lyr id="s6b" z={0.45}><LMCabin t={t} cold={0.4} /></Lyr>
    <Lyr id="s6m" z={0}>
      <g transform={`translate(${800 + wz} 1020) rotate(${wz * 0.6})`}><RoundCan s={0.9} /></g>
      {t > m(78) && Array.from({ length: 3 }).map((_, i) => <Breath key={i} x={820 + 50 * i} y={930} k={((t - m(78) + i * 9) % 30) / 30} s={0.7} co2 />)}
      {ST({ t, x: 300, y: 2050 + bob(t, 0, 6), s: 1.45, id: "s6a", kit: LOVELL, expr: "worried", pose: BP(t), motion: BP, mo: 0.6 })}
      {ST({ t, x: 640, y: 2120 + bob(t, 2, 6), s: 1.35, id: "s6b", kit: HAISE, expr: "worried", flip: true, pose: BP(t), motion: BP })}
      {Array.from({ length: 6 }).map((_, i) => { const tt = (t + i * 19) % 60; return <Breath key={i} x={i % 2 ? 640 : 340} y={1040 + 40 * (i % 3)} k={tt / 60} s={1.1} co2 />; })}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#8A9098" opacity={haze} />
    </Lyr>
  </Lit>;
};

// 7. After a day and a half, | the warning light comes on.   Quiet, then the CO2 light flares red over the whole cabin; the two
// look up slowly.
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), on = kk(t, m(52), m(58)), up = spr(t, m(60));
  const P0 = (tt: number): PP => flt(tt, 0, { armL: [16, 10], armR: [-16, -8], tilt: -14 * spr(tt, m(60)) });
  return <Lit l="night">
    <Lyr id="s7b" z={0.45}><LMCabin t={t} cold={0.4} /></Lyr>
    <Lyr id="s7m" z={0}>
      <WarnLight x={540} y={720} on={on} t={t} s={1.7} />
      {ST({ t, x: 280, y: 1950 + bob(t, 0, 5), s: 1.25, id: "s7a", kit: SWIGERT, ...feel(t, [[-1e3, "sad"], [m(56), "shocked"], [m(80), "scared"]]), look: -4 * up, pose: P0(t), motion: P0 })}
      {ST({ t, x: 800, y: 1950 + bob(t, 1, 5), s: 1.25, id: "s7b", kit: HAISE, flip: true, ...feel(t, [[-1e3, "sad"], [m(58), "shocked"], [m(82), "scared"]]), look: -4 * up, pose: P0(t), motion: P0 })}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#FF2A2A" opacity={on * (0.1 + 0.08 * sn(t * 0.35))} />
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(2), m(10))} text="DAY 2 · CO2 RISING" size={42} /></Screen>
  </Lit>;
};

// 8. There are spare filters in the main ship. | But they're square... and the lander's holes are round.   Haise floats in holding a
// square filter, pushes it at the round socket: CLUNK. He turns it 45 degrees and tries again: CLUNK.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d);
  const inX = lerp(-200, 330, kk(t, m(0), m(36)));
  const push = (a: number) => (t < a - 14 ? 0 : t < a ? kk(t, a - 14, a) : Math.max(0, 1 - (t - a) / 10) * 0.35 + 0.65 * Math.exp(-(t - a) * 0.15));
  const p1 = push(m(82)), p2 = push(m(146)), rot = 45 * kk(t, m(104), m(124)), clunk = 14 * (kick(t, m(82)) + kick(t, m(146)));
  const hx = (t < m(56) ? inX : lerp(inX, 400, kk(t, m(56), m(70)))) + 130 * Math.max(p1, p2), cx = hx + 270;
  const HP = (tt: number): PP => flt(tt, 0.5, { armR: [96, 10], armL: [88, 14], lean: 6 });
  return <Lit l="night">
    <Lyr id="s8b" z={0.45}><LMCabin t={t} cold={0.4} /></Lyr>
    <Lyr id="s8m" z={0}>
      <g transform={`translate(${900 + clunk} 1330)`}><RoundHole s={0.8} /></g>
      {ST({ t, x: hx, y: 1900 + bob(t, 0, 10), s: 1.15, id: "s8h", kit: HAISE,
        ...feel(t, [[-1e3, "determined"], [m(84), "shocked"], [m(100), "determined"], [m(148), "angry"]]), pose: HP(t), motion: HP, gr: "open", gl: "open" })}
      <g transform={`translate(${cx} ${1330 + bob(t, 0, 10)}) rotate(${rot})`}><SquareCan s={0.62} /></g>
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(84)) * 0.38 * (1 - kk(t, m(140), m(146)))} text="CLUNK!" size={90} />
      <Burst x={540} y={640} s={popS(t, m(148)) * 0.42} text="SQUARE ≠ ROUND" size={84} /></Screen>
  </Lit>;
};

// 9. A square peg in a round hole. | Two hundred thousand miles from home.   A yellow square peg bounces off a round hole; then the
// camera pulls far back: the tiny ship, all that black, the small blue Earth. "200,000 MILES FROM HOME".
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), u = t / d;
  const py = t < m(40) ? lerp(-200, 940, kk(t, m(0), m(40)) ** 2) : 940 - 260 * Math.abs(sn((t - m(40)) * 0.12)) * Math.exp(-(t - m(40)) * 0.05);
  return <Lit l="night">
    <Lyr id="s9b" z={0.5}><SpaceBg t={t} seed={9} /><Earth x={190} y={1640} r={70} t={t} /></Lyr>
    <Lyr id="s9m" z={0}>
      <g transform={`translate(${640 + 0.3 * t} 860) scale(0.16)`} opacity={kk(u, 0.38, 0.5)}><Ship t={t} /></g>
      {u < 0.5 && <g opacity={1 - kk(u, 0.4, 0.5)}>
        <ellipse cx={540} cy={1180} rx={200} ry={60} fill="#1A2028" stroke="#8C939C" strokeWidth={14} />
        <g transform={`translate(540 ${py}) rotate(${20 * sn(t * 0.1)})`}><rect x={-120} y={-120} width={240} height={240} rx={18} fill="#FFD34A" stroke="#1E1E22" strokeWidth={8} /></g>
      </g>}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(58), m(70))} text="200,000 MILES FROM HOME" size={44} /></Screen>
  </Lit>;
};

// 10. In Houston, engineer Ed Smylie's team | can only use what's on board.   Mission Control; Smylie at the front, his team round a
// table; an engineer dumps a box: bags, a manual, hoses, tape, a sock tumble out; Smylie holds up the sock.
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d);
  const dump = kk(t, m(84), m(100)), SP = (tt: number): PP => act(stand(tt, 0.3, { armR: [20, 30], armL: [10, 20] }), stand(tt, 0.3, { armR: [150, 140], armL: [10, 20], tilt: 6 }), tt, m(112), 0.12);
  const items = [<Bag s={0.4} />, <Manual s={0.35} rot={-12} />, <Hose s={0.35} />, <TapeRoll s={0.4} />];
  return <Lit l="inside">
    <Lyr id="s10b" z={0.45}><MissionControl y={1500} t={t} /></Lyr>
    <Lyr id="s10m" z={0}>
      <rect x={140} y={1560} width={800} height={70} rx={20} fill="#7A6A56" stroke="#1E1E22" strokeWidth={6} />
      {ST({ t, x: 840, y: 1820, s: 1.05, id: "s10e", kit: ENG, ...feel(t, [[-1e3, "worried"], [m(90), "determined"]]), pose: stand(t, 0.4, { armR: [120 - 60 * dump, 60], armL: [110 - 60 * dump, 50], lean: 8 * dump }) })}
      {items.map((it, i) => { const q = kk(t, m(86) + i * 4, m(102) + i * 4); return q > 0 && <g key={i} transform={`translate(${lerp(760, 260 + 140 * i, q)} ${lerp(1380, 1540 - 30 * (i % 2), q) - 160 * sn(q * Math.PI)}) rotate(${200 * (1 - q)})`}>{it}</g>; })}
      {ST({ t, x: 420, y: 1880, s: 1.2, id: "s10s", kit: SMYLIE, ...feel(t, [[-1e3, "determined"], [m(114), "sly"]]), pose: SP(t), motion: SP, gr: "hold",
        hold: t > m(108) ? <g transform="rotate(90) translate(-10 -20)"><Sock s={0.35} /></g> : undefined, holdAt: "hand" })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(8), m(16))} text="MISSION CONTROL · HOUSTON" size={42} /><Tag x={60} y={1720} k={kk(t, m(46), m(56))} text="ED SMYLIE, NASA ENGINEER" size={36} /></Screen>
  </Lit>;
};

// 11. Plastic bags. The cover of a flight manual. Suit hoses. Duct tape. A sock.   The parts pop up one at a time, each with a label,
// over the blurred control room; the sock lands last, biggest, in a spotlight.
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d);
  const P = [[m(4), 290, 820, "BAGS", <Bag s={0.75} />], [m(43), 790, 820, "FLIGHT MANUAL", <Manual s={0.65} rot={6} />], [m(95), 290, 1260, "SUIT HOSES", <Hose s={0.65} />],
    [m(126), 790, 1260, "DUCT TAPE", <TapeRoll s={0.75} />]] as [number, number, number, string, React.ReactNode][];
  const sk = popS(t, m(152));
  return <Lit l="inside">
    <Lyr id="s11b" z={1.2}><MissionControl y={1500} t={t} /></Lyr>
    <Lyr id="s11m" z={0}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0B1222" opacity={0.35 + 0.25 * kk(t, m(146), m(156))} />
      {P.map(([t0, x, y, lab, it], i) => { const k = popS(t, t0); return k > 0 && <g key={i} transform={`translate(${x} ${y + 6 * sn(t * 0.06 + i)}) scale(${k})`}>{it}
        <g transform="translate(0 210)"><rect x={-170} y={-36} width={340} height={64} rx={14} fill="#F4F0E6" stroke="#1E1E22" strokeWidth={5} /><Tx x={0} y={10} size={34} w={900}>{lab}</Tx></g></g>; })}
      {sk > 0 && <g transform={`translate(540 ${1600 + 8 * sn(t * 0.08)}) scale(${sk})`}>
        <circle r={230} fill="#FFF2B0" opacity={0.35} /><Sock s={1.0} rot={-10} />
        <g transform="translate(0 230)"><rect x={-130} y={-40} width={260} height={72} rx={16} fill="#D6343A" stroke="#1E1E22" strokeWidth={5} /><Tx x={0} y={12} size={42} c="#FFFFFF" w={900}>A SOCK</Tx></g></g>}
    </Lyr>
  </Lit>;
};

// 12. Over the radio, step by step. | In the freezing dark, two astronauts build the box.   Radio waves from Houston; in the cold
// dim lander two astronauts build it: bag, cover, tape, hose, sock (each part lands on its word); breath fogs white.
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d);
  const bag = kk(t, m(30), m(44)), cover = kk(t, m(48), m(62)), tape = kk(t, m(80), m(120)), hose = kk(t, m(126), m(140)), sock = kk(t, m(146), m(158));
  const work = (tt: number, ph: number): PP => flt(tt, ph, { armR: [86 + 10 * sn(tt * 0.3 + ph), 40], armL: [76 + 8 * sn(tt * 0.27 + ph), 46], lean: 10 });
  return <Lit l="night">
    <Lyr id="s12b" z={0.45}><LMCabin t={t} cold={0.9} /></Lyr>
    <Lyr id="s12m" z={0}>
      <g transform="translate(120 640)"><rect x={-70} y={-50} width={140} height={100} rx={18} fill="#3E4756" stroke="#1E1E22" strokeWidth={5} />
        {Array.from({ length: 4 }).map((_, i) => <circle key={i} cx={-40 + 26 * i} cy={0} r={8} fill="#1E1E22" />)}</g>
      <Waves x0={190} y0={640} x1={540} y1={980} t={t} op={1 - kk(t, m(70), m(90)) * 0.6} />
      <Tx x={120} y={560} size={30} c="#F4F0E6" w={900}>HOUSTON</Tx>
      {ST({ t, x: 230, y: 1900 + bob(t, 0, 6), s: 1.15, id: "s12a", kit: SWIGERT, ...feel(t, [[-1e3, "determined"], [m(158), "happy"]]), pose: work(t, 0), motion: (tt) => work(tt, 0), gr: "open", gl: "open" })}
      {ST({ t, x: 850, y: 1900 + bob(t, 1, 6), s: 1.15, id: "s12b", kit: HAISE, flip: true, ...feel(t, [[-1e3, "determined"], [m(160), "happy"]]), pose: work(t, 1.4), motion: (tt) => work(tt, 1.4), gr: "open", gl: "open" })}
      <g transform={`translate(540 ${1180 + 5 * kick(t, m(120))}) rotate(${2 * sn(t * 0.04)})`}><SquareCan s={0.78} bag={bag} cover={cover} tape={tape} hose={hose} sock={sock} t={t} /></g>
      {Array.from({ length: 4 }).map((_, i) => <Breath key={i} x={i % 2 ? 790 : 290} y={1180} k={((t + i * 17) % 50) / 50} s={0.8} />)}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#A9D2FF" opacity={0.1} />
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(74), m(84))} text="CABIN ABOUT 3 °C" size={42} /></Screen>
  </Lit>;
};

// 13. They hook it up... and wait. | The carbon dioxide starts to drop. They can breathe.   The hose clicks onto the socket; they
// hold their breath; the CO2 needle swings from red back to green, the light goes out; on "breathe" they sag with relief.
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), needle = 0.92 - 0.82 * kk(t, m(68), m(122)), off = kk(t, m(116), m(124)), relief = spr(t, m(142));
  const P0 = (tt: number, ph: number): PP => flt(tt, ph, { armL: [16, 10], armR: [-16, -8], hipY: 10 * spr(tt, m(142)), tilt: 8 * spr(tt, m(142)) * (ph > 1 ? -1 : 1) });
  const ex = (o: number): any => feel(t, [[-1e3, "worried"], [m(36 + o), "scared"], [m(118 + o), "shocked"], [m(142 + o), "happy"]]);
  return <Lit l="night">
    <Lyr id="s13b" z={0.45}><LMCabin t={t} cold={0.6 * (1 - relief)} /></Lyr>
    <Lyr id="s13m" z={0}>
      <g transform="translate(540 760)"><Gauge s={1.25} k={needle} /></g>
      <WarnLight x={860} y={520} on={1 - off} t={t} s={0.8} />
      <g transform={`translate(${lerp(300, 380, kk(t, m(0), m(16)))} 1240) rotate(-8)`}><SquareCan s={0.55} bag={1} cover={1} tape={1} hose={1} sock={1} t={t} /></g>
      {ST({ t, x: 160, y: 1980 + bob(t, 0, 6), s: 1.15, id: "s13a", kit: LOVELL, ...ex(0), pose: P0(t, 0), motion: (tt) => P0(tt, 0) })}
      {ST({ t, x: 900, y: 1980 + bob(t, 2, 6), s: 1.15, id: "s13c", kit: HAISE, flip: true, ...ex(3), pose: P0(t, 2), motion: (tt) => P0(tt, 2) })}
      {t > m(144) && Array.from({ length: 3 }).map((_, i) => <Breath key={i} x={i ? 860 : 220} y={1380} k={(t - m(144) - i * 5) / 30} s={1} />)}
    </Lyr>
  </Lit>;
};

// 14. April 17th. Three parachutes over the Pacific. | All three men come home.   Blue sky: the capsule swings down under three red
// and white parachutes, splash; then on the recovery ship's deck the three wave, smiling.
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d;
  if (u < 0.6) {
    const cy = lerp(880, 1300, kk(t, m(10), m(90)));
    return <Lit l="noon">
      <Lyr id="s14b" z={0.5}><rect x={-400} y={-400} width={1880} height={2720} fill="#9EC9EE" /><circle cx={880} cy={300} r={90} fill="#FFF4C8" /></Lyr>
      <Lyr id="s14m" z={0}><Ocean y={1340} t={t} /><g transform={`translate(${540 + 40 * sn(t * 0.04)} ${cy})`}><Chutes s={0.75} t={t} open={kk(t, m(30), m(50)) * 0.25 + 0.75} /></g>
        <Splash x={540} y={1340} k={(t - m(88)) / 26} s={1.4} /></Lyr>
      <Screen><Tag x={60} y={1640} k={kk(t, m(2), m(10))} text="APRIL 17, 1970 · PACIFIC" size={42} /></Screen>
    </Lit>;
  }
  const W = (tt: number, ph: number): PP => stand(tt, ph, { armR: [-150 - 35 * sn(tt * 0.3 + ph), -40 - 30 * sn(tt * 0.3 + ph + 0.6)], armL: [14, 8] });
  return <Lit l="noon">
    <Lyr id="s14c" z={0.5}><rect x={-400} y={-400} width={1880} height={2720} fill="#9EC9EE" /><Ocean y={1250} t={t} /></Lyr>
    <Lyr id="s14d" z={0}><ShipDeck y={1800} t={t} />
      {[LOVELL, SWIGERT, HAISE].map((k, i) => <g key={i}>{ST({ t, x: 250 + 290 * i, y: 1810, s: 1.05, id: `s14a${i}`, kit: { ...k, hat: undefined, hair: "crew", hairC: ["#5A3A22", "#C8902E", "#3A2A1E"][i] }, expr: i === 1 ? "laugh" : "happy", pose: W(t, i), motion: (tt) => W(tt, i) })}</g>)}
    </Lyr>
  </Lit>;
};

// 15. All because of tape, a plastic bag... and a sock.   The finished box floats alone in the empty lander; tape, bag, sock each
// glint on their word; it dissolves into shot 1 (the same box, hands taping it) for the loop.
const LOOP_AT = 0.84;
const S15: ShotFn = ({ t, d }) => {
  const m = mk(14, d), u = t / d, mix = kk(u, LOOP_AT, 0.99);
  const g = (a: number) => Math.max(0, sn(((t - a) / 20) * Math.PI)) * (t > a && t < a + 20 ? 1 : 0);
  return <Lit l="night">
    <g opacity={1}>
      <Lyr id="s15b" z={0.6}><LMCabin t={t} /></Lyr>
      <Lyr id="s15m" z={0}>
        <g transform={`translate(560 ${1180 + 10 * sn(t * 0.05)}) rotate(${-3 + 2 * sn(t * 0.03)})`}>
          <SquareCan s={1.15} bag={1} cover={1} tape={1} hose={1} sock={1} t={t} />
          <circle cx={-150} cy={-100} r={70} fill="#FFFFFF" opacity={0.6 * g(m(28))} /><circle cx={0} cy={-170} r={90} fill="#FFFFFF" opacity={0.5 * g(m(52))} />
          <circle cx={0} cy={0} r={90} fill="#FFFFFF" opacity={0.6 * g(m(96))} />
        </g>
      </Lyr>
    </g>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 219;

export const APOLLO_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "night" }, { fn: S2, light: "night" }, { fn: S3, light: "night" }, { fn: S4, light: "night" }, { fn: S5, light: "night" },
  { fn: S6, light: "night" }, { fn: S7, light: "night" }, { fn: S8, light: "night" }, { fn: S9, light: "night" }, { fn: S10, light: "lab" },
  { fn: S11, light: "lab" }, { fn: S12, light: "night" }, { fn: S13, light: "night" }, { fn: S14, light: "day" }, { fn: S15, light: "night" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 560, 1160, 1.3, 0];
export const APOLLO_CAMS: Cam[] = [
  C([S1K, [0.45, 560, 1170, 1.42, 0], [1, 560, 1190, 1.5, 0]], [], [0.47, 0.87], true),
  C([[0, 420, 1450, 1.15, 0], [1, 700, 880, 1.25, 0]], [0], [0.85]),
  C([[0, 540, 1000, 1.1, 0], [0.54, 600, 1000, 1.2, 0], [0.55, 560, 1230, 1.35, 0], [1, 560, 1220, 1.45, 0]], [0], [0.34, 0.62]),
  C([[0, 400, 1330, 1.05, 0], [1, 600, 1330, 1.12, 0]], [], [0.76]),
  C([[0, 540, 1150, 1.08, 0], [0.55, 540, 1100, 1.15, 0], [1, 540, 1200, 1.05, 0]], [], [0.68, 0.82]),
  C([[0, 520, 1250, 1.2, 0], [1, 560, 1180, 1.32, 0]], [], [0.65]),
  C([[0, 540, 1300, 1.0, 0], [0.5, 540, 1250, 1.05, 0], [1, 540, 1100, 1.25, 0]], [], [0.55]),
  C([[0, 540, 1250, 1.05, 0], [0.38, 620, 1200, 1.2, 0], [1, 680, 1150, 1.3, 0]], [], [0.49, 0.87]),
  C([[0, 540, 1050, 1.3, 0], [0.4, 540, 1050, 1.25, 0], [1, 540, 1000, 1.0, 0]], [], [0.06]),
  C([[0, 540, 1350, 1.05, 0], [1, 540, 1380, 1.15, 0]], [0], [0.63]),
  C([[0, 540, 1150, 1.0, 0], [1, 540, 1200, 1.06, 0]], [], [0.87]),
  C([[0, 520, 1150, 1.05, 0], [1, 540, 1200, 1.2, 0]], [0], [0.76]),
  C([[0, 540, 1250, 1.0, 0], [0.4, 540, 1200, 1.1, 0], [1, 540, 1250, 1.05, 0]], [], [0.68, 0.84]),
  C([[0, 540, 1000, 1.0, 0], [0.59, 540, 1150, 1.08, 0], [0.6, 540, 1450, 1.05, 0], [1, 540, 1430, 1.12, 0]], [0], [0.7]),
  C([[0, 560, 1190, 1.35, 0], [0.84, 560, 1180, 1.32, 0], [1, ...S1K.slice(1)] as K5], [], [], false),
];
export const APOLLO_KEYS: string[][] = [
  ["poisoning", "air", "tape", "sock"], ["Apollo", "Moon"], ["explodes", "problem"], ["dying", "lifeboat"], ["two", "four"],
  ["breath", "filters"], ["warning", "light"], ["square", "round"], ["peg", "home"], ["Houston", "board"],
  ["bags", "manual", "hoses", "tape", "sock"], ["radio", "freezing", "box"], ["wait", "drop", "breathe"], ["parachutes", "home"], ["tape", "bag", "sock"],
];
