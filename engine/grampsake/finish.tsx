// GRAMPSAKE finish kit (2026-12-31): the lighting, lens and grade layer, ported from the Unsaid Stories repo
// (animation/engine/quiet/lighting.tsx + day10-keys.tsx Lit10, skill "shorts-set-and-lighting") and adapted to the Ink rig.
// Nothing here changes a character design: it only lights, blurs and grades what the scene already draws.
//   LightCtx / Lit   one motivated key light per shot: soft form shade on the far side, a thin rim of the light's colour on the
//                    near side, a faint bloom. Ink outlines stay sharp (the rim is eroded inside them).
//   ZoomCtx          the Cam's current zoom, so blur and rim widths stay the same size on screen at every zoom.
//   WhipBlur         a 3-4 frame directional smear right after a hard action cut, snapping to exactly 0.
//   MoBlur           motion blur along a velocity (screen px per frame): only above ~6 px/frame, no filter otherwise.
//   FilmFinish       vignette + light deterministic film grain + soft top falloff over the whole frame.
// Rules: every filter id is prefixed per figure / shot; colorInterpolationFilters="sRGB" everywhere (colours shift otherwise).
import React, { createContext, useContext } from "react";

export type V2 = [number, number];
const uid = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, "");

/* ---------------------------------------------------------------- the key light of a shot */
export type Light = { dir: V2; rim: string; shade: string; rimS?: number; shadeO?: number; bloom?: number };
export const LightCtx = createContext<Light | null>(null);
export const ZoomCtx = createContext<number>(1);

// the channel's light presets (one main light per shot: moon through a window, fire, lamp, street light, day)
export const LIGHTS = {
  moon: { dir: [0.8, -0.6], rim: "#BFD0EE", shade: "#0A1226", rimS: 0.55, shadeO: 0.42, bloom: 0.18 },
  fire: { dir: [-0.8, -0.5], rim: "#FFA24E", shade: "#1A0E14", rimS: 0.8, shadeO: 0.5, bloom: 0.2 },
  fireR: { dir: [0.8, -0.5], rim: "#FFA24E", shade: "#1A0E14", rimS: 0.8, shadeO: 0.5, bloom: 0.2 },
  lamp: { dir: [-0.7, -0.7], rim: "#FFD08A", shade: "#1C1424", rimS: 0.6, shadeO: 0.36, bloom: 0.22 },
  lampR: { dir: [0.7, -0.7], rim: "#FFD08A", shade: "#1C1424", rimS: 0.6, shadeO: 0.36, bloom: 0.22 },
  street: { dir: [0.3, -1], rim: "#FFE2B0", shade: "#121A30", rimS: 0.5, shadeO: 0.38, bloom: 0.16 },
  siren: { dir: [-0.9, -0.3], rim: "#FF6A5A", shade: "#0E1428", rimS: 0.6, shadeO: 0.42, bloom: 0.2 },
} satisfies Record<string, Light>;

/** Light on one figure. Wrap a character (or a prop held by one) in it; reads LightCtx + ZoomCtx, does nothing without a light. */
export const Lit: React.FC<{ id: string; light?: Light | null; children: React.ReactNode }> = ({ id, light, children }) => {
  const ctx = useContext(LightCtx), z = useContext(ZoomCtx), L0 = light === undefined ? ctx : light;
  if (!L0) return <>{children}</>;
  const { dir, rim, shade, rimS = 0.7, shadeO = 0.4, bloom = 0.25 } = L0, u = 1 / Math.max(0.2, z);
  const k = uid(id), n = Math.hypot(dir[0], dir[1]) || 1, ux = dir[0] / n, uy = dir[1] / n, d = 18 * u, w = 6 * u, ink = 4 * u;
  return <g>
    <defs>
      {/* form shade: the edge band facing AWAY from the light, softly darkened */}
      <filter id={`lfs-${k}`} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dx={ux * d} dy={uy * d} result="o" />
        <feComposite in="SourceAlpha" in2="o" operator="out" result="e" />
        <feGaussianBlur in="e" stdDeviation={8 * u} result="eb" />
        <feComposite in="eb" in2="SourceAlpha" operator="in" result="ei" />
        <feFlood floodColor={shade} floodOpacity={shadeO} />
        <feComposite in2="ei" operator="in" result="sh" />
        <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /></feMerge>
      </filter>
      {/* rim: faint outer glow + thin inner band on the light side, kept inside the ink outline */}
      <filter id={`lrm-${k}`} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dx={ux * w * 0.9} dy={uy * w * 0.9} result="s" />
        <feGaussianBlur in="s" stdDeviation={w * 0.9} result="sb" />
        <feFlood floodColor={rim} floodOpacity={0.4 * rimS} />
        <feComposite in2="sb" operator="in" result="glow" />
        <feMorphology in="SourceAlpha" operator="erode" radius={ink} result="in" />
        <feOffset in="in" dx={-ux * w} dy={-uy * w} result="is" />
        <feComposite in="in" in2="is" operator="out" result="band" />
        <feGaussianBlur in="band" stdDeviation={1.4 * u} result="bb" />
        <feFlood floodColor={rim} floodOpacity={0.8 * rimS} />
        <feComposite in2="bb" operator="in" result="rim" />
        <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /><feMergeNode in="rim" /></feMerge>
      </filter>
      {bloom > 0 && <filter id={`lbl-${k}`} x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation={10 * u} result="a" /><feGaussianBlur in="SourceGraphic" stdDeviation={26 * u} result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="a" /></feMerge></filter>}
    </defs>
    <g filter={`url(#lrm-${k})`}><g filter={`url(#lfs-${k})`}>{children}</g></g>
    {bloom > 0 && <g style={{ mixBlendMode: "screen" }} opacity={bloom} filter={`url(#lbl-${k})`} pointerEvents="none">{children}</g>}
  </g>;
};

/* ---------------------------------------------------------------- whip smear after a hard cut */
/** t = frames into the shot. Blurs the first `frames` frames of the shot along x (or y), decaying to exactly 0. */
export const WhipBlur: React.FC<{ id: string; t: number; on?: boolean; frames?: number; amount?: number; vertical?: boolean; children: React.ReactNode }> =
  ({ id, t, on = true, frames = 4, amount = 16, vertical, children }) => {
    if (!on || t >= frames || t < 0) return <>{children}</>;
    const q = t / frames, s = amount * (1 - q) * (1 - q), k = uid(id);
    return <g><defs><filter id={`wb-${k}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
      <feGaussianBlur stdDeviation={vertical ? `0 ${s.toFixed(2)}` : `${s.toFixed(2)} 0`} /></filter></defs>
      <g filter={`url(#wb-${k})`}>{children}</g></g>;
  };

/* ---------------------------------------------------------------- motion blur */
/** v = velocity in the children's own units per rendered frame (60 fps). Real motion blur smears along the travel, so the
 *  group is rotated onto the x axis, blurred along x only, and rotated back. Below `min` nothing is applied (pin-sharp). */
export const MoBlur: React.FC<{ id: string; v: V2; k?: number; min?: number; max?: number; children: React.ReactNode }> = ({ id, v, k = 0.45, min = 6, max = 22, children }) => {
  const z = useContext(ZoomCtx), sp = Math.hypot(v[0], v[1]) * z;
  if (sp < min) return <>{children}</>;
  const a = (Math.atan2(v[1], v[0]) * 180) / Math.PI, s = Math.min(max, (sp - min * 0.5) * k), id2 = uid(id);
  return <g transform={`rotate(${a.toFixed(2)})`}>
    <defs><filter id={`mb-${id2}`} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={`${(s / z).toFixed(2)} 0`} /></filter></defs>
    <g filter={`url(#mb-${id2})`}><g transform={`rotate(${(-a).toFixed(2)})`}>{children}</g></g></g>;
};

/* ---------------------------------------------------------------- film finish */
/** Over the whole 1080x1920 frame: soft top/bottom falloff, an oval vignette and a fine grain that changes every frame
 *  (seeded by the frame number, so renders are repeatable). grain 0 = off. */
export const FilmFinish: React.FC<{ id: string; frame: number; vignette?: number; grain?: number; top?: number }> = ({ id, frame, vignette = 0.42, grain = 0.05, top = 0.22 }) => {
  const k = uid(id);
  return <g pointerEvents="none">
    <defs>
      <radialGradient id={`fv-${k}`} cx="540" cy="1000" r="1200" gradientUnits="userSpaceOnUse" gradientTransform="translate(540 1000) scale(1 1.25) translate(-540 -1000)">
        <stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="0.8" stopColor="#000" stopOpacity={vignette * 0.55} /><stop offset="1" stopColor="#000" stopOpacity={vignette} /></radialGradient>
      <linearGradient id={`ft-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={top} /><stop offset="0.18" stopColor="#000" stopOpacity={0} />
        <stop offset="0.86" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={top * 0.8} /></linearGradient>
      {grain > 0 && <filter id={`fg-${k}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={(frame % 997) + 1} result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.6 -0.55" /></filter>}
    </defs>
    <rect width={1080} height={1920} fill={`url(#ft-${k})`} />
    <rect width={1080} height={1920} fill={`url(#fv-${k})`} />
    {grain > 0 && <rect width={1080} height={1920} filter={`url(#fg-${k})`} opacity={grain} style={{ mixBlendMode: "overlay" }} />}
  </g>;
};
