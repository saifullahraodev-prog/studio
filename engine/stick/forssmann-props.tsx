// Short #24 (Forssmann) cast + prop check sheet (playbook 4d: every new drawing checked alone before any shot uses it).
// Cast in character art v14 (owner-approved 2026-12-22).
import React from "react";
import type { Kit } from "./char";
import { PovArm } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import { Tx } from "./saccharin-kit";
import { fontFamily } from "../shipguy/scenes";
import { ArmMap, Cabinet, Calendar, CathLab, Desk, Elbow, Hospital, Keys, Medal, Office, OpTable, Stairs, Stamp, Strap, Swab, Tent, TubeCoil,
  XRay, XRayRoom } from "./forssmann-kit";

const V = { soft: true, body: "v14" as const, face: "v12" as const, shoe: "#2A2220" };
export const WERNER: Kit = { ...V, coat: "lab", shirt: "#F3F1EA", sleeve: "#F3F1EA", cuffs: "#F3F1EA", pants: "#3A3A44", tie: "#6E2A2A", hair: "side", hairC: "#9A7442" };
export const BOSS: Kit = { ...V, coat: "suit", shirt: "#55606A", sleeve: "#55606A", cuffs: "#F4F0E6", pants: "#45505A", tie: "#2A2A2E", hair: "bald", hairC: "#B8B0A0", glasses: true, stache: true };
export const GERDA: Kit = { ...V, gown: "#6F8DB4", shirt: "#6F8DB4", sleeve: "#6F8DB4", cuffs: "#F6F4EE", hat: "veil", hair: "bun", hairC: "#6A4A2A", lashes: true, lips: true };
export const SURGEON: Kit = { ...V, coat: "suit", shirt: "#2A2A30", sleeve: "#2A2A30", cuffs: "#F4F0E6", pants: "#2A2A30", tie: "#8A2A2E", hair: "bald", hairC: "#9A9286", stache: true };
export const OLD_WERNER: Kit = { ...WERNER, coat: "suit", shirt: "#4A4E58", sleeve: "#4A4E58", cuffs: "#F4F0E6", pants: "#4A4E58", tie: "#2E4A8E", hairC: "#D2CCC0", glasses: true };
export const DOC_TODAY: Kit = { ...V, shirt: "#3E8E8A", sleeve: "#3E8E8A", cuffs: "#3E8E8A", pants: "#3E8E8A", hair: "crew", hairC: "#2A2220" };

const PAPER = <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />;
const Lbl: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <Tx x={x} y={y} size={30} w={900} c="#5E646C">{t}</Tx>;
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(540 520)"><XRay s={0.75} k={0.6} t={t} /></g><Lbl x={540} y={880} t="x-ray, tube on the way" />
  <g transform="translate(260 1180)"><TubeCoil s={0.9} tail={160} t={t} /></g><Lbl x={260} y={1330} t="rubber tube" />
  <g transform="translate(800 1200)"><ArmMap s={0.5} k={0.7} t={t} /></g><Lbl x={800} y={1420} t="arm map" />
  <g transform="translate(300 1700)"><Desk s={0.7} /></g>
  <Stamp x={800} y={1600} k={1} s={0.7} text="NO!" w={360} />
  <Stamp x={800} y={1820} k={1} s={0.6} text="FIRED" w={480} />
  <g transform="translate(540 2030)"><Keys s={1.2} t={t} /></g>
</g>;
const P2: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(220 860)"><Cabinet s={0.75} t={t} /></g>
  <g transform="translate(720 860)"><OpTable s={0.8} /></g><g transform="translate(720 560)"><Strap s={0.8} /></g>
  <g transform="translate(720 360)"><Swab s={1.4} /></g>
  <g transform="translate(560 1250) scale(0.55)"><Elbow feed={0.3} t={t} /></g><Lbl x={540} y={1440} t="elbow + bandage + tube" />
  <g transform="translate(260 1750)"><Calendar s={0.6} year={1956} flip={0.4} /></g>
  <g transform="translate(560 1780)"><Medal s={0.8} t={t} /></g>
  <g transform="translate(860 1900)"><Tent s={0.9} t={t} /></g>
</g>;
const P3: ShotFn = ({ t }) => <g>{PAPER}
  {ST({ t, x: 140, y: 900, s: 0.85, id: "fw", kit: WERNER, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 400, y: 900, s: 0.85, id: "fb", kit: BOSS, expr: "angry", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 660, y: 900, s: 0.85, id: "fg", kit: GERDA, expr: "happy", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 920, y: 900, s: 0.85, id: "fs", kit: SURGEON, expr: "laugh", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 250, y: 1500, s: 0.85, id: "fo", kit: OLD_WERNER, expr: "happy", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 560, y: 1500, s: 0.85, id: "fd", kit: DOC_TODAY, expr: "calm", pose: stand(t, 0.3, {}) })}
  <g transform="rotate(-90 780 1950)">{ST({ t, x: 780, y: 1950, s: 0.75, id: "fgl", kit: GERDA, expr: "calm", pose: stand(t, 0.3, {}) })}</g>
  <PovArm x0={-120} y0={2100} x={300} y={1820} grip="hold" s={2.6} a={-30} />
</g>;
// the designed cover (1080x1920, text inside the Shorts safe area): the glowing X-ray with the tube tip in the heart, Werner below
// holding the coil up, shocked-proud; two-line headline at the top
const Head2: React.FC<{ y: number; size: number; c: string; children: string }> = ({ y, size, c, children }) =>
  <text x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" fill={c} stroke="#1E1E1E" strokeWidth={size * 0.17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{children}</text>;
const COVER: ShotFn = ({ t }) => <g>
  <XRayRoom t={0} />
  <ellipse cx={540} cy={1000} rx={620} ry={760} fill="#5AA8D8" opacity={0.16} />
  <g transform="translate(560 1020) rotate(3)"><XRay s={1.0} k={1} t={0} tip={1} /></g>
  <circle cx={612} cy={1002} r={70} fill="#FFE27A" opacity={0.35} />
  {ST({ t: 0, x: 250, y: 1960, s: 1.45, id: "cvw", kit: WERNER, expr: "shocked", look: 7, pose: { ...stand(0, 0.2, {}), armR: [78, 14], armL: [150, 20] }, gr: "hold", gl: "point",
    hold: <g transform="translate(16 34) scale(0.55)"><TubeCoil tail={150} /></g>, holdAt: "hang" })}
  <Head2 y={300} size={112} c="#FFFFFF">HE PUSHED IT</Head2>
  <Head2 y={430} size={112} c="#F2B705">INTO HIS HEART</Head2>
  <path d="M880 480 Q 920 760 690 960" fill="none" stroke="#1E1E1E" strokeWidth={30} strokeLinecap="round" />
  <path d="M880 480 Q 920 760 690 960" fill="none" stroke="#F2B705" strokeWidth={16} strokeLinecap="round" />
  <path d="M660 900 L 682 968 L 748 950" fill="none" stroke="#1E1E1E" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
  <path d="M660 900 L 682 968 L 748 950" fill="none" stroke="#F2B705" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g>{B(t)}</g>;
export const FORSSMANN_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 },
  { fn: bg((t) => <Hospital t={t} />) }, { fn: bg((t) => <Stairs t={t} />) }, { fn: bg((t) => <g><XRayRoom t={t} /><g transform="translate(540 1000)"><XRay k={1} t={t} tip={1} /></g></g>) },
  { fn: bg((t) => <Office t={t} />) }, { fn: bg((t) => <CathLab t={t} k={1} />) }, { fn: COVER },
];
