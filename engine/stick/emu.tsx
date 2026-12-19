// Stickbelievable Short #21: The Great Emu War (Western Australia, Nov-Dec 1932).
// Playbook 4b/4c/4d: rig v13 physics, distance-driven gait for people AND emus (feet planted while on the ground), camera
// glides (cleanCuts, at most one cut inside a shot), every move blends with follow-through, props checked on the emu-props sheet.
// Ad-safe: no bird is ever hurt (bullets only kick up dust). Running gag: the ARMY 0 : n EMUS scoreboard.
// Loop: in shot 10 the emu turns to camera and the shot dissolves into shot 1's opening close-up (grade cross-fades too).
import React from "react";
import { Kit } from "./char";
import type { Pose } from "./char";
import { Lyr, Screen } from "./cine";
import type { Light } from "./cine";
import { popS } from "./morgan";
import { Burst, Tag } from "./graham";
import { kk, lerp, Lit, ShotFn, ST } from "./benz";
import { act, feel, fly, gait, kick, mixS, spr, stand } from "./motion";
import { Calendar } from "./props";
import { Car } from "./cars";
import type { Cam } from "./ShortVideo";
import { Bubble, BulletRow, Dam, DirtHit, DispatchBox, Emu, EmuTank, Feather, HelpSign, LewisGun, Parliament, Score, Speed, Wheatbelt, WhiteFlag } from "./emu-kit";
import { rnd } from "./morgan";

type PP = Partial<Pose>;
const sn = Math.sin, cs = Math.cos;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
// real beat lengths (30-fps units) from the voice; word marks are written in these units and scaled to the beat (storyboards use d=150)
const D = [118, 124.5, 140.5, 112.5, 138.5, 105, 160.5, 137.5, 128, 64.5];
const mk = (i: number, d: number) => (f: number) => (f / D[i]) * d;

// ---------- cast (rig v13 + face v12) ----------
const V = { soft: true, body: "v13" as const, face: "v12" as const, cuffs: "#F4F0E6" };
const SOLDIER: Kit = { ...V, shirt: "#8E7E56", sleeve: "#8E7E56", pants: "#7A6C4A", belt: "#5A4428", hat: "slouch", hair: "crew", hairC: "#5A3A22", shoe: "#3A2A1E" };
const GUNNER: Kit = { ...SOLDIER, hairC: "#C8902E" };
const MAJOR: Kit = { ...SOLDIER, hat: "peaked", stache: true, tie: "#6A5A3A", hairC: "#6A6A6A" };
const FARMER: Kit = { ...V, shirt: "#C9D2DA", sleeve: "#C9D2DA", pants: "#5A5042", belt: "#5A3A22", hat: "farmer", hair: "crew", hairC: "#8A5A30", beard: "#8A5A30", shoe: "#4A3020" };
const MP: Kit = { ...V, shirt: "#2A2A30", sleeve: "#2A2A30", pants: "#2A2A30", coat: "suit", tie: "#8A2A2E", hair: "side", hairC: "#C9C9C9", stache: true, glasses: true, shoe: "#111111" };
const MPS: Kit[] = [{ ...MP, glasses: false, hair: "bald" }, { ...MP, hairC: "#3A2A1E", stache: false }, { ...MP, tie: "#2E4A7A", hair: "crew", hairC: "#6A4A2A" }];

// walk from x0 to x1 between t0 and t1 (distance-driven gait, planted stop with a little brake)
const walkTo = (tt: number, x0: number, x1: number, t0: number, t1: number, s: number, base: PP = {}) => {
  const X = (q: number) => lerp(x0, x1, kk(q, t0, t1)), g = gait(Math.abs(X(tt) - x0) / s), f = gait(Math.abs(x1 - x0) / s);
  const st = stand(tt, 0.3, { ...base, footL: [f.footL![0], -7], footR: [f.footR![0], -7] }), k = kick(tt, t1, 0.3, 0.14);
  return { x: X(tt), pose: tt < t1 ? { ...g, ...base, armL: base.armL ?? g.armL, armR: base.armR ?? g.armR } : { ...st, lean: (st.lean ?? 0) - 5 * k } };
};
// an emu running in from fromX and braking to a stop at toX between t0 and t1 (ease-out); dist = ground distance so the feet plant
const arrive = (t: number, fromX: number, toX: number, t0: number, t1: number) => {
  const q = clamp((t - t0) / (t1 - t0)), e = 1 - (1 - q) * (1 - q), x = lerp(fromX, toX, e);
  return { x, dist: Math.abs(x - fromX), run: q <= 0 || q >= 1 ? 0 : clamp(2.2 * (1 - q)) };
};
// head-bob peck rhythm for a grazing emu
const graze = (t: number, ph: number) => Math.max(0, sn(t * 0.08 + ph)) ** 3;
const pulse = (t: number, t0: number, len = 5) => (t < t0 || t > t0 + len * 2 ? 0 : sn(((t - t0) / (len * 2)) * Math.PI));
const SC: React.FC<{ t: number; at: number; n: number; k?: number; win?: boolean }> = ({ t, at, n, k = 1, win }) =>
  <Score x={540} y={1790} k={k} emus={t >= at ? n : n - 1} pop={t >= at ? spr(t, at) : 1} win={win && t >= at} />;

// ---------------------------------------------------------------- shots
// 1. COLD OPEN (v2, after the owner's analytics review): Australia's army went to war with emus... and lost.   Frame 0 is already
// a conflict: an emu stares into the lens while a soldier strides in with a machine gun. On "war" he fires: dirt kicks up at the
// emu's feet and it doesn't even blink. On "emus" it turns and glares; on "lost" one kick and the soldier flies off, hat spinning.
const S1: ShotFn = ({ t, d }) => {
  const m = mk(0, d), u = t / d;
  const kicked = t > m(93), SW = (tt: number) => walkTo(tt, 1180, 760, m(-30), m(38), 1.05, { armR: [62, 26], armL: [52, 30] });
  const look = 1 - spr(t, m(61)), ex = t < m(61) ? (t > m(47) ? "smug" : "calm") : t < m(105) ? "angry" : "smug";
  const kk1 = clamp((t - m(85)) / 14);
  const fire = (tt: number) => tt > m(46) && tt < m(63) ? Math.max(0, sn(tt * 1.8)) : 0;
  const SP = (tt: number): PP => act(SW(tt).pose, stand(tt, 0.3, { armR: [80, 40], armL: [70, 44], lean: -6 }), tt, m(65), 0.12);
  const [sx, sy, sr] = fly(t, m(93), [760, 1760], [26, -22], { g: 1.1, floor: 9999, spin: 9 });
  return <Lit l="morning">
    <Lyr id="s1b" z={0.45}><Wheatbelt y={1640} t={t} home={false} /></Lyr>
    <Lyr id="s1m" z={0}>
      {!kicked ? <g>
        {SW(t).x < 1170 && ST({ t, x: SW(t).x, y: 1760, s: 1.05, path: (tt) => [SW(tt).x, 1760], id: "s1s", kit: SOLDIER, ...feel(t, [[-1e3, "determined"], [m(56), "shocked"], [m(71), "scared"]]), flip: true, look: 6, gr: "hold", gl: "hold", pose: SP(t), motion: SP, holdAt: "fixed",
          hold: <g transform="translate(-40 -10) scale(-1 1)"><LewisGun s={0.55} bipod={false} flash={fire(t)} /></g> })}</g>
        : sx < 1500 && <g transform={`translate(${sx} ${sy}) rotate(${sr}) translate(-760 -1760)`}>{ST({ t, x: 760, y: 1760, s: 1.05, id: "s1s", kit: { ...SOLDIER, hat: undefined }, expr: "scared", flip: true, pose: stand(t, 0.3, { armR: [150, 100], armL: [140, 110], lean: -20 }) })}</g>}
      <Emu x={420} y={1760} s={1.2} t={t} id="s1e" look={look} expr={ex as any} blink={t > m(14) && t < m(17)} kick={kk1} />
      {Array.from({ length: 6 }).map((_, i) => <DirtHit key={i} x={520 + 44 * i + 20 * rnd(i)} y={1755 + 16 * rnd(i + 3)} k={(t - m(48) - i * 2.4) / 13} s={1.45} />)}
    </Lyr>
    {kicked && (() => { const [hx, hy, hr] = fly(t, m(95), [800, 1300], [14, -26], { g: 1.0, floor: 9999, spin: 16 }); return <g transform={`translate(${hx} ${hy}) rotate(${hr}) scale(1.05)`}><g transform="translate(0 60)"><SlouchOnly /></g></g>; })()}
    <Screen><SC t={t} at={m(97)} n={1} k={kk(t, m(87), m(95))} /><Tag x={60} y={1640} k={kk(u, 0.02, 0.08) * (1 - kk(u, 0.33, 0.39))} text="WESTERN AUSTRALIA · 1932" size={42} /></Screen>
  </Lit>;
};
// a loose slouch hat (same drawing as the rig's hat) for the one that flies off
const SlouchOnly: React.FC = () => <g>
  <path d="M-118 -40 Q -60 -56 20 -50 Q 70 -46 86 -54 Q 94 -94 104 -104 Q 116 -96 112 -54 Q 108 -34 60 -32 Q -40 -28 -118 -40 Z" fill="#9C8A5E" stroke="#1E1E22" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-60 -50 Q -66 -106 -20 -114 Q 0 -102 22 -114 Q 66 -106 62 -52 Z" fill="#A8956A" stroke="#1E1E22" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-62 -72 Q 0 -80 64 -72 L 63 -54 Q 0 -62 -61 -52 Z" fill="#C9B88A" stroke="#1E1E22" strokeWidth={4} strokeLinejoin="round" /></g>;

// 2. Western Australia. | Twenty thousand emus storm the wheat farms.   A farmer admires his wheat; a flood of emus pours over the
// hill and races across the field, the wind of them blows his hat off; behind them the wheat is gone.
const S2: ShotFn = ({ t, d }) => {
  const m = mk(1, d), u = t / d;
  const N = 16, em = Array.from({ length: N }).map((_, i) => { const t0 = m(48) + i * 2.6, row = i % 3;
    const y = [1430, 1500, 1570][row], s = [0.36, 0.44, 0.52][row], x0 = 1500 + rnd(i * 3.3) * 300, v = 15 + 5 * rnd(i);
    const x = x0 - Math.max(0, t - t0) * v; return { i, x, y, s, dist: Math.max(0, t - t0) * v, on: t > t0 - 1 }; }).sort((a, b) => a.y - b.y);
  const FP = (tt: number): PP => act(act(stand(tt, 0.3, { armR: [-20, -10], armL: [16, 10], tilt: -4 }), stand(tt, 0.3, { armR: [60, 110], armL: [50, 116], lean: -8, tilt: -8 }), tt, m(64), 0.12),
    stand(tt, 0.3, { armR: [140, 40], armL: [130, 46], lean: -10 }), tt, m(80), 0.12);
  const hatOff = t > m(76), [hx, hy, hr] = fly(t, m(76), [250, 1250], [-12, -14], { g: 0.6, floor: 1740, bounce: 0.3, spin: -10 });
  return <Lit l="morning">
    <Lyr id="s2b" z={0.35}><Wheatbelt y={1700} t={t} eaten={kk(t, m(80), m(124)) * 0.75} /></Lyr>
    <Lyr id="s2m" z={0}>
      {em.map((e) => e.on && e.x > -400 && <Emu key={e.i} x={e.x} y={e.y} s={e.s} t={t} id={`s2e${e.i}`} dist={e.dist} run={1} flip ph={e.i} />)}
      {ST({ t, x: 260, y: 1760, s: 1.3, id: "s2f", kit: hatOff ? { ...FARMER, hat: undefined } : FARMER, ...feel(t, [[-1e3, "happy"], [m(60), "shocked"], [m(84), "scared"]]), look: t > m(58) ? 6 : 0, gr: "open", gl: "open", pose: FP(t), motion: FP })}
      {hatOff && <g transform={`translate(${hx} ${hy}) rotate(${hr}) scale(1.3)`}><g transform="translate(0 60)"><FarmerHat /></g></g>}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(0), m(10))} text="WESTERN AUSTRALIA" size={44} /><Burst x={540} y={640} s={popS(t, m(46)) * 0.45} text="20,000 EMUS" size={96} /></Screen>
  </Lit>;
};
const FarmerHat: React.FC = () => <g>
  <path d="M-128 -38 Q -110 -56 -60 -54 L 66 -56 Q 118 -54 132 -36 Q 80 -46 0 -46 Q -70 -46 -128 -38 Z" fill="#C9AE72" stroke="#1E1E22" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-58 -54 Q -62 -104 -16 -110 Q 4 -100 20 -110 Q 64 -104 62 -56 Z" fill="#D8BE82" stroke="#1E1E22" strokeWidth={6} strokeLinejoin="round" />
  <path d="M-59 -68 Q 2 -76 63 -68 L 62 -56 Q 2 -64 -58 -54 Z" fill="#7A4E2E" /></g>;

// 3. The farmers beg the army for help. | It sends three soldiers and two machine guns.   The farmer holds up a HELP! sign and
// pleads; an army truck rolls in from the right and brakes; three soldiers stand up in the back, two lift their machine guns.
const S3: ShotFn = ({ t, d }) => {
  const m = mk(2, d), u = t / d;
  const FP = (tt: number): PP => act(stand(tt, 0.3, { armR: [30, 40], armL: [20, 30] }), stand(tt, 0.3, { armR: [150, 20], armL: [146, 26], lean: 6, tilt: 4 + 3 * sn(tt * 0.3) }), tt, m(30), 0.12);
  const cx = lerp(1900, 680, kk(t, m(56), m(84))), dist = 1900 - cx, brake = kick(t, m(84), 0.3, 0.12);
  const up = (i: number) => spr(t, m(66) + i * 4);
  const soldiers = [[140, MAJOR, "s3m"], [290, GUNNER, "s3g1"], [430, SOLDIER, "s3g2"]] as const;
  return <Lit l="morning">
    <Lyr id="s3b" z={0.35}><Wheatbelt y={1700} t={t} eaten={0.75} /></Lyr>
    <Lyr id="s3m" z={0}>
      {ST({ t, x: 150, y: 1760, s: 1.25, id: "s3f", kit: FARMER, ...feel(t, [[-1e3, "sad"], [m(30), "worried"], [m(86), "happy"]]), look: t > m(80) ? 6 : 0, gr: "hold", gl: "hold", pose: FP(t), motion: FP, holdAt: "fixed",
        hold: kk(t, m(28), m(40)) > 0 ? <g transform={`translate(60 ${-60 + 200 * (1 - kk(t, m(28), m(40)))})`}><HelpSign s={0.62} /></g> : undefined })}
      <g transform={`rotate(${-1.5 * brake} ${cx} 1760)`}>
        <Car x={cx} y={1760} s={0.85} id="s3t" kind="army32" part="back" t={t} moving={t < m(86)} flip />
        {soldiers.map(([dx, kit, id], i) => { const k = up(i), arm = i > 0 && t > m(100) + (i - 1) * 6;
          const P = (tt: number): PP => act(stand(tt, 0.3 + i, { armR: [i === 0 ? 150 : 40, i === 0 ? 30 : 30], armL: [30, 26] }), stand(tt, 0.3 + i, { armR: [100, 60], armL: [96, 66], lean: -4 }), tt, m(100) + (i - 1) * 6, 0.12);
          return <g key={id} transform={`translate(0 ${180 * (1 - k)})`}>{ST({ t, x: cx + dx, y: 1658, s: 0.9, id, kit, ...feel(t, [[-1e3, "determined"], [m(110), "smug"]]), look: 6, flip: true, gr: arm ? "hold" : "open", gl: arm ? "hold" : "rest",
            pose: i === 0 ? stand(t, 0.3, { armR: [150, 40], armL: [14, 10] }) : P(t), motion: i === 0 ? undefined : P, holdAt: "fixed",
            hold: arm ? <g transform="translate(-30 -40) rotate(-12) scale(-1 1)"><LewisGun s={0.5} bipod={false} /></g> : undefined })}</g>; })}
        <Car x={cx} y={1760} s={0.85} id="s3t" kind="army32" part="front" t={t} moving={t < m(86)} dist={dist} flip />
      </g>
    </Lyr>
    <Screen><Tag x={60} y={1600} k={kk(t, m(68), m(78))} text="3 SOLDIERS" size={52} /><Tag x={60} y={1700} k={kk(t, m(100), m(110))} text="2 MACHINE GUNS" size={52} /></Screen>
  </Lit>;
};
// 4. First battle: | the emus split up and run in every direction.   A gunner opens fire at a grazing mob; on "split up" the emus
// burst outwards in every direction (dust puffs only where they WERE); the gunner spins round, dizzy.
const S4: ShotFn = ({ t, d }) => {
  const m = mk(3, d), u = t / d, go = m(38);
  const N = 9, em = Array.from({ length: N }).map((_, i) => { const a = -2.6 + (i / (N - 1)) * 5.2 + 0.3 * rnd(i), cx = 760 + 120 * cs(i * 2.4), cy = 1640 + 40 * sn(i * 1.9);
    const q = Math.max(0, t - go - i * 1.2), v = 16, x = cx + cs(a) * v * q, y = Math.max(1585, cy + sn(a) * v * 0.35 * q);
    return { i, x, y, s: 0.62 * (1 + (y - 1640) / 900), dist: v * q, run: q > 0 ? 1 : 0, flip: cs(a) < 0, peck: q > 0 ? 0 : graze(t, i * 1.7) }; }).sort((a, b) => a.y - b.y);
  const fire = (tt: number) => tt > m(8) && tt < m(64) ? Math.max(0, sn(tt * 1.8)) : 0;
  const spin = kk(t, m(70), m(100));
  const GP = (tt: number): PP => stand(tt, 0.3, { armR: [70 + 3 * fire(tt), 30], armL: [62, 34], lean: -3 - 2 * fire(tt) });
  return <Lit l="morning">
    <Lyr id="s4b" z={0.35}><Dam y={1700} t={t} x0={200} /></Lyr>
    <Lyr id="s4m" z={0}>
      {em.map((e) => <Emu key={e.i} x={e.x} y={e.y} s={e.s} t={t} id={`s4e${e.i}`} dist={e.dist} run={e.run} flip={e.flip} peck={e.peck} ph={e.i} expr={e.run ? "shock" : "calm"} />)}
      {Array.from({ length: 8 }).map((_, i) => <DirtHit key={i} x={640 + 70 * i + 30 * rnd(i)} y={1660 + 40 * rnd(i + 4)} k={(t - m(16) - i * 5) / 14} s={0.9} />)}
      {Array.from({ length: 3 }).map((_, i) => <Feather key={i} x={700 + 120 * i} y={1350} k={(t - go - i * 4) / 50} s={1.2} />)}
      <g transform={`translate(240 0) scale(${cs(spin * Math.PI * 2) >= 0 ? 1 : -1} 1) translate(-240 0)`}>
        {ST({ t, x: 240, y: 1760, s: 1.25, id: "s4g", kit: GUNNER, ...feel(t, [[-1e3, "determined"], [m(42), "shocked"], [m(76), "worried"]]), fx: t > m(86) ? ["dizzy"] : [], look: 6, gr: "hold", gl: "hold", pose: GP(t), motion: GP, holdAt: "fixed",
          hold: <g transform="translate(-20 -30)"><LewisGun s={0.6} bipod={false} flash={fire(t)} /></g> })}</g>
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(42)) * 0.45} text="SPLIT UP!" size={96} /><SC t={t} at={m(96)} n={2} /></Screen>
  </Lit>;
};
// 5. SECOND HOOK. At a dam, a thousand emus walk right up... | and the gun jams.   A line of emus strolls up to the dam; the Major
// rubs his hands, the gunner takes aim, fires one burst... CLICK: a spring boings out, smoke; the emus look up and leave.
const S5: ShotFn = ({ t, d }) => {
  const m = mk(4, d), u = t / d, jam = m(110), leave = m(118);
  const em = Array.from({ length: 13 }).map((_, i) => { const row = i % 2, toX = 560 + i * 62 + 30 * row, y = row ? 1640 : 1560, s = row ? 0.6 : 0.5;
    const a = arrive(t, toX + 900, toX, m(20) + i * 3, m(80) + i * 2), q = Math.max(0, t - leave - i * 1.5), x = a.x + 18 * q;
    return { i, x, y, s, dist: a.dist + 18 * q, run: q > 0 ? 1 : a.run * 0.5, peck: q > 0 ? 0 : t > m(80) ? graze(t, i) : 0, look: t > jam && q <= 0 ? 1 : 0 }; }).sort((a, b) => a.y - b.y);
  const fire = (tt: number) => tt > m(98) && tt < jam ? Math.max(0, sn(tt * 1.8)) : 0;
  const MP_ = (tt: number): PP => act(stand(tt, 0.3, { armR: [60 + 10 * sn(tt * 0.5), 70], armL: [56 - 10 * sn(tt * 0.5), 76] }), stand(tt, 0.3, { armR: [20, 30], armL: [14, 20], tilt: -6, lean: -4 }), tt, jam, 0.12);
  const GP = (tt: number): PP => act(stand(tt, 0.3, { armR: [70 + 3 * fire(tt), 30], armL: [62, 34], lean: -3 }), stand(tt, 0.3, { armR: [60, 40], armL: [56, 44], lean: -8, tilt: -6 }), tt, jam, 0.14);
  return <Lit l="morning">
    <Lyr id="s5b" z={0.3}><Dam y={1700} t={t} x0={-100} /></Lyr>
    <Lyr id="s5m" z={0}>
      {em.map((e) => <Emu key={e.i} x={e.x} y={e.y} s={e.s} t={t} id={`s5e${e.i}`} dist={e.dist} run={e.run} peck={e.peck} look={e.look} expr={e.look ? "smug" : "calm"} ph={e.i * 1.3} flip={e.run < 0.9 && t < leave} />)}
      {ST({ t, x: 150, y: 1770, s: 1.2, id: "s5m", kit: MAJOR, ...feel(t, [[-1e3, "sly"], [m(70), "smug"], [jam + 2, "shocked"], [jam + 20, "furious"]]), look: 6, gr: "open", gl: "open", pose: MP_(t), motion: MP_ })}
      {ST({ t, x: 330, y: 1770, s: 1.25, id: "s5g", kit: GUNNER, ...feel(t, [[-1e3, "determined"], [jam + 2, "shocked"], [jam + 16, "sad"]]), look: 6, gr: "hold", gl: "hold", pose: GP(t), motion: GP, holdAt: "fixed",
        hold: <g transform="translate(-20 -30)"><LewisGun s={0.62} bipod={false} flash={fire(t)} jam={kk(t, jam, jam + 18) * (1 - kk(t, jam + 60, jam + 80))} t={t} /></g> })}
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(6), m(16)) * (1 - kk(t, m(96), m(100)))} text="THE DAM · 4 NOV" size={44} /><Burst x={540} y={640} s={popS(t, jam + 2) * 0.48} text="JAMMED!" size={110} /><SC t={t} at={jam + 14} n={3} /></Screen>
  </Lit>;
};
// 6. They put a gun on a truck. | The emus outrun the truck.   Side-on chase: the truck bounces along with a gunner in the back;
// an emu on the near side catches up, overtakes and looks back with a wink; a bump throws the gunner up.
const S6: ShotFn = ({ t, d }) => {
  const m = mk(5, d), u = t / d, v = 13;
  const scroll = v * t, cx = 560, bump = Math.max(0, kick(t, m(80), 0.35, 0.12));
  const ex = -380 + 1400 * kk(t, m(20), m(96)) + 40 * sn(t * 0.05), edist = scroll + ex + 380;
  const GP = (tt: number): PP => stand(tt, 0.3, { armR: [70, 30], armL: [62, 34], lean: -2 + 4 * sn(tt * 0.7) });
  return <Lit l="morning">
    <g transform={`translate(${-(scroll * 0.25) % 2200} 0)`}><Lyr id="s6b" z={0.4}><Wheatbelt y={1640} t={t} eaten={0.7} home={false} /><g transform="translate(2200 0)"><Wheatbelt y={1640} t={t} eaten={0.7} home={false} /></g></Lyr></g>
    <Lyr id="s6m" z={0}>
      <g transform={`translate(${-(scroll % 300)} 0)`}>{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-300 + i * 300} 1790 q 14 -36 28 0 q 12 -30 24 0`} fill="none" stroke="#8E7A3A" strokeWidth={7} strokeLinecap="round" />)}</g>
      <g transform={`translate(0 ${-6 * Math.abs(sn(t * 0.6)) - 30 * bump})`}>
        <Car x={cx} y={1740} s={0.9} id="s6t" kind="army32" part="back" t={t} moving />
        <g transform={`translate(0 ${-50 * bump})`}>{ST({ t, x: cx - 320, y: 1632, s: 0.95, id: "s6g", kit: GUNNER, ...feel(t, [[-1e3, "determined"], [m(50), "worried"], [m(80), "scared"]]), look: 6, gr: "hold", gl: "hold", pose: GP(t), motion: GP, holdAt: "fixed",
          hold: <g transform="translate(-20 -30)"><LewisGun s={0.55} bipod={false} /></g> })}</g>
        <Car x={cx} y={1740} s={0.9} id="s6t" kind="army32" part="front" t={t} moving dist={scroll} />
      </g>
      <Speed x={ex - 120} y={1450} k={kk(t, m(30), m(50))} />
      <Emu x={ex} y={1820} s={0.85} t={t} id="s6e" dist={edist} run={1} look={kk(t, m(78), m(86))} expr={t > m(84) ? "wink" : "happy"} />
      {Array.from({ length: 4 }).map((_, i) => <DirtHit key={i} x={ex - 160 - i * 40} y={1830} k={(t - m(26) - i * 9) / 12} s={0.8} />)}
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(62)) * 0.45} text="OUTRUN!" size={100} /><SC t={t} at={m(90)} n={4} /></Screen>
  </Lit>;
};
// 7. Six days in, the army retreats. | A politician says the emus should get the medals.   The truck drives off under a white flag,
// emus bob their heads; CUT to Parliament: a politician at the dispatch box holds up a medal and hangs it on a proud emu.
const S7: ShotFn = ({ t, d }) => {
  const m = mk(6, d), u = t / d, PX = 2400;
  const cx = lerp(700, -900, kk(t, m(14), m(70)));
  const PP_ = (tt: number): PP => act(act(stand(tt, 0.3, { armR: [30, 60], armL: [14, 10] }), stand(tt, 0.3, { armR: [150, 30], armL: [14, 10] }), tt, m(80), 0.12),
    stand(tt, 0.3, { armR: [90, 20], armL: [14, 10], lean: 6 }), tt, m(124), 0.12);
  const medalOn = t > m(134);
  return <Lit l="morning">
    <Lyr id="s7b" z={0.35}><Wheatbelt y={1700} t={t} eaten={0.85} home={false} /></Lyr>
    <Lyr id="s7m" z={0}>
      <Car x={cx} y={1760} s={0.9} id="s7t" kind="army32" part="back" t={t} moving flip />
      {ST({ t, x: cx + 300, y: 1652, s: 0.9, id: "s7s", kit: SOLDIER, expr: "sad", look: 0, flip: true, pose: stand(t, 0.3, { tilt: 8, armR: [10, 10], armL: [8, 8] }) })}
      <g transform={`translate(${cx + 480} 1650)`}><WhiteFlag s={0.9} t={t} /></g>
      <Car x={cx} y={1760} s={0.9} id="s7t" kind="army32" part="front" t={t} moving flip dist={700 - cx} />
      {[0, 1, 2].map((i) => <Emu key={i} x={860 + i * 140} y={1700 + i * 40} s={0.62 + i * 0.05} t={t} id={`s7e${i}`} expr="happy" look={i === 1 ? 1 : 0} peck={0.25 * Math.max(0, sn(t * 0.35 + i))} crouch={0.15 * Math.max(0, sn(t * 0.35 + i * 2))} />)}
      <g transform={`translate(${PX} 0)`}>
        <Parliament y={1760} t={t} />
        {MPS.map((k, i) => ST({ t, x: 120 + i * 380, y: 1430, s: 0.75, id: `s7p${i}`, kit: k, expr: t > m(126) ? "laugh" : "calm", look: 4, pose: stand(t, 0.3 + i, { armR: [10, 10], armL: [8, 8] }) }))}
        <Emu x={700} y={1770} s={0.85} t={t} id="s7pe" medal={medalOn} expr={medalOn ? "happy" : "calm"} look={t > m(110) ? 1 : 0} flip />
        {ST({ t, x: 330, y: 1770, s: 1.25, id: "s7mp", kit: MP, ...feel(t, [[-1e3, "determined"], [m(100), "happy"], [m(134), "laugh"]]), look: 6, gr: "hold", pose: PP_(t), motion: PP_, holdAt: "fixed",
          hold: !medalOn ? <g transform="translate(30 -60) scale(0.5)"><Medal /></g> : undefined })}
        <DispatchBox x={330} y={1772} s={0.8} />
      </g>
    </Lyr>
    <Screen><Tag x={60} y={1640} k={kk(t, m(2), m(12)) * (1 - kk(t, m(58), m(64)))} text="DAY 6: RETREAT" size={44} />
      <Tag x={60} y={1640} k={kk(t, m(72), m(82))} text="PARLIAMENT · NOV 1932" size={40} /><SC t={t} at={m(46)} n={5} /></Screen>
  </Lit>;
};
const Medal: React.FC = () => <g>
  <path d="M-30 -120 L 0 0 L 30 -120" fill="none" stroke="#2F5F9A" strokeWidth={22} /><path d="M-30 -120 L 0 0 L 30 -120" fill="none" stroke="#F4F0E6" strokeWidth={6} />
  <circle cx={0} cy={40} r={50} fill="#E9B83A" stroke="#1E1E22" strokeWidth={6} /><circle cx={0} cy={40} r={36} fill="none" stroke="#A8761A" strokeWidth={4} />
  <path d="M-26 18 Q -14 4 4 2" fill="none" stroke="#FFF3B0" strokeWidth={6} strokeLinecap="round" /></g>;
// 8. Round two: ten bullets per bird. | The Major says they're like tanks.   ROUND 2 bell; a bullet counter fills up (10 = 1 bird);
// the Major watches an emu shrug off the dust through binoculars, and pictures it as a tank.
const S8: ShotFn = ({ t, d }) => {
  const m = mk(7, d), u = t / d;
  const MP2 = (tt: number): PP => act(stand(tt, 0.3, { armR: [70, 120], armL: [64, 126] }), stand(tt, 0.3, { armR: [40, 60], armL: [36, 64], lean: -6, tilt: -6 }), tt, m(104), 0.12);
  const ex = 800 + 30 * sn(t * 0.04);
  return <Lit l="morning">
    <Lyr id="s8b" z={0.35}><Dam y={1700} t={t} x0={-300} /></Lyr>
    <Lyr id="s8m" z={0}>
      <Emu x={ex} y={1720} s={0.85} t={t} id="s8e" expr={t > m(60) ? "smug" : "calm"} peck={graze(t, 0.5) * (t < m(60) ? 1 : 0.3)} look={t > m(80) && t < m(112) ? 1 : 0} flip />
      {Array.from({ length: 10 }).map((_, i) => <DirtHit key={i} x={ex - 160 + 36 * i} y={1730 + 20 * rnd(i)} k={(t - m(24) - i * 3.5) / 12} s={0.85} />)}
      {ST({ t, x: 260, y: 1770, s: 1.25, id: "s8m", kit: MAJOR, ...feel(t, [[-1e3, "determined"], [m(64), "worried"], [m(106), "shocked"]]), look: 6, gr: "hold", gl: "hold", pose: MP2(t), motion: MP2, holdAt: "fixed",
        hold: t < m(104) ? <g transform="translate(30 -40)"><rect x={-10} y={-20} width={46} height={30} rx={8} fill="#2A2A2A" stroke="#1E1E22" strokeWidth={4} /><rect x={-10} y={10} width={46} height={30} rx={8} fill="#2A2A2A" stroke="#1E1E22" strokeWidth={4} /></g> : undefined })}
      <Bubble x={520} y={1060} k={spr(t, m(106))} s={0.85} tx={-200} ty={320}><EmuTank s={0.62} t={t} /></Bubble>
    </Lyr>
    <Screen><Burst x={540} y={640} s={popS(t, m(1)) * 0.45 * (1 - kk(t, m(16), m(22)))} text="ROUND 2" size={110} />
      <g opacity={1 - kk(t, m(70), m(78))}><BulletRow x={540} y={680} k={kk(t, m(18), m(56))} /></g><SC t={t} at={m(110)} n={6} /></Screen>
  </Lit>;
};
// 9. December. | The army goes home... | and the emus are still there.   The calendar flips to DECEMBER; the soldiers trudge to
// the truck and drive away; the camera rises over a wheat field FULL of emus. EMUS WIN.
const S9: ShotFn = ({ t, d }) => {
  const m = mk(8, d), u = t / d;
  const W = (i: number) => (tt: number) => walkTo(tt, 380 + i * 160, -200 + i * 120, m(26) + i * 4, m(64) + i * 4, 1.0, { tilt: 8, armR: [10, 10], armL: [8, 8] });
  const N = 22, em = Array.from({ length: N }).map((_, i) => { const row = i % 4, y = 1500 + row * 80 + 20 * rnd(i), s = 0.38 + row * 0.08;
    const a = arrive(t, -500 - 300 * rnd(i), 120 + ((i * 97) % 1000), m(60) + i * 1.6, m(96) + i * 1.2);
    return { i, x: a.x, y, s, dist: a.dist, run: a.run, peck: a.run > 0 ? 0 : graze(t, i) }; }).sort((a, b) => a.y - b.y);
  return <Lit l="morning">
    <Lyr id="s9b" z={0.35}><Wheatbelt y={1700} t={t} eaten={0.3} /></Lyr>
    <Lyr id="s9m" z={0}>
      {em.map((e) => <Emu key={e.i} x={e.x} y={e.y} s={e.s} t={t} id={`s9e${e.i}`} dist={e.dist} run={e.run} peck={e.peck} ph={e.i} expr="happy" />)}
      {[0, 1, 2].map((i) => { const w = W(i), p = w(t); return p.x > -150 && <React.Fragment key={i}>{ST({ t, x: p.x, y: 1770, s: 1.15, id: `s9s${i}`, kit: [MAJOR, GUNNER, SOLDIER][i], expr: "sad", flip: true, look: 0,
        pose: p.pose, motion: (tt) => w(tt).pose, path: (tt) => [w(tt).x, 1770] })}</React.Fragment>; })}
    </Lyr>
    <Screen><Calendar x={840} y={640} s={0.7 * kk(t, m(0), m(6)) * (1 - kk(t, m(30), m(36)))} year="NOV" next="DEC" flip={kk(t, m(6), m(20))} />
      <SC t={t} at={m(104)} n={7} win /></Screen>
  </Lit>;
};
// 10. Team Emu... or Team Army?   Split screen: left TEAM EMU (a smug emu), right TEAM ARMY (a saluting soldier, sweating).
// On "Army?" the emu turns to camera: LOOP, the frame dissolves into shot 1's opening close-up.
const LOOP_AT = 0.7;
const S10: ShotFn = ({ t, d }) => {
  const m = mk(9, d), u = t / d, mix = kk(u, LOOP_AT, 0.97);
  const SP = (tt: number): PP => act(stand(tt, 0.3, { armR: [10, 10], armL: [8, 8] }), stand(tt, 0.3, { armR: [150, 150], armL: [8, 8] }), tt, m(34), 0.12);
  return <Lit l="morning">
    <g opacity={1 - mix}>
      <Lyr id="s10b" z={0.35}><Wheatbelt y={1700} t={t} eaten={0.6} home={false} /></Lyr>
      <Lyr id="s10m" z={0}>
        <path d="M540 -900 L 520 300 L 556 700 L 524 1100 L 552 1500 L 530 1900 L 540 2900 L 560 2900 L 560 -900 Z" fill="#FBF8EE" stroke="#1E1E22" strokeWidth={5} />
        <Emu x={260} y={1760} s={0.95} t={t} id="s10e" expr="smug" look={t > m(4) ? 1 : 0} crouch={0.1 * Math.max(0, sn(t * 0.3))} />
        {ST({ t, x: 800, y: 1770, s: 1.25, id: "s10s", kit: SOLDIER, ...feel(t, [[-1e3, "worried"], [m(34), "determined"]]), fx: ["sweat"], look: 0, pose: SP(t), motion: SP })}
      </Lyr>
      <Screen><Burst x={270} y={610} s={popS(t, m(4)) * 0.4} text="TEAM EMU" size={84} /><Burst x={810} y={610} s={popS(t, m(36)) * 0.4} text="TEAM ARMY" size={84} /></Screen>
    </g>
    {mix > 0 && <g opacity={mix}><S1 t={t - d} d={S1_D} /></g>}
  </Lit>;
};
const S1_D = 118;

export const EMU_SHOTS: { fn: ShotFn; light?: Light; lightTo?: Light; lightAt?: [number, number] }[] = [
  { fn: S1, light: "day" }, { fn: S2, light: "day" }, { fn: S3, light: "day" }, { fn: S4, light: "day" }, { fn: S5, light: "day" },
  { fn: S6, light: "day" }, { fn: S7, light: "day" }, { fn: S8, light: "day" }, { fn: S9, light: "sunset" }, { fn: S10, light: "day" },
];
type K5 = [number, number, number, number, number];
// cleanCuts: no motion-blur smear on cuts; few whips (only into a new place), gentle push-ins
const C = (kr: K5[], whips: number[] = [], hits: number[] = [], glide = false): Cam => ({ f0: [540, 960], z0: 1, z1: 1, v7: true, v8: true, smooth: true, cleanCuts: true, kr, whips, hits, glide } as Cam);
const S1K: K5 = [0, 700, 1190, 1.6, 0];
export const EMU_CAMS: Cam[] = [
  C([S1K, [0.45, 680, 1250, 1.45, 0], [1, 660, 1280, 1.35, 0]], [], [0.55, 0.8], true),
  C([[0, 420, 1330, 1.12, 0], [1, 520, 1340, 1.2, 0]], [0], [0.4]),
  C([[0, 300, 1340, 1.3, 0], [0.42, 320, 1340, 1.3, 0], [0.62, 660, 1320, 1.05, 0], [1, 680, 1320, 1.08, 0]], [0], [0.5, 0.8]),
  C([[0, 560, 1360, 1.15, 0], [1, 560, 1340, 1.05, 0]], [0], [0.36]),
  C([[0, 640, 1340, 1.05, 0], [0.62, 600, 1350, 1.1, 0], [0.76, 330, 1310, 1.45, 0], [1, 340, 1300, 1.5, 0]], [0], [0.82]),
  C([[0, 540, 1380, 1.05, 0], [1, 560, 1380, 1.1, 0]], [0], [0.6, 0.78]),
  C([[0, 600, 1340, 1.1, 0], [0.4, 520, 1340, 1.12, 0], [0.405, 2900, 1330, 1.15, 0], [1, 2930, 1330, 1.25, 0]], [0], [0.3, 0.84]),
  C([[0, 540, 1360, 1.1, 0], [0.7, 560, 1360, 1.15, 0], [1, 520, 1300, 1.2, 0]], [0], [0.13, 0.8]),
  C([[0, 420, 1360, 1.2, 0], [0.45, 400, 1360, 1.2, 0], [1, 560, 1300, 1.0, 0]], [], [0.8]),
  C([[0, 540, 1330, 1.12, 0], [0.66, 540, 1330, 1.18, 0], [1, ...S1K.slice(1)] as K5], [0], [0.55], false),
];
export const EMU_KEYS: string[][] = [
  ["army", "war", "emus", "lost"], ["western", "australia", "twenty", "thousand", "emus", "wheat"], ["beg", "help", "three", "soldiers", "two", "machine", "guns"],
  ["first", "battle", "split", "every", "direction"], ["dam", "thousand", "emus", "walk", "gun", "jams"], ["gun", "truck", "emus", "outrun"],
  ["six", "days", "retreats", "politician", "emus", "medals"], ["round", "two", "ten", "bullets", "bird", "major", "tanks"],
  ["december", "home", "emus", "still", "there"], ["team", "emu", "army"],
];
