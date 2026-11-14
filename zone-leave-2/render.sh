#!/bin/bash
# parallel render of the 15 shots (4 workers), concat, then mux the mastered mix. Usage: bash render.sh [gain_dB]
set -e
cd "$(dirname "$0")"; export NODE_PATH=/opt/node-tools/node_modules
R=../.claude/skills/stick-figure/engine/tools/render.js
rm -rf seg; mkdir -p seg out
node $R segments 0,4,8,12 > /dev/null & node $R segments 1,5,9,13 > /dev/null & node $R segments 2,6,10,14 > /dev/null & node $R segments 3,7,11 > /dev/null & wait
ls seg/shot_*.mp4 | sort | sed "s|^|file '$PWD/|; s|$|'|" > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy out/silent.mp4
G=${1:-8.2}
ffmpeg -v error -y -i out/silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.55:level=disabled:attack=2:release=80" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/zone-leave-2.mp4
echo ALLDONE
