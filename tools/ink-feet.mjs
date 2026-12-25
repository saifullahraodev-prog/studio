// Foot-slide check for the Ink stickman motion test: a flat foot on the ground must not move sideways between frames.
import { build } from "esbuild";
import { pathToFileURL } from "node:url";
const out = "out/ink/feet.mjs";
await build({ stdin: { contents: 'export { inkTestAt } from "./engine/stick/ink-sheet"; export { inkAnkles } from "./engine/stick/ink"; export { gait } from "./engine/stick/motion";', resolveDir: process.cwd(), loader: "ts" }, bundle: true, format: "esm", platform: "node", outfile: out, jsx: "automatic", logLevel: "error", packages: "external" });
const m = await import(pathToFileURL(out).href), S = 1.75, bad = []; let prev = null, planted = 0, worst = 0;
for (let f = 0; f < 480; f++) { const { X, pose, air } = m.inkTestAt(f / 2), a = m.inkAnkles(pose), flat = [Math.abs(pose.ftL ?? 0) < 2, Math.abs(pose.ftR ?? 0) < 2];
  const cur = a.map((p, i) => ({ x: X + p[0] * S, on: air === 0 && flat[i] && p[1] > -8.5 }));
  if (prev) cur.forEach((c, i) => { if (c.on && prev[i].on) { planted++; const d = Math.abs(c.x - prev[i].x); worst = Math.max(worst, d); if (d > 0.8) bad.push([f, "LR"[i], +d.toFixed(2)]); } }); prev = cur; }
console.log(`planted foot samples ${planted}, worst slide ${worst.toFixed(2)} px per frame, over 0.8 px: ${bad.length}`, JSON.stringify(bad.slice(0, 30)));
