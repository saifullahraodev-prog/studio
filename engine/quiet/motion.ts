// Unsaid Stories motion kit (owner request 2026-12-14: "smoothness upgrade").
// Scenes are still AUTHORED in 30 fps units (f = 0..N, beats via beatF); the video RENDERS at 60 fps and feeds
// half-frames (f = frame / 2), so every pose, camera move and prop gets real in-between frames.
import React from "react";
import { Easing, spring } from "remotion";

export const OUT_FPS = 60;            // render rate of the Shorts composition
export const AUTHOR_FPS = 30;         // unit used for every frame number written in a scene
export const K = OUT_FPS / AUTHOR_FPS;
/** Author-frame time (may be fractional) for a rendered frame. */
export const authorF = (frame: number) => frame / K;
/** Seconds -> author frames, snapped to the 60 fps grid (beat cuts land within 1/60 s). */
export const secF = (t: number) => Math.round(t * OUT_FPS) / K;

/** The owner's spring: settles with a small, natural overshoot (~2%). */
export const SPRING = { damping: 16, stiffness: 120, mass: 0.85 };
/** 0 -> 1 spring that starts at author frame a and settles by b. Use for limbs, props and entrances (not for fades). */
export const sp = (f: number, a: number, b: number) =>
  f <= a ? 0 : spring({ frame: Math.round((f - a) * K), fps: OUT_FPS, config: SPRING, durationInFrames: Math.max(2, Math.round((b - a) * K)) });
/** Like sp, but with a small pull-back first (anticipation) over `pre` author frames before a: dips to -k, then springs to 1. */
export const antic = (f: number, a: number, b: number, k = 0.12, pre = 4) =>
  f < a - pre ? 0 : f < a ? -k * Math.sin((Math.PI / 2) * ((f - (a - pre)) / pre)) : (() => { const v = sp(f, a, b); return -k * (1 - v) + v; })();
/** Staggered part i of a multi-part action (torso 0 -> head 1 -> arm 2), 2 author frames (4 rendered) apart. */
export const stag = (f: number, a: number, b: number, i: number, gap = 2) => sp(f, a + i * gap, b + i * gap);
/** Camera ease for slow zooms and drifts. */
export const camEase = Easing.bezier(0.25, 0.1, 0.25, 1.0);

/** Idle life for Stick figures. Off unless a video turns it on (finished videos stay exactly as rendered). */
export const LifeCtx = React.createContext<{ on: boolean; f: number; limbs?: boolean }>({ on: false, f: 0 });
/** limbs: true = arms (and what the hands hold) also drift with the breath. Off by default: finished episodes stay identical. */
const BREATH_P = 105;                 // author frames per breath (~3.5 s)
const BLINK_P = 55;                   // author frames between blinks (110 rendered frames)
/** Per-figure seed from its position so crowds don't breathe or blink in sync. */
export const seedOf = (x: number, y: number) => Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
/** Breath 0..1..0 (smooth sine). */
export const breath = (f: number, seed: number) => 0.5 - 0.5 * Math.cos(((f / BREATH_P) + seed) * Math.PI * 2);
/** Eye closure 0..1: a 4-rendered-frame blink (open, half, shut, half) every ~110 rendered frames, period varies per figure. */
export const blink = (f: number, seed: number) => {
  const P = BLINK_P + Math.round(seed * 14) - 7;
  const p = (((f + seed * 97) % P) + P) % P;
  return p < 2 ? 1 - Math.abs(p - 1) : 0;
};
