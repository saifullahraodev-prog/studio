// The two casts in real clothes (rig v17). Period / job typical clothing, not copies of photos. Red is kept for the noise meter (Kingfisher) and
// the counter (Sully), so nobody here wears red.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fontFamily } from "../shipguy/scenes";
import type { InkExpr, InkGrip, InkKit, InkPose } from "./ink";
import { Ink, INKC, inkStand } from "./ink";

const K = (k: InkKit): InkKit => ({ scarf: null, ...k });
// Kingfisher, Japan, 1990s
export const NAKATSU_WORK = K({ hair: "side", glasses: true, wear: { style: "work", c: "#8FB3CC", inner: "#FBFAF5", tie: "#24406E", pants: "#3A4356", shoe: "#26262B", pens: true, badge: true } });
export const NAKATSU_BIRDS = K({ hair: "side", glasses: true, wear: { style: "vest", c: "#C4AC6C", sleeve: "#F4F1E6", check: "#4E8A6B", pants: "#6B7048", boots: "#7A5434", hat: "bucket", hatC: "#CDB87C", strap: true } });
export const BOSS = K({ hair: "side", hairC: "#B9B6AE", glasses: true, wear: { style: "suit", c: "#3E4C6B", inner: "#FBFAF5", tie: "#D9A62E", pants: "#3E4C6B", shoe: "#26262B" } });
export const LAB_ENGINEER = K({ hair: "side", hairC: "#3B2A20", wear: { style: "lab", c: "#FFFFFF", inner: "#CFE3F2", tie: "#2E8B7A", pants: "#5B6474", shoe: "#4A3728", pens: true } });
export const GRANNY = K({ hair: "bun", hairC: "#B4B0A8", wear: { style: "kappogi", c: "#FFFFFF", inner: "#4A6A9E", skirt: "#4A6A9E", shoe: "#8A6A4A", hat: "kerchief" } });
export const FARMER = K({ hair: "none", wear: { style: "shirt", c: "#7FB2D6", check: "#3E6FA6", belt: "#6B4A2E", pants: "#6A7350", boots: "#2F3A35", towel: "#FFFFFF", hat: "straw" } });
// Sully, New York, January 2009
export const CAPTAIN = K({ hair: "none", stache: true, hairC: "#D8D5CE", wear: { hat: "pilot", style: "uniform", c: "#22335A", pants: "#22335A", stripes: 4, wings: true, shoe: "#1E1E22" } });
export const COPILOT = K({ hair: "side", hairC: "#6A4A30", wear: { style: "shirt", c: "#FFFFFF", tie: "#22335A", belt: "#26262B", pants: "#22335A", shoe: "#1E1E22", badge: true } });
export const ATTENDANT = K({ hair: "bun", hairC: "#7A4A2A", wear: { style: "suit", c: "#2D4A86", inner: "#FFFFFF", skirt: "#2D4A86", scarfC: "#F2B632", shoe: "#1E1E22" } });
export const PASSENGER_COAT = K({ hair: "side", hairC: "#2A211B", skin: "#9A6A48", wear: { style: "coat", c: "#C79A5B", inner: "#F4F1E8", tie: "#3E5F8F", pants: "#3C4250", shoe: "#4A3728" } });
export const PASSENGER_LIFE = K({ hair: "none", wear: { style: "puffer", c: "#3F9A8C", pants: "#4A6FA5", shoe: "#E8E4DA", hat: "beanie", hatC: "#E9803A", life: true } });
export const FERRYMAN = K({ hair: "none", stache: true, hairC: "#6A4A30", wear: { style: "hivis", c: "#C8E62E", sleeve: "#33415C", inner: "#33415C", pants: "#33415C", boots: "#4A3728", hat: "crewcap" } });

const T: React.FC<{ x: number; y: number; s?: number; c?: string; a?: "start" | "middle"; children: React.ReactNode }> = ({ x, y, s = 24, c = INKC.ink, a = "middle", children }) =>
  <text x={x} y={y} fontFamily={fontFamily} fontWeight={700} fontSize={s} fill={c} textAnchor={a}>{children}</text>;
type Row = [string, string, InkKit, InkExpr, InkPose, InkGrip, InkGrip];
const ROWS: Row[][] = [[
  ["NAKATSU, AT WORK", "company jacket, tie", NAKATSU_WORK, "curious", { armR: [46, 96], armL: [-26, 84] }, "pinch", "fist"],
  ["NAKATSU, BIRDWATCHING", "field vest, bucket hat, boots", NAKATSU_BIRDS, "happy", { armR: [96, 10], armL: [-16, 14] }, "point", "rest"],
  ["THE BOSS", "navy suit", BOSS, "angry", { armR: [84, 40], armL: [-34, 100] }, "point", "fist"],
  ["LAB ENGINEER", "lab coat", LAB_ENGINEER, "aha", { armR: [118, 34], armL: [-20, 20] }, "open", "rest"],
  ["GRANDMOTHER", "kappogi apron, headscarf", GRANNY, "happy", { armR: [40, 84], armL: [18, 60] }, "open", "rest"],
  ["FARMER", "work shirt, towel, rubber boots", FARMER, "calm", { armR: [-14, 14], armL: [-30, 96] }, "rest", "fist"],
], [
  ["THE CAPTAIN", "uniform, four gold stripes", CAPTAIN, "determined", { armR: [44, 70], armL: [-20, 16] }, "open", "rest"],
  ["CO-PILOT", "pilot shirt, tie", COPILOT, "worried", { armR: [40, 98], armL: [-28, 60] }, "pinch", "rest"],
  ["FLIGHT ATTENDANT", "skirt suit, neck scarf", ATTENDANT, "scared", { armR: [104, 40], armL: [-104, -30] }, "open", "open"],
  ["PASSENGER", "winter overcoat", PASSENGER_COAT, "shocked", { armR: [62, 86], armL: [-24, 30] }, "open", "rest"],
  ["PASSENGER, RESCUED", "puffer jacket, life vest", PASSENGER_LIFE, "laugh", { armR: [112, 38], armL: [-112, -34] }, "open", "open"],
  ["FERRY CREW", "hi-vis vest, cap", FERRYMAN, "happy", { armR: [72, 20], armL: [-16, 12] }, "thumb", "rest"],
]];
export const InkWardrobe: React.FC = () => <AbsoluteFill><svg width="100%" height="100%" viewBox="0 0 1920 1080">
  <defs><linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DFF3FF" /><stop offset="1" stopColor="#FFF8E6" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#wa)" />
  {ROWS.map((row, j) => { const gy = j ? 994 : 474; return <g key={j}><rect x={0} y={gy - 8} width={1920} height={14} fill={j ? "#9CC9E2" : "#A9D68A"} />
    {row.map(([n, d, k, e, p, gr, gl], i) => { const x = 165 + i * 318; return <g key={n}><Ink id={`w${j}${i}`} x={x} y={gy} s={1.0} t={i * 11 + j * 5} kit={k} pose={inkStand(i * 11, i, p)} face={e} gripR={gr} gripL={gl} /><T x={x} y={gy + 34} s={21}>{n}</T><T x={x} y={gy + 58} s={17} c="#5F5A52">{d}</T></g>; })}</g>; })}
</svg></AbsoluteFill>;
