#!/usr/bin/env python3
"""Sound pass for zone-blueprint (reel #7): VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html (header comment).
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 53.3

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.05, 'kit/tick.ogg', -22, 1.0, None, 0, 0),
    (2.3, 'ui-blip/kenney-digital-twotone1.ogg', -20, 1.0, None, 0.3, 0),
    (4.3, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -16, 1.0, None, 0, 0),
    (4.62, 'kit/whoosh.ogg', -18, 1.0, None, 0, 0),
    (4.7, 'kit/pop.ogg', -21, 1.0, None, -0.3, 0),
    (4.79, 'kit/pop.ogg', -21, 1.05, None, -0.19999999999999998, 0),
    (4.88, 'kit/pop.ogg', -21, 1.1, None, -0.09999999999999998, 0),
    (4.97, 'kit/pop.ogg', -21, 1.15, None, 5.551115123125783e-17, 0),
    (5.06, 'kit/pop.ogg', -21, 1.2, None, 0.10000000000000003, 0),
    (5.15, 'kit/pop.ogg', -21, 1.25, None, 0.2, 0),
    (5.24, 'kit/pop.ogg', -21, 1.3, None, 0.3000000000000001, 0),
    (5.36, 'click/kenney-interface-tick-001.ogg', -17, 1.0, None, 0, 0),
    (6.4, 'transition/fs-683096-woosh.ogg', -19, 1.0, None, 0, 0),
    (7.6, 'typing/fs-323432-typing.ogg', -24, 1.0, 1.35, 0, 0.3),
    (8.8, 'kit/tick.ogg', -17, 1.0, None, -0.2, 0),
    (9.68, 'kit/tick.ogg', -17, 1.1, None, 0.2, 0),
    (10.32, 'kit/pop.ogg', -18, 1.0, None, 0, 0),
    (10.9, 'click/kenney-interface-toggle-002.ogg', -16, 1.0, None, 0, 0),
    (11.5, 'whoosh/fs-683101-quick-woosh.ogg', -19, 1.0, None, 0, 0),
    (13.68, 'kit/pop.ogg', -17, 1.0, None, 0, 0),
    (15.12, 'click/kenney-interface-select-001.ogg', -15, 1.0, None, 0, 0),
    (15.6, 'ding/kenney-interface-confirmation-001.ogg', -18, 1.0, None, 0, 0),
    (16.2, 'whoosh/fs-683101-quick-woosh.ogg', -19, 1.05, None, 0, 0),
    (17.34, 'kit/pop.ogg', -22, 1.0, None, -0.2, 0),
    (17.41, 'kit/pop.ogg', -22, 1.04, None, 0.2, 0),
    (17.48, 'kit/pop.ogg', -22, 1.08, None, -0.2, 0),
    (17.55, 'kit/pop.ogg', -22, 1.12, None, 0.2, 0),
    (17.62, 'kit/pop.ogg', -22, 1.16, None, -0.2, 0),
    (17.69, 'kit/pop.ogg', -22, 1.2, None, 0.2, 0),
    (18.39, 'transition/kenney-interface-minimize-001.ogg', -17, 1.0, None, 0, 0),
    (18.8, 'kit/pop.ogg', -16, 0.9, None, 0, 0),
    (20.25, 'kit/click.ogg', -12, 1.0, None, 0, 0),
    (20.85, 'whoosh/fs-683101-quick-woosh.ogg', -19, 1.0, None, 0, 0),
    (22.95, 'kit/pop.ogg', -21, 1.0, None, 0, 0),
    (23.11, 'kit/pop.ogg', -21, 1.06, None, 0, 0),
    (23.27, 'kit/pop.ogg', -21, 1.12, None, 0, 0),
    (23.25, 'typing/fs-447909-keyboard-typing.ogg', -24, 1.0, 1.0, 0, 0.3),
    (24.35, 'kit/click.ogg', -13, 1.0, None, 0, 0),
    (24.62, 'ding/kenney-interface-confirmation-002.ogg', -16, 1.0, None, 0, 0),
    (25.8, 'whoosh/fs-683101-quick-woosh.ogg', -19, 0.95, None, 0, 0),
    (27.82, 'click/kenney-interface-tick-001.ogg', -14, 1.0, None, 0, 0),
    (28.2, 'transition/kenney-interface-maximize-005.ogg', -18, 1.0, None, 0, 0),
    (28.95, 'kit/tick.ogg', -19, 1.0, None, 0, 0),
    (29.55, 'transition/fs-786514-swoosh-v2.ogg', -17, 0.8, None, 0, 0),
    (30.3, 'kit/tick.ogg', -20, 1.0, None, 0, 0),
    (30.45, 'kit/tick.ogg', -20, 1.08, None, 0, 0),
    (32.4, 'whoosh/fs-683101-quick-woosh.ogg', -19, 1.0, None, 0, 0),
    (33.2, 'typing/fs-511418-data-reveal-sound.ogg', -22, 1.0, 1.5, 0, 0.3),
    (34.85, 'ui-blip/kenney-digital-pepsound1.ogg', -20, 1.0, None, 0.2, 0),
    (35.41, 'ui-blip/kenney-digital-pepsound2.ogg', -20, 1.0, None, 0.35, 0),
    (36.13, 'kit/tick.ogg', -17, 1.0, None, 0, 0),
    (37.17, 'kit/tick.ogg', -17, 1.08, None, 0, 0),
    (37.89, 'kit/tick.ogg', -17, 1.16, None, 0, 0),
    (38.85, 'whoosh/fs-683101-quick-woosh.ogg', -19, 1.05, None, 0, 0),
    (40.85, 'kit/pop.ogg', -20, 1.0, None, 0, 0),
    (41.01, 'kit/pop.ogg', -20, 1.05, None, 0, 0),
    (41.17, 'kit/pop.ogg', -20, 1.1, None, 0, 0),
    (41.33, 'kit/pop.ogg', -20, 1.15, None, 0, 0),
    (41.73, 'kit/tick.ogg', -20, 1.2, None, 0.3, 0),
    (41.9, 'kit/tick.ogg', -20, 1.24, None, 0.3, 0),
    (42.07, 'kit/tick.ogg', -20, 1.28, None, 0.3, 0),
    (42.24, 'kit/tick.ogg', -20, 1.3199999999999998, None, 0.3, 0),
    (43.33, 'ui-blip/kenney-digital-threetone1.ogg', -21, 1.0, None, 0, 0),
    (44.4, 'transition/kenney-interface-minimize-002.ogg', -17, 1.0, None, 0, 0),
    (45.0, 'kit/impact.ogg', -20, 1.0, None, 0, 0),
    (46.45, 'kit/riser.ogg', -21, 1.0, None, 0, 0),
    (46.6, 'kit/whoosh.ogg', -18, 1.0, None, 0, 0),
    (47.03, 'kit/pop.ogg', -23, 0.9, None, 0, 0),
    (47.16, 'kit/pop.ogg', -23, 0.9500000000000001, None, 0, 0),
    (47.29, 'kit/pop.ogg', -23, 1.0, None, 0, 0),
    (47.42, 'kit/pop.ogg', -23, 1.05, None, 0, 0),
    (47.55, 'kit/pop.ogg', -23, 1.1, None, 0, 0),
    (47.68, 'kit/pop.ogg', -23, 1.15, None, 0, 0),
    (48.37, 'kit/whoosh.ogg', -19, 1.0, None, 0, 0),
    (48.85, 'kit/impact.ogg', -14, 1.0, None, 0, 0),
    (50.05, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -19, 1.0, None, 0, 0),
    (50.9, 'kit/pop.ogg', -19, 1.0, None, 0, 0),
    (51.4, 'ding/fs-349504-triangle-open-04.ogg', -20, 1.0, None, 0, 0),
]


def main():
    args = ['ffmpeg', '-v', 'error', '-y', '-i', str(HERE / 'vo.mp3')]
    for c in CUES:
        args += ['-i', str(SFX / c[1])]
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
