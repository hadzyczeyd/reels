#!/bin/bash
# bash v14/make.sh <dir> : build page, dump SFX cues, render, mix SFX, master with vo.mp3 -> out/v14/<dir>.mp4
set -e; cd "$(dirname "$0")/.."; N=$1
node v14/build.mjs $N && node v14/dumpcues.mjs v14/$N/page.html && mkdir -p out/v14
node ../silent-reels/render.mjs v14/$N/page.html out/v14/${N}_raw.mp4 30 4 4
python3 ../silent-reels/mix.py ../story-reels/v14/$N
bash v14/master14vo.sh $N ${2:--4} && rm -f out/v14/${N}_raw_silent.mp4
