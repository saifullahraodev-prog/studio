// Grampsake Short #1, the full video: 18 shots on the music grid (beat.ts), 1080x1920, 60 fps, SFX + tick track.
// The song (ELECTROSOULS) is added by the owner in YouTube's Shorts editor from 0:05.7; it is not in this render.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { DUR_S, FPS, STARTS, TOTAL_S } from "./beat";
import { ShotSvg } from "./watch";
export const GS_FRAMES = Math.round(TOTAL_S * FPS);
const Shot: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = DUR_S[i] * FPS;
  // loop: the last 0.45 s of the end shot dissolve into frame 0 of shot 1
  const loop = i === 17 ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><ShotSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><ShotSvg i={0} t={0} d={DUR_S[0] * FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {STARTS.map((s, i) => { const a = Math.round(s * FPS), b = Math.round((s + DUR_S[i]) * FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/watch/sfx.wav")} />}
</AbsoluteFill>;

// Grampsake Short #2 "The lake kept his skate": 17 shots on skate-beat.ts; song added by the owner in YouTube from 0:15.1.
import * as SKB from "./skate-beat";
import { SkateSvg } from "./skate";
export const GS2_FRAMES = Math.round(SKB.TOTAL_S * SKB.FPS);
const Shot2: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = SKB.DUR_S[i] * SKB.FPS, last = SKB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><SkateSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><SkateSvg i={0} t={0} d={SKB.DUR_S[0] * SKB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort2: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {SKB.STARTS.map((s, i) => { const a = Math.round(s * SKB.FPS), b = Math.round((s + SKB.DUR_S[i]) * SKB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot2 i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/skate/sfx.wav")} />}
</AbsoluteFill>;

// Grampsake Short #3 "He sent 99 paper planes": 33 shots on plane-beat.ts; song added by the owner in YouTube from 0:15.1.
import * as PLB from "./plane-beat";
import { PlaneSvg } from "./plane";
export const GS3_FRAMES = Math.round(PLB.TOTAL_S * PLB.FPS);
const Shot3: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = PLB.DUR_S[i] * PLB.FPS, last = PLB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><PlaneSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><PlaneSvg i={0} t={0} d={PLB.DUR_S[0] * PLB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort3: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {PLB.STARTS.map((s, i) => { const a = Math.round(s * PLB.FPS), b = Math.round((s + PLB.DUR_S[i]) * PLB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot3 i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/plane/sfx.wav")} />}
</AbsoluteFill>;

// Grampsake Short #4 "Two Sandwiches": 30 shots on lunch-beat.ts; song added by the owner in YouTube from 0:15.1.
import * as LUB from "./lunch-beat";
import { LunchSvg } from "./lunch";
export const GS4_FRAMES = Math.round(LUB.TOTAL_S * LUB.FPS);
const Shot4: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = LUB.DUR_S[i] * LUB.FPS, last = LUB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><LunchSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><LunchSvg i={0} t={0} d={LUB.DUR_S[0] * LUB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort4: React.FC<{ song?: boolean }> = ({ song = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {LUB.STARTS.map((s, i) => { const a = Math.round(s * LUB.FPS), b = Math.round((s + LUB.DUR_S[i]) * LUB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot4 i={i} /></Sequence>; })}
  <Audio src={staticFile(song ? "grampsake/lunch/mix.wav" : "grampsake/lunch/mix-sfx.wav")} />
</AbsoluteFill>;

// Grampsake Short #5 "The Harmonica": 31 shots on harmonica-beat.ts; the owner's song PULSE is baked into mix.wav (0:00-0:53.64).
import * as HAB from "./harmonica-beat";
import { HarmSvg } from "./harmonica";
export const GS5_FRAMES = Math.round(HAB.TOTAL_S * HAB.FPS);
const Shot5: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = HAB.DUR_S[i] * HAB.FPS, last = HAB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><HarmSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><HarmSvg i={0} t={0} d={HAB.DUR_S[0] * HAB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort5: React.FC<{ sfx?: boolean }> = ({ sfx = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {HAB.STARTS.map((s, i) => { const a = Math.round(s * HAB.FPS), b = Math.round((s + HAB.DUR_S[i]) * HAB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot5 i={i} /></Sequence>; })}
  {sfx && <Audio src={staticFile("grampsake/harmonica/mix.wav")} />}
</AbsoluteFill>;

// Grampsake Short #6 "The Luggage Tag": 29 shots on tag-beat.ts. mix.wav = song "Amour plastique" 1:43.5 baked in + effects;
// mix-sfx.wav = effects only (for adding the song in the Shorts editor instead).
import * as TGB from "./tag-beat";
import { TagSvg } from "./tag";
export const GS6_FRAMES = Math.round(TGB.TOTAL_S * TGB.FPS);
const Shot6: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = TGB.DUR_S[i] * TGB.FPS, last = TGB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><TagSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><TagSvg i={0} t={0} d={TGB.DUR_S[0] * TGB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort6: React.FC<{ song?: boolean }> = ({ song = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {TGB.STARTS.map((s, i) => { const a = Math.round(s * TGB.FPS), b = Math.round((s + TGB.DUR_S[i]) * TGB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot6 i={i} /></Sequence>; })}
  <Audio src={staticFile(song ? "grampsake/tag/mix.wav" : "grampsake/tag/mix-sfx.wav")} />
</AbsoluteFill>;

// Grampsake Short #7 "The Victory Cup": 26 shots on cup-beat.ts. mix.wav = song "smezir_2 (Slowed)" 0:03.03 baked in (cut to silence on
// the bomb, muffled after) + effects + voices; mix-sfx.wav = effects + voices only (to add the song in the Shorts editor instead).
import * as CPB from "./cup-beat";
import { CupSvg } from "./cup";
export const GS7_FRAMES = Math.round(CPB.TOTAL_S * CPB.FPS);
const Shot7: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = CPB.DUR_S[i] * CPB.FPS, last = CPB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><CupSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><CupSvg i={0} t={0} d={CPB.DUR_S[0] * CPB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort7: React.FC<{ song?: boolean }> = ({ song = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {CPB.STARTS.map((s, i) => { const a = Math.round(s * CPB.FPS), b = Math.round((s + CPB.DUR_S[i]) * CPB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot7 i={i} /></Sequence>; })}
  <Audio src={staticFile(song ? "grampsake/cup/mix.wav" : "grampsake/cup/mix-sfx.wav")} />
</AbsoluteFill>;

// Grampsake Short #8 "The Tin Knight": 21 shots on knight-beat.ts. mix.wav = song "X-COOL!" 0:20.2 baked in + effects + voices;
// mix-sfx.wav = effects + voices only.
import * as KNB from "./knight-beat";
import { KnightSvg } from "./knight";
export const GS8_FRAMES = Math.round(KNB.TOTAL_S * KNB.FPS);
const Shot8: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = KNB.DUR_S[i] * KNB.FPS, last = KNB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><KnightSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><KnightSvg i={0} t={0} d={KNB.DUR_S[0] * KNB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort8: React.FC<{ song?: boolean }> = ({ song = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {KNB.STARTS.map((s, i) => { const a = Math.round(s * KNB.FPS), b = Math.round((s + KNB.DUR_S[i]) * KNB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot8 i={i} /></Sequence>; })}
  <Audio src={staticFile(song ? "grampsake/knight/mix.wav" : "grampsake/knight/mix-sfx.wav")} />
</AbsoluteFill>;

// Grampsake Short #9 "The Storm Lantern": 33 shots on lantern-beat.ts. mix.wav = song "MALEMO (Slowed)" cut on bar lines + effects + voices;
// mix-sfx.wav = effects + voices only.
import * as LNB from "./lantern-beat";
import { LanternSvg } from "./lantern";
export const GS9_FRAMES = Math.round(LNB.TOTAL_S * LNB.FPS);
const Shot9: React.FC<{ i: number }> = ({ i }) => { const f = useCurrentFrame(), d = LNB.DUR_S[i] * LNB.FPS, last = LNB.UNITS.length - 1;
  const loop = i === last ? Math.max(0, Math.min(1, (f - (d - 27)) / 27)) : 0;
  return <AbsoluteFill><LanternSvg i={i} t={f} d={d} />{loop > 0 && <AbsoluteFill style={{ opacity: loop }}><LanternSvg i={0} t={0} d={LNB.DUR_S[0] * LNB.FPS} /></AbsoluteFill>}</AbsoluteFill>; };
export const GsShort9: React.FC<{ song?: boolean }> = ({ song = true }) => <AbsoluteFill style={{ background: "#000" }}>
  {LNB.STARTS.map((s, i) => { const a = Math.round(s * LNB.FPS), b = Math.round((s + LNB.DUR_S[i]) * LNB.FPS);
    return <Sequence key={i} from={a} durationInFrames={b - a} layout="none"><Shot9 i={i} /></Sequence>; })}
  <Audio src={staticFile(song ? "grampsake/lantern/mix.wav" : "grampsake/lantern/mix-sfx.wav")} />
</AbsoluteFill>;
