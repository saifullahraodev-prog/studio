// Storyboard stills for a Grampsake Short: node tools/grampsake-board.mjs <outDir> [i:u ...] [--comp=GsBoard2 --n=17]  (default: every beat at u=0.65)
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2), comp = (args.find((a) => a.startsWith("--comp=")) ?? "--comp=GsBoard").slice(7), N = Number((args.find((a) => a.startsWith("--n=")) ?? "--n=18").slice(4));
const [out, ...picks] = args.filter((a) => !a.startsWith("--"));
const list = picks.length ? picks.map((p) => p.split(":").map(Number)) : Array.from({ length: N }, (_, i) => [i, 0.65]);
const run = (...a) => spawnSync(process.execPath, ["tools/run.mjs", ...a], { cwd: root, stdio: "inherit" }).status;
const b = ".cache/bundle-grampsake";
if (run("bundle", "engine/grampsake/entry.tsx", `--out-dir=${b}`, "--log=error") !== 0) process.exit(1);
mkdirSync(path.join(root, out), { recursive: true }); mkdirSync(path.join(root, ".cache/tmp"), { recursive: true });
for (const [i, u] of list) {
  const pf = `.cache/tmp/gsb-${i}-${u}.json`; writeFileSync(path.join(root, pf), JSON.stringify({ i, u }));
  const f = `${out}/beat-${String(i + 1).padStart(2, "0")}${picks.length ? `-u${u}` : ""}.png`;
  console.log(run("still", b, comp, f, `--props=${pf}`, "--log=error") === 0 ? `ok ${f}` : `FAIL ${f}`);
}
