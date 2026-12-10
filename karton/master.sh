#!/bin/bash
# bash master.sh <dir> <gain dB> : mux <dir>/mix.wav onto out/<dir>_silent.mp4, limit, AAC, measure on the MP4
set -e; cd "$(dirname "$0")"; D=$1; G=${2:-10}
ffmpeg -v error -y -i out/${D}_silent.mp4 -i $D/mix.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.5:level=disabled:attack=1:release=60" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/$D.mp4
ffmpeg -nostats -i out/$D.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
