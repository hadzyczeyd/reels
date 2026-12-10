#!/usr/bin/env python3
"""python3 mix3.py <story dir> <voice file> -> <dir>/mix.wav
v3 mix: the voice is the star (loudness-normalised), CC0 effects sit well under it (quieter, fewer than v1/v2), no music."""
import json, subprocess, sys
from pathlib import Path
H = Path(__file__).resolve().parent; SE = H.parent / '.claude/skills/sound-effects/sfx'; EV = H.parent / '.claude/skills/editing-videos/library/sfx'
K = {  # cue kind -> [(file, dB relative to the voice)]
 'tick': [(SE / 'tick/fs384187.ogg', -30), (SE / 'tick/fs528561.ogg', -30)], 'pop': [(SE / 'tick/fs528561.ogg', -26)],
 'count': [(SE / 'tick/fs384187.ogg', -30)],
 'hit': [(SE / 'impact/fs524817.ogg', -22)], 'whoosh': [(SE / 'transition/fs-786514-swoosh-v2.ogg', -25)],
 'rise': [(SE / 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -25)], 'paper': [(EV / 'paper-shuffle.wav', -28)],
 'punch': [(SE / 'impact/fs745291.ogg', -21)], 'drop': [(EV / 'drop-item.wav', -23)], 'swish': [(SE / 'transition/fs-683096-woosh.ogg', -28)],
}
d = Path(sys.argv[1]).resolve(); voice = sys.argv[2]
c = json.load(open(d / 'cues.json')); dur = c['dur']
NOV = voice == 'none'  # v11: no-voice reels (text only): effects alone, lifted, the master sets the level
args = ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo'] + ([] if NOV else ['-i', voice])
parts = [] if NOV else ['[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-17:TP=-6:LRA=11,aresample=48000[v]']; labs = ['[0:a]'] + ([] if NOV else ['[v]']); n = 1 if NOV else 2; cnt = {}
for (t, k, g) in c['cues']:
    opts = K[k]; i = cnt.get(k, 0); cnt[k] = i + 1; f, db = opts[i % len(opts)]
    args += ['-i', str(f)]; r = 1 + (i % 4) * .04 if k in ('tick', 'count', 'pop') else 1
    ch = f'[{n}:a]aresample=48000,aformat=channel_layouts=mono' + (f',asetrate={48000 * r:.0f},aresample=48000' if r != 1 else '')
    ch += f',pan=stereo|c0=0.707*c0|c1=0.707*c0,volume={db + g + (14 if NOV else 0)}dB,adelay={max(0, int(t * 1000))}:all=1[s{n}]'
    parts.append(ch); labs.append(f'[s{n}]'); n += 1
parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur}[out]')
subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', str(d / 'mix.wav')], check=True); print(d / 'mix.wav', sum(cnt.values()), 'effects', cnt)
