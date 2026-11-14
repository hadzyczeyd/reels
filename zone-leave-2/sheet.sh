#!/bin/bash
# bash sheet.sh out.jpg t1 t2 ...  -> contact sheet of stills/s_<t>.jpg in the given order
out=$1; shift; args=(); n=0
for t in "$@"; do args+=(-i "stills/s_$(printf '%.2f' $t).jpg"); n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf '[%d]scale=360:-1[v%d];' $i $i; done)$(for i in $(seq 0 $((n-1))); do printf '[v%d]' $i; done)hstack=$n" "$out"
