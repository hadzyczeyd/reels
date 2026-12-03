#!/bin/bash
# Usage: tools/withcover.sh in.mp4 cover.jpg out.mp4
# Appends the cover as the last 0.3 s (silent), so Buffer's thumbnailOffset can pick it as the Reel cover.
set -e
ffmpeg -v error -y -i "$1" -loop 1 -t 0.3 -framerate 30 -i "$2" -f lavfi -t 0.3 -i anullsrc=r=48000:cl=stereo \
 -filter_complex "[1:v]scale=1080:1920,format=yuv420p,setsar=1,fps=30[c];[0:v]setsar=1[v0];[v0][0:a][c][2:a]concat=n=2:v=1:a=1[v][a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$3"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$3"
