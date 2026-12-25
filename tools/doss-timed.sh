#!/usr/bin/env bash
# Timed stills of Short #28 Doss (real voice timeline): out/doss/t<ts>/board/NN.png + sheets of 6
# Usage: bash tools/doss-timed.sh "[[0,0.1],[0,0.9],...]"   (pairs: beat, position 0..1)
cd "$(dirname "$0")/.." && export PATH="$(cygpath -u "$(ls -d "$LOCALAPPDATA"/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin | head -1)"):$PATH"
mkdir -p out/doss/pub/stick/doss && cp public/stick/doss/timeline.json public/stick/doss/mix.wav out/doss/pub/stick/doss/
node tools/run.mjs bundle engine/stick/doss-entry.tsx --out-dir out/doss/bundle --public-dir out/doss/pub --log=error || exit 1
R=out/doss/t$(date +%s); mkdir -p $R/a $R/b $R/board; echo "{\"slug\":\"doss\",\"at\":$1}" > $R/board.json
N=$(node -p "JSON.parse(require('fs').readFileSync('$R/board.json')).at.length"); H=$((N/2))
C="node tools/run.mjs render out/doss/bundle DossTimed --props=$R/board.json --sequence --image-format=png --scale=0.5 --concurrency=2 --muted --log=error"
$C $R/a --frames=0-$((H-1)) & $C $R/b --frames=$H-$((N-1)) & wait
i=0; for f in $(ls $R/a/*.png | sort -V) $(ls $R/b/*.png | sort -V); do mv "$f" $R/board/$(printf %02d $i).png; i=$((i+1)); done; echo "$i of $N stills in $R/board"
cd $R/board && L=($(ls *.png)); for ((k=0; k<${#L[@]}; k+=6)); do in=(); f=""; g=("${L[@]:k:6}"); for q in ${!g[@]}; do in+=(-i "${g[$q]}"); f+="[$q]"; done
  ffmpeg -y -v error "${in[@]}" -filter_complex "${f}hstack=${#g[@]},scale=$((432*${#g[@]})):-1" -frames:v 1 ../sheet-$((k/6+1)).png & done; wait; echo "sheets in $R"
