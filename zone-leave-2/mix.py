#!/usr/bin/env python3
"""Sound pass for "Why customers leave your website" ep. 2: VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of web/shots.js, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 39.0
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    # A · he hits send on the couch, the plane launches, "He asked you."
    (0.18, E('pop-2'), -17, 1.0, None, 0, 0),
    (0.50, E('click-mouse'), -12, 1.0, None, 0.1, 0),
    (0.62, SWOOSH, -13, 1.15, 1.2, 0.3, 0.3),
    # B · "Two hours later" the clock fast-forwards
    (2.02, FFWD, -17, 1.0, 1.0, 0, 0.25),
    (2.30, E('pop-1'), -15, 1.0, None, 0, 0),
    # C · he booked someone else: whip, stamp, "He booked them."
    (3.18, SWIPE, -16, 1.0, None, 0, 0),
    (3.27, E('pop-2'), -17, 1.1, None, 0, 0),
    (3.36, E('stamp-thud'), -9, 1.0, None, 0, 0),
    (3.38, E('impact-soft-2'), -15, 1.0, None, 0, 0),
    # D · "Here's why." rewind
    (4.48, REWIND, -15, 1.0, 0.95, 0, 0.3),
    # E · "He hits send."
    (5.40, QUICK, -20, 1.0, None, 0, 0),
    (6.16, E('click-mouse'), -10, 1.0, None, 0, 0),
    (6.30, QUICK, -15, 1.25, None, 0.2, 0),
    # F · "And nothing." tumbleweed, no message, no email, "did it even go through?"
    (7.05, E('paper-crumple'), -22, 0.8, 1.15, -0.4, 0.4),
    (8.40, E('error-2'), -15, 1.0, None, -0.4, 0),
    (9.28, E('error-4'), -15, 1.0, None, 0.4, 0),
    (10.24, E('question'), -14, 1.0, None, 0, 0),
    (10.62, E('click-soft'), -16, 1.0, None, 0, 0), (10.92, E('click-soft'), -16, 1.05, None, 0, 0),
    (11.22, E('click-soft'), -16, 1.1, None, 0, 0), (11.52, E('click-soft'), -16, 1.15, None, 0, 0),
    # G · "So he asks the next shop too."
    (11.62, SWIPE, -16, 0.95, None, 0, 0),
    (12.06, SWOOSH, -15, 1.25, 1.0, 0.3, 0.3),
    (12.88, E('impact-wood-light'), -12, 1.0, None, 0.5, 0),
    (12.92, E('drop-item'), -16, 1.0, None, 0.5, 0),
    # H · "Your inquiry lands in an inbox nobody checks."
    (13.70, SWIPE, -16, 1.05, None, 0, 0),
    (14.05, E('paper-handle-1'), -18, 1.0, None, 0, 0),
    (14.64, E('drop-item'), -13, 1.0, None, 0, 0),
    (15.85, E('clock-tick'), -18, 0.9, None, -0.3, 0), (16.40, E('clock-tick'), -18, 0.9, None, -0.3, 0),
    (15.90, E('slide-1'), -24, 0.7, None, 0.5, 0),
    # I · "When you finally reply," the owner rushes in and types
    (16.93, WOOSH, -14, 1.1, None, 0.4, 0),
    (17.28, E('dry-thud'), -15, 1.0, None, 0, 0),
    (17.40, E('keyboard-typing-1s'), -17, 1.0, None, 0, 0.2),
    # J · "Let us know when works for you."
    (18.50, QUICK, -20, 1.0, None, 0, 0),
    (19.02, E('notification-1'), -15, 1.0, None, 0, 0),
    (20.30, E('question'), -18, 0.9, None, 0.3, 0),
    # K · "Now he has to do the work. He doesn't."
    (20.70, SWIPE, -16, 1.0, None, 0, 0),
    (21.10, E('pop-1'), -15, 1.00, None, -0.3, 0), (21.45, E('pop-1'), -15, 1.08, None, 0.3, 0),
    (21.80, E('pop-1'), -15, 1.16, None, -0.3, 0), (22.10, E('pop-1'), -15, 1.24, None, 0.3, 0),
    (22.73, E('pop-2'), -14, 1.0, None, -0.3, 0), (22.77, E('pop-2'), -14, 1.1, None, 0.3, 0),
    (22.81, E('pop-2'), -14, 1.2, None, -0.2, 0), (22.85, E('pop-2'), -14, 1.3, None, 0.2, 0),
    (22.76, E('slide-1'), -16, 1.0, None, 0.4, 0),
    (23.36, E('dry-thud'), -14, 1.0, None, 0.6, 0),
    # L · "The other shop answered in ten minutes:"
    (23.56, SWIPE, -16, 0.95, None, 0, 0),
    (23.70, E('keyboard-typing-fast-4s'), -20, 1.0, 1.6, 0, 0.3),
    (25.00, E('select-1'), -13, 1.0, None, 0.4, 0),
    (25.36, QUICK, -15, 1.2, None, 0.4, 0),
    # M · the clear reply, the highlight, his "Yes", booked
    (25.90, QUICK, -20, 1.0, None, 0, 0),
    (25.98, E('notification-1'), -14, 1.05, None, 0, 0),
    (27.02, E('select-2'), -17, 1.0, None, 0, 0),
    (29.36, E('key-press'), -10, 1.0, None, 0, 0), (29.68, E('key-press'), -10, 1.05, None, 0, 0), (29.95, E('key-press'), -10, 1.1, None, 0, 0),
    (30.38, QUICK, -15, 1.3, None, 0.3, 0),
    (30.42, E('success-1'), -14, 1.0, None, 0.2, 0),
    (30.85, E('success-2'), -13, 1.0, None, 0, 0),
    # O · "Same guy, same need. Three small fixes and he books with you."
    (31.10, REWIND, -16, 1.05, 0.85, 0, 0.3),
    (31.25, E('pop-2'), -17, 1.0, None, -0.4, 0), (32.16, E('pop-2'), -17, 1.1, None, 0.4, 0),
    (32.88, SWIPE, -18, 1.0, None, 0, 0),
    (33.05, E('select-1'), -14, 1.00, None, -0.4, 0), (33.37, E('select-1'), -14, 1.12, None, 0.4, 0), (33.69, E('select-1'), -14, 1.26, None, -0.4, 0),
    (34.41, E('success-2'), -12, 1.0, None, 0, 0),
    (34.52, E('pop-1'), -15, 1.0, None, 0.5, 0),
    # P · "Comment book …"
    (35.30, SWIPE, -18, 1.0, None, 0, 0),
    (35.40, E('slide-2'), -16, 1.0, None, -0.3, 0),
    (35.65, E('paper-handle-2'), -16, 1.0, None, 0.4, 0),
    (36.32, E('click-soft'), -16, 1.0, None, 0.4, 0), (36.62, E('click-soft'), -16, 1.06, None, 0.4, 0),
    (36.92, E('click-soft'), -16, 1.12, None, 0.4, 0), (37.22, E('click-soft'), -16, 1.18, None, 0.4, 0),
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
