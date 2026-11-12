#!/bin/bash
# renders the six videos (silent), then muxes the mastered audio. Usage: bash render_all.sh [gain_dB]
set -e
G=${1:-8.6}
for v in long short; do for f in story square wide; do
  node render.mjs "video.html?f=$f&v=$v" out/video/raw-$f-$v.mp4 30 2 4 > /dev/null
done; done
for v in long short; do for f in story square wide; do
  case $f in story) n=1080x1920;; square) n=1080x1080;; wide) n=1920x1080;; esac
  case $v in long) d=45s;; short) d=15s;; esac
  ffmpeg -v error -y -i out/video/raw-$f-$v'_silent.mp4' -i out/mix-$v.wav -map 0:v -map 1:a -c:v copy \
    -af "volume=${G}dB,alimiter=limit=0.55:level=disabled:attack=2:release=80" -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart \
    "out/video/PROPISI-POSTA-$d-$n.mp4"
done; done
echo ALLDONE
