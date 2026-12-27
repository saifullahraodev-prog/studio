// Grampsake Short #3 "The Paper Plane": cast, sets and props (1955 hospital: two wings facing each other across a courtyard).
// World layout of the courtyard (all wide shots share it): ground G = 1500; Eddie's window (left wing) x 60..290, y 760..1160;
// Rose's window (right wing) x 830..1030, y 720..1100. Planes fly between the two sills.
import React from "react";
import type { InkKit } from "../stick/ink";
import { INKC } from "../stick/ink";
import { fontFamily, Glow, SH } from "./kit";
import { sm } from "./watch-sets";
import type { V2 } from "./watch-sets";
const ink = INKC.ink, sn = Math.sin;
const K = (k: InkKit): InkKit => ({ scarf: null, ...k });

// ---------- cast ----------
export const EDDIE = K({ hair: "side", hairC: "#6A4A30", wear: { style: "vest", c: "#8A6446", sleeve: "#DCE4EC", check: "#6E4E36", pants: "#C8D4E0", shoe: "#5A4A3A" } }); // pyjamas + knitted vest
export const ROSE = K({ hair: "bun", hairC: "#3A2A22", wear: { style: "cardigan", c: "#5A8AC8", inner: "#F4F1EA", skirt: "#F4F1EA", shoe: "#C8B8A8" } }); // nightdress + her blue cardigan
export const ROSE_COAT = K({ hair: "bun", hairC: "#3A2A22", wear: { style: "coat", c: "#5A8AC8", inner: "#F4F1EA", skirt: "#E8E0D0", shoe: "#5A4030" } });
export const EDDIE_OUT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "sweater", c: "#8A6446", check: "#6E4E36", pants: "#4A4A52", shoe: "#3A2C22" } });
export const NURSE = K({ hair: "bun", hairC: "#6A4A30", wear: { style: "shirt", c: "#F2F5F8", skirt: "#F2F5F8", shoe: "#E4E4E4", belt: "#C8D2DC" } });
export const EDDIE_SUIT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "suit", c: "#2E3440", inner: "#F4F1EA", tie: "#5A8AC8", pants: "#2E3440", shoe: "#1E1A18" } });
export const BRIDE_ROSE = K({ hair: "bun", hairC: "#3A2A22", wear: { style: "shirt", c: "#F4F1EA", skirt: "#F4F1EA", shoe: "#E9E2D2" } });
export const SON3 = K({ hair: "side", hairC: "#6A4A30", wear: { style: "shirt", c: "#C9A24A", pants: "#4A5670", shoe: "#3A2C22" } });
export const DAUGHTER3 = K({ hair: "bun", hairC: "#3A2A22", wear: { style: "cardigan", c: "#5A8AC8", inner: "#F4F1EA", skirt: "#7A5A8A", shoe: "#3A2C22" } });
// head props (head space: centre 0,0, radius 64, face toward +x)
export const NURSE_CAP = <path d="M-38 -54 Q 0 -92 38 -54 L 28 -42 Q 0 -62 -28 -42 Z" fill="#FFFFFF" stroke={ink} strokeWidth={3.5} strokeLinejoin="round" />;
export const OLD_LINES = <g fill="none" stroke={ink} strokeLinecap="round" opacity={0.4} strokeWidth={2.4}><path d="M-2 -46 Q 16 -52 34 -45 M 4 -37 Q 18 -42 30 -37" /></g>;
export const VEIL = <path d="M-46 -60 Q -96 -20 -88 52 Q -60 30 -40 -40 Z" fill="#FFFFFF" opacity={0.75} stroke={ink} strokeWidth={2.5} />;
export const RIBBON = <g><path d="M-58 -30 l -16 -12 l 2 22 Z M -58 -30 l -20 6 l 14 12 Z" fill="#5A8AC8" stroke={ink} strokeWidth={2.5} strokeLinejoin="round" /></g>;

// ---------- props ----------
// a paper dart seen from the side, nose toward +x; n = the number pencilled on the wing
export const PaperPlane: React.FC<{ s?: number; n?: number; old?: number; dog?: boolean; word?: string; scrib?: boolean }> = ({ s = 1, n, old = 0, dog, word, scrib }) => {
  const p = old ? "#EADFC2" : "#F8F6F0", d = old ? "#CDBF9C" : "#D9D6CC";
  return <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M62 0 L-40 -25 L-30 -3 Z" fill={p} stroke={ink} strokeWidth={3.4} />
    <path d="M62 0 L-30 -3 L-38 15 Z" fill={d} stroke={ink} strokeWidth={3.4} />
    <path d="M58 -1 L-36 -14 M50 -4 L-30 -20" stroke="#9AB0C8" strokeWidth={1.4} opacity={0.6} />
    {dog && <g transform="translate(-6 -10) rotate(14) scale(0.5)" fill="none" stroke="#4A5A7A" strokeWidth={3} strokeLinecap="round"><circle cx={0} cy={0} r={9} /><path d="M-8 -6 l -5 -8 M 8 -6 l 5 -8 M -3 2 h 6" /><circle cx={-3} cy={-2} r={1} fill="#4A5A7A" /><circle cx={3} cy={-2} r={1} fill="#4A5A7A" /></g>}
    {scrib && <path d="M40 2 Q 30 6 20 3 T 0 5 T -22 7 M 30 7 Q 20 10 10 8 T -14 10" fill="none" stroke="#5A5A6A" strokeWidth={1.3} opacity={0.8} />}
    {word && <text x={-22} y={-7} fontFamily={fontFamily} fontWeight={800} fontSize={8} fill="#4A5A7A" transform="rotate(14 -22 -7)">{word}</text>}
    {n !== undefined && <text x={-14} y={-6} fontFamily={fontFamily} fontWeight={800} fontSize={14} fill="#4A5A7A" transform="rotate(14 -14 -6)">{n}</text>}
  </g>; };
// an unfolded note: ruled school paper with its fold creases; open 0 = still half folded, 1 = flat; lines = what is written
export const Note: React.FC<{ w?: number; h?: number; lines?: string[]; open?: number; old?: number; fs?: number; scrib?: boolean; reveal?: number }> = ({ w = 320, h = 230, lines = [], open = 1, old = 0, fs = 28, scrib, reveal = 1 }) => {
  const total = lines.join("").length; let left = Math.floor(total * reveal);
  const sx = 0.35 + 0.65 * open, p = old ? "#EADFC2" : "#F8F6F0";
  return <g transform={`scale(${sx} 1)`} strokeLinejoin="round">
    <path d={`M${-w / 2} ${-h / 2} H ${w / 2} V ${h / 2} H ${-w / 2} Z`} fill={p} stroke={ink} strokeWidth={4} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${-w / 2 + 14} ${-h / 2 + 34 + i * 32} H ${w / 2 - 14}`} stroke="#8FB0D8" strokeWidth={2} opacity={0.55} />)}
    <path d={`M${-w / 2 + 30} ${-h / 2} V ${h / 2}`} stroke="#C9A0A0" strokeWidth={2} opacity={0.5} />
    <path d={`M0 ${-h / 2} V ${h / 2} M${-w / 2} ${-h / 2} L 0 ${-h / 6} L ${w / 2} ${-h / 2}`} stroke="#B8B0A0" strokeWidth={2.4} opacity={0.7} fill="none" />
    {old > 0 && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#B08850" opacity={0.12} />}
    {scrib && [0, 1, 2, 3].map((i) => <path key={i} d={`M${-w / 2 + 44} ${-h / 2 + 30 + i * 32} q 20 -8 40 0 t 40 0 t 40 0 t ${30 + (i % 2) * 30} 0`} stroke="#6A6E7A" strokeWidth={2.6} fill="none" opacity={0.6} />)}
    {lines.map((l0, i) => { const l = l0.slice(0, Math.max(0, left)); left -= l0.length; return <text key={i} x={-w / 2 + 44} y={-h / 2 + 58 + i * fs * 1.25} fontFamily={fontFamily} fontWeight={700} fontSize={fs} fill="#4A4E5E" opacity={0.85}>{l}</text>; })}
  </g>; };
// the tin box (open 0..1 = lid lifted); n = how many planes show over the rim
export const Tin: React.FC<{ s?: number; open?: number; t?: number; noLid?: boolean }> = ({ s = 1, open = 0, t = 0, noLid }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  {open > 0 && [[-70, -6, -20, 0], [-36, -14, 10, 1], [-2, -8, -6, 2], [30, -16, 18, 3], [62, -8, -12, 4], [-52, -22, 4, 5], [14, -24, -14, 6], [46, -26, 8, 7]].map(([x, y, r, i]) =>
    <g key={i} transform={`translate(${x} ${y - 26 * open + 2 * sn(t * 0.06 + i)}) rotate(${r})`} opacity={sm(0, 0.4, open)}><PaperPlane s={0.7} old={1} n={[12, 47, 3, 88, 61, 99, 7, 25][i as number]} /></g>)}
  <rect x={-110} y={-10} width={220} height={120} rx={10} fill="#6A8AB0" stroke={ink} strokeWidth={5} />
  <path d="M-96 20 H 96 M -96 88 H 96" stroke="#4E6E94" strokeWidth={4} />
  {[-60, 0, 60].map((x) => <g key={x} transform={`translate(${x} 54)`}><circle r={13} fill="#E9C46A" stroke={ink} strokeWidth={3} /><circle r={5} fill="#C08A40" /></g>)}
  {!noLid && <g transform={`translate(110 -10) rotate(${200 * open}) translate(-110 10)`}><rect x={-116} y={-24} width={232} height={22} rx={6} fill="#7A9AC0" stroke={ink} strokeWidth={5} /></g>}
</g>;
export const TinLid: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-116} y={-11} width={232} height={22} rx={6} fill="#7A9AC0" stroke={ink} strokeWidth={5} /></g>;
// a crutch from (x0, y0) (under the arm) to the floor (x1, y1)
export const Crutch: React.FC<{ a: V2; b: V2 }> = ({ a, b }) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return <g transform={`translate(${a[0]} ${a[1]}) rotate(${r - 90})`} strokeLinecap="round"><path d={`M-14 0 H 14 M 0 6 V ${d - 6}`} stroke={ink} strokeWidth={16} /><path d={`M-14 0 H 14 M 0 6 V ${d - 6}`} stroke="#A8865E" strokeWidth={9} />
    <path d={`M-12 ${d * 0.38} H 12`} stroke={ink} strokeWidth={12} /><rect x={-7} y={d - 14} width={14} height={16} rx={4} fill="#2A2A2A" /></g>; };
// a quadratic flight path a -> c (control) -> b with a gentle bob; returns position + nose angle
export const flight = (f: number, a: V2, c: V2, b: V2, bob = 8): [number, number, number] => {
  const q = Math.max(0, Math.min(1, f)), pt = (k: number): V2 => [(1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1] + bob * sn(k * 9)];
  const p = pt(q), p2 = pt(Math.min(1, q + 0.01)), p1 = pt(Math.max(0, q - 0.01));
  return [p[0], p[1], (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI]; };

// ---------- the courtyard ----------
// season 0 summer, 1 autumn, 2 winter, 3 spring (fractions blend)
const seasonC = (s: number) => { const k = ((s % 4) + 4) % 4; return k < 1 ? "#5E9A52" : k < 2 ? "#D08A3A" : k < 3 ? "#E8EEF6" : "#E9A8C0"; };
export const Tree: React.FC<{ x: number; y: number; t: number; season?: number; s?: number }> = ({ x, y, t, season = 0, s = 1 }) => { const c = seasonC(season), bare = season >= 2 && season < 3;
  return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M-16 0 Q -12 -150 -6 -260 L 6 -260 Q 12 -150 18 0 Z" fill="#5A4636" stroke={ink} strokeWidth={5} />
    <path d="M0 -200 Q -60 -260 -110 -290 M 2 -230 Q 60 -280 110 -300 M 0 -260 Q -10 -320 4 -360" stroke="#5A4636" strokeWidth={14} fill="none" strokeLinecap="round" />
    {!bare && [[-90, -320, 90], [70, -330, 96], [0, -390, 100], [-40, -280, 80], [60, -270, 76]].map(([cx, cy, r], i) =>
      <circle key={i} cx={cx + 3 * sn(t * 0.03 + i)} cy={cy} r={r} fill={c} stroke={ink} strokeWidth={5} opacity={0.97} />)}
    {bare && <g fill="#FFFFFF" opacity={0.9}><ellipse cx={-80} cy={-292} rx={30} ry={8} /><ellipse cx={80} cy={-302} rx={28} ry={8} /><ellipse cx={0} cy={-362} rx={16} ry={6} /></g>}
  </g>; };
export const Courtyard: React.FC<{ G: number; t: number; season?: number; dark?: number }> = ({ G, t, season = 0, dark = 0 }) => { const snow = season >= 2 && season < 3;
  return <g>
    <defs><linearGradient id="cysky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={snow ? "#B8C8DC" : "#8FC0E8"} /><stop offset="1" stopColor={snow ? "#E2E8F0" : "#E8F2F8"} /></linearGradient></defs>
    <rect x={-800} y={-800} width={2800} height={G + 800} fill="url(#cysky)" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((i * 430 + t * 0.25) % 1800) - 300} cy={260 + i * 90} rx={130} ry={34} fill="#FFFFFF" opacity={0.7} />)}
    {/* far wing of the hospital closing the courtyard */}
    <rect x={-200} y={980} width={1500} height={G - 980} fill="#C49A80" stroke={ink} strokeWidth={5} /><path d="M-200 980 H 1300" stroke="#E8DCC8" strokeWidth={14} />
    {[200, 380, 560, 740, 920].map((x) => <rect key={x} x={x} y={1080} width={70} height={120} fill="#5A6A80" stroke={ink} strokeWidth={4} />)}
    <rect x={-800} y={G} width={2800} height={1000} fill={snow ? "#EEF2F8" : "#8A9A6A"} /><path d={`M-800 ${G} H 2000`} stroke={ink} strokeWidth={5} />
    <path d={`M200 ${G + 40} Q 540 ${G + 20} 880 ${G + 40} L 1000 ${G + 400} H 80 Z`} fill={snow ? "#DCE4EE" : "#B8A888"} opacity={0.8} />
    <Tree x={545} y={G + 20} t={t} season={season} s={0.9} />
    {snow && Array.from({ length: 50 }).map((_, i) => <circle key={i} cx={((i * 523) % 1500) - 200 + 20 * sn(t * 0.02 + i)} cy={((t * (1 + (i % 3) * 0.4) * 2 + i * 311) % 2200) - 200} r={3 + (i % 3)} fill="#FFFFFF" opacity={0.8} />)}
    {dark > 0 && <rect x={-800} y={-800} width={2800} height={3000} fill="#0E1830" opacity={dark} />}
  </g>; };
const BRICK = "#A86E58", TRIM = "#E8DCC8";
const bricks = (x0: number, x1: number, y0: number, y1: number) => Array.from({ length: Math.floor((y1 - y0) / 46) }).map((_, i) =>
  <path key={i} d={`M${x0} ${y0 + 23 + i * 46} H ${x1}`} stroke="#8A5442" strokeWidth={3} opacity={0.5} />);
// a sash window seen from outside (x, y = top-left, w, h): open = how far the lower sash is pushed up; blind = how far the blind is down
export const Sash: React.FC<{ x: number; y: number; w: number; h: number; open?: number; blind?: number; sign?: boolean; t: number; card?: number; cardText?: string }> = ({ x, y, w, h, open = 0, blind = 0, sign, t, card = 0, cardText }) => { const lowTop = y + h / 2 - (h / 2) * open;
  return <g strokeLinejoin="round">
    {blind > 0 && <g><rect x={x + 6} y={y + 6} width={w - 12} height={(h - 12) * blind} fill="#E4D6B4" stroke={ink} strokeWidth={4} />
      {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M${x + 6} ${y + 6 + (h - 12) * blind * (i + 1) / 6} H ${x + w - 6}`} stroke="#C8B890" strokeWidth={3} />)}
      <circle cx={x + w / 2} cy={y + 6 + (h - 12) * blind + 12} r={8} fill="none" stroke={ink} strokeWidth={3} /></g>}
    {/* upper sash glass (always), lower sash glass (slides up when opened) */}
    <rect x={x} y={y} width={w} height={h / 2} fill="#CFE3F2" opacity={0.28} />
    <rect x={x} y={lowTop} width={w} height={h / 2} fill="#CFE3F2" opacity={0.28} />
    <path d={`M${x + 20} ${y + h * 0.42} L ${x + w * 0.45} ${y + 16} M ${x + 40} ${lowTop + h * 0.44} L ${x + w * 0.5} ${lowTop + 20}`} stroke="#FFFFFF" strokeWidth={9} opacity={0.35} strokeLinecap="round" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#F2EEE4" strokeWidth={14} /><rect x={x} y={y} width={w} height={h} fill="none" stroke={ink} strokeWidth={4} />
    <path d={`M${x} ${y + h / 2} H ${x + w} M ${x} ${lowTop} H ${x + w} M ${x + w / 2} ${y} V ${y + h / 2} M ${x + w / 2} ${lowTop} V ${lowTop + h / 2}`} stroke="#F2EEE4" strokeWidth={9} />
    {sign && <g transform={`translate(${x + w * 0.5} ${lowTop + h * 0.36})`}><rect x={-78} y={-26} width={156} height={52} fill="#F4F1E6" stroke={ink} strokeWidth={3.5} />
      <text x={0} y={-2} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={20} fill="#2A2A34" letterSpacing={2}>NO</text>
      <text x={0} y={19} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={20} fill="#2A2A34" letterSpacing={2}>VISITORS</text></g>}
    {card > 0 && cardText && <g opacity={card} transform={`translate(${x + w * 0.5} ${lowTop + h * 0.36 - 2})`}><rect x={-Math.max(62, cardText.length * 11 + 14)} y={-32} width={2 * Math.max(62, cardText.length * 11 + 14)} height={64} fill="#F8F6F0" stroke={ink} strokeWidth={3} /><text x={0} y={11} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={cardText.length > 6 ? 24 : 36} fill="#3E6FA6">{cardText}</text></g>}
  </g>; };
// Eddie's wing (left): the dark ward inside, then `inside` (Eddie), then the brick wall with the window hole, the sash and the sill
export const EddieWing: React.FC<{ t: number; inside?: React.ReactNode; open?: number; G: number }> = ({ t, inside, open = 0, G }) => <g>
  <rect x={60} y={760} width={230} height={400} fill="#4A5A66" /><rect x={60} y={760} width={230} height={400} fill="#E8DCB0" opacity={0.18} />
  {inside}
  <path d={`M-800 300 H 340 V ${G} H -800 Z M60 760 V 1160 H 290 V 760 Z`} fill={BRICK} fillRule="evenodd" stroke={ink} strokeWidth={5} />
  {bricks(-800, 340, 300, G)}<path d={`M60 760 V 1160 H 290 V 760 Z`} fill="none" stroke={ink} strokeWidth={5} />
  <rect x={300} y={300} width={40} height={G - 300} fill="#8A5442" opacity={0.5} />
  <Sash x={60} y={760} w={230} h={400} open={open} t={t} />
  <rect x={40} y={1160} width={270} height={22} fill={TRIM} stroke={ink} strokeWidth={4} />
</g>;
// Rose's wing (right)
export const RoseWing: React.FC<{ t: number; inside?: React.ReactNode; open?: number; blind?: number; sign?: boolean; G: number; sill?: number; card?: number; cardText?: string; lit?: number }> = ({ t, inside, open = 0, blind = 0, sign = true, G, sill = 0, card = 0, cardText, lit = 1 }) => <g>
  <rect x={830} y={720} width={200} height={380} fill="#4A5A66" /><rect x={830} y={720} width={200} height={380} fill="#E8DCB0" opacity={0.18 * lit} />
  {inside}
  <path d={`M780 260 H 2000 V ${G} H 780 Z M830 720 V 1100 H 1030 V 720 Z`} fill={BRICK} fillRule="evenodd" stroke={ink} strokeWidth={5} />
  {bricks(780, 2000, 260, G)}<rect x={780} y={260} width={40} height={G - 260} fill="#C08A70" opacity={0.5} />
  <Sash x={830} y={720} w={200} h={380} open={open} blind={blind} sign={sign} t={t} card={card} cardText={cardText} />
  <rect x={810} y={1100} width={240} height={22} fill={TRIM} stroke={ink} strokeWidth={4} />
  {/* the planes piling up on her sill */}
  {Array.from({ length: Math.min(9, sill) }).map((_, i) => <g key={i} transform={`translate(${846 + (i % 5) * 38} ${1096 - Math.floor(i / 5) * 10}) rotate(${(i % 3) * 6 - 6})`}><PaperPlane s={0.42} /></g>)}
</g>;
// Eddie's ward from inside: pale green wall, an iron bed, a wall calendar; the tall window shows Rose's wing across the courtyard
export const Ward: React.FC<{ G: number; t: number; view: React.ReactNode; dark?: number; rain?: number; page?: number }> = ({ G, t, view, dark = 0, rain = 0, page = 0 }) => <g>
  <defs><linearGradient id="wdwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B8CBB4" /><stop offset="1" stopColor="#9AB098" /></linearGradient>
    <clipPath id="wdwin"><rect x={600} y={420} width={420} height={820} /></clipPath></defs>
  <rect x={-800} y={-800} width={2800} height={G + 800} fill="url(#wdwall)" />
  <rect x={-800} y={G - 220} width={2800} height={220} fill="#8AA088" /><path d={`M-800 ${G - 220} H 2000`} stroke={ink} strokeWidth={4} opacity={0.6} />
  <g clipPath="url(#wdwin)">{view}
    {rain > 0 && Array.from({ length: 26 }).map((_, i) => { const y = ((t * (5 + (i % 4)) + i * 97) % 900) + 400, x = 610 + ((i * 131) % 400);
      return <path key={i} d={`M${x} ${y} l -4 34`} stroke="#E8F0FA" strokeWidth={3} opacity={0.6 * rain} strokeLinecap="round" />; })}
    {rain > 0 && Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={620 + ((i * 173) % 380)} cy={440 + ((i * 251 + t * (0.6 + (i % 3) * 0.3)) % 780)} r={5 + (i % 3) * 2} fill="#E8F0FA" opacity={0.5 * rain} />)}</g>
  <rect x={600} y={420} width={420} height={820} fill="none" stroke="#F2EEE4" strokeWidth={22} /><rect x={588} y={408} width={444} height={844} fill="none" stroke={ink} strokeWidth={4} />
  <path d="M600 830 H 1020 M 810 420 V 1240" stroke="#F2EEE4" strokeWidth={12} />
  <rect x={570} y={1240} width={480} height={26} fill="#F2EEE4" stroke={ink} strokeWidth={4} />
  {/* wall calendar: a page per day */}
  <g transform="translate(150 640)"><rect x={-70} y={-80} width={140} height={160} fill="#F8F6F0" stroke={ink} strokeWidth={4} /><rect x={-70} y={-80} width={140} height={36} fill="#5A8AC8" stroke={ink} strokeWidth={4} />
    <text x={0} y={46} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={64} fill="#2A2A34">{12 + page}</text>
    <text x={0} y={-54} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={20} fill="#FFFFFF" letterSpacing={3}>MARCH</text></g>
  <rect x={-800} y={G} width={2800} height={1200} fill="#6E6A60" /><path d={`M-800 ${G} H 2000`} stroke={ink} strokeWidth={5} />
  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${-600 + i * 180} ${G} L ${-800 + i * 220} ${G + 600}`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
  <g transform={`translate(810 830)`}><Glow id="wdlight" r={700} c="#FFF6DC" o={0.35 * (1 - dark)} /></g>
  {dark > 0 && <rect x={-800} y={-800} width={2800} height={3200} fill="#0E1830" opacity={dark * 0.6} />}
</g>;
// the iron hospital bed (side view, head end at x - 260); its mattress top is at G - 150*s
export const Bed: React.FC<{ x: number; G: number; s?: number; front?: boolean }> = ({ x, G, s = 1, front }) => <g transform={`translate(${x} ${G}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  {!front && <><path d="M-270 0 V -330 M -270 -330 Q -270 -360 -240 -360 H -200 Q -170 -360 -170 -330" stroke={ink} strokeWidth={16} fill="none" /><path d="M-270 0 V -330 M -270 -330 Q -270 -360 -240 -360 H -200 Q -170 -360 -170 -330" stroke="#F2EEE4" strokeWidth={9} fill="none" />
    {[-250, -220, -190].map((bx) => <path key={bx} d={`M${bx} -150 V -345`} stroke="#F2EEE4" strokeWidth={6} />)}
    <rect x={-262} y={-210} width={110} height={48} rx={20} fill="#FFFFFF" stroke={ink} strokeWidth={4} /></>}
  {front && <><rect x={-270} y={-160} width={560} height={46} rx={12} fill="#F4F6F8" stroke={ink} strokeWidth={5} />
    <path d="M-250 -116 Q 0 -96 270 -116 V -70 H -250 Z" fill="#DCE4EC" stroke={ink} strokeWidth={4} />
    <path d="M-262 -70 H 282 M -262 0 V -70 M 282 0 V -150" stroke={ink} strokeWidth={14} /><path d="M-262 -70 H 282 M -262 0 V -70 M 282 0 V -150" stroke="#F2EEE4" strokeWidth={7} /></>}
</g>;
// a big amber counter with a small plane under the number
export const PlaneCounter: React.FC<{ n: number; pop?: number; o?: number; x?: number; y?: number }> = ({ n, pop = 0, o = 1, x = 840, y = 470 }) => n <= 0 ? null : <g opacity={o} transform={`translate(${x} ${y}) scale(${1 + 0.28 * pop})`}>
  <text x={0} y={0} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={200} fill={SH.amber} stroke="#0B1528" strokeWidth={18} strokeLinejoin="round" paintOrder="stroke fill">{n}</text>
  <text x={0} y={58} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} letterSpacing={10} fill="#FFFFFF" stroke="#0B1528" strokeWidth={8} strokeLinejoin="round" paintOrder="stroke fill">{n === 1 ? "PLANE" : "PLANES"}</text></g>;
// the hospital gate in spring: brick pillars, an open iron gate, blossom trees
export const Gate: React.FC<{ G: number; t: number }> = ({ G, t }) => <g strokeLinejoin="round">
  <defs><linearGradient id="gtsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FC4EC" /><stop offset="1" stopColor="#F2F4EA" /></linearGradient></defs>
  <rect x={-800} y={-800} width={2800} height={G + 800} fill="url(#gtsky)" />
  {[0, 1].map((i) => <ellipse key={i} cx={((i * 700 + t * 0.3) % 1800) - 300} cy={300 + i * 120} rx={150} ry={36} fill="#FFFFFF" opacity={0.75} />)}
  <rect x={-300} y={900} width={1700} height={G - 900} fill="#C49A80" stroke={ink} strokeWidth={5} /><path d="M-300 900 H 1400" stroke="#E8DCC8" strokeWidth={14} />
  {[60, 260, 820, 1020].map((x) => <rect key={x} x={x} y={1000} width={90} height={140} fill="#5A6A80" stroke={ink} strokeWidth={4} />)}
  <text x={540} y={970} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill="#4A3A30" letterSpacing={6}>ST. MARY'S HOSPITAL</text>
  <rect x={-800} y={G} width={2800} height={1000} fill="#8AAA6A" /><path d={`M-800 ${G} H 2000`} stroke={ink} strokeWidth={5} />
  <path d={`M300 ${G} L 780 ${G} L 1100 ${G + 500} L -20 ${G + 500} Z`} fill="#C8B898" opacity={0.85} />
  <Tree x={-40} y={G + 10} t={t} season={3} s={1.1} /><Tree x={1130} y={G + 10} t={t} season={3} s={1.0} />
  {[[180, 0], [900, 1]].map(([x, i]) => <g key={i}><rect x={x - 40} y={G - 520} width={80} height={520} fill={BRICK} stroke={ink} strokeWidth={5} /><rect x={x - 52} y={G - 552} width={104} height={36} fill={TRIM} stroke={ink} strokeWidth={4} /></g>)}
  <g stroke={ink} strokeWidth={6}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${220 + i * 22} ${G - 440} V ${G - 10}`} />)}<path d={`M216 ${G - 420} L 320 ${G - 380} M 216 ${G - 60} L 320 ${G - 40}`} /></g>
  {Array.from({ length: 24 }).map((_, i) => <ellipse key={i} cx={((i * 389) % 1300) - 100 + 30 * sn(t * 0.03 + i)} cy={((t * (0.8 + (i % 3) * 0.3) + i * 211) % 1500) + 300} rx={7} ry={4} fill="#F2B8CC" opacity={0.85} transform={`rotate(${(t * 2 + i * 40) % 360} ${((i * 389) % 1300) - 100} ${((t * (0.8 + (i % 3) * 0.3) + i * 211) % 1500) + 300})`} />)}
</g>;
// a hospital corridor (green tiles, doors, tall bright windows); long so the camera can track along it
export const Corridor: React.FC<{ G: number; t: number }> = ({ G, t }) => <g strokeLinejoin="round">
  <rect x={-1000} y={-800} width={5000} height={G + 800} fill="#C8D8C4" /><rect x={-1000} y={G - 260} width={5000} height={260} fill="#8FB0A0" />
  {Array.from({ length: 40 }).map((_, i) => <path key={i} d={`M${-1000 + i * 125} ${G - 260} V ${G}`} stroke="#7A9A8A" strokeWidth={3} />)}
  {Array.from({ length: 9 }).map((_, i) => { const x = -900 + i * 520; return i % 2 ? <g key={i}><rect x={x} y={G - 560} width={200} height={560} fill="#8A6A4A" stroke={ink} strokeWidth={5} /><rect x={x + 40} y={G - 520} width={120} height={140} fill="#CFE3F2" stroke={ink} strokeWidth={4} /><circle cx={x + 170} cy={G - 280} r={9} fill="#E9C46A" stroke={ink} strokeWidth={3} /></g>
    : <g key={i}><rect x={x} y={G - 820} width={240} height={420} fill="#F6F2DC" stroke="#F2EEE4" strokeWidth={14} /><g transform={`translate(${x + 120} ${G - 600})`}><Glow id={`cor${i}`} r={360} c="#FFF6DC" o={0.5} /></g></g>; })}
  <rect x={-1000} y={G} width={5000} height={900} fill="#D8D0BC" />{Array.from({ length: 50 }).map((_, i) => <path key={i} d={`M${-1000 + i * 100} ${G} L ${-1100 + i * 120} ${G + 600}`} stroke="#000" strokeWidth={3} opacity={0.08} />)}
  <path d={`M-1000 ${G} H 4000`} stroke={ink} strokeWidth={5} />
</g>;
// a baby in a blanket (world size ~ 110 x 70 at s = 1)
export const Baby: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => <g transform={`scale(${s})`} strokeLinejoin="round">
  <path d="M-60 6 Q -64 -30 -20 -34 H 40 Q 66 -30 62 4 Q 60 36 10 38 H -30 Q -58 36 -60 6 Z" fill="#F4E8D0" stroke={ink} strokeWidth={4} />
  <circle cx={-34 + sn(t * 0.05)} cy={-10} r={22} fill={INKC.paper} stroke={ink} strokeWidth={4} /><path d="M-42 -12 q 3 -3 6 0 M -30 -12 q 3 -3 6 0" stroke={ink} strokeWidth={2.4} fill="none" />
  <path d="M-10 -26 Q 30 -14 58 -20" stroke="#E0C8A0" strokeWidth={4} fill="none" /></g>;
export { sm };
