#!/usr/bin/env python3
"""Sound pass for "Why customers leave your website" "Why you have so few Google reviews" (REVIEW): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of web/shots.js, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 26.6
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.12, E('pop-2'), -17, 1.0, None, 0, 0), (0.40, E('hover-1'), -18, 1.0, None, 0.3, 0),
    (3.43, SWIPE, -17, 1.0, None, 0, 0), (3.52, E('pop-1'), -15, 1.0, None, 0, 0),
    *[(3.80 + i * .15, E('key-press'), -12, 1.0 + i * .08, None, -0.3 + i * .3, 0) for i in range(3)],
    # Q1
    (4.73, SWIPE, -17, 1.05, None, 0, 0), (4.80, E('select-1'), -13, 1.0, None, -0.3, 0),
    (5.00, E('coins-handful-2'), -18, 1.15, None, 0.2, 0),
    (5.84, E('pop-1'), -15, 1.0, None, 0, 0), (7.62, E('pop-2'), -17, 1.25, None, 0.3, 0),
    # Q2
    (8.53, SWIPE, -17, 1.0, None, 0, 0), (8.64, E('select-1'), -13, 1.1, None, -0.3, 0),
    (10.90, E('slide-1'), -17, 1.0, None, 0.3, 0), (11.00, E('error-2'), -15, 1.0, None, -0.4, 0),
    (11.68, E('click-soft'), -9, 1.0, None, 0.3, 0),
    *[(11.95 + i * .1, E('pop-2'), -16, 1.0 + i * .07, None, 0.3, 0) for i in range(5)],
    # Q3
    (13.18, SWIPE, -17, 0.95, None, 0, 0), (13.28, E('select-1'), -13, 1.2, None, -0.3, 0),
    (14.30, E('keyboard-typing-1s'), -19, 1.0, 0.55, 0, 0.15), (14.90, E('notification-1'), -15, 1.0, None, 0, 0),
    (16.70, E('slide-2'), -18, 1.0, None, 0.5, 0), (17.40, E('pop-2'), -17, 1.1, None, 0.4, 0),
    # payoff
    (18.48, SWIPE, -17, 1.0, None, 0, 0),
    *[(19.0 + i * .4, E('pop-1'), -16, 1.0 + i * .06, None, -0.2 + i * .1, 0) for i in range(5)],
    (19.60, QUICK, -16, 1.2, None, 0.4, 0), (19.65, E('success-1'), -14, 1.0, None, 0.4, 0),
    (20.66, E('select-2'), -14, 1.0, None, 0.4, 0), (20.85, E('clock-tick'), -18, 1.0, None, 0.4, 0), (21.15, E('clock-tick'), -18, 1.0, None, 0.4, 0),
    # score + CTA
    (22.25, QUICK, -19, 1.0, None, 0, 0), (22.34, E('pop-2'), -17, 1.0, None, 0, 0),
    *[(22.60 + i * .1, E('key-press'), -13, 1.0 + i * .06, None, -0.3 + i * .2, 0) for i in range(4)],
    (23.80, E('impact-soft-3'), -13, 1.0, None, 0, 0), (23.85, E('pop-1'), -14, 1.1, None, 0, 0),
]


def main():
    args = ['ffmpeg', '-v', 'error', '-y', '-i', str(HERE / 'vo.mp3')]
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
