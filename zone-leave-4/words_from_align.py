#!/usr/bin/env python3
"""Kokoro tts.py writes vo/align.json (one entry per spoken token); map it back onto the script words.
usage: python3 words_from_align.py vo/script.txt vo/align.json web/words.js audio/words.json"""
import json, re, sys
txt = open(sys.argv[1]).read().split()
al = [a for a in json.load(open(sys.argv[2])) if a[0] != '<sil>']
W, j, line = [], 0, 0
norm = lambda x: re.sub(r'[^a-z0-9]', '', re.sub(r'\(\d+\)', '', x.lower()))
for w in txt:
    # one script word can be several aligned tokens ("ten-minute", "p.m."): eat tokens until the letters match
    target, got, s = norm(w), '', al[j][1]
    while True:
        got += norm(al[j][0]); e = al[j][2]; j += 1
        if len(got) >= len(target) or j >= len(al): break
    W.append({'w': w, 's': round(s, 3), 'e': round(e, 3), 'line': line})
    if re.search(r'[.?!]$', w): line += 1
assert j == len(al), (j, len(al))
open(sys.argv[3], 'w').write('const WORDS=' + json.dumps(W) + ';\n')
open(sys.argv[4], 'w').write(json.dumps(W, indent=0))
print(len(W), 'words, ends', W[-1]['e'])
