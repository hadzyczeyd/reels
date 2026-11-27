#!/usr/bin/env python3
"""python3 mix2.py <cues.json> <out.wav> : loop-safe CC0 SFX for the Lovačke priče intro (7 s)."""
import json, subprocess, sys
from pathlib import Path
SE = Path(__file__).resolve().parent.parent / '.claude/skills/sound-effects/sfx'; EV = SE.parent.parent / 'editing-videos/library/sfx'
K = {'swoosh': (SE / 'whoosh/fs-169867-swoosh.ogg', -8, 1.0), 'pop': (SE / 'pop/fs-824189-pop-in-sfx.ogg', -2, 1.0), 'cut': (SE / 'whoosh/fs-264777-swoosh.ogg', -4, 1.3),
     'hit': (EV / 'impact-soft-2.wav', -3, 1.0), 'tick': (SE / 'pop/fs-824189-pop-in-sfx.ogg', -14, 1.4), 'swoosh2': (SE / 'whoosh/fs-169867-swoosh.ogg', -11, .85), 'pop2': (SE / 'pop/fs-824189-pop-in-sfx.ogg', -9, .8)}
c = json.load(open(sys.argv[1])); dur = c['dur']; args = ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo']; parts = []; labs = ['[0:a]']; cnt = {}
for n, (t, k) in enumerate(c['cues'], 1):
    f, db, r = K[k]; i = cnt.get(k, 0); cnt[k] = i + 1; r *= 1 + (i % 4) * .05 if k in ('pop', 'tick', 'pop2') else 1
    args += ['-i', str(f)]
    parts.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,asetrate={48000 * r:.0f},aresample=48000,volume={db}dB,adelay={int(t * 1000)}:all=1[s{n}]'); labs.append(f'[s{n}]')
parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur},afade=t=out:st={dur - 0.08:.2f}:d=0.08[o]')
subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[o]', sys.argv[2]], check=True); print(cnt)
