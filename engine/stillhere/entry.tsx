// STILL HERE: small bundle for brand art + look proofs. Render: node tools/stillhere-brand.mjs
import React from "react";
import { Composition, registerRoot } from "remotion";
import { StillHereBrand, StillHereCast, StillHereFrame } from "./brand";
registerRoot(() => <>
  <Composition id="ShIcon" component={StillHereBrand as any} defaultProps={{ v: "icon" }} durationInFrames={1} fps={30} width={800} height={800} />
  <Composition id="ShMark" component={StillHereBrand as any} defaultProps={{ v: "mark" }} durationInFrames={1} fps={30} width={150} height={150} />
  <Composition id="ShBanner" component={StillHereBrand as any} defaultProps={{ v: "banner" }} durationInFrames={1} fps={30} width={2560} height={1440} />
  <Composition id="ShBannerSafe" component={StillHereBrand as any} defaultProps={{ v: "bannerSafe" }} durationInFrames={1} fps={30} width={2560} height={1440} />
  <Composition id="ShCast" component={StillHereCast} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="ShFrame" component={StillHereFrame} durationInFrames={1} fps={30} width={1080} height={1920} />
</>);
