#!/bin/bash
# tile preview stills side by side: ./sheet.sh prefix
p=$1; files=$(ls out/${p}_*.png | grep -v sheet | sort -t_ -k2 -g)
n=$(echo "$files" | wc -l); inputs=""; for f in $files; do inputs="$inputs -i $f"; done
ffmpeg -v error -y $inputs -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i:v]"; done)hstack=$n" out/${p}_sheet.jpg
