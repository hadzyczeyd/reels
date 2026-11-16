#!/bin/bash
# Mux the SFX mixes onto the silent renders, master and measure on the exported MP4 (after AAC).
# Mastering: +28 dB, brick-wall limiter at -6.9 dBFS sample peak (true peak after AAC stays under -4 dBFS).
set -e
cd "$(dirname "$0")"
python3 mix.py long >/dev/null
python3 mix.py short >/dev/null
AF="volume=28dB,alimiter=limit=0.45:level=disabled:attack=1:release=120"
mux() { # silent.mp4 mix.wav out.mp4
  ffmpeg -v error -y -i "$1" -i "$2" -map 0:v -map 1:a -af "$AF" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$3"
  echo "== $3"; ffmpeg -nostats -i "$3" -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
}
mux out/kuran-promo-9x16_silent.mp4 out/mix-long.wav out/kuran-promo-9x16.mp4
mux out/kuran-promo-16x9_silent.mp4 out/mix-long.wav out/kuran-promo-16x9.mp4
mux out/kuran-promo-15s-9x16_silent.mp4 out/mix-short.wav out/kuran-promo-15s-9x16.mp4
