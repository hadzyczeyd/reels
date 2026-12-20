#!/bin/bash
# bash v15/master.sh <dir> [sfxDb=0] [vo]: out/v15/<dir>_raw_silent.mp4 + v15/<dir>/mix.wav (+ vo.mp3) -> out/v15/<dir>.mp4, -16 LUFS, TP below -4 dBFS
set -e; cd "$(dirname "$0")/.."; N=$1; S=${2:-0}
LIM=0.5; if [ -f v15/$N/vo.mp3 ]; then LIM=0.56; IN="-i v15/$N/vo.mp3"; PRE="[1:a]volume=${S}dB[s];[2:a]aresample=48000,aformat=channel_layouts=stereo,acompressor=threshold=-24dB:ratio=3:attack=5:release=120:makeup=3[v];[v][s]amix=inputs=2:normalize=0:duration=first"
else IN=""; PRE="[1:a]volume=${S}dB,acompressor=threshold=-30dB:ratio=4:attack=2:release=150:makeup=6,alimiter=limit=0.12:attack=1:release=60:level=disabled"; fi
J=$(ffmpeg -nostats -i out/v15/${N}_raw_silent.mp4 -i v15/$N/mix.wav $IN -filter_complex "$PRE,apad,loudnorm=I=-16:TP=-5:LRA=11:print_format=json" -t 999 -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i out/v15/${N}_raw_silent.mp4 -i v15/$N/mix.wav $IN -filter_complex "$PRE,apad,loudnorm=I=-16:TP=-5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=$LIM:level=disabled[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/v15/$N.mp4
ffmpeg -nostats -i out/v15/$N.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
