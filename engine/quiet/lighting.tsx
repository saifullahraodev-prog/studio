// Unsaid Stories · atmospheric lighting & depth kit (owner brief 2026-12-16: "sharp ink, soft motivated light").
// Pure SVG, works in any quiet scene. Every piece is opt-in; nothing here changes a scene unless it is placed.
//   MotivatedLight  a light source: tight core + wide blurred pool (screen blend), optional ceiling falloff
//   WallCastShadow  a blurred black silhouette of any subject, thrown away from the light onto the wall or floor
//   HeroRimLight    a soft edge glow on the light-facing side of a white hero; ink outlines stay sharp
//   WhipBlur        a 3-4 frame horizontal (or vertical) blur after a fast cut / impact, snapping to 0
import React from "react";

type Pt = [number, number];
const uid = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, "");

/* ------------------------------------------------------------------ MotivatedLight */
export type MotivatedLightProps = {
  id: string; x: number; y: number; color: string;
  core?: number;            // radius of the bright core (px)
  pool?: number;            // radius of the soft atmospheric pool (px)
  intensity?: number;       // 0..1 overall strength
  flicker?: number;         // 0..1: optional slow breathing of the light (pass a value that changes with time)
  ceiling?: { y0: number; y1: number; opacity?: number; x0?: number; x1?: number };   // dark falloff from y0 (top) to y1
};
/** A believable practical light: a tight glowing core plus a wide Gaussian pool, screen-blended so it brightens what is
 *  under it without washing out ink. ceiling: a soft black gradient so the top of a tall frame falls into shadow. */
export const MotivatedLight: React.FC<MotivatedLightProps> = ({ id, x, y, color, core = 26, pool = 300, intensity = 1, flicker = 0, ceiling }) => {
  const k = uid(id), I = intensity * (1 - 0.12 * flicker);
  return (
    <g>
      <defs>
        <radialGradient id={`mlc-${k}`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9 * I} />
          <stop offset="35%" stopColor={color} stopOpacity={0.85 * I} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`mlp-${k}`}>
          <stop offset="0%" stopColor={color} stopOpacity={0.55 * I} />
          <stop offset="55%" stopColor={color} stopOpacity={0.16 * I} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <filter id={`mlb-${k}`} x={x - pool * 2} y={y - pool * 2} width={pool * 4} height={pool * 4} filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation={pool * 0.18} />
        </filter>
        {ceiling && <linearGradient id={`mlf-${k}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity={ceiling.opacity ?? 0.55} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </linearGradient>}
      </defs>
      {ceiling && <rect x={ceiling.x0 ?? -2000} y={ceiling.y0} width={(ceiling.x1 ?? 4000) - (ceiling.x0 ?? -2000)} height={ceiling.y1 - ceiling.y0} fill={`url(#mlf-${k})`} />}
      <g style={{ mixBlendMode: "screen" }}>
        <circle cx={x} cy={y} r={pool} fill={`url(#mlp-${k})`} filter={`url(#mlb-${k})`} />
        <circle cx={x} cy={y} r={core * 2.2} fill={`url(#mlc-${k})`} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ WallCastShadow */
export type WallCastShadowProps = {
  id: string;
  render: () => React.ReactNode;   // draws the subject (the same element the scene draws on top)
  light: Pt;                       // the scene's primary light (same coordinates as the subject)
  anchor: Pt;                      // the subject's ground/contact point (feet), the shadow pivots here
  mode?: "wall" | "floor";
  distance?: number;               // wall: how far the shadow sits from the subject (px)
  opacity?: number; blur?: number;
};
/** The subject redrawn as a soft black silhouette, pushed away from the light. wall = offset + slightly enlarged on the
 *  wall behind; floor = laid down on the ground from the feet, skewed away from the light. */
export const WallCastShadow: React.FC<WallCastShadowProps> = ({ id, render, light, anchor, mode = "wall", distance = 60, opacity = 0.42, blur = 14 }) => {
  const k = uid(id);
  const dx = anchor[0] - light[0], dy = anchor[1] - light[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const xf = mode === "wall"
    ? `translate(${ux * distance} ${uy * distance * 0.35}) translate(${anchor[0]} ${anchor[1]}) scale(1.06) translate(${-anchor[0]} ${-anchor[1]})`
    : `translate(${anchor[0]} ${anchor[1]}) matrix(1 0 ${(ux * 1.4).toFixed(3)} 0.2 0 0) translate(${-anchor[0]} ${-anchor[1]})`;
  return (
    <g opacity={opacity}>
      <defs>
        <filter id={`wcs-${k}`} x="-50%" y="-50%" width="200%" height="200%">
          <feFlood floodColor="#000000" result="ink" />
          <feComposite in="ink" in2="SourceAlpha" operator="in" result="sil" />
          <feGaussianBlur in="sil" stdDeviation={blur} />
        </filter>
      </defs>
      <g filter={`url(#wcs-${k})`}><g transform={xf}>{render()}</g></g>
    </g>
  );
};

/* ------------------------------------------------------------------ HeroRimLight */
export type HeroRimLightProps = {
  id: string; color: string;
  dir: Pt;                  // direction TOWARD the light (screen space, need not be normalised)
  strength?: number;        // 0..1
  width?: number;           // rim thickness (px)
  ink?: number;             // outline thickness to keep clear (px): the rim starts inside it
  children: React.ReactNode;
};
/** Light wrapping round the hero: a faint outer glow and a thin inner rim on the side that faces the light, both tinted
 *  with the light's colour. The inner rim is eroded inward by the ink width, so the #121416 outlines stay razor sharp. */
export const HeroRimLight: React.FC<HeroRimLightProps> = ({ id, color, dir, strength = 0.7, width = 7, ink = 6, children }) => {
  const k = uid(id), L = Math.hypot(dir[0], dir[1]) || 1, ux = dir[0] / L, uy = dir[1] / L;
  return (
    <g>
      <defs>
        <filter id={`hrl-${k}`} x="-30%" y="-30%" width="160%" height="160%">
          {/* outer glow on the lit side */}
          <feOffset in="SourceAlpha" dx={ux * width * 0.9} dy={uy * width * 0.9} result="sh" />
          <feGaussianBlur in="sh" stdDeviation={width * 0.9} result="shb" />
          <feFlood floodColor={color} floodOpacity={0.45 * strength} />
          <feComposite in2="shb" operator="in" result="glow" />
          {/* inner rim: inside the outline, on the side facing the light */}
          <feMorphology in="SourceAlpha" operator="erode" radius={ink} result="inner" />
          <feOffset in="inner" dx={-ux * width} dy={-uy * width} result="innerShift" />
          <feComposite in="inner" in2="innerShift" operator="out" result="band" />
          <feGaussianBlur in="band" stdDeviation={1.4} result="bandB" />
          <feFlood floodColor={color} floodOpacity={0.8 * strength} />
          <feComposite in2="bandB" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="rim" />
          </feMerge>
        </filter>
      </defs>
      <g filter={`url(#hrl-${k})`}>{children}</g>
    </g>
  );
};

/* ------------------------------------------------------------------ WhipBlur */
export type WhipBlurProps = {
  id: string;
  frame: number;            // current RENDERED frame (60 fps)
  cuts: number[];           // rendered frames where a fast cut / impact lands
  frames?: number;          // how many frames the blur lasts after each cut (3-4)
  amount?: number;          // stdDeviation on the first frame (px)
  vertical?: boolean;
  children: React.ReactNode;
};
/** A whip-pan smear for the first few frames after a hard cut, decaying fast and snapping to exactly 0 on arrival
 *  (no filter at all outside the window, so steady frames stay pin-sharp). */
export const WhipBlur: React.FC<WhipBlurProps> = ({ id, frame, cuts, frames = 4, amount = 16, vertical, children }) => {
  const c = cuts.find((q) => frame >= q && frame < q + frames);
  if (c === undefined) return <>{children}</>;
  const u = (frame - c) / frames, s = amount * (1 - u) * (1 - u);
  const k = uid(id);
  return (
    <g>
      <defs>
        <filter id={`wb-${k}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={vertical ? `0 ${s}` : `${s} 0`} />
        </filter>
      </defs>
      <g filter={`url(#wb-${k})`}>{children}</g>
    </g>
  );
};
