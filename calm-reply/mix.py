#!/usr/bin/env python3
"""Sound pass for "An angry review at 11 p.m." (CALM, Claude at work, stickman story, z-one.dev theme): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of web/shots.js, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 32.0
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.70, E('notification-2'), -15, 1.0, None, 0, 0),         # phone buzz: new review
    (0.75, E('pop-1'), -16, 1.0, None, 0, 0),
    (1.10, E('error-1'), -17, 0.9, None, 0, 0),                # his face drops
    (2.83, SWIPE, -17, 1.0, None, 0, 0),                       # phone close-up
    (4.54, SWIPE, -17, 1.05, None, 0, 0),
    (4.65, E('keyboard-typing-fast-4s'), -18, 1.0, 1.1, 0, 0.2),   # angry thumbs
    (5.75, E('paper-rip'), -15, 1.0, None, 0, 0),              # big X
    (6.56, SWIPE, -17, 1.0, None, 0, 0),                       # into Claude
    (7.10, E('pop-2'), -15, 1.0, None, 0.2, 0),                # review pasted
    (8.90, E('slide-2'), -19, 1.0, None, 0, 0),                # prompt card
    (9.00, E('keyboard-typing-6s'), -22, 1.0, 6.0, 0, 0.4),    # prompt types
    (15.0, E('keyboard-typing-6s'), -22, 1.04, 4.0, 0, 0.4),
    (18.90, E('send-whoosh-up'), -18, 1.0, None, 0.2, 0),      # sent
    (19.22, SWIPE, -17, 1.0, None, 0, 0),
    (19.30, E('notification-3'), -15, 1.0, None, -0.2, 0),     # calm answer
    (20.60, E('pencil-write'), -19, 1.0, 0.7, 0, 0.2),         # change one word
    (22.60, E('slide-1'), -18, 1.0, None, 0, 0),               # morning
    (23.32, E('click-soft'), -9, 1.0, None, 0.2, 0),           # post
    (23.40, E('success-1'), -14, 1.0, None, 0, 0),
    (24.26, SWIPE, -17, 1.0, None, 0, 0),                      # next customer
    (24.50, E('pop-1'), -16, 1.0, None, 0, 0),
    (25.60, E('pop-2'), -17, 1.2, None, 0.3, 0),               # smile
    (27.06, SWIPE, -18, 1.0, None, 0, 0),                      # CTA
    (27.20, E('slide-1'), -16, 1.0, None, -0.3, 0),
    (27.50, E('paper-handle-2'), -16, 1.0, None, 0.4, 0),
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
