// Stickbelievable: the channel's stickman. Tapered ink limbs, a big paper head with a three-quarter face,
// and one signature trait in the accent colour (scarf, aviator goggles or professor glasses + bow tie).
// Palette: parchment paper, charcoal ink, one accent. Origin = between the feet on the ground, facing +x.
import React from "react";

export const PAPER = "#F4F1EA", PAPER_D = "#E8E1D2", INK = "#1E1E1E", INK_BACK = "#5A554D";
export const HEAD = "#FBF8F1", SHADE = "#E4DBCB";
export type Trait = "scarf" | "aviator" | "professor" | "none";
export const ACCENT: Record<Trait, string> = { scarf: "#D7263D", aviator: "#F2A007", professor: "#1F8A8A", none: "#D7263D" };
export const TRAIT_NAME: Record<Trait, string> = { scarf: "THE SCARF", aviator: "THE AVIATOR", professor: "THE PROFESSOR", none: "" };
// costume kit for the story cast (the star keeps his scarf; everyone else is told apart by hat + shirt)
export type Hat = "none" | "bowler" | "top" | "miner" | "cap" | "hood" | "army" | "medic" | "lady" | "driver" | "navy" | "newsboy" | "chef" | "victorian" | "flat" | "ranger" | "veil" | "fedora" | "peaked" | "crown" | "slouch" | "farmer" | "snoopy" | "pilot" | "headset";
// v9 scene light: dir = +1 light from screen right, -1 from screen left; rim = rim-light colour; long = cast shadow length (0..1)
export const LightCtx = React.createContext<{ dir: number; rim: string; op: number; long: number } | null>(null);
// v9 storyboard hand check: characters with both hands on the same side of the body get a red ring (unless twoHands)
export const CheckCtx = React.createContext(false);
export type Grip = "rest" | "open" | "fist" | "hold" | "point" | "pinch" | "thumb";
// v9 four-finger cartoon hand. Origin = wrist, +x = along the forearm; th = which side the thumb is on (+1 below, -1 above)
export const Hand4: React.FC<{ grip?: Grip; c?: string; th?: number; s?: number; sw?: number }> = ({ grip = "rest", c = "#FBF8F1", th = -1, s = 1, sw = 4 }) => {
  const W = 8.5, OW = W + sw * 1.6;
  const fing: [number, number, number, number][] = grip === "open" ? [[18, -8, 16, -26], [21, -1, 18, -4], [19, 7, 15, 20]]
    : grip === "point" ? [[16, -6, 20, -4]] : grip === "rest" ? [[18, -7, 11, 22], [19, 0, 12, 28], [17, 7, 10, 36]] : [];
  const tip = (f: [number, number, number, number]) => [f[0] + Math.cos(f[3] * D) * f[2], f[1] + Math.sin(f[3] * D) * f[2]];
  const thumb: [number, number, number, number] = grip === "open" ? [6, th * 9, 13, th * 62] : grip === "fist" || grip === "hold" || grip === "point" ? [8, th * 8, 11, th * -20] : [6, th * 9, 10, th * 40];
  const caps = (f: [number, number, number, number], w: number, col: string) => { const e = tip(f); return <path d={`M${f[0]} ${f[1]} L ${e[0]} ${e[1]}`} stroke={col} strokeWidth={w} strokeLinecap="round" />; };
  const fist = grip === "fist" || grip === "hold" || grip === "point";
  return (
    <g transform={`scale(${s})`}>
      {[...fing, thumb].map((f, i) => <g key={`o${i}`}>{caps(f, OW, INK)}</g>)}
      {fist ? <rect x={1} y={-12} width={24} height={24} rx={10} fill={c} stroke={INK} strokeWidth={sw} /> : <ellipse cx={11} cy={0} rx={12} ry={11} fill={c} stroke={INK} strokeWidth={sw} />}
      {[...fing, thumb].map((f, i) => <g key={`f${i}`}>{caps(f, W, c)}</g>)}
      {fist && <path d="M22 -6 Q 26 -3 22 0 M22 1 Q 26 4 22 7" fill="none" stroke={INK} strokeWidth={sw * 0.55} strokeLinecap="round" opacity={0.6} />}
      {grip === "hold" && <ellipse cx={13} cy={th * -1} rx={4} ry={7} fill={shadeOf(c, 0.55)} />}
      {grip === "open" && <path d="M19 -4 L 24 -3 M19 3 L 24 5" stroke={INK} strokeWidth={sw * 0.5} strokeLinecap="round" opacity={0.5} />}
      <path d="M4 -6 Q 10 -10 16 -7" fill="none" stroke="#fff" strokeWidth={2.6} opacity={0.5} strokeLinecap="round" />
    </g>
  );
};
// v11 (Short #13): clean cartoon glove. One merged silhouette (ink pass, then fill pass), even finger widths and lengths,
// fingers fanned symmetrically, a round palm, a thumb on the th side. Origin = wrist, +x = along the forearm.
type Cap = [number, number, number, number, number]; // x, y, angle (deg), length, width
export const Glove: React.FC<{ grip?: Grip; c?: string; th?: number; s?: number; sw?: number }> = ({ grip = "rest", c = "#FBF8F1", th = -1, s = 1, sw = 4 }) => {
  const fist = grip === "fist" || grip === "hold" || grip === "point";
  const palm = "M2 -11 C 8 -15 21 -15 25 -7 C 28 -1 27 7 22 11 C 15 15 7 15 2 11 C -1 5 -1 -5 2 -11 Z";
  const caps: Cap[] = [];
  if (grip === "open") [-24, -8, 8, 24].forEach((a, i) => caps.push([19, -8.4 + i * 5.6, a, [13, 15, 15, 13][i], 8]));
  if (grip === "rest") [-6.5, 0, 6.5].forEach((y) => caps.push([21, y, -th * 30, 8, 8.4]));
  if (fist) [-8, -2.7, 2.7, 8].forEach((y) => caps.push([23, y, 0, 0.6, 7.6]));
  if (grip === "point") caps.push([22, th * 6, 0, 17, 7.6]);
  caps.push(grip === "open" ? [10, th * 9, th * 58, 11, 8.4] : fist ? [11, th * 9, th * -18, 11, 8.4] : [10, th * 9, th * 32, 10, 8.4]);
  const seg = ([x, y, a, l]: Cap) => `M${x} ${y} L ${(x + Math.cos(a * D) * l).toFixed(2)} ${(y + Math.sin(a * D) * l).toFixed(2)}`;
  return (
    <g transform={`scale(${s})`}>
      <path d={palm} fill={INK} stroke={INK} strokeWidth={sw * 2} strokeLinejoin="round" />
      {caps.map((k, i) => <path key={`o${i}`} d={seg(k)} stroke={INK} strokeWidth={k[4] + sw * 2} strokeLinecap="round" />)}
      <path d={palm} fill={c} />
      {caps.map((k, i) => <path key={`f${i}`} d={seg(k)} stroke={c} strokeWidth={k[4]} strokeLinecap="round" />)}
      {fist && <path d="M21 -5.3 Q 25 -5.3 26 -5.3 M21 0 H 26.5 M21 5.3 H 26" stroke={INK} strokeWidth={sw * 0.45} strokeLinecap="round" opacity={0.45} />}
      {grip === "rest" && <path d={`M20 -3.2 L 25 ${-3.2 - th * 2.5} M20 3.2 L 25 ${3.2 - th * 2.5}`} stroke={INK} strokeWidth={sw * 0.45} strokeLinecap="round" opacity={0.45} />}
      <path d="M6 -9 Q 13 -12 19 -9" fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.65} strokeLinecap="round" />
    </g>
  );
};
// v14 (owner 2026-12-22 "hands, arms, legs and face perfect and clear"): classic cartoon glove. Rolled cuff, a fuller palm,
// fingers drawn back-to-front with their own outlines (each finger reads), a clear thumb, three stitch lines on the back,
// knuckle bumps on a fist, a shadow side and a highlight. Origin = wrist, +x = along the forearm, th = thumb side.
export const Glove14: React.FC<{ grip?: Grip; c?: string; th?: number; s?: number; sw?: number; part?: "all" | "back" | "front"; up?: number }> = ({ grip = "rest", c = "#FBF8F1", th = -1, s = 1, sw = 4, part = "all", up }) => {
  // v15: pinch = index + thumb tips meet in front (holding something small), thumb = thumbs-up fist
  // patch 2026-12-24 (owner GLOBAL PATCH RULES, same hand style): a tapered wrist instead of the boxy cuff; the thumbs-up thumb grows out of
  // the top of the fist and points to the sky (`up` = local angle of world up); the pinch is a curled index whose tip rests on the thumb tip;
  // held props sit between part="back" (palm) and part="front" (fingers wrapped in front), so the fingers really close around them
  const fist = grip === "fist" || grip === "hold" || grip === "point" || grip === "pinch" || grip === "thumb", sh = shadeOf(c, 0.86), o = sw * 2;
  const palm = "M1 -13 C 9 -17 24 -16 29 -7 C 32 0 31 9 25 13 C 17 18 7 17 1 13 C -2 6 -2 -6 1 -13 Z";
  const wrist = "M-9 -9.5 C -5 -10.5 -1 -12 3 -12.5 L 3 12.5 C -1 12 -5 10.5 -9 9.5 Q -10.5 0 -9 -9.5 Z";
  // fingers: [x, y, angle, length, width]; drawn far side first so each finger's outline sits on the one behind it
  const F: Cap[] = [];
  if (grip === "open") [-26, -9, 8, 25].forEach((a, i) => F.push([24, -9.5 + i * 6.3, a, [12, 15, 15.5, 13][i], 7.4]));
  if (grip === "rest") [-7.2, 0, 7.2].forEach((y, i) => F.push([26, y, -th * (22 + i * 6), [9.5, 11, 10][i], 7.6]));
  if (fist) [-9.3, -3.1, 3.1, 9.3].filter((y) => !(grip === "pinch" && y * th > 6)).forEach((y) => F.push([28, y, 0, 1.5, 7.2]));
  if (grip === "point") F.push([26, th * 7, 0, 19, 7.2]);
  const T: Cap = grip === "open" ? [12, th * 10, th * 60, 12, 8] : fist ? [14, th * 10.5, th * -26, 10, 8.2] : [12, th * 10, th * 36, 11, 8];
  const seg = ([x, y, a, l]: Cap) => `M${x} ${y} L ${(x + Math.cos(a * D) * l).toFixed(2)} ${(y + Math.sin(a * D) * l).toFixed(2)}`;
  const order = th < 0 ? [...F].reverse() : F;
  const two = (d: string, w: number) => <g><path d={d} fill="none" stroke={INK} strokeWidth={w + o} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>;
  // thumbs-up: base on the thumb side of the fist, two joints, aimed at the sky but never through the hand
  const upThumb = (() => { if (grip !== "thumb") return null; const side = th * 90, a0 = up === undefined ? side : side + Math.max(-55, Math.min(55, ((up - side + 540) % 360) - 180));
    const b: P = [15, th * 9.5], j: P = [b[0] + Math.cos(a0 * D) * 9, b[1] + Math.sin(a0 * D) * 9], tp: P = [j[0] + Math.cos((a0 - th * 8) * D) * 8.5, j[1] + Math.sin((a0 - th * 8) * D) * 8.5];
    const nl: P = [tp[0] - Math.cos(a0 * D) * 3, tp[1] - Math.sin(a0 * D) * 3];
    return <g>{two(`M${b[0]} ${b[1]} L ${j[0].toFixed(2)} ${j[1].toFixed(2)} L ${tp[0].toFixed(2)} ${tp[1].toFixed(2)}`, 8.4)}
      <path d={`M${(nl[0] - 2.2).toFixed(2)} ${nl[1].toFixed(2)} L ${(nl[0] + 2.2).toFixed(2)} ${nl[1].toFixed(2)}`} stroke={INK} strokeWidth={1.4} opacity={0.45} strokeLinecap="round" transform={`rotate(${a0 + 90} ${nl[0].toFixed(2)} ${nl[1].toFixed(2)})`} /></g>; })();
  // pinch: thumb along the side, the index curls down so the two pads meet in front of the knuckles
  // (a small open loop between the knuckles, the curled index and the thumb shows it is a pinch, not a fist)
  const pinch = grip === "pinch" ? <g>{two(`M14 ${th * 12} L 26 ${th * 15.5} L 38 ${th * 14}`, 7.4)}
    {two(`M27 ${th * 3.5} L 38 ${th * 5} L 40.5 ${th * 11.5}`, 6.8)}
    <path d={`M36 ${th * 5.6} q 2.4 0.6 3 2.4`} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.45} strokeLinecap="round" /></g> : null;
  const back = part !== "front", front = part !== "back";
  return (
    <g transform={`scale(${s})`}>
      {back && <><path d={wrist} fill={c} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      <path d={palm} fill={INK} stroke={INK} strokeWidth={o} strokeLinejoin="round" />
      {!fist && <path d={seg(T)} stroke={INK} strokeWidth={T[4] + o} strokeLinecap="round" />}
      <path d={palm} fill={c} />
      <path d={th < 0 ? "M4 6 C 10 14 20 14 27 8 C 26 12 20 16 12 16 C 7 16 3 12 4 6 Z" : "M4 -6 C 10 -14 20 -14 27 -8 C 26 -12 20 -16 12 -16 C 7 -16 3 -12 4 -6 Z"} fill={sh} opacity={0.9} /></>}
      {fist ? <>{/* curled fingers: one merged row of knuckles wrapped in front (and in front of a held prop), then the thumb */}
        {front && <>{F.map((k, i) => <path key={`o${i}`} d={seg(k)} stroke={INK} strokeWidth={k[4] + o} strokeLinecap="round" />)}
        {part === "front" ? <path d="M15 -12.6 C 22 -14.6 28 -13 30 -7 C 32 0 31 8 26 12.6 C 21 15 16 14 15 12.6 Q 13 0 15 -12.6 Z" fill={c} stroke={INK} strokeWidth={sw * 0.7} /> : <path d={palm} fill={c} />}
        {F.map((k, i) => <path key={`f${i}`} d={seg(k)} stroke={c} strokeWidth={k[4]} strokeLinecap="round" />)}
        <path d={grip === "pinch" ? `M24 ${-th * 6.2} h 9.5 M24 0 h 10` : "M24 -6.2 h 9.5 M24 0 h 10 M24 6.2 h 9.5"} stroke={INK} strokeWidth={sw * 0.6} strokeLinecap="round" opacity={0.7} />
        {grip === "thumb" ? upThumb : grip === "pinch" ? pinch : <><path d={seg(T)} stroke={INK} strokeWidth={T[4] + o} strokeLinecap="round" /><path d={seg(T)} stroke={c} strokeWidth={T[4]} strokeLinecap="round" /></>}</>}</>
        : front && <>{order.map((k, i) => <g key={i}><path d={seg(k)} stroke={INK} strokeWidth={k[4] + o} strokeLinecap="round" /><path d={seg(k)} stroke={c} strokeWidth={k[4]} strokeLinecap="round" /></g>)}
        <path d={seg(T)} stroke={c} strokeWidth={T[4]} strokeLinecap="round" /></>}
      {front && !fist && <path d="M8 -6 L 16 -6.5 M8 0 L 17 0 M8 6 L 16 6.5" stroke={INK} strokeWidth={sw * 0.5} strokeLinecap="round" opacity={0.55} />}
      {back && <path d={th < 0 ? "M5 -10 Q 14 -14 22 -10" : "M5 10 Q 14 14 22 10"} fill="none" stroke="#fff" strokeWidth={2.8} opacity={0.75} strokeLinecap="round" />}
    </g>
  );
};
// v14 point-of-view arm (hands entering the frame from below): coat sleeve with a shadow side and highlight, an elbow fold,
// a cuff band, a big Glove14. (x0, y0) = where the arm enters the frame, (x, y) = wrist; s = glove scale; a = hand angle
export const PovArm: React.FC<{ x0: number; y0: number; x: number; y: number; grip?: Grip; s?: number; a?: number; th?: number; sleeve?: string; cuff?: string; bend?: number; skin?: string; prop?: React.ReactNode }> =
  ({ x0, y0, x, y, grip = "hold", s = 4, a, th = -1, sleeve = "#F3F1EA", cuff, bend = 1, skin, prop }) => {
  const ang = a ?? Math.atan2(y - y0, x - x0) * 180 / Math.PI, dx = x - x0, dy = y - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const nx = -uy, ny = ux, mx = (x0 + x) / 2 + nx * 40 * bend, my = (y0 + y) / 2 + ny * 40 * bend;
  const W = 30 * s, ex = x - ux * 6 * s, ey = y - uy * 6 * s, cx = x - ux * 20 * s, cy = y - uy * 20 * s;
  const d = `M${x0} ${y0} Q ${mx} ${my} ${cx} ${cy}`, sh = shadeOf(sleeve, 0.82);
  const off = (k: number) => `M${x0 + nx * W * k} ${y0 + ny * W * k} Q ${mx + nx * W * k} ${my + ny * W * k} ${cx + nx * W * k} ${cy + ny * W * k}`;
  return <g>
    <path d={d} stroke={INK} strokeWidth={W + 12} fill="none" strokeLinecap="round" />
    <path d={d} stroke={sleeve} strokeWidth={W} fill="none" strokeLinecap="round" />
    <path d={off(0.3)} stroke={sh} strokeWidth={W * 0.34} fill="none" strokeLinecap="round" opacity={0.75} />
    <path d={off(-0.26)} stroke="#fff" strokeWidth={W * 0.09} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d={`M${mx - ux * 30 + nx * W * 0.05} ${my - uy * 30 + ny * W * 0.05} Q ${mx + nx * W * 0.32} ${my + ny * W * 0.32} ${mx + ux * 30 + nx * W * 0.05} ${my + uy * 30 + ny * W * 0.05}`} stroke={shadeOf(sleeve, 0.7)} strokeWidth={5} fill="none" strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={INK} strokeWidth={W * 1.1 + 12} strokeLinecap="round" />
    <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={cuff ?? sh} strokeWidth={W * 1.1} strokeLinecap="round" />
    {/* prop (in hand space, glove units x s) sits between the palm and the wrapped fingers */}
    <g transform={`translate(${x} ${y}) rotate(${ang})`}>{prop ? <><Glove14 grip={grip} s={s} th={th} up={-90 - ang} c={skin} part="back" />{prop}<Glove14 grip={grip} s={s} th={th} up={-90 - ang} c={skin} part="front" /></>
      : <Glove14 grip={grip} s={s} th={th} up={-90 - ang} c={skin} />}</g>
  </g>;
};
export type Kit = { hat?: Hat; stache?: boolean; shirt?: string; stripes?: boolean; bow?: boolean; lamp?: number; medal?: boolean; skin?: string;
  coat?: "lab" | "suit"; tie?: string; glasses?: boolean; hair?: "side" | "crew" | "bald" | "bun" | "curls"; dress?: string;
  hairC?: string; lips?: boolean; lashes?: boolean; pearls?: boolean; apron?: string;
  // v5 (Short #5): cloth limbs, shoes, soft-shaded head, skin hands, soft ground shadow
  sleeve?: string; pants?: string; shoe?: string; soft?: boolean; pocket?: string;
  // v6 (Short #6): slim tailored body. Both legs sit UNDER a shaped shirt (no leg cap poking out over the hem), joined by a
  // trouser seat; slimmer cloth limbs (1.25x, thin outline); shaped torso (rounded shoulders, waist, hem).
  // gown = floor-length Victorian skirt with bustle (legs hidden); puff = leg-of-mutton sleeves; lace = high lace collar
  body?: "v6" | "v7" | "v8" | "v9" | "v10" | "v11" | "v13" | "v14" | "v15" | "v16"; gown?: string; puff?: boolean; lace?: boolean; belt?: string;
  // v7 (Short #7): smooth curved limbs (no elbow/knee hinge), idle breathing + sway; mask = WWI gas mask; still = no idle motion
  mask?: boolean; still?: boolean;
  // v9 (Short #10): front + back shoulder (one arm each side of the body), 4-finger hands with grips, rim light + cast shadow from
  // LightCtx, beard, Victorian hat with a hatpin, knee breeches + socks; twoHands = both hands on one side is intended (steering, pushing)
  beard?: string; hatpin?: number; knee?: string; twoHands?: boolean;
  // v10 (Short #12): soft volume shading on torso + head, shadow under the hat brim, chin beard that leaves the mouth clear,
  // brighter sleeve highlight on dark cloth (arms read against a dark coat), white shirt cuffs, heeled shoes with a sole,
  // frock = knee-length coat skirt with a waist seam; cuffs = shirt-cuff colour at the wrists
  frock?: boolean; cuffs?: string;
  // v12 face (Short #15, owner 2026-12-13: "mouths too big and messy"): small clean mouths (no tongues, no giant open shapes),
  // finer brows; everything else as the body version says
  face?: "v12";
  // badges (Short #20): any drawing pinned on the chest (medals); follows the torso, drawn at 0.5 body scale, origin = pin point
  badges?: React.ReactNode };
// face extras drawn on top of the head
export type FaceFx = "sweat" | "blush" | "vein" | "tears" | "steam" | "sparkle" | "dizzy";
// darken a #rrggbb colour (shadow side of cloth, skin)
export const lum = (hex: string) => (parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.59 + parseInt(hex.slice(5, 7), 16) * 0.11) / 255;
export const shadeOf = (hex: string, k = 0.84) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
export const CANVAS = "#BDB194", JACKET = "#3B3733";

export type Pose = {
  lean: number; tilt: number; hipY: number;
  armL: [number, number]; armR: [number, number]; legL: [number, number]; legR: [number, number];
  sx?: number; sy?: number;
  // v13 (Short #18, owner 2026-12-16 "real-world movement physics"), read only by body "v13":
  // hipX = weight shift; footL/footR = ankle targets in body space (feet stay planted, legs solved by IK);
  // ftL/ftR = foot pitch in degrees (+ heel up / toe down, - toe up); wrL/wrR = wrist bend (overrides the automatic wrist)
  hipX?: number; footL?: [number, number]; footR?: [number, number];
  // patch 2026-12-24: hand targets as offsets from the head centre in the head's own frame (x forward, y down): two-bone arm IK puts
  // the hand exactly there (binoculars at the eyes, hands on the ears, a cup at the mouth); hk = 0..1 blends in from the angle pose
  hR?: [number, number]; hL?: [number, number]; hk?: number; ftL?: number; ftR?: number; wrL?: number; wrR?: number;
};
export type Expr = "calm" | "happy" | "shocked" | "angry" | "worried" | "sly" | "determined"
  | "laugh" | "sad" | "scared" | "smug" | "wink" | "furious" | "starry"
  // v15 (owner 2026-12-24 "upgrade expressions"): thinking faces for invention stories
  | "curious" | "puzzled" | "aha" | "proud" | "focused";

export const POSE: Record<string, Pose> = {
  stand: { lean: 0, tilt: 0, hipY: 0, armL: [-12, 6], armR: [12, -6], legL: [-6, 2], legR: [6, -2] },
  hero: { lean: 3, tilt: 7, hipY: 0, armL: [-38, 100], armR: [28, 78], legL: [-9, 4], legR: [11, -5] },
  run: { lean: 16, tilt: -4, hipY: -14, armL: [-52, 80], armR: [62, 72], legL: [-32, -82], legR: [58, -72] },
  shock: { lean: -6, tilt: -9, hipY: 46, armL: [-122, -38], armR: [124, 36], legL: [-22, -42], legR: [30, -52], sx: 0.94, sy: 1.07 },
  aha: { lean: -3, tilt: 9, hipY: 0, armL: [-34, 98], armR: [138, 22], legL: [-7, 3], legR: [13, -6] },
  think: { lean: 2, tilt: 12, hipY: 0, armL: [-20, 120], armR: [20, 150], legL: [-5, 2], legR: [9, -3] },
};

const D = Math.PI / 180;
const smooth = (k: number) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };
const R = 72, TORSO = 112, UPPER = 64, LOWER = 60, THIGH = 74, SHIN = 72, HIP = THIGH + SHIN + 6;
type P = [number, number];
const dv = (a: number, L: number): P => [Math.sin(a * D) * L, Math.cos(a * D) * L];
const add = (p: P, q: P): P => [p[0] + q[0], p[1] + q[1]];
const mul = (p: P, k: number): P => [p[0] * k, p[1] * k];
const sub = (p: P, q: P): P => [p[0] - q[0], p[1] - q[1]];

// a tapered ink stroke from a (width w0) to b (width w1), with round ends
export const Seg: React.FC<{ a: P; b: P; w0: number; w1: number; fill?: string }> = ({ a, b, w0, w1, fill = INK }) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  const pts = [[a[0] + nx * w0 / 2, a[1] + ny * w0 / 2], [b[0] + nx * w1 / 2, b[1] + ny * w1 / 2], [b[0] - nx * w1 / 2, b[1] - ny * w1 / 2], [a[0] - nx * w0 / 2, a[1] - ny * w0 / 2]];
  return <g fill={fill}><polygon points={pts.map((p) => p.join(",")).join(" ")} /><circle cx={a[0]} cy={a[1]} r={w0 / 2} /><circle cx={b[0]} cy={b[1]} r={w1 / 2} /></g>;
};

// a flowing ribbon (scarf tails): points along the centre line, width by position 0..1
export const Ribbon: React.FC<{ pts: P[]; w: (s: number) => number; fill: string; sw?: number }> = ({ pts, w, fill, sw = 5 }) => {
  const L: P[] = [], Rr: P[] = [];
  pts.forEach((p, i) => {
    const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)];
    const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, ww = w(i / (pts.length - 1)) / 2;
    L.push([p[0] + nx * ww, p[1] + ny * ww]); Rr.push([p[0] - nx * ww, p[1] - ny * ww]);
  });
  const d = "M" + L.map((p) => p.join(" ")).join(" L") + " L" + Rr.reverse().map((p) => p.join(" ")).join(" L") + " Z";
  return <path d={d} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />;
};

// v7: a smooth filled tube along a polyline (variable width, round ends, no outline seams)
export const Tube: React.FC<{ pts: P[]; w: (s: number) => number; fill: string; op?: number }> = ({ pts, w, fill, op }) => {
  const L: P[] = [], Rr: P[] = [], n = pts.length - 1;
  pts.forEach((p, i) => {
    const q = pts[Math.min(i + 1, n)], o = pts[Math.max(i - 1, 0)];
    const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, ww = w(i / n) / 2;
    L.push([p[0] + nx * ww, p[1] + ny * ww]); Rr.push([p[0] - nx * ww, p[1] - ny * ww]);
  });
  const d = "M" + L.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L") + " L" + Rr.reverse().map((p) => p.map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
  return <g fill={fill} opacity={op}><path d={d} /><circle cx={pts[0][0]} cy={pts[0][1]} r={w(0) / 2} /><circle cx={pts[n][0]} cy={pts[n][1]} r={w(1) / 2} /></g>;
};
// a point on the quadratic curve a -> c bent through (near) b
const bend = (a: P, b: P, c: P): ((s: number) => P) => { const q = add(mul(b, 1.5), mul(add(a, c), -0.25));
  return (s) => [(1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * q[0] + s * s * c[0], (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * q[1] + s * s * c[1]]; };
const hashId = (id: string) => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 997; return h; };

// ---------- face ----------
const EYES: P[] = [[-8, -2], [36, -2]];
const LIP = "#9E2B3A";
const star = (x: number, y: number, r: number) => Array.from({ length: 10 }).map((_, k) => { const a = (k * 36 - 90) * D, rr = k % 2 ? r * 0.45 : r; return `${k ? "L" : "M"}${x + Math.cos(a) * rr} ${y + Math.sin(a) * rr}`; }).join(" ") + "Z";
const Eye: React.FC<{ c: P; i: number; expr: Expr; id: string; look: number; skin?: string; blink?: boolean; lash?: boolean; jit?: number }> = ({ c, i, expr, id, look, skin = HEAD, blink, lash, jit = 0 }) => {
  const big = expr === "shocked" || expr === "scared" || expr === "starry" || expr === "aha";
  const rx = big ? 16 : 14, ry = big ? 22 : 18;
  const inner = i === 0 ? 1 : -1; // which way is the nose side
  const ox = c[0] - inner * rx, ix = c[0] + inner * rx;
  const lashes = lash ? <path d={`M${ox + inner * 2} ${c[1] - ry * 0.45} l ${-inner * 13} -8 M${ox + inner * 6} ${c[1] - ry * 0.8} l ${-inner * 10} -13`} stroke={INK} strokeWidth={4.5} strokeLinecap="round" fill="none" /> : null;
  const closed = expr === "laugh" || expr === "proud" ? "up" : blink || (expr === "wink" && i === 1) ? "down" : null;
  if (closed) return <g>{closed === "up"
    ? <path d={`M${c[0] - rx} ${c[1] + 5} Q ${c[0]} ${c[1] - ry * 1.15} ${c[0] + rx} ${c[1] + 5}`} fill="none" stroke={INK} strokeWidth={6.5} strokeLinecap="round" />
    : <path d={`M${c[0] - rx} ${c[1] + 1} Q ${c[0]} ${c[1] + ry * 0.75} ${c[0] + rx} ${c[1] + 1}`} fill="none" stroke={INK} strokeWidth={6.5} strokeLinecap="round" />}{lashes}</g>;
  const pr = expr === "scared" ? 3.6 : expr === "aha" ? 5.6 : big ? 4.8 : expr === "focused" ? 5.2 : 6.5;
  const py = expr === "sly" || expr === "smug" ? 6 : expr === "sad" ? 8 : expr === "curious" || expr === "puzzled" ? -2 : 3;
  const lx = look + jit;
  const cid = `${id}-eye${i}`;
  // eyelid: y of the lid line at the outer and inner corner (relative to eye centre), or null
  const lid: [number, number] | null =
    expr === "angry" || expr === "furious" ? [-ry - 2, -4] : expr === "determined" ? [-ry + 2, -7] : expr === "sly" || expr === "smug" ? [-3, -3]
      : expr === "worried" ? [-6, -ry] : expr === "sad" ? [-2, -ry + 2] : expr === "focused" ? [-ry * 0.55, -ry * 0.55]
      : expr === "puzzled" && i === 0 ? [-ry * 0.45, -ry * 0.6] : null;
  return (
    <g>
      <defs><clipPath id={cid}><ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} /></clipPath></defs>
      <ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} fill="#ffffff" />
      <g clipPath={`url(#${cid})`}>
        <ellipse cx={c[0]} cy={c[1] - ry * 0.55} rx={rx} ry={ry * 0.5} fill="#000" opacity={0.08} />
        {expr === "starry"
          ? <path d={star(c[0] + lx, c[1] + 2, 12)} fill="#F2B705" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          : <><circle cx={c[0] + lx} cy={c[1] + py} r={pr} fill={INK} />
            <circle cx={c[0] + lx + pr * 0.35} cy={c[1] + py - pr * 0.4} r={Math.max(1.4, pr * 0.34)} fill="#ffffff" />
            <circle cx={c[0] + lx - pr * 0.4} cy={c[1] + py + pr * 0.45} r={Math.max(0.8, pr * 0.16)} fill="#ffffff" /></>}
        {lid && <path d={`M${ox - 4} ${c[1] - ry - 6} L${ix + 4 * inner} ${c[1] - ry - 6} L${ix + 4 * inner} ${c[1] + lid[1]} L${ox - 4 * inner} ${c[1] + lid[0]} Z`} fill={skin} />}
        {lid && <path d={`M${ox - 4 * inner} ${c[1] + lid[0]} L${ix + 4 * inner} ${c[1] + lid[1]}`} stroke={INK} strokeWidth={4} />}
      </g>
      <ellipse cx={c[0]} cy={c[1]} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={4} />
      {lashes}
    </g>
  );
};
const Brow: React.FC<{ c: P; i: number; expr: Expr; fine?: boolean }> = ({ c, i, expr, fine }) => {
  const inner = i === 0 ? 1 : -1, y = c[1] - 32;
  const o: P = [c[0] - inner * 14, y], n: P = [c[0] + inner * 12, y];
  let d: string, w = 8;
  switch (expr) {
    case "shocked": case "starry": d = `M${o[0]} ${y - 12} Q ${c[0]} ${y - 24} ${n[0]} ${y - 12}`; break;
    case "scared": d = `M${o[0]} ${y - 4} Q ${c[0]} ${y - 14} ${n[0]} ${y - 20}`; break;
    case "happy": case "laugh": case "wink": d = `M${o[0]} ${y - 2} Q ${c[0]} ${y - 13} ${n[0]} ${y - 3}`; break;
    case "angry": d = `M${o[0]} ${y - 8} L ${n[0]} ${y + 8}`; break;
    // v15: curious = one brow arched high; puzzled = one up, one pulled down; aha = both shot up; proud = relaxed high; focused = low and flat
    case "curious": d = i === 1 ? `M${o[0]} ${y - 12} Q ${c[0]} ${y - 26} ${n[0]} ${y - 14}` : `M${o[0]} ${y} Q ${c[0]} ${y - 6} ${n[0]} ${y}`; break;
    case "puzzled": d = i === 1 ? `M${o[0]} ${y - 10} Q ${c[0]} ${y - 22} ${n[0]} ${y - 12}` : `M${o[0]} ${y - 2} L ${n[0]} ${y + 6}`; break;
    case "aha": d = `M${o[0]} ${y - 14} Q ${c[0]} ${y - 28} ${n[0]} ${y - 16}`; break;
    case "proud": d = `M${o[0]} ${y - 6} Q ${c[0]} ${y - 16} ${n[0]} ${y - 8}`; break;
    case "focused": d = `M${o[0]} ${y + 2} Q ${c[0]} ${y - 2} ${n[0]} ${y + 5}`; break;
    case "furious": d = `M${o[0]} ${y - 14} L ${n[0]} ${y + 12}`; w = 11; break;
    case "determined": d = `M${o[0]} ${y - 4} L ${n[0]} ${y + 4}`; break;
    case "worried": case "sad": d = `M${o[0]} ${y + 4} Q ${c[0]} ${y - 2} ${n[0]} ${y - 10}`; break;
    case "sly": case "smug": d = i === 1 ? `M${o[0]} ${y - 8} Q ${c[0]} ${y - 20} ${n[0]} ${y - 8}` : `M${o[0]} ${y + 2} L ${n[0]} ${y + 2}`; break;
    default: d = `M${o[0]} ${y} Q ${c[0]} ${y - 7} ${n[0]} ${y}`;
  }
  return <path d={d} fill="none" stroke={INK} strokeWidth={fine ? w * 0.72 : w} strokeLinecap="round" />;
};
const Mouth: React.FC<{ expr: Expr; accent: string; talk?: number; lips?: boolean }> = ({ expr, talk = 0, lips }) => {
  const x = 14, y = 34, lc = lips ? LIP : INK;
  const Tongue = ({ cy, rx }: { cy: number; rx: number }) => <ellipse cx={x + 2} cy={cy} rx={rx} ry={rx * 0.5} fill="#c8484f" />;
  if (talk > 0.05 && !["shocked", "scared", "laugh", "furious"].includes(expr)) {
    const h = 5 + 15 * talk;
    return <g><ellipse cx={x} cy={y + 4} rx={13 + 3 * talk} ry={h} fill={INK} stroke={lc} strokeWidth={lips ? 4 : 0} />{h > 10 && <Tongue cy={y + 4 + h * 0.5} rx={8} />}</g>;
  }
  switch (expr) {
    case "happy": case "starry": return <g><path d={`M${x - 20} ${y - 4} Q ${x} ${y + 24} ${x + 20} ${y - 4} Z`} fill={INK} stroke={lc} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x - 8} ${y + 10} Q ${x} ${y + 2} ${x + 9} ${y + 10} Q ${x} ${y + 16} ${x - 8} ${y + 10} Z`} fill="#c8484f" /></g>;
    case "laugh": return <g><path d={`M${x - 27} ${y - 8} Q ${x} ${y + 42} ${x + 27} ${y - 8} Z`} fill={INK} stroke={lc} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x - 22} ${y - 6} L ${x + 22} ${y - 6} L ${x + 19} ${y + 2} L ${x - 19} ${y + 2} Z`} fill="#ffffff" /><Tongue cy={y + 18} rx={11} /></g>;
    case "shocked": return <ellipse cx={x} cy={y + 6} rx={10} ry={14} fill={INK} stroke={lc} strokeWidth={lips ? 4 : 0} />;
    case "scared": return <g><rect x={x - 19} y={y - 2} width={38} height={26} rx={9} fill={INK} stroke={lc} strokeWidth={4} />
      <path d={`M${x - 15} ${y + 2} H ${x + 15} V ${y + 8} H ${x - 15} Z`} fill="#ffffff" /><path d={`M${x - 15} ${y + 22} H ${x + 15} V ${y + 17} H ${x - 15} Z`} fill="#ffffff" /></g>;
    case "furious": return <g><path d={`M${x - 28} ${y - 6} L ${x + 28} ${y - 10} L ${x + 19} ${y + 32} L ${x - 19} ${y + 32} Z`} fill={INK} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x - 24} ${y - 4} L ${x + 24} ${y - 8} L ${x + 23} ${y + 1} L ${x - 23} ${y + 5} Z`} fill="#ffffff" /><Tongue cy={y + 26} rx={11} /></g>;
    case "angry": return <g><rect x={x - 18} y={y - 2} width={36} height={16} rx={6} fill="#ffffff" stroke={INK} strokeWidth={4} /><line x1={x - 16} y1={y + 6} x2={x + 16} y2={y + 6} stroke={INK} strokeWidth={3} /></g>;
    case "worried": return <path d={`M${x - 18} ${y + 6} q 6 -7 12 0 q 6 7 12 0 q 6 -7 12 0`} fill="none" stroke={lc} strokeWidth={5} strokeLinecap="round" />;
    case "sad": return <path d={`M${x - 16} ${y + 12} Q ${x} ${y - 4} ${x + 16} ${y + 12}`} fill="none" stroke={lc} strokeWidth={6} strokeLinecap="round" />;
    case "sly": case "smug": return <g><path d={`M${x - 16} ${y + 6} Q ${x + 2} ${y + 12} ${x + 20} ${y - 6}`} fill="none" stroke={lc} strokeWidth={6} strokeLinecap="round" /><path d={`M${x + 22} ${y - 12} q 4 4 0 8`} fill="none" stroke={INK} strokeWidth={3} /></g>;
    case "wink": return <path d={`M${x - 17} ${y} Q ${x} ${y + 18} ${x + 19} ${y - 3}`} fill="none" stroke={lc} strokeWidth={6.5} strokeLinecap="round" />;
    case "determined": return <path d={`M${x - 14} ${y + 6} Q ${x} ${y + 2} ${x + 16} ${y + 6}`} fill="none" stroke={lc} strokeWidth={6} strokeLinecap="round" />;
    default: return <path d={`M${x - 15} ${y} Q ${x} ${y + 12} ${x + 16} ${y}`} fill="none" stroke={lc} strokeWidth={6} strokeLinecap="round" />;
  }
};
// v12: a small, clean mouth for every expression: one line or one small shape, ink only, a thin white tooth band at most
const Mouth12: React.FC<{ expr: Expr; talk?: number; lips?: boolean }> = ({ expr, talk = 0, lips }) => {
  const x = 14, y = 36, lc = lips ? LIP : INK, sw = 5;
  const line = (d: string) => <path d={d} fill="none" stroke={lc} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />;
  if (talk > 0.05 && !["shocked", "scared", "laugh", "furious"].includes(expr)) {
    const h = 2.5 + 6.5 * talk, w = 9 + 2 * talk;
    return <path d={`M${x - w} ${y} Q ${x} ${y - h * 0.5} ${x + w} ${y} Q ${x} ${y + h * 1.6} ${x - w} ${y} Z`} fill={INK} stroke={lc} strokeWidth={lips ? 3 : 0} strokeLinejoin="round" />;
  }
  switch (expr) {
    case "happy": case "starry": return <path d={`M${x - 13} ${y - 3} Q ${x} ${y - 1} ${x + 13} ${y - 3} Q ${x + 1} ${y + 13} ${x - 13} ${y - 3} Z`} fill={INK} stroke={lc} strokeWidth={lips ? 3 : 0} strokeLinejoin="round" />;
    case "laugh": return <g><path d={`M${x - 16} ${y - 5} Q ${x} ${y - 3} ${x + 16} ${y - 5} Q ${x + 1} ${y + 17} ${x - 16} ${y - 5} Z`} fill={INK} stroke={lc} strokeWidth={lips ? 3 : 0} strokeLinejoin="round" />
      <path d={`M${x - 12} ${y - 3} Q ${x} ${y - 1.5} ${x + 12} ${y - 3} L ${x + 10} ${y + 1} Q ${x} ${y + 2.5} ${x - 10} ${y + 1} Z`} fill="#ffffff" /></g>;
    case "shocked": return <ellipse cx={x} cy={y + 3} rx={6.5} ry={8.5} fill={INK} stroke={lc} strokeWidth={lips ? 3 : 0} />;
    case "scared": return line(`M${x - 11} ${y + 4} q 3.7 -4 7.3 0 q 3.7 4 7.3 0 q 3.7 -4 7.3 0`);
    case "furious": return <g><path d={`M${x - 13} ${y} Q ${x} ${y - 6} ${x + 13} ${y} L ${x + 10} ${y + 9} Q ${x} ${y + 6} ${x - 10} ${y + 9} Z`} fill={INK} strokeLinejoin="round" />
      <path d={`M${x - 10} ${y + 0.5} Q ${x} ${y - 4} ${x + 10} ${y + 0.5} L ${x + 9} ${y + 3.5} Q ${x} ${y} ${x - 9} ${y + 3.5} Z`} fill="#ffffff" /></g>;
    case "angry": return line(`M${x - 12} ${y + 6} Q ${x} ${y - 2} ${x + 12} ${y + 6}`);
    case "worried": return line(`M${x - 11} ${y + 4} q 5.5 -4 11 0 q 5.5 4 11 0`);
    case "sad": return line(`M${x - 10} ${y + 7} Q ${x} ${y - 1} ${x + 10} ${y + 7}`);
    case "sly": case "smug": return line(`M${x - 10} ${y + 3} Q ${x + 2} ${y + 7} ${x + 13} ${y - 3}`);
    case "wink": return line(`M${x - 11} ${y} Q ${x} ${y + 9} ${x + 12} ${y - 2}`);
    case "determined": return line(`M${x - 10} ${y + 3} H ${x + 11}`);
    case "curious": return <ellipse cx={x + 4} cy={y + 3} rx={4.5} ry={5.5} fill={INK} stroke={lc} strokeWidth={lips ? 3 : 0} />;
    case "puzzled": return line(`M${x - 10} ${y + 4} Q ${x - 3} ${y} ${x + 3} ${y + 4} T ${x + 13} ${y + 1}`);
    case "aha": return <g><path d={`M${x - 17} ${y - 5} Q ${x} ${y - 3} ${x + 17} ${y - 5} Q ${x + 1} ${y + 22} ${x - 17} ${y - 5} Z`} fill={INK} stroke={lc} strokeWidth={lips ? 3 : 0} strokeLinejoin="round" />
      <path d={`M${x - 6} ${y + 6} Q ${x + 1} ${y + 2} ${x + 7} ${y + 6} Q ${x + 1} ${y + 10} ${x - 6} ${y + 6} Z`} fill="#c8484f" /></g>;
    case "proud": return line(`M${x - 12} ${y - 1} Q ${x} ${y + 9} ${x + 13} ${y - 3}`);
    case "focused": return line(`M${x - 6} ${y + 3} Q ${x + 2} ${y + 1} ${x + 9} ${y + 4}`);
    default: return line(`M${x - 10} ${y} Q ${x} ${y + 7} ${x + 11} ${y}`);
  }
};
// face extras (sweat drop, blush, anger vein, tears, steam, sparkles, dizzy stars)
const Extras: React.FC<{ fx: FaceFx[]; t: number }> = ({ fx, t }) => (
  <g>
    {fx.includes("blush") && EYES.map(([x, y], i) => <ellipse key={i} cx={x + (i ? 8 : -8)} cy={y + 27} rx={15} ry={7} fill="#E8798A" opacity={0.55} />)}
    {fx.includes("tears") && EYES.map(([x, y], i) => { const k = (t * 0.06 + i * 0.5) % 1; return <g key={i}>
      <path d={`M${x} ${y + 16} Q ${x + 6} ${y + 46} ${x - 2} ${y + 74}`} fill="none" stroke="#9CD3F0" strokeWidth={9} strokeLinecap="round" opacity={0.9} />
      <path d={`M${x - 2} ${y + 70 + k * 60} q -9 14 0 18 q 9 -4 0 -18 Z`} fill="#9CD3F0" stroke={INK} strokeWidth={2.5} opacity={1 - k} /></g>; })}
    {fx.includes("sweat") && <g transform={`translate(-64 ${-34 + ((t * 0.7) % 14)})`}><path d="M0 -26 Q -16 4 0 8 Q 16 4 0 -26 Z" fill="#9CD3F0" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-4 -6 q -2 6 2 9" fill="none" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" /></g>}
    {fx.includes("vein") && <path d="M34 -66 Q 44 -62 44 -72 M54 -72 Q 54 -62 64 -66 M34 -50 Q 44 -54 44 -44 M54 -44 Q 54 -54 64 -50" fill="none" stroke="#D7263D" strokeWidth={6.5} strokeLinecap="round" />}
    {fx.includes("steam") && [0, 1, 2].map((i) => { const k = (t * 0.035 + i / 3) % 1; return <circle key={i} cx={-30 + i * 34 + Math.sin(t * 0.2 + i) * 6} cy={-96 - k * 90} r={12 + k * 18} fill="#ffffff" stroke={INK} strokeWidth={3} opacity={(1 - k) * 0.9} />; })}
    {fx.includes("sparkle") && [[-80, -60, 0], [90, -40, 1], [70, -100, 2], [-60, 60, 3]].map(([x, y, i]) => { const k = 0.6 + 0.4 * Math.sin(t * 0.3 + i * 1.7);
      return <path key={i} d={`M${x} ${y - 16 * k} Q ${x + 2} ${y - 2} ${x + 16 * k} ${y} Q ${x + 2} ${y + 2} ${x} ${y + 16 * k} Q ${x - 2} ${y + 2} ${x - 16 * k} ${y} Q ${x - 2} ${y - 2} ${x} ${y - 16 * k} Z`} fill="#FFE27A" stroke={INK} strokeWidth={2.5} />; })}
    {fx.includes("dizzy") && [0, 1, 2].map((i) => { const a = t * 0.12 + (i * 2 * Math.PI) / 3; return <path key={i} d={star(Math.cos(a) * 70, -96 + Math.sin(a) * 16, 12)} fill="#F2B705" stroke={INK} strokeWidth={2.5} />; })}
  </g>
);

export const HatArt: React.FC<{ hat: Hat; lamp: number; id: string }> = ({ hat, lamp, id }) => {
  switch (hat) {
    case "bowler": return <g fill={INK}><path d="M-60 -44 Q -62 -118 2 -118 Q 64 -118 62 -44 Z" /><ellipse cx={0} cy={-44} rx={88} ry={13} />
      <path d="M-40 -100 Q -20 -112 6 -112" fill="none" stroke={HEAD} strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>;
    case "top": return <g fill={INK}><rect x={-50} y={-176} width={100} height={132} rx={6} /><ellipse cx={0} cy={-44} rx={86} ry={13} />
      <rect x={-50} y={-70} width={100} height={14} fill={ACCENT.none} /></g>;
    case "cap": return <path d="M-70 -30 Q -68 -100 4 -98 Q 62 -96 70 -42 L 104 -36 Q 108 -26 94 -24 L -70 -22 Z" fill={INK_BACK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
    case "miner": return <g>
      {lamp > 0 && <circle cx={58} cy={-74} r={60} fill="#FFF3C4" opacity={0.45 * lamp} />}
      <path d="M-76 -26 Q -74 -116 2 -116 Q 78 -114 78 -26 Z" fill={PAPER_D} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-92 -24 H 96" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M2 -116 V -30" stroke={INK} strokeWidth={4} opacity={0.4} />
      <circle cx={52} cy={-70} r={15} fill={lamp > 0 ? "#FFF3C4" : "#9a9384"} stroke={INK} strokeWidth={5} /></g>;
    case "hood": {
      const holes = EYES.map(([x, y]) => `M${x + 22} ${y} a 22 22 0 1 0 -44 0 a 22 22 0 1 0 44 0 Z`).join(" ");
      return <g>
        <path d={`M-84 70 Q -100 -40 -40 -96 Q 14 -118 62 -84 Q 100 -44 90 40 Q 84 76 50 84 L -60 86 Z ${holes}`} fill={CANVAS} fillRule="evenodd" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {EYES.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={22} fill="#ffffff" fillOpacity={0.18} stroke={INK} strokeWidth={6} />
          <path d={`M${x - 10} ${y - 10} Q ${x - 4} ${y - 16} ${x + 4} ${y - 15}`} fill="none" stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" /></g>)}
        <path d="M-70 40 Q 0 58 80 40" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 7" opacity={0.5} />
        <path d="M-64 -50 Q -40 -80 0 -88" fill="none" stroke={INK} strokeWidth={3.5} opacity={0.3} />
      </g>;
    }
    case "lady": return <g><ellipse cx={0} cy={-62} rx={104} ry={20} fill="#5B3A4A" stroke={INK} strokeWidth={6} />
      <path d="M-56 -66 Q -54 -128 4 -128 Q 58 -126 58 -66 Z" fill="#5B3A4A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-56 -78 Q 0 -90 58 -78" fill="none" stroke="#C9A24A" strokeWidth={10} />
      <path d="M30 -120 Q 70 -190 120 -170 Q 80 -150 52 -100" fill="#E9DCC6" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>;
    case "driver": return <g><path d="M-66 -40 Q -70 -104 6 -106 Q 74 -104 70 -44 Z" fill="#2E3B55" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-20 -40 L 100 -40 Q 110 -30 96 -26 L -20 -28 Z" fill={INK} /><rect x={-14} y={-86} width={34} height={22} rx={4} fill="#D9B44A" stroke={INK} strokeWidth={4} /></g>;
    case "army": return <g><path d="M-80 -20 Q -80 -112 2 -114 Q 84 -112 84 -20 Z" fill="#6B7050" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-96 -18 H 100" stroke={INK} strokeWidth={9} strokeLinecap="round" /><path d="M-50 -96 Q -10 -108 30 -104" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.25} strokeLinecap="round" /></g>;
    case "medic": return <g><path d="M-80 -20 Q -80 -112 2 -114 Q 84 -112 84 -20 Z" fill="#6B7050" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-96 -18 H 100" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle cx={10} cy={-66} r={28} fill="#ffffff" stroke={INK} strokeWidth={4} /><path d="M10 -84 V -48 M-8 -66 H 28" stroke={ACCENT.none} strokeWidth={11} /></g>;
    // WWI VAD nurse headdress (Short #19): white cap + forehead band with a small red cross, cloth draped down the back of the head
    case "veil": return <g>
      <path d="M-62 -70 Q -112 -10 -100 70 Q -70 96 -30 84 Q -46 10 -20 -48 Z" fill="#F4F1E8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-82 -34 Q -78 -112 2 -114 Q 74 -112 84 -44 Q 0 -72 -82 -34 Z" fill="#FBFBF6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-84 -36 Q 0 -74 86 -46 L 84 -30 Q 0 -56 -82 -20 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M34 -66 V -42 M22 -54 H 46" stroke="#C8302A" strokeWidth={8} /></g>;
    // Short #20 (Agent Garbo): spy fedora with a pinched crown + band; plain grey officer's peaked cap (no insignia); small royal crown
    case "fedora": return <g>
      <path d="M-104 -34 Q -96 -52 -60 -50 L 66 -52 Q 104 -50 112 -30 Q 70 -40 0 -40 Q -60 -40 -104 -34 Z" fill="#4A4038" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-62 -50 Q -70 -112 -24 -118 Q 0 -104 22 -118 Q 70 -112 66 -52 Z" fill="#5A4E44" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-63 -66 Q 2 -74 67 -66 L 66 -52 Q 2 -60 -62 -50 Z" fill="#2A2420" />
      <path d="M-40 -100 Q -26 -110 -12 -108" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.3} strokeLinecap="round" /></g>;
    // Short #26: pilot's headset (no cap in the cockpit): band over the head, two ear cups, a boom mic curving to the mouth
    case "headset": return <g>
      <path d="M-78 -6 Q -86 -96 0 -98 Q 86 -96 78 -6" fill="none" stroke="#2A2E34" strokeWidth={12} strokeLinecap="round" />
      <path d="M-70 -40 Q -60 -84 0 -88" fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.25} strokeLinecap="round" />
      <rect x={-96} y={-30} width={30} height={56} rx={14} fill="#33383F" stroke={INK} strokeWidth={5} />
      <rect x={66} y={-30} width={30} height={56} rx={14} fill="#33383F" stroke={INK} strokeWidth={5} />
      <path d="M-84 18 Q -76 52 -30 54" fill="none" stroke="#1E2228" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={-26} cy={54} rx={10} ry={8} fill="#1E2228" /></g>;
    // Short #26 (Flight 1549): airline pilot's cap, navy crown, black band, gold wing badge, black visor
    case "pilot": return <g>
      <path d="M-78 -56 Q -98 -106 0 -112 Q 98 -106 82 -58 Q 0 -70 -78 -56 Z" fill="#24375A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-50 -96 Q -10 -106 30 -102" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.25} strokeLinecap="round" />
      <path d="M-72 -58 Q 0 -70 76 -60 L 74 -42 Q 0 -54 -70 -40 Z" fill="#141820" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-6 -44 Q 50 -46 104 -30 Q 96 -18 40 -24 Q 10 -28 -6 -34 Z" fill={INK} />
      <path d="M-22 -82 Q -10 -76 4 -80 Q 18 -76 30 -82 Q 18 -70 4 -72 Q -10 -70 -22 -82 Z" fill="#D9B44A" stroke={INK} strokeWidth={3} />
      <circle cx={4} cy={-80} r={7} fill="#E8C860" stroke={INK} strokeWidth={3} /></g>;
    case "peaked": return <g>
      <path d="M-76 -56 Q -96 -104 0 -110 Q 96 -104 80 -58 Q 0 -70 -76 -56 Z" fill="#6E747A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-70 -58 Q 0 -70 74 -60 L 72 -42 Q 0 -54 -68 -40 Z" fill="#3A3E42" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-6 -44 Q 50 -46 104 -30 Q 96 -18 40 -24 Q 10 -28 -6 -34 Z" fill={INK} />
      <circle cx={4} cy={-80} r={9} fill="#C9CDD2" stroke={INK} strokeWidth={3} /></g>;
    case "crown": return <g>
      <path d="M-58 -44 L -66 -110 L -32 -80 L 0 -122 L 32 -80 L 66 -110 L 58 -44 Q 0 -54 -58 -44 Z" fill="#E2B33C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-58 -48 Q 0 -58 58 -48 L 58 -36 Q 0 -46 -58 -36 Z" fill="#B8323A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {[-66, 0, 66].map((x, i) => <circle key={i} cx={x} cy={i === 1 ? -124 : -112} r={8} fill="#F4F0E6" stroke={INK} strokeWidth={3} />)}</g>;
    // Australian slouch hat (Short #21): khaki felt, brim turned up on the far side, cloth puggaree band; plain, no badge
    case "slouch": return <g>
      <path d="M-118 -40 Q -60 -56 20 -50 Q 70 -46 86 -54 Q 94 -94 104 -104 Q 116 -96 112 -54 Q 108 -34 60 -32 Q -40 -28 -118 -40 Z" fill="#9C8A5E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-60 -50 Q -66 -106 -20 -114 Q 0 -102 22 -114 Q 66 -106 62 -52 Z" fill="#A8956A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-62 -72 Q 0 -80 64 -72 L 63 -54 Q 0 -62 -61 -52 Z" fill="#C9B88A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-62 -64 Q 0 -71 63 -63" fill="none" stroke="#8E7C52" strokeWidth={3} />
      <path d="M-38 -98 Q -24 -108 -8 -106" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.3} strokeLinecap="round" /></g>;
    // Apollo "Snoopy cap" comm headset (Short #22): white cloth skull cap, brown top, ear cups, mic boom
    case "snoopy": return <g>
      <path d="M-84 6 Q -90 -86 0 -88 Q 90 -86 84 6 Q 66 -12 0 -16 Q -66 -12 -84 6 Z" fill="#F2F0E8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-66 -50 Q 0 -104 66 -50 Q 0 -70 -66 -50 Z" fill="#6A4A2E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={-82} cy={-2} rx={17} ry={26} fill="#3A3A40" stroke={INK} strokeWidth={5} /><ellipse cx={82} cy={-2} rx={17} ry={26} fill="#3A3A40" stroke={INK} strokeWidth={5} />
      <path d="M86 18 Q 82 52 46 58" fill="none" stroke="#3A3A40" strokeWidth={7} strokeLinecap="round" /><ellipse cx={42} cy={58} rx={10} ry={8} fill="#3A3A40" />
      <path d="M-40 -74 Q -20 -84 0 -84" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>;
    // farmer's wide straw-felt hat (Short #21)
    case "farmer": return <g>
      <path d="M-128 -38 Q -110 -56 -60 -54 L 66 -56 Q 118 -54 132 -36 Q 80 -46 0 -46 Q -70 -46 -128 -38 Z" fill="#C9AE72" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-58 -54 Q -62 -104 -16 -110 Q 4 -100 20 -110 Q 64 -104 62 -56 Z" fill="#D8BE82" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-59 -68 Q 2 -76 63 -68 L 62 -56 Q 2 -64 -58 -54 Z" fill="#7A4E2E" />
      <path d="M-36 -94 Q -22 -104 -6 -102" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.3} strokeLinecap="round" /></g>;
    case "navy": return <g><path d="M-74 -40 Q -70 -92 0 -94 Q 70 -92 74 -40 Z" fill="#F7F5EE" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-84 -40 Q 0 -26 84 -40 L 80 -26 Q 0 -12 -80 -26 Z" fill="#E4E0D4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-50 -80 Q -10 -90 30 -86" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" /></g>;
    case "newsboy": return <g><path d="M-74 -26 Q -84 -104 0 -108 Q 84 -106 80 -40 Q 60 -30 -74 -26 Z" fill="#6E6152" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M20 -38 Q 80 -46 116 -30 Q 100 -18 30 -24 Z" fill="#5A4F43" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={2} cy={-106} r={9} fill="#5A4F43" stroke={INK} strokeWidth={4} /></g>;
    case "chef": return <g><path d="M-56 -50 Q -96 -110 -46 -134 Q -30 -176 10 -164 Q 50 -184 66 -140 Q 104 -116 62 -50 Z" fill="#FBFBF6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-60} y={-62} width={124} height={30} rx={8} fill="#F1EEE6" stroke={INK} strokeWidth={6} /><path d="M-20 -130 Q -12 -100 -18 -70 M24 -140 Q 30 -104 22 -70" fill="none" stroke={INK} strokeWidth={3} opacity={0.3} /></g>;
    case "victorian": return <g transform="rotate(-8)">
      <path d="M-70 -58 Q 0 -86 76 -62 Q 80 -54 70 -50 Q 0 -70 -66 -48 Q -76 -50 -70 -58 Z" fill="#2B2A33" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-40 -62 Q -38 -112 4 -114 Q 44 -112 46 -66 Z" fill="#2B2A33" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-40 -74 Q 4 -86 46 -78 L 46 -66 Q 4 -76 -40 -62 Z" fill="#7A2E3A" stroke={INK} strokeWidth={3.5} />
      <path d="M36 -86 Q 24 -150 -40 -152 Q -84 -148 -100 -108 Q -64 -134 -32 -128 Q 8 -122 18 -90 Z" fill="#6A5E74" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M24 -100 Q 0 -136 -60 -138" fill="none" stroke="#9A8EA6" strokeWidth={3} />
      <path d="M-20 -104 Q 0 -110 20 -106" fill="none" stroke="#fff" strokeWidth={4} opacity={0.22} strokeLinecap="round" /></g>;
    case "flat": return <g><path d="M-74 -40 Q -76 -100 2 -102 Q 78 -100 76 -46 Q 40 -34 -74 -40 Z" fill="#4A4F5A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M24 -44 Q 84 -52 112 -36 Q 96 -24 30 -30 Z" fill="#3A3E48" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-46 -88 Q -10 -98 30 -94" fill="none" stroke="#fff" strokeWidth={4} opacity={0.2} strokeLinecap="round" /></g>;
    // park ranger "campaign" hat (Montana peak: four dents pinched into a tall crown, a wide flat brim, a leather band)
    case "ranger": return <g>
      <ellipse cx={4} cy={-46} rx={132} ry={20} fill="#B89A62" stroke={INK} strokeWidth={6} />
      <path d="M-112 -42 Q 4 -30 120 -42" fill="none" stroke="#8E7444" strokeWidth={5} opacity={0.6} />
      <path d="M-56 -52 Q -60 -96 -30 -128 L 0 -150 Q 6 -153 12 -150 L 40 -128 Q 66 -96 62 -52 Z" fill="#C4A66C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M6 -148 L 4 -92 M-30 -126 Q -16 -110 -18 -84 M40 -126 Q 28 -110 30 -84" fill="none" stroke="#8E7444" strokeWidth={4} strokeLinecap="round" />
      <path d="M-57 -66 Q 4 -76 63 -66 L 62 -52 Q 4 -62 -56 -52 Z" fill="#5A3E26" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-40 -100 Q -30 -124 -12 -136" fill="none" stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" /></g>;
    default: return null;
  }
};

// ---------- head (origin = head centre, facing +x) ----------
export const Head: React.FC<{ trait: Trait; expr: Expr; id: string; look?: number; kit?: Kit; fx?: FaceFx[]; t?: number; blink?: boolean; talk?: number; lx?: number; mo?: number; browY?: number }> =
  ({ trait, expr, id, look = 3, kit = {}, fx = [], t = 0, blink, talk = 0, lx = 1, mo = 1, browY = 0 }) => {
  const lc = React.useContext(LightCtx);
  const acc = ACCENT[trait], hid = `${id}-head`, SK = kit.skin ?? HEAD, SKD = kit.skin ? shadeOf(kit.skin) : SHADE, HC = kit.hairC ?? INK;
  // v15: living eyes: small quick glances (saccades) every ~1.5 s, each eased in over 3 frames, on the character's own rhythm
  const dart = (() => { if (kit.body !== "v15" || ["shocked", "scared", "starry", "aha"].includes(expr)) return 0; const k = Math.floor(t / 46 + id.length * 0.37), f = t / 46 + id.length * 0.37 - k;
    const v = (n: number) => (Math.sin(n * 12.9898 + id.length * 78.233) * 43758.5453 % 1 + 1) % 1 * 5 - 2.5; return v(k - 1) + (v(k) - v(k - 1)) * Math.min(1, f * 15); })();
  const jit = (expr === "scared" ? Math.sin(t * 2.3) * 1.6 : 0) + dart;
  const v14h = kit.body === "v14" || kit.body === "v15", EK = v14h ? 1.12 : 1;
  const CURL = [150, 168, 186, 204, 222, 240, 258, 276, 294].map((a, i) => ({ p: dv(a, R - 6), r: 25 + (i % 3) * 4 }));
  return (
    <g>
      <defs><clipPath id={hid}><circle r={R} /></clipPath></defs>
      {kit.hair === "bun" && <g><circle cx={-62} cy={-34} r={30} fill={HC} stroke={INK} strokeWidth={kit.hairC ? 5 : 0} /><path d="M-70 -20 Q -78 -70 -30 -74 Q 20 -80 52 -56 Q 10 -62 -20 -54 Q -50 -46 -58 -20 Z" fill={HC} /></g>}
      {kit.hair === "curls" && <g>{CURL.map((c, i) => <circle key={i} cx={c.p[0]} cy={c.p[1]} r={c.r} fill={HC} stroke={INK} strokeWidth={10} />)}{CURL.map((c, i) => <circle key={`f${i}`} cx={c.p[0]} cy={c.p[1]} r={c.r} fill={HC} />)}
        {CURL.slice(1, 7).map((c, i) => <path key={`h${i}`} d={`M${c.p[0] - 8} ${c.p[1] - 6} q 8 -8 14 0`} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.3} strokeLinecap="round" />)}</g>}
      {trait === "professor" && <g fill={INK}>{[150, 175, 200, 225, 250, 275].map((a, i) => { const p = dv(a, R - 2); return <circle key={i} cx={p[0]} cy={p[1]} r={20 + (i % 2) * 6} />; })}</g>}
      {kit.soft && <defs><radialGradient id={`${hid}-g`} cx="0.6" cy="0.32" r="0.78"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.55} /><stop offset="0.45" stopColor="#FFFFFF" stopOpacity={0} /></radialGradient></defs>}
      <circle r={R} fill={SK} />
      <g clipPath={`url(#${hid})`}>
        <rect x={-R} y={-R} width={2 * R} height={2 * R} fill={SKD} />
        <circle cx={10 * lx} cy={-10} r={R} fill={SK} />
        {(kit.body === "v10" || kit.body === "v11" || kit.body === "v13" || kit.body === "v14" || kit.body === "v15") && <><defs><radialGradient id={`${hid}-v`} cx={lx > 0 ? "0.68" : "0.32"} cy="0.3" r="0.9"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#6A4A2A" stopOpacity={0.2} /></radialGradient></defs>
          <circle r={R} fill={`url(#${hid}-v)`} />
          {kit.hat && kit.hat !== "none" && <ellipse cx={0} cy={-R + 6} rx={R * 1.05} ry={30} fill="#3A2A1A" opacity={0.17} />}</>}
        {kit.soft && <circle r={R} fill={`url(#${hid}-g)`} />}
        {kit.soft && <path d={`M${-R + 8} 20 A ${R - 8} ${R - 8} 0 0 0 10 ${R - 8}`} fill="none" stroke="#FFE9C8" strokeWidth={5} opacity={0.75} strokeLinecap="round" />}
        {kit.soft && EYES.map(([x, y], i) => <ellipse key={`bl${i}`} cx={x + (i ? 10 : -10)} cy={y + 30} rx={13} ry={6.5} fill="#E8798A" opacity={0.28} />)}
        {trait === "aviator" && <g>
          <path d={`M${-R} ${-R} H${R} V-38 Q 10 -30 ${-R} -24 Z`} fill={INK} />
          <path d="M-72 -30 Q -52 -36 -44 -30 Q -42 0 -50 18 Q -62 22 -74 14 Z" fill={INK} />
          <path d="M-60 -48 Q 0 -60 64 -50" fill="none" stroke={HEAD} strokeWidth={2.5} strokeDasharray="5 6" opacity={0.6} />
        </g>}
      </g>
      {trait === "scarf" && <g fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round">
        <path d="M-18 -66 Q -34 -92 -6 -86" /><path d="M2 -68 Q 2 -98 24 -82" />
      </g>}
      {lc && (kit.body === "v9" || kit.body === "v10" || kit.body === "v11" || kit.body === "v13" || kit.body === "v14" || kit.body === "v15") && <path d={`M${lx * R * Math.sin(-25 * D)} ${-R * Math.cos(-25 * D) + 0} A ${R - 6} ${R - 6} 0 0 ${lx > 0 ? 1 : 0} ${lx * R * Math.sin(110 * D)} ${-R * Math.cos(110 * D)}`}
        transform={`scale(0.9)`} fill="none" stroke={lc.rim} strokeWidth={8} opacity={lc.op} strokeLinecap="round" />}
      {kit.beard && kit.body !== "v10" && kit.body !== "v11" && kit.body !== "v13" && kit.body !== "v14" && kit.body !== "v15" && <path d="M-60 6 Q -66 60 -20 86 Q 14 104 48 86 Q 82 62 70 6 Q 62 40 40 46 Q 14 56 -10 46 Q -40 40 -60 6 Z" fill={kit.beard} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      <circle r={R} fill="none" stroke={INK} strokeWidth={7} />
      {kit.beard && (kit.body === "v10" || kit.body === "v11" || kit.body === "v13" || kit.body === "v14" || kit.body === "v15") && (() => { const bd = "M-36 16 C -42 58 -16 92 16 94 C 48 94 68 68 64 24 C 56 48 40 62 16 62 C -6 62 -24 46 -36 16 Z";
        return <g><path d={bd} fill={kit.beard} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-28 34 C -24 64 -6 80 16 82 C 38 82 54 66 58 38" fill="none" stroke={shadeOf(kit.beard!, 0.72)} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          <path d="M-26 44 C -20 64 -6 76 8 80" fill="none" stroke="#fff" strokeWidth={4} opacity={0.22} strokeLinecap="round" /></g>; })()}
      {EYES.map((c, i) => <g key={i} transform={EK === 1 ? undefined : `translate(${c[0]} ${c[1]}) scale(${EK}) translate(${-c[0]} ${-c[1]})`}><Eye c={c} i={i} expr={expr} id={id} look={look} skin={SK} blink={blink} lash={kit.lashes} jit={jit} /></g>)}
      {trait !== "aviator" && <g transform={`translate(0 ${browY.toFixed(2)})`}>{EYES.map((c, i) => <Brow key={i} c={c} i={i} expr={expr} fine={kit.face === "v12"} />)}</g>}
      {trait === "aviator" && EYES.map((c, i) => <Brow key={i} c={[c[0], c[1] + 2]} i={i} expr={expr} />)}
      {kit.face === "v12" ? <g transform={mo === 1 ? undefined : `translate(14 36) scale(${(0.72 + 0.28 * mo).toFixed(3)} ${Math.max(0.15, mo).toFixed(3)}) translate(-14 -36)`}><Mouth12 expr={expr} talk={talk} lips={kit.lips} /></g> : <Mouth expr={expr} accent={acc} talk={talk} lips={kit.lips} />}
      {kit.stache && <path d="M-8 24 Q 4 10 16 19 Q 28 10 40 24 Q 28 28 16 23 Q 4 28 -8 24 Z" fill={INK} />}
      {kit.mask && <g>
        <path d={`M-58 -34 Q -74 40 -24 70 Q 22 86 60 54 Q 82 12 72 -36 Q 10 -58 -58 -34 Z ${EYES.map(([x, y]) => `M${x + 25} ${y} a 25 25 0 1 0 -50 0 a 25 25 0 1 0 50 0 Z`).join(" ")}`} fill="#6E6C52" fillRule="evenodd" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {EYES.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={25} fill="#BFE0EA" opacity={0.42} /><circle cx={x} cy={y} r={25} fill="none" stroke="#B08A3A" strokeWidth={8} /><circle cx={x} cy={y} r={29} fill="none" stroke={INK} strokeWidth={4} />
          <path d={`M${x - 12} ${y - 12} Q ${x - 4} ${y - 19} ${x + 6} ${y - 17}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.85} /></g>)}
        <g transform="translate(22 66) rotate(18)"><rect x={-22} y={-8} width={44} height={56} rx={10} fill="#55543F" stroke={INK} strokeWidth={5} /><path d="M-22 8 H 22 M-22 24 H 22" stroke={INK} strokeWidth={3} opacity={0.5} /></g>
        <path d="M-60 -10 Q -84 -30 -70 -60" fill="none" stroke="#55543F" strokeWidth={10} strokeLinecap="round" /></g>}
      {kit.hair === "side" && !v14h && <path d="M-70 -20 Q -78 -66 -36 -70 Q -60 -60 -56 -34 Q -66 -30 -70 -20 Z M-30 -70 Q 10 -80 40 -62 Q 4 -64 -24 -58 Z" fill={HC} />}
      {kit.hair === "side" && v14h && <g>
        <path d="M-71 -4 C -80 -50 -54 -80 -10 -80 C 30 -80 58 -64 66 -40 C 50 -54 28 -60 4 -58 C -14 -57 -24 -50 -30 -42 C -40 -48 -48 -40 -52 -26 C -58 -22 -64 -14 -71 -4 Z" fill={HC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-30 -42 C -22 -60 0 -70 30 -68" fill="none" stroke={shadeOf(HC, 0.6)} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M-40 -66 C -24 -74 -4 -76 14 -74" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.25} /></g>}
      {kit.hair === "crew" && <path d="M-66 -34 Q -64 -78 0 -80 Q 60 -78 66 -40 L 56 -50 L 44 -46 L 30 -56 L 14 -50 L -4 -58 L -22 -50 L -40 -56 L -52 -44 Z" fill={HC} stroke={kit.hairC ? INK : "none"} strokeWidth={4} strokeLinejoin="round" />}
      {kit.hair === "curls" && <path d="M-68 -22 Q -84 -78 -22 -80 Q 32 -86 60 -48 Q 46 -50 40 -40 Q 30 -60 12 -52 Q 0 -68 -18 -56 Q -34 -66 -44 -48 Q -58 -50 -60 -26 Z" fill={HC} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {kit.glasses && <g fill="none" stroke={INK} strokeWidth={5}>{EYES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={23} fill="#ffffff" fillOpacity={0.12} />)}
        <path d="M15 -6 Q 14 -12 13 -6" /><path d="M-31 -6 L -66 -14" />
        {EYES.map(([x, y], i) => <path key={i} d={`M${x - 12} ${y - 10} Q ${x - 6} ${y - 16} ${x + 2} ${y - 16}`} stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" opacity={0.9} />)}</g>}
      {kit.hat === "victorian" && (kit.hatpin ?? 0) >= 0 && <g transform="rotate(-8)"><path d="M-62 -92 L 78 -76" stroke="#B9B3A6" strokeWidth={4} strokeLinecap="round" /></g>}
      <HatArt hat={kit.hat ?? "none"} lamp={kit.lamp ?? 0} id={id} />
      {kit.hat === "victorian" && (kit.hatpin ?? 0) >= 0 && <g transform="rotate(-8)"><circle cx={-62} cy={-92} r={8} fill="#F4EEE0" stroke={INK} strokeWidth={3.5} /></g>}
      {fx.length > 0 && <Extras fx={fx} t={t} />}
      {trait === "aviator" && <path d="M-50 16 Q -20 64 26 62" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
      {trait === "aviator" && <g>
        <path d="M-64 -46 Q 0 -62 66 -44" fill="none" stroke={INK} strokeWidth={10} />
        {[[-2, -54], [40, -52]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill={acc} stroke={INK} strokeWidth={6} />
          <path d={`M${x - 9} ${y - 3} Q ${x - 7} ${y - 10} ${x} ${y - 11}`} fill="none" stroke="#fff6dc" strokeWidth={4} strokeLinecap="round" /></g>)}
        <path d="M15 -54 Q 19 -60 23 -54" fill="none" stroke={INK} strokeWidth={6} />
      </g>}
      {trait === "professor" && <g fill="none" stroke={INK}>
        {EYES.map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={23} strokeWidth={5.5} fill="#ffffff" fillOpacity={0.12} />)}
        <path d="M15 -4 Q 14 -10 13 -4" strokeWidth={5} />
        <path d="M-31 -6 L -64 -14" strokeWidth={5} />
        <path d={`M${EYES[1][0] + 8} ${-18} Q ${EYES[1][0] + 13} ${-14} ${EYES[1][0] + 14} ${-8}`} stroke="#ffffff" strokeWidth={3.5} strokeLinecap="round" opacity={0.9} />
      </g>}
    </g>
  );
};

// ---------- the whole stickman ----------
export type StickProps = {
  trait: Trait; pose: Pose; expr: Expr; id: string; x: number; y: number; s: number; kit?: Kit;
  t?: number; flip?: boolean; look?: number; prop?: "none" | "bulb" | "roll"; shadow?: boolean;
  fx?: FaceFx[]; talk?: number | ((tt: number) => number); hold?: React.ReactNode; holdL?: React.ReactNode; blinks?: boolean;
  gripR?: Grip; gripL?: Grip; both?: boolean;
  headProp?: React.ReactNode; armsFront?: boolean;
  // v13: motion = the same pose function at any time (lets wrists drag behind fast arms and hung props swing from real
  // hand acceleration); path = the character's x/y over time (adds body travel to the swing); holdAt / holdLAt = how a held
  // prop is attached: "fixed" (old: just placed at the hand), "hand" (turns with the hand; prop's +x = out of the fist),
  // "hang" (hangs from the hand under gravity and swings); blink / mo / browY = face timeline from feel()
  motion?: (tt: number) => Pose; path?: (tt: number) => [number, number]; holdAt?: "fixed" | "hand" | "hang"; holdLAt?: "fixed" | "hand" | "hang";
  blink?: boolean; mo?: number; browY?: number;
};
// v13 rig sizes (shared with motion.tsx for foot targets)
export const RIG = { THIGH: 74, SHIN: 72, HIP: 152, SOCK: 14, GND: -7 };
const wrap = (a: number) => ((a + 540) % 360) - 180;
const clampN = (v: number, a: number) => Math.max(-a, Math.min(a, v));
// eyes blink by themselves ~every 1.8 s, 4 frames at 60 fps (2026-12-15 owner spec; each character on its own rhythm)
const BLINKY: Expr[] = ["calm", "happy", "determined", "worried", "sad", "smug", "angry", "sly"];
const blinkAt = (t: number, id: string) => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 997; return (t + h) % 55 < 2; };
export const Stick: React.FC<StickProps> = ({ trait, pose: p0, expr, id, x, y, s, t = 0, flip, look, prop = "none", shadow = true, kit = {}, fx, talk, hold, holdL, blinks = true, gripR, gripL, both, headProp, armsFront,
  motion, path, holdAt = "fixed", holdLAt = "fixed", blink: blinkF, mo, browY: browY0 }) => {
  // patch 2026-12-24 (owner GLOBAL PATCH RULES, "match mouth shape with eyebrows, blink and head tilt on the beat"): v15 faces move as one.
  // talk may be a function of time (say() in motion.tsx): then every new phrase starts with a blink; the brows lift and the head nods with
  // each open syllable, and the mouth closes in the gaps between words
  const talkF = typeof talk === "function" ? talk : null, tk: number = talkF ? talkF(t) : (talk as number | undefined) ?? 0, sync = kit.body === "v15";
  const onset = !!talkF && sync && [0, 1, 2, 3].some((k) => talkF(t - k) > 0.06 && [1, 2, 3, 4, 5, 6, 7, 8].every((j) => talkF(t - k - j) <= 0.06));
  const NOBLINK: Expr[] = ["laugh", "proud", "wink", "shocked", "scared", "starry", "aha"];
  const acc = ACCENT[trait], blink = blinkF || onset || (blinks && (sync ? !NOBLINK.includes(expr) : BLINKY.includes(expr)) && blinkAt(t, id));
  const browY = (browY0 ?? 0) - (sync ? tk * 5 : 0), nod = sync ? tk * 2.6 : 0;
  const lc = React.useContext(LightCtx), check = React.useContext(CheckCtx);
  const v15 = kit.body === "v15", v14 = kit.body === "v14" || v15, v13 = kit.body === "v13" || v14, v11 = kit.body === "v11" || v13, v10 = kit.body === "v10" || v11, v9 = kit.body === "v9" || v10, v8 = kit.body === "v8" || v9, v7 = kit.body === "v7" || v8, v6 = kit.body === "v6" || v7, hh = hashId(id);
  // v7 idle life: breathing (tiny vertical squash), a slow head tilt and arms that drift, each character on its own phase
  const life = (q: Pose, tt: number): Pose => v7 && !kit.still ? { ...q, tilt: q.tilt + Math.sin(tt * 0.07 + hh) * (v13 ? 1.4 : 2.2), armL: [q.armL[0] + Math.sin(tt * 0.09 + hh) * (v13 ? 2 : 3), q.armL[1] + Math.sin(tt * 0.11 + hh) * (v13 ? 3 : 4)],
    armR: [q.armR[0] + Math.sin(tt * 0.085 + hh + 1.3) * (v13 ? 2 : 3), q.armR[1] + Math.sin(tt * 0.1 + hh + 2) * (v13 ? 3 : 4)], sy: (q.sy ?? 1) * (1 + Math.sin(tt * 0.13 + hh) * 0.012) } : q;
  let p: Pose = life(p0, t);
  // v15 follow-through: the head and arms trail the body's lean a few frames behind, then settle (no stiff whole-body moves)
  if (v15 && motion) { const q = motion(t - 4), dl = (p0.lean - (q.lean ?? p0.lean)), dt = (p0.tilt - (q.tilt ?? p0.tilt));
    p = { ...p, tilt: p.tilt - dl * 1.6 - dt * 0.5, armL: [p.armL[0] - dl * 1.4, p.armL[1] + Math.abs(dl) * 1.2], armR: [p.armR[0] - dl * 1.4, p.armR[1] - Math.abs(dl) * 1.2] }; }
  const geo = (p: Pose) => {
    const hip: P = [v13 ? p.hipX ?? 0 : 0, -HIP - p.hipY];
    const u: P = [Math.sin(p.lean * D), -Math.cos(p.lean * D)];
    const neck = add(hip, mul(u, TORSO)), shoulder = add(hip, mul(u, TORSO - 18));
    const uh: P = [Math.sin((p.lean + p.tilt) * D), -Math.cos((p.lean + p.tilt) * D)];
    const hc = add(neck, mul(uh, R - 2));
    const pr0: P = [-u[1], u[0]];
    // v13 legs: an ankle target is solved by two-bone IK (knee bends forward), so a planted foot never slides
    const ik = (h: P, f: P, ft?: number) => { const dx = f[0] - h[0], dy = f[1] - h[1], d0 = Math.hypot(dx, dy) || 1, dm = THIGH + SHIN - 0.6, d = Math.max(24, Math.min(d0, dm));
      const ff: P = d0 > dm ? add(h, mul([dx, dy], dm / d0)) : f, phi = Math.atan2(dx, dy) / D;
      const al = Math.acos(Math.max(-1, Math.min(1, (THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d)))) / D, k = add(h, dv(phi + al, THIGH));
      const shin = Math.atan2(ff[0] - k[0], ff[1] - k[1]) / D;
      return { h, k, f: ff, sa: ft !== undefined ? -ft : f[1] > -16 ? 0 : shin * 0.5 }; };
    const leg = (side: number, a: [number, number], ft?: [number, number], pit?: number) => { const h: P = [hip[0] + side * (v6 ? 14 : 5), hip[1]];
      if (v13 && ft) return ik(h, ft, pit);
      const k = add(h, dv(a[0], THIGH)); return { h, k, f: add(k, dv(a[0] + a[1], SHIN)), sa: a[0] + a[1] }; };
    // v9: the far arm (L, drawn behind) hangs from the front edge of the chest, the near arm (R) from the back edge
    // v13: fixed shoulders (no side switch = no pop mid-swing), each shoulder rises a little as its arm goes overhead
    const swL = v13 ? 1 : p.armL[0] >= p.armR[0] ? 1 : -1; // v11: the arm reaching further to +x hangs from the +x shoulder (arms never cross the chest by accident)
    const lift = (a: number) => (v13 ? 9 * smooth((Math.abs(a) - 75) / 95) : 0);
    const shB: P = v13 ? add(add(shoulder, mul(pr0, 12)), mul(u, -6 + lift(p.armL[0]))) : v11 ? add(add(shoulder, mul(pr0, 36 * swL)), mul(u, -8)) : v9 ? add(add(shoulder, mul(pr0, 15)), mul(u, -3)) : shoulder;
    const shF: P = v13 ? add(add(shoulder, mul(pr0, -10)), mul(u, -6 + lift(p.armR[0]))) : v11 ? add(add(shoulder, mul(pr0, -36 * swL)), mul(u, -8)) : v9 ? add(shoulder, mul(pr0, -21)) : shoulder;
    const arm0 = (a: [number, number], s0: P) => { const e = add(s0, dv(a[0], UPPER)); return { e, h: add(e, dv(a[0] + a[1], LOWER)) }; };
    const reach = (s0: P, tg: P) => { const dx = tg[0] - s0[0], dy = tg[1] - s0[1], d0 = Math.hypot(dx, dy) || 1, dm = UPPER + LOWER - 0.5, d = Math.max(30, Math.min(d0, dm));
      const h: P = d0 > dm ? add(s0, mul([dx, dy], dm / d0)) : tg, ang = Math.atan2(dy, dx), al = Math.acos(Math.max(-1, Math.min(1, (UPPER * UPPER + d * d - LOWER * LOWER) / (2 * UPPER * d))));
      const e1: P = [s0[0] + Math.cos(ang + al) * UPPER, s0[1] + Math.sin(ang + al) * UPPER], e2: P = [s0[0] + Math.cos(ang - al) * UPPER, s0[1] + Math.sin(ang - al) * UPPER];
      return { e: e1[1] > e2[1] ? e1 : e2, h };   // the elbow hangs below the shoulder-hand line (gravity), never flips up
    };
    const headAt = (o: [number, number]): P => { const a = (p.lean + p.tilt) * D; return add(hc, [o[0] * Math.cos(a) - o[1] * Math.sin(a), o[0] * Math.sin(a) + o[1] * Math.cos(a)]); };
    const arm = (a: [number, number], s0: P, tgt?: [number, number]) => { const r0 = arm0(a, s0); if (!tgt) return r0;
      const k = p.hk ?? 1; return reach(s0, add(mul(r0.h, 1 - k), mul(headAt(tgt), k))); };
    // v11: an arm hanging outward from its own shoulder falls close to the body (old poses splayed to clear a centre shoulder)
    const hang = (a: [number, number], side: number): [number, number] => v11 && !v13 && side * a[0] > 0 && Math.abs(a[0]) < 50 ? [a[0] * 0.4, a[1] * 0.5] : a;
    const lL = leg(-1, p.legL, p.footL, p.ftL), lR = leg(1, p.legR, p.footR, p.ftR), aL = arm(hang(p.armL, swL), shB, p.hL), aR = arm(hang(p.armR, -swL), shF, p.hR);
    return { hip, u, neck, shoulder, uh, hc, pr0, shB, shF, aL, aR, lL, lR };
  };
  const G = geo(p), { hip, u, neck, shoulder, hc, pr0, shB, shF, aL, aR, lL, lR } = G;
  const at = (a: number, b: number): P => add(add(hip, mul(u, a)), mul(pr0, b));
  // forearm direction (deg, SVG) along the curved v7 limb; v13 adds a wrist: relaxed hands droop with gravity, and every
  // hand drags a moment behind a fast forearm (follow-through), firm grips stay straight
  const handDir = (a: P, b: P, c: P) => { const q = v7 ? add(mul(b, 1.5), mul(add(a, c), -0.25)) : b; return Math.atan2(c[1] - q[1], c[0] - q[0]) * 180 / Math.PI; };
  const past = (k: number) => { const tt = t - k; return geo(life(motion ? motion(tt) : p0, tt)); };
  const G1 = v13 && motion ? past(2.5) : null;
  const wrist = (side: "L" | "R", ang: number) => {
    if (!v13) return ang;
    const set = side === "L" ? p.wrL : p.wrR; if (set !== undefined) return ang + set;
    const g = (side === "L" ? gripL : gripR) ?? "rest", loose = g === "rest" || g === "open";
    let w = loose ? clampN(wrap(90 - ang) * 0.26, 26) : 0;
    if (G1) { const o = side === "L" ? handDir(G1.shB, G1.aL.e, G1.aL.h) : handDir(G1.shF, G1.aR.e, G1.aR.h); w += clampN(wrap(o - ang) * (loose ? 0.75 : 0.35), loose ? 38 : 16); }
    return ang + w;
  };
  const angL = wrist("L", handDir(shB, aL.e, aL.h)), angR = wrist("R", handDir(shF, aR.e, aR.h));
  // v13 hung props (bucket, can, lantern): swing opposite to the hand's acceleration, body travel included
  const swing = (side: "L" | "R") => {
    if (!motion && !path) return 0;
    const sg = flip ? -1 : 1, hx = (k: number) => { const g = k === 0 ? G : past(k), h = side === "L" ? g.aL.h : g.aR.h; return h[0] + (path ? (path(t - k)[0] * sg) / s : 0); };
    const a = (hx(0) - 2 * hx(4) + hx(8)) / 16, a2 = (hx(3) - 2 * hx(7) + hx(11)) / 16;
    return clampN((a * 0.6 + a2 * 0.4) * 34, 40);
  };
  const holdTf = (mode: string, h: P, ang: number, side: "L" | "R") => mode === "hand" ? `translate(${h[0]} ${h[1]}) rotate(${ang})` : mode === "hang" ? `translate(${h[0]} ${h[1]}) rotate(${swing(side).toFixed(2)})` : `translate(${h[0]} ${h[1]})`;
  const Boot = ({ f, sa, c }: { f: P; sa: number; c: string }) => <g transform={`translate(${f[0]} ${f[1]}) rotate(${-sa})`}>
    <path d="M-8 -9 Q 4 -12 14 -6 Q 26 -2 26 6 L -10 6 Q -14 0 -8 -9 Z" fill={c} /></g>;
  const Limb = ({ a, b, c, w0, w1, wm, col, cloth, cuff = 1, arm }: { a: P; b: P; c: P; w0: number; wm: number; w1: number; col: string; cloth?: string; cuff?: number; arm?: boolean }) => {
    if (v7) { // smooth curved limb: one bent tube instead of two hinged segments
      const f = bend(a, b, c), N = 16, wAt = (s: number) => (s < 0.5 ? w0 + (wm - w0) * s * 2 : wm + (w1 - wm) * (s - 0.5) * 2);
      const all = Array.from({ length: N + 1 }).map((_, i) => f(i / N));
      if (!cloth) return <Tube pts={all} w={wAt} fill={col} />;
      const W = v14 ? (arm ? 1.42 : 1.3) : arm ? 1.3 : 1.22, cp = Array.from({ length: N + 1 }).map((_, i) => f((i / N) * cuff)), half = cp.slice(1, Math.round(N * 0.55));
      // v14: the inside of the elbow / back of the knee gets a cloth fold when the limb bends; sleeves end in a cuff band,
      // trousers in a slightly flared hem that sits on the shoe
      const mid = mul(add(a, c), 0.5), q = f(0.5), bd = Math.hypot(q[0] - mid[0], q[1] - mid[1]), inn: P = bd > 1 ? mul(sub(mid, q), 1 / bd) : [0, 0];
      const fold = v14 && bd > 6 ? (() => { const r = wAt(0.5) * W * 0.5, p1 = add(f(0.4), mul(inn, r * 0.55)), p2 = add(f(0.6), mul(inn, r * 0.55)), pc = add(q, mul(inn, r * 0.05));
        return <path d={`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${pc[0].toFixed(1)} ${pc[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`} fill="none" stroke={shadeOf(cloth, 0.62)} strokeWidth={3.5} strokeLinecap="round" />; })() : null;
      const band = v14 ? (() => { const k0 = arm ? cuff - 0.09 : cuff - 0.08, bp = [f(k0), f((k0 + cuff) / 2), f(cuff)], bw = wAt(cuff) * W * (arm ? 1.1 : 1.14);
        return <g><Tube pts={bp} w={() => bw + 6} fill={INK} /><Tube pts={bp} w={() => bw} fill={arm && kit.cuffs && kit.cuffs !== kit.sleeve ? (cloth === kit.sleeve ? kit.cuffs : shadeOf(kit.cuffs, 0.74)) : shadeOf(cloth, arm ? 0.88 : 0.9)} /></g>; })() : null;
      return <g><Tube pts={all} w={(s) => wAt(s) * 0.82} fill={INK} />
        <Tube pts={cp} w={(s) => wAt(s * cuff) * W + 6} fill={INK} /><Tube pts={cp} w={(s) => wAt(s * cuff) * W} fill={cloth} />{fold}{band}
        {!arm && <path d={"M" + cp.slice(3).map((q) => q.map((v) => v.toFixed(1)).join(" ")).join(" L")} fill="none" stroke={shadeOf(cloth, 0.8)} strokeWidth={3} opacity={0.55} strokeLinecap="round" />}
        <path d={"M" + (v10 ? cp.slice(1, N - 1) : half).map((q) => `${(q[0] + 3).toFixed(1)} ${(q[1] + 1).toFixed(1)}`).join(" L")} fill="none" stroke="#ffffff" strokeWidth={v10 ? 4 : 3} opacity={v10 ? (lum(cloth) < 0.3 ? 0.32 : 0.22) : 0.17} strokeLinecap="round" /></g>;
    }
    if (!cloth) return <g><Seg a={a} b={b} w0={w0} w1={wm} fill={col} /><Seg a={b} b={c} w0={wm} w1={w1} fill={col} /></g>;
    // cloth limb: ink outline, cloth fill, then a bare ink wrist/ankle past the cuff
    const e = add(b, mul(sub(c, b), cuff)), W = v6 ? (arm ? 1.3 : 1.22) : 1.75, OW = v6 ? 6 : 9;
    if (v6) return <g><Seg a={b} b={c} w0={wm * 0.8} w1={w1 * 0.9} fill={INK} />
      <Seg a={a} b={b} w0={w0 * W + OW} w1={wm * W + OW} fill={INK} /><Seg a={b} b={e} w0={wm * W + OW} w1={w1 * W + OW} fill={INK} />
      <Seg a={a} b={b} w0={w0 * W} w1={wm * W} fill={cloth} /><Seg a={b} b={e} w0={wm * W} w1={w1 * W} fill={cloth} />
      {!arm && <path d={`M${a[0] + (b[0] - a[0]) * 0.2} ${a[1] + (b[1] - a[1]) * 0.2} L ${b[0]} ${b[1]} L ${e[0]} ${e[1]}`} fill="none" stroke={shadeOf(cloth, 0.8)} strokeWidth={3} opacity={0.6} strokeLinecap="round" />}
      <path d={`M${a[0] + 3} ${a[1] + 2} L ${b[0] + 3} ${b[1]}`} stroke="#ffffff" strokeWidth={3} opacity={0.16} strokeLinecap="round" /></g>;
    return <g><Seg a={b} b={c} w0={wm * 0.9} w1={w1} fill={INK} />
      <Seg a={a} b={b} w0={w0 * W + 9} w1={wm * W + 9} fill={INK} /><Seg a={b} b={e} w0={wm * W + 9} w1={w1 * W + 9} fill={INK} />
      <Seg a={a} b={b} w0={w0 * W} w1={wm * W} fill={cloth} /><Seg a={b} b={e} w0={wm * W} w1={w1 * W} fill={cloth} />
      <path d={`M${a[0] + 4} ${a[1] + 2} L ${b[0] + 4} ${b[1]}`} stroke="#ffffff" strokeWidth={4} opacity={0.18} strokeLinecap="round" /></g>;
  };
  const wraps = (g?: Grip) => g === "hold" || g === "fist" || g === "pinch";
  const backC = (c?: string) => (c ? shadeOf(c, 0.74) : undefined);
  // v8 (Short #8): mitten hands (palm + thumb) that turn with the forearm instead of round balls
  const Mitt = ({ h, ang, back }: { h: P; ang: number; back?: boolean }) => { const sk = kit.skin ?? HEAD, f = back ? shadeOf(sk, 0.85) : sk, th = back ? 1 : -1;
    return <g transform={`translate(${h[0]} ${h[1]}) rotate(${ang})`}>
      <ellipse cx={4} cy={th * 10} rx={8} ry={5.5} transform={`rotate(${th * -38} 4 ${th * 10})`} fill={f} stroke={INK} strokeWidth={4.5} />
      <path d="M-6 -11 Q 10 -15 20 -7 Q 26 0 20 7 Q 10 15 -6 11 Q -11 0 -6 -11 Z" fill={f} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M17 -4 Q 21 0 17 4" fill="none" stroke={INK} strokeWidth={2.5} opacity={0.45} strokeLinecap="round" />
      <path d="M0 -7 Q 8 -10 14 -6" fill="none" stroke="#fff" strokeWidth={3} opacity={0.45} strokeLinecap="round" /></g>; };
  const HandBall = ({ h, back, part = "all" }: { h: P; back?: boolean; part?: "all" | "back" | "front" }) => v9 ? (() => { const sk = kit.skin ?? HEAD, a = back ? angL : angR;
    return <g transform={`translate(${h[0]} ${h[1]}) rotate(${a})`}>{v10 && !v14 && kit.cuffs && <rect x={-12} y={-11} width={11} height={22} rx={4} fill={back ? shadeOf(kit.cuffs, 0.86) : kit.cuffs} stroke={INK} strokeWidth={3.5} />}{v14 ? <Glove14 grip={(back ? gripL : gripR) ?? "rest"} c={back ? shadeOf(sk, 0.88) : sk} th={back ? 1 : -1} s={1.14} sw={3.4} part={part} up={-90 - a} /> : v11 ? <Glove grip={(back ? gripL : gripR) ?? "rest"} c={back ? shadeOf(sk, 0.88) : sk} th={back ? 1 : -1} s={1.12} sw={3.8} /> : <Hand4 grip={(back ? gripL : gripR) ?? "rest"} c={back ? shadeOf(sk, 0.86) : sk} th={back ? 1 : -1} s={1.28} sw={3.6} />}</g>; })() : v8 ? <Mitt h={h} back={back} ang={back ? handDir(shoulder, aL.e, aL.h) : handDir(shoulder, aR.e, aR.h)} /> : kit.soft
    ? <g><circle cx={h[0]} cy={h[1]} r={v6 ? 13 : 15} fill={back ? shadeOf(kit.skin ?? HEAD, 0.85) : kit.skin ?? HEAD} stroke={INK} strokeWidth={5} /><circle cx={h[0] - 4} cy={h[1] - 5} r={4} fill="#fff" opacity={0.5} /></g>
    : <circle cx={h[0]} cy={h[1]} r={back ? 11 : 12} fill={back ? INK_BACK : INK} />;
  const Shoe = ({ f, sa, c }: { f: P; sa: number; c: string }) => v14 ? <g transform={`translate(${f[0]} ${f[1]}) rotate(${-sa}) scale(0.8) translate(2 -2)`}>
    <path d="M-17 -15 Q 2 -23 22 -14 Q 44 -8 44 6 Q 44 10 40 10 L -18 10 Q -25 -2 -17 -15 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-18 10 L 41 10" stroke={shadeOf(c, 0.45)} strokeWidth={6} strokeLinecap="round" />
    <path d="M18 -13 Q 30 -6 32 6" fill="none" stroke={shadeOf(c, 0.6)} strokeWidth={3} strokeLinecap="round" />
    <path d="M-8 -15 L 2 -11 M-2 -17 L 8 -12" stroke={shadeOf(c, 1.6)} strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />
    <path d="M24 -10 Q 34 -7 38 -1" fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.4} strokeLinecap="round" /></g> : <g transform={`translate(${f[0]} ${f[1]}) rotate(${-sa})`}>
    <path d="M-14 -14 Q 6 -20 22 -10 Q 40 -4 38 8 L -16 8 Q -22 -2 -14 -14 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-4 -12 Q 10 -16 20 -10" fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.35} strokeLinecap="round" />
    {v10 && <><path d="M-15 8 L 37 8" stroke={shadeOf(c, 0.45)} strokeWidth={5} strokeLinecap="round" /><rect x={-16} y={2} width={14} height={10} rx={2} fill={shadeOf(c, 0.6)} stroke={INK} strokeWidth={3} /></>}</g>;
  // scarf tails flutter behind the neck
  const tail = (k: number, amp: number) => Array.from({ length: 14 }).map((_, i): P => {
    const q = i / 13; return [neck[0] - 12 - q * (150 + k * 20), neck[1] + 8 + q * (26 + k * 30) + Math.sin(t * 0.22 + q * 5 + k) * amp * q];
  });
  const backArm = <>
        <Limb a={shB} b={aL.e} c={aL.h} w0={v14 ? 17 : 15} wm={v14 ? 14 : 12} w1={v14 ? 12.5 : 10} col={INK_BACK} cloth={backC(kit.sleeve)} cuff={v14 ? 0.9 : v9 ? 0.86 : 0.8} arm />
        {v6 && kit.puff && kit.sleeve && (() => { const m = add(shoulder, dv(p.armL[0], 12)); return <ellipse cx={m[0]} cy={m[1]} rx={19} ry={23} fill={backC(kit.sleeve)} stroke={INK} strokeWidth={5} />; })()}
        {holdL && v14 && wraps(gripL) ? <><HandBall h={aL.h} back part="back" /><g transform={holdTf(holdLAt, aL.h, angL, "L")}>{holdL}</g><HandBall h={aL.h} back part="front" /></>
          : <>{holdL && <g transform={holdTf(holdLAt, aL.h, angL, "L")}>{holdL}</g>}<HandBall h={aL.h} back /></>}
  </>;
  const sc = `translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`;
  const sq = `scale(${p.sx ?? 1} ${p.sy ?? 1})`;
  return (
    <g transform={sc}>
      {shadow && !kit.soft && <ellipse cx={0} cy={4} rx={78 * (1 - Math.min(0.5, p.hipY / 200))} ry={13} fill={INK} opacity={0.13} />}
      {shadow && kit.soft && lc && v9 && <g><defs><radialGradient id={`${id}-ls`}><stop offset="0" stopColor="#000" stopOpacity={0.3} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={-(flip ? -1 : 1) * lc.dir * 120 * lc.long} cy={8} rx={90 + 160 * lc.long} ry={20} fill={`url(#${id}-ls)`} /></g>}
      {shadow && kit.soft && <g><defs><radialGradient id={`${id}-sh`}><stop offset="0" stopColor="#000" stopOpacity={0.32} /><stop offset="0.6" stopColor="#000" stopOpacity={0.12} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={v15 ? (lL.f[0] + lR.f[0]) / 2 + 6 : 6} cy={6} rx={120 * (1 - Math.min(0.5, p.hipY / 200)) * (v15 ? 1 - Math.min(0.45, Math.max(0, -Math.max(lL.f[1], lR.f[1]) - 4) / 220) : 1)} ry={22} fill={`url(#${id}-sh)`} /></g>}
      <g transform={sq}>
        {trait === "scarf" && <g>
          <Ribbon pts={tail(1, 16)} w={(q) => 24 - q * 8} fill={acc} />
          <Ribbon pts={tail(0, 12)} w={(q) => 26 - q * 8} fill={acc} />
          {[0, 1].map((k) => { const e = tail(k, k ? 16 : 12)[13]; return <g key={k} stroke={INK} strokeWidth={4} strokeLinecap="round">{[-7, 0, 7].map((o) => <line key={o} x1={e[0]} y1={e[1] + o} x2={e[0] - 14} y2={e[1] + o + 2} />)}</g>; })}
        </g>}
        {v6 && kit.pants && !kit.gown && <path d={`M${at(8, -32)} L${at(8, 32)} L${at(-18, 30)} Q${at(-38, 0)} ${at(-18, -30)} Z`} fill={kit.pants} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
        {!kit.gown && <Limb a={lL.h} b={lL.k} c={lL.f} w0={v14 ? 21 : 19} wm={kit.knee ? 13 : v14 ? 17 : 15} w1={kit.knee ? 10 : v14 ? 15 : 12} col={kit.knee ? shadeOf(kit.knee, 0.72) : INK_BACK} cloth={backC(kit.pants)} cuff={kit.knee ? 0.56 : v14 ? 0.97 : 0.92} />}
        {kit.shoe ? <Shoe f={lL.f} sa={lL.sa} c={shadeOf(kit.shoe, 0.75)} /> : <Boot f={lL.f} sa={lL.sa} c={INK_BACK} />}
        {v6 && <>{!kit.gown && <Limb a={lR.h} b={lR.k} c={lR.f} w0={v14 ? 22 : 20} wm={kit.knee ? 14 : v14 ? 18 : 16} w1={kit.knee ? 11 : v14 ? 15.5 : 12} col={kit.knee ?? INK} cloth={kit.pants} cuff={kit.knee ? 0.56 : v14 ? 0.97 : 0.92} />}
          {kit.shoe ? <Shoe f={lR.f} sa={lR.sa} c={kit.shoe} /> : <Boot f={lR.f} sa={lR.sa} c={INK} />}</>}
        {!armsFront && backArm}
        {kit.gown && (() => { const g = kit.gown, w = add(hip, mul(u, 34)), hy = Math.max(lL.f[1], lR.f[1]) - 12, hx = hip[0];
          const L: P = add(w, mul(pr0, 32)), Bk: P = add(w, mul(pr0, -32));
          const sk = `M${L} C ${hx + 46} ${w[1] + 70} ${hx + 92} ${hy - 150} ${hx + 98} ${hy} Q ${hx} ${hy + 16} ${hx - 104} ${hy} C ${hx - 104} ${hy - 120} ${hx - 132} ${w[1] + 96} ${hx - 70} ${w[1] + 36} Q ${hx - 46} ${w[1] + 6} ${Bk} Z`;
          return <g><path d={sk} fill={g} />
            <path d={`M${Bk} Q ${hx - 46} ${w[1] + 6} ${hx - 70} ${w[1] + 36} C ${hx - 132} ${w[1] + 96} ${hx - 104} ${hy - 120} ${hx - 104} ${hy} Q ${hx - 60} ${hy + 10} ${hx - 30} ${hy + 12} Q ${hx - 50} ${w[1] + 140} ${hx - 6} ${w[1] + 10} Z`} fill={shadeOf(g, 0.78)} />
            {[0.55, 0.8].map((k) => { const yy = w[1] + (hy - w[1]) * k, xr = hx + 50 + 46 * k, xl = hx - 70 - 32 * k;
              return <path key={k} d={`M${xl} ${yy} Q ${hx} ${yy + 22} ${xr} ${yy - 4}`} fill="none" stroke={shadeOf(g, 0.62)} strokeWidth={7} strokeLinecap="round" opacity={0.75} />; })}
            <path d={`M${hx - 100} ${hy - 22} Q ${hx} ${hy - 4} ${hx + 95} ${hy - 22}`} fill="none" stroke="#FBF6EA" strokeWidth={8} strokeDasharray="2 11" strokeLinecap="round" opacity={0.85} />
            <path d={`M${hx + 20} ${w[1] + 40} Q ${hx + 50} ${hy - 200} ${hx + 60} ${hy - 30}`} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.15} strokeLinecap="round" />
            <path d={sk} fill="none" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" /></g>; })()}
        <Seg a={hip} b={neck} w0={18} w1={24} />
        {kit.shirt && v6 && (() => { const long = kit.coat === "lab" || (v10 && kit.frock) ? 70 : 0, hem = -14 - long, sh = shadeOf(kit.shirt, 0.8), top = kit.gown ? 28 : hem;
          const front = `M${at(TORSO, 20)} Q${at(TORSO + 4, 46)} ${at(TORSO - 22, 45)} Q${at(74, 40)} ${at(44, 33)} Q${at(14, 36)} ${at(top, 38 + long * 0.18)}`;
          const back = `L${at(top, -38 - long * 0.18)} Q${at(14, -36)} ${at(44, -33)} Q${at(74, -40)} ${at(TORSO - 22, -45)} Q${at(TORSO + 4, -46)} ${at(TORSO, -20)} Z`;
          return <g><path d={front + " " + back} fill={kit.shirt} />
            {v10 && <><defs><linearGradient id={`${id}-tg`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0.22} /><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="0.85" stopColor="#fff" stopOpacity={lum(kit.shirt) < 0.3 ? 0.16 : 0.12} /></linearGradient></defs>
              <path d={front + " " + back} fill={`url(#${id}-tg)`} />
              {kit.frock && <path d={`M${at(-6, -38)} Q${at(-10, 0)} ${at(-6, 38)} M${at(-14, 4)} L${at(top + 6, 10)}`} fill="none" stroke={shadeOf(kit.shirt, 0.6)} strokeWidth={4} strokeLinecap="round" />}
              {[0.35, 0.6].map((k) => <path key={k} d={`M${at(TORSO * k, -30)} Q${at(TORSO * k - 6, -8)} ${at(TORSO * k - 2, 6)}`} fill="none" stroke={shadeOf(kit.shirt!, 0.7)} strokeWidth={3} opacity={0.6} strokeLinecap="round" />)}</>}
            <path d={`M${at(TORSO - 12, -43)} Q${at(74, -38)} ${at(44, -31)} Q${at(14, -34)} ${at(top, -36 - long * 0.18)} L${at(top, -18)} Q${at(44, -16)} ${at(TORSO - 16, -24)} Z`} fill={sh} opacity={0.85} />
            {kit.belt && !kit.coat && <path d={`M${at(-3, -37)} L${at(-3, 37)} L${at(-14, 38)} L${at(-14, -38)} Z`} fill={kit.belt} stroke={INK} strokeWidth={3} />}
            {kit.gown && <path d={`M${at(28, -36)} Q${at(22, 0)} ${at(28, 36)}`} fill="none" stroke={shadeOf(kit.shirt, 0.6)} strokeWidth={8} strokeLinecap="round" />}
            <path d={front + " " + back} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {kit.coat && (() => { const n = neck, q1 = add(add(n, mul(pr0, 16)), mul(u, -34)), q2 = add(add(n, mul(pr0, -16)), mul(u, -34)), m = add(mul(neck, 0.58), mul(add(hip, mul(u, -16 - long)), 0.42));
              return <g><path d={`M${add(n, mul(pr0, 22))} L${q1} L${m} L${q2} L${add(n, mul(pr0, -22))}`} fill={kit.coat === "suit" ? "#F3EEE2" : shadeOf(kit.shirt!, 0.92)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                {kit.tie && <path d={`M${add(n, mul(u, -6))} L${add(add(n, mul(u, -30)), mul(pr0, 6))} L${add(mul(neck, 0.6), mul(add(hip, mul(u, -16 - long)), 0.4))} L${add(add(n, mul(u, -30)), mul(pr0, -6))} Z`} fill={kit.tie} stroke={INK} strokeWidth={3} />}
                {[0.55, 0.75].map((k) => { const b = add(mul(neck, 1 - k), mul(add(hip, mul(u, -16 - long)), k)); return <circle key={k} cx={b[0] + pr0[0] * 4} cy={b[1]} r={4} fill={INK} />; })}</g>; })()}
            {kit.badges && (() => { const m = add(add(hip, mul(u, TORSO - 44)), mul(pr0, 20)); return <g transform={`translate(${m[0]} ${m[1]}) rotate(${p.lean + p.tilt * 0.5}) scale(0.5)`}>{kit.badges}</g>; })()}
            {kit.lace && <g transform={`translate(${neck[0]} ${neck[1]}) rotate(${p.lean})`}><path d="M-20 4 V -16 Q 0 -22 20 -16 V 4 Q 0 10 -20 4 Z" fill="#FBF6EA" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d="M-20 4 q 5 7 10 0 q 5 7 10 0 q 5 7 10 0 q 5 7 10 0" fill="#FBF6EA" stroke={INK} strokeWidth={3} /><circle cx={2} cy={14} r={7} fill="#C9A24A" stroke={INK} strokeWidth={3} /></g>}
          </g>; })()}
        {kit.shirt && !v6 && (() => { const pr: P = [-u[1], u[0]], a1 = add(neck, mul(pr, 30)), a2 = add(neck, mul(pr, -30)), b1 = add(add(hip, mul(pr, 25)), mul(u, -16)), b2 = add(add(hip, mul(pr, -25)), mul(u, -16));
          const long = kit.coat === "lab" ? 70 : 0, c1 = add(b1, add(mul(u, -long), mul(pr, long * 0.18))), c2 = add(b2, add(mul(u, -long), mul(pr, -long * 0.18)));
          const mid = (k: number): P => add(mul(neck, 1 - k), mul(add(hip, mul(u, -16 - long)), k)), back = (k: number) => add(add(a2, mul(sub(c2, a2), k)), mul(pr, 13));
          return <g><path d={`M${a1} L${c1} L${c2} L${a2} Z`} fill={kit.shirt} />
            <path d={`M${a2} L${c2} L${back(1)} L${back(0)} Z`} fill={shadeOf(kit.shirt, 0.8)} />
            <path d={`M${a1} L${c1} L${c2} L${a2} Z`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            {kit.coat && (() => { const n = neck, q1 = add(add(n, mul(pr, 16)), mul(u, -34)), q2 = add(add(n, mul(pr, -16)), mul(u, -34)), m = mid(0.42);
              return <g><path d={`M${add(n, mul(pr, 24))} L${q1} L${m} L${q2} L${add(n, mul(pr, -24))}`} fill={kit.coat === "suit" ? "#F3EEE2" : shadeOf(kit.shirt, 0.92)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
                {kit.tie && <path d={`M${add(n, mul(u, -6))} L${add(add(n, mul(u, -30)), mul(pr, 6))} L${mid(0.4)} L${add(add(n, mul(u, -30)), mul(pr, -6))} Z`} fill={kit.tie} stroke={INK} strokeWidth={3} />}
                {[0.55, 0.75].map((k) => { const b = mid(k); return <circle key={k} cx={b[0]} cy={b[1]} r={4} fill={INK} />; })}
                {kit.coat === "lab" && (() => { const k0 = add(mid(0.62), mul(pr, 12)); return <g><rect x={k0[0] - 2} y={k0[1] - 6} width={24} height={22} fill="none" stroke={INK} strokeWidth={3} opacity={0.6} /><path d={`M${k0[0] + 6} ${k0[1] - 14} V ${k0[1] + 2}`} stroke={ACCENT.none} strokeWidth={4} /></g>; })()}
              </g>; })()}
            {kit.pocket && (() => { const m = add(add(neck, mul(u, -44)), mul(pr, 14)); return <g transform={`translate(${m[0]} ${m[1]}) rotate(${p.lean})`}>
              <rect x={-8} y={-22} width={22} height={18} rx={2} fill={kit.pocket} stroke={INK} strokeWidth={3} transform="rotate(-8)" />
              <path d="M-14 -6 H 20 V 14 Q 3 20 -14 14 Z" fill={shadeOf(kit.shirt!, 0.9)} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /></g>; })()}
            {kit.stripes && [-14, 0, 14].map((o) => { const c1 = add(neck, mul(pr, o)), c2 = add(add(hip, mul(pr, o * 0.85)), mul(u, -14)); return <line key={o} x1={c1[0]} y1={c1[1]} x2={c2[0]} y2={c2[1]} stroke={INK} strokeWidth={4} opacity={0.4} />; })}
            {kit.medal && (() => { const m = add(add(neck, mul(u, -42)), mul(pr, 12)); return <g><path d={`M${m[0] - 6} ${m[1] - 16} L ${m[0]} ${m[1]} L ${m[0] + 6} ${m[1] - 16}`} fill="none" stroke={ACCENT.none} strokeWidth={5} /><circle cx={m[0]} cy={m[1] + 6} r={9} fill="#E9C46A" stroke={INK} strokeWidth={4} /></g>; })()}
          </g>; })()}
        {kit.hat === "hood" && (() => { const b = add(hc, mul([Math.sin((p.lean + p.tilt - 150) * D), -Math.cos((p.lean + p.tilt - 150) * D)], R)), g: P = [hip[0] - 70, -6];
          const dd = `M${b[0]} ${b[1]} C ${b[0] - 50} ${b[1] + 60} ${g[0] + 10} ${g[1] - 160} ${g[0]} ${g[1]}`;
          return <g><path d={dd} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={dd} fill="none" stroke={ACCENT.none} strokeWidth={13} strokeLinecap="round" />
            <path d={dd} fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="3 13" opacity={0.6} /><circle cx={g[0]} cy={g[1]} r={12} fill={INK} /></g>; })()}
        {!v6 && <><Limb a={lR.h} b={lR.k} c={lR.f} w0={20} wm={16} w1={12} col={INK} cloth={kit.pants} cuff={0.92} />
        {kit.shoe ? <Shoe f={lR.f} sa={lR.sa} c={kit.shoe} /> : <Boot f={lR.f} sa={lR.sa} c={INK} />}</>}
        {kit.dress && (() => { const pr: P = [-u[1], u[0]], top1 = add(add(hip, mul(pr, 26)), mul(u, 30)), top2 = add(add(hip, mul(pr, -26)), mul(u, 30));
          const f = (lL.f[1] + lR.f[1]) / 2 - 22, b1: P = [hip[0] + 70, f], b2: P = [hip[0] - 66, f], m: P = [hip[0], f + 10];
          return <g><path d={`M${top1} Q ${b1[0] - 4} ${(top1[1] + f) / 2} ${b1} Q ${m[0]} ${m[1]} ${b2} Q ${b2[0] + 4} ${(top2[1] + f) / 2} ${top2} Z`} fill={kit.dress} />
            <path d={`M${top2} Q ${b2[0] + 4} ${(top2[1] + f) / 2} ${b2} L ${b2[0] + 30} ${f + 4} Q ${hip[0] - 22} ${(top2[1] + f) / 2} ${top2} Z`} fill={shadeOf(kit.dress, 0.78)} />
            {[-24, 10].map((o) => <path key={o} d={`M${hip[0] + o * 0.4} ${top1[1] + 20} Q ${hip[0] + o} ${(top1[1] + f) / 2} ${hip[0] + o * 1.6} ${f}`} fill="none" stroke={INK} strokeWidth={3} opacity={0.25} />)}
            <path d={`M${top1} Q ${b1[0] - 4} ${(top1[1] + f) / 2} ${b1} Q ${m[0]} ${m[1]} ${b2} Q ${b2[0] + 4} ${(top2[1] + f) / 2} ${top2} Z`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>; })()}
        {kit.apron && (() => { const pr: P = [-u[1], u[0]], a1 = add(add(neck, mul(u, -30)), mul(pr, 18)), a2 = add(add(neck, mul(u, -30)), mul(pr, -18)), f = (lL.f[1] + lR.f[1]) / 2 - 60;
          return <g><path d={`M${a1} L ${hip[0] + 40} ${f} Q ${hip[0]} ${f + 10} ${hip[0] - 36} ${f} L ${a2} Z`} fill={kit.apron} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
            <path d={`M${hip[0] - 30} ${hip[1] + 6} H ${hip[0] + 34}`} stroke={INK} strokeWidth={4} opacity={0.5} /></g>; })()}
        <g transform={`translate(${hc[0]} ${hc[1]}) rotate(${p.lean + p.tilt + nod})`}><Head trait={trait} expr={expr} id={id} look={look} kit={kit} fx={fx} t={t} blink={blink} talk={tk} lx={lc ? lc.dir * (flip ? -1 : 1) : 1} mo={mo} browY={browY} />{headProp}</g>
        {armsFront && backArm}
        {kit.pearls && <g transform={`translate(${neck[0]} ${neck[1]}) rotate(${p.lean})`}>{Array.from({ length: 9 }).map((_, i) => { const xx = -28 + i * 7; return <circle key={i} cx={xx} cy={6 + 0.012 * xx * xx} r={5.5} fill="#FBF6EA" stroke={INK} strokeWidth={2} />; })}</g>}
        {trait === "scarf" && <g transform={`translate(${neck[0]} ${neck[1] + 8}) rotate(${p.lean})`}>
          <rect x={-34} y={-14} width={68} height={28} rx={14} fill={acc} stroke={INK} strokeWidth={6} />
          <path d="M-20 -12 Q -16 0 -20 12 M 2 -13 Q 6 0 2 13" fill="none" stroke={INK} strokeWidth={3} opacity={0.45} />
        </g>}
        {trait === "professor" && <g transform={`translate(${neck[0]} ${neck[1] + 4}) rotate(${p.lean})`}>
          <path d="M0 0 L -30 -16 L -30 16 Z M0 0 L 30 -16 L 30 16 Z" fill={acc} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <rect x={-8} y={-9} width={16} height={18} rx={5} fill={acc} stroke={INK} strokeWidth={5} />
        </g>}
        {trait === "aviator" && <g transform={`translate(${neck[0]} ${neck[1] + 2}) rotate(${p.lean})`}>
          <path d="M-26 -8 Q 0 8 26 -8 L 20 10 Q 0 22 -20 10 Z" fill={acc} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>}
        {kit.bow && <g transform={`translate(${neck[0]} ${neck[1] + 6}) rotate(${p.lean})`}><path d="M0 0 L -18 -10 L -18 10 Z M0 0 L 18 -10 L 18 10 Z" fill={INK} /></g>}
        <Limb a={shF} b={aR.e} c={aR.h} w0={v14 ? 18 : 16} wm={v14 ? 15 : 13} w1={v14 ? 13 : 10} col={INK} cloth={kit.sleeve} cuff={v14 ? 0.9 : v9 ? 0.86 : 0.8} arm />
        {v6 && kit.puff && kit.sleeve && (() => { const m = add(shoulder, dv(p.armR[0], 12)); return <g><ellipse cx={m[0]} cy={m[1]} rx={19} ry={23} fill={kit.sleeve} stroke={INK} strokeWidth={5} /><path d={`M${m[0] - 10} ${m[1] - 18} q 8 -6 16 -2`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" /></g>; })()}
        {hold && v14 && wraps(gripR) ? <><HandBall h={aR.h} part="back" /><g transform={holdTf(holdAt, aR.h, angR, "R")}>{hold}</g><HandBall h={aR.h} part="front" /></>
          : <>{hold && <g transform={holdTf(holdAt, aR.h, angR, "R")}>{hold}</g>}<HandBall h={aR.h} /></>}
        {check && v9 && !both && !kit.twoHands && (() => { const sd = (h: P) => (h[0] - hip[0]) * pr0[0] + (h[1] - hip[1]) * pr0[1], a = sd(aL.h), b = sd(aR.h);
          return (a > 28 && b > 28) || (a < -28 && b < -28) ? <circle cx={hip[0]} cy={hip[1] - 60} r={190} fill="none" stroke="#FF0033" strokeWidth={14} strokeDasharray="30 16" /> : null; })()}
        {prop === "bulb" && <Bulb x={aR.h[0]} y={aR.h[1] - 70} acc={acc} />}
        {prop === "roll" && <g transform={`translate(${aR.h[0]} ${aR.h[1]}) rotate(-28)`}>
          <rect x={-70} y={-16} width={140} height={32} rx={6} fill={PAPER_D} stroke={INK} strokeWidth={5} />
          <ellipse cx={70} cy={0} rx={8} ry={16} fill={PAPER} stroke={INK} strokeWidth={5} /><path d="M70 0 m -3 0 a 3 3 0 1 0 6 0" fill="none" stroke={INK} strokeWidth={3} />
          <rect x={-22} y={-17} width={14} height={34} fill={acc} stroke={INK} strokeWidth={4} />
          <circle r={12} fill={INK} />
        </g>}
      </g>
    </g>
  );
};

export const Bulb: React.FC<{ x: number; y: number; acc: string; s?: number }> = ({ x, y, acc, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * 360 - 90, p0 = [Math.cos(a * D) * 50, Math.sin(a * D) * 50 - 6], p1 = [Math.cos(a * D) * 74, Math.sin(a * D) * 74 - 6];
      return <line key={i} x1={p0[0]} y1={p0[1]} x2={p1[0]} y2={p1[1]} stroke={acc} strokeWidth={8} strokeLinecap="round" />; })}
    <path d="M-28 -6 A 30 30 0 1 1 28 -6 Q 18 10 16 24 L -16 24 Q -18 10 -28 -6 Z" fill="#fffbe9" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-8 22 L -4 2 L 4 10 L 8 22" fill="none" stroke={INK} strokeWidth={3.5} />
    <rect x={-17} y={24} width={34} height={16} rx={4} fill={PAPER_D} stroke={INK} strokeWidth={5} />
    <path d="M-12 -18 Q -8 -28 2 -30" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.35} />
  </g>
);
