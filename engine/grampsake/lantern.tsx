// Grampsake Short #9 "The Storm Lantern" (script: videos/2027-01-04-gs-storm-lantern/script.md). 33 shots on lantern-beat.ts.
// Shot props: t = frames into the shot, d = length (frames), u = t / d. Beat-synced actions use bAt(u, d, beatInShot).
import React from "react";
import type { InkPose } from "../stick/ink";
import { WDefs } from "../stick/ink-world";
import { face, tk } from "./life";
import { Glow, SH } from "./kit";
import { cl, Flash, Line, PulseCtx, sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
import { Soft } from "./plane";
import { FilmFinish, LightCtx, LIGHTS, WhipBlur } from "./finish";
import type { Light } from "./finish";
import { ArmIn, bt, Cam, dr, go2, HandAt, inkStand, KNEEL, L2, lin, Man, pop, Push, run, SEAT, walk } from "./act";
import { BEAT, DUR_S, FPS, STARTS, UNITS } from "./lantern-beat";
import { Bank, Boat, boatGeo, BOY, Hill, House, houseGeo, KIDS, KIDS_S, M, Match, Oar, OLD_TOM, RainW, ROSIE, School, StormLantern, StormSky, TEACHER, TodayRoom, TOM, Torch, VILLAGER, Water, WaterFront, WIN } from "./lantern-sets";

export type ShotP = { t: number; d: number; u: number };
const sn = Math.sin, G = 1500;
const BF = BEAT * FPS;                                   // frames per beat
const bAt = (b: number, d: number) => (b * BF) / d;      // beat-in-shot -> u
const beatsIn = (t: number) => t / BF;                   // beats elapsed in the shot
const fr = (x: number) => x - Math.floor(x);
const WL0 = G - 1.2 * M, WLK = G - 1.6 * M, WLE = G - 2.45 * M;  // water: at the windows, at the kick, at the eaves (night)
const HX = 300, HG = houseGeo(HX, G);                    // Rosie's cottage

// ---------- rowing: the catch lands on each beat (phase 0); drive 0-0.45, recovery (blade out) 0.45-1 ----------
// returns the rower's hands (world), lean, and the oar handle for a boat at (x, y) going dir (bow), rower facing the stern
const stroke = (ph: number, p: V2, dir: number, k = 1) => { const q = fr(ph), drive = q < 0.45, a = drive ? sm(0, 1, q / 0.45) : 1 - sm(0, 1, (q - 0.45) / 0.55);
  const hx = p[0] - dir * (260 - 190 * a) * k, hy = p[1] - (100 - (drive ? 0 : 34 * sn(Math.PI * (q - 0.45) / 0.55)));
  return { h: [hx, hy] as V2, lean: 22 - 34 * a, a }; };
const Rower: React.FC<{ id: string; x: number; y: number; dir?: number; t: number; ph: number; k?: number; keys?: [number, any][]; look?: V2; talk?: number; s?: number }> =
  ({ id, x, y, dir = 1, t, ph, k = 1, keys = [[0, "resolve"]], look = [6, 2], talk = 0, s = 1.3 }) => { const g = boatGeo(x, y, dir), st = stroke(ph, g.lock, dir, k), flip = dir > 0, fx = g.seat[0], fy = y + 20;
  const far: V2 = [st.h[0] + 6, st.h[1] - 6], farP: V2 = [g.lock[0] + 10, g.lock[1] - 8];
  return <g>
    <Oar h={far} p={farP} L={Math.hypot(farP[0] - far[0], farP[1] - far[1]) * 1.5 / 1} />
    <Man id={id} x={fx} y={fy} s={s} t={t} flip={flip} kit={TOM} keys={keys} pose={{ ...SEAT(t, { lean: st.lean, tilt: 4 - 0.3 * st.lean }), footR: [96, -8], footL: [84, -10] }}
      tR={bt(fx, fy, s, st.h, flip)} tL={bt(fx, fy, s, [st.h[0] + 8, st.h[1] + 4], flip)} gripR="fist" gripL="fist" look={look} talk={talk} />
    <Oar h={st.h} p={g.lock} L={Math.hypot(g.lock[0] - st.h[0], g.lock[1] - st.h[1]) * 1.5} />
  </g>; };
// splash where a blade enters on the catch
const Splash: React.FC<{ x: number; y: number; t: number; ph: number }> = ({ x, y, t, ph }) => { const q = fr(ph); if (q > 0.35) return null; const k = q / 0.35;
  return <g opacity={1 - k} fill="none" stroke="#D8E6F4" strokeWidth={4}>{[-1, 0, 1].map((i) => <path key={i} d={`M${x + i * 20} ${y} q ${i * 14} ${-40 * (1 - k) - 10} ${i * 30} ${-10}`} />)}<ellipse cx={x} cy={y + 4} rx={30 + 60 * k} ry={6 + 8 * k} /></g>; };

const SEATS: V2[] = [[165, 24], [-160, 24], [280, 24], [-280, 24], [225, -40], [-210, -40], [335, -40], [-100, -40]];
// the boat with Tom rowing + optional passengers (kids seated, drawn between the far gunwale and the near hull)
const RowBoat: React.FC<{ id: string; x: number; y: number; dir?: number; t: number; ph: number; rock?: number; kids?: number; teacher?: boolean; keys?: [number, any][]; look?: V2; k?: number }> =
  ({ id, x, y, dir = 1, t, ph, rock = 0, kids = 0, teacher, keys, look, k }) => { const g = boatGeo(x, y, dir);
  return <g transform={`rotate(${rock} ${x} ${y})`}>
    <Boat x={x} y={y} dir={dir} id={`${id}b`} back />
    {SEATS.slice(0, kids).map((q, i) => ({ q, i })).sort((a, b) => a.q[1] - b.q[1]).map(({ q, i }) => { const kx = x + dir * q[0], ks = KIDS_S[i] * 0.78, ky = y + q[1];
      return <Man key={i} id={`${id}k${i}`} x={kx} y={ky} s={ks} t={t + i * 13} flip={dir > 0} kit={KIDS[i]} keys={[[0, i % 2 ? "worried" : "alarm"]]} pose={SEAT(t + i * 9, { lean: 6, tilt: -4 })} tR={[60, -150]} tL={[50, -146]} look={[-6, -2]} ph={i} />; })}
    {teacher && <Man id={`${id}te`} x={x - dir * 330} y={y - 40} s={1.05} t={t} flip={dir > 0} kit={TEACHER} keys={[[0, "worried"]]} pose={SEAT(t, { lean: 8 })} tR={[70, -160]} tL={[60, -150]} look={[-6, 0]} />}
    <Rower id={`${id}r`} x={x} y={y} dir={dir} t={t} ph={ph} keys={keys} look={look} k={k} />
    <Boat x={x} y={y} dir={dir} id={`${id}f`} />
    <Splash x={g.lock[0] + dir * 150} y={y + 6} t={t} ph={ph} />
  </g>; };

// ========================= today: the hook =========================
const S1: React.FC<ShotP> = ({ t, u, d }) => { const strike = bAt(1, d), lit = sm(strike, strike + 0.12, u), hand: V2 = [700 - 40 * sm(0, strike, u) + 60 * sm(strike + 0.2, 0.9, u), 1020 - 40 * sm(0, strike, u)];
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#141A2A" />
    <g opacity={0.8}><RainW t={t} k={0.9} n={60} x0={-100} w={1300} y0={-200} h={2400} c="#6A7A98" /></g>
    {Array.from({ length: 16 }).map((_, i) => { const x = (i * 137) % 1080, y = ((t * (0.5 + (i % 5) * 0.2) + i * 233) % 1700); return <circle key={i} cx={x} cy={y} r={6 + (i % 3) * 3} fill="#A8B8D0" opacity={0.35} />; })}
    <Push t={t} u={u} z0={1.0} z1={1.1} cy={1060}>
      <rect x={-200} y={1240} width={1500} height={60} fill="#4A3A4E" stroke="#121416" strokeWidth={6} />
      <g transform="translate(470 920)"><StormLantern s={2.6} lit={lit} t={t * 0.2} id="l1" /></g>
      <ArmIn w={hand} a={200} c="#8A6446" k={6} /><HandAt w={hand} a={200} k={6} grip="pinch" />
      <g transform={`translate(${hand[0] - 36} ${hand[1] - 10})`}><Match k={sm(strike - 0.04, strike, u) * (1 - sm(strike + 0.25, strike + 0.4, u))} t={t * 0.5} a={160} /></g>
    </Push>
    <Line u={u} at={0.08} y={330} lines={["GRANDPA... WHY DO YOU LIGHT IT", "EVERY TIME IT RAINS?"]} who="KID" s={0.85} /></g>; };
const GX = 900, GS = 1.4;
const S2: React.FC<ShotP> = ({ t, u, d }) => { const turn = sm(bAt(2, d) - 0.1, bAt(2, d) + 0.1, u), sill = WIN.y + WIN.h;
  return <g><Cam u={u} t={t} k={[[0, 640, 1080, 1.35], [1, 660, 1070, 1.45]]} bg={<TodayRoom G={G} t={t} id="r2" />}>
      <g transform={`translate(${WIN.x + 170} ${sill - 2 - 122 * 1.25})`}><StormLantern s={1.25} lit={1} t={t * 0.2} id="l2" /></g>
      <Man id="gp2" x={GX} y={G} s={GS} t={t} flip kit={OLD_TOM} keys={[[0, "solemn"], [0.5 * d, "warm"]]} pose={inkStand(t, 0, { lean: 6 + 4 * turn, tilt: 4 })} tR={dr([34, -170], t, 0, 2)} look={[6 - 12 * turn, -4 + 4 * turn]} talk={tk(u, t, 0.3, 0.95)} />
      <Man id="kid2" x={380} y={G} s={1.1} t={t} kit={BOY} keys={[[0, "warm"]]} pose={inkStand(t, 1, { lean: 2 })} look={[6, -4]} ph={1} />
    </Cam><Line u={u} at={-1} out={0.8} y={330} lines={["GRANDPA... WHY DO YOU LIGHT IT", "EVERY TIME IT RAINS?"]} who="KID" s={0.85} /><Line u={u} at={0.87} y={330} lines={GP_LINE} who="GRANDPA" s={0.85} /></g>; };

// ========================= 1962: the flood =========================
const GP_LINE = ["BECAUSE ONCE... IT WAS THE", "ONLY LIGHT ON THE RIVER."];
const Cap1962: React.FC<{ u: number; gp?: number }> = ({ u, gp = 2 }) => <g><Line u={u} at={0.05} out={2} y={225} lines={["1962"]} c={SH.amberHi} s={0.9} />{gp > 0 && <Line u={u} at={-1} out={gp} y={360} lines={GP_LINE} who="GRANDPA" s={0.85} />}</g>;
const S3: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 280 + 330 * (1 - sm(0, bAt(1, d) + 0.2, u)), hit = pop(u, bAt(1, d));
  return <g><Cam u={u} t={t} k={[[0, 600, 900, 0.72], [1, 600, 1150, 0.8]]} jolt={0.4 * hit} bg={<g><StormSky id="s3" t={t} G={G} /><Hill id="s3h" G={G - 300} x={1500} t={t} /></g>}>
      <Bank id="s3b" G={G} x={-200} />
      <Water id="s3w" t={t * 2} y={wl} />
      {Array.from({ length: 4 }).map((_, i) => <path key={i} d={`M${-600 + i * 220} ${G - 300} v -190`} stroke="#3A2A1E" strokeWidth={14} transform={`rotate(${-8 * hit} ${-600 + i * 220} ${G - 300})`} />)}
      {/* the wave tongue spilling over the lip */}
      <path d={`M${560 - 700 * sm(0, 0.9, u)} ${G - 300} Q ${360 - 700 * sm(0, 0.9, u)} ${G - 340} ${200 - 800 * sm(0, 0.9, u)} ${G - 300}`} fill="none" stroke="#C8D8EA" strokeWidth={10} opacity={sm(0.1, 0.3, u)} />
      <WaterFront t={t * 2} y={wl + 40} o={0.6} />
      <RainW t={t} k={1.1} />
    </Cam><Cap1962 u={u} gp={2} /></g>; };
const S4: React.FC<ShotP> = ({ t, u, d }) => { const jump = sm(bAt(0.3, d), bAt(1, d), u), wl = G - 300 + 10, bx = 1060, by = wl + 20, tx = 760 + 330 * jump, ty = G - 312 + (by - 18 - (G - 312)) * jump - 160 * sn(Math.PI * jump);
  const tug = sm(0, bAt(0.25, d), u) * (1 - jump);
  return <g><Cam u={u} t={t} k={[[0, 900, 1150, 1.1], [1, 960, 1150, 1.14]]} jolt={0.5 * pop(u, bAt(1, d))} bg={<g><StormSky id="s4" t={t} G={G} /></g>}>
      <Bank id="s4b" G={G} x={0} />
      <Water id="s4w" t={t * 2} y={wl} />
      <Boat x={bx} y={by + 4 * sn(t * 0.08)} dir={1} id="s4bb" back />
      <Man id="tom4" x={tx} y={ty} s={1.3} t={t} kit={TOM} keys={[[0, "alarm"], [0.4 * d, "resolve"]]} pose={jump > 0.02 && jump < 0.98 ? { ...run(60 + 200 * jump, 1.3), lean: 18 } : { ...inkStand(t, 0, { lean: 14 + 10 * tug }), footR: [30, 0], footL: [-20, 0] }}
        tR={jump < 0.05 ? bt(tx, ty, 1.3, [848, G - 495 + 14 * tug]) : [86, -190]} gripR={jump < 0.05 ? "fist" : "open"} tL={jump < 0.05 ? bt(tx, ty, 1.3, [822, G - 488 + 14 * tug]) : [-50, -200]} gripL={jump < 0.05 ? "fist" : "open"} look={[6, 4]} />
      <path d={`M${860} ${G - 500} Q ${960} ${G - 330 + 60 * jump} ${bx - 300} ${by - 100}`} fill="none" stroke="#C8B080" strokeWidth={8} />
      <Boat x={bx} y={by + 4 * sn(t * 0.08)} dir={1} id="s4bf" />
      <WaterFront t={t * 2} y={wl} o={0.7} />
      <RainW t={t} k={1.1} />
    </Cam><Cap1962 u={u} gp={2} /></g>; };
const StreetFlood: React.FC<{ id: string; t: number; wl: number; dx?: number; lean?: number; fence?: number }> = ({ id, t, wl, dx = 0, lean = 0, fence = 0 }) => <g>
  <StormSky id={id} t={t} G={G} />
  <g transform={`translate(${-dx * 0.3} 0)`}>{Array.from({ length: 6 }).map((_, i) => <g key={i} transform={`translate(${-900 + i * 700} 0) scale(0.6) translate(0 ${G * 0.66})`}><House x={0} G={G} id={`${id}h${i}`} t={t} lamp={i % 2 === 0} /></g>)}</g>
  <Water id={`${id}w`} t={t * 2} y={wl} />
  <g transform={`translate(${-dx} 0)`}>
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${-800 + i * 140} ${G - 0.9 * M + fence * 0.9 * M * (i % 2 ? 1 : 0.6)} v ${-0.9 * M}`} stroke="#4A3A2A" strokeWidth={14} strokeLinecap="round" />)}
    <g transform={`rotate(${lean} 1300 ${G})`}><path d={`M1300 ${G} V ${G - 3.2 * M}`} stroke="#2A2A30" strokeWidth={18} /><path d={`M1300 ${G - 3.2 * M} h 70`} stroke="#2A2A30" strokeWidth={12} /><g transform={`translate(1370 ${G - 3.1 * M})`}><rect x={-26} y={0} width={52} height={40} fill="#FFE0A0" stroke="#121416" strokeWidth={4} /><Glow id={`${id}lp`} r={220} o={0.5} /></g></g>
  </g>
</g>;
const S5: React.FC<ShotP> = ({ t, u, d }) => { const fence = sm(bAt(0.2, d), bAt(0.6, d), u);
  return <g><Cam u={u} t={t} k={[[0, 600, 1080, 0.62], [1, 640, 1100, 0.66]]} bg={<StreetFlood id="s5" t={t} wl={G - 0.6 * M - 120 * sm(0, 1, u)} fence={fence} lean={-14 * sm(0.3, 1, u)} />}>
      <WaterFront t={t * 2} y={G - 0.6 * M - 120 * sm(0, 1, u) + 60} o={0.55} /><RainW t={t} k={1.2} x0={-1200} w={3500} />
    </Cam><Cap1962 u={u} gp={0.58} /></g>; };
const S6: React.FC<ShotP> = ({ t, u, d }) => { const wl = WL0 + 60, x = 300 + 520 * go2(0, 1, u, 0.1), ph = beatsIn(t);
  return <g><Cam u={u} t={t} k={[[0, 420, 1080, 0.95], [1, 760, 1080, 0.98]]} bg={<StreetFlood id="s6" t={t} wl={wl} dx={-200 * u} />}>
      <RowBoat id="b6" x={x} y={wl + 10} dir={1} t={t} ph={ph} rock={1.5 * sn(t * 0.09)} keys={[[0, "resolve"]]} />
      <WaterFront t={t * 2} y={wl + 10} o={0.75} />
      {/* near posts rushing past (blurred foreground) */}
      <g filter="url(#lb10)" opacity={0.7}>{Array.from({ length: 3 }).map((_, i) => { const px = ((2200 - u * 2600 + i * 900) % 2700) - 300; return <rect key={i} x={px} y={G - 260} width={34} height={700} fill="#0A0C12" />; })}</g>
      <RainW t={t} k={1.2} />
    </Cam></g>; };
// the cottage scene, shared by shots 7-13
const HouseSet: React.FC<{ id: string; t: number; wl: number; night?: number; dawn?: number }> = ({ id, t, wl, night = 0, dawn = 0 }) => <g>
  <StormSky id={id} t={t} G={G} k={1 - 0.6 * night} dawn={dawn} />
  {/* the school far downstream (left), low on the bank */}
  <g transform="translate(-1500 0) scale(0.55) translate(0 1230)"><School x={0} G={G} id={`${id}sc`} t={t} faces={0} /></g>
  <House x={HX} G={G} id={`${id}h`} t={t} dawn={dawn} />
  <Water id={`${id}w`} t={t * 2} y={wl} />
</g>;
// Rosie on the roof by the chimney (feet on the near slope)
const RS = 1.08, RX = HG.chim[0] - 178, RY = HG.ridge + 210, BRACE: V2 = [HG.chim[0] - 60, HG.ridge + 210 - 168 * 1.08];
const S7: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.35 * M, shout = sm(bAt(0, d), bAt(0.3, d), u), sw = 16 * sn(t * 0.09) + 8 * sn(t * 0.21);
  return <g><Cam u={u} t={t} k={[[0, 900, 860, 0.78], [1, 920, 800, 0.86]]} jolt={0.2} bg={<HouseSet id="s7" t={t} wl={wl} />}>
      <g transform={`translate(${HG.hook[0]} ${HG.hook[1]}) rotate(${sw})`}><StormLantern s={1.6} lit={0} id="l7" /></g>
      <Man id="ro7" x={RX} y={RY} s={RS} t={t} kit={ROSIE} keys={[[0, "alarm"]]} pose={{ ...inkStand(t, 0, { lean: 10 + 6 * shout, tilt: -6 }), footR: [30, 10], footL: [-26, -8] }} tR={bt(RX, RY, RS, dr(BRACE, t, 0, 1))} gripR="hold" tL={L2([20, -150], [80, -330], shout)} gripL="open" look={[6, 6]} talk={tk(u, t, 0, 0.6)} />
      <WaterFront t={t * 2} y={wl} o={0.7} /><RainW t={t} k={1.1} />
    </Cam><Line u={u} at={0.02} y={330} lines={["TOM!"]} who="ROSIE" s={1.3} /></g>; };
// Tom in the boat at the wall, standing, holding the gutter
const BX = 900;
const TomAtWall: React.FC<{ t: number; id: string; wl: number; reach?: number; look?: V2; keys?: [number, any][]; talk?: number; grip?: number; boatDx?: number; rot?: number; fall?: number }> =
  ({ t, id, wl, reach = 1, look = [6, -8], keys = [[0, "alarm"]], talk = 0, grip = 1, boatDx = 0, rot = 0, fall = 0 }) => { const bx = BX + boatDx, by = wl + 10, g = boatGeo(bx, by, 1), tx = bx - 60, ty = g.floor + 10;
  const gut: V2 = [tx + 120, HG.eave + 8];
  return <g>
    <g transform={`rotate(${rot} ${bx} ${by})`}><Boat x={bx} y={by} dir={1} id={`${id}bb`} back />
      <Man id={`${id}t`} x={tx} y={ty} s={1.3} t={t} kit={TOM} keys={keys} pose={fall > 0 ? { ...SEAT(t, { lean: -20 * fall + 10 }), footR: [96, -8], footL: [84, -10] } : { ...inkStand(t, 0, { lean: 4, tilt: -8 }), footR: [40, 0], footL: [-30, 0] }}
        tR={grip > 0.5 && fall === 0 ? L2([40, -170], bt(tx, ty, 1.3, gut), reach) : [80, -200 + 40 * fall]} gripR={grip > 0.5 && fall === 0 ? "fist" : "open"} tL={L2([20, -160], [60, -300], reach * 0.4)} gripL="open" look={look} talk={talk} />
      <Boat x={bx} y={by} dir={1} id={`${id}bf`} /></g>
  </g>; };
const S8: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.4 * M, bump = pop(u, bAt(0, d) + 0.02), reach = sm(0.1, 0.7, u);
  return <g><Cam u={u} t={t} k={[[0, 980, 860, 0.95], [1, 1000, 850, 1.0]]} jolt={0.6 * bump} bg={<HouseSet id="s8" t={t} wl={wl} />}>
      <Man id="ro8" x={RX} y={RY} s={RS} t={t} kit={ROSIE} keys={[[0, "alarm"]]} pose={{ ...KNEEL(t, 0, { lean: 20 }), footR: [40, 6], footL: [-30, -6] }} tR={L2([40, -140], [90, -200], reach)} gripR="open" look={[6, 8]} />
      <TomAtWall t={t} id="s8" wl={wl} reach={reach} boatDx={-30 * (1 - sm(0, 0.15, u))} />
      <WaterFront t={t * 2} y={wl} o={0.7} /><RainW t={t} k={1.1} />
    </Cam></g>; };

// ========================= the choice (breakdown) =========================
const S9: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.2 * M - 60 * u;
  return <g><Cam u={u} t={t} k={[[0, 800, 1100, 0.78], [1, 820, 1080, 0.84]]} bg={<g><StormSky id="s9" t={t} G={G} /></g>}>
      <School x={-60} G={G} id="s9s" t={t} inside={(wx, wy, ww) => wx < 300 ? null : <Man id="te9" x={wx + ww * 0.55} y={wy + 470} s={1.2} t={t} kit={TEACHER} keys={[[0, "alarm"]]} pose={inkStand(t, 0, { lean: 4 })} tR={[50, -390 + 30 * sn(t * 0.3)]} gripR="open" tL={[20, -230]} look={[6, -2]} />} />
      <Water id="s9w" t={t * 2} y={wl} />
      <WaterFront t={t * 2} y={wl} o={0.75} /><RainW t={t} k={1.1} />
    </Cam></g>; };
const S10: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.5 * M, look = sm(bAt(2, d) - 0.05, bAt(2, d) + 0.05, u) * (1 - sm(bAt(4, d) - 0.05, bAt(4, d) + 0.05, u));
  return <g><Cam u={u} t={t} k={[[0, 900, 760, 1.5], [1, 880, 760, 1.72]]} bg={<HouseSet id="s10" t={t} wl={wl} />}>
      <TomAtWall t={t} id="s10" wl={wl} look={L2([6, -8], [-8, 0], look)} keys={[[0, "worried"], [0.4 * d, "pain"]]} talk={tk(u, t, 0.15, 0.85)} />
      <WaterFront t={t * 2} y={wl} o={0.7} /><RainW t={t} k={1} />
    </Cam><Line u={u} at={0.15} y={330} lines={["I CAN'T...", "I CAN'T LEAVE YOU."]} who="TOM" s={0.95} /></g>; };
const S11: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.55 * M, set = sm(bAt(1, d), bAt(2.5, d), u);
  return <g><Cam u={u} t={t} k={[[0, RX + 90, RY - 300, 1.8], [1, RX + 80, RY - 320, 2.0]]} bg={<HouseSet id="s11" t={t} wl={wl} />}>
      <Man id="ro11" x={RX} y={RY} s={RS} t={t} kit={ROSIE} keys={[[0, "worried"], [0.5 * d, "resolve"]]} pose={{ ...inkStand(t, 0, { lean: 6, tilt: -4 + 6 * set }), footR: [30, 10], footL: [-26, -8] }} tR={bt(RX, RY, RS, dr(BRACE, t, 0, 1))} gripR="hold" tL={dr([-6, -128], t, 1, 2)} gripL="rest" look={L2([-8, 2], [6, 8], set)} />
      <RainW t={t} k={0.9} />
    </Cam></g>; };
// THE KICK: she sits on the eave edge (facing the boat), hands planted behind her; the boot goes onto the bow (wind-up beats 0-4),
// SHOVE on beat 4 = the drop: the leg straightens, the boat spins away into the current, Tom's grip rips off the gutter.
const S12: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.95 * M, kick = bAt(4, d), plant = sm(0.04, 0.32, u), coil = sm(0.4, kick, u), away = go2(kick, 1, u, 0.12);
  const dx = 26 * coil * (1 - sm(kick, kick + 0.05, u)) - 900 * away, sx = 1352, hipY = HG.eave - 24, fy = hipY + 109 * RS, bow = boatGeo(BX + dx, wl + 10, 1).bow;
  const onBow: V2 = bt(sx, fy, RS, [bow[0] + 6, bow[1] + 2], true), rest: V2 = [70, 34];
  const foot: V2 = L2(rest, onBow, plant);   // the boot rides the bow; the IK reach clamp straightens the leg as the boat leaves
  return <g><Cam u={u} t={t} k={[[0, 1200, 800, 1.35], [kick, 1210, 810, 1.45], [1, 1100, 860, 1.15]]} jolt={1.6 * pop(u, kick)} bg={<HouseSet id="s12" t={t} wl={wl} />}>
      <TomAtWall t={t} id="s12" wl={wl} boatDx={dx} rot={-14 * away} grip={u < kick ? 1 : 0} fall={sm(kick, kick + 0.1, u)} look={[6, -8]} keys={[[0, "pain"], [kick * d, "alarm"]]} />
      <Man id="ro12" x={sx} y={fy} s={RS} t={t} flip kit={ROSIE} keys={[[0, "resolve"], [kick * d, "pain"]]} pose={{ ...SEAT(t, { lean: -18 - 10 * coil + 8 * sm(kick, kick + 0.06, u), tilt: -6 }), footR: foot, footL: [58, 22] }}
        tR={bt(sx, fy, RS, [sx + 66, HG.eave - 18], true)} tL={bt(sx, fy, RS, [sx + 44, HG.eave - 16], true)} gripR="rest" gripL="rest" look={[6, 10]} talk={tk(u, t, kick, 1)} />
      <WaterFront t={t * 2} y={wl} o={0.7} /><RainW t={t} k={1.2} />
    </Cam><Flash k={0.25 * pop(u, kick)} /><Line u={u} at={kick} y={330} lines={["GO!", "THEY'RE CHILDREN!"]} who="ROSIE" s={1.15} /></g>; };
const S13: React.FC<ShotP> = ({ t, u, d }) => { const wl = WLK, unhook = sm(0, 0.25, u), strike = bAt(3, d), lit = sm(strike, strike + 0.08, u), lift = sm(strike + 0.05, 0.95, u);
  const lx = RX + 130, hookW: V2 = L2(HG.hook, [RX + 150, RY - 230 - 120 * lift], unhook);
  return <g><Cam u={u} t={t} k={[[0, RX + 60, RY - 260, 1.75], [1, RX + 60, RY - 320, 1.9]]} bg={<HouseSet id="s13" t={t} wl={wl} />}>
      <g transform={`translate(${hookW[0]} ${hookW[1]}) rotate(${6 * sn(t * 0.12)})`}><StormLantern s={1.3} lit={lit} t={t * 0.25} id="l13" /></g>
      <Man id="ro13" x={RX} y={RY} s={RS} t={t} kit={ROSIE} keys={[[0, "pain"], [0.6 * d, "resolve"]]} pose={{ ...inkStand(t, 0, { lean: 6 }), footR: [30, 10], footL: [-26, -8] }} tR={bt(RX, RY, RS, [hookW[0] + 4, hookW[1] - 4])} gripR="pinch"
        tL={u < strike ? bt(RX, RY, RS, [hookW[0] + 10, hookW[1] + 110]) : L2(bt(RX, RY, RS, [hookW[0] + 10, hookW[1] + 110]), [40, -150], sm(strike + 0.1, strike + 0.3, u))} gripL="pinch" look={[6, 2 - 8 * lift]} talk={tk(u, t, 0.55, 0.95)} />
      {u > strike - 0.2 && u < strike + 0.3 && <g transform={`translate(${hookW[0] + 40} ${hookW[1] + 110})`}><Match k={sm(strike - 0.05, strike - 0.02, u)} t={t * 0.5} a={-40} /></g>}
      <RainW t={t} k={0.9} />
    </Cam><Line u={u} at={0.55} y={330} lines={["FOLLOW THE", "LIGHT BACK!"]} who="ROSIE" /></g>; };

// ========================= the rescue (groove) =========================
const FarLight: React.FC<{ x: number; y: number; k?: number; t: number; id: string }> = ({ x, y, k = 1, t, id }) => <g transform={`translate(${x} ${y})`}><Glow id={id} r={80 + 6 * sn(t * 0.6)} o={0.9 * k} /><circle r={7} fill="#FFE8A8" opacity={k} /></g>;
const S14: React.FC<ShotP> = ({ t, u }) => { const wl = WL0, ph = beatsIn(t);
  return <g><Cam u={u} t={t} k={[[0, 540, 1100, 1.0], [1, 400, 1100, 1.05]]} bg={<g><StormSky id="s14" t={t} G={G} /><Water id="s14w" t={t * 2} y={wl} /><FarLight x={760} y={wl - 190} t={t} id="f14" k={0.8} /></g>}>
      <RowBoat id="b14" x={560 - 160 * u} y={wl + 10} dir={-1} t={t} ph={ph} rock={1.2 * sn(t * 0.1)} keys={[[0, "resolve"]]} look={[6, 0]} />
      <WaterFront t={t * 2} y={wl + 10} o={0.75} /><RainW t={t} k={1.1} />
    </Cam></g>; };
const SX0 = -40;
const S15: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 1.35 * M, land = bAt(1, d), x0 = SX0 + 6 * M * 0.56, w0 = 6 * M * 0.3, wy = G - 2.1 * M, bx = x0 + w0 / 2 + 330;
  const up = sm(land - 0.42, land - 0.22, u), arc = sm(land - 0.22, land, u), seat: V2 = [bx - 280, wl + 10 + 24], inWin: V2 = [x0 + w0 * 0.42, wy + 300 - 150 * up];
  const kp: V2 = L2(inWin, seat, arc), ky = kp[1] - 110 * sn(Math.PI * arc), landed = u >= land, out = arc > 0 && !landed;
  const kid = (y: number) => <Man id="kd15" x={kp[0]} y={y} s={KIDS_S[2] * 0.78} t={t} kit={KIDS[2]} keys={[[0, "alarm"]]} pose={arc > 0.5 ? SEAT(t, { lean: 8 }) : inkStand(t, 1, { lean: 4 })} tR={[46, -330]} tL={[-14, -322]} gripR="hold" gripL="hold" look={[6, 4]} />;
  return <g><Cam u={u} t={t} k={[[0, 1360, 1060, 0.95], [1, 1380, 1050, 1.0]]} bg={<g><StormSky id="s15" t={t} G={G} /><School x={SX0} G={G} id="s15s" t={t} faces={0.8} inside={(xx, yy, ww) => xx > SX0 + 400 ? <g>
          <Man id="te15" x={xx + ww * 0.62} y={yy + 440} s={1.2} t={t} flip kit={TEACHER} keys={[[0, "alarm"]]} pose={inkStand(t, 0, { lean: 14 })} tR={[60, -250 + 60 * up]} tL={[40, -240 + 60 * up]} gripR="hold" gripL="hold" look={[6, 4]} talk={tk(u, t, 0.05, 0.6)} />
          {!out && !landed && kid(ky)}</g> : null} /><Water id="s15w" t={t * 2} y={wl} /></g>}>
      <RowBoat id="b15" x={bx} y={wl + 10} dir={-1} t={t} ph={0.6} kids={landed ? 3 : 2} keys={[[0, "resolve"]]} look={[6, -6]} />
      {out && kid(ky)}
      <WaterFront t={t * 2} y={wl + 10} o={0.75} /><RainW t={t} k={1.1} />
    </Cam><Line u={u} at={0.05} y={330} lines={["ONE AT A TIME!"]} who="TEACHER" /></g>; };
const S16: React.FC<ShotP> = ({ t, u, d }) => { const catchU = bAt(1, d), slip = sm(0, catchU, u), held = u >= catchU, w: V2 = held ? [520 + 6 * sn(t * 0.2), 1080 - 80 * sm(catchU, 1, u)] : [520 + 60 * slip, 1000 + 200 * slip];
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#18263A" /><Water id="s16w" t={t * 2} y={1250} /><RainW t={t} k={0.9} x0={-200} w={1500} />
    <Push t={t} u={u} z0={1.02} z1={1.08} cy={1080}>
      <ArmIn w={w} a={-60} c={KIDS[1].wear!.c} k={4.5} /><HandAt w={w} a={-60} k={4.5} grip={held ? "hold" : "open"} part="back" />
      <ArmIn w={held ? [w[0] + 40, w[1] - 70] : [640, 760]} a={110} c={TOM.wear!.c} k={7} /><HandAt w={held ? [w[0] + 40, w[1] - 70] : [640, 760]} a={110} k={7} grip={held ? "fist" : "open"} />
      <HandAt w={w} a={-60} k={4.5} grip={held ? "hold" : "open"} part="front" />
    </Push><WaterFront t={t * 2} y={1300} o={0.7} /></g>; };
const S17: React.FC<ShotP> = ({ t, u, d }) => { const wl = WL0 + 40, ph = beatsIn(t) + 0.2;
  return <g><Cam u={u} t={t} k={[[0, 520, 1080, 1.15], [1, 470, 1080, 1.2]]} bg={<g><StormSky id="s17" t={t} G={G} /><Water id="s17w" t={t * 2} y={wl} /></g>}>
      <RowBoat id="b17" x={560 - 60 * u} y={wl + 24} dir={-1} t={t} ph={ph} kids={8} teacher rock={1.8 * sn(t * 0.08)} keys={[[0, "pain"]]} look={[6, 0]} k={0.8} />
      <WaterFront t={t * 2} y={wl + 24} o={0.75} /><RainW t={t} k={1.1} />
    </Cam></g>; };
// top-down: the boat (a hull shape), the trunk coming at them, the bow turns; thump on beat 0
const S18: React.FC<ShotP> = ({ t, u, d }) => { const hit = bAt(0, d) + 0.05, turn = sm(0, 0.4, u) * 18, tx = 900 - 800 * u, ty = 700 + 600 * u;
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#16283C" />
    {Array.from({ length: 40 }).map((_, i) => { const y = ((i * 97 + t * 3) % 2200) - 100; return <path key={i} d={`M${(i * 211) % 1200 - 60} ${y} q 40 -10 80 0`} fill="none" stroke="#4A6A8A" strokeWidth={4} opacity={0.4} />; })}
    <Push t={t} u={u} z0={1} z1={1.06} cy={960}>
      <g transform={`translate(${tx} ${ty}) rotate(${-35 + 20 * u})`}><rect x={-320} y={-46} width={640} height={92} rx={40} fill="#4A3424" stroke="#121416" strokeWidth={7} />{[-200, 0, 160].map((x, i) => <path key={i} d={`M${x} -40 v 80`} stroke="#2A1E14" strokeWidth={6} />)}<path d="M-300 -20 h -60 M300 10 h 70" stroke="#4A3424" strokeWidth={18} strokeLinecap="round" /></g>
      <g transform={`translate(540 1000) rotate(${-turn + 3 * pop(u, hit)})`}>
        <path d="M0 -330 Q 150 -200 150 60 Q 140 280 0 330 Q -140 280 -150 60 Q -150 -200 0 -330 Z" fill="#8A5A34" stroke="#121416" strokeWidth={7} />
        <path d="M0 -290 Q 115 -180 115 60 Q 105 250 0 290 Q -105 250 -115 60 Q -115 -180 0 -290 Z" fill="#5A3A22" />
        {[-140, -20, 100, 200].map((y, i) => <rect key={i} x={-112} y={y} width={224} height={22} fill="#9A6A3E" stroke="#121416" strokeWidth={3} />)}
        {[[-60, -100], [50, -90], [-55, 20], [55, 30], [-50, 140], [55, 150], [0, -200], [0, 230]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={34} fill={KIDS[i].wear!.hat ? KIDS[i].wear!.hatC : KIDS[i].hairC} stroke="#121416" strokeWidth={4} /></g>)}
        {[1, -1].map((sd) => <path key={sd} d={`M${sd * 110} 60 L ${sd * (480 - 60 * sn(t * 0.3))} ${60 + 120 * sn(t * 0.3)}`} stroke="#C8A070" strokeWidth={14} strokeLinecap="round" />)}
      </g>
    </Push><Flash k={0.12 * pop(u, hit)} /><RainW t={t} k={0.7} x0={-200} w={1500} /></g>; };
const S19: React.FC<ShotP> = ({ t, u, d }) => { const wl = G - 120, lift = sm(0, bAt(0.6, d), u);
  return <g><Cam u={u} t={t} k={[[0, 660, 1100, 0.85], [1, 680, 1080, 0.9]]} bg={<g><StormSky id="s19" t={t} G={G} /><Water id="s19w" t={t * 2} y={wl} /><Hill id="s19h" G={G} x={200} t={t} /></g>}>
      {[0, 1, 2].map((i) => { const vx = 240 + i * 170, vy = G - 160 - i * 70; return <Man key={i} id={`v19${i}`} x={vx} y={vy} s={1.25} t={t} flip kit={VILLAGER} keys={[[0, "resolve"]]} pose={inkStand(t, i, { lean: 10 })} tR={[78, -230]} gripR="fist" hold={<Torch t={t} ph={i} s={0.9} />} look={[6, 4]} ph={i} />; })}
      <Man id="kd19" x={130 + 60 * lift} y={G - 90 - 60 * lift} s={0.86} t={t} kit={KIDS[0]} keys={[[0, "worried"]]} pose={inkStand(t, 0, { lean: 4 })} look={[-6, 0]} />
      <RowBoat id="b19" x={-60} y={wl + 10} dir={-1} t={t} ph={0.7} kids={5} teacher keys={[[0, "exhausted"]]} />
      <RainW t={t} k={1.1} />
    </Cam></g>; };
const S20: React.FC<ShotP> = ({ t, u, d }) => { const wl = WL0, spot = sm(0, bAt(0.4, d), u), ph = u > bAt(2, d) ? beatsIn(t) - 2 : 0.6;
  return <g><Cam u={u} t={t} k={[[0, 560, 1060, 1.2], [1, 620, 1040, 1.3]]} bg={<g><StormSky id="s20" t={t} G={G} /><Water id="s20w" t={t * 2} y={wl} /><FarLight x={900} y={wl - 170} t={t} id="f20" k={0.6 + 0.4 * spot} /></g>}>
      <RowBoat id="b20" x={500} y={wl + 10} dir={1} t={t} ph={ph} keys={[[0, "exhausted"], [0.3 * d, "resolve"]]} look={L2([-6, 0], [-8, -4], spot)} />
      <WaterFront t={t * 2} y={wl + 10} o={0.75} /><RainW t={t} k={1.1} />
    </Cam></g>; };

// ========================= the light goes out =========================
const NightSet: React.FC<{ id: string; t: number; wl: number; lit: number }> = ({ id, t, wl, lit }) => <g>
  <rect x={-1500} y={-1500} width={5000} height={5000} fill="#05080F" />
  <g opacity={0.35 + 0.4 * lit}><House x={HX} G={G} id={`${id}h`} t={t} /></g>
  <Water id={`${id}w`} t={t * 2} y={wl} dark={0.9} />
</g>;
const S21: React.FC<ShotP> = ({ t, u, d }) => { const gust = pop(u, bAt(1, d)), shake = 4 * sn(t * 0.9) + 10 * gust * sn(t * 2), wl = WLE;
  const cy = HG.chim[1] + 40, rx = HG.chim[0] - 110, ry = HG.ridge + 120;
  return <g><Cam u={u} t={t} k={[[0, HG.chim[0] - 80, HG.ridge - 40, 1.6], [1, HG.chim[0] - 90, HG.ridge - 60, 1.75]]} bg={<NightSet id="s21" t={t} wl={wl} lit={1} />}>
      <Man id="ro21" x={rx} y={ry} s={RS} t={t} kit={ROSIE} keys={[[0, "worried"]]} pose={{ ...KNEEL(t, 0, { lean: -6, tilt: -8 }), footR: [50, 8], footL: [-30, -4] }} tR={[96, -190 + shake]} gripR="pinch" hold={<g transform={`rotate(${shake})`}><StormLantern s={0.9} lit={1} t={t * 0.4} id="l21" /></g>} tL={bt(rx, ry, RS, [HG.chim[0] - 60, cy])} gripL="fist" look={[6, -2]} />
      <WaterFront t={t * 2} y={wl} o={0.75} /><RainW t={t} k={1.3} />
    </Cam></g>; };
const S22: React.FC<ShotP> = ({ t, u, d }) => { const out = bAt(1, d), f = u < out ? 1 - 0.55 * sm(0, out, u) * (0.6 + 0.4 * Math.abs(sn(t * 0.9))) : 0, blk = sm(out, out + 0.08, u);
  return <g><rect x={-200} y={-200} width={1500} height={2400} fill="#06090F" />
    <Push t={t} u={u} z0={1.05} z1={1.12} cy={1000}><g transform={`translate(540 760) rotate(${6 * sn(t * 0.7)})`}><StormLantern s={3.4} lit={f} t={t * 0.6} id="l22" soot={blk} /></g>
      {blk > 0 && <path d={`M540 ${1000 - 40 * blk} q ${20 * sn(t * 0.1)} -80 ${-10} -200`} fill="none" stroke="#8A8A90" strokeWidth={6} opacity={0.5 * blk * (1 - sm(0.8, 1, u))} />}</Push>
    <rect x={-200} y={-200} width={1500} height={2400} fill="#000" opacity={0.85 * blk} /></g>; };
const S23: React.FC<ShotP> = ({ t, u }) => { const wl = WL0, k = 0.35;
  return <g><Cam u={u} t={t} k={[[0, 520, 1080, 1.25], [1, 540, 1060, 1.32]]} bg={<g><rect x={-1500} y={-1500} width={5000} height={5000} fill="#04060C" /><Water id="s23w" t={t * 2} y={wl} dark={0.6} /></g>}>
      <g><RowBoat id="b23" x={520} y={wl + 10} dir={1} t={t} ph={0.55} rock={3 * sn(t * 0.05)} keys={[[0, "alarm"]]} look={[6 * sn(t * 0.03), -2]} /></g>
      <WaterFront t={t * 2} y={wl + 10} o={0.85} /><rect x={-2000} y={-2000} width={6000} height={6000} fill="#02040A" opacity={0.5 - k * 0.3} /><RainW t={t} k={0.6} />
    </Cam></g>; };
const Kids: React.FC<{ t: number; shout: number; id: string; x: number; y: number; dawn?: number }> = ({ t, shout, id, x, y, dawn = 0 }) => <g>{KIDS.map((kit, i) => { const back = i % 2 === 1, kx = x + Math.floor(i / 2) * 210 + (back ? 105 : 0), ky = y - (back ? 90 : 0), s = KIDS_S[i] * 1.15;
  return <Man key={i} id={`${id}${i}`} x={kx} y={ky} s={s} t={t + i * 11} kit={kit} keys={[[0, dawn ? "warm" : "resolve"]]} pose={inkStand(t + i * 9, i, { lean: -4 - 6 * shout })} tR={dawn ? [70, -340 + 30 * sn(t * 0.3 + i)] : L2([30, -150], [74, -350], shout)} tL={dawn ? [30, -150] : L2([14, -144], [-40, -340], shout)} gripR="open" gripL="open" look={[6, -6]} talk={shout} ph={i} />; })}</g>;
const S24: React.FC<ShotP> = ({ t, u, d }) => { const sh = sm(bAt(1, d) - 0.12, bAt(1, d), u) * (1 - sm(0.8, 1, u));
  return <g><Cam u={u} t={t} k={[[0, 600, 1100, 0.92], [1, 620, 1090, 0.98]]} bg={<g><rect x={-1500} y={-1500} width={5000} height={5000} fill="#070B14" /><g opacity={0.55}><Hill id="s24h" G={G} x={-200} t={t} /></g></g>}>
      {[0, 1].map((i) => <g key={i} transform={`translate(${200 + i * 700} ${G - 520 - i * 40})`}><Glow id={`t24${i}`} r={300} c="#FF9A3A" o={0.45} /></g>)}
      <Kids t={t} shout={sh} id="k24" x={180} y={G - 60} />
      <RainW t={t} k={0.7} />
    </Cam><Line u={u} at={bAt(1, d) - 0.05} out={0.95} y={330} lines={["ROSIE!"]} who="CHILDREN" s={1.2} /></g>; };
const S25: React.FC<ShotP> = ({ t, u, d }) => { const wl = WL0;
  return <g><Cam u={u} t={t} k={[[0, 460, 1000, 1.9], [1, 470, 990, 2.05]]} bg={<g><rect x={-1500} y={-1500} width={5000} height={5000} fill="#04060C" /><Water id="s25w" t={t * 2} y={wl} dark={0.6} /></g>}>
      <g><RowBoat id="b25" x={520} y={wl + 10} dir={1} t={t} ph={0.55} rock={2 * sn(t * 0.05)} keys={[[0, "worried"], [0.3 * d, "alarm"]]} look={[-8, -4]} /></g>
      <WaterFront t={t * 2} y={wl + 10} o={0.8} />
    </Cam><Line u={u} at={bAt(1, d) - 0.05} y={330} lines={["ROSIE!!"]} who="CHILDREN" s={1.45} /></g>; };
const S26: React.FC<ShotP> = ({ t, u }) => <g><rect x={-200} y={-200} width={1500} height={2400} fill="#020306" />
  <Water id="s26w" t={t * 3} y={1240} dark={0.35} light="#1A2638" />
  <Line u={u} at={0.15} y={900} lines={["HERE!"]} who="ROSIE" s={0.75} c="#C8D2E4" /></g>;

// ========================= slam, dawn =========================
const S27: React.FC<ShotP> = ({ t, u }) => { const wl = WL0, x = 200 + 760 * go2(0, 1, u, 0.05), ph = beatsIn(t);
  return <g><Cam u={u} t={t} k={[[0, 380, 1080, 1.05], [1, 860, 1080, 1.1]]} jolt={1.0 * pop(u, 0)} bg={<g><rect x={-1500} y={-1500} width={5000} height={5000} fill="#0A1020" /><Water id="s27w" t={t * 2} y={wl} dark={0.8} /></g>}>
      <RowBoat id="b27" x={x} y={wl + 10} dir={1} t={t} ph={ph} rock={1.5 * sn(t * 0.12)} keys={[[0, "resolve"]]} look={[-6, -2]} />
      <WaterFront t={t * 2} y={wl + 10} o={0.8} />
    </Cam></g>; };
const DawnSet: React.FC<{ id: string; t: number; wl: number; k?: number }> = ({ id, t, wl, k = 1 }) => <g><StormSky id={id} t={t * 0.3} G={G} k={0.6} dawn={k} /><House x={HX} G={G} id={`${id}h`} t={t} dawn={k} /><Water id={`${id}w`} t={t} y={wl} light="#8A8AA0" /></g>;
const S28: React.FC<ShotP> = ({ t, u, d }) => { const wl = WLE + 30, rx = HG.chim[0] - 100, ry = HG.ridge + 110;
  return <g><Cam u={u} t={t} k={[[0, HG.chim[0] - 60, HG.ridge - 20, 1.25], [1, HG.chim[0] - 70, HG.ridge - 40, 1.45]]} bg={<DawnSet id="s28" t={t} wl={wl} k={sm(0, 0.6, u)} />}>
      <Man id="ro28" x={rx} y={ry} s={RS} t={t * 0.5} kit={ROSIE} keys={[[0, "calm"]]} pose={{ ...SEAT(t * 0.5, { lean: -16, tilt: 14 }), footR: [96, 10], footL: [84, 4] }} tR={[50, -190]} tL={[40, -180]} gripR="hold" hold={<g transform="translate(-10 -20)"><StormLantern s={0.8} lit={0} id="l28" soot={1} /></g>} blink={1} look={[4, 4]} />
      <WaterFront t={t} y={wl} o={0.55} />
    </Cam></g>; };
const S29: React.FC<ShotP> = ({ t, u, d }) => { const wl = WLE + 30, rx = HG.chim[0] - 100, ry = HG.ridge + 110, climb = sm(0, 0.35, u), wrap = sm(0.3, 0.55, u), open = sm(bAt(1, d) - 0.05, bAt(1, d) + 0.05, u);
  const tx = rx + 270, ty = ry + 300 * (1 - climb);
  return <g><Cam u={u} t={t} k={[[0, rx + 120, ry - 220, 1.6], [1, rx + 110, ry - 250, 1.8]]} bg={<DawnSet id="s29" t={t} wl={wl} />}>
      <Man id="ro29" x={rx} y={ry} s={RS} t={t * 0.5} kit={ROSIE} keys={[[0, "calm"], [0.45 * d, "warm"]]} pose={{ ...SEAT(t * 0.5, { lean: -16 + 6 * open, tilt: 14 - 8 * open }), footR: [96, 10], footL: [84, 4] }} tR={[50, -190]} tL={[40, -180]} gripR="hold" hold={<g transform="translate(-10 -20)"><StormLantern s={0.8} lit={0} id="l29" soot={1} /></g>} blink={1 - open} look={[8, -2]} talk={tk(u, t, 0.4, 0.62)} />
      <Man id="tm29" x={tx} y={ty} s={1.3} t={t} flip kit={TOM} keys={[[0, "exhausted"], [0.5 * d, "moved"]]} pose={climb < 1 ? { ...walk(80 * climb, 1.3), lean: 20 } : KNEEL(t, 0, { lean: 18 })} tR={L2([40, -200], bt(tx, ty, 1.3, [rx + 40, ry - 200], true), wrap)} tL={L2([20, -160], bt(tx, ty, 1.3, [rx + 70, ry - 120], true), wrap)} gripR="open" gripL="open" look={[6, 4]} talk={tk(u, t, 0.7, 0.95)} />
    </Cam><Line u={u} at={0.31} out={0.64} y={330} lines={["YOU FOUND IT."]} who="ROSIE" /><Line u={u} at={0.7} y={330} lines={["I FOUND YOU."]} who="TOM" /></g>; };
const S30: React.FC<ShotP> = ({ t, u }) => <g><Cam u={u} t={t} k={[[0, 420, 1180, 0.78], [1, 440, 1170, 0.82]]} bg={<g><StormSky id="s30" t={t * 0.3} G={G} k={0.4} dawn={1} /><Water id="s30w" t={t} y={G - 20} light="#9A9AB0" /><Hill id="s30h" G={G} x={-500} t={t} dawn={1} /></g>}>
    <Kids t={t} shout={0} id="k30" x={-260} y={G - 330} dawn={1} />
    <g transform={`translate(1050 ${G * 0.45}) scale(0.55)`}><House x={0} G={G} id="s30hh" t={t} dawn={1} /></g>
  </Cam></g>;

// ========================= today =========================
const S31: React.FC<ShotP> = ({ t, u, d }) => <g><Cam u={u} t={t} k={[[0, 520, 1060, 1.6], [1, 530, 1050, 1.7]]} bg={<TodayRoom G={G} t={t} id="r31" />}>
    <g transform={`translate(${WIN.x + 170} ${WIN.y + WIN.h - 2 - 122 * 1.25})`}><StormLantern s={1.25} lit={1} t={t * 0.2} id="l31" /></g>
    <Man id="kid31" x={430} y={G} s={1.1} t={t} kit={BOY} keys={[[0, "worried"]]} pose={inkStand(t, 1, { lean: 4 })} look={[6, -6]} talk={tk(u, t, 0.1, 0.6)} ph={1} />
  </Cam><Line u={u} at={0.1} y={330} lines={["WHERE IS SHE NOW?"]} who="KID" /></g>;
const S32: React.FC<ShotP> = ({ t, u, d }) => { const pt = sm(0.05, 0.3, u), far = sm(bAt(4, d) - 0.04, bAt(4, d) + 0.04, u);
  return <g><Cam u={u} t={t} k={[[0, 700, 1000, 1.25], [1, 760, 900, 1.4]]} bg={<TodayRoom G={G} t={t} id="r32" far={far} />}>
      <g transform={`translate(${WIN.x + 170} ${WIN.y + WIN.h - 2 - 122 * 1.25})`}><StormLantern s={1.25} lit={1} t={t * 0.2} id="l32" /></g>
      <Man id="gp32" x={GX + 40} y={G} s={GS} t={t} flip kit={OLD_TOM} keys={[[0, "warm"], [0.75 * d, "moved"]]} pose={inkStand(t, 0, { lean: 4 })} tR={L2([34, -170], [150, -330], pt)} gripR={pt > 0.5 ? "point" : "rest"} look={[6, -6]} talk={tk(u, t, 0.15, 0.6)} />
      <Man id="kid32" x={470} y={G} s={1.1} t={t} kit={BOY} keys={[[0, "worried"], [0.8 * d, "warm"]]} pose={inkStand(t, 1, { lean: 2 })} look={[6, -8]} ph={1} />
    </Cam><Line u={u} at={0.15} y={330} lines={["EVERY STORM...", "SHE LIGHTS ONE BACK."]} who="GRANDPA" /></g>; };
const S33: React.FC<ShotP> = ({ t, u }) => <g><rect x={-200} y={-200} width={1500} height={2400} fill="#0A1020" />
  <Push t={t} u={u} z0={1} z1={1.12} cy={1000}>
    <Water id="s33w" t={t} y={1150} />
    <path d="M-200 1150 Q 300 1110 700 1130 T 1300 1120 V 1160 H -200 Z" fill="#0E1622" />
    <g transform="translate(820 1040)"><path d="M-70 70 V -10 L 0 -60 L 70 -10 V 70 Z" fill="#141C28" /><rect x={-18} y={0} width={36} height={34} fill="#FFC870" /><Glow id="s33f" r={170} o={0.85} /></g>
    <path d="M820 1170 V 1500" stroke="#FFC870" strokeWidth={8} opacity={0.3} strokeDasharray="12 18" />
    <g transform="translate(260 1160)"><StormLantern s={2.0} lit={1} t={t * 0.2} id="l33" /></g>
    <path d="M260 1420 V 1800" stroke="#FFC870" strokeWidth={10} opacity={0.3} strokeDasharray="12 18" />
  </Push><RainW t={t} k={0.5} x0={-200} w={1500} />
  <Line u={u} at={0.15} y={330} lines={["BE SOMEONE'S LIGHT."]} who="GRANDPA" c={SH.amberHi} s={1.05} /></g>;

export const LANTERN_SHOTS: React.FC<ShotP>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33];
export const LANTERN_LINES = ["KID: why do you light it every time it rains?", "GRANDPA: the only light on the river", "(1962: the river bursts)", "(Tom jumps into the boat)", "(the street under water)", "(rowing)",
  "ROSIE: TOM!", "(the boat at the wall)", "(the school downstream)", "TOM: I can't leave you", "(Rosie sees the school)", "ROSIE: GO! THEY'RE CHILDREN! (the kick = the drop)", "ROSIE: follow the light back",
  "(rowing downstream)", "TEACHER: one at a time", "(the catch)", "(the full boat)", "(the trunk)", "(the church hill)", "(he finds the light)", "(the gust)", "(the light goes out)", "(alone in the dark)",
  "CHILDREN: ROSIE!", "CHILDREN: ROSIE!!", "ROSIE: HERE! (the gap)", "(the slam: rowing to her voice)", "(dawn)", "ROSIE: you found it / TOM: I found you", "(the children waving)",
  "KID: where is she now?", "GRANDPA: every storm she lights one back", "GRANDPA: be someone's light"];
const LT = LIGHTS;
const LANTERN_LIGHT: (Light | null)[] = [LT.lamp, LT.lamp, LT.moon, LT.moon, LT.moon, LT.moon, LT.moon, LT.moon, LT.moon, LT.moon, LT.moon, LT.moon, LT.lampR,
  LT.moon, LT.lamp, null, LT.moon, null, LT.fire, LT.moon, LT.lampR, null, null, LT.fire, null, null, LT.moon, LT.street, LT.street, LT.street, LT.lampR, LT.lampR, null];
const WHIP = new Set([2, 3, 5, 11, 13, 17, 26]);
// beat pulse: kicks on the bar's strong beat in the groove; none in the breakdown or in the dark
export const pulseAt = (i: number, t: number) => { if ((i >= 8 && i <= 11) || (i >= 20 && i <= 25)) return 0; const g = STARTS[i] + t / FPS, b = g / BEAT, q = fr(b);
  return (Math.floor(b) % 4 === 1 ? 0.016 : 0.006) * Math.exp(-q * 7); };
export const LanternSvg: React.FC<{ i: number; t: number; d: number }> = ({ i, t, d }) => { const S = LANTERN_SHOTS[i];
  return <PulseCtx.Provider value={pulseAt(i, t)}><LightCtx.Provider value={LANTERN_LIGHT[i] ?? null}><svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><WDefs />
    <defs>{[10, 14, 20, 28].map((b) => <filter key={b} id={`lb${b}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={b} /></filter>)}</defs>
    <WhipBlur id={`lw${i}`} t={t} on={WHIP.has(i)} amount={14}><S t={t} d={d} u={cl(t / d)} /></WhipBlur>
    <FilmFinish id={`lf${i}`} frame={Math.round(STARTS[i] * FPS + t)} vignette={0.4} grain={0.045} top={0.18} /></svg></LightCtx.Provider></PulseCtx.Provider>; };
export { DUR_S, STARTS, UNITS };
