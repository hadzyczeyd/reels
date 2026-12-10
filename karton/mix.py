#!/usr/bin/env python3
"""Sound for the Šeher Karton silent ads (copy of silent-reels/mix.py + paper/box sounds) (rules v4): no voice, no music, only CC0 sound effects on every word and cut.
usage: python3 mix.py <video dir>   (reads <dir>/cues.py: DUR and CUES) -> <dir>/mix.wav
CUES rows: (time s, sound key or path, gain dB, pitch ratio, pan -1..1, trim s or None)"""
import importlib.util, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
S = {  # all CC0 (Freesound CC0 recordings, Kenney, OpenGameArt)
  'tick1': SE / 'tick/fs384187.ogg', 'tick2': SE / 'tick/fs528561.ogg', 'tick3': SE / 'tick/fs721514.ogg',
  'click': SE / 'click/fs788933.ogg', 'pop': SE / 'pop/fs-824189-pop-in-sfx.ogg', 'plop': SE / 'pop/fs-447910-plop.ogg',
  'hit': SE / 'impact/fs745291.ogg', 'thud': SE / 'impact/fs524817.ogg', 'boom': SE / 'impact/fs-177242-cinematic-impact.ogg',
  'drama': SE / 'impact/fs-222517-dramatic-hit.ogg', 'punch': SE / 'impact/kenney-impact-impactpunch-heavy-000.ogg',
  'swish': SE / 'transition/fs-786514-swoosh-v2.ogg', 'swipe': SE / 'transition/fs-702773-swipe-wav.ogg', 'woosh': SE / 'transition/fs-683096-woosh.ogg',
  'holo': SE / 'transition/fs-856168-cyberpunk-glitch-hologram-tran.ogg', 'glitch': SE / 'glitch/kenney-interface-glitch-002.ogg',
  'noise': SE / 'glitch/kenney-sci-computernoise-001.ogg', 'riser': SE / 'riser/fs-685256-riser-sound-effect-short-wav.ogg',
  'riser_long': SE / 'riser/fs-464250-echo-chromatic-riser-wav.ogg', 'rewind': SE / 'riser/fs-174363-rewind.ogg',
  'type1': EV / 'keyboard-key-1.wav', 'type2': EV / 'keyboard-key-2.wav', 'typing': EV / 'keyboard-typing-1s.wav',
  'tap': EV / 'click-soft.wav', 'notif': EV / 'notification-3.wav', 'success': EV / 'success-1.wav', 'clock': EV / 'clock-tick.wav',
  'drop': EV / 'drop-item.wav', 'dthud': EV / 'dry-thud.wav', 'wood': EV / 'impact-wood-light.wav', 'stamp': EV / 'stamp-thud.wav',
  'bopen': EV / 'book-open.wav', 'bclose': EV / 'book-close.wav', 'paper': EV / 'paper-handle-1.wav', 'paper2': EV / 'paper-handle-2.wav',
  'crumple': EV / 'paper-crumple.wav', 'pencil': EV / 'pencil-write.wav', 'wsoft': EV / 'whoosh-soft.wav', 'pop2': EV / 'pop-1.wav',
  'page': EV / 'page-turn.wav', 'slide': EV / 'slide-1.wav', 'error': EV / 'error-2.wav',
}
def main():
    d = HERE / sys.argv[1]
    spec = importlib.util.spec_from_file_location('cues', d / 'cues.py'); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    dur, cues = m.DUR, m.CUES
    args = ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo']
    for c in cues: args += ['-i', str(S.get(c[1], c[1]))]
    parts, labs = [], ['[0:a]']
    for i, (t, _, db, r, pan, trim) in enumerate(cues, start=1):
        ch = f'[{i}:a]aresample=48000,aformat=channel_layouts=mono'
        if r != 1.0: ch += f',asetrate={48000 * r:.0f},aresample=48000'
        if trim: ch += f',atrim=0:{trim},afade=t=out:st={max(0, trim - .15):.3f}:d=0.15'
        l, rr = (1 - pan) / 2 ** .5, (1 + pan) / 2 ** .5
        ch += f',pan=stereo|c0={min(1, l):.3f}*c0|c1={min(1, rr):.3f}*c0,volume={db}dB,adelay={int(t * 1000)}:all=1[s{i}]'
        parts.append(ch); labs.append(f'[s{i}]')
    parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur}[out]')
    subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', str(d / 'mix.wav')], check=True)
    print(d / 'mix.wav')
if __name__ == '__main__': main()
