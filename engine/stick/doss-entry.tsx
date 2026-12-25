// Short #28 Doss: quick bundle for storyboard stills before the voice exists. DossBoard frame n = beat at[n][0] at position at[n][1] (0..1)
// of its estimated length, through its camera, with the spoken line written across the top so the owner can read the board.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, Sequence, useCurrentFrame } from "remotion";
import { fontFamily } from "../shipguy/scenes";
import { DOSS_D, DOSS_LINES } from "./doss-ink";
import { calcStickShort, StickBeat, StickShort } from "./ShortVideo";
type P = { at: [number, number][] };
const Board: React.FC<P> = ({ at }) => { const f = useCurrentFrame(), [i, u] = at[f], d = DOSS_D[i];
  return <AbsoluteFill><StickBeat slug="doss" i={i} t={Math.min(d - 0.5, u * d)} d={d} />
    <AbsoluteFill><svg width={1080} height={1920} viewBox="0 0 1080 1920"><rect x={30} y={60} width={1020} height={190} rx={26} fill="#141A24" opacity={0.82} />
      <text x={60} y={118} fontFamily={fontFamily} fontWeight={700} fontSize={36} fill="#FFD23E">{`${i + 1}.`}</text>
      {wrap(DOSS_LINES[i], 46).map((l, k) => <text key={k} x={120} y={118 + k * 50} fontFamily={fontFamily} fontWeight={700} fontSize={38} fill="#fff">{l}</text>)}</svg></AbsoluteFill></AbsoluteFill>; };
const wrap = (s: string, n: number) => { const out: string[] = []; let cur = ""; s.split(" ").forEach((w) => { if ((cur + " " + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }); if (cur) out.push(cur); return out; };
// with the voice (2026-12-25): DossShort = the real video; DossTimed = stills of real video frames (beat, position 0..1)
type T = { slug: string; at: [number, number][]; beats?: { from: number; dur: number }[] };
const Timed: React.FC<T> = (p) => { const f = useCurrentFrame(), [i, u] = p.at[f], b = p.beats![i]; return <Sequence key={f} layout="none" from={f - Math.min(b.from + b.dur - 1, Math.round(b.from + b.dur * u))}><StickShort {...(p as any)} /></Sequence>; };
registerRoot(() => <><Composition id="DossShort" component={StickShort as any} durationInFrames={300} fps={60} width={1080} height={1920} defaultProps={{ slug: "doss" } as any} calculateMetadata={calcStickShort as any} />
  <Composition id="DossTimed" component={Timed as any} durationInFrames={1} fps={60} width={1080} height={1920} defaultProps={{ slug: "doss", at: [[0, 0]] } as any} calculateMetadata={async (a: any) => ({ ...(await (calcStickShort as any)(a)), durationInFrames: a.props.at.length })} />
  <Composition id="DossBoard" component={Board as any} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ at: [[0, 0]] } as any} calculateMetadata={async (a: any) => ({ durationInFrames: a.props.at.length })} /></>);
