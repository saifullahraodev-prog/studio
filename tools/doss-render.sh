#!/usr/bin/env bash
# Full render of Short #28 Doss: two silent halves at the same time, joined, then the sound mix added.
# Usage: bash tools/doss-render.sh <out.mp4>
cd "$(dirname "$0")/.." && export PATH="$(cygpath -u "$(ls -d "$LOCALAPPDATA"/Microsoft/WinGet/Packages/Gyan.FFmpeg*/*/bin | head -1)"):$PATH"; set -e
S=public/stick/doss; cp $S/mix.wav $S/timeline.json out/doss/pub/stick/doss/; mkdir -p out/doss/full out/doss/pub/stick/doss
node tools/run.mjs bundle engine/stick/doss-entry.tsx --out-dir out/doss/bundle-full --public-dir out/doss/pub --log=error
echo '{"slug":"doss"}' > out/doss/full.json
N=$(node -p "Math.max(...JSON.parse(require('fs').readFileSync('$S/timeline.json')).beats.map(b=>b.from+b.dur))"); H=$((N/2)); echo "frames $N"
R(){ node tools/run.mjs render out/doss/bundle-full DossShort out/doss/full/$1.mp4 --props=out/doss/full.json --frames=$2 --muted --crf=16 --concurrency=2 --log=error; }
R a 0-$((H-1)) & A=$!; R b $H-$((N-1)) & B=$!; wait $A; wait $B
printf "file 'a.mp4'\nfile 'b.mp4'\n" > out/doss/full/list.txt
ffmpeg -y -v error -f concat -safe 0 -i out/doss/full/list.txt -i $S/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart "$1"
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_packets,pix_fmt:format=duration,size -of compact "$1"; echo "expected $N frames"
