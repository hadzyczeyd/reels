#!/bin/bash
# bash v15/make.sh <dir> [sfxDb] : build, dump SFX cues, render, mix SFX, master (with vo.mp3 if present) -> out/v15/<dir>.mp4
set -e; cd "$(dirname "$0")/.."; N=$1
node v15/build.mjs $N && node v15/dumpcues.mjs v15/$N/page.html && mkdir -p out/v15
node ../silent-reels/render.mjs v15/$N/page.html out/v15/${N}_raw.mp4 30 4 4
python3 ../silent-reels/mix.py ../story-reels/v15/$N
bash v15/master.sh $N ${2:-0} && rm -f out/v15/${N}_raw_silent.mp4 out/v15/${N}_raw.mp4
