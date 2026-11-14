#!/usr/bin/env python3
"""Sound pass for "Why customers leave your website" ep. 3 (NIGHT, z-one.dev theme): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of web/shots.js, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 43.3
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    # 1 · "Your website closes at 4." the sign swings, flips to CLOSED
    (0.20, E('pop-2'), -17, 1.0, None, 0, 0),
    (0.35, E('slide-2'), -22, 0.9, None, 0, 0),
    (1.36, E('click-sharp'), -11, 1.0, None, 0, 0),
    (1.40, E('impact-soft-3'), -14, 1.0, None, 0, 0),
    # 2 · "Your customers don't." windows light up
    (1.98, SWIPE, -17, 1.0, None, 0, 0),
    (2.08, E('pop-1'), -16, 1.0, None, 0, 0),
    *[(2.25 + i * .16, E('key-press'), -15, 1.0 + i * .06, None, -0.4 + i * .16, 0) for i in range(6)],
    # 3 · "This guy wants a car service. It's 11 p.m."
    (3.74, SWIPE, -17, 1.05, None, 0, 0),
    (4.80, E('pop-1'), -15, 1.0, None, -0.3, 0),
    (6.00, E('select-1'), -14, 1.0, None, -0.4, 0),
    # 4 · "The website says, Call us Monday to Friday, 8 to 4."
    (7.08, SWIPE, -17, 0.95, None, 0, 0),
    (8.40, E('select-2'), -15, 1.0, None, 0, 0),
    (9.10, E('pencil-write'), -20, 1.0, 1.4, 0, 0.3),
    (10.30, E('pop-1'), -15, 1.1, None, 0.4, 0),
    # 5 · "So he waits." phone down, lights out
    (11.75, E('dry-thud'), -17, 1.0, None, 0, 0),
    (12.20, E('click-mouse'), -12, 0.9, None, -0.3, 0),
    # 6 · "Morning comes, he's at work, he forgets."
    (12.86, SWIPE, -17, 1.0, None, 0, 0),
    (12.95, E('pop-2'), -17, 1.0, None, 0, 0),
    (13.10, E('slide-1'), -19, 1.0, None, 0, 0),
    (14.00, E('keyboard-typing-3s'), -21, 1.0, 1.9, 0, 0.3),
    (14.30, E('pop-1'), -15, 1.0, None, -0.3, 0),
    (15.20, E('disappear'), -13, 1.0, None, -0.3, 0),
    # 7 · "Two days later, he books the shop that let him do it at night."
    (16.00, SWIPE, -17, 1.0, None, 0, 0),
    (16.35, E('page-turn'), -15, 1.0, None, 0, 0), (16.65, E('page-turn'), -15, 1.06, None, 0, 0),
    (17.03, QUICK, -18, 1.0, None, 0, 0),
    (18.60, E('pop-2'), -17, 1.2, None, 0.2, 0),
    # 8 · "Here's what they had: one button on top. Book a time."
    (19.60, SWIPE, -17, 1.0, None, 0, 0),
    (20.96, E('select-1'), -13, 1.0, None, 0.4, 0),
    (21.20, E('hover-1'), -16, 1.0, None, 0, 0),
    (22.32, E('click-soft'), -9, 1.0, None, 0, 0),
    # 9 · "Real free slots. He taps Saturday at 9."
    (23.61, E('select-1'), -13, 1.1, None, 0.4, 0),
    (23.70, E('hover-2'), -17, 1.0, None, 0, 0),
    (26.57, E('click-soft'), -9, 1.05, None, 0, 0),
    (26.60, E('pop-1'), -15, 1.2, None, 0, 0),
    # 10 · "A confirmation right away and a reminder the day before."
    (27.36, E('success-1'), -12, 1.0, None, 0, 0),
    (27.40, E('select-1'), -13, 1.2, None, 0.4, 0),
    (29.36, E('notification-1'), -13, 1.0, None, 0, 0),
    # 11 · "No call, no waiting. 30 seconds in bed."
    (30.90, SWIPE, -17, 1.0, None, 0, 0),
    (31.05, E('error-2'), -15, 1.0, None, -0.4, 0),
    (32.01, E('error-4'), -15, 1.0, None, 0.4, 0),
    (32.97, E('select-2'), -14, 1.0, None, 0, 0),
    (33.15, E('clock-tick'), -18, 1.0, None, 0, 0), (33.45, E('clock-tick'), -18, 1.0, None, 0, 0),
    (33.70, E('drop-item'), -18, 0.8, None, 0, 0),
    # 12 · "Same guy. Same need. Your website could take that booking tonight."
    (34.70, REWIND, -16, 1.05, 0.85, 0, 0.3),
    (34.90, E('pop-2'), -17, 1.0, None, 0, 0),
    (36.95, E('success-2'), -13, 1.0, None, 0, 0),
    (37.00, E('slide-2'), -18, 1.0, None, 0, 0),
    (37.10, E('pop-2'), -17, 1.00, None, -0.3, 0), (37.28, E('pop-2'), -17, 1.08, None, 0, 0), (37.46, E('pop-2'), -17, 1.16, None, 0.3, 0),
    # 13 · "Comment night …"
    (39.43, SWIPE, -18, 1.0, None, 0, 0),
    (39.55, E('slide-1'), -16, 1.0, None, -0.3, 0),
    (39.80, E('paper-handle-2'), -16, 1.0, None, 0.4, 0),
    (40.45, E('click-soft'), -16, 1.0, None, 0.4, 0), (40.75, E('click-soft'), -16, 1.06, None, 0.4, 0),
    (41.05, E('click-soft'), -16, 1.12, None, 0.4, 0), (41.35, E('click-soft'), -16, 1.18, None, 0.4, 0),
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
