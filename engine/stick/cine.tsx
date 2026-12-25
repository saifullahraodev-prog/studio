// Stickbelievable cinematic kit (owner 2026-12-02: "good lighting, good colours, backgrounds, camera focus and
// background blurring, proper cinematic shots"). Pieces every shot can share:
//  - LIGHT presets (sky gradient, haze colour, grade tint) for day / snow / sunset / night / dawn / interior / lamp
//  - <Depth z focus>: a layer at distance z; blur grows with |z - focus| (rack focus = animate focus), far layers fade
//    into the haze colour (aerial perspective)
//  - <Grade>: colour tint (soft-light), strong vignette, gentle film grain
//  - <Rays>, <Glow>, <Snowfall>, <Rain>, <Bokeh>
import React from "react";
import { SH, SW } from "./morgan";

export type Light = "day" | "snow" | "sunset" | "night" | "dawn" | "interior" | "lamp" | "lab" | "sepia" | "bright" | "war" | "warnight";
export const LIGHT: Record<Light, { sky: [string, string, string]; haze: string; tint: string; tintOp: number; vign: number }> = {
  day: { sky: ["#9EC3DD", "#CFE1EA", "#F1EEE4"], haze: "#DCE6EA", tint: "#FFE7B8", tintOp: 0.18, vign: 0.32 },
  snow: { sky: ["#8FA3B5", "#B9C7D3", "#E3E8EC"], haze: "#D5DDE4", tint: "#BFD4EA", tintOp: 0.28, vign: 0.38 },
  sunset: { sky: ["#5B4B8A", "#E9826A", "#F7C57B"], haze: "#F2B48A", tint: "#FF9E5E", tintOp: 0.3, vign: 0.42 },
  night: { sky: ["#0D1629", "#1D2B4A", "#34466B"], haze: "#2A3A5C", tint: "#4A6FB5", tintOp: 0.35, vign: 0.55 },
  dawn: { sky: ["#7D8FB3", "#E8B9A0", "#F6DEC2"], haze: "#EBCFBE", tint: "#FFC9A0", tintOp: 0.22, vign: 0.4 },
  interior: { sky: ["#4A3A2E", "#7A5E44", "#A88763"], haze: "#8A6D50", tint: "#FFB867", tintOp: 0.3, vign: 0.55 },
  lamp: { sky: ["#141A2A", "#2A2C3A", "#3E3A40"], haze: "#3A3540", tint: "#FF9F4A", tintOp: 0.32, vign: 0.62 },
  lab: { sky: ["#22302F", "#3E5350", "#6C807A"], haze: "#5E716C", tint: "#FFB070", tintOp: 0.24, vign: 0.5 },
  sepia: { sky: ["#5A4632", "#9A7A56", "#D9BE92"], haze: "#C9A97C", tint: "#E0A860", tintOp: 0.36, vign: 0.6 },
  // Ink look (2026-12-25): full-colour daylight, no dark corners
  bright: { sky: ["#2E9BEA", "#A5DDFB", "#F2FBFF"], haze: "#CDEBFF", tint: "#FFF0C8", tintOp: 0.08, vign: 0.03 },
  // war story (Short #28): dusty warm grade + heavy corners; night battle: cold blue
  war: { sky: ["#5D97CF", "#B9D2E0", "#F4E2BC"], haze: "#D6DCD6", tint: "#FFE2B0", tintOp: 0.12, vign: 0.14 },
  warnight: { sky: ["#24417A", "#4A69A4", "#8098C4"], haze: "#5A74A6", tint: "#9AB4F0", tintOp: 0.14, vign: 0.22 },
};

export const Sky: React.FC<{ l: Light; id?: string }> = ({ l, id = "sky" }) => {
  const c = LIGHT[l].sky;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
      <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill={`url(#${id})`} />
    </g>
  );
};

// a depth layer: z = distance (0 = sharp focus plane when focus = 0); negative z = foreground (in front of focus)
export const Depth: React.FC<{ id: string; z: number; focus?: number; haze?: string; children: React.ReactNode; maxBlur?: number }> = ({ id, z, focus = 0, haze = "#D5DDE4", children, maxBlur = 16 }) => {
  const b = Math.min(maxBlur, Math.abs(z - focus) * 5.5), h = z > 0 ? Math.min(0.6, z * 0.17) : 0;
  if (b < 0.3 && h < 0.01) return <g>{children}</g>;
  return (
    <g>
      <defs>
        <filter id={`dp-${id}`} filterUnits="userSpaceOnUse" x={-400} y={-400} width={SW + 800} height={SH + 800}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={b} result="b" />
          <feFlood floodColor={haze} floodOpacity={h} result="f" />
          <feComposite in="f" in2="b" operator="in" result="fh" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="fh" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#dp-${id})`}>{children}</g>
    </g>
  );
};

// colour grade on top of the picture (under the captions)
export const Grade: React.FC<{ l: Light; t: number; extra?: number }> = ({ l, t, extra = 0 }) => {
  const g = LIGHT[l];
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`vg-${l}`} cx="50%" cy="46%" r="72%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={g.vign + extra} /></radialGradient>
        <filter id="grain" filterUnits="userSpaceOnUse" x={0} y={0} width={SW} height={SH}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={Math.floor(t) % 9} />
          <feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.06 0" />
        </filter>
      </defs>
      <rect x={-300} y={-300} width={SW + 600} height={SH + 600} fill={g.tint} opacity={g.tintOp} style={{ mixBlendMode: "soft-light" }} />
      <rect width={SW} height={SH} fill={`url(#vg-${l})`} />
      <rect width={SW} height={SH} filter="url(#grain)" />
    </g>
  );
};

// soft light shafts from a point (window, spotlight); angle in degrees (0 = straight down), spread in degrees
export const Rays: React.FC<{ id: string; x: number; y: number; angle: number; spread?: number; len?: number; color?: string; op?: number; n?: number }> =
  ({ id, x, y, angle, spread = 30, len = 1400, color = "#FFF4D6", op = 0.35, n = 5 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs><linearGradient id={`ry-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity={op} /><stop offset="1" stopColor={color} stopOpacity={0} /></linearGradient>
      <filter id={`ryb-${id}`} filterUnits="userSpaceOnUse" x={-500} y={-500} width={SW + 1000} height={SH + 1000}><feGaussianBlur stdDeviation={14} /></filter></defs>
    <g filter={`url(#ryb-${id})`} transform={`translate(${x} ${y}) rotate(${-angle})`}>
      {Array.from({ length: n }).map((_, i) => { const a = (-spread / 2 + (spread * (i + 0.5)) / n) * (Math.PI / 180), w = 18 + ((i * 37) % 5) * 12;
        const ex = Math.sin(a) * len, ey = Math.cos(a) * len;
        return <path key={i} d={`M${-w * 0.2} 0 L ${w * 0.2} 0 L ${ex + w} ${ey} L ${ex - w} ${ey} Z`} fill={`url(#ry-${id})`} />; })}
    </g>
  </g>
);

export const Glow: React.FC<{ id: string; x: number; y: number; r: number; color?: string; op?: number }> = ({ id, x, y, r, color = "#FFD38A", op = 0.7 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs><radialGradient id={`gl-${id}`}><stop offset="0" stopColor={color} stopOpacity={op} /><stop offset="0.35" stopColor={color} stopOpacity={op * 0.45} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#gl-${id})`} />
  </g>
);

const rn = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
// falling snow: "far" small and hazy, "near" large and out of focus (in front of the subject)
export const Snowfall: React.FC<{ t: number; layer: "far" | "mid" | "near"; n?: number; seed?: number; wind?: number }> = ({ t, layer, n = 60, seed = 1, wind = 1.2 }) => {
  const S = { far: { r: 3, v: 2.2, op: 0.55, blur: 0 }, mid: { r: 6, v: 4, op: 0.85, blur: 0 }, near: { r: 16, v: 9, op: 0.75, blur: 5 } }[layer];
  return (
    <g opacity={S.op} filter={S.blur ? "url(#snowBlur)" : undefined}>
      <defs><filter id="snowBlur" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={5} /></filter></defs>
      {Array.from({ length: n }).map((_, i) => {
        const k = i + seed * 100, sp = S.v * (0.7 + rn(k) * 0.6), y = ((rn(k + 3) * (SH + 200) + t * sp) % (SH + 200)) - 100;
        const x = ((rn(k + 7) * (SW + 200) + t * wind * sp * 0.4 + Math.sin(t * 0.05 + k) * 20) % (SW + 200)) - 100;
        return <circle key={i} cx={x} cy={y} r={S.r * (0.6 + rn(k + 11) * 0.8)} fill="#ffffff" />;
      })}
    </g>
  );
};
export const Rain: React.FC<{ t: number; n?: number; op?: number; seed?: number }> = ({ t, n = 80, op = 0.45, seed = 3 }) => (
  <g opacity={op} stroke="#DCE8F5" strokeWidth={3} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => { const k = i + seed * 50, y = ((rn(k) * (SH + 300) + t * 60) % (SH + 300)) - 150, x = rn(k + 5) * (SW + 100) - 50 + y * 0.12;
      return <line key={i} x1={x} y1={y} x2={x + 10} y2={y + 70} />; })}
  </g>
);
export const Bokeh: React.FC<{ t: number; n?: number; colors?: string[]; y0?: number; y1?: number; seed?: number }> = ({ t, n = 26, colors = ["#FFD38A", "#FF8A5C", "#9CC8FF", "#FFFFFF"], y0 = 700, y1 = 1200, seed = 2 }) => (
  <g style={{ mixBlendMode: "screen" }}>
    <defs><filter id="bkb" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={6} /></filter></defs>
    <g filter="url(#bkb)">{Array.from({ length: n }).map((_, i) => { const k = i + seed * 30, r = 20 + rn(k) * 46;
      return <circle key={i} cx={rn(k + 1) * SW + Math.sin(t * 0.02 + k) * 10} cy={y0 + rn(k + 2) * (y1 - y0)} r={r} fill={colors[i % colors.length]} opacity={0.25 + rn(k + 4) * 0.35} />; })}</g>
  </g>
);

// ---------- v5 lens (Short #5) ----------
// The camera publishes its focus distance and zoom; <Lyr z> layers read them. Blur grows with |z - focus| AND with zoom,
// so a push-in on a face melts the background (shallow depth of field), and a rack focus is just a focus keyframe.
// v7: par = true turns on parallax: a layer at distance z zooms and pans LESS than the focus plane (far) or MORE (z < 0, foreground)
export const CamCtx = React.createContext<{ focus: number; zoom: number; par?: boolean; fx?: number; fy?: number }>({ focus: 0, zoom: 1 });
export const parK = (z: number) => (z > 0 ? Math.min(0.7, z * 0.26) : Math.max(-0.45, z * 0.3));
export const Lyr: React.FC<{ id: string; z: number; focus?: number; haze?: string; children: React.ReactNode; maxBlur?: number; hz?: number }> = ({ id, z, focus, haze = "#D5DDE4", children, maxBlur = 22, hz = 1 }) => {
  const cam = React.useContext(CamCtx), f = focus ?? cam.focus, dof = 1 + Math.max(0, cam.zoom - 1) * 2.6;
  const b = Math.min(maxBlur, Math.abs(z - f) * 5.5 * dof), h = z > 0 ? Math.min(0.6, z * 0.17) * hz : 0;
  const pk = cam.par ? parK(z) : 0, ps = Math.pow(Math.max(0.2, cam.zoom), -pk), X = cam.fx ?? 540, Y = cam.fy ?? 960;
  // v7 cameras LOOK AT (X, Y): a far layer follows the camera part of the way (pans less) and zooms less, about the look-at point
  const pt = pk !== 0 ? `translate(${X} ${Y}) scale(${ps}) translate(${-X} ${-Y}) translate(${pk * (X - 540)} ${pk * (Y - 960)})` : undefined;
  if (b < 0.3 && h < 0.01) return <g transform={pt}>{children}</g>;
  return (
    <g transform={pt}>
      <defs>
        <filter id={`ly-${id}`} filterUnits="userSpaceOnUse" x={-600} y={-600} width={SW + 1200} height={SH + 1200}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={b} result="b" />
          <feFlood floodColor={haze} floodOpacity={h} result="f" />
          <feComposite in="f" in2="b" operator="in" result="fh" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="fh" /></feMerge>
        </filter>
      </defs>
      <g filter={`url(#ly-${id})`}>{children}</g>
    </g>
  );
};
// v7: draw children in SCREEN coordinates (1080x1920) inside a shot: labels/stamps never get cropped by camera moves
export const Screen: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cam = React.useContext(CamCtx);
  if (!cam.par) return <g>{children}</g>;
  return <g transform={`translate(${cam.fx} ${cam.fy}) scale(${1 / cam.zoom}) translate(-540 -960)`}>{children}</g>;
};
// a local focus override for one sub-shot (cuts inside a beat can each have their own focus plane)
export const Focus: React.FC<{ f: number; children: React.ReactNode }> = ({ f, children }) => {
  const cam = React.useContext(CamCtx);
  return <CamCtx.Provider value={{ ...cam, focus: f }}>{children}</CamCtx.Provider>;
};
// invisible microwaves made visible: concentric arcs spreading from a source, fading out
export const Waves: React.FC<{ x: number; y: number; t: number; dir?: number; spread?: number; n?: number; len?: number; color?: string; op?: number; speed?: number }> =
  ({ x, y, t, dir = 0, spread = 70, n = 6, len = 700, color = "#FF9A5A", op = 0.55, speed = 7 }) => (
  <g transform={`translate(${x} ${y}) rotate(${dir})`} style={{ mixBlendMode: "screen" }} fill="none" strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => { const r = ((t * speed + (i * len) / n) % len) + 20, k = 1 - r / len, a = (spread / 2) * (Math.PI / 180);
      return <path key={i} d={`M${Math.cos(-a) * r} ${Math.sin(-a) * r} A ${r} ${r} 0 0 1 ${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke={color} strokeWidth={10 * k + 3} opacity={op * k} />; })}
  </g>
);
