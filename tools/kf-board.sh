#!/usr/bin/env bash
# Storyboard stills of Short #27 (real video frames with captions) -> out/kf/board/NN.png + sheets out/kf/sheet-*.png
# Usage: bash tools/kf-board.sh "[[0,0.1],[0,0.9],...]"   (pairs: beat, position 0..1)
cd "$(dirname "$0")/.." && export PATH="$(cygpath -u "$(ls -d "$LOCALAPPDATA"/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin | head -1)"):$PATH"
node tools/run.mjs bundle engine/stick/kf-entry.tsx --out-dir out/kf/bundle --public-dir out/kf/pub --log=error || exit 1
mkdir -p out/kf/board && rm -f out/kf/board/*.png out/kf/sheet-*.png; mkdir -p out/kf/a out/kf/b && rm -f out/kf/a/*.png out/kf/b/*.png; echo "{\"slug\":\"kingfisher\",\"at\":$1}" > out/kf/board.json
N=$(node -p "JSON.parse(require('fs').readFileSync('out/kf/board.json')).at.length"); H=$((N/2))
R="node tools/run.mjs render out/kf/bundle KfBoard --props=out/kf/board.json --sequence --image-format=png --scale=0.5 --concurrency=2 --log=error"
$R out/kf/a --frames=0-$((H-1)) & $R out/kf/b --frames=$H-$((N-1)) & wait
i=0; for f in $(ls out/kf/a/*.png | sort -V) $(ls out/kf/b/*.png | sort -V); do mv "$f" out/kf/board/$(printf %02d $i).png; i=$((i+1)); done; echo "$i of $N stills"
cd out/kf/board && L=($(ls *.png)); for ((k=0; k<${#L[@]}; k+=6)); do in=(); f=""; g=("${L[@]:k:6}"); for q in ${!g[@]}; do in+=(-i "${g[$q]}"); f+="[$q]"; done
  ffmpeg -y -v error "${in[@]}" -filter_complex "${f}hstack=${#g[@]},scale=$((432*${#g[@]})):-1" -frames:v 1 ../sheet-$((k/6+1)).png & done; wait
