#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 99.0

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (1.20, 'pop/kenney-interface-drop-001.ogg', -28, 1.00, None, -0.40, 0),
    (1.42, 'pop/kenney-interface-drop-001.ogg', -28, 1.05, None, -0.28, 0),
    (1.64, 'pop/kenney-interface-drop-001.ogg', -28, 1.10, None, -0.16, 0),
    (1.86, 'pop/kenney-interface-drop-001.ogg', -28, 1.15, None, -0.04, 0),
    (2.08, 'pop/kenney-interface-drop-001.ogg', -28, 1.20, None, 0.08, 0),
    (2.30, 'pop/kenney-interface-drop-001.ogg', -28, 1.25, None, 0.20, 0),
    (2.52, 'pop/kenney-interface-drop-001.ogg', -28, 1.30, None, 0.32, 0),
    (2.80, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -22, 1.00, None, 0.30, 0),
    (4.10, 'whoosh/fs-683101-quick-woosh.ogg', -24, 1.00, None, 0.20, 0),
    (5.00, 'kit/pop.ogg', -24, 1.00, None, 0.30, 0),
    (5.45, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -23, 0.95, None, 0.00, 0),
    (7.85, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -22, 1.05, None, 0.00, 0),
    (11.00, 'kit/tick.ogg', -22, 1.00, None, -0.30, 0),
    (13.00, 'transition/kenney-interface-scroll-001.ogg', -26, 1.00, None, 0.00, 0),
    (15.28, 'kit/pop.ogg', -23, 1.00, None, -0.50, 0),
    (16.08, 'kit/pop.ogg', -23, 1.08, None, -0.50, 0),
    (16.80, 'kit/pop.ogg', -23, 1.16, None, -0.50, 0),
    (17.52, 'kit/pop.ogg', -23, 1.24, None, -0.50, 0),
    (18.00, 'whoosh/fs-683101-quick-woosh.ogg', -23, 1.10, None, 0.00, 0),
    (18.45, 'ding/kenney-interface-glass-001.ogg', -22, 1.00, None, 0.00, 0),
    (21.00, 'tick/fs528561.ogg', -21, 1.00, None, 0.00, 0),
    (21.90, 'tick/fs528561.ogg', -21, 1.08, None, 0.00, 0),
    (22.85, 'tick/fs528561.ogg', -21, 1.16, None, 0.00, 0),
    (24.05, 'tick/fs528561.ogg', -21, 1.24, None, 0.00, 0),
    (26.85, 'kit/click.ogg', -18, 1.00, None, 0.00, 0),
    (27.05, 'transition/kenney-interface-scroll-001.ogg', -26, 1.05, None, 0.00, 0),
    (28.65, 'kit/click.ogg', -18, 1.00, None, -0.20, 0),
    (29.10, 'typing/fs-79388-keyboard-typing-wav.ogg', -30, 1.00, 3.8, 0.00, 0.3),
    (30.60, 'pop/kenney-interface-pluck-001.ogg', -24, 1.00, None, 0.00, 0),
    (31.40, 'pop/kenney-interface-pluck-001.ogg', -24, 1.19, None, 0.00, 0),
    (34.30, 'kit/click.ogg', -20, 1.00, None, 0.00, 0),
    (34.40, 'typing/fs-447909-keyboard-typing.ogg', -30, 1.00, 0.35, 0.00, 0.1),
    (36.25, 'kit/click.ogg', -20, 1.05, None, 0.20, 0),
    (36.80, 'kit/click.ogg', -20, 1.10, None, 0.20, 0),
    (37.90, 'kit/click.ogg', -17, 1.00, None, 0.20, 0),
    (38.05, 'ding/kenney-interface-confirmation-001.ogg', -20, 1.00, None, 0.30, 0),
    (38.50, 'kit/pop.ogg', -24, 1.00, None, 0.00, 0),
    (39.60, 'kit/pop.ogg', -25, 0.90, None, 0.20, 0),
    (41.20, 'transition/kenney-interface-scroll-001.ogg', -26, 1.00, None, 0.00, 0),
    (43.55, 'whoosh/fs830856.ogg', -26, 1.20, None, -0.30, 0),
    (44.69, 'pop/kenney-interface-pluck-001.ogg', -22, 1.00, None, 0.10, 0),
    (45.73, 'pop/kenney-interface-pluck-001.ogg', -22, 1.19, None, 0.10, 0),
    (46.69, 'pop/kenney-interface-pluck-001.ogg', -22, 1.41, None, 0.10, 0),
    (47.25, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -28, 1.10, None, 0.30, 0),
    (47.30, 'ding/kenney-interface-glass-001.ogg', -23, 1.20, None, 0.30, 0),
    (48.30, 'kit/pop.ogg', -25, 1.00, None, 0.40, 0),
    (51.70, 'transition/kenney-interface-scroll-001.ogg', -26, 1.00, None, 0.00, 0),
    (51.90, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -24, 1.00, None, 0.00, 0),
    (52.65, 'kit/click.ogg', -19, 1.00, None, 0.00, 0),
    (53.50, 'kit/pop.ogg', -24, 1.00, None, 0.20, 0),
    (54.10, 'kit/click.ogg', -18, 1.00, None, 0.00, 0),
    (54.25, 'ding/kenney-interface-confirmation-001.ogg', -21, 1.00, None, 0.00, 0),
    (54.50, 'whoosh/fs-683101-quick-woosh.ogg', -25, 0.90, None, 0.00, 0),
    (55.00, 'kit/tick.ogg', -22, 1.00, None, 0.00, 0),
    (56.67, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -22, 1.00, None, 0.40, 0),
    (57.55, 'kit/pop.ogg', -23, 1.10, None, 0.40, 0),
    (59.30, 'kit/pop.ogg', -24, 1.20, None, 0.40, 0),
    (61.00, 'transition/kenney-interface-scroll-001.ogg', -26, 1.00, None, 0.00, 0),
    (63.40, 'kit/tick.ogg', -22, 1.00, None, 0.00, 0),
    (65.50, 'kit/tick.ogg', -22, 1.12, None, 0.00, 0),
    (66.30, 'pop/kenney-interface-pluck-001.ogg', -23, 1.00, None, 0.40, 0),
    (66.58, 'pop/kenney-interface-pluck-001.ogg', -23, 1.12, None, 0.40, 0),
    (66.86, 'pop/kenney-interface-pluck-001.ogg', -23, 1.24, None, 0.40, 0),
    (68.10, 'transition/kenney-interface-scroll-001.ogg', -26, 1.05, None, 0.00, 0),
    (68.45, 'ui-blip/kenney-digital-twotone1.ogg', -27, 1.00, None, 0.30, 0),
    (69.00, 'kit/pop.ogg', -21, 1.05, None, 0.30, 0),
    (71.10, 'transition/kenney-interface-scroll-001.ogg', -26, 1.00, None, 0.00, 0),
    (74.46, 'kit/tick.ogg', -22, 1.00, None, 0.00, 0),
    (75.74, 'kit/tick.ogg', -22, 1.12, None, 0.00, 0),
    (77.10, 'kit/pop.ogg', -22, 1.00, None, 0.40, 0),
    (79.30, 'kit/pop.ogg', -22, 1.10, None, 0.40, 0),
    (79.65, 'kit/pop.ogg', -23, 1.20, None, 0.40, 0),
    (81.60, 'transition/kenney-interface-scroll-001.ogg', -26, 1.00, None, 0.00, 0),
    (83.98, 'tick/fs528561.ogg', -22, 1.00, None, 0.00, 0),
    (84.70, 'tick/fs528561.ogg', -22, 1.08, None, 0.00, 0),
    (85.50, 'tick/fs528561.ogg', -22, 1.16, None, 0.00, 0),
    (85.74, 'tick/fs528561.ogg', -22, 1.24, None, 0.00, 0),
    (86.40, 'kit/pop.ogg', -22, 1.00, None, 0.40, 0),
    (86.80, 'typing/fs-511418-data-reveal-sound.ogg', -30, 1.00, 1.1, 0.30, 0.3),
    (88.90, 'kit/pop.ogg', -24, 1.10, None, 0.30, 0),
    (90.85, 'kit/pop.ogg', -23, 1.20, None, 0.30, 0),
    (92.20, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -22, 0.90, None, 0.00, 0),
    (92.50, 'ding/fs-349504-triangle-open-04.ogg', -22, 1.00, None, 0.00, 0),
    (95.60, 'kit/tick.ogg', -24, 1.00, None, 0.00, 0),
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
    args += ['-i', str(HERE / 'music.wav')]
    parts.append(f'[{len(CUES) + 1}:a]aresample=48000,volume=-22dB[mus]'); labels.append('[mus]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0[sfx]')
    parts.append('[vo][sfx]amix=inputs=2:normalize=0,atrim=0:%.3f[out]' % DUR)
    args += ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', str(HERE / 'mix.wav')]
    subprocess.run(args, check=True)
    print('mix.wav written')


if __name__ == '__main__':
    sys.exit(main())
