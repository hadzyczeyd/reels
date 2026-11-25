#!/bin/bash
# bash sbs.sh <story> : reference (left) and our preview (right) side by side, 1080x960, our audio
REF=${REF:-/root/.claude/uploads/27d648a4-3b1b-5f6f-98b9-b6e159107f8d/b4ef45c5-reference.mp4}
ffmpeg -v error -y -i "$REF" -i out/$1-preview.mp4 -filter_complex \
 "[0:v]scale=540:960,fps=30,tpad=stop_mode=clone:stop_duration=10,drawtext=text='REFERENCE':x=20:y=20:fontsize=28:fontcolor=white:box=1:boxcolor=black@.5[a];[1:v]scale=540:960,fps=30,drawtext=text='OURS':x=20:y=20:fontsize=28:fontcolor=white:box=1:boxcolor=black@.5[b];[a][b]hstack=shortest=1[v]" \
 -map "[v]" -map 1:a -c:v libx264 -crf 22 -preset veryfast -c:a aac -b:a 160k -movflags +faststart out/$1-side-by-side.mp4
