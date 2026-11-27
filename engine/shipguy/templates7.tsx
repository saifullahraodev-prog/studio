// Rules Written in Disaster #1: "This Ship Sank at the Dock" (SS Eastland, 1915). Key-shot templates (2D, owner 2026-11-27).
// One template `east` with s=<shot id>. Same frame rules as templates6: full 1920x1080 from (t, d, p, w), frame-driven.
// Chapter 4 (the morning) is serious: no gags, no faces in distress, silhouettes + cutaways only.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, W, H, Sea, Sky } from "./art";
import { FACES, IDLE, breathe, walk } from "./guy";
import type { Outfit, Pose } from "./guy";
import { fontFamily, ramp, Svg } from "./scenes";
import type { Tpl } from "./templates";
import { Actor, T3, clamp01, pop } from "./templates3";
import { CruiseHD, TugHD } from "./ships_hd";
import { Mini, RowBoat, rndS } from "./sail";
import { Ambulance1915, ChicagoRiver, E_BUFF, E_FUNNEL, E_WHITE, EastlandCapsized, EastlandEnd, EastlandSide, SteamTug, TitanicSide } from "./eastland";

const YEL = "#ffd23f", RED = "#e8352b", GREEN = "#2f9d55", PAPER = "#f3f1ea";
const O = (w = 4) => ({ stroke: INK, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const Sc: React.FC<{ children: React.ReactNode; bg?: string }> = ({ children, bg }) => <AbsoluteFill style={bg ? { background: bg } : undefined}><Svg>{children}</Svg></AbsoluteFill>;
const ease = (k: number) => k * k * (3 - 2 * k);
const Per: React.FC<{ o: Outfit; a?: string; x: number; y: number; s?: number; t: number; id: string; flip?: boolean; w?: number[][]; pose?: Pose; face?: any; extra?: any }> = ({ o, a = "talk", x, y, s = 0.5, t, id, flip, w, pose, face, extra }) => (
  <Actor a={a} t={t} x={x} y={y} s={s} flip={flip} w={w} id={id} outfit={o} over={{ ...(pose ? { pose: breathe(pose, t, id.length) } : {}), ...(face ? { face } : {}), ...(extra ?? {}) }} />
);
/** The Inspector (clipboard by default) */
const Insp: React.FC<{ x: number; y: number; s?: number; t: number; a?: string; pose?: Pose; face?: any; flip?: boolean; w?: number[][]; extra?: any }> = ({ a = "clipboard", ...r }) =>
  <Per o="inspector" id="insp" a={a} {...r} />;
const Paper: React.FC = () => <g><rect width={W} height={H} fill={PAPER} />{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={rndS(i) * W} cy={rndS(i + 30) * H} r={30 + rndS(i + 5) * 70} fill="#e9e5d8" opacity={0.6} />)}</g>;
const Big: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; color?: string; s?: number; rot?: number }> = (p) => <T3 color={YEL} {...p} />;

/** a band of open water from y down (drawn OVER ships so the hull below the waterline shows through), with a foam line + drifting waves */
const Water: React.FC<{ y: number; t: number; c1?: string; c2?: string }> = ({ y, t, c1 = "#3d8fc4", c2 = "#1f5a86" }) => (
  <g>
    <defs><linearGradient id={`wat${y}${c1.slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs>
    <rect x={0} y={y} width={W} height={H - y} fill={`url(#wat${y}${c1.slice(1)})`} opacity={0.86} />
    <path d={`M0 ${y} ${Array.from({ length: 40 }).map((_, i) => `q 24 ${i % 2 ? 7 : -7} 48 0`).join(" ")}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.75} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M${((i * 263 + t * (1 + (i % 3) * 0.4)) % 2100) - 80} ${y + 40 + (i % 4) * ((H - y - 60) / 4)} q 20 -9 40 0 q 20 -9 40 0`} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} fill="none" strokeLinecap="round" />)}
  </g>
);

// ------------------------------------------------------------------ sets
/** The Inspector's office: panelled wall, rainy window, desk, ship model */
const Office: React.FC<{ t: number; desk?: boolean }> = ({ t, desk = true }) => (
  <g>
    <rect width={W} height={H} fill="#5b4632" />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 220 - 20} y={560} width={190} height={300} rx={8} fill="#6a5238" {...O(3)} />)}
    <rect x={1220} y={120} width={560} height={420} fill="#4a5a6a" {...O(8)} />
    {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={1240 + rndS(i) * 520} y1={140 + ((rndS(i + 3) * 380 + t * 9) % 380)} x2={1236 + rndS(i) * 520} y2={160 + ((rndS(i + 3) * 380 + t * 9) % 380)} stroke="#cfe0ec" strokeWidth={3} opacity={0.6} />)}
    <line x1={1500} y1={120} x2={1500} y2={540} {...O(6)} /><line x1={1220} y1={330} x2={1780} y2={330} {...O(6)} />
    <rect x={120} y={150} width={300} height={200} fill="#efe2bf" {...O(5)} /><T3 x={270} y={270} size={40} color="#5b4a30">SAFETY FIRST</T3>
    {desk && <g>
      <rect x={300} y={780} width={1320} height={60} fill="#7a5532" {...O(5)} /><rect x={340} y={840} width={60} height={240} fill="#5b3d22" {...O(4)} /><rect x={1520} y={840} width={60} height={240} fill="#5b3d22" {...O(4)} />
      <g transform="translate(1180 780)"><rect x={-90} y={-14} width={180} height={14} fill="#3a2a1e" /><g transform="translate(-110 -14) scale(0.22)"><TitanicSide w={1000} /></g></g>
      <g transform="translate(520 780)"><rect x={-26} y={-64} width={52} height={64} fill="#f4f1e8" {...O(3)} /><path d={`M-14 -64 q ${Math.sin(t * 0.3) * 4} -14 0 -24`} stroke="#ffd27a" strokeWidth={6} /></g>
    </g>}
  </g>
);
/** a big book (closed or open) */
const Book: React.FC<{ x: number; y: number; s?: number; title: string; color?: string; open?: number }> = ({ x, y, s = 1, title, color = "#7a2e24", open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open > 0.5 ? <g><path d="M-260 -40 Q -130 -70 0 -40 L 0 180 Q -130 150 -260 180 Z" fill="#fbf7ea" {...O(5)} /><path d="M260 -40 Q 130 -70 0 -40 L 0 180 Q 130 150 260 180 Z" fill="#fbf7ea" {...O(5)} />
      {Array.from({ length: 8 }).map((_, i) => <g key={i}><line x1={-230} y1={-10 + i * 22} x2={-30} y2={-14 + i * 22} stroke="#b9ae92" strokeWidth={5} /><line x1={30} y1={-14 + i * 22} x2={230} y2={-10 + i * 22} stroke="#b9ae92" strokeWidth={5} /></g>)}</g>
      : <g><rect x={-170} y={-120} width={340} height={240} rx={10} fill={color} {...O(6)} /><rect x={-150} y={-100} width={300} height={200} rx={6} fill="none" stroke="#e0b13a" strokeWidth={5} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={46} fill="#e0b13a">{title}</text></g>}
  </g>
);
const Protractor: React.FC<{ x: number; y: number; r: number; deg: number; label?: boolean }> = ({ x, y, r, deg, label = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z`} fill="#fff" opacity={0.85} {...O(5)} />
    {Array.from({ length: 19 }).map((_, i) => { const a = Math.PI - (i * Math.PI) / 18; return <line key={i} x1={Math.cos(a) * r * 0.86} y1={-Math.sin(a) * r * 0.86} x2={Math.cos(a) * r} y2={-Math.sin(a) * r} stroke={INK} strokeWidth={3} />; })}
    <line x1={0} y1={0} x2={0} y2={-r} stroke="#999" strokeWidth={3} strokeDasharray="10 8" />
    <line x1={0} y1={0} x2={Math.sin((deg * Math.PI) / 180) * r} y2={-Math.cos((deg * Math.PI) / 180) * r} stroke={RED} strokeWidth={10} strokeLinecap="round" />
    {label && <T3 x={0} y={-r - 24} size={r * 0.42} color={deg > 20 ? RED : YEL}>{`${Math.round(deg)}°`}</T3>}
  </g>
);
const RiverWide: React.FC<{ t: number; children?: React.ReactNode; dusk?: boolean; crowd?: number }> = ({ t, children, dusk, crowd = 0 }) => (
  <g><ChicagoRiver t={t} wy={700} dusk={dusk} crowd={crowd} />{children}</g>
);

// ================================================================== the shots
export const EastT: Tpl = ({ t, d, p, w }) => {
  const s = p.s ?? "deck";
  const k = clamp01(t / Math.max(1, d));
  switch (s) {
    // ---------------------------------------------------------------- Ch.0 cold open (hero shots)
    case "deck": case "tilt": {
      const tilt = s === "tilt" ? 3 + ease(k) * 9 : 0;
      return (
        <Sc>
          <g transform={`rotate(${tilt} 960 900)`}>
            <ChicagoRiver t={t} wy={620} crowd={0.9} />
            {/* the deck rail in the foreground */}
            <rect x={-200} y={760} width={2400} height={30} fill="#f6f4ee" {...O(4)} />
            {Array.from({ length: 40 }).map((_, i) => <rect key={i} x={-200 + i * 62} y={790} width={10} height={140} fill="#f6f4ee" {...O(2)} />)}
            <rect x={-200} y={930} width={2400} height={300} fill="#c8a679" {...O(4)} />
            {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={-200} y1={960 + i * 40} x2={2200} y2={960 + i * 40} stroke="#a8875e" strokeWidth={3} />)}
            {/* the band on the dock */}
            {[0, 1, 2].map((i) => <Per key={i} o="crew15" x={1180 + i * 70} y={560} s={0.18} t={t + i * 7} id={`band${i}`} pose={{ ...IDLE, armR: [70 + Math.sin(t * 0.4 + i) * 20, 80] }} />)}
            {/* passengers at the rail, seen from behind-ish */}
            <Per o="lady" x={420} y={1060} s={0.62} t={t} id="mom" pose={{ ...IDLE, armR: [140, 10] }} face={FACES.happy} />
            <Per o="boater" x={720} y={1060} s={0.62} t={t + 9} id="dad" a="wave" face={FACES.happy} />
            <Per o="lady" x={1010} y={1060} s={0.4} t={t + 4} id="girl" pose={{ ...IDLE, armR: [150 + Math.sin(t * 0.5) * 15, -10] }} face={FACES.happy} extra={{ handR: "open" }} />
            <g transform={`translate(${1060 + Math.sin(t * 0.5) * 10} 760)`}><rect x={0} y={-30} width={46} height={34} fill="#fff" {...O(3)} /></g>
            <Per o="boater" x={1480} y={1060} s={0.62} t={t + 3} id="man2" face={FACES.talk} />
            <g transform="translate(1250 1000)"><path d="M-60 0 L 60 0 L 50 60 L -50 60 Z" fill="#b8864a" {...O(4)} /><path d="M-50 0 Q 0 -60 50 0" fill="none" stroke="#7a5032" strokeWidth={8} /><rect x={-40} y={-10} width={80} height={14} fill="#e8352b" opacity={0.8} /></g>
            {s === "tilt" && <g transform={`translate(${1680 + ease(k) * 160} 900)`}><rect x={-40} y={-50} width={80} height={50} fill="#9fc4dc" opacity={0.6} {...O(3)} /></g>}
          </g>
          <rect width={W} height={H} fill="#f7d9a8" opacity={0.12} />
        </Sc>
      );
    }
    case "cutaway": {
      // cross-section from astern, dollhouse style: the tall, narrow Eastland tied to the dock (left), leaning away toward the river.
      // lamps keep hanging straight down while the rooms tilt; people + piano + plates slide to the low side.
      const list = 8 + ease(k) * 18;
      const slideK = ease(clamp01((t - 6) / Math.max(10, d * 0.7)));
      const WY = 850, CX = 1080, SC = 0.78;
      const halfs = [300, 292, 280];
      const Sil: React.FC<{ x: number; y: number; s?: number; hat?: number }> = ({ x, y, s: ss = 1, hat = 0 }) => (
        <g transform={`translate(${x} ${y}) rotate(${-list * 0.75}) scale(${ss})`} fill="#2a2f3a">
          <path d="M-22 0 L -16 -70 Q 0 -86 16 -70 L 22 0 Z" /><circle cx={0} cy={-96} r={20} />
          {hat % 3 === 0 && <g><rect x={-14} y={-130} width={28} height={16} /><rect x={-24} y={-116} width={48} height={6} rx={3} /></g>}{hat % 3 === 1 && <path d="M-36 -106 Q 0 -128 36 -106 Q 0 -114 -36 -106 Z" />}
          <path d={hat % 2 ? "M-14 -62 L -44 -96" : "M14 -62 L 44 -30"} stroke="#2a2f3a" strokeWidth={9} strokeLinecap="round" />
        </g>
      );
      const rad = (list * Math.PI) / 180;
      const toW = (x: number, y: number) => [CX + (x * Math.cos(rad) - y * Math.sin(rad)) * SC, WY + (x * Math.sin(rad) + y * Math.cos(rad)) * SC];
      const [mx, my] = toW(-310, -60);
      return (
        <Sc>
          <defs><linearGradient id="cutsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb6d2" /><stop offset="1" stopColor="#f6dfb8" /></linearGradient></defs>
          <rect width={W} height={H} fill="url(#cutsky)" />
          {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 170 - 20} y={420 - rndS(i) * 200} width={150} height={500} fill="#b9b2a6" opacity={0.5} />)}
          {/* brick warehouse + wharf on the left */}
          <rect x={-10} y={330} width={420} height={WY - 380} fill="#9a4a3a" {...O(4)} />
          {Array.from({ length: 5 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => <rect key={`${r}${c}`} x={30 + c * 96} y={370 + r * 80} width={44} height={54} fill="#3a3a3e" opacity={0.8} />))}
          <rect x={-10} y={WY - 60} width={560} height={50} fill="#8a7a62" {...O(4)} />
          {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={20 + i * 90} y={WY - 10} width={22} height={240} fill="#6a5a46" {...O(2)} />)}
          <g transform={`translate(500 ${WY - 60})`}><rect x={-16} y={-34} width={32} height={34} rx={6} fill="#3a3a40" {...O(3)} /></g>
          <path d={`M500 ${WY - 80} Q ${(500 + mx) / 2} ${Math.max(WY - 40, my + 30)} ${mx} ${my}`} fill="none" stroke="#c9a35a" strokeWidth={7} />
          <rect x={0} y={WY} width={W} height={H - WY} fill="#3f5a57" />
          {/* the ship */}
          <g transform={`translate(${CX} ${WY}) rotate(${list}) scale(${SC})`}>
            {/* hull section: white topsides, dark bottom, the hold */}
            <path d="M-312 -40 L 312 -40 L 304 120 Q 284 206 0 214 Q -284 206 -304 120 Z" fill={E_WHITE} {...O(7)} />
            <path d="M-310 14 L 310 14 L 304 120 Q 284 206 0 214 Q -284 206 -304 120 Z" fill="#2a2a2e" />
            <path d="M-311 12 L 311 12" stroke="#b8432f" strokeWidth={8} />
            <path d="M-286 -26 L 286 -26 L 280 110 Q 262 186 0 192 Q -262 186 -280 110 Z" fill="#3a3f48" {...O(4)} />
            <rect x={-80} y={40} width={160} height={110} rx={10} fill="#5a5f68" {...O(3)} /><circle cx={0} cy={95} r={34} fill="#7d848e" {...O(3)} />
            {[-1, 1].map((sd) => <g key={sd}><rect x={sd < 0 ? -250 : 120} y={130} width={130} height={46} rx={8} fill="#20242a" {...O(2)} /><rect x={sd < 0 ? -250 : 120} y={150} width={130} height={26} rx={6} fill="#3f86b0" /></g>)}
            {/* three passenger decks, open like a doll's house */}
            {[0, 1, 2].map((r) => {
              const fy = -40 - r * 210, cy = fy - 210, half = halfs[r];
              return <g key={r}>
                <rect x={-half - 16} y={cy} width={half * 2 + 32} height={210} fill={E_WHITE} {...O(6)} />
                <rect x={-half} y={cy + 14} width={half * 2} height={196} fill={["#efe2c6", "#e6dccb", "#f1e7d2"][r]} />
                {[-1, 1].map((sd) => <rect key={sd} x={sd < 0 ? -half + 12 : half - 62} y={cy + 50} width={50} height={80} rx={8} fill="#9fc4dc" {...O(3)} />)}
                <rect x={-half} y={fy - 12} width={half * 2} height={12} fill="#8a6a44" />
                {[-130, 130].map((lx) => <g key={lx} transform={`translate(${lx} ${cy + 14}) rotate(${-list})`}><line x1={0} y1={0} x2={0} y2={46} stroke={INK} strokeWidth={3} /><path d="M-22 64 L 22 64 L 12 44 L -12 44 Z" fill="#e0b13a" {...O(2)} /></g>)}
                {Array.from({ length: 6 }).map((_, i) => {
                  const x0 = -half + 70 + i * ((half * 2 - 140) / 5);
                  const x = Math.min(half - 40 - (5 - i) * 34, x0 + slideK * (120 + i * 10));
                  return <Sil key={i} x={x} y={fy - 12} s={0.72} hat={i + r} />;
                })}
              </g>;
            })}
            {/* the piano rolling across the middle deck */}
            <g transform={`translate(${-170 + slideK * 330} ${-250 - 12})`}><rect x={-80} y={-92} width={160} height={92} rx={6} fill="#1d1d22" {...O(4)} /><rect x={-72} y={-50} width={144} height={16} fill="#f4f1e8" />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-68 + i * 18} y={-50} width={7} height={10} fill="#1d1d22" />)}<circle cx={-60} cy={2} r={7} fill="#3a3a40" /><circle cx={60} cy={2} r={7} fill="#3a3a40" /></g>
            {/* a table on the top deck, plates sliding off */}
            <g transform="translate(-60 -472)"><rect x={-110} y={-56} width={220} height={12} fill="#8a6a44" {...O(3)} /><rect x={-96} y={-44} width={10} height={44} fill="#6a4a2a" /><rect x={86} y={-44} width={10} height={44} fill="#6a4a2a" />
              {Array.from({ length: 4 }).map((_, i) => { const u = clamp01(slideK * 1.6 - i * 0.15); const px = -70 + i * 46 + u * 200; const off = px > 110; return <ellipse key={i} cx={px} cy={off ? -56 + (px - 110) * 0.9 : -62} rx={20} ry={6} fill="#fff" {...O(2)} />; })}</g>
            {/* boat deck on top: funnel, lifeboats on davits hanging over both sides, rafts = weight up high */}
            <rect x={-266} y={-684} width={532} height={14} fill={E_WHITE} {...O(5)} />
            <path d="M-36 -684 L -32 -900 L 32 -900 L 36 -684 Z" fill={E_BUFF} {...O(5)} /><rect x={-32} y={-900} width={64} height={46} fill={E_FUNNEL} {...O(3)} />
            {[-1, 1].map((sd) => <g key={sd}>
              <path d={`M${sd * 210} -684 L ${sd * 210} -770 Q ${sd * 214} -800 ${sd * 300} -800 L ${sd * 300} -780`} fill="none" {...O(6)} />
              <line x1={sd * 300} y1={-780} x2={sd * 300} y2={-762} {...O(3)} />
              <g transform={`translate(${sd * 300} -742)`}><path d="M-80 -20 L 80 -20 Q 74 8 44 20 L -44 20 Q -74 8 -80 -20 Z" fill="#fbfaf4" {...O(4)} /><path d="M-76 -20 Q 0 -44 76 -20 Z" fill="#a89a7a" {...O(3)} /><path d="M-74 -8 L 74 -8" stroke="#c8452f" strokeWidth={5} /></g>
              {[0, 1, 2].map((j) => <rect key={j} x={sd * 120 - 46} y={-700 - j * 14} width={92} height={14} rx={3} fill="#c9a35a" {...O(2)} />)}
            </g>)}
          </g>
          {/* river in front: the hull below the waterline shows through */}
          <rect x={0} y={WY} width={W} height={H - WY} fill="#4c6a67" opacity={0.7} />
          <path d={`M0 ${WY} ${Array.from({ length: 40 }).map((_, i) => `q 24 ${i % 2 ? 7 : -7} 48 0`).join(" ")}`} fill="none" stroke="#cfe3e0" strokeWidth={4} opacity={0.8} />
          {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M${((i * 211 + t * 0.8) % 2000) - 40} ${WY + 50 + (i % 4) * 50} q 18 -6 36 0 t 36 0`} stroke="#9fbcb6" strokeWidth={3} fill="none" />)}
          <Protractor x={1700} y={420} r={150} deg={list} />
        </Sc>
      );
    }
    case "reveal": {
      const zoom = 1.9 - ease(clamp01(t / (d * 0.8))) * 0.9;
      return (
        <Sc>
          <g transform={`translate(960 640) scale(${zoom}) translate(-960 -640)`}>
            <RiverWide t={t} crowd={0.6}>
              <g transform="translate(200 712)"><EastlandSide w={1300} t={t} crowd={0.9} /></g>
              {[0, 1, 2].map((i) => <line key={i} x1={360 + i * 420} y1={650} x2={330 + i * 420} y2={690} stroke="#d9c697" strokeWidth={6} />)}
            </RiverWide>
          </g>
          <g opacity={ramp(t, d * 0.55, d * 0.7)}><path d="M120 1020 L 120 760" stroke={YEL} strokeWidth={10} /><path d="M100 760 L 140 760 M100 1020 L 140 1020" stroke={YEL} strokeWidth={10} /><T3 x={150} y={900} size={54} anchor="start">~20 FT</T3></g>
        </Sc>
      );
    }
    case "split": return (
      <Sc>
        <svg x={0} y={0} width={954} height={H} viewBox="480 0 960 1080"><Sky mood="night" horizon={640} /><Sea mood="night" horizon={640} t={t} />
          <path d="M1180 640 L 1260 520 L 1330 640 Z" fill="#dfeaf2" {...O(4)} /><g transform="translate(560 650) rotate(8)"><TitanicSide w={640} boats={20} /></g>
          <T3 x={960} y={900} size={60}>TITANIC · 1912</T3></svg>
        <svg x={966} y={0} width={954} height={H} viewBox="480 0 960 1080"><ChicagoRiver t={t} wy={700} />
          <g transform="translate(560 720)"><EastlandCapsized w={800} t={t} /></g><T3 x={960} y={900} size={60}>EASTLAND · 1915</T3></svg>
        <rect x={954} y={0} width={12} height={H} fill={INK} />
      </Sc>
    );
    // ---------------------------------------------------------------- the Inspector
    case "slam": case "photo": case "outro": {
      const slamK = s === "slam" ? ease(clamp01((t - 6) / 10)) : 0;
      return (
        <Sc><Office t={t} />
          <Insp x={760} y={1060} s={0.78} t={t} w={w} a={s === "outro" ? "fold" : "talk"} face={s === "slam" ? { eyes: "half", brows: "angry", mouth: "flat" } : FACES.talk}
            pose={s === "slam" ? { ...IDLE, armR: [70 - slamK * 30, 60], armL: [70 - slamK * 30, 60], lean: slamK * 8 } : s === "photo" ? { ...IDLE, armR: [70, 20] } : undefined} />
          {s === "slam" && <g><Book x={1040} y={740 - (1 - slamK) * 60} s={0.6} title="RULES" />{slamK > 0.9 && <T3 x={1040} y={560} size={70} color={YEL}>THUD!</T3>}</g>}
          {s === "photo" && <g transform={`translate(${1300 - ease(k) * 220} 740) rotate(${-6 + k * 4})`}><rect x={-180} y={-120} width={360} height={240} fill="#fbf7ea" {...O(5)} /><rect x={-160} y={-100} width={320} height={170} fill="#9cc3dc" /><g transform="translate(-150 40) scale(0.3)"><EastlandSide w={1000} t={t} smoke={false} /></g><text x={0} y={102} textAnchor="middle" fontFamily="Georgia, serif" fontSize={26} fill={INK}>S.S. EASTLAND</text></g>}
          {s === "outro" && <Book x={1120} y={700} s={0.7} title="RULES" open={1} />}
        </Sc>
      );
    }
    // ---------------------------------------------------------------- Ch.1 Titanic
    case "boats20": {
      const n = Math.min(20, Math.round(ease(clamp01(t / (d * 0.5))) * 20));
      const crowdK = ramp(t, d * 0.5, d * 0.9);
      return (
        <Sc><Paper />
          {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${170 + (i % 10) * 160} ${330 + Math.floor(i / 10) * 120})`}><path d="M-60 -10 L 60 -10 Q 52 18 30 24 L -30 24 Q -52 18 -60 -10 Z" fill="#fbfaf4" {...O(4)} /></g>)}
          {Array.from({ length: Math.round(crowdK * 220) }).map((_, i) => <Mini key={i} x={90 + (i % 44) * 40} y={640 + Math.floor(i / 44) * 80} s={1.1} hat={(["top", "bonnet", "round", "cap"] as const)[i % 4]} coat={["#3a4a66", "#6a3b3b", "#4a5a3a", "#2a2a33"][i % 4]} t={t} seed={i} />)}
          <T3 x={1700} y={240} size={70} color={GREEN}>{`${Math.round(1178 * n / 20)} SEATS`}</T3>
          <T3 x={1600} y={960} size={70} color={RED} o={crowdK}>2,200 PEOPLE</T3>
        </Sc>
      );
    }
    case "tons": {
      const g = 0.2 + ease(clamp01(t / (d * 0.7))) * 0.8;
      return (
        <Sc><Paper />
          <g transform="translate(160 860)"><TitanicSide w={420} boats={0} /></g>
          <g transform="translate(700 860)"><TitanicSide w={1050 * g} boats={20} /></g>
          <Water y={860} t={t} />
          <T3 x={370} y={980} size={50}>10,000 TONS</T3>
          <T3 x={1200} y={980} size={60} color={YEL}>{`${Math.round(46000 * g / 1000) * 1000 >= 46000 ? "46,000" : (Math.round(46000 * g / 1000)).toLocaleString("en-US") + ",000"} TONS`}</T3>
          <rect x={120} y={140} width={560} height={110} fill="#fff" {...O(5)} /><T3 x={400} y={215} size={44} color={INK}>1894 RULE: "OVER 10,000"</T3>
        </Sc>
      );
    }
    case "davits": {
      const fade = ramp(t, d * 0.4, d * 0.8);
      const SC = 1.62, X0 = 150, WY = 840;
      const real = [0, 1, 2, 3, 4, 12, 13, 14, 15, 16, 24, 25, 26, 27, 28, 36, 37, 38, 39, 40];
      return (
        <Sc><Sky mood="grey" horizon={640} /><Sea mood="grey" horizon={640} t={t} />
          <g transform={`translate(${X0} ${WY})`}><TitanicSide w={1000 * SC} boats={0} /></g>
          {Array.from({ length: 48 }).map((_, i) => {
            const ok = real.includes(i);
            return <ellipse key={i} cx={X0 + (192 + (i % 24) * 25) * SC} cy={WY + (-188 - Math.floor(i / 24) * 11) * SC} rx={10.5 * SC} ry={4.2 * SC} fill="#fbfaf4" opacity={ok ? 1 : 0.6 * (1 - fade)} {...O(2)} strokeDasharray={ok ? undefined : "6 5"} />;
          })}
          <Water y={WY} t={t} c1="#5d7487" c2="#33475a" />
        </Sc>
      );
    }
    case "never": return (
      <Sc><Paper />
        {["LIFEBOATS FOR ALL", "NEVER AGAIN", "NEW SAFETY RULES"].map((h, i) => (
          <g key={i} transform={`translate(${520 + i * 440} ${420 + (i % 2) * 220}) rotate(${(i - 1) * 7}) scale(${pop(t, 4 + i * 10)})`}>
            <rect x={-260} y={-200} width={520} height={400} fill="#efe8d4" {...O(5)} /><text x={0} y={-140} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={30} fill={INK}>THE DAILY NEWS · 1912</text>
            <line x1={-230} y1={-120} x2={230} y2={-120} {...O(3)} /><text x={0} y={-40} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={50} fill={RED}>{h}</text>
            {Array.from({ length: 6 }).map((_, j) => <rect key={j} x={-230} y={10 + j * 26} width={j % 3 === 2 ? 300 : 460} height={10} fill="#bfb6a0" />)}
          </g>
        ))}
      </Sc>
    );
    // ---------------------------------------------------------------- Ch.2 the wobbly ship
    case "meet": return (
      <Sc><Sky mood="day" horizon={640} /><Sea mood="day" horizon={640} t={t} />
        <g transform={`translate(${160 + k * 120} 820)`}><EastlandSide w={1500} t={t} crowd={0.8} /></g>
      </Sc>
    );
    case "y1904": case "y1912": {
      const deg = s === "y1904" ? 6 + Math.sin(clamp01(t / d) * Math.PI) * 14 : 25 * ease(clamp01(t / (d * 0.6)));
      return (
        <Sc><Sky mood="day" horizon={720} /><Sea mood="day" horizon={720} t={t} />
          <g transform="translate(760 760)"><EastlandEnd h={620} list={deg} t={t} crowd={1} crowdSide={0.75} /></g>
          <rect x={0} y={760} width={W} height={320} fill="#2f6f95" opacity={0.85} />
          <Protractor x={1540} y={560} r={200} deg={deg} />
          {s === "y1904" && <g transform="translate(1160 660)"><path d="M0 0 C 60 -40 120 -20 160 30" stroke="#cfe8f5" strokeWidth={14} fill="none" strokeDasharray="4 10" strokeLinecap="round" /></g>}
          <T3 x={520} y={240} size={80}>{s === "y1904" ? "~3,000 ABOARD" : "1906 · 1912"}</T3>
        </Sc>
      );
    }
    case "concrete": {
      const tons = Math.round(ease(clamp01(t / (d * 0.8))) * 20);
      return (
        <Sc><Sky mood="day" horizon={500} /><Sea mood="day" horizon={500} t={t} />
          <g transform="translate(-700 1180) scale(2.6)"><EastlandSide w={1000} t={t} smoke={false} boats="few" /></g>
          <rect x={0} y={620} width={W} height={60} fill="#b9b4aa" {...O(4)} />
          {[0, 1, 2].map((i) => <g key={i}><Per o="engineer15" a="push" x={400 + i * 480 + ((t * 2 + i * 60) % 120)} y={640} s={0.32} t={t + i * 9} id={`cw${i}`} />
            <g transform={`translate(${470 + i * 480 + ((t * 2 + i * 60) % 120)} 600)`}><path d="M-40 -30 L 40 -30 L 30 10 L -30 10 Z" fill="#8a8f94" {...O(3)} /><ellipse cx={0} cy={-30} rx={40} ry={10} fill="#a9aca8" /></g></g>)}
          <g transform="translate(1600 300)"><rect x={-220} y={-90} width={440} height={170} rx={16} fill="#fff" {...O(6)} /><text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={100} fill={RED}>{`+${tons} T`}</text></g>
        </Sc>
      );
    }
    case "margin": {
      const ft = s === "margin" ? 1 - ease(clamp01((t - d * 0.35) / (d * 0.4))) : 1;
      const rulerH = 40 + ft * 420;
      return (
        <Sc><Paper />
          <g transform="translate(600 860)"><EastlandEnd h={640} list={0} t={t} boats crowd={0.5} /></g>
          {/* balance dot + danger line */}
          <circle cx={600} cy={860 - 160 - (1 - ft) * 200} r={22} fill={RED} {...O(4)} />
          <line x1={420} y1={640} x2={780} y2={640} stroke={RED} strokeWidth={6} strokeDasharray="20 12" />
          <g transform="translate(1250 860)"><rect x={-60} y={-rulerH} width={120} height={rulerH} fill="#f5d36a" {...O(5)} />
            {Array.from({ length: Math.floor(rulerH / 40) }).map((_, i) => <line key={i} x1={-60} y1={-i * 40} x2={-20} y2={-i * 40} {...O(3)} />)}</g>
          <T3 x={1520} y={860 - rulerH / 2} size={80} color={ft > 0.5 ? GREEN : RED}>{ft > 0.5 ? "2–4 FEET" : "4 INCHES"}</T3>
          <T3 x={1250} y={980} size={44} color={INK}>STABILITY MARGIN</T3>
        </Sc>
      );
    }
    // ---------------------------------------------------------------- Ch.3 adding safety on top
    case "law": return (
      <Sc><Office t={t} desk />
        <Per o="gent" a="talk" x={700} y={1060} s={0.78} t={t} id="lafollette" w={w} pose={{ ...IDLE, armR: [70, 60] }} face={FACES.confident} />
        <g transform="translate(1100 760) rotate(-3)"><rect x={-240} y={-160} width={480} height={300} fill="#fbf7ea" {...O(5)} /><text x={0} y={-90} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={40} fill={INK}>SEAMEN'S ACT</text><text x={0} y={-40} textAnchor="middle" fontFamily="Georgia, serif" fontSize={30} fill={INK}>March 4, 1915</text>
          {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={-200} y={-10 + i * 28} width={400} height={10} fill="#c9bf9f" />)}
          <path d={`M60 120 q 30 -${30 * k} 60 0 t 60 0`} stroke="#2a3a8a" strokeWidth={5} fill="none" /></g>
        <T3 x={700} y={260} size={44} color={YEL}>SEN. ROBERT LA FOLLETTE</T3>
      </Sc>
    );
    case "crane": {
      const drop = ease(clamp01((t % 60) / 50));
      return (
        <Sc><Sky mood="day" horizon={600} /><ChicagoRiver t={t} wy={700} bridge={false} />
          <g transform="translate(160 712)"><EastlandSide w={1400} t={t} boats="many" /></g>
          <g transform="translate(1480 700)"><rect x={-20} y={-600} width={40} height={600} fill="#4a4f58" {...O(3)} /><path d="M0 -600 L -560 -620" stroke="#4a4f58" strokeWidth={22} /><line x1={-520} y1={-620} x2={-520} y2={-420 + drop * 100} {...O(3)} />
            <g transform={`translate(-520 ${-420 + drop * 100})`}><path d="M-60 -14 L 60 -14 Q 52 10 30 14 L -30 14 Q -52 10 -60 -14 Z" fill="#fbfaf4" {...O(3)} /></g></g>
          <Big x={600} y={240} size={70} s={pop(t, 8)}>+ MORE BOATS · + RAFTS</Big>
        </Sc>
      );
    }
    case "toylow": case "toyhigh": {
      // hero explainer: a toy boat in a glass tank. weight low = it rocks and comes back; weight high = it keeps going and flips.
      // the still shows the motion as faded "ghost" positions + an arrow.
      const hi = s === "toyhigh";
      const WY = 600, CX = 960;
      const pushK = ease(clamp01((t - 6) / 24));
      const after = Math.max(0, t - 30);
      const roll = hi ? (t < 30 ? pushK * 32 : 32 + ease(clamp01(after / 40)) * 148) : (t < 30 ? pushK * 32 : 32 * Math.exp(-after / 18) * Math.cos(after * 0.16));
      const ghosts = hi ? [[0, 30], [32, 30], [95, 50]] : [[32, 30], [-11, 52]];
      const Boat: React.FC<{ r: number; op?: number }> = ({ r, op = 1 }) => (
        <g transform={`translate(${CX} ${WY}) rotate(${r}) translate(0 -30)`} opacity={op}>
          <path d="M-200 -10 L 200 -10 Q 190 70 120 90 L -120 90 Q -190 70 -200 -10 Z" fill="#e8352b" {...O(6)} />
          <path d="M-196 6 L 196 6" stroke="#f6f4ee" strokeWidth={8} />
          <rect x={-12} y={-250} width={24} height={240} fill="#c9a35a" {...O(4)} />
          <path d="M14 -236 L 160 -40 L 14 -40 Z" fill="#fbfaf4" {...O(4)} />
          <path d="M-12 -250 L -60 -238 L -12 -226 Z" fill="#2f86c9" {...O(3)} />
          <g transform={`translate(0 ${hi ? -278 : 50})`}><rect x={-56} y={-34} width={112} height={64} rx={10} fill="#3a3f48" {...O(5)} /><text x={0} y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={32} fill="#fff">5 KG</text></g>
        </g>
      );
      const R = 330, P = (a: number) => [CX + R * Math.sin((a * Math.PI) / 180), WY - 30 - R * Math.cos((a * Math.PI) / 180)];
      const Arrow: React.FC<{ a0: number; a1: number; c: string }> = ({ a0, a1, c }) => {
        const [x0, y0] = P(a0), [x1, y1] = P(a1);
        const dir = Math.sign(a1 - a0), ar = (a1 * Math.PI) / 180;
        const dx = Math.cos(ar) * dir, dy = Math.sin(ar) * dir;
        return <g><path d={`M${x0} ${y0} A ${R} ${R} 0 0 ${dir > 0 ? 1 : 0} ${x1} ${y1}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" />
          <path d={`M${x1 + dx * 34} ${y1 + dy * 34} L ${x1 - dy * 22} ${y1 + dx * 22} L ${x1 + dy * 22} ${y1 - dx * 22} Z`} fill={c} /></g>;
      };
      return (
        <Sc bg="#eef3f5">
          <rect width={W} height={H} fill="#eef3f5" />
          {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={i * 260} y={0} width={4} height={960} fill="#dfe7ea" />)}
          {/* table + glass tank */}
          <rect x={160} y={1000} width={1600} height={40} fill="#8a6a44" {...O(5)} /><rect x={220} y={1040} width={40} height={40} fill="#6a4a2a" /><rect x={1660} y={1040} width={40} height={40} fill="#6a4a2a" />
          <rect x={300} y={WY} width={1320} height={396} fill="#b7dcee" />
          {ghosts.filter(([, tt]) => t > tt).map(([a], i) => <Boat key={i} r={a} op={0.22} />)}
          <Boat r={roll} />
          <rect x={300} y={WY} width={1320} height={396} fill="#4f9fd0" opacity={0.42} />
          <path d={`M300 ${WY} ${Array.from({ length: 22 }).map((_, i) => `q 30 ${i % 2 ? 6 : -6} 60 0`).join(" ")}`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} />
          <rect x={296} y={330} width={1328} height={670} fill="none" stroke="#9fc4dc" strokeWidth={10} opacity={0.7} />
          <rect x={290} y={324} width={1340} height={676} fill="none" {...O(4)} />
          <path d="M330 360 L 330 960" stroke="#fff" strokeWidth={10} opacity={0.5} />
          {/* the finger gives one gentle push */}
          {t > 4 && t < 34 && <g transform={`translate(${CX - 90 + pushK * 120} ${WY - 300})`}><path d="M0 0 L -170 -6 Q -230 -2 -230 30 L 0 36 Z" fill="#f6dcc4" {...O(5)} /><ellipse cx={6} cy={18} rx={22} ry={18} fill="#f6dcc4" {...O(4)} /></g>}
          {t > 30 && (hi ? <Arrow a0={8} a1={120} c={RED} /> : <Arrow a0={30} a1={4} c={GREEN} />)}
          {t > 30 && <T3 x={hi ? 1440 : 1180} y={hi ? 400 : 250} size={56} color={hi ? RED : GREEN}>{hi ? "FLIPS!" : "COMES BACK"}</T3>}
        </Sc>
      );
    }
    case "straw": {
      const items = ["CROWDS", "CONCRETE", "TOP-HEAVY DESIGN", "LIFEBOATS + RAFTS"];
      return (
        <Sc><Paper />
          <g transform="translate(960 1000)"><path d="M-400 0 L 400 0 L 0 60 Z" fill="#7a5032" {...O(6)} />
            {items.map((it, i) => <g key={it} transform={`translate(0 ${-90 - i * 130}) scale(${pop(t, 4 + i * 10)})`}><rect x={-320 + i * 30} y={-55} width={640 - i * 60} height={110} rx={12} fill={["#6a6f78", "#a9aca8", "#c9a35a", "#fbfaf4"][i]} {...O(5)} /><text x={0} y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={50} fill={INK}>{it}</text></g>)}
            <g transform={`translate(${-60} ${-660 + ease(clamp01((t - 46) / 14)) * 50 - 200 * (1 - ease(clamp01((t - 46) / 14)))})`}><path d="M-120 0 L 120 -16" stroke="#e8cf7a" strokeWidth={14} strokeLinecap="round" /></g>
          </g>
        </Sc>
      );
    }
    // ---------------------------------------------------------------- Ch.4 the morning (serious)
    case "board": return (
      <Sc>
        <ChicagoRiver t={t} wy={760} crowd={1} />
        <g transform="translate(-80 772)"><EastlandSide w={1500} t={t} crowd={0.5} /></g>
        <path d="M1320 700 L 1460 700 L 1520 740" stroke="#8a6a44" strokeWidth={22} />
        {Array.from({ length: 8 }).map((_, i) => {
          const o: Outfit = (["lady", "boater", "lady", "boater"] as const)[i % 4];
          return <Per key={i} o={o} a="talk" x={1880 - ((t * 1.6 + i * 70) % 600)} y={1060} s={i % 3 === 2 ? 0.2 : 0.3} t={t + i * 5} id={`fam${i}`} pose={walk(IDLE, t + i * 9, 0.5)} flip face={FACES.happy} />;
        })}
        <rect width={W} height={H} fill="#f7d9a8" opacity={0.15} />
      </Sc>
    );
    case "ballast": {
      const list = -6 + ease(k) * 18;
      return (
        <Sc bg="#14202e"><rect width={W} height={H} fill="#1d2b3a" />
          <g transform="translate(860 820)"><EastlandEnd h={700} list={list} t={t} crowd={0.9} crowdSide={0.6} cut tanks={[ramp(t, 10, d), 0.1]} /></g>
          <rect x={0} y={820} width={W} height={260} fill="#3a5552" opacity={0.9} />
          <Protractor x={1580} y={420} r={180} deg={list} />
          <g transform="translate(1580 760)"><rect x={-220} y={-60} width={440} height={110} rx={14} fill="#fff" {...O(5)} /><text x={0} y={18} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={46} fill={INK}>{`${String(Math.floor(7 + (16 + k * 4) / 60)).padStart(1)}:${String(Math.round(16 + k * 4)).padStart(2, "0")} A.M.`}</text></g>
        </Sc>
      );
    }
    case "roll": {
      const list = 15 + ease(clamp01(t / (d * 0.85))) * 75;
      return (
        <Sc>
          <ChicagoRiver t={t} wy={760} />
          <g transform="translate(960 790)"><EastlandEnd h={560} list={list} t={t} crowd={0.5} crowdSide={0.8} /></g>
          <rect x={0} y={790} width={W} height={290} fill="#3a5552" opacity={0.92} />
          {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${200 + i * 300} ${180 - ((t * 2 + i * 30) % 120)} l 14 -8 l 14 8`} stroke="#3a3a3e" strokeWidth={4} fill="none" opacity={ramp(t, 10, 20)} />)}
        </Sc>
      );
    }
    case "capsized": case "kenosha": return (
      <Sc>
        <ChicagoRiver t={t} wy={700} />
        <g transform="translate(130 770)"><EastlandCapsized w={1480} t={t} people={s === "capsized" ? 1 : 0.6} /></g>
        {s === "kenosha" && <g><g transform={`translate(${1340 - ease(clamp01(t / (d * 0.5))) * 120} 960)`}><SteamTug w={560} t={t} /></g>
          <rect x={1100} y={962} width={820} height={30} fill="#3f5a57" opacity={0.6} />
          {[0, 1, 2].map((i) => <Mini key={i} x={1470 - ease(clamp01(t / (d * 0.5))) * 120 + i * 40} y={918} s={1.2} hat={(["bonnet", "top", "round"] as const)[i]} coat={["#f2efe6", "#3a4a66", "#2a2a33"][i]} t={t} seed={i} />)}
        </g>}
        <rect width={W} height={H} fill="#0d1a2a" opacity={0.12} />
      </Sc>
    );
    case "repa": return (
      <Sc>
        <ChicagoRiver t={t} wy={600} bridge={false} />
        <rect x={0} y={600} width={W} height={480} fill="#8a7a62" />
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={640 + i * 56} x2={W} y2={640 + i * 56} stroke="#7a6a54" strokeWidth={3} />)}
        <Ambulance1915 x={330} y={880} s={0.72} />
        <Ambulance1915 x={1600} y={880} s={0.72} flip />
        <Per o="nurse" a="point" x={960} y={1060} s={0.72} t={t} id="repa" w={w} face={{ eyes: "dot", brows: "angry", mouth: "flat" }} />
        {[0, 1].map((i) => <Per key={i} o="crew15" a="talk" x={600 + i * 760} y={1040} s={0.42} t={t + i * 7} id={`str${i}`} pose={{ ...IDLE, armL: [60, 40], armR: [60, 40] }} face={{ eyes: "dot", brows: "worried", mouth: "flat" }} />)}
        <T3 x={960} y={260} size={50}>WESTERN ELECTRIC NURSE</T3>
      </Sc>
    );
    case "boyle": return (
      <Sc>
        <ChicagoRiver t={t} wy={640} />
        <g transform="translate(1100 652)"><EastlandSide w={700} t={t} smoke={false} name={false} boats="few" /></g>
        <g transform={`translate(560 ${640 - Math.sin(clamp01(t / (d * 0.5)) * Math.PI) * 120 + ease(clamp01((t - d * 0.5) / (d * 0.3))) * 160}) rotate(${80})`}><Per o="crew15" a="talk" x={0} y={0} s={0.3} t={t} id="boyle" pose={{ ...IDLE, armL: [170, 0], armR: [170, 0] }} /></g>
        {t > d * 0.75 && [0, 1, 2].map((i) => <ellipse key={i} cx={600} cy={820} rx={40 + i * 40 + (t - d * 0.75) * 2} ry={10 + i * 8} fill="none" stroke="#cfe0e8" strokeWidth={4} opacity={0.6} />)}
        <T3 x={960} y={260} size={50}>DECKHAND, SS PETOSKEY</T3>
      </Sc>
    );
    case "empty": return (
      <Sc>
        <ChicagoRiver t={t} wy={720} dusk />
        <g transform="translate(960 640)"><path d="M-70 0 L 70 0 L 56 70 L -56 70 Z" fill="#b8864a" {...O(4)} /><path d="M-56 0 Q 0 -70 56 0" fill="none" stroke="#7a5032" strokeWidth={8} /></g>
      </Sc>
    );
    // ---------------------------------------------------------------- Ch.5 investigation
    case "suspects": {
      const boxes = ["OVERLOADING", "CONCRETE", "BALLAST", "TOP-HEAVY", "LIFEBOATS"];
      return (
        <Sc><Office t={t} desk={false} />
          <rect x={120} y={760} width={1680} height={60} fill="#7a5532" {...O(5)} />
          {boxes.map((b, i) => <g key={b} transform={`translate(${280 + i * 340} 700) scale(${pop(t, 4 + i * 8)})`}><rect x={-140} y={-110} width={280} height={170} fill="#c9a35a" {...O(5)} /><rect x={-150} y={-130} width={300} height={30} fill="#a8863e" {...O(4)} /><text x={0} y={-20} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={INK}>{b}</text><text x={0} y={30} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={24} fill="#7a2e24">EVIDENCE</text></g>)}
          <Insp x={1700} y={1080} s={0.62} t={t} w={w} a="magnify" flip />
        </Sc>
      );
    }
    case "court": return (
      <Sc><rect width={W} height={H} fill="#6a4a32" />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={i * 340 + 20} y={140} width={280} height={520} rx={10} fill="#7a5a3e" {...O(3)} />)}
        <rect x={0} y={760} width={W} height={320} fill="#4a3220" />
        <g transform="translate(960 470)"><rect x={-660} y={-160} width={1320} height={300} rx={20} fill="#fbf7ea" {...O(6)} />
          <text x={0} y={-60} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={58} fill={INK}>"A stability test of the ship</text>
          <text x={0} y={20} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={58} fill={INK}>was never performed."</text>
          <text x={500} y={110} textAnchor="end" fontFamily="Georgia, serif" fontSize={34} fill="#5b4a30">— the builder's president, 1915</text></g>
        <Per o="gent" a="talk" x={1600} y={1060} s={0.5} t={t} id="jenks" w={w} face={{ eyes: "half", brows: "worried", mouth: "flat" }} />
      </Sc>
    );
    // ---------------------------------------------------------------- Ch.6 the inclining experiment (hero)
    case "incline": case "pass": {
      const slide = s === "incline" ? Math.sin(clamp01(t / d) * Math.PI) : 0.6;
      const heel = slide * 2.2;
      return (
        <Sc><Sky mood="day" horizon={720} /><Sea mood="day" horizon={720} t={t} />
          <rect x={0} y={760} width={W} height={320} fill="#9aa4ad" {...O(4)} />
          <g transform={`translate(260 760) rotate(${heel} 700 0)`}><CruiseHD w={1400} /></g>
          {/* test weights sliding across the deck (shown on a top inset) */}
          <g transform="translate(1530 280)"><rect x={-300} y={-160} width={600} height={300} rx={20} fill="#fff" {...O(6)} />
            <path d="M-260 0 Q 0 -110 260 0 Q 0 110 -260 0 Z" fill="#dfe8ec" {...O(4)} />
            <rect x={-60 + slide * 160} y={-30} width={80} height={60} fill="#3a3f48" {...O(4)} /><text x={-20 + slide * 160} y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={22} fill="#fff">20 T</text>
            <path d={`M-40 0 L ${-40 + slide * 160} 0`} stroke={RED} strokeWidth={6} strokeDasharray="12 8" /></g>
          {/* pendulum + scale */}
          <g transform="translate(330 170)"><rect x={-230} y={-40} width={460} height={480} rx={20} fill="#fff" {...O(6)} />
            <line x1={0} y1={0} x2={Math.sin(heel * 0.25) * 340} y2={320} {...O(5)} /><circle cx={0} cy={0} r={8} fill={INK} /><circle cx={Math.sin(heel * 0.25) * 340} cy={332} r={24} fill="#e0b13a" {...O(4)} />
            <rect x={-160} y={362} width={320} height={30} fill="#f3f1ea" {...O(4)} />{Array.from({ length: 17 }).map((_, i) => <line key={i} x1={-160 + i * 20} y1={362} x2={-160 + i * 20} y2={378} {...O(2)} />)}
            <T3 x={0} y={430} size={44} color={RED}>{`TILT ${heel.toFixed(2)}°`}</T3></g>
          <Per o="engineer15" a="notes" x={760} y={1060} s={0.5} t={t} id="eng" />
          {s === "pass" && <g transform={`translate(1300 660) rotate(-10) scale(${pop(t, 6)})`}><rect x={-260} y={-110} width={520} height={220} rx={26} fill="none" stroke={GREEN} strokeWidth={22} /><text x={0} y={46} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={150} fill={GREEN}>PASS</text></g>}
          {s === "pass" && <Insp x={1680} y={1070} s={0.55} t={t} a="talk" pose={{ ...IDLE, armR: [120 - Math.abs(Math.sin(t * 0.3)) * 40, 60] }} face={FACES.satisfied} flip />}
        </Sc>
      );
    }
    // ---------------------------------------------------------------- Ch.7 the twist
    case "wilmette": return (
      <Sc><Sky mood="day" horizon={660} /><Sea mood="day" horizon={660} t={t} />
        <g transform={`translate(${160 + k * 100} 800)`}><EastlandSide w={1450} t={t} wilmette smoke /></g>
      </Sc>
    );
    case "fdr": {
      // aboard the USS Wilmette, August 1943: the President seen from behind as a silhouette at the rail, fishing at sunset.
      const SIL = "#17171c", RIM = { stroke: "#f3a35c", strokeWidth: 3, strokeLinejoin: "round" as const };
      const bob = Math.sin(t * 0.12) * 4;
      return (
        <Sc><Sky mood="dusk" horizon={640} />
          <Sea mood="dusk" horizon={640} t={t} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={1500 - 70 + i * 12} y={650 + i * 22} width={140 - i * 24} height={8} rx={4} fill="#ffd89a" opacity={0.75} />)}
          {/* far shore with pine trees */}
          <path d="M300 640 Q 420 600 560 612 Q 680 590 820 622 L 860 640 Z" fill="#2a2d44" />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${340 + i * 54} ${626 - (i % 3) * 6} l 16 -40 l 16 40 Z`} fill="#2a2d44" />)}
          <path d="M1640 640 Q 1760 606 1920 612 L 1920 640 Z" fill="#2a2d44" />
          {/* grey steel bulkhead with a life ring */}
          <rect x={-10} y={220} width={330} height={880} fill="#7d8790" {...O(5)} />
          {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={300} cy={260 + i * 70} r={5} fill="#5a636c" />)}
          <circle cx={150} cy={360} r={50} fill="#4a5a6a" {...O(6)} /><circle cx={150} cy={360} r={34} fill="#f3b27a" opacity={0.6} />
          <circle cx={150} cy={600} r={86} fill="none" stroke="#f2efe6" strokeWidth={40} /><circle cx={150} cy={600} r={86} fill="none" stroke="#c8452f" strokeWidth={40} strokeDasharray="34 101" />
          <circle cx={150} cy={600} r={106} fill="none" {...O(3)} /><circle cx={150} cy={600} r={66} fill="none" {...O(3)} />
          <rect x={40} y={730} width={220} height={44} rx={6} fill="#2f3d5c" {...O(3)} /><text x={150} y={761} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={24} fill="#f2efe6">U.S.S. WILMETTE</text>
          {/* deck + rail */}
          <rect x={320} y={880} width={1600} height={200} fill="#8a7a62" {...O(4)} />
          {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={320} y1={910 + i * 36} x2={1920} y2={910 + i * 36} stroke="#76684f" strokeWidth={3} />)}
          <rect x={320} y={730} width={1600} height={18} rx={6} fill="#5a6068" {...O(3)} />
          {Array.from({ length: 14 }).map((_, i) => <rect key={i} x={360 + i * 120} y={748} width={12} height={132} fill="#5a6068" />)}
          {[790, 836].map((y) => <line key={y} x1={320} y1={y} x2={1920} y2={y} stroke="#5a6068" strokeWidth={5} />)}
          {/* fishing line from the rod tip down to the water, with a little bob */}
          <path d={`M1450 250 Q 1500 ${470 + bob} 1520 ${690 + bob}`} fill="none" stroke="#d8d0c0" strokeWidth={2.5} />
          <circle cx={1520} cy={694 + bob} r={9} fill="#e8352b" {...O(2)} /><ellipse cx={1520} cy={704} rx={34} ry={6} fill="none" stroke="#ffcf7a" strokeWidth={2} opacity={0.7} />
          {/* a navy officer standing at the rail */}
          <g transform="translate(1720 880)" fill={SIL} {...RIM}>
            <path d="M-34 0 L -30 -170 L 30 -170 L 34 0 L 8 0 L 0 -110 L -8 0 Z" />
            <path d="M-50 -170 L -44 -300 Q 0 -320 44 -300 L 50 -170 Z" />
            <circle cx={0} cy={-338} r={34} />
            <path d="M-40 -360 Q 0 -392 40 -360 L 46 -356 L -46 -356 Z" /><path d="M-46 -356 L 52 -356 L 60 -346 L -40 -346 Z" />
          </g>
          {/* the President: wheelchair from behind, cape over the shoulders, fedora, cigarette holder, fishing rod */}
          <g transform="translate(1000 880)">
            <path d="M200 -260 L 450 -630" stroke={SIL} strokeWidth={9} strokeLinecap="round" />
            <g fill={SIL} {...RIM}>
              {[-118, 118].map((x) => <ellipse key={x} cx={x} cy={-84} rx={18} ry={84} />)}
              <rect x={-96} y={-250} width={192} height={200} rx={14} />
              <path d="M-96 -250 L -116 -282 M96 -250 L 116 -282" strokeWidth={14} stroke={SIL} />
              <path d="M-150 -170 Q -168 -330 -70 -362 L 70 -362 Q 168 -330 150 -170 Q 0 -150 -150 -170 Z" />
              <path d="M110 -300 Q 170 -280 200 -260 L 190 -244 Q 150 -262 100 -270 Z" />
              <rect x={-22} y={-392} width={44} height={40} />
              <ellipse cx={0} cy={-430} rx={50} ry={54} />
              <ellipse cx={0} cy={-470} rx={86} ry={14} />
              <path d="M-52 -472 Q -58 -540 0 -540 Q 58 -540 52 -472 Z" /><path d="M-30 -536 Q 0 -520 30 -536" fill="none" />
            </g>
            <path d="M36 -428 L 118 -470" stroke={SIL} strokeWidth={7} strokeLinecap="round" /><circle cx={120} cy={-471} r={6} fill="#ff8a3a" />
            <path d={`M124 -480 q ${10 + Math.sin(t * 0.1) * 6} -30 0 -60 q -10 -30 6 -60`} fill="none" stroke="#e7dbe6" strokeWidth={4} opacity={0.5} />
          </g>
          <T3 x={760} y={240} size={70}>AUGUST 1943</T3>
        </Sc>
      );
    }
    default: return <Sc><Paper /><T3 x={960} y={540} size={60}>{s}</T3></Sc>;
  }
};

export const TEMPLATES7: Record<string, Tpl> = { east: EastT };
