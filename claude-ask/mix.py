#!/usr/bin/env python3
"""Sound pass for "Let it ask you first" (ASK, Claude at work): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of page.template.html, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 29.6
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.10, E('keyboard-typing-fast-4s'), -21, 1.0, 1.4, 0, 0.3),
    (1.52, E('paper-rip'), -17, 1.1, None, 0, 0),
    (2.08, E('pop-1'), -15, 1.0, None, 0, 0),
    (3.84, E('select-2'), -15, 1.0, None, 0, 0),
    (6.00, E('slide-2'), -19, 1.0, None, 0, 0),
    (6.24, E('keyboard-typing-3s'), -21, 1.0, 3.0, 0, 0.4),
    (9.30, E('keyboard-typing-1s'), -21, 1.0, 0.8, 0, 0.3),
    (11.52, E('notification-3'), -15, 1.00, None, -0.3, 0), (12.56, E('notification-3'), -15, 1.06, None, -0.3, 0), (13.68, E('notification-3'), -15, 1.12, None, -0.3, 0),
    (15.40, E('pop-2'), -15, 1.00, None, 0.3, 0), (15.75, E('pop-2'), -15, 1.08, None, 0.3, 0), (16.10, E('pop-2'), -15, 1.16, None, 0.3, 0),
    (16.95, QUICK, -18, 1.0, None, 0, 0), (17.40, E('slide-1'), -18, 1.0, None, 0.3, 0),
    (18.90, E('paper-rip'), -18, 0.95, None, -0.3, 0),
    (20.89, E('pop-1'), -15, 1.00, None, -0.3, 0), (21.61, E('pop-1'), -15, 1.06, None, 0, 0), (22.41, E('pop-1'), -15, 1.12, None, 0.3, 0), (23.29, E('pop-1'), -15, 1.18, None, -0.3, 0),
    (24.60, QUICK, -18, 1.0, None, 0, 0), (25.36, E('impact-soft-3'), -13, 1.0, None, 0, 0), (25.40, E('pop-1'), -14, 1.1, None, 0, 0),
    (26.60, E('slide-2'), -17, 1.0, None, 0, 0), (26.75, E('paper-handle-2'), -17, 1.0, None, 0, 0),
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
