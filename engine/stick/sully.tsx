// Stickbelievable Short #26: US Airways Flight 1549 (New York, 15 January 2009), "208 seconds". Playlist "Would you?".
// The true story behind the film "Sully" (2016); all drawings our own, no airline livery, the captain never named (playbook 2d.5).
// Playbook 2c + 2d: frame 0 = gloved hands on the side-stick and thrust levers while both engine dials die; a red seconds counter
// (the only accent colour) runs 208 -> 0 across shots 1-9, goes silent-centre for 3-2-1, then counts people 0 -> 155 (shots 10-12).
// Loop: shot 14 dissolves back into shot 1's cockpit with the counter at 208.
import React from "react";
import { PovArm } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, gait, kick, spr, stand } from "./motion";
import type { Cam } from "./ShortVideo";
import { Bubble } from "./emu-kit";
import { Tx } from "./saccharin-kit";
import { Splash } from "./jessop-kit";
import { ATCTower, Arrow, BigButton, Blanket, CabinBack, Checklist, ChoiceMap, Cinema, Clapper, Clipboard, Cockpit, Counter, Feather, Ferry, Goose,
  Jet, JetIcon, QMark, River, RiverFront, Runway, SeatRow, SideStick, Simulator, Skyline, Throttle, Vest, WinterSky } from "./sully-kit";
import { CAPTAIN, CONTROLLER, COPILOT, FA1, FA2, PAX } from "./sully-cast";
import { Cabin, Pilots, WingEvac } from "./sully-scenes";
import { aisleWalk, BackOfHead, CabinShell, DEPTH_U, E, Seated, VY } from "./sully-cabin";
import { CabinAft, Harness, Jumpseat, LifeJacket } from "./sully-kit2";

type PP = Partial<Pose>;
const sn = Math.sin;
// real beat lengths (30-fps units) from the voice (beat 8 holds the 2 s silence after "Brace for impact.")
const D = [133, 118.5, 87, 81, 120, 120.5, 108.5, 139.5, 79.5, 105.5, 125.5, 71.5, 200.5, 140.5];
const B0 = D.map((_, i) => D.slice(0, i).reduce((a, b) => a + b, 0));
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;
const WHITE = "#F3F1EA";
const Dim: React.FC<{ o: number; c?: string }> = ({ o, c = "#141A24" }) => <rect x={-400} y={-400} width={1880} height={2720} fill={c} opacity={o} />;

// ---------------------------------------------------------------- the counter across the whole video (global time g, 30-fps units)
const ez = (q: number) => q * q;
const secs = (g: number): number => {
  if (g < 60) return 208;
  if (g < 772.5) return 208 - (118 * (g - 60)) / 712.5;              // 208 -> 90 on "Ninety seconds left"
  if (g < 853) return 90 - 86 * ez((g - 772.5) / 80.5);               // 90 -> 4, faster and faster into the silence
  if (g < 880) return 3.999; if (g < 907) return 2.999; if (g < 937) return 1.999;   // 3, 2, 1 in the silence
  return 0;
};
const ppl = (g: number): number => g < 1044.5 ? 0 : g < 1218.5 ? (120 * (g - 1044.5)) / 174 : g < 1222.5 ? 120 : g < 1265.5 ? 120 + (35 * (g - 1222.5)) / 43 : 155;
// where the counter sits: top right under the caption band; in the silence it slides to the centre and grows
const CounterAt: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => {
  const g = B0[i] + (t / d) * D[i];
  const people = g >= 1044.5 && g < 1290, hide = g >= 1290 || (g >= 987.5 && g < 1044.5);
  if (hide) return null;
  const raw = people ? ppl(g) : secs(g), v = Math.max(0, Math.floor(raw));
  const pulse = people ? (raw >= 155 ? 1 - kk(g, 1265.5, 1290) : 1 - (raw % 1)) : g >= 853 && g < 937 ? 1 - kk((g - 853) % 27, 0, 14) : 1 - (raw % 1);
  const cen = kk(g, 845, 862) * (1 - kk(g, 940, 962));
  const x = lerp(850, 540, cen), y = lerp(690, 1000, cen), s = lerp(0.78, 2.0, cen) * (1 + 0.3 * kick(g, 937) * (g < 962 ? 1 : 0));
  const pop = i === 0 ? 1 : people ? spr(g, 1044.5) : 1;
  return <g transform={`translate(${x} ${y})`}><Counter v={people ? (raw >= 155 ? "155/155" : v) : v} label={people ? "SAFE" : "SECONDS"} s={s * pop} pulse={pulse * 0.6} /></g>;
};
const Cnt = (i: number, t: number, d: number) => <CounterAt i={i} t={t} d={d} />;

// ---------------------------------------------------------------- the opening picture (shots 1 and 14): the POV hands in the cockpit
const OpenHands: React.FC<{ t: number }> = ({ t }) => {
  const pull = 0.5 * (0.5 + 0.5 * sn(t * 0.08)), st = -6 + 5 * sn(t * 0.11);
  return <g>
    <g transform="translate(300 1560)"><SideStick s={1.25} tilt={st} /></g>
    <g transform="translate(760 1560)"><Throttle s={1.05} k={0.15 + 0.1 * pull} /></g>
    <PovArm x0={-200} y0={2160} x={300 + st * 3} y={1600} grip="fist" s={3.0} a={-20} sleeve={WHITE} />
    <PovArm x0={1280} y0={2160} x={760} y={1640 + 18 * pull} grip="hold" s={3.0} a={-150} th={1} sleeve={WHITE} />
  </g>;
};

// ---------------------------------------------------------------- shots
// 1. COLD OPEN: Both engines just died. You have two hundred and eight seconds... and a city below you.
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d), n1 = Math.max(0, 0.75 - 0.75 * kk(t, m(0), m(26))), bank = 2.5 * sn(t * 0.05);
  return <Lit l="inside">
    <Lyr id="s1b" z={0.55}><Cockpit id="s1" t={t} n1={n1} warn={1} bank={bank} river={0.3} /></Lyr>
    <Lyr id="s1m" z={0}><OpenHands t={t} /></Lyr>
    <Screen>{Cnt(0, t, d)}</Screen>
  </Lit>;
};

// 2. Two minutes after takeoff, geese smashed into both engines.   The jet climbs over the city; a V of geese comes straight at it;
// thud, thud: smoke from the engine, feathers spin past.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), hit = m(54), u = kk(t, 0, d), jx = lerp(180, 600, u), jy = lerp(1180, 1020, u);
  const gk = kk(t, m(10), hit + 6), gx = (i: number) => lerp(1500 + i * 70, jx + 300, gk) + (t > hit ? (t - hit) * (8 + i * 3) : 0);
  const gy = (i: number) => jy + 40 + (i - 2) * 80 * (1 - 0.3 * gk) + (t > hit ? -(t - hit) * (6 - i * 3) : 0);
  return <Lit l="noon">
    <Lyr id="s2b" z={0.5}><WinterSky id="s2" /><g transform="translate(0 0)"><Skyline y={2050} s={0.7} c="#8E9CAA" win={0.4} seed={2} /></g></Lyr>
    <Lyr id="s2m" z={0}>
      <g transform={`translate(${jx} ${jy}) rotate(-9)`}><Jet s={0.95} t={t} smoke={kk(t, hit, hit + 8)} fire={t > hit && t < hit + 14 ? 1 : 0} /></g>
      {[0, 1, 2, 3, 4].map((i) => (t < hit + 2 || i % 2) && <g key={i} transform={`translate(${gx(i)} ${gy(i)}) scale(-1 1)`}><Goose s={1.15} ph={t * 0.5 + i} /></g>)}
      {t > hit && Array.from({ length: 10 }).map((_, i) => { const q = (t - hit) / 50; return q < 1 && <Feather key={i} x={jx + 80 + i * 30 - 600 * q * (0.4 + (i % 4) * 0.2)} y={jy + 60 + (i - 5) * 30 + 300 * q * q} r={t * 6 + i * 40} s={1.2} />; })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(8), m(16)) * (1 - kk(t, m(100), m(108)))} text="NEW YORK · JAN 2009" size={42} />
      <Burst x={700} y={1350} s={popS(t, hit) * 0.5 * (1 - kk(t, hit + 30, hit + 40))} text="THUD!" size={90} rot={-6} />{Cnt(1, t, d)}</Screen>
  </Lit>;
};

// 3. A hundred and fifty-five people on board. Silence.   The cabin seen down the aisle, everyone in their seats; heads turn to the
// windows as the engine hum dies; on "Silence." the light drops and the faces go from worried to scared.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), q = kk(t, m(62), m(70));
  return <Lit l="inside">
    <Lyr id="s3b" z={0.15}><Cabin t={t} id="s3" dim={0.22 * q} ex={(i) => feel(t, [[-1e3, i % 3 ? "calm" : "happy"], [m(14 + (i % 6) * 3), "worried"], [m(64 + (i % 4) * 2), "scared"]])}
      look={(i) => (t > m(16) ? [5, -5, 4, -4, 6, -6][i % 6] * kk(t, m(16), m(26)) : 0)} fx={(i) => (t > m(64) && i % 4 === 1 ? ["sweat"] : undefined)} /></Lyr>
    <Screen><Dim o={0.15 * q} /><Tag x={60} y={1640} k={kk(t, m(6), m(14))} text="155 ON BOARD" size={44} />{Cnt(2, t, d)}</Screen>
  </Lit>;
};

// 4. The co-pilot tries a restart. Nothing.   Both pilots in their seats: the co-pilot reads the engine-failure checklist (QRH) and
// reaches up to the overhead panel; the captain flies; on "Nothing." the co-pilot freezes, the amber faults keep flashing.
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), reach = kk(t, m(18), m(32)) * (1 - 0.15 * kk(t, m(40), m(48)));
  return <Lit l="inside">
    <Lyr id="s4b" z={0.1}><Pilots t={t} id="s4" reach={reach} flip={kk(t, m(2), m(14))} exF={feel(t, [[-1e3, "determined"], [m(56), "shocked"], [m(70), "worried"]])}
      exC={feel(t, [[-1e3, "determined"], [m(60), "worried"]])} lookF={t < m(18) ? 6 : 2} lookC={-3} /></Lyr>
    <Screen><Burst x={560} y={720} s={popS(t, m(59)) * 0.55} text="NOTHING." size={96} rot={-4} />{Cnt(3, t, d)}</Screen>
  </Lit>;
};

// 5. The tower says turn back. Every pilot's rule: get to a runway.   The control tower's radio rings; a bubble "TURN BACK!"; the red
// arrow curves from the jet back down to a runway; tag "THE RULE: GET TO A RUNWAY".
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d);
  return <Lit l="noon">
    <Lyr id="s5b" z={0.5}><WinterSky id="s5" /><Skyline y={1700} s={0.8} c="#9AA6B2" win={0.3} seed={7} /><rect x={-600} y={1700} width={2300} height={800} fill="#8E9488" /></Lyr>
    <Lyr id="s5m" z={0}>
      <g transform="translate(200 1960)"><ATCTower s={1.15} t={t} k={kk(t, m(2), m(10))} /></g>
      <g transform="translate(640 1880) scale(1 0.4)"><Runway s={1.2} rot={80} /></g>
      <g transform={`translate(860 ${820 + 10 * sn(t * 0.1)}) rotate(-6)`}><Jet s={0.36} t={t} smoke={0.5} /></g>
      <Arrow x0={900} y0={900} cx={1100} cy={1500} x1={720} y1={1820} k={kk(t, m(31), m(52))} w={26} />
    </Lyr>
    <Screen><Bubble x={420} y={760} k={popS(t, m(14)) * 0.7 * (1 - kk(t, m(54), m(60)))} tx={-80} ty={260}><Tx x={0} y={20} size={84} w={900}>TURN BACK!</Tx></Bubble>
      <Tag x={330} y={1220} k={kk(t, m(55), m(63))} text="THE RULE: GET TO A RUNWAY" size={40} />{Cnt(4, t, d)}</Screen>
  </Lit>;
};

// 6. The captain looks at the city... and says one word. "Unable."   Close on the captain in his seat: he looks out of his side window
// at the towers, thinks... then turns and says it into his headset mic, certain. The co-pilot looks across at him.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), talk = t > m(94) && t < m(112) ? 0.5 + 0.5 * Math.abs(sn((t - m(94)) * 0.5)) : 0;
  return <Lit l="inside">
    <Lyr id="s6b" z={0.1}><Pilots t={t} id="s6" talkC={talk} exC={feel(t, [[-1e3, "determined"], [m(30), "calm"], [m(58), "worried"], [m(92), "determined"]])}
      exF={feel(t, [[-1e3, "worried"], [m(96), "shocked"]])} lookC={t < m(88) ? 7 : -2} lookF={6} /></Lyr>
    <Screen><Burst x={420} y={720} s={popS(t, m(97)) * 0.62} text="UNABLE." size={110} rot={-3} fill="#F4F1E6" color="#24375A" />{Cnt(5, t, d)}</Screen>
  </Lit>;
};

// 7. Would you turn back... or land the jet on the freezing Hudson River?   The map from above: the jet icon in the middle; the red
// arrow reaches back to the airport (left); then a white path curls to the river (right); the jet turns its nose to each.
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), rot = lerp(lerp(0, -60, kk(t, m(12), m(24))), 40, kk(t, m(30), m(44)));
  return <Lit l="noon">
    <Lyr id="s7b" z={0.3}><ChoiceMap t={t} /></Lyr>
    <Lyr id="s7m" z={0}>
      <Arrow x0={540} y0={1400} cx={300} cy={1100} x1={140} y1={700} k={kk(t, m(12), m(28))} w={30} />
      <Arrow x0={560} y0={1400} cx={760} cy={1300} x1={980} y1={1150} k={kk(t, m(36), m(78))} w={30} c="#E8ECEF" />
      <g transform={`translate(560 1480) rotate(${rot})`}><JetIcon s={1.3} /></g>
    </Lyr>
    <Screen><Burst x={440} y={800} s={popS(t, m(2)) * 0.5 * (1 - kk(t, m(30), m(36)))} text="WOULD YOU?" size={100} rot={-4} />
      <Tag x={40} y={860} k={kk(t, m(20), m(28))} text="RUNWAY?" size={50} /><Tag x={760} y={1320} k={kk(t, m(66), m(76))} text="RIVER?" size={50} />{Cnt(6, t, d)}</Screen>
  </Lit>;
};

// 8. Ninety seconds left. "Brace for impact."   The rows, tense; on "Brace" cut to the flight attendant strapped in her jumpseat,
// shouting the brace command; then back to the cabin as every passenger takes the brace position; then the silence: the light
// sinks to dark blue, the counter slides to the centre and counts 3, 2, 1 with a heartbeat.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), c1 = m(52), c2 = m(74), br = kk(t, c2, c2 + 10), q = kk(t, m(80), m(92));
  if (t >= c1 && t < c2) {
    // strapped into her jumpseat against the aft wall, shouting the command: hands grip the harness straps at her chest, she leans
    // into each shout (head forward on the stressed word, back between them)
    const FS = 1.75, FY = 2010, sh = Math.abs(sn((t - c1) * 0.55));
    const F = (tt: number): PP => { const q = Math.abs(sn((tt - c1) * 0.55)); return { ...stand(tt, 0.3, {}), hipY: -4 * q, tilt: 3 * q, lean: 0, legL: [0, 0], legR: [0, 0],
      armL: [30, 60], armR: [-30, -60], hR: [-30, 120], hL: [30, 122], hk: 1 }; };
    return <Lit l="inside">
      <Lyr id="s8fb" z={0.4}><CabinShell t={t} dim={0.25} /></Lyr>
      <Lyr id="s8fm" z={0}>
        <g transform={`translate(540 ${FY + 10})`}><Jumpseat s={1.6} /></g>
        <Seated t={t} id="s8fa" x={540} y={FY} s={FS} kit={FA1} pose={F} ex={feel(t, [[-1e3, "angry"]])} talk={0.55 + 0.45 * sh} noSeat gr="fist" gl="fist"
          extra={<g transform={`translate(0 ${-200 * FS})`}><Harness s={FS} /></g>} />
      </Lyr>
      <Screen><Bubble x={300} y={760} k={popS(t, c1 + 2) * 0.72} tx={-60} ty={300}><Tx x={0} y={0} size={86} w={900}>BRACE!</Tx><Tx x={0} y={90} size={60} w={900}>HEADS DOWN!</Tx></Bubble>{Cnt(7, t, d)}</Screen>
    </Lit>;
  }
  return <Lit l="inside">
    <Lyr id="s8b" z={0.15}><Cabin t={t} id="s8" brace={br} dim={0.15 + 0.65 * q} ex={(i) => feel(t, [[-1e3, "worried"], [m(10 + (i % 5) * 4), "scared"]])}
      look={(i) => (t < c1 ? 4 * sn(t * 0.05 + i) : 0)} fx={(i) => (t > c2 ? (i % 3 === 0 ? ["sweat"] : i % 3 === 1 ? ["tears"] : undefined) : undefined)} /></Lyr>
    <Screen><Dim o={0.45 * q} c="#0A1222" />{Cnt(7, t, d)}</Screen>
  </Lit>;
};

// 9. The jet hits the water... and floats.   Wide on the grey river under the skyline: the jet glides in from the left, a huge splash,
// it settles level on the water; "IT FLOATS!".
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), hit = m(29), u = kk(t, 0, hit), x = lerp(-250, 560, u), y = lerp(1060, 1236, u) + (t > hit ? 6 * sn((t - hit) * 0.12) * (1 - kk(t, hit, hit + 40)) : 0);
  return <Lit l="noon">
    <Lyr id="s9b" z={0.45}><WinterSky id="s9" /><Skyline y={1180} s={0.9} c="#8E9CAA" win={0.35} seed={4} /><River id="s9" y={1180} t={t} /></Lyr>
    <Lyr id="s9m" z={0}>
      <g transform={`translate(${x} ${y}) rotate(${lerp(-5, 0, u)})`}><Jet s={0.85} t={t} /></g>
      <RiverFront y={1296} t={t} amp={8} h={900} />
      <Splash x={560} y={1290} k={kk(t, hit, hit + 34)} s={2.4} />
      <Splash x={760} y={1300} k={kk(t, hit + 4, hit + 30)} s={1.4} />
    </Lyr>
    <Screen><Burst x={540} y={820} s={popS(t, m(62)) * 0.55} text="IT FLOATS!" size={104} rot={-5} />{Cnt(8, t, d)}</Screen>
  </Lit>;
};

// 10. Icy water pours in. People climb out onto the wings.   The jet floats; the near wing lies flat on the river with icy water
// washing over its tip; passengers in inflated life jackets climb out of the over-wing exit and edge along it, feet in the water,
// shivering and holding on to each other; the counter now counts people.
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d);
  return <Lit l="noon">
    <Lyr id="s10b" z={0.2}><WingEvac t={t} id="s10" out={(i) => kk(t, m(52) + (4 - i) * 10, m(52) + (4 - i) * 10 + 26)}
      ex={(i) => feel(t, [[-1e3, "scared"], [m(80) + i * 4, i % 2 ? "worried" : "scared"]])} /></Lyr>
    <Lyr id="s10m" z={0}><Splash x={760} y={1250} k={kk(t, m(4), m(30))} s={1.0} /><Splash x={640} y={1260} k={kk(t, m(16), m(44))} s={0.8} /></Lyr>
    <Screen><Tag x={60} y={1680} k={kk(t, m(4), m(12)) * (1 - kk(t, m(50), m(56)))} text="WATER 41°F · AIR 19°F" size={40} />{Cnt(9, t, d)}</Screen>
  </Lit>;
};

// 11. Ferries race in. The captain checks the sinking cabin twice.   A ferry pushes in beside the wing; then inside, the empty cabin
// with water on the floor: the captain walks the aisle toward us checking every row, turns, and walks it again ("TWICE").
const CAP_WALK = { ...CAPTAIN, hat: "none" as const };
const S11: ShotFn = ({ t, d }) => {
  const m = mk(10, d), cut = m(48);
  if (t < cut) {
    const fx = lerp(1500, 1010, kk(t, 0, m(36)));
    return <Lit l="noon">
      <Lyr id="s11b" z={0.2}><WingEvac t={t} id="s11" ex={(i) => feel(t, [[-1e3, "worried"], [m(20) + i * 3, "happy"]])}
        extra={<g transform={`translate(${fx} 1250)`}><Ferry s={0.8} t={t} /></g>} /></Lyr>
      <Screen>{Cnt(10, t, d)}</Screen>
    </Lit>;
  }
  // he walks the aisle toward us checking each row, turns, and walks it again: depth z from far to near and back; the feet are
  // planted while he travels (distance-driven steps), he slows into the turn and pauses a beat before going back
  const zAt = (uu: number) => { const a = kk(uu, 0, m(44)), b = kk(uu, m(50), m(78)), e = (k: number) => k * k * (3 - 2 * k);
    return uu < m(47) ? lerp(1.9, 0.82, e(a)) : lerp(0.82, 1.7, e(b)); };
  const u = t - cut, turn = u > m(47), z = zAt(u), sc = 1 / z, y = VY + E * sc;
  const distAt = (uu: number) => { const a = zAt(Math.min(uu, m(47))), b = uu > m(47) ? zAt(uu) : 0.82; return DEPTH_U * ((1.9 - a) + Math.abs(b - 0.82)); };
  const W = (tt: number): PP => aisleWalk(distAt(tt - cut));
  return <Lit l="inside">
    <Lyr id="s11cb" z={0.15}><Cabin t={t} id="s11c" empty water={1} dim={0.3} ex={() => feel(t, [[-1e3, "calm"]])} /></Lyr>
    <Lyr id="s11cm" z={0}>
      {ST({ t, x: 540 + 10 * sn(t * 0.05), y, s: sc * 0.98, id: "s11c", kit: turn ? { ...CAP_WALK, tie: undefined } : CAP_WALK, flip: turn,
        headProp: turn ? <BackOfHead hair={CAP_WALK.hairC ?? "#D4D2CC"} skin={CAP_WALK.skin ?? "#E8B996"} /> : undefined, ...feel(t, [[-1e3, "determined"], [cut + m(30), "worried"], [cut + m(52), "determined"]]), look: turn ? 0 : 6 * sn(t * 0.12), pose: W(t), motion: W })}
    </Lyr>
    <Screen><Burst x={760} y={860} s={popS(t, m(97)) * 0.5} text="TWICE." size={96} rot={6} />{Cnt(10, t, d)}</Screen>
  </Lit>;
};

// 12. All one hundred and fifty-five survive.   On the ferry deck, wrapped in blankets over their life jackets, the passengers
// shiver... then it sinks in: they cheer and cry with relief; the counter lands on 155/155.
const S12: ShotFn = ({ t, d }) => {
  const m = mk(11, d);
  const up = (i: number) => (tt: number): PP => act(stand(tt + i * 9, 0.3, { armL: [40, 90], armR: [-30, 70] }), stand(tt, 0.3, i % 2 ? { armR: [-100, -40], armL: [40, 80] } : { armL: [120, 40], armR: [-120, -40] }), tt, m(44) + i * 3, 0.12);
  const xs = [150, 350, 550, 750, 950], kits = [PAX[0], PAX[1], PAX[2], PAX[3], PAX[4]];
  return <Lit l="noon">
    <Lyr id="s12b" z={0.45}><WinterSky id="s12" /><Skyline y={1260} s={0.85} c="#9AA6B2" win={0.3} seed={8} /><River id="s12" y={1260} t={t} />
      <g transform="translate(860 1300)"><Jet s={0.5} t={t} doors={1} id="s12j" /></g><RiverFront y={1318} t={t} amp={5} h={120} /></Lyr>
    <Lyr id="s12m" z={0}>
      <rect x={-400} y={1820} width={1880} height={600} fill="#3A5068" /><path d="M-400 1700 H 1480 M-400 1820 H 1480" stroke="#F2F3F0" strokeWidth={14} />
      {xs.map((x, i) => { const yy = 1960 - (i % 2) * 30; return <g key={i}><g transform={`translate(${x} ${yy - 262})`}><Blanket s={1.15} /></g>
        {ST({ t, x, y: yy, s: 1.0, id: `s12p${i}`, kit: kits[i], ...feel(t, [[-1e3, "worried"], [m(44) + i * 2, i % 2 ? "laugh" : "happy"]]), fx: (t > m(48) && i % 2 === 0 ? ["tears"] : undefined) as never,
          look: 0, pose: up(i)(t), motion: up(i), gr: "fist", gl: "fist" })}
        <g transform={`translate(${x} ${yy - 268})`}><LifeJacket s={0.92} /></g></g>; })}
    </Lyr>
    <Screen><Burst x={540} y={1000} s={popS(t, m(47)) * 0.55} text="ALL ALIVE!" size={104} rot={-4} />{Cnt(11, t, d)}</Screen>
  </Lit>;
};

// 13. And that's why, today, flying is safer. Those two hundred and eight seconds led to thirty-five safety recommendations.
// Today: a pilot trains in a simulator for exactly this; the "208" returns; the investigators' clipboard "35" fills with ticks.
const S13: ShotFn = ({ t, d }) => {
  const m = mk(12, d), cb = kk(t, m(132), m(144));
  const P = (tt: number): PP => act(stand(tt, 0.3, { armR: [14, 20], armL: [14, 20] }), stand(tt, 0.3, { armR: [-100, -40], armL: [14, 20] }), tt, m(40), 0.12);
  return <Lit l="morning">
    <Lyr id="s13b" z={0.45}><rect x={-400} y={-400} width={1880} height={2720} fill="#D9DCD8" /><rect x={-400} y={1760} width={1880} height={700} fill="#9AA2A8" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-300 + i * 300} y={300} width={200} height={600} rx={10} fill="#BFD2DE" stroke="#5E646C" strokeWidth={6} />)}</Lyr>
    <Lyr id="s13m" z={0}>
      <g transform="translate(420 1820)"><Simulator s={1.15} t={t} /></g>
      {ST({ t, x: 850, y: 1960, s: 1.2, id: "s13p", kit: COPILOT, flip: true, ...feel(t, [[-1e3, "calm"], [m(40), "happy"]]), look: -6, pose: P(t), motion: P, gr: "point" })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(20), m(28)) * (1 - kk(t, m(120), m(128)))} text="TODAY" size={44} />
      <g transform={`translate(540 1000) scale(${popS(t, m(84)) * (1 - kk(t, m(128), m(136)))})`}><Counter v={208} label="SECONDS" s={1.6} /></g>
      {cb > 0 && <g><Dim o={0.3 * cb} /><g transform={`translate(540 1100) scale(${spr(t, m(132)) * 1.15})`}><Clipboard title="35" n={5} k={kk(t, m(150), m(195))} /></g></g>}</Screen>
  </Lit>;
};

// 14. Hollywood made a movie about those two hundred and eight seconds. Do you know the captain's name?   A dark cinema: the screen
// shows the jet on the river; the clapper snaps; on "captain's name" a red "?" over the captain's silhouette; dissolve into shot 1.
const LOOP_AT = 0.9;
const S14: ShotFn = ({ t, d }) => {
  const m = mk(13, d), u = t / d, mix = kk(u, LOOP_AT, 0.99), sil = kk(t, m(92), m(104));
  return <Lit l="inside">
    <Lyr id="s14b" z={0.3}><Cinema t={t}>
      <WinterSky id="s14s" /><Skyline y={380} s={0.6} c="#8E9CAA" win={0.3} seed={4} /><River id="s14s" y={380} t={t} />
      <g transform="translate(560 410) scale(1.0)"><Jet t={t} doors={1} /></g><RiverFront y={440} t={t} amp={5} h={400} />
      {sil > 0 && <g opacity={sil}><rect x={0} y={0} width={1080} height={656} fill="#0E1218" opacity={0.6} />
        <g transform="translate(540 700) scale(1.6)">{ST({ t, x: 0, y: 0, s: 1, id: "s14c", kit: { ...CAPTAIN, skin: "#1A1E26", shirt: "#1A1E26", sleeve: "#1A1E26", cuffs: "#1A1E26", hairC: "#1A1E26", tie: "#1A1E26" }, expr: "calm", pose: stand(t, 0.2, {}) })}</g></g>}
    </Cinema></Lyr>
    <Lyr id="s14m" z={0}>
      <g transform={`translate(270 1520) rotate(${-8 + 4 * sn(t * 0.06)})`}><Clapper s={1.3} open={1 - kk(t, m(12), m(16)) + kk(t, m(30), m(40)) * 0} /></g>
      <g transform={`translate(560 ${930 + 10 * sn(t * 0.1)}) scale(${popS(t, m(108)) * 1.1})`}><QMark /></g>
    </Lyr>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={D[0]} /></g>}
  </Lit>;
};

export const SULLY_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "interior" }, { fn: S2, light: "day" }, { fn: S3, light: "interior" }, { fn: S4, light: "interior" }, { fn: S5, light: "day" },
  { fn: S6, light: "interior" }, { fn: S7, light: "day" }, { fn: S8, light: "interior" }, { fn: S9, light: "day" }, { fn: S10, light: "day" },
  { fn: S11, light: "day" }, { fn: S12, light: "day" }, { fn: S13, light: "lab" }, { fn: S14, light: "interior" },
];
type K5 = [number, number, number, number, number];
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 540, 1150, 1.08, 0];
export const SULLY_CAMS: Cam[] = [
  C([S1K, [0.6, 540, 1120, 1.13, 0], [1, 540, 1080, 1.2, 0]], [], [0.62], true),
  C([[0, 420, 1150, 1.0, 0], [1, 620, 1080, 1.1, 0]], [], [0.46]),
  C([[0, 540, 1300, 1.0, 0], [1, 540, 1260, 1.12, 0]], [], [0.72]),
  C([[0, 500, 1400, 1.0, 0], [1, 600, 1380, 1.12, 0]], [], [0.47, 0.73]),
  C([[0, 600, 1300, 1.0, 0], [0.5, 620, 1350, 1.05, 0], [1, 560, 1400, 1.1, 0]], [], [0.26]),
  C([[0, 560, 1300, 1.02, 0], [0.75, 560, 1280, 1.12, 0], [1, 560, 1240, 1.2, 0]], [], [0.8], true),
  C([[0, 540, 1250, 1.0, 0], [0.4, 460, 1250, 1.06, 0], [1, 640, 1250, 1.08, 0]], [], [0.02]),
  C([[0, 540, 1300, 1.0, 0], [0.55, 540, 1300, 1.1, 0], [1, 540, 1100, 1.18, 0]], [], [0.4]),
  C([[0, 420, 1200, 1.0, 0], [0.4, 540, 1240, 1.05, 0], [1, 560, 1240, 1.12, 0]], [], [0.37, 0.78]),
  C([[0, 520, 1300, 1.0, 0], [1, 540, 1320, 1.12, 0]], [], [0.55]),
  C([[0, 600, 1300, 1.0, 0], [0.38, 640, 1300, 1.06, 0], [0.4, 540, 1400, 1.0, 0], [1, 540, 1450, 1.1, 0]], [0.385], [0.78]),
  C([[0, 540, 1450, 1.0, 0], [1, 540, 1420, 1.1, 0]], [], [0.66]),
  C([[0, 560, 1400, 1.0, 0], [0.6, 560, 1300, 1.06, 0], [1, 540, 1150, 1.1, 0]], [0], [0.42, 0.66]),
  C([[0, 540, 1100, 1.0, 0], [0.88, 540, 1080, 1.1, 0], [1, ...S1K.slice(1)] as K5], [], [0.78], false),
];
export const SULLY_KEYS: string[][] = [
  ["engines", "seconds", "city"], ["takeoff", "geese", "smashed"], ["board", "silence"], ["restart", "nothing"], ["tower", "rule", "runway"],
  ["captain", "city", "unable"], ["turn", "land", "hudson"], ["brace", "impact"], ["water", "floats"], ["icy", "wings"],
  ["ferries", "twice"], ["survive"], ["today", "safer", "safety"], ["hollywood", "movie", "name"],
];
void FA2; void CONTROLLER;
