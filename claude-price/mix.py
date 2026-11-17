#!/usr/bin/env python3
"""Sound pass for "Price list to website text" (PRICE, Claude at work): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of page.template.html, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 28.0
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.05, E('paper-handle-1'), -18, 1.0, None, 0, 0),        # the price list
    (0.30, E('pop-2'), -18, 1.0, None, 0, 0),                 # camera frame
    (1.25, E('click-sharp'), -11, 0.85, None, 0, 0),          # shutter
    (2.12, QUICK, -18, 1.0, None, 0, 0),                      # photo flies into the chat
    (2.90, E('drop-item'), -17, 1.0, None, 0, 0),
    (4.55, E('select-2'), -15, 1.0, None, 0, 0),              # input lights up
    (6.60, E('slide-2'), -19, 1.0, None, 0, 0),               # prompt card
    (6.75, E('keyboard-typing-6s'), -21, 1.0, 7.4, 0, 0.5),   # the prompt types
    (14.30, SWIPE, -17, 1.0, None, 0, 0),                     # result
    *[(15.40 + i * .28, E('pop-2'), -16, 1.0 + i * .06, None, 0.3, 0) for i in range(4)],
    (17.60, E('slide-1'), -18, 1.0, None, 0, 0),              # website text
    (19.26, SWIPE, -17, 1.05, None, 0, 0),                    # one rule
    (20.35, E('pop-1'), -15, 1.0, None, 0, 0),
    *[(20.70 + i * .5, E('check-mark'), -14, 1.0 + i * .05, None, 0.2, 0) for i in range(4)],
    (23.75, SWIPE, -18, 1.0, None, 0, 0),                     # CTA
    (24.25, E('pop-1'), -14, 1.0, None, 0, 0),
    (25.40, E('paper-handle-2'), -16, 1.0, None, 0.3, 0),
]


def main():
    args = ['ffmpeg', '-v', 'error', '-y', '-i', str(HERE / 'vo/vo.wav')]
    for c in CUES:
        args += ['-i', str(c[1])]
    parts = ['[0:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=%.3f[vo]' % DUR]
    labels = []
    for i, (t, f, db, r, trim, pan, fo) in enumerate(CUES, start=1):
        ch = f'[{i}:a]aresample=48000,aformat=channel_layouts=mono'
        if r != 1.0:
            ch += f',asetrate={48000 * r:.0f},aresample=48000'
        if trim:
            ch += f',atrim=0:{trim}'
            if fo:
                ch += f',afade=t=out:st={trim - fo:.3f}:d={fo}'
        l, rr = (1 - pan) / 2 ** 0.5, (1 + pan) / 2 ** 0.5
        ch += f',pan=stereo|c0={min(1, l):.3f}*c0|c1={min(1, rr):.3f}*c0,volume={db}dB,adelay={int(t * 1000)}:all=1[s{i}]'
        parts.append(ch)
        labels.append(f'[s{i}]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0[sfx]')
    parts.append('[vo][sfx]amix=inputs=2:normalize=0,atrim=0:%.3f[out]' % DUR)
    args += ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', str(HERE / 'mix.wav')]
    subprocess.run(args, check=True)
    print('mix.wav written')


if __name__ == '__main__':
    sys.exit(main())
