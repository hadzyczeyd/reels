#!/bin/bash
# bash v12/master12vo.sh <name> [sfxDb=-4] : out/v12/<name>_raw_silent.mp4 + v12/<name>/mix.wav (SFX) + v12/<name>/vo.mp3 -> out/v12/<name>.mp4
# voice on top, SFX under it, two-pass loudnorm to -16 LUFS / -5 dBTP, measured on the MP4
set -e; cd "$(dirname "$0")/.."; N=$1; S=${2:--4}
PRE="[1:a]volume=${S}dB[s];[2:a]aresample=48000,aformat=channel_layouts=stereo,acompressor=threshold=-24dB:ratio=3:attack=5:release=120:makeup=3[v];[v][s]amix=inputs=2:normalize=0:duration=first"
J=$(ffmpeg -nostats -i out/v12/${N}_raw_silent.mp4 -i v12/$N/mix.wav -i v12/$N/vo.mp3 -filter_complex "$PRE,apad,loudnorm=I=-16:TP=-5:LRA=11:print_format=json" -t 999 -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i out/v12/${N}_raw_silent.mp4 -i v12/$N/mix.wav -i v12/$N/vo.mp3 -filter_complex "$PRE,apad,loudnorm=I=-16:TP=-5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.56:level=disabled[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/v12/$N.mp4
ffmpeg -nostats -i out/v12/$N.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|Peak:"
