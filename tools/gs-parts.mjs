// Render a Grampsake Short in parts, then join them only if the frame count is exact (ported from Unsaid Stories
// tools/quiet/render.sh + join.sh). A crashed or stopped render keeps its finished parts: run it again and only the
// missing parts are rendered. Never overwrites an existing final file.
//   node tools/gs-parts.mjs <CompId> <out.mp4> --frames=<total> --audio=<public mix.wav> [--parts=6] [--jobs=2] [--scale=1] [--crf=16] [--bundle=.cache/bundle-grampsake]
// Bundle first (node tools/run.mjs bundle engine/grampsake/entry.tsx --out-dir=.cache/bundle-grampsake --log=error).
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2), opt = (k, d) => (args.find((a) => a.startsWith(`--${k}=`)) ?? `--${k}=${d}`).split("=").slice(1).join("=");
const [comp, out] = args.filter((a) => !a.startsWith("--"));
const total = Number(opt("frames", 0)), parts = Number(opt("parts", 6)), jobs = Number(opt("jobs", 2)), scale = opt("scale", "1"), crf = opt("crf", "16");
const audio = opt("audio", ""), bundle = opt("bundle", ".cache/bundle-grampsake");
if (!comp || !out || !total) { console.error("usage: node tools/gs-parts.mjs <CompId> <out.mp4> --frames=N --audio=public/... [--parts=6 --jobs=2 --scale=1 --crf=16]"); process.exit(2); }
if (existsSync(path.join(root, out))) { console.error(`${out} exists, not overwriting (use a new name: v2, v3 ...)`); process.exit(1); }
// parts belong to ONE output file (a new version name = fresh parts; re-running the same name resumes)
const dir = path.join(root, ".cache", "parts", path.basename(out, ".mp4")); mkdirSync(dir, { recursive: true });
const ranges = Array.from({ length: parts }, (_, i) => [Math.round((i * total) / parts), Math.round(((i + 1) * total) / parts) - 1]);
const count = (f) => Number(spawnSync("ffprobe", ["-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", f], { encoding: "utf8" }).stdout.trim().replace(/,/g, "")) || 0;

const todo = ranges.map((r, i) => ({ r, i, f: path.join(dir, `p${String(i).padStart(2, "0")}.mp4`) })).filter(({ r, f }) => !(existsSync(f) && count(f) === r[1] - r[0] + 1));
console.log(`${comp}: ${parts} parts, ${todo.length} to render, ${jobs} at a time`);
const t0 = Date.now();
const one = ({ r, i, f }) => new Promise((ok) => {
  const tmp = f.replace(/\.mp4$/, ".tmp.mp4");
  const p = spawn(process.execPath, ["tools/run.mjs", "render", bundle, comp, tmp, `--frames=${r[0]}-${r[1]}`, `--scale=${scale}`, "--codec=h264", `--crf=${crf}`, "--jpeg-quality=95", "--muted", "--concurrency=2", "--log=error"], { cwd: root, stdio: "inherit" });
  p.on("close", (c) => { if (c === 0) { renameSync(tmp, f); console.log(`part ${i} done (${r[0]}-${r[1]}) ${((Date.now() - t0) / 60000).toFixed(1)} min`); } else console.error(`part ${i} FAILED`); ok(c); });
});
const queue = [...todo]; let bad = 0;
await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, async () => { while (queue.length) bad += (await one(queue.shift())) ? 1 : 0; }));
if (bad) { console.error(`${bad} part(s) failed: run again to retry only those`); process.exit(1); }

// join: refuse unless every frame is there
let tot = 0; const list = path.join(dir, "join.txt");
writeFileSync(list, ranges.map((_, i) => { const f = path.join(dir, `p${String(i).padStart(2, "0")}.mp4`); tot += count(f); return `file '${f.replace(/\\/g, "/")}'`; }).join("\n") + "\n");
console.log(`frames ${tot} (want ${total})`); if (tot !== total) { console.error("not joined"); process.exit(1); }
mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
const ff = ["-v", "error", "-f", "concat", "-safe", "0", "-i", list];
const a = audio ? [...ff, "-i", audio, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "320k"] : [...ff, "-c", "copy"];
const j = spawnSync("ffmpeg", [...a, "-movflags", "+faststart", out], { cwd: root, stdio: "inherit" });
if (j.status !== 0) process.exit(1);
console.log(`${out}  (${((Date.now() - t0) / 60000).toFixed(1)} min)`);
