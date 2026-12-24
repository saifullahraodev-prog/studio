// Short #26 (Flight 1549, "208 seconds") cast + prop check sheet (playbook 4d: every new drawing checked alone before any shot uses it).
// Cast in character art v14. The captain is never named on screen (playbook 2d.5: the last line asks for his name).
import React from "react";
import type { Kit } from "./char";
import { PovArm } from "./char";
import type { ShotFn } from "./benz";
import { ST } from "./benz";
import { stand } from "./motion";
import { fontFamily } from "../shipguy/scenes";
import { ACC, ATCTower, Arrow, BigButton, Blanket, CabinBack, Checklist, ChoiceMap, Cinema, Clapper, Clipboard, Cockpit, Counter, Feather, Ferry, Goose,
  Jet, JetIcon, QMark, River, RiverFront, SeatRow, SideStick, Simulator, Skyline, Throttle, Vest, WinterSky } from "./sully-kit";

const V = { soft: true, body: "v14" as const, face: "v12" as const, shoe: "#1E1E22" };
const WHITE = "#F3F1EA", PNAVY = "#24375A";
export const CAPTAIN: Kit = { ...V, skin: "#E8B996", shirt: WHITE, sleeve: WHITE, cuffs: WHITE, pants: PNAVY, tie: PNAVY, hat: "pilot", hair: "side", hairC: "#D4D2CC", stache: true };
export const COPILOT: Kit = { ...V, skin: "#E2B08C", shirt: WHITE, sleeve: WHITE, cuffs: WHITE, pants: PNAVY, tie: PNAVY, hat: "pilot", hair: "side", hairC: "#7A5A3A" };
export const CONTROLLER: Kit = { ...V, skin: "#C98E62", shirt: "#6A8AAE", sleeve: "#6A8AAE", cuffs: "#6A8AAE", pants: "#3A3A44", hair: "crew", hairC: "#2A2220", glasses: true };
export const FA1: Kit = { ...V, skin: "#D9A47E", dress: PNAVY, shirt: PNAVY, sleeve: PNAVY, cuffs: WHITE, hair: "bun", hairC: "#3A2A20", lips: true, lashes: true };
export const FA2: Kit = { ...V, skin: "#8E5A3E", dress: PNAVY, shirt: PNAVY, sleeve: PNAVY, cuffs: WHITE, hair: "bun", hairC: "#1A1410", lips: true, lashes: true };
export const PAX: Kit[] = [
  { ...V, skin: "#E8B996", shirt: "#4A6A9A", sleeve: "#4A6A9A", cuffs: "#4A6A9A", pants: "#3E3A34", hair: "side", hairC: "#5A3A22" },
  { ...V, skin: "#7A4E34", dress: "#9A3A5A", shirt: "#9A3A5A", sleeve: "#9A3A5A", cuffs: "#9A3A5A", hair: "curls", hairC: "#1A1410", lips: true, lashes: true },
  { ...V, skin: "#D9A47E", shirt: "#3E6A4E", sleeve: "#3E6A4E", cuffs: "#3E6A4E", pants: "#3A3A44", hair: "bald", hairC: "#5A4A3A", glasses: true },
  { ...V, skin: "#C98E62", dress: "#C9A040", shirt: "#C9A040", sleeve: "#C9A040", cuffs: "#C9A040", hair: "bun", hairC: "#2A2220", lips: true, lashes: true },
  { ...V, skin: "#5E3A28", shirt: "#7A6A9A", sleeve: "#7A6A9A", cuffs: "#7A6A9A", pants: "#3E3A34", hair: "crew", hairC: "#1A1410" },
  { ...V, skin: "#F0C8A8", shirt: "#B8603A", sleeve: "#B8603A", cuffs: "#B8603A", pants: "#4A4A54", hair: "side", hairC: "#C9A060", tie: "#2A2A44", coat: "suit" },
];

const PAPER = <rect x={-300} y={-300} width={1700} height={2600} fill="#ECE6D8" />;
const P1: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(540 300)"><Jet s={0.95} t={t} smoke={0.6} doors={1} /></g>
  <g transform="translate(240 620)"><Goose s={1.1} ph={t * 0.4} /></g><g transform="translate(420 600)"><Goose s={0.9} ph={t * 0.4 + 1} /></g>
  <Feather x={600} y={620} r={30} s={1.4} /><g transform="translate(860 640)"><JetIcon s={1.1} /></g>
  <g transform="translate(250 1000)"><Counter v={208} label="SECONDS" s={1} pulse={0.5} /></g>
  <g transform="translate(720 1000)"><Counter v="155/155" label="SAFE" s={0.9} /></g>
  <g transform="translate(220 1500)"><Throttle s={0.7} k={0.3} /></g><g transform="translate(470 1460)"><SideStick s={0.9} tilt={-8} /></g>
  <g transform="translate(800 1350)"><Checklist s={1.1} k={0.4} /></g><g transform="translate(800 1600)"><BigButton s={0.9} label="RESTART" /></g>
  <g transform="translate(200 2230)"><ATCTower s={0.5} t={t} k={1} /></g><g transform="translate(640 2150)"><Ferry s={0.6} t={t} /></g>
  <Arrow x0={400} y0={1950} cx={560} cy={1800} x1={760} y1={1900} k={1} w={22} />
</g>;
const P2: ShotFn = ({ t }) => <g>{PAPER}
  <g transform="translate(200 300)"><Blanket s={1} /></g><g transform="translate(400 300)"><Vest s={1.4} /></g>
  <g transform="translate(700 420)"><Clipboard s={0.7} title="35" n={5} /></g>
  <g transform="translate(250 900)"><Simulator s={0.6} t={t} /></g><g transform="translate(760 800)"><Clapper s={1} open={0.5} /></g>
  <g transform="translate(540 1300)"><QMark s={1} /></g>
  <PovArm x0={-120} y0={2100} x={300} y={1820} grip="hold" s={2.6} a={-30} sleeve={WHITE} />
  <PovArm x0={1200} y0={2100} x={760} y={1820} grip="fist" s={2.6} a={-150} th={1} sleeve={WHITE} />
</g>;
const P3: ShotFn = ({ t }) => <g>{PAPER}
  {ST({ t, x: 140, y: 900, s: 0.85, id: "c1", kit: CAPTAIN, expr: "determined", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 400, y: 900, s: 0.85, id: "c2", kit: COPILOT, expr: "worried", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 660, y: 900, s: 0.85, id: "c3", kit: CONTROLLER, expr: "shocked", pose: stand(t, 0.3, {}) })}
  {ST({ t, x: 920, y: 900, s: 0.85, id: "c4", kit: FA1, expr: "angry", pose: stand(t, 0.3, {}) })}
  {PAX.slice(0, 4).map((k, i) => ST({ t, x: 140 + i * 260, y: 1550, s: 0.85, id: `cp${i}`, kit: k, expr: (["scared", "worried", "shocked", "happy"] as const)[i], pose: stand(t, 0.3, {}) }))}
  {ST({ t, x: 270, y: 2200, s: 0.85, id: "c5", kit: FA2, expr: "calm", pose: stand(t, 0.3, {}) })}
  {PAX.slice(4).map((k, i) => ST({ t, x: 530 + i * 260, y: 2200, s: 0.85, id: `cq${i}`, kit: k, expr: "laugh", pose: stand(t, 0.3, {}) }))}
</g>;
const Head2: React.FC<{ y: number; size: number; c: string; children: string }> = ({ y, size, c, children }) =>
  <text x={540} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={size} textAnchor="middle" fill={c} stroke="#1E1E1E" strokeWidth={size * 0.17} paintOrder="stroke fill" strokeLinejoin="round" letterSpacing={2}>{children}</text>;
// the designed cover: the jet floating level on the grey river in front of the skyline, people on the wing in yellow vests, the captain
// big in the foreground looking back at it; the red counter "208" and a two-line headline
const COVER: ShotFn = () => <g>
  <WinterSky id="cv" />
  <Skyline y={1180} s={1} c="#8E9CAA" win={0.4} seed={5} />
  <River id="cv" y={1180} t={0} />
  <g transform="translate(600 1250)"><Jet s={1.05} doors={1} /></g>
  {[0, 1, 2, 3].map((i) => <g key={i}>{ST({ t: 0, x: 380 + i * 82, y: 1318, s: 0.42, id: `cvp${i}`, kit: PAX[i], expr: (["worried", "shocked", "worried", "scared"] as const)[i], pose: stand(0, 0.3, {}) })}
    <g transform={`translate(${380 + i * 82} ${1318 - 0.42 * 262}) scale(0.42)`}><Vest /></g></g>)}
  <RiverFront y={1318} t={0} amp={8} h={800} />
  <rect x={-400} y={1760} width={1880} height={600} fill="#3A5068" /><path d="M-400 1640 H 1480 M-400 1760 H 1480" stroke="#F2F3F0" strokeWidth={14} />
  {ST({ t: 0, x: 270, y: 1900, s: 1.5, id: "cvc", kit: CAPTAIN, expr: "determined", look: 6, pose: { ...stand(0, 0.2, {}), armR: [14, 20], armL: [30, 30] } })}
  <g transform="translate(860 700)"><Counter v={208} label="SECONDS" s={1.2} pulse={0.6} /></g>
  <Head2 y={300} size={124} c="#FFFFFF">NO ENGINES.</Head2>
  <Head2 y={440} size={124} c={ACC}>ONE RIVER.</Head2>
</g>;
const bg = (B: (t: number) => React.ReactNode): ShotFn => ({ t }) => <g>{B(t)}</g>;
export const SULLY_PROPS: { fn: ShotFn }[] = [
  { fn: P1 }, { fn: P2 }, { fn: P3 },
  { fn: bg((t) => <Cockpit id="pc" t={t} n1={0.1} warn={1} />) },
  { fn: bg((t) => <g><CabinBack t={t} /><SeatRow y={1500} s={0.75} /><SeatRow y={1800} s={1} /></g>) },
  { fn: bg((t) => <ChoiceMap t={t} />) },
  { fn: bg((t) => <g><WinterSky id="pr" /><Skyline y={1100} /><River id="pr" y={1100} t={t} /><RiverFront y={1500} t={t} /></g>) },
  { fn: bg((t) => <Cinema t={t}><WinterSky id="pci" /><River id="pci" y={400} t={t} /></Cinema>) },
  { fn: COVER },
];
export { fontFamily };
