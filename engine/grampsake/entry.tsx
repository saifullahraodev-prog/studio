// GRAMPSAKE: small bundle for brand art + look proofs. Render: node tools/grampsake-brand.mjs
import React from "react";
import { Composition, registerRoot } from "remotion";
import { GrampsakeBrand, GrampsakeCast, GrampsakeFrame } from "./brand";
import { GsBoard, GsBoard2, GsBoard3, GsBoard4, GsBoard5, GsBoard6, GsBoard7, GsBoard8, GsBoard9 } from "./board";
import { GS_FRAMES, GS2_FRAMES, GS3_FRAMES, GS4_FRAMES, GS5_FRAMES, GS6_FRAMES, GS7_FRAMES, GsShort, GsShort2, GsShort3, GsShort4, GsShort5, GsShort6, GsShort7, GS8_FRAMES, GsShort8, GS9_FRAMES, GsShort9 } from "./short";
registerRoot(() => <>
  <Composition id="ShIcon" component={GrampsakeBrand as any} defaultProps={{ v: "icon" }} durationInFrames={1} fps={30} width={800} height={800} />
  <Composition id="ShMark" component={GrampsakeBrand as any} defaultProps={{ v: "mark" }} durationInFrames={1} fps={30} width={150} height={150} />
  <Composition id="ShBanner" component={GrampsakeBrand as any} defaultProps={{ v: "banner" }} durationInFrames={1} fps={30} width={2560} height={1440} />
  <Composition id="ShBannerSafe" component={GrampsakeBrand as any} defaultProps={{ v: "bannerSafe" }} durationInFrames={1} fps={30} width={2560} height={1440} />
  <Composition id="ShCast" component={GrampsakeCast} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="ShFrame" component={GrampsakeFrame} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard" component={GsBoard as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard2" component={GsBoard2 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard3" component={GsBoard3 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard7" component={GsBoard7 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard6" component={GsBoard6 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard5" component={GsBoard5 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard8" component={GsBoard8 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard9" component={GsBoard9 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsBoard4" component={GsBoard4 as any} defaultProps={{ i: 0, u: 0.6 }} durationInFrames={1} fps={30} width={1080} height={1920} />
  <Composition id="GsShort" component={GsShort as any} defaultProps={{ sfx: true }} durationInFrames={GS_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort2" component={GsShort2 as any} defaultProps={{ sfx: true }} durationInFrames={GS2_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort3" component={GsShort3 as any} defaultProps={{ sfx: true }} durationInFrames={GS3_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort5" component={GsShort5 as any} defaultProps={{ sfx: true }} durationInFrames={GS5_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort6" component={GsShort6 as any} defaultProps={{ song: true }} durationInFrames={GS6_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort7" component={GsShort7 as any} defaultProps={{ song: true }} durationInFrames={GS7_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort7Sfx" component={GsShort7 as any} defaultProps={{ song: false }} durationInFrames={GS7_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort6Sfx" component={GsShort6 as any} defaultProps={{ song: false }} durationInFrames={GS6_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort4" component={GsShort4 as any} defaultProps={{ song: true }} durationInFrames={GS4_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort4Sfx" component={GsShort4 as any} defaultProps={{ song: false }} durationInFrames={GS4_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort8" component={GsShort8 as any} defaultProps={{ song: true }} durationInFrames={GS8_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort9" component={GsShort9 as any} defaultProps={{ song: true }} durationInFrames={GS9_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort9Sfx" component={GsShort9 as any} defaultProps={{ song: false }} durationInFrames={GS9_FRAMES} fps={60} width={1080} height={1920} />
  <Composition id="GsShort8Sfx" component={GsShort8 as any} defaultProps={{ song: false }} durationInFrames={GS8_FRAMES} fps={60} width={1080} height={1920} />
</>);
