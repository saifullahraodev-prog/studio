// Day 7 ("GLOVES") lighting, built on the Day 6 kit (lighting.tsx). Owner 2026-12-17: "lighting very important, give
// that premium look". One motivated source per set, and everything follows it:
//   ring  = the overhead rig: cool white cores, a pool on the canvas, haze + dust in the cone, top rim on the fighters,
//           a tight contact shadow under the feet
//   yard  = low warm sun from the right: warm pool, long floor shadows to the left, warm rim on the right edges
//   rain  = a cold street lamp up left: blue-white pool, wet glints, cold rim
//   room  = the bare bulb: warm pool with a dark ceiling, big soft shadows on the wall behind, warm rim
// Usage: <SetX/> ... <XShadow> under each figure ... figures wrapped in <XRim> ... <XLight/> on top of everything.
import React from "react";
import { rng, W, H } from "./kit";
import { HeroRimLight, MotivatedLight, WallCastShadow } from "./lighting";
import { DOOR_X, F_RING, F_ROOM7, F_YARD } from "./day07-sets";

type Pt = [number, number];
export type LightRig = { key: Pt; color: string; rimDir: (x: number) => Pt; rim: string; shadow: "floor" | "wall" };
export const RING_LAMPS = [200, 420, 660, 880];
export const RIGS: Record<"ring" | "yard" | "rain" | "room", LightRig> = {
  ring: { key: [540, 318], color: "#e6eeff", rimDir: () => [0, -1], rim: "#e6eeff", shadow: "floor" },
  yard: { key: [1180, 560], color: "#ffd9a0", rimDir: () => [1, -0.55], rim: "#ffe0b0", shadow: "floor" },
  rain: { key: [152, 712], color: "#bcd4ff", rimDir: () => [-0.8, -0.6], rim: "#cfe0ff", shadow: "floor" },
  room: { key: [560, 366], color: "#ffcf8a", rimDir: (x) => [560 - x, -260], rim: "#ffd9a0", shadow: "wall" },
};

/** Soft edge light on a figure from the set's key light, plus a BLOOM (owner 2026-12-17: "add glow in the character
 *  too"): the figure's own colours, blurred and screen-blended over it, so the white hero glows white and the red
 *  gloves glow red, while the gray cast glows only faintly. Ink lines stay sharp underneath. */
export const Rim: React.FC<{ rig: keyof typeof RIGS; id: string; x: number; strength?: number; bloom?: number; children: React.ReactNode }> = ({ rig, id, x, strength = 0.55, bloom = 0.5, children }) => {
  const R = RIGS[rig];
  return (
    <g>
      <HeroRimLight id={id} color={R.rim} dir={R.rimDir(x)} strength={strength} width={5} ink={4}>{children}</HeroRimLight>
      {bloom > 0 && <g>
        <defs><filter id={`bl-${id}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation={9} result="b1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation={26} result="b2" />
          <feMerge><feMergeNode in="b2" /><feMergeNode in="b1" /></feMerge>
        </filter></defs>
        <g style={{ mixBlendMode: "screen" }} opacity={bloom} filter={`url(#bl-${id})`}>{children}</g>
      </g>}
    </g>
  );
};
/** The figure's shadow from the set's key light (floor: laid on the ground; wall: thrown on the wall behind). */
export const Shadow: React.FC<{ rig: keyof typeof RIGS; id: string; feet: Pt; opacity?: number; children: () => React.ReactNode }> = ({ rig, id, feet, opacity, children }) => {
  const R = RIGS[rig];
  if (rig === "ring") {                                    // straight down from the rig: a tight pool under the feet
    return (
      <g>
        <ellipse cx={feet[0]} cy={feet[1] + 6} rx={150} ry={20} fill="#000" opacity={0.42} filter={`url(#rgsb-${id})`} />
        <defs><filter id={`rgsb-${id}`} x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation={8} /></filter></defs>
        <WallCastShadow id={id} render={children} light={[feet[0] - 140, 318]} anchor={feet} mode="floor" opacity={opacity ?? 0.3} blur={10} />
      </g>
    );
  }
  return <WallCastShadow id={id} render={children} light={R.key} anchor={feet} mode={R.shadow} distance={R.shadow === "wall" ? 90 : 0}
    opacity={opacity ?? (rig === "yard" ? 0.6 : rig === "rain" ? 0.4 : 0.55)} blur={R.shadow === "wall" ? 16 : 6} />;
};

/** Ring light, drawn over everything: lamp cores, the canvas pool, haze in the cone, drifting dust. */
export const RingLight: React.FC<{ f?: number; intensity?: number }> = ({ f = 0, intensity = 1 }) => {
  const r = rng(77);
  const dust = Array.from({ length: 46 }, () => ({ x: 200 + r() * 680, y: 360 + r() * 1100, s: 1.5 + r() * 2.5, v: 0.2 + r() * 0.5, p: r() * 6.28 }));
  return (
    <g>
      <defs>
        <linearGradient id="rlhaze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe8ff" stopOpacity={0.1 * intensity} /><stop offset="1" stopColor="#dfe8ff" stopOpacity={0} /></linearGradient>
      </defs>
      <path d={`M176,318 L904,318 L1120,1580 L-40,1580 Z`} fill="url(#rlhaze)" style={{ mixBlendMode: "screen" }} />
      {RING_LAMPS.map((x, i) => <MotivatedLight key={x} id={`rl${i}`} x={x} y={322} color="#e6eeff" core={14} pool={150} intensity={0.9 * intensity} />)}
      <MotivatedLight id="rlpool" x={540} y={F_RING - 160} color="#dfe8ff" core={0.01} pool={620} intensity={0.32 * intensity} />
      <g style={{ mixBlendMode: "screen" }}>{dust.map((d, i) => {
        const y = 360 + (((d.y - 360 - f * d.v) % 1100) + 1100) % 1100, x = d.x + 14 * Math.sin(f * 0.02 + d.p);
        return <circle key={i} cx={x} cy={y} r={d.s} fill="#eef3ff" opacity={0.18 + 0.14 * Math.sin(f * 0.05 + d.p)} />;
      })}</g>
    </g>
  );
};
/** Yard: low warm sun from the right. */
export const YardLight: React.FC<{ f?: number }> = () => (
  <g>
    <MotivatedLight id="ydsun" x={1180} y={560} color="#ffd9a0" core={0.01} pool={1100} intensity={0.8} />
    <MotivatedLight id="ydbounce" x={700} y={F_YARD + 60} color="#ffe6c4" core={0.01} pool={520} intensity={0.18} />
  </g>
);
/** Rain: cold street lamp up left, glints on the wet ground. */
export const RainLight: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <MotivatedLight id="rnlamp" x={152} y={712} color="#bcd4ff" core={18} pool={760} intensity={0.75} flicker={0.5 + 0.5 * Math.sin(f * 0.21)} />
    <MotivatedLight id="rnwet" x={360} y={1640} color="#bcd4ff" core={0.01} pool={420} intensity={0.22} />
  </g>
);
/** Room: the bare bulb, warm, with the ceiling and corners falling into dark. */
export const RoomLight: React.FC<{ f?: number }> = ({ f = 0 }) => (
  <g>
    <MotivatedLight id="rmbulb" x={560} y={366} color="#ffcf8a" core={20} pool={560} intensity={0.75} flicker={0.4 + 0.4 * Math.sin(f * 0.37) * Math.sin(f * 0.13)}
      ceiling={{ y0: 0, y1: 300, opacity: 0.6 }} />
    <MotivatedLight id="rmdoor" x={DOOR_X + 100} y={F_ROOM7 - 300} color="#9fb4d0" core={0.01} pool={260} intensity={0.25} />
  </g>
);
export const _d7l = { W, H };
