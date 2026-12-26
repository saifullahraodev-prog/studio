// Render the GRAMPSAKE brand art + look proofs to docs/grampsake/brand/. Usage: node tools/grampsake-brand.mjs [Comp ...]
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = { ShIcon: "profile-800.png", ShMark: "watermark-150.png", ShBanner: "banner-2560x1440.png", ShBannerSafe: "banner-safe-check.png", ShCast: "cast-sheet.png", ShFrame: "sample-short-frame.png" };
const pick = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(OUT);
const run = (...a) => spawnSync(process.execPath, ["tools/run.mjs", ...a], { cwd: root, stdio: "inherit" }).status;
const b = ".cache/bundle-grampsake";
if (run("bundle", "engine/grampsake/entry.tsx", `--out-dir=${b}`, "--log=error") !== 0) process.exit(1);
mkdirSync(path.join(root, "docs/grampsake/brand"), { recursive: true });
for (const c of pick) console.log(run("still", b, c, `docs/grampsake/brand/${OUT[c]}`, "--log=error") === 0 ? `ok ${OUT[c]}` : `FAIL ${c}`);
