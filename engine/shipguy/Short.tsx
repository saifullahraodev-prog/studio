// The Ship Guy: vertical Short (1080x1920) built from a span of long-form beats (public/shipguy/<slug>/short.json).
// Layout: blurred full-bleed copy of the scene behind, the scene itself large in the middle, title band on top,
// word-by-word captions below the scene (inside the Shorts safe area: clear of the bottom UI and right-side buttons).
import React from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { INK } from "./art";
import { fontFamily } from "./scenes";
import { Beat, BeatView } from "./Video";

type Word = { w: string; s: number; e: number };
export type ShortProps = { slug: string; name?: string; beats?: Beat[]; words?: Word[]; title?: string; cta?: string };
export const CTA_SEC = 3.0; // must match CTA_SEC in tools/shipguy_short.py (pop + ding under the banner)
const stem = (name?: string) => (name ? `short-${name}` : "short");

export const calcShipGuyShort: CalculateMetadataFunction<ShortProps> = async ({ props }) => {
  const res = await fetch(staticFile(`shipguy/${props.slug}/${stem(props.name)}.json`));
  const d = (await res.json()) as { frames: number; beats: Beat[]; words: Word[] };
  return { durationInFrames: d.frames, props: { ...props, beats: d.beats, words: d.words } };
};

// how big each kind of scene is shown (1 = full 16:9 width fits the phone width) and where to centre it
const FRAME: Record<string, { zoom: number; fx: number }> = {
  attack: { zoom: 1.45, fx: 0.5 },
  sea: { zoom: 1.75, fx: 0.48 },
  upright: { zoom: 1.0, fx: 0.5 },
  gates: { zoom: 1.08, fx: 0.5 },
  stopping: { zoom: 1.2, fx: 0.5 },
  names: { zoom: 1.0, fx: 0.5 },
  talk: { zoom: 1.9, fx: 0.5 },
};
const CENTER_Y = 930;

const ShortShot: React.FC<{ b: Beat }> = ({ b }) => {
  const t = useCurrentFrame();
  const f = FRAME[b.tpl] ?? { zoom: 1.55, fx: 0.5 }; // bigger default so the scene fills more of the phone
  const s = (1080 * f.zoom) / 1920;
  const h = 1080 * s;
  const left = 540 - 1920 * s * f.fx;
  const k = interpolate(t, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      {/* blurred full-bleed background */}
      <div style={{ position: "absolute", left: 540 - 1920 * 1.78 * f.fx, top: 0, width: 1920, height: 1080, transform: "scale(1.78)", transformOrigin: "0 0", filter: "blur(28px) brightness(0.55)" }}>
        <BeatView b={{ ...b, cap: "" }} t={t} />
      </div>
      {/* the scene */}
      <div style={{ position: "absolute", left: 0, top: CENTER_Y - h / 2, width: 1080, height: h, overflow: "hidden", opacity: 0.4 + 0.6 * k,
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)", borderTop: `6px solid ${INK}`, borderBottom: `6px solid ${INK}` }}>
        <div style={{ position: "absolute", left, top: 0, width: 1920, height: 1080, transform: `scale(${s})`, transformOrigin: "0 0" }}>
          <BeatView b={b} t={t} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Word-by-word captions: chunks of up to 3 words (break at punctuation), current word yellow. */
const Captions: React.FC<{ words: Word[] }> = ({ words }) => {
  const t = useCurrentFrame() / 30;
  const chunks: Word[][] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    const len = cur.map((x) => x.w).join(" ").length;
    if (cur.length >= 3 || len > 16 || /[.,?!]$/.test(w.w)) { chunks.push(cur); cur = []; }
  }
  if (cur.length) chunks.push(cur);
  const i = chunks.findIndex((c, j) => t >= c[0].s - 0.05 && (j + 1 >= chunks.length || t < chunks[j + 1][0].s - 0.05));
  if (i < 0) return null;
  const c = chunks[i];
  const pop = interpolate(t - c[0].s, [0, 0.08], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top: 1290, textAlign: "center", transform: `scale(${pop})` }}>
      {c.map((w, j) => {
        const on = t >= w.s - 0.03 && t < (c[j + 1]?.s ?? w.e + 0.4);
        return (
          <span key={j} style={{ fontFamily, fontWeight: 700, fontSize: 104, lineHeight: 1.1, margin: "0 22px", display: "inline-block",
            color: on ? "#ffd23f" : "#ffffff", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", textShadow: `0 8px 0 ${INK}`,
            transform: on ? "scale(1.08)" : undefined }}>
            {w.w.replace(/[,]$/, "").toUpperCase()}
          </span>
        );
      })}
    </div>
  );
};


/** Call to action for the last CTA_SEC seconds: banner pointing at YouTube's related-video link + pulsing subscribe. */
const Cta: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f - (durationInFrames - CTA_SEC * 30);
  if (t < 0) return null;
  const k = interpolate(t, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const settle = 1 + 0.12 * Math.sin(Math.min(1, t / 10) * Math.PI);
  const bob = Math.abs(Math.sin(t * 0.25)) * 18;
  const pulse = 1 + 0.06 * Math.sin(t * 0.4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, right: 140, top: 1530, height: 100, borderRadius: 26, background: "#ffd23f",
        border: `7px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 22px 0 30px", opacity: k, transform: `translateY(${(1 - k) * 120}px) scale(${settle})` }}>
        <span style={{ fontFamily, fontWeight: 700, fontSize: 50, color: INK }}>▶ {text}</span>
        <span style={{ fontFamily, fontWeight: 700, fontSize: 36, color: "#fff", background: "#e8352b", border: `5px solid ${INK}`,
          borderRadius: 40, padding: "6px 20px", transform: `scale(${pulse})` }}>SUBSCRIBE</span>
      </div>
      <div style={{ position: "absolute", left: 110, top: 1645 + bob, opacity: k, fontFamily, fontWeight: 700, fontSize: 56, color: "#ffd23f",
        WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill" }}>⬇ tap the link</div>
    </>
  );
};

export const ShipGuyShort: React.FC<ShortProps> = ({ slug, name, beats = [], words = [], title = "THE BIGGEST SHIP|EVER BUILT", cta = "FULL STORY" }) => (
  <AbsoluteFill style={{ background: "#0d1626" }}>
    {beats.map((b, i) => (
      <Sequence key={i} from={b.from} durationInFrames={b.dur} premountFor={15}>
        <ShortShot b={b} />
      </Sequence>
    ))}
    {/* title band */}
    <div style={{ position: "absolute", left: 40, right: 40, top: 170, textAlign: "center", lineHeight: 1.0 }}>
      {title.split("|").map((l, i) => (
        <div key={i} style={{ fontFamily, fontWeight: 700, fontSize: i === 0 ? 92 : 112, color: i === 0 ? "#ffffff" : "#ffd23f",
          WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill", textShadow: `0 7px 0 ${INK}` }}>{l}</div>
      ))}
    </div>
    <Captions words={words} />
    <Cta text={cta} />
    <Audio src={staticFile(`shipguy/${slug}/${stem(name)}.wav`)} />
  </AbsoluteFill>
);
