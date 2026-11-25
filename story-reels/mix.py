#!/usr/bin/env python3
"""python3 mix.py <story dir> [voice.wav] -> <dir>/mix.wav : the voice on top, one CC0 effect per cue from cues.json, no music."""
import json, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent; SE = H.parent / '.claude/skills/sound-effects/sfx'; EV = H.parent / '.claude/skills/editing-videos/library/sfx'
K = {  # cue kind -> (file, dB, pitch steps)
 'tick': [(SE / 'tick/fs384187.ogg', -19), (SE / 'tick/fs528561.ogg', -19)],
 'hit': [(SE / 'impact/fs524817.ogg', -11)], 'whoosh': [(SE / 'transition/fs-786514-swoosh-v2.ogg', -14)],
 'rise': [(SE / 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -16)], 'paper': [(EV / 'paper-shuffle.wav', -15)],
 'punch': [(SE / 'impact/fs745291.ogg', -10)], 'drop': [(EV / 'drop-item.wav', -13)], 'swish': [(SE / 'transition/fs-683096-woosh.ogg', -18)],
}
d = H / sys.argv[1]; voice = sys.argv[2] if len(sys.argv) > 2 else None
c = json.load(open(d / 'cues.json')); dur = c['dur']
args = ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo']
parts, labs = [], ['[0:a]']; n = 1
if voice:
    args += ['-i', voice]; parts.append(f'[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0dB[v]'); labs.append('[v]'); n = 2
cnt = {}
for (t, k, g) in c['cues']:
    opts = K[k]; i = cnt.get(k, 0); cnt[k] = i + 1; f, db = opts[i % len(opts)]
    args += ['-i', str(f)]; r = 1 + (i % 4) * .04 if k == 'tick' else 1
    ch = f'[{n}:a]aresample=48000,aformat=channel_layouts=mono' + (f',asetrate={48000 * r:.0f},aresample=48000' if r != 1 else '')
    ch += f',pan=stereo|c0=0.707*c0|c1=0.707*c0,volume={db + g}dB,adelay={max(0, int(t * 1000))}:all=1[s{n}]'
    parts.append(ch); labs.append(f'[s{n}]'); n += 1
parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur}[out]')
subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', str(d / 'mix.wav')], check=True); print(d / 'mix.wav', sum(cnt.values()), 'effects')
