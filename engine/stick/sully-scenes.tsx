// Short #26 composed scenes (used by the shots and the prop sheet): both pilots at work in the cockpit, the seated cabin rows
// (calm -> worried -> braced), and the wing evacuation on the river.
import React from "react";
import type { Pose } from "./char";
import type { Kit } from "./char";
import { ST } from "./benz";
import { blend, feel, gait, stand } from "./motion";
import { CAPTAIN, COPILOT, PAX } from "./sully-cast";
import { Ankles, CockpitBack, CockpitFront, CPX, FlatWing, LifeJacket, QRH, wingPt } from "./sully-kit2";
import { CabinShell, E, rowS, SeatBack, SeatLap, Seated, seatXw, VX, VY } from "./sully-cabin";
import { River, RiverFront, Skyline, WinterSky, Jet } from "./sully-kit";

type PP = Partial<Pose>;
const sn = Math.sin;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const CAP_H: Kit = { ...CAPTAIN, hat: "headset" };
export const COP_H: Kit = { ...COPILOT, hat: "headset" };

// ---------- both pilots. reach = co-pilot's near hand up to the overhead panel (0..1); flip = QRH page turn; talkC = captain speaking
export const Pilots: React.FC<{ t: number; id: string; reach?: number; flip?: number; talkC?: number; talkF?: number; exC: ReturnType<typeof feel>; exF: ReturnType<typeof feel>;
  lookC?: number; lookF?: number; dim?: number; warn?: number }> = ({ t, id, reach = 0, flip = 0, talkC = 0, talkF = 0, exC, exF, lookC = -3, lookF = 4, dim = 0, warn = 1 }) => {
  const F = (tt: number): PP => ({ ...stand(tt, 0.3, { armL: [64, 56], armR: [lerp(20, -150, reach), lerp(30, -26, reach)] }), tilt: -3 * reach });
  const C = (tt: number): PP => ({ ...stand(tt + 9, 0.25, { armL: [34, 44], armR: [-14, 10] }), tilt: 2 * sn(tt * 0.03) });
  return <g>
    <CockpitBack id={id} t={t} warn={warn} dim={dim} />
    {ST({ t, x: CPX[0], y: 2110, s: 2.05, id: `${id}f`, kit: COP_H, ...exF, look: lookF, talk: talkF, pose: F(t), motion: F, gr: reach > 0.5 ? "point" : "open", gl: "hold",
      holdL: <g transform="translate(12 -6) scale(0.42)"><QRH flip={flip} /></g>, holdLAt: "hand" })}
    {ST({ t, x: CPX[1], y: 2110, s: 2.05, id: `${id}c`, kit: CAP_H, flip: true, ...exC, look: lookC, talk: talkC, pose: C(t), motion: C, gr: "fist", gl: "fist" })}
    <CockpitFront t={t} warn={warn} dim={dim} />
  </g>;
};

// ---------- the cabin rows (rebuilt 2026-12-24 for realism, see sully-cabin.tsx): four rows at a real seat pitch, everyone SEATED.
// Each seat: a kit index or -1 (empty). brace 0..1, ex(i) = expression timeline. Row 0 is nearest the camera.
const SEATS = [[-1, 2, 0, 3, 5, -1], [4, 1, 0, 2, 5, 3], [3, 5, 1, 4, 0, 2], [0, 4, 2, 1, 3, 5]];
export const legC = (k: Kit) => (k.dress ?? k.pants ?? "#3A3A44");
export const Cabin: React.FC<{ t: number; id: string; brace?: number; dim?: number; ex: (i: number) => ReturnType<typeof feel>; look?: (i: number) => number;
  fx?: (i: number) => string[] | undefined; empty?: boolean; water?: number; extra?: React.ReactNode }> = ({ t, id, brace = 0, dim = 0, ex, look = () => 0, fx = () => undefined, empty, water = 0, extra }) => {
  // seated upper body: breathing, small weight shifts, hands resting on the lap / armrests; brace = two real positions, each person
  // a beat apart (they react to the call one after another), sprung into place, then trembling
  const P = (i: number) => (tt: number): PP => {
    const b0 = Math.min(1, Math.max(0, brace * 1.25 - (i % 5) * 0.05)), b = b0 * b0 * (3 - 2 * b0), ph = i * 7.3;
    const breathe = 1.2 * sn(tt * 0.07 + ph), shake = b * 1.4 * sn(tt * 0.9 + i);
    const base = { ...stand(tt + ph, 0.35, {}), hipY: breathe * 0.6, tilt: 1.5 * sn(tt * 0.031 + ph) + shake, lean: 0, legL: [0, 0] as [number, number], legR: [0, 0] as [number, number] };
    const fid = 4 * Math.max(0, sn(tt * 0.023 + ph)) ** 6;              // now and then a hand shifts on the lap
    const lap: { hR: [number, number]; hL: [number, number]; hk: number } = { hR: [-52 - fid, 192 - fid], hL: [52, 194], hk: 1 - b };
    // brace 1: hands clasped on top of the head (hands travel from the lap up to the crown), head and shoulders drop
    if ((i + 1) % 2 === 0) return { ...base, hR: [lerp(-52, -34, b), lerp(192, -78, b)], hL: [lerp(52, 30, b), lerp(194, -80, b)], hk: 1, armL: [160, 150], armR: [-160, -150], hipY: base.hipY - 22 * b, tilt: base.tilt + 5 * b, sy: 1 - 0.08 * b };
    // the other brace: folded forward over the knees, arms wrapped round the legs (hands move from the lap down to the shins)
    return { ...base, hR: [lerp(-52, -60, b), lerp(192, 250, b)], hL: [lerp(52, 60, b), lerp(194, 252, b)], hk: 1, armL: [26, 8], armR: [-26, -8],
      hipY: base.hipY - 40 * b, tilt: base.tilt - 4 * b, sy: 1 - 0.14 * b };
  };
  return <g>
    <CabinShell t={t} dim={dim} water={water} />
    {extra}
    {[3, 2, 1, 0].map((ri) => { const s = rowS(ri), fy = VY + E * s;
      return <g key={ri}>{SEATS[ri].map((k, j) => { const x = VX + seatXw(j) * s, i = ri * 6 + j;
        if (x < -200 * s || x > 1080 + 200 * s) return null;
        if (empty || k < 0) return <g key={j} transform={`translate(${x} ${fy}) scale(${s})`}><SeatBack dim={dim} /><SeatLap dim={dim} leg={null} /></g>;
        return <Seated key={j} t={t} id={`${id}${ri}${j}`} x={x} y={fy} s={s} kit={PAX[k]} pose={P(i)} ex={ex(i)} look={look(i)} fx={fx(i)} dim={dim} brace={brace} ph={i * 1.7}
          gr={brace > 0.4 ? "open" : "rest"} gl={brace > 0.4 ? "open" : "rest"} />; })}</g>; })}
  </g>;
};

// ---------- the wing evacuation: the jet floating side-on, the near wing flat on the water toward us, people in life jackets
// standing on it in a line (feet in the water), shivering, holding on to each other.
export const WING_PEOPLE = [{ u: 0.12, k: 2 }, { u: 0.27, k: 0 }, { u: 0.42, k: 1 }, { u: 0.57, k: 4 }, { u: 0.72, k: 3 }];
export const WingEvac: React.FC<{ t: number; id: string; out?: (i: number) => number; ex?: (i: number) => ReturnType<typeof feel>; extra?: React.ReactNode }> = ({ t, id, out = () => 1, ex, extra }) => {
  const bob = 3 * sn(t * 0.06);
  return <g>
    <WinterSky id={id} />
    <Skyline y={1080} s={0.75} c="#9AA6B2" win={0.3} seed={6} />
    <River id={id} y={1080} t={t} />
    <g transform={`translate(700 ${1176 + bob})`}><Jet s={1.25} t={t} doors={1} id={`${id}j`} noWing /></g>
    {extra}
    <RiverFront y={1232 + bob} t={t} amp={7} h={60} />
    <g transform={`translate(0 ${bob})`}><FlatWing t={t} /></g>
    {WING_PEOPLE.map((p, i) => { const k = out(i); if (k <= 0) return null; const uu = lerp(0.02, p.u, k), [x, y] = wingPt(uu, 0.48), s = lerp(0.5, 0.92, uu), kit = PAX[p.k];
      // walking out along the wet wing: careful short steps (feet planted, distance-driven), arms a little out for balance; on arrival
      // the walk settles into a shivering stand, arms hugging the body
      const [x0, y0] = wingPt(0.02, 0.48), walked = Math.hypot(x - x0, y - y0) / s, arrive = Math.min(1, Math.max(0, (k - 0.9) / 0.1));
      const shiver = (tt: number): PP => ({ ...stand(tt + i * 11, 0.45, i % 2 ? { armL: [40, 96], armR: [-24, 70] } : { armL: [30, 80], armR: [-40, -30] }), tilt: 2 * sn(tt * 0.9 + i) });
      const H = (tt: number): PP => arrive >= 1 ? shiver(tt) : blend({ ...gait(walked, { step: 62, lift: 12, arms: 0.5 }), armL: [34, 40], armR: [-34, -40], lean: 3 }, shiver(tt), arrive * arrive * (3 - 2 * arrive));
      return <g key={i} opacity={Math.min(1, k * 3)}>
        {ST({ t, x, y: y + bob, s, id: `${id}p${i}`, kit, flip: k < 1, ...(ex ? ex(i) : feel(t, [[-1e3, i % 2 ? "scared" : "worried"]])), look: i % 2 ? 3 : -2, pose: H(t), motion: H, gr: "fist", gl: "open", shadow: false })}
        <g transform={`translate(${x} ${y + bob - 268 * s}) scale(${s * 0.92})`}><LifeJacket /></g>
        <Ankles x={x} y={y + bob} s={s} t={t + i * 5} />
      </g>; })}
  </g>;
};
