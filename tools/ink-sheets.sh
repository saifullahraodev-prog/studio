#!/usr/bin/env bash
# Renders the Ink stickman check sheets to out/ink/. Usage: bash tools/ink-sheets.sh
cd "$(dirname "$0")/.." && mkdir -p out/ink/pub && node tools/run.mjs bundle engine/stick/ink-entry.tsx --out-dir out/ink/bundle --public-dir out/ink/pub --log=error || exit 1
for c in ${@:-InkCompare InkPoses InkFaces InkWardrobe}; do node tools/run.mjs still out/ink/bundle $c out/ink/$c.png --log=error & done; wait; ls -la out/ink/*.png
