#!/bin/bash
# tools/master11.sh <name> <gainDb> : out/v11/<name>_raw.mp4 + v11/<name>/mix.wav -> out/v11/<name>.mp4, prints LUFS / true peak
cd "$(dirname "$0")/.." ; d=$1; g=${2:-2.2}
ffmpeg -v error -y -i out/v11/${d}_raw_silent.mp4 -i v11/$d/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "volume=${g}dB,alimiter=limit=0.56:level=disabled:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest out/v11/$d.mp4
ffmpeg -nostats -i out/v11/$d.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tr -s ' ' | tr '\n' ' '; echo " $d"
