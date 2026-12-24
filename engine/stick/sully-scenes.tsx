// Short #26 composed scenes (used by the shots and the prop sheet): both pilots at work in the cockpit, the seated cabin rows
// (calm -> worried -> braced), and the wing evacuation on the river.
import React from "react";
import type { Pose } from "./char";
import type { Kit } from "./char";
import { ST } from "./benz";
import { feel, stand } from "./motion";
import { CAPTAIN, COPILOT, PAX } from "./sully-cast";
import { Ankles, CabinAft, CockpitBack, CockpitFront, CPX, FlatWing, LifeJacket, QRH, SeatBacks, SeatFronts, seatX, wingPt } from "./sully-kit2";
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

// ---------- the cabin rows. Each seat: a kit index or -1 (empty). brace 0..1 (arms over the head, hunched), ex(i) = expression timeline.
const ROWS = [{ y: 1290, s: 0.5 }, { y: 1580, s: 0.72 }, { y: 2010, s: 1.04 }];
const SEATS = [[0, 2, -1, 3, 1, 5], [4, 1, 0, -1, 5, 2], [3, 5, -1, 0, 2, 4]];
export const legC = (k: Kit) => (k.dress ?? k.pants ?? "#3A3A44");
export const Cabin: React.FC<{ t: number; id: string; brace?: number; dim?: number; ex: (i: number) => ReturnType<typeof feel>; look?: (i: number) => number;
  fx?: (i: number) => string[] | undefined; empty?: boolean; water?: number; extra?: React.ReactNode }> = ({ t, id, brace = 0, dim = 0, ex, look = () => 0, fx = () => undefined, empty, water = 0, extra }) => {
  const P = (i: number) => (tt: number): PP => {
    const b = Math.min(1, Math.max(0, brace * 1.3 - (i % 5) * 0.06));
    // two real brace styles: hands clasped on top of the head (even seats), or hunched forward gripping the armrests (odd seats)
    if (i % 2 === 0) return { ...stand(tt + i * 7, 0.35, { armL: [lerp(16, 168, b), lerp(24, 150, b)], armR: [lerp(-8, -168, b), lerp(12, -150, b)] }), hipY: -34 * b, tilt: 4 * b, sy: 1 - 0.1 * b };
    return { ...stand(tt + i * 7, 0.35, { armL: [lerp(16, 30, b), lerp(24, 10, b)], armR: [lerp(-8, -30, b), lerp(12, -10, b)] }), hipY: -46 * b, tilt: -5 * b + 1.5 * b * sn(tt * 0.8 + i), sy: 1 - 0.12 * b };
  };
  return <g>
    <CabinAft t={t} dim={dim} water={water} />
    {extra}
    {ROWS.map((r, ri) => <g key={ri}>
      <SeatBacks y={r.y} s={r.s} dim={dim} />
      {!empty && SEATS[ri].map((k, j) => { if (k < 0) return null; const i = ri * 6 + j, kit = PAX[k];
        return <g key={j}>{ST({ t, x: seatX(j, r.s), y: r.y - 36 * r.s, s: r.s * 0.98, id: `${id}${ri}${j}`, kit, ...ex(i), look: look(i), fx: fx(i) as never, pose: P(i)(t), motion: P(i), gr: brace > 0.4 ? "open" : "rest", gl: brace > 0.4 ? "open" : "rest", shadow: false })}</g>; })}
      <SeatFronts y={r.y} s={r.s} dim={dim} legs={SEATS[ri].map((k) => (empty || k < 0 ? null : legC(PAX[k])))} />
    </g>)}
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
    {WING_PEOPLE.map((p, i) => { const k = out(i); if (k <= 0) return null; const [x, y] = wingPt(lerp(0.02, p.u, k), 0.48), s = lerp(0.5, 0.92, p.u), kit = PAX[p.k];
      const H = (tt: number): PP => ({ ...stand(tt + i * 11, 0.45, i % 2 ? { armL: [40, 96], armR: [-24, 70] } : { armL: [30, 80], armR: [-40, -30] }), tilt: 2 * sn(tt * 0.9 + i) });   // shiver
      return <g key={i} opacity={Math.min(1, k * 3)}>
        {ST({ t, x, y: y + bob, s, id: `${id}p${i}`, kit, ...(ex ? ex(i) : feel(t, [[-1e3, i % 2 ? "scared" : "worried"]])), look: i % 2 ? 3 : -2, pose: H(t), motion: H, gr: "fist", gl: "open", shadow: false })}
        <g transform={`translate(${x} ${y + bob - 268 * s}) scale(${s * 0.92})`}><LifeJacket /></g>
        <Ankles x={x} y={y + bob} s={s} t={t + i * 5} />
      </g>; })}
  </g>;
};
