#!/usr/bin/env python3
"""Writes the .srt subtitle files from the SUBS list in video.template.html (single source of truth)."""
import re, json
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'video.template.html').read_text()
block = src[src.index('const SUBS = V === \'long\' ? ['):src.index('window.SUBS')]
long_s, short_s = block.split('] : [')
rows = lambda s: [(float(a), float(b), t) for a, b, t in re.findall(r"\[([\d.]+), ([\d.]+), '([^']*)'\]", s)]
ts = lambda x: f"{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round((x % 1) * 1000)):03d}"
for name, s in [('long-45s', long_s), ('short-15s', short_s)]:
    r = rows(s)
    out = '\n'.join(f'{i}\n{ts(a)} --> {ts(b)}\n{t}\n' for i, (a, b, t) in enumerate(r, 1))
    (HERE / f'out/titlovi-{name}.srt').write_text(out, encoding='utf-8'); print(name, len(r), 'cues')
