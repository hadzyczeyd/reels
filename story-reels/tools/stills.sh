#!/bin/bash
# bash tools/stills.sh <story dir> : contact sheet at 75% of every scene (from the page's own scene marks)
L=$(node tools/marks.mjs $1)
T=$(python3 -c "
import sys; l='''$L'''.split(' ',1)[1]; a,e=l.split('| end'); s=[float(x) for x in a.split()]+[float(e)]
print(','.join(f'{x+(y-x)*.75:.2f}' for x,y in zip(s,s[1:])))")
node ../silent-reels/render.mjs "story3.html?s=$1" $1/sheet.png --stills $T > /dev/null 2>&1 && echo "$1 $T"
