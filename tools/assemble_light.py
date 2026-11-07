#!/usr/bin/env python3
"""Build a light-style explainer page: zone-default's framework + a scenes.js file.
usage: assemble_light.py <project dir> <duration>"""
import re, sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
proj, dur = Path(sys.argv[1]), sys.argv[2]
src = (root / 'zone-default/page.template.html').read_text()
head = src[:src.index('/* ---------- 0 · Introducing')]
tail = src[src.index('/* ---------- seek ---------- */'):]
head = re.sub(r'/\* Z-One · default explainer.*?\*/\n', '', head, flags=re.S)
head = head.replace('const W = 1080, H = 1920, DUR = 49.0;', f'const W = 1080, H = 1920, DUR = {dur};')
head = re.sub(r'const silkVis = .*\n', '', head)
head = head.replace('max="49"', f'max="{dur}"')
lines = src.split('\n')
def grab(prefix):
    i = next(i for i, l in enumerate(lines) if l.startswith(prefix)); out = [lines[i]]
    while not out[-1].rstrip().endswith(');'): i += 1; out.append(lines[i])
    return '\n'.join(out) + '\n'
head += grab('const avatar = ') + grab('const cursor = ')
scenes = (proj / 'scenes.js').read_text()
tpl = head + scenes + '\n' + tail
(proj / 'page.template.html').write_text(tpl)
(proj / 'page.html').write_text(tpl.replace('/*FONTS*/', (root / 'zone-default/fonts.css').read_text()))
print('built', proj / 'page.html')
