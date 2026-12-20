#!/bin/bash
# bash v15/queue.sh dir1 dir2 ... : render reels one after another (each via make.sh)
cd "$(dirname "$0")/.."; for d in "$@"; do echo "=== $d $(date +%T)"; bash v15/make.sh $d -4 2>&1 | tr '\r' '\n' | grep -v "frames  " ; done; echo "=== done $(date +%T)"
