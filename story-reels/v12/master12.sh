#!/bin/bash
# bash v12/master12.sh <name> [gainDb=12] [makeup=9] : out/v12/<name>_raw_silent.mp4 + v12/<name>/mix.wav -> out/v12/<name>.mp4, measured on the MP4
set -e; cd "$(dirname "$0")/.."; N=$1; G=${2:-12}; M=${3:-9}; LIM=${4:-0.45}
ffmpeg -v error -y -i out/v12/${N}_raw_silent.mp4 -i v12/$N/mix.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,acompressor=threshold=-30dB:ratio=6:attack=0.5:release=120:makeup=${M},alimiter=limit=${LIM}:level=disabled:attack=0.3:release=80" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/v12/$N.mp4
ffmpeg -nostats -i out/v12/$N.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
