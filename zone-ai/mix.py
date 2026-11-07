#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 52.6

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.05, 'typing/fs-447909-keyboard-typing.ogg', -22, 1.0, 3.2, 0.1, 0.25),   # question types
    (3.40, 'click/kenney-interface-click-001.ogg', -15, 1.0, None, 0.2, 0),       # send
    (4.08, 'ding/kenney-interface-glass-001.ogg', -16, 1.00, None, -0.2, 0),      # three names
    (4.36, 'ding/kenney-interface-glass-001.ogg', -16, 1.12, None, 0.0, 0),
    (4.64, 'ding/kenney-interface-glass-001.ogg', -16, 1.26, None, 0.2, 0),
    (5.36, 'pop/kenney-interface-drop-001.ogg', -17, 0.8, None, 0, 0),            # "Yours" slot
    (5.84, 'glitch/kenney-interface-glitch-002.ogg', -14, 1.0, None, 0, 0),       # glitch out
    (6.20, 'glitch/kenney-sci-computernoise-001.ogg', -22, 1.0, 0.5, 0, 0.2),
    (6.50, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -19, 0.9, None, 0, 0), # not mentioned
    (6.95, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),                                            # to the search bar
    (7.20, 'kit/whoosh.ogg', -19, 1.1, None, 0, 0),
    (8.60, 'kit/tick.ogg', -16, 1.2, None, 0, 0),
    (9.55, 'kit/riser.ogg', -20, 1.0, None, 0, 0),                                # "here's what it reads"
    (9.75, 'transition/kenney-interface-maximize-005.ogg', -18, 1.0, None, 0, 0),  # page explodes
    (10.70, 'pop/kenney-interface-pluck-001.ogg', -19, 1.00, 0.3, 0.3, 0),        # five labels
    (10.82, 'pop/kenney-interface-pluck-001.ogg', -19, 1.12, None, 0.3, 0),
    (10.94, 'pop/kenney-interface-pluck-001.ogg', -19, 1.26, None, 0.3, 0),
    (11.06, 'pop/kenney-interface-pluck-001.ogg', -19, 1.41, None, 0.3, 0),
    (11.18, 'pop/kenney-interface-pluck-001.ogg', -19, 1.59, None, 0.3, 0),
    (12.10, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.0, None, 0, 0),           # 01 to the front
    (15.10, 'kit/tick.ogg', -17, 1.0, None, 0, 0),
    (16.10, 'kit/tick.ogg', -17, 1.12, None, 0, 0),
    (17.45, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.05, None, 0, 0),           # 02 reviews
    (18.10, 'kit/pop.ogg', -18, 1.00, None, -0.2, 0),
    (18.50, 'kit/pop.ogg', -18, 1.08, None, 0.0, 0),
    (18.90, 'kit/pop.ogg', -18, 1.16, None, 0.2, 0),
    (23.05, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.1, None, 0, 0),            # 03 mentions
    (23.70, 'impact/kenney-impact-impactsoft-heavy-001.ogg', -21, 1.0, None, 0, 0),
    (27.30, 'kit/pop.ogg', -17, 1.00, None, -0.3, 0),
    (28.25, 'kit/pop.ogg', -17, 1.10, None, -0.1, 0),
    (28.98, 'kit/pop.ogg', -17, 1.20, None, 0.1, 0),
    (29.70, 'kit/pop.ogg', -17, 1.30, None, 0.3, 0),
    (30.55, 'ui-blip/kenney-digital-threetone1.ogg', -20, 1.0, None, 0, 0),       # AI trusts them
    (33.05, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.15, None, 0, 0),           # 04 structured data
    (33.40, 'typing/fs-416777-digital-typing-wav.ogg', -25, 1.0, 1.8, 0, 0.2),
    (35.89, 'tick/fs528561.ogg', -15, 1.00, None, 0.2, 0),
    (36.37, 'tick/fs528561.ogg', -15, 1.12, None, 0.2, 0),
    (37.09, 'tick/fs528561.ogg', -15, 1.26, None, 0.2, 0),
    (38.45, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.2, None, 0, 0),            # 05 FAQ
    (40.20, 'kit/pop.ogg', -18, 1.0, None, 0, 0),
    (40.90, 'ding/kenney-interface-confirmation-001.ogg', -17, 1.0, None, 0, 0),  # question matches
    (43.35, 'transition/kenney-interface-minimize-001.ogg', -18, 1.0, None, 0, 0), # layers fold
    (44.75, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),
    (46.05, 'kit/impact.ogg', -13, 1.0, None, 0, 0),                              # your name in the answer
    (46.10, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -16, 1.0, None, 0, 0),
    (47.45, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),
    (47.65, 'impact/kenney-impact-impactpunch-heavy-000.ogg', -17, 1.0, None, 0, 0),  # Comment AI
    (49.30, 'transition/kenney-interface-maximize-006.ogg', -21, 1.0, None, 0, 0),
    (49.70, 'kit/tick.ogg', -21, 1.00, None, 0, 0),
    (49.82, 'kit/tick.ogg', -21, 1.08, None, 0, 0),
    (49.94, 'kit/tick.ogg', -21, 1.16, None, 0, 0),
    (50.06, 'kit/tick.ogg', -21, 1.24, None, 0, 0),
    (50.18, 'kit/tick.ogg', -21, 1.32, None, 0, 0),
    (50.30, 'kit/tick.ogg', -21, 1.41, None, 0, 0),
    (50.60, 'ding/fs-349504-triangle-open-04.ogg', -19, 1.0, None, 0, 0),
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
