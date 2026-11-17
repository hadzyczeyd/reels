#!/usr/bin/env python3
"""Sound pass for "Why customers leave your website" ep. 4 (FIX, Frame C self-test, z-one.dev theme): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of web/shots.js, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 28.4
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    # 1 · hook: title, the 20 s ring appears
    (0.10, E('pop-2'), -17, 1.0, None, 0, 0),
    (1.30, E('select-2'), -15, 1.0, None, 0, 0),
    # 2 · "This guy is your customer." he pops in, the clock starts
    (2.51, SWIPE, -17, 1.0, None, 0, 0),
    (2.60, E('pop-1'), -14, 1.0, None, 0, 0),
    (3.05, E('pop-2'), -18, 1.1, None, 0, 0),
    # 3 · check 1: first line (cross, then the clear line and a tick)
    (4.33, SWIPE, -17, 1.05, None, 0, 0),
    (5.20, E('pencil-write'), -20, 1.0, 0.8, 0, 0.2),
    (5.90, E('error-2'), -17, 1.0, None, 0.3, 0),
    (6.60, E('slide-2'), -19, 1.0, None, 0, 0),
    (7.00, E('check-mark'), -14, 1.0, None, 0.3, 0),
    (7.40, E('select-1'), -14, 1.0, None, 0.4, 0),
    # 4 · check 2: six links fold into one button
    (8.50, SWIPE, -17, 1.0, None, 0, 0),
    (9.90, E('slide-1'), -18, 1.0, None, 0, 0),
    (10.22, E('pop-1'), -14, 1.1, None, 0, 0),
    (10.40, E('select-1'), -14, 1.05, None, 0.4, 0),
    (10.60, E('check-mark'), -14, 1.05, None, 0.3, 0),
    # 5 · check 3: tap the number, it calls
    (11.52, SWIPE, -17, 1.05, None, 0, 0),
    (12.82, E('click-soft'), -9, 1.0, None, -0.2, 0),
    (12.92, E('modal-open'), -16, 1.0, None, 0, 0),
    (13.15, E('check-mark'), -14, 1.1, None, 0.3, 0),
    (13.20, E('select-1'), -14, 1.1, None, 0.4, 0),
    # 6 · check 4: mobile data, the page snaps in
    (13.84, SWIPE, -17, 0.95, None, 0, 0),
    (15.25, QUICK, -18, 1.1, None, 0, 0),
    (15.60, E('pop-2'), -14, 1.0, None, 0, 0),
    (16.80, E('check-mark'), -14, 1.15, None, 0.3, 0),
    (16.90, E('select-1'), -14, 1.15, None, 0.4, 0),
    # 7 · payoff: he taps Book a time, booked, the clock stops
    (17.75, SWIPE, -17, 1.0, None, 0, 0),
    (19.32, E('click-soft'), -9, 1.05, None, 0, 0),
    (19.72, E('success-1'), -12, 1.0, None, 0, 0),
    (19.75, E('pop-1'), -16, 1.2, None, 0, 0),
    # 8 · score card + CTA
    (21.55, SWIPE, -18, 1.0, None, 0, 0),
    *[(21.60 + i * .12, E('pop-2'), -18, 1.0 + i * .06, None, -0.3 + i * .2, 0) for i in range(4)],
    (22.20, E('select-2'), -15, 1.0, None, 0, 0),
    (23.08, SWIPE, -18, 1.05, None, 0, 0),
    (23.15, E('slide-1'), -16, 1.0, None, -0.3, 0),
    (23.45, E('paper-handle-2'), -16, 1.0, None, 0.4, 0),
    *[(24.10 + i * .3, E('click-soft'), -16, 1.0 + i * .06, None, 0.4, 0) for i in range(4)],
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
