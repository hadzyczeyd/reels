#!/bin/bash
# renders the two 1080x1920 videos (45 s and 15 s) and muxes the sound-effects track. Usage: bash render_all.sh [gain_dB]
set -e
G=${1:-10}
for v in long short; do node render.mjs "video.html?f=story&v=$v" out/video/raw-story-$v.mp4 30 1 4 > /dev/null; done
for v in long short; do
  case $v in long) d=45s;; short) d=15s;; esac
  ffmpeg -v error -y -i out/mix-$v.wav -af "volume=${G}dB,alimiter=limit=0.55:level=disabled:attack=2:release=80" -c:a pcm_s16le out/zvucni-efekti-$d.wav
  ffmpeg -v error -y -i out/video/raw-story-$v'_silent.mp4' -i out/zvucni-efekti-$d.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart \
    "out/video/PROPISI-POSTA-$d-1080x1920.mp4"
done
echo ALLDONE
