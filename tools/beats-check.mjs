// Checks an episode's SceneBeat plan against the owner's staging rules (engine/quiet/beats.ts).
// Usage: node tools/beats-check.mjs engine/quiet/day05-beats.ts
// The beat file exports `BEATS: SceneBeat[]` (type-only imports, so Node runs it as plain TypeScript).
// Exit code 1 if any rule is broken (errors); warnings are printed but pass.
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const file = process.argv[2];
if (!file) { console.error("usage: node tools/beats-check.mjs <beats file>"); process.exit(2); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { checkBeats } = await import(pathToFileURL(path.join(root, "engine/quiet/beats.ts")).href);
const { BEATS } = await import(pathToFileURL(path.resolve(file)).href);

const total = BEATS.reduce((s, b) => s + b.seconds, 0);
console.log(`${BEATS.length} beats, ${total.toFixed(2)} s planned`);
const pad = (s, n) => String(s).padEnd(n);
for (const b of BEATS)
  console.log(`  ${pad(b.id, 16)} ${pad(b.seconds.toFixed(2) + "s", 7)} ${pad(b.framing, 5)} ${pad(b.camera, 13)} ${pad(b.tempo, 16)} ${b.key ? "KEY " : "    "}${b.propFocus ?? ""}`);
const probs = checkBeats(BEATS);
for (const p of probs) console.log(`${p.level === "error" ? "ERROR" : "warn "}  ${p.id}: ${p.msg}`);
const errors = probs.filter((p) => p.level === "error").length;
console.log(errors ? `${errors} rule(s) broken` : `OK (${probs.length} warning(s))`);
process.exit(errors ? 1 : 0);
