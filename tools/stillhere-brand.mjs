// Render the STILL HERE brand art + look proofs to docs/stillhere/brand/. Usage: node tools/stillhere-brand.mjs [Comp ...]
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = { ShIcon: "profile-800.png", ShMark: "watermark-150.png", ShBanner: "banner-2560x1440.png", ShBannerSafe: "banner-safe-check.png", ShCast: "cast-sheet.png", ShFrame: "sample-short-frame.png" };
const pick = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(OUT);
const run = (...a) => spawnSync(process.execPath, ["tools/run.mjs", ...a], { cwd: root, stdio: "inherit" }).status;
const b = ".cache/bundle-stillhere";
if (run("bundle", "engine/stillhere/entry.tsx", `--out-dir=${b}`, "--log=error") !== 0) process.exit(1);
mkdirSync(path.join(root, "docs/stillhere/brand"), { recursive: true });
for (const c of pick) console.log(run("still", b, c, `docs/stillhere/brand/${OUT[c]}`, "--log=error") === 0 ? `ok ${OUT[c]}` : `FAIL ${c}`);
