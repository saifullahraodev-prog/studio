// Grampsake storyboard frame: one shot at position u (0..1) with a strip at the bottom: beat number, time in the Short,
// where it sits in the song (bar / build / silence / drop) and the line.
import React from "react";
import { AbsoluteFill } from "remotion";
import { DROP_S, BREAK_S, DUR_S, FPS, STARTS, TRACK_OFFSET } from "./beat";
import { fontFamily, SH } from "./kit";
import { ShotSvg, WATCH_LINES } from "./watch";
const ts = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
export const GsBoard: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = STARTS[i], d = DUR_S[i], part = s0 >= DROP_S ? "DROP" : s0 >= BREAK_S ? "SILENCE" : "BUILD";
  return <AbsoluteFill style={{ background: "#000" }}>
    <ShotSvg i={i} t={u * d * FPS} d={d * FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  bar ${(s0 / 1.875 + 1).toFixed(1)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(s0 + TRACK_OFFSET)} | ${WATCH_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

// Short #2 (ice skate) storyboard frame, same strip
import * as SK from "./skate-beat";
import { SkateSvg, SKATE_LINES } from "./skate";
export const GsBoard2: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = SK.STARTS[i], d = SK.DUR_S[i], part = s0 >= SK.DROP_S ? "DROP" : s0 >= SK.BREAK_S ? "SILENCE" : "BUILD";
  return <AbsoluteFill style={{ background: "#000" }}>
    <SkateSvg i={i} t={u * d * SK.FPS} d={d * SK.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  bar ${(s0 / 1.875 + 1).toFixed(1)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(s0 + SK.TRACK_OFFSET)} | ${SKATE_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { PlaneSvg, PLANE_LINES } from "./plane";
import * as PB from "./plane-beat";
export const GsBoard3: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = PB.STARTS[i], d = PB.DUR_S[i], part = s0 >= PB.DROP_S ? "DROP" : s0 >= PB.BREAK_S ? "QUIET" : "BUILD";
  return <AbsoluteFill style={{ background: "#000" }}>
    <PlaneSvg i={i} t={u * d * PB.FPS} d={d * PB.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  bar ${(s0 / 1.875 + 1).toFixed(1)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(s0 + PB.TRACK_OFFSET)} | ${PLANE_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { LunchSvg, LUNCH_LINES } from "./lunch";
import * as LB from "./lunch-beat";
export const GsBoard4: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = LB.STARTS[i], d = LB.DUR_S[i], part = s0 >= LB.DROP_S ? "DROP" : s0 >= LB.BREAK_S ? "QUIET" : "BUILD";
  return <AbsoluteFill style={{ background: "#000" }}>
    <LunchSvg i={i} t={u * d * LB.FPS} d={d * LB.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  bar ${(s0 / 1.875 + 1).toFixed(1)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(s0 + LB.TRACK_OFFSET)} | ${LUNCH_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { HarmSvg, HARM_LINES } from "./harmonica";
import * as HB5 from "./harmonica-beat";
export const GsBoard5: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = HB5.STARTS[i], d = HB5.DUR_S[i], part = s0 >= HB5.DROP_S - 0.01 ? "DROP" : "RISER";
  return <AbsoluteFill style={{ background: "#000" }}>
    <HarmSvg i={i} t={u * d * HB5.FPS} d={d * HB5.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  bar ${((s0 - HB5.LEAD) / (4 * HB5.BEAT) + 1).toFixed(1)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`PULSE ${ts(s0)} | ${HARM_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { TagSvg, TAG_LINES } from "./tag";
import * as TB6 from "./tag-beat";
export const GsBoard6: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = TB6.STARTS[i], d = TB6.DUR_S[i], part = i >= TB6.LIFT_I ? "LIFT" : i >= TB6.QUIET_I ? "QUIET" : i >= TB6.FILL_I ? "FILL" : i >= TB6.CHORUS_I ? "CHORUS" : "VERSE";
  return <AbsoluteFill style={{ background: "#000" }}>
    <TagSvg i={i} t={u * d * TB6.FPS} d={d * TB6.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(TB6.SONG_AT + s0)} | ${TAG_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { CupSvg, CUP_LINES } from "./cup";
import * as CB7 from "./cup-beat";
export const GsBoard7: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = CB7.STARTS[i], d = CB7.DUR_S[i], part = i >= CB7.BACK_I ? "MUFFLED" : i >= CB7.BOMB_I ? "SILENCE" : i >= CB7.DRONE_I ? "DRONE" : i >= CB7.DROP_I ? "DROP" : "BUILD";
  return <AbsoluteFill style={{ background: "#000" }}>
    <CupSvg i={i} t={u * d * CB7.FPS} d={d * CB7.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(CB7.SONG_AT + s0)} | ${CUP_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { KnightSvg, KNIGHT_LINES } from "./knight";
import * as KB8 from "./knight-beat";
export const GsBoard8: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = KB8.STARTS[i], d = KB8.DUR_S[i], part = KB8.PART(i);
  return <AbsoluteFill style={{ background: "#000" }}>
    <KnightSvg i={i} t={u * d * KB8.FPS} d={d * KB8.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(KB8.SONG_AT + s0)} | ${KNIGHT_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};

import { LanternSvg, LANTERN_LINES } from "./lantern";
import * as LB9 from "./lantern-beat";
export const GsBoard9: React.FC<{ i: number; u: number }> = ({ i, u }) => {
  const s0 = LB9.STARTS[i], d = LB9.DUR_S[i], part = LB9.PART(i);
  return <AbsoluteFill style={{ background: "#000" }}>
    <LanternSvg i={i} t={u * d * LB9.FPS} d={d * LB9.FPS} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={0} y={1790} width={1080} height={130} fill="#0B1528" opacity={0.88} />
      <text x={30} y={1842} fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={SH.amber}>{`${i + 1}.  ${ts(s0)}-${ts(s0 + d)}  ${part}`}</text>
      <text x={30} y={1888} fontFamily={fontFamily} fontWeight={600} fontSize={28} fill="#DDE5F2">{`song ${ts(LB9.songTime(s0 / LB9.BEAT))} | ${LANTERN_LINES[i]}`}</text>
    </svg></AbsoluteFill>;
};
