// Stickbelievable Short #6: Josephine Cochrane and the dishwasher (vertical 1080x1920).
// Owner 2026-12-05: fix the body (legs were too thick and one leg cap stuck out over the shirt) -> char.tsx v6 slim body;
// better-looking characters and story objects (cochrane-kit.tsx); professional camera: pull-back reveals (chandelier -> table,
// face -> World's Fair, wire slot -> machine, one house -> whole town), push-ins on faces, a dolly zoom on the bad news,
// a tilt up the tower of debt, parallax tracking to the shed. Loop: "...every single one exists because / her servants kept
// chipping her china." Shot 15 pushes into a plate in a modern dishwasher and lands on shot 1's first frame.
import React from "react";
import { INK, Kit, Pose, Stick } from "./char";
import { Glow, LIGHT, Light, Lyr, Rays, Sky } from "./cine";
import { cl, ez, O, P, popS, rnd, SH, SW, T, walkP } from "./morgan";
import { Burst, Stamp, Tag } from "./graham";
import { Hand } from "./props";
import { Bench, City, COBALT, Crowd, Cup, Doc, DW50, DWModern, Dining, GOLD, House, Kettle, Kitchen, Kitchen50, Planks, Plate, PlateStack, RainWin, RED, Rosette, Shard, Shed, Table, Tub, Washer, WheelRack } from "./cochrane-kit";
import type { Cam } from "./ShortVideo";

type ShotFn = React.FC<{ t: number; d: number }>;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const kk = (u: number, a: number, b: number) => ez((u - a) / (b - a));
const cutOf = (u: number, cuts: number[]) => { let i = 0; cuts.forEach((c) => { if (u >= c) i++; }); return i; };

// ---------- cast (v6 kits) ----------
const V6 = { soft: true, body: "v6" as const, shoe: "#2E2420" };
export const JOSIE: Kit = { ...V6, gown: "#6E2F45", shirt: "#6E2F45", sleeve: "#6E2F45", puff: true, lace: true, hair: "bun", hairC: "#5A3A26", lips: true, lashes: true, shoe: "#2A1E1A" };
const MOURN: Kit = { ...JOSIE, gown: "#2C2830", shirt: "#2C2830", sleeve: "#2C2830" };
export const WILLIAM: Kit = { ...V6, hat: "top", stache: true, hair: "side", hairC: "#4A3A2A", shirt: "#33373F", coat: "suit", tie: "#6E2F45", sleeve: "#33373F", pants: "#2A2D33" };
export const BUTTERS: Kit = { ...V6, hat: "newsboy", shirt: "#8FA6B8", sleeve: "#8FA6B8", pants: "#4A4F57", belt: "#5A3E2A", apron: "#8A6A48", shoe: "#4A3A2E" };
export const MAID: Kit = { ...V6, gown: "#3F4652", shirt: "#3F4652", sleeve: "#3F4652", lace: true, hair: "bun", hairC: "#2A1E18", lips: true, lashes: true, apron: "#F4F0E6", skin: "#E8C9A8" };
export const BUTLER: Kit = { ...V6, hair: "crew", hairC: "#2A2A2A", shirt: "#1F2228", coat: "suit", bow: true, sleeve: "#1F2228", pants: "#1F2228", skin: "#D9B48F" };
export const CHEF: Kit = { ...V6, hat: "chef", stache: true, shirt: "#F3F1EA", sleeve: "#F3F1EA", pants: "#3E4A57", apron: "#FBFBF6", skin: "#C99A6E" };
export const GENT: Kit = { ...V6, hat: "bowler", shirt: "#5A4A3A", coat: "suit", tie: "#2F5E8A", sleeve: "#5A4A3A", pants: "#3A342E" };
export const LADY: Kit = { ...V6, gown: "#3F6E73", shirt: "#3F6E73", sleeve: "#3F6E73", puff: true, hat: "lady", lips: true, lashes: true, skin: "#A06F4C" };
const HOUSEWIFE: Kit = { ...V6, gown: "#8A6A8E", shirt: "#8A6A8E", sleeve: "#8A6A8E", hair: "bun", hairC: "#8A4A2A", lips: true, lashes: true, apron: "#F4F0E6" };
const MOM50: Kit = { ...V6, gown: "#E58A8A", shirt: "#E58A8A", sleeve: "#E58A8A", hair: "curls", hairC: "#C8893A", lips: true, lashes: true, apron: "#FBF6EA" };
const KID50: Kit = { ...V6, hair: "crew", hairC: "#6A4A2A", shirt: "#4F8FC0", sleeve: "#4F8FC0", pants: "#3A4A6A", stripes: true };
const ST = (o: { kit?: Kit; t: number; x: number; y: number; s: number; id: string; pose?: Partial<Pose>; expr?: any; fx?: any[]; look?: number; hold?: React.ReactNode; holdL?: React.ReactNode; flip?: boolean; talk?: number; shadow?: boolean }) =>
  <Stick trait="none" pose={P(o.pose ?? {})} expr={o.expr ?? "calm"} fx={o.fx} id={o.id} x={o.x} y={o.y} s={o.s} t={o.t} kit={o.kit ?? JOSIE} look={o.look} hold={o.hold} holdL={o.holdL} flip={o.flip} talk={o.talk} shadow={o.shadow} />;
const Sparkles: React.FC<{ t: number; pts: [number, number][] }> = ({ t, pts }) => <g>{pts.map(([x, y], i) => { const k = 0.6 + 0.4 * Math.sin(t * 0.3 + i * 1.7);
  return <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -26 Q 3 -3 26 0 Q 3 3 0 26 Q -3 3 -26 0 Q -3 -3 0 -26 Z" fill="#FFE27A" {...O(3)} />; })}</g>;

// ============ SHOTS ============
// 1 HOOK: ECU of a plate being washed -> CHIP! -> Josephine's horrified face -> wide: Josephine with her machine
const PlateECU: React.FC<{ t: number; chip: number; shake?: number; shard?: number }> = ({ t, chip, shake = 0, shard = 0 }) => {
  const sx = Math.sin(t * 2.1) * 12 * shake, sy = Math.cos(t * 2.7) * 8 * shake;
  return (
    <g>
      <Sky l="interior" id="pe-s" />
      <Lyr id="pe-b" z={2.6} haze={LIGHT.interior.haze}><g transform="translate(540 960) scale(1.6) translate(-540 -960)"><Kitchen t={t} id="pe-k" /></g></Lyr>
      <Lyr id="pe-t" z={0.8}><Tub x={540} y={2350} s={2.6} t={t} /></Lyr>
      <g transform={`translate(${sx} ${sy})`}>
        <Hand x={170} y={1300} s={1.3} rot={-30} grip="pinch" c="#E8C9A8" arm={500} />
        <Plate x={560} y={1100} r={360} chip={chip} id="pe-p" rot={-6} />
        <Hand x={980} y={1240} s={1.3} rot={200} grip="pinch" c="#E8C9A8" arm={500} />
        {Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={280 + rnd(i) * 520} cy={1300 + rnd(i + 3) * 80 - ((t * 2 + i * 20) % 80)} r={14 + rnd(i + 1) * 16} fill="#fff" stroke="#C9D8E2" strokeWidth={3} opacity={0.85} />)}
      </g>
      {shard > 0 && [0, 1, 2].map((i) => <Shard key={i} x={830 + shard * (120 + i * 90)} y={850 - shard * (200 - i * 60) + shard * shard * 300} s={1.4 - i * 0.3} rot={shard * (300 + i * 140)} />)}
    </g>
  );
};
const S1: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.33, 0.5]);
  if (c === 0) return <g><PlateECU t={t} chip={kk(u, 0.19, 0.22)} shake={u > 0.19 && u < 0.29 ? 1 - (u - 0.19) / 0.1 : 0} shard={u > 0.19 ? cl((u - 0.19) / 0.12) : 0} />
    <Burst x={830} y={760} s={popS(t, 0.2 * d) * 0.55} text="CHIP!" size={130} /></g>;
  if (c === 1) { const v = (u - 0.33) / 0.17, k = kk(v, 0, 0.3);
    return <g>
      <Sky l="interior" id="s1s2" />
      <Lyr id="s1b2" z={2.2} haze={LIGHT.interior.haze}><Dining t={t} id="s1d" /></Lyr>
      {ST({ t, x: 560, y: 2420, s: 3.2, id: "s1j", expr: v < 0.2 ? "worried" : "shocked", fx: v > 0.4 ? ["sweat"] : [], look: -4,
        pose: { tilt: -6, lean: -4, armL: [lerp(-12, -122, k), lerp(6, -38, k)], armR: [lerp(12, 124, k), lerp(-6, 36, k)] } })}
    </g>; }
  return <g>
    <Sky l="interior" id="s1s3" />
    <Lyr id="s1b3" z={1.6} haze={LIGHT.interior.haze}><Shed t={t} id="s1h" dusk={0.3} /></Lyr>
    <Washer x={700} y={1700} s={1.15} t={t} spin={t * 4} id="s1w" steam={1} />
    {ST({ t, x: 260, y: 1760, s: 1.55, id: "s1j3", expr: "smug", look: 6, pose: { tilt: 6, armR: [70, 50], armL: [-150, 40] } })}
    <Sparkles t={t} pts={[[560, 1040], [670, 950], [780, 1040], [890, 950]]} />
  </g>;
};
// 2: dining room 1880s: crane down from the chandelier to Josephine toasting her guests -> china insert with a rack focus
const S2: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.72]);
  if (c === 0) return (
    <g>
      <Sky l="interior" id="s2s" />
      <Lyr id="s2b" z={1.6} haze={LIGHT.interior.haze}><Dining t={t} id="s2d" /></Lyr>
      <Lyr id="s2g" z={0.7} haze={LIGHT.interior.haze}>
        {ST({ t, x: 150, y: 1540, s: 1.1, id: "s2a", kit: GENT, expr: "happy", look: 6, pose: { armR: [100, 40] } })}
        {ST({ t, x: 930, y: 1540, s: 1.1, id: "s2b", kit: LADY, expr: "laugh", flip: true, look: 6, pose: { armR: [110, 30] } })}
      </Lyr>
      <Table y={1440} t={t} id="s2t" />
      {ST({ t, x: 540, y: 1760, s: 1.5, id: "s2j", expr: "happy", look: 0, talk: Math.abs(Math.sin(t * 0.5)) * 0.5, pose: { tilt: -4, armR: [150, -10 + Math.sin(t * 0.2) * 6], armL: [-20, 30] },
        hold: <g><path d="M0 -10 L 6 -70 Q 30 -100 6 -120 H -6 Q -30 -100 -6 -70 Z" fill="#F7EFD8" opacity={0.85} {...O(3)} /><path d="M-14 -104 Q 0 -96 14 -104 Q 10 -84 0 -82 Q -10 -84 -14 -104 Z" fill="#B5172E" /></g> })}
      <Tag x={60} y={300} k={kk(u, 0.12, 0.28)} text="SHELBYVILLE, ILLINOIS · 1880s" size={40} />
      <Tag x={110} y={1060} k={kk(u, 0.3, 0.42)} text="JOSEPHINE COCHRANE" size={42} />
    </g>
  );
  const v = (u - 0.72) / 0.28;
  return (
    <g>
      <Sky l="interior" id="s2s2" />
      <Lyr id="s2b2" z={2.4} haze={LIGHT.interior.haze}><g transform="translate(540 900) scale(1.5) translate(-540 -900)"><Dining t={t} id="s2d2" /></g></Lyr>
      <Lyr id="s2j2" z={1.6}>{ST({ t, x: 760, y: 1700, s: 1.6, id: "s2jj", expr: "happy", look: -6, pose: { armL: [-30, 60], armR: [40, 70] } })}</Lyr>
      <Lyr id="s2c" z={0}>
        <rect x={-100} y={1450} width={1300} height={600} fill="#F6F2E8" {...O(6)} />
        <PlateStack x={330} y={1640} n={8} s={1.6} />
        <Plate x={330} y={1380} r={220} tilt={0.5} id="s2p" shine={kk(v, 0.2, 0.7)} />
        <Cup x={760} y={1700} s={1.5} steam={1} t={t} />
      </Lyr>
      <g opacity={kk(v, 0.1, 0.25)}><Tag x={110} y={820} k={1} text="HEIRLOOM CHINA" size={54} /></g>
    </g>
  );
};
// 3: night kitchen: the maid washes in the tub, CLINK, a chip flies -> Josephine holds the chipped plate up to her eye; tally of chips
const S3: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42]);
  if (c === 0) { const hit = u > 0.22; return (
    <g>
      <Sky l="lamp" id="s3s" />
      <Lyr id="s3b" z={1.4} haze={LIGHT.lamp.haze}><Kitchen t={t} id="s3k" /></Lyr>
      <Lyr id="s3d" z={1.0} haze={LIGHT.lamp.haze}><rect x={-40} y={650} width={300} height={900} fill="#1A1614" {...O(6)} />
        {ST({ t, x: 110, y: 1540, s: 1.0, id: "s3j", expr: hit ? "shocked" : "calm", look: 8, pose: { armR: [120, 30] }, hold: <g><rect x={-8} y={-60} width={16} height={50} fill="#FBF6EA" {...O(3)} /><path d="M0 -86 q 8 14 0 22 q -8 -8 0 -22 Z" fill="#FFD36A" /></g> })}</Lyr>
      <Tub x={500} y={1900} s={1.3} t={t} />
      {ST({ t, x: 800, y: 1960, s: 1.5, id: "s3m", kit: MAID, flip: true, expr: hit ? "scared" : "worried", fx: hit ? ["sweat"] : [], look: 6,
        pose: { lean: 14, armR: [70 + Math.sin(t * 0.8) * 12, 40], armL: [60, 50] }, hold: <g transform="rotate(-70)"><ellipse cx={30} cy={0} rx={70} ry={20} fill="#FBFAF5" {...O(3)} /><path d="M-36 0 Q 30 14 96 0" fill="none" stroke={COBALT} strokeWidth={5} strokeDasharray="10 4" /></g> })}
      {hit && <Burst x={480} y={1180} s={popS(t, 0.22 * d) * 0.45} text="CLINK!" size={110} fill="#F6EEDB" color={INK} />}
      {hit && <Shard x={560 - (u - 0.22) * 900} y={1300 - (u - 0.22) * 1200 + Math.pow((u - 0.22) * 8, 2) * 30} s={1} rot={(u - 0.22) * 900} />}
    </g>); }
  const v = (u - 0.42) / 0.58, n = Math.min(7, 1 + Math.floor(v * 8));
  return (
    <g>
      <Sky l="lamp" id="s3s2" />
      <Lyr id="s3b2" z={2.2} haze={LIGHT.lamp.haze}><g transform="translate(540 960) scale(1.4) translate(-540 -960)"><Kitchen t={t} id="s3k2" /></g>
        <g transform="translate(120 520)"><rect x={0} y={0} width={420} height={260} fill="#2A2A28" {...O(8)} /><T x={210} y={70} size={46} color="#F6EEDB">CHIPPED</T>
          {Array.from({ length: n }).map((_, i) => <path key={i} d={i === 4 ? "M40 200 L 250 120" : `M${50 + (i > 4 ? i - 1 : i) * 46 + (i > 4 ? 40 : 0)} 110 V 210`} stroke="#F6EEDB" strokeWidth={10} strokeLinecap="round" />)}</g></Lyr>
      {ST({ t, x: 380, y: 2550, s: 3.4, id: "s3j2", expr: v < 0.4 ? "sad" : "angry", fx: v > 0.5 ? ["vein"] : [], look: 8, pose: { tilt: -4, armR: [95, 20], armL: [-20, 20] } })}
      <Plate x={860} y={1150} r={250} tilt={0.92} rot={10} chip={1} id="s3p" />
      <Glow id="s3cg" x={860} y={1000} r={260} color="#FFD38A" op={0.3} />
    </g>
  );
};
// 4: 1883: mourning portrait (dolly zoom: the room stretches away while she stays the same size) -> $1,535 vs a tower of debt (tilt up)
const S4: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.42]);
  if (c === 0) { const v = u / 0.42, dz = lerp(1, 1.55, ez(v));
    return (
      <g>
        <Sky l="night" id="s4s" />
        <g transform={`translate(540 900) scale(${dz}) translate(-540 -900)`}>
          <Lyr id="s4b" z={1.8} haze={LIGHT.night.haze}><rect x={-300} y={-300} width={1700} height={2600} fill="#2A2A36" />
            <rect x={620} y={300} width={360} height={520} fill="#1D2B4A" {...O(8)} /><g transform="translate(620 300)"><RainWin t={t} /></g><path d="M800 300 V 820 M 620 560 H 980" stroke={INK} strokeWidth={14} />
            <g transform="translate(330 620)"><rect x={-170} y={-230} width={340} height={430} fill={GOLD} {...O(8)} /><rect x={-140} y={-200} width={280} height={370} fill="#C9B79A" />
              {ST({ t: 0, x: 0, y: 420, s: 1.1, id: "s4w", kit: WILLIAM, expr: "calm", shadow: false })}
              <path d="M-170 -230 L -60 -230 L -170 -120 Z" fill={INK} /><rect x={-80} y={200} width={160} height={56} fill={INK} /><T x={0} y={242} size={40} color="#F6EEDB" w={800}>1883</T></g>
          </Lyr>
        </g>
        {ST({ t, x: 600, y: 2300, s: 2.6, id: "s4j", kit: MOURN, expr: "sad", fx: ["tears"], look: -6, pose: { tilt: -10, armR: [160, 10], armL: [-30, 40] } })}
      </g>
    ); }
  const v = (u - 0.42) / 0.58, h = Math.floor(lerp(3, 46, kk(v, 0.33, 0.85)));
  return (
    <g>
      <Sky l="lamp" id="s4s2" />
      <Lyr id="s4b2" z={1.8} haze={LIGHT.lamp.haze}><Planks c="#4A3A30" /><Glow id="s4lg" x={300} y={700} r={500} color="#FFC870" op={0.4} /></Lyr>
      <rect x={-200} y={1500} width={1500} height={700} fill="#5A3E2A" {...O(6)} />
      <g transform="translate(240 1500)">{[0, 1, 2].map((i) => <rect key={i} x={-90 + i * 6} y={-30 - i * 26} width={180} height={26} rx={4} fill="#9FBF8A" {...O(4)} />)}
        <T x={0} y={-120} size={64} color="#F6EEDB" w={900} outline>$1,535</T></g>
      <g transform="translate(720 1500)">{Array.from({ length: h }).map((_, i) => <g key={i} transform={`translate(${Math.sin(i * 1.7) * 16} ${-i * 30}) rotate(${Math.sin(i * 2.3) * 5})`}><rect x={-150} y={-28} width={300} height={28} fill={i % 2 ? "#F6EEDB" : "#EFE4CA"} {...O(3)} />
        {i % 6 === 2 && <T x={0} y={-4} size={24} color={RED} w={900}>{["DEBT", "OWED", "IOU", "PAY NOW"][Math.floor(i / 6) % 4]}</T>}</g>)}</g>
      {ST({ t, x: 930, y: 1900, s: 1.5, id: "s4j2", kit: MOURN, flip: true, expr: v > 0.5 ? "scared" : "worried", fx: v > 0.5 ? ["sweat"] : [], look: v > 0.5 ? -4 : 6, pose: { tilt: v > 0.5 ? -14 : 0 } })}
    </g>
  );
};
// 5: she could have sold the china (SELL? tag, red X) -> she walks across the yard at dusk to the shed (tracking, 3-layer parallax)
const S5: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.35]);
  if (c === 0) { const v = u / 0.35;
    return (
      <g>
        <Sky l="interior" id="s5s" />
        <Lyr id="s5b" z={1.4} haze={LIGHT.interior.haze}><Dining t={t} id="s5d" /></Lyr>
        <g transform="translate(300 1500)"><rect x={-200} y={-700} width={400} height={760} fill="#5A3E2A" {...O(7)} /><rect x={-170} y={-670} width={340} height={700} fill="#3A2A20" />
          {[0, 1, 2].map((r) => [0, 1, 2].map((k) => <Plate key={`${r}${k}`} x={-110 + k * 110} y={-560 + r * 210} r={52} id={`s5c${r}${k}`} />))}
          {[0, 1, 2].map((r) => <rect key={r} x={-170} y={-500 + r * 210} width={340} height={12} fill="#5A3E2A" />)}</g>
        <g transform={`translate(420 ${900 + Math.sin(t * 0.2) * 8}) rotate(${-10 + Math.sin(t * 0.15) * 4}) scale(${popS(t, 0.13 * d)})`}><path d="M0 0 L 60 -50 H 260 V 50 H 60 Z" fill="#F6EEDB" {...O(5)} /><circle cx={70} cy={0} r={12} fill="none" stroke={INK} strokeWidth={4} /><T x={170} y={18} size={52} w={900} color={INK}>SELL?</T></g>
        {v > 0.62 && <g transform={`translate(590 900) scale(${popS(t, 0.22 * d)})`}><path d="M-110 -110 L 110 110 M 110 -110 L -110 110" stroke={RED} strokeWidth={30} strokeLinecap="round" /></g>}
        {ST({ t, x: 800, y: 1880, s: 1.6, id: "s5j", kit: MOURN, flip: true, expr: v > 0.55 ? "determined" : "worried", look: 6, pose: { tilt: v > 0.55 ? 4 : -6, armR: v > 0.55 ? [-60, -40] : [12, -6] } })}
      </g>
    ); }
  const v = (u - 0.35) / 0.65;
  return (
    <g>
      <Sky l="sunset" id="s5s2" />
      <g transform={`translate(${-v * 60} 0)`}><Lyr id="s5f" z={2.4} haze={LIGHT.sunset.haze}><rect x={-300} y={1100} width={1900} height={200} fill="#6A5A7A" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-100 + i * 380} cy={1100} r={180} fill="#5A4A6A" />)}
        <circle cx={300} cy={760} r={110} fill="#FFD27A" opacity={0.9} /></Lyr></g>
      <g transform={`translate(${-v * 160} 0)`}>
        <rect x={-300} y={1280} width={1900} height={900} fill="#7A8A5A" />
        <g transform="translate(860 1420)"><path d="M-240 0 V -480 L 0 -640 L 240 -480 V 0 Z" fill="#7A5236" {...O(8)} /><path d="M-280 -460 L 0 -680 L 280 -460" fill="none" stroke="#4A3220" strokeWidth={30} strokeLinecap="round" />
          <rect x={-90} y={-330} width={180} height={330} fill="#FFC870" {...O(6)} /><rect x={-90} y={-330} width={180 * (1 - kk(v, 0.5, 0.8))} height={330} fill="#5A3E2A" {...O(6)} />
          <Glow id="s5dg" x={0} y={-160} r={300} color="#FFC870" op={0.5 * kk(v, 0.5, 0.8)} /><T x={0} y={-500} size={34} color="#F6EEDB" w={800}>THE SHED</T></g>
        {ST({ t, x: lerp(0, 600, v), y: 1720, s: 1.25, id: "s5j2", kit: MOURN, expr: "determined", look: 6, pose: walkP(t, 8) })}
      </g>
      <g transform={`translate(${-v * 420} 0)`}>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-60 + i * 220} y={1650} width={40} height={420} fill="#4A3220" {...O(5)} />)}<rect x={-200} y={1760} width={2400} height={34} fill="#4A3220" {...O(5)} /></g>
    </g>
  );
};
// 6: George Butters walks in (name tag) -> both measure: calipers on a plate, ruler on a cup, chalk diagrams draw on
const Diagram: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-40} y={-40} width={560} height={380} fill="#2A2A28" stroke={INK} strokeWidth={10} />
    <g fill="none" stroke="#F6EEDB" strokeWidth={6} strokeLinecap="round" strokeDasharray="2200" strokeDashoffset={2200 * (1 - k)}>
      <circle cx={110} cy={110} r={80} /><circle cx={110} cy={110} r={50} /><path d="M30 220 H 190 M30 210 V 230 M190 210 V 230" />
      <path d="M300 60 L 320 170 H 400 L 420 60 Z M 420 90 Q 460 100 420 140" /><ellipse cx={360} cy={230} rx={90} ry={18} />
    </g>
    <g opacity={kk(k, 0.6, 1)}><T x={110} y={280} size={30} color="#F6EEDB" w={700}>PLATE</T><T x={360} y={300} size={30} color="#F6EEDB" w={700}>CUP · SAUCER</T></g>
  </g>
);
const S6: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.5]);
  if (c === 0) { const v = u / 0.5;
    return (
      <g>
        <Sky l="lamp" id="s6s" />
        <Lyr id="s6b" z={1.4} haze={LIGHT.lamp.haze}><Shed t={t} id="s6h" /></Lyr>
        {ST({ t, x: lerp(1200, 700, kk(v, 0, 0.5)), y: 1800, s: 1.6, id: "s6g", kit: BUTTERS, flip: true, expr: "happy", look: 6, pose: v < 0.5 ? walkP(t, 7) : { armR: [150, 70], armL: [-20, 40] },
          holdL: <g><rect x={-60} y={0} width={120} height={70} rx={8} fill={RED} {...O(5)} /><path d="M-30 0 Q 0 -40 30 0" fill="none" stroke={INK} strokeWidth={8} /></g> })}
        {ST({ t, x: 260, y: 1800, s: 1.6, id: "s6j", kit: MOURN, expr: "happy", look: 8, pose: { armR: [60, 60] } })}
        <Tag x={540} y={1070} k={kk(v, 0.38, 0.55)} text="MECHANIC" size={34} />
        <Tag x={480} y={1000} k={kk(v, 0.7, 0.9)} text="GEORGE BUTTERS" size={40} />
      </g>
    ); }
  const v = (u - 0.5) / 0.5;
  return (
    <g>
      <Sky l="lamp" id="s6s2" />
      <Lyr id="s6b2" z={1.2} haze={LIGHT.lamp.haze}><Shed t={t} id="s6h2" /><Diagram x={300} y={760} k={kk(v, 0.1, 0.8)} /></Lyr>
      <Bench x={-60} y={1500} w={1200} />
      <Plate x={360} y={1460} r={160} tilt={0.35} id="s6p" />
      <Cup x={800} y={1500} s={0.9} />
      <g transform={`translate(${210 + 300 * kk(v, 0.05, 0.4)} 1380)`}><path d="M0 0 V -90 H 310 V 0" fill="none" stroke="#9EA4A8" strokeWidth={10} /></g>
      {ST({ t, x: 240, y: 1960, s: 1.6, id: "s6j2", kit: MOURN, expr: "determined", look: 6, pose: { lean: 14, armR: [140, -10], armL: [70, 40] } })}
      {ST({ t, x: 960, y: 1960, s: 1.6, id: "s6g2", kit: BUTTERS, flip: true, expr: "determined", look: 6, pose: { lean: 12, armR: [130, 0], armL: [80, 30] } })}
      <g transform="translate(700 1380)"><rect x={0} y={-24} width={Math.max(1, 260 * kk(v, 0.2, 0.5))} height={30} fill="#E2B33C" {...O(4)} />{Array.from({ length: Math.floor(10 * kk(v, 0.2, 0.5)) }).map((_, i) => <line key={i} x1={i * 26} y1={-24} x2={i * 26} y2={-6} stroke={INK} strokeWidth={3} />)}</g>
    </g>
  );
};
// 7: macro of wire slots bending around a plate and a cup -> pull back: the loaded wheel drops into the copper boiler
const S7: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.44]);
  if (c === 0) { const v = u / 0.44, w = 1600 * (1 - kk(v, 0.05, 0.6));
    return (
      <g>
        <Sky l="lamp" id="s7s" />
        <Lyr id="s7b" z={2.4} haze={LIGHT.lamp.haze}><Shed t={t} id="s7h" /></Lyr>
        <rect x={-200} y={1300} width={1500} height={800} fill="#8A6A48" {...O(6)} />
        <Plate x={330} y={1060} r={230} id="s7p" />
        <Cup x={800} y={1290} s={1.4} />
        <g fill="none" stroke="#B8C0C4" strokeWidth={12} strokeLinecap="round" strokeDasharray="1600" strokeDashoffset={w}>
          <path d="M80 1300 V 860 Q 330 760 580 860 V 1300" /><path d="M120 1300 V 900 Q 330 800 540 900 V 1300" />
          <path d="M680 1310 V 1140 Q 800 1080 920 1140 V 1310" />
        </g>
        <path d="M86 1290 V 866 Q 330 768 574 866" fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} strokeDasharray="1600" strokeDashoffset={w} />
        <Tag x={120} y={700} k={kk(v, 0.6, 0.8)} text="WIRE SLOTS" size={54} />
      </g>
    ); }
  const v = (u - 0.44) / 0.56, drop = kk(v, 0.3, 0.7);
  return (
    <g>
      <Sky l="lamp" id="s7s2" />
      <Lyr id="s7b2" z={1.4} haze={LIGHT.lamp.haze}><Shed t={t} id="s7h2" /></Lyr>
      <Washer x={560} y={1760} s={1.05} t={t} spin={0} id="s7w" lid={0} xray={drop} motor={false} />
      {drop < 1 && <g transform={`translate(0 ${-lerp(520, 0, drop)})`}><WheelRack x={560} y={1760 - 300 * 1.05} rx={190} ry={44} spin={t * 2} />
        <path d={`M560 ${1760 - 300 * 1.05 - 60} V -200`} stroke={INK} strokeWidth={8} /></g>}
      {ST({ t, x: 150, y: 1880, s: 1.45, id: "s7j", kit: MOURN, expr: drop > 0.9 ? "happy" : "determined", look: 8, pose: { armR: [100, 40] } })}
      {ST({ t, x: 960, y: 1880, s: 1.45, id: "s7g", kit: BUTTERS, flip: true, expr: drop > 0.9 ? "laugh" : "determined", look: 8, pose: { armR: [132, 28], armL: [-132, -28] } })}
      <g opacity={kk(v, 0.62, 0.72)}><Tag x={240} y={760} k={1} text="COPPER BOILER" size={50} /></g>
    </g>
  );
};
// 8: X-ray cutaway: the motor turns the wheel, hot soapy water sprays up -> close-up of the jets hitting the plates
const S8: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.53]), on = kk(u, 0.06, 0.2);
  if (c === 0) return (
    <g>
      <Sky l="lamp" id="s8s" />
      <Lyr id="s8b" z={1.6} haze={LIGHT.lamp.haze}><Shed t={t} id="s8h" /></Lyr>
      <Washer x={640} y={1760} s={1.1} t={t} spin={t * 5 * on} spray={kk(u, 0.3, 0.45)} xray={1} id="s8w" steam={kk(u, 0.35, 0.5)} />
      {ST({ t, x: 110, y: 1900, s: 1.35, id: "s8g", kit: BUTTERS, expr: "determined", look: 6, pose: { lean: 8, armR: [110, 40], armL: [90, 50] } })}
      {ST({ t, x: 990, y: 1900, s: 1.35, id: "s8j", kit: MOURN, flip: true, expr: u > 0.35 ? "starry" : "worried", look: 6, pose: { armR: [140, -40] } })}
      <g opacity={kk(u, 0.07, 0.15)}><Tag x={60} y={700} k={1} text="MOTOR" size={44} /></g>
    </g>
  );
  return (
    <g>
      <Sky l="lamp" id="s8s2" />
      <g transform="translate(540 1160) scale(2.6) translate(-540 -1460)"><Washer x={540} y={1760} t={t} spin={t * 5} spray={1} xray={1} id="s8w2" motor={false} lid={0} /></g>
      <g opacity={0.5}>{Array.from({ length: 10 }).map((_, i) => { const k = (t * 0.05 + rnd(i)) % 1; return <circle key={i} cx={100 + rnd(i + 2) * 880} cy={1700 - k * 1200} r={20 + rnd(i + 5) * 30} fill="none" stroke="#fff" strokeWidth={4} />; })}</g>
      <Tag x={60} y={700} k={kk(u, 0.6, 0.75)} text="HOT SOAPY WATER" size={50} />
    </g>
  );
};
// 9: no scrubbing (brush + red slash) -> pressure gauge needle up -> a gleaming plate, not a chip: FIRST
const S9: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.22, 0.53]);
  if (c === 0) return (
    <g>
      <Sky l="lamp" id="s9s" />
      <Lyr id="s9b" z={2.2} haze={LIGHT.lamp.haze}><Kitchen t={t} id="s9k" /></Lyr>
      <Plate x={540} y={1200} r={300} id="s9p" />
      <g transform={`translate(${540 + Math.sin(t * 1.2) * 120} ${1100 + Math.cos(t * 1.2) * 40}) rotate(-20)`}><rect x={-140} y={-50} width={280} height={70} rx={20} fill="#9A7048" {...O(6)} />{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={-120 + i * 22} y1={20} x2={-124 + i * 22} y2={70} stroke="#D9C9A0" strokeWidth={8} />)}</g>
      <g transform={`translate(540 1150) scale(${popS(t, 0.08 * d)})`}><circle r={330} fill="none" stroke={RED} strokeWidth={40} /><path d="M-233 233 L 233 -233" stroke={RED} strokeWidth={40} /></g>
    </g>);
  if (c === 1) { const v = (u - 0.22) / 0.31, a = lerp(-120, 100, kk(v, 0.1, 0.7)) + Math.sin(t * 2) * 3;
    return (
      <g>
        <Sky l="lamp" id="s9s2" />
        <Lyr id="s9b2" z={2.2} haze={LIGHT.lamp.haze}><g transform="translate(540 1600) scale(2) translate(-540 -1460)"><Washer x={540} y={1760} t={t} spin={t * 5} spray={1} xray={1} id="s9w" motor={false} lid={0} /></g></Lyr>
        <g transform="translate(540 1150)"><circle r={300} fill="#F6EEDB" stroke="#9A7048" strokeWidth={30} /><circle r={316} fill="none" {...O(8)} />
          {Array.from({ length: 11 }).map((_, i) => { const aa = ((-120 + i * 24) * Math.PI) / 180; return <line key={i} x1={Math.sin(aa) * 230} y1={-Math.cos(aa) * 230} x2={Math.sin(aa) * 270} y2={-Math.cos(aa) * 270} stroke={i > 7 ? RED : INK} strokeWidth={10} />; })}
          <T x={0} y={150} size={50} w={900} color={INK}>PRESSURE</T>
          <g transform={`rotate(${a})`}><path d="M-14 0 L 0 -240 L 14 0 Z" fill={RED} {...O(4)} /></g><circle r={26} fill={INK} /></g>
      </g>); }
  const v = (u - 0.53) / 0.47;
  return (
    <g>
      <Sky l="lamp" id="s9s3" />
      <Lyr id="s9b3" z={1.6} haze={LIGHT.lamp.haze}><Shed t={t} id="s9h" /></Lyr>
      <Rays id="s9r" x={540} y={760} angle={0} spread={360} len={900} color="#FFE6A8" op={0.35} n={14} />
      {ST({ t, x: 540, y: 2050, s: 2.0, id: "s9j", kit: MOURN, expr: "starry", fx: ["sparkle"], look: 4, pose: { armR: [132, 28], armL: [-132, -28] } })}
      <Plate x={540} y={720} r={180} id="s9p3" shine={(v * 2) % 1} />
      <Stamp x={540} y={1030} s={popS(t, 0.59 * d) * 0.75} text="FIRST" w={500} />
    </g>
  );
};
// 10: top-down: the patent document slides in, the stamp slams PATENTED, push in on the seal
const S10: ShotFn = ({ t, d }) => {
  const u = t / d, slide = kk(u, 0, 0.25), st = u > 0.62;
  const Stamper = ({ y }: { y: number }) => <g transform={`translate(760 ${y})`}><rect x={-60} y={-260} width={120} height={180} rx={20} fill="#7A5236" {...O(6)} /><rect x={-110} y={-80} width={220} height={80} rx={10} fill="#3A2A20" {...O(6)} /></g>;
  return (
    <g>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#5A3E2A" />{Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M-200 ${i * 200 + 40} Q 540 ${i * 200 + 80} 1300 ${i * 200 + 20}`} stroke="#4A3220" strokeWidth={6} fill="none" />)}
      <g transform={`translate(${lerp(-700, 0, slide)} 0) rotate(${lerp(-20, -3, slide)} 540 1100)`}>
        <Doc x={540} y={1100} w={760} h={1060}>
          <T x={0} y={-430} size={34} w={800} color={INK}>UNITED STATES PATENT OFFICE</T>
          <T x={0} y={-370} size={28} w={700} color={INK}>J. G. COCHRAN, OF SHELBYVILLE, ILLINOIS</T>
          <T x={0} y={-310} size={42} w={900} color={INK}>DISH WASHING MACHINE</T>
          <T x={0} y={-258} size={28} w={700} color={INK}>No. 355,139 · 1886</T>
          <path d="M-330 -230 H 330" stroke={INK} strokeWidth={3} />
          <g transform="translate(0 160) scale(0.62)" opacity={0.75}><Washer x={60} y={300} t={t} spin={20} xray={1} id="s10w" /></g>
        </Doc>
      </g>
      {st && <g transform={`translate(760 1440) scale(${popS(t, 0.62 * d)}) rotate(-12)`}><circle r={150} fill="none" stroke={RED} strokeWidth={14} /><circle r={124} fill="none" stroke={RED} strokeWidth={5} /><T x={0} y={14} size={46} w={900} color={RED}>PATENTED</T><T x={0} y={70} size={34} w={900} color={RED}>1886</T></g>}
      <Stamper y={st ? lerp(1440, 700, kk(u, 0.66, 0.85)) : lerp(600, 1440, kk(u, 0.45, 0.62))} />
    </g>
  );
};
// 11: 1893: crane pull-back from her face to the whole World's Fair (Ferris wheel, White City, crowds) -> 9 machines + PRIZE
const S11: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.34]);
  if (c === 0) return (
    <g>
      <Sky l="day" id="s11s" />
      <Lyr id="s11c" z={1.6} haze={LIGHT.day.haze}><City t={t} /></Lyr>
      <Lyr id="s11cr" z={0.8} haze={LIGHT.day.haze}><Crowd y={1420} t={t} n={22} s={0.9} /></Lyr>
      <rect x={-200} y={1480} width={1500} height={700} fill="#D9CBA8" />
      <Crowd y={1900} t={t} n={10} s={1.6} seed={9} />
      {ST({ t, x: 540, y: 1780, s: 1.3, id: "s11j", expr: "starry", look: 0, pose: { armR: [150, 20], armL: [-150, -20] } })}
      <Tag x={60} y={260} k={kk(u, 0.25, 0.45)} text="CHICAGO WORLD'S FAIR · 1893" size={40} />
    </g>
  );
  const v = (u - 0.34) / 0.66, n = Math.min(9, Math.floor(kk(v, 0, 0.55) * 9.99));
  return (
    <g>
      <Sky l="day" id="s11s2" />
      <Lyr id="s11b" z={1.8} haze={LIGHT.day.haze}><rect x={-200} y={-200} width={1500} height={2400} fill="#EFE6D2" />{Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-100 + i * 240} y={200} width={60} height={1200} fill="#E2D6BC" />)}
        <path d="M-200 200 H 1300" stroke={RED} strokeWidth={30} strokeDasharray="60 30" /><Crowd y={1250} t={t} n={14} s={0.8} seed={4} /></Lyr>
      {Array.from({ length: 9 }).map((_, i) => { const row = Math.floor(i / 3), col = i % 3, s = 0.38 + row * 0.08, x = 200 + col * 340, y = 1150 + row * 260;
        return <g key={i} opacity={i < n ? 1 : 0.25}><Washer x={x} y={y} s={s} t={t} spin={i < n ? t * 5 : 0} id={`s11w${i}`} steam={i < n ? 1 : 0} motor={false} />
          {i < n && <T x={x + 240 * s} y={y - 560 * s} size={44} w={900} color={RED} outline>{`${i + 1}`}</T>}</g>; })}
      {ST({ t, x: 540, y: 2060, s: 1.6, id: "s11j2", expr: u > 0.8 ? "laugh" : "happy", look: 0, pose: u > 0.8 ? { armR: [132, 28], armL: [-132, -28] } : {} })}
      <Rosette x={540} y={1140 - 60 * ez(cl((u - 0.84) / 0.1))} s={popS(t, 0.84 * d) * 1.3} />
    </g>
  );
};
// 12: hotel kitchen: chef with a tower of plates, ORDER telegrams fly in -> a home: the hot water gauge falls to EMPTY: NOT YET
const S12: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.38]);
  if (c === 0) { const v = u / 0.38; return (
    <g>
      <Sky l="interior" id="s12s" />
      <Lyr id="s12b" z={1.4} haze={LIGHT.interior.haze}><Kitchen t={t} id="s12k" /></Lyr>
      <Tag x={80} y={260} k={kk(v, 0, 0.2)} text="HOTELS · RESTAURANTS" size={44} />
      <Washer x={760} y={1800} s={0.95} t={t} spin={t * 6} id="s12w" steam={1} />
      {ST({ t, x: 260, y: 1880, s: 1.55, id: "s12c", kit: CHEF, expr: "laugh", look: 6, pose: { armR: [132, 28], armL: [-132, -28] } })}
      <PlateStack x={260} y={1180 - 20 * Math.sin(t * 0.2)} n={16} s={0.8} wob={1} t={t} />
      {Array.from({ length: 5 }).map((_, i) => { const k = cl(v * 1.6 - i * 0.18); return k > 0 ? <g key={i} transform={`translate(${lerp(1300, 380 + i * 140, ez(k))} ${lerp(300, 640 + (i % 2) * 120, ez(k))}) rotate(${-10 + i * 6})`}>
        <rect x={-110} y={-70} width={220} height={140} fill="#F6EEDB" {...O(4)} /><T x={0} y={-10} size={36} w={900} color={RED}>ORDER</T><path d="M-80 30 H 80 M -80 50 H 40" stroke={INK} strokeWidth={4} opacity={0.4} /></g> : null; })}
    </g>); }
  const v = (u - 0.38) / 0.62, empty = kk(v, 0.55, 0.75);
  return (
    <g>
      <Sky l="interior" id="s12s2" />
      <Lyr id="s12b2" z={1.4} haze={LIGHT.interior.haze}><rect x={-200} y={-200} width={1500} height={2400} fill="#D9C8A8" /><rect x={-200} y={1300} width={1500} height={900} fill="#8A6A48" />
        <rect x={600} y={400} width={300} height={360} fill="#BFD4EA" {...O(8)} /><path d="M750 400 V 760 M 600 580 H 900" stroke={INK} strokeWidth={10} /></Lyr>
      <g transform="translate(200 1420)"><rect x={-110} y={-640} width={220} height={640} rx={100} fill="#9EA4A8" {...O(7)} /><T x={0} y={-530} size={34} w={900} color={INK}>HOT</T><T x={0} y={-490} size={34} w={900} color={INK}>WATER</T>
        <g transform="translate(0 -320)"><circle r={80} fill="#F6EEDB" {...O(6)} /><g transform={`rotate(${lerp(60, -70, empty)})`}><path d="M-8 0 L 0 -64 L 8 0 Z" fill={RED} /></g><T x={-46} y={50} size={22} w={900} color={RED}>E</T><T x={46} y={50} size={22} w={900} color={INK}>F</T></g></g>
      <Washer x={760} y={1820} s={0.8} t={t} spin={0} id="s12w2" motor={false} />
      {ST({ t, x: 460, y: 1900, s: 1.5, id: "s12h", kit: HOUSEWIFE, expr: empty > 0.5 ? "sad" : "worried", look: 8, pose: { armR: [100, 50] }, hold: <Kettle x={30} y={60} s={0.7} /> })}
      <Stamp x={700} y={1000} s={popS(t, 0.49 * d) * 0.7} text="NOT YET" w={560} />
    </g>
  );
};
// 13: sepia portrait 1839-1913 with flowers -> the factory sign repaints itself into KITCHENAID
const S13: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.48]);
  if (c === 0) return (
    <g>
      <Sky l="sepia" id="s13s" />
      <rect x={-200} y={-200} width={1500} height={2400} fill="#6A5240" />
      <g transform="translate(540 1050)"><rect x={-300} y={-400} width={600} height={760} rx={300} fill={GOLD} {...O(10)} /><rect x={-260} y={-360} width={520} height={680} rx={260} fill="#D9BE92" />
        <defs><clipPath id="s13c"><rect x={-260} y={-360} width={520} height={680} rx={260} /></clipPath></defs>
        <g clipPath="url(#s13c)"><rect x={-260} y={-360} width={520} height={680} fill="#C9AE84" />{ST({ t: 0, x: 0, y: 790, s: 2.5, id: "s13j", expr: "smug", look: 0, shadow: false })}</g>
        <rect x={-190} y={300} width={380} height={80} fill="#3A2A20" {...O(5)} /><T x={0} y={354} size={42} w={800} color="#F6E7B8">1839 – 1913</T></g>
      <g transform="translate(540 1640)">{Array.from({ length: 7 }).map((_, i) => { const fx = -240 + i * 80, fy = Math.sin(i * 1.3) * 24, col = [RED, "#F2C94C", "#F6EEDB", "#E58A8A"][i % 4];
          return <g key={i}><path d={`M${fx} ${fy + 20} Q ${fx + 10} ${fy + 120} ${fx - 20} ${fy + 200}`} stroke="#5E7A3E" strokeWidth={10} fill="none" />
            {Array.from({ length: 6 }).map((_, k) => <ellipse key={k} cx={fx} cy={fy - 24} rx={16} ry={28} fill={col} transform={`rotate(${k * 60} ${fx} ${fy})`} {...O(3)} />)}<circle cx={fx} cy={fy} r={14} fill="#E2B33C" {...O(3)} /></g>; })}</g>
    </g>
  );
  const v = (u - 0.48) / 0.52, w = kk(v, 0.48, 0.62);
  return (
    <g>
      <Sky l="sepia" id="s13s2" />
      <rect x={-200} y={-200} width={1500} height={2400} fill="#B89A72" />{Array.from({ length: 30 }).map((_, i) => <rect key={i} x={-200 + (i % 6) * 260} y={300 + Math.floor(i / 6) * 260} width={250} height={250} fill="#A8865E" {...O(3)} />)}
      <g transform="translate(540 900)"><rect x={-480} y={-160} width={960} height={320} fill="#2A2420" {...O(8)} />
        <g opacity={1 - w}><T x={0} y={-20} size={64} w={900} color="#F6E7B8">GARIS-COCHRAN</T><T x={0} y={60} size={48} w={800} color="#F6E7B8">MFG. CO.</T></g>
        <g opacity={w}><T x={0} y={36} size={112} w={900} color="#F6E7B8" outline>KITCHENAID</T></g></g>
      {ST({ t, x: 540, y: 1960, s: 1.5, id: "s13p", kit: BUTTERS, expr: "happy", look: 0, pose: { armR: [140, -16] }, hold: <g><rect x={-10} y={-200} width={20} height={200} fill="#7A5236" {...O(4)} /><rect x={-40} y={-260} width={80} height={60} rx={10} fill="#F6EEDB" {...O(4)} /></g> })}
    </g>
  );
};
// 14: 1950s kitchen: mom loads the dishwasher while the kid cheers -> drone pull-back: the whole town lights up
const S14: ShotFn = ({ t, d }) => {
  const u = t / d, c = cutOf(u, [0.56]);
  if (c === 0) { const v = u / 0.56; return (
    <g>
      <Sky l="day" id="s14s" />
      <Lyr id="s14b" z={1.2} haze={LIGHT.day.haze}><Kitchen50 t={t} id="s14k" /></Lyr>
      <DW50 x={620} y={1800} s={1.3} />
      {ST({ t, x: 300, y: 1880, s: 1.6, id: "s14m", kit: MOM50, expr: "happy", look: 6, pose: { lean: 10, armR: [120, 30] }, hold: <Plate x={40} y={0} r={60} tilt={0.5} id="s14p" /> })}
      {ST({ t, x: 920, y: 1900, s: 1.2, id: "s14k2", kit: KID50, flip: true, expr: "laugh", look: 6, pose: { armR: [132, 28], armL: [-132, -28] } })}
      <Tag x={60} y={260} k={kk(v, 0.05, 0.3)} text="1950s" size={56} />
    </g>); }
  const v = (u - 0.56) / 0.44;
  return (
    <g>
      <Sky l="sunset" id="s14s2" />
      <rect x={-200} y={1000} width={1500} height={1300} fill="#5A6A4A" />
      {Array.from({ length: 48 }).map((_, i) => { const r = Math.floor(i / 8), col = i % 8, s = 0.45 + r * 0.14, x = -60 + col * 170 + (r % 2) * 85, y = 1080 + r * r * 28 + r * 90;
        return <House key={i} x={x} y={y} s={s} on={kk(v, 0.1 + rnd(i) * 0.5, 0.2 + rnd(i) * 0.5)} c={["#E9DCC6", "#C9D8E2", "#F2D7B8", "#D8E2C9"][i % 4]} />; })}
      <g opacity={kk(v, 0.25, 0.38)}><T x={540} y={880} size={130} w={900} color="#F6EEDB" outline>MILLIONS</T></g>
    </g>
  );
};
// 15: modern kitchen, open dishwasher with the same blue-and-gold china; slow push into one plate, then a blurred zoom that
// lands on shot 1's first frame (the plate in the maid's hands): "...exists because / her servants kept chipping her china."
const S15: ShotFn = ({ t, d }) => {
  const u = t / d, m = kk(u, 0.1, 0.62);
  const px = 490, py = 930;
  const z = lerp(1, 1.3, kk(u, 0, 0.6)) + 3.2 * Math.pow(cl((u - 0.6) / 0.2), 2);
  const bW = 14 * kk(u, 0.62, 0.78), show = kk(u, 0.7, 0.8), bE = 14 * (1 - kk(u, 0.72, 0.86));
  const sE = u < 0.84 ? lerp(0.45, 0.96, ez((u - 0.7) / 0.14)) : lerp(0.96, 1, (u - 0.84) / 0.16);
  return (
    <g>
      <defs><filter id="s15zw" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={bW} /></filter>
        <filter id="s15ze" filterUnits="userSpaceOnUse" x={-200} y={-200} width={SW + 400} height={SH + 400}><feGaussianBlur stdDeviation={bE} /></filter></defs>
      {show < 1 && <g filter={bW > 0.3 ? "url(#s15zw)" : undefined}>
        <g transform={`translate(${lerp(540, 560, m)} ${lerp(960, 1100, m)}) scale(${z}) translate(${-lerp(540, px, m)} ${-lerp(960, py, m)})`}>
          <Sky l="interior" id="s15s" />
          <Lyr id="s15b" z={1.4} haze={LIGHT.interior.haze}><rect x={-300} y={-300} width={1700} height={2600} fill="#E9E6DF" /><rect x={-300} y={300} width={1700} height={420} fill="#5C6B73" {...O(6)} />
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-100 + i * 300} y1={300} x2={-100 + i * 300} y2={720} stroke={INK} strokeWidth={5} />)}<rect x={-300} y={1340} width={1700} height={60} fill="#D9D4CA" {...O(5)} />
            <rect x={-300} y={1400} width={1700} height={900} fill="#5C6B73" /></Lyr>
          <DWModern x={540} y={1400} id="s15d" />
          {ST({ t, x: 1010, y: 2000, s: 1.4, id: "s15k", kit: KID50, flip: true, expr: "calm", look: 6, pose: { armR: [60, 40] } })}
        </g>
      </g>}
      {show > 0 && <g opacity={show} filter={bE > 0.3 ? "url(#s15ze)" : undefined}><g transform={`translate(560 1100) scale(${sE}) translate(-560 -1100)`}><S1 t={0} d={d} /></g></g>}
    </g>
  );
};

// ---------- debug: character lineup (not part of the video; index 15) ----------
const LINEUP: ShotFn = ({ t, d }) => {
  const u = t / d;
  const row1: [Kit, string][] = [[JOSIE, "happy"], [WILLIAM, "calm"], [BUTTERS, "determined"], [MAID, "worried"]];
  const row2: [Kit, string][] = [[BUTLER, "smug"], [CHEF, "laugh"], [GENT, "shocked"], [LADY, "starry"]];
  const poses: Partial<Pose>[] = u < 0.3 ? [{}, {}, {}, {}] : u < 0.6 ? [walkP(t), walkP(t + 4), walkP(t + 8), walkP(t + 2)] : [{ lean: 16, tilt: -4, hipY: -14, armL: [-52, 80], armR: [62, 72], legL: [-32, -82], legR: [58, -72] }, { lean: -6, tilt: -9, hipY: 46, armL: [-122, -38], armR: [124, 36], legL: [-22, -42], legR: [30, -52] }, { lean: 3, tilt: 7, armL: [-38, 100], armR: [28, 78], legL: [-9, 4], legR: [11, -5] }, { lean: 2, tilt: 12, armL: [-20, 120], armR: [20, 150] }];
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill="#E9E2D2" />
      {row1.map(([k, e], i) => <g key={i}>{ST({ kit: k, t, x: 150 + i * 260, y: 860, s: 1.25, id: `la${i}`, expr: e, pose: poses[i] })}</g>)}
      {row2.map(([k, e], i) => <g key={i}>{ST({ kit: k, t, x: 150 + i * 260, y: 1740, s: 1.25, id: `lb${i}`, expr: e, pose: poses[i] })}</g>)}
    </g>
  );
};

export const COCHRANE_SHOTS: { fn: ShotFn; light?: Light }[] = [
  { fn: S1, light: "interior" }, { fn: S2, light: "interior" }, { fn: S3, light: "lamp" }, { fn: S4, light: "lamp" }, { fn: S5, light: "sunset" },
  { fn: S6, light: "lamp" }, { fn: S7, light: "lamp" }, { fn: S8, light: "lamp" }, { fn: S9, light: "lamp" }, { fn: S10, light: "interior" },
  { fn: S11, light: "day" }, { fn: S12, light: "interior" }, { fn: S13, light: "sepia" }, { fn: S14, light: "day" }, { fn: S15, light: "interior" },
  { fn: LINEUP },
];
// camera per beat (fractions of the beat; re-synced to the voice after recording). Pull-backs (zoom > 1 -> 1) reveal; pushes land on faces.
export const COCHRANE_CAMS: Cam[] = [
  { f0: [540, 960], z0: 1, z1: 1, kf: [[0, 540, 960, 1], [0.2, 640, 960, 1.12], [0.33, 600, 1000, 1.2], [0.331, 560, 1150, 1.0], [0.5, 560, 1150, 1.18], [0.501, 520, 1300, 1.6], [1, 540, 1250, 1.0]],
    punch: [0.2, 0.75], shakeU: [0.2, 0.27], foc: [[0, 0], [1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 400, 1.7], [0.25, 540, 1200, 1.15], [0.72, 540, 1200, 1.0], [0.721, 400, 1400, 1.0], [1, 400, 1400, 1.15]], foc: [[0, 0], [0.72, 0], [0.8, 0], [0.92, 1.6]], punch: [0.31] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 640, 1500, 1.0], [0.22, 640, 1450, 1.12], [0.42, 640, 1450, 1.12], [0.421, 860, 1150, 1.0], [1, 860, 1150, 1.25]], punch: [0.22, 0.72], shakeU: [0.22, 0.28] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 600, 1100, 1.0], [0.42, 600, 1100, 1.0], [0.421, 720, 1450, 1.25], [0.62, 720, 1450, 1.25], [0.9, 720, 400, 1.0], [1, 720, 500, 1.0]], punch: [0.1, 0.35] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1200, 1.0], [0.35, 600, 1100, 1.1], [0.351, 300, 1500, 1.1], [1, 700, 1400, 1.0]], punch: [0.22] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 700, 1300, 1.0], [0.5, 600, 1250, 1.08], [0.501, 540, 1400, 1.0], [1, 300, 1250, 1.3]], punch: [0.36], foc: [[0, 0], [1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 330, 1100, 1.35], [0.44, 330, 1100, 1.1], [0.441, 560, 1300, 1.9], [1, 560, 1300, 1.0]], punch: [0.2] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1300, 1.0], [0.3, 600, 1350, 1.15], [0.53, 600, 1350, 1.2], [0.531, 540, 1160, 1.0], [1, 540, 1160, 1.15]], punch: [0.07] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1200, 1.0], [0.22, 540, 1200, 1.08], [0.221, 540, 1150, 1.0], [0.53, 540, 1150, 1.12], [0.531, 540, 900, 1.0], [1, 540, 900, 1.12]], punch: [0.08, 0.34, 0.6] },
  { f0: [540, 960], z0: 1, z1: 1, kf: [[0, 540, 1000, 1.0], [0.6, 540, 1100, 1.05], [1, 760, 1440, 1.6]], punch: [0.14, 0.62], shakeU: [0.62, 0.68] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1050, 3.0], [0.3, 540, 1500, 1.0], [0.34, 540, 1500, 1.0], [0.341, 540, 1300, 1.0], [0.5, 540, 1300, 1.0], [1, 540, 1250, 1.2]], punch: [0.02, 0.85] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 400, 1300, 1.0], [0.38, 400, 1200, 1.1], [0.381, 540, 1300, 1.0], [1, 560, 1300, 1.12]], punch: [0.49, 0.82] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 1050, 1.3], [0.48, 540, 1050, 1.0], [0.481, 540, 900, 1.25], [1, 540, 1000, 1.0]], punch: [0.18, 0.8] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 500, 1500, 1.0], [0.56, 600, 1450, 1.15], [0.561, 540, 1300, 2.2], [1, 540, 1300, 1.0]], punch: [0.07, 0.68] },
  { f0: [540, 960], z0: 1, z1: 1, whip: true, kf: [[0, 540, 960, 1.0], [1, 540, 960, 1.0]], foc: [[0, 0], [1, 0]] },
  { f0: [540, 960], z0: 1, z1: 1 },
];
export const COCHRANE_KEYS: string[][] = [
  ["servants", "chipping", "china", "invented", "dishwasher"], ["1880s", "josephine", "cochrane", "dinner", "parties", "heirloom"], ["every", "another", "plate", "chipped"],
  ["1883", "husband", "dies", "pile", "debt"], ["sold", "china", "instead", "shed"], ["young", "mechanic", "george", "butters", "plate", "cup", "saucer"],
  ["wire", "slot", "wheel", "copper", "boiler"], ["motor", "spins", "hot", "soapy", "water"], ["no", "scrubbing", "water", "pressure", "first"], ["1886", "patent"],
  ["1893", "chicago", "world's", "fair", "nine", "prize"], ["hotels", "restaurants", "ordering", "homes", "not", "yet", "hot", "water"], ["1913", "kitchenaid"],
  ["1950s", "homes", "millions"], ["every", "single", "one", "because", "her"],
];
export { SH };
