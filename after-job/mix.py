#!/usr/bin/env python3
"""Sound pass for "Send these 3 messages after every job" (AFTER, general value): VO + CC0 sound effects, no music.

Only real recordings (Kenney, OpenGameArt, Freesound; all CC0 1.0), no synthesised sounds. Every cue sits on a
visual moment of page.template.html, timed against audio/words.json.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 30.6
SWOOSH, SWIPE, QUICK, WOOSH = SE / 'whoosh/fs-169867-swoosh.ogg', SE / 'transition/fs-702773-swipe-wav.ogg', SE / 'whoosh/fs-683101-quick-woosh.ogg', SE / 'transition/fs-683096-woosh.ogg'
FFWD, REWIND = SE / 'glitch/fs-402451-fast-forward.ogg', SE / 'riser/fs-174363-rewind.ogg'
E = lambda n: EV / f'{n}.wav'

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    # kinetic intro: one hit per word group
    (0.00, E('impact-soft-1'), -18, 1.0, None, 0, 0),
    (0.55, E('impact-soft-3'), -17, 1.05, None, 0, 0),
    (1.63, E('impact-soft-1'), -18, 1.1, None, 0, 0),
    (2.27, E('impact-soft-3'), -16, 1.0, None, 0, 0),
    (2.42, E('check-mark'), -15, 1.0, None, 0, 0),           # job done
    (3.05, SWIPE, -17, 1.0, None, 0, 0),                     # into the thread
    (3.17, E('select-1'), -14, 1.0, None, -0.4, 0),          # step 1
    (4.55, E('keyboard-typing-6s'), -22, 1.0, 5.0, 0, 0.4),  # message 1 types
    (9.60, E('send-whoosh-up'), -18, 1.0, None, 0.3, 0),     # sent
    (9.67, E('select-1'), -14, 1.06, None, 0, 0),            # step 2
    (11.15, E('keyboard-typing-6s'), -22, 1.0, 4.2, 0, 0.4), # message 2
    (15.35, E('pop-2'), -15, 1.0, None, 0.3, 0),             # review link
    (16.60, E('send-whoosh-up'), -18, 1.04, None, 0.3, 0),
    (16.66, E('select-1'), -14, 1.12, None, 0.4, 0),         # step 3
    (18.75, E('keyboard-typing-6s'), -22, 1.0, 4.4, 0, 0.4), # message 3
    (23.20, E('send-whoosh-up'), -18, 1.08, None, 0.3, 0),
    (23.30, E('success-2'), -15, 1.0, None, 0, 0),           # 3 messages · 2 minutes
    (25.10, SWIPE, -18, 1.0, None, 0, 0),                    # CTA
    (25.70, E('pop-1'), -14, 1.0, None, 0, 0),
    (27.00, E('paper-handle-2'), -16, 1.0, None, 0.3, 0),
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
