#!/usr/bin/env python3
"""Reading-pace word times for no-voice reels. python3 tools/synthwords.py <dir> : reads <dir>/read.txt, writes <dir>/words.js
One line per scene; '[4.0] ' at the start of a line sets that scene's minimum length in seconds."""
import json, re, sys
d = sys.argv[1]; W = []; t = 0.0
for line in open(f'{d}/read.txt', encoding='utf-8'):
    line = line.strip()
    if not line: continue
    m = re.match(r'\[(\d+(?:\.\d+)?)\]\s*', line); mn = float(m.group(1)) if m else 0; line = line[m.end():] if m else line
    t0 = t
    for w in line.split():
        n = len(re.sub(r'\W', '', w)); dur = .2 + .03 * n
        W.append({'w': w, 's': round(t, 3), 'e': round(t + dur, 3)}); t += dur
        if w[-1] in ',;': t += .14
        elif w[-1] in '.?!:': t += .38
    t += .5; t = max(t, t0 + mn)
open(f'{d}/words.js', 'w', encoding='utf-8').write('window.WORDS=' + json.dumps(W, ensure_ascii=False) + ';\n')
print(d, len(W), 'words', round(W[-1]['e'], 2), 's')
