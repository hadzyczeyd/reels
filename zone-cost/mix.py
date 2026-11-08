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
    (0.00, 'kit/tick.ogg', -14, 1.0, None, -0.2, 0),            # same website
    (1.20, 'kit/tick.ogg', -14, 1.12, None, 0.2, 0),            # same visitors
    (2.45, 'kit/tick.ogg', -22, 1.00, None, 0, 0),
    (2.55, 'kit/tick.ogg', -22, 1.04, None, 0, 0),
    (2.65, 'kit/tick.ogg', -22, 1.08, None, 0, 0),
    (2.75, 'kit/tick.ogg', -22, 1.12, None, 0, 0),
    (2.85, 'kit/tick.ogg', -22, 1.16, None, 0, 0),
    (2.95, 'kit/tick.ogg', -22, 1.20, None, 0, 0),
    (3.05, 'kit/tick.ogg', -22, 1.24, None, 0, 0),
    (3.15, 'kit/tick.ogg', -22, 1.28, None, 0, 0),
    (3.25, 'kit/tick.ogg', -22, 1.32, None, 0, 0),
    (3.35, 'kit/tick.ogg', -22, 1.36, None, 0, 0),
    (3.45, 'kit/impact.ogg', -12, 1.0, None, 0, 0),             # +€12,000 locks
    (5.10, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),
    (6.35, 'typing/fs-511418-data-reveal-sound.ogg', -22, 1.0, 1.3, 0, 0.3),   # 1,000 dots wave in
    (7.40, 'kit/pop.ogg', -17, 1.0, None, 0.2, 0),              # ledger rows
    (9.15, 'ui-blip/kenney-digital-threetone1.ogg', -20, 1.0, None, 0, 0),     # 10 turn pink
    (11.10, 'kit/pop.ogg', -17, 1.08, None, 0.2, 0),
    (11.20, 'whoosh/fs-683101-quick-woosh.ogg', -20, 1.2, None, 0, 0),         # gather
    (12.65, 'pop/kenney-interface-pluck-001.ogg', -17, 1.0, None, -0.2, 0),    # 2 customers grow
    (12.85, 'pop/kenney-interface-pluck-001.ogg', -17, 1.19, None, 0.2, 0),
    (14.50, 'kit/pop.ogg', -17, 1.16, None, 0.2, 0),
    (15.85, 'kit/pop.ogg', -17, 1.24, None, 0.2, 0),
    (18.45, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -17, 1.0, None, 0, 0),  # €1,000 / month
    (20.05, 'impact/kenney-impact-impactsoft-heavy-001.ogg', -18, 0.85, None, 0, 0),     # don't touch the traffic
    (22.10, 'kit/impact.ogg', -15, 1.1, None, 0, 0),            # Change one number
    (24.00, 'click/kenney-interface-toggle-001.ogg', -13, 1.0, None, 0, 0),    # 1 → 2 in 100
    (24.20, 'kit/tick.ogg', -15, 1.3, None, 0.2, 0),
    (27.20, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),
    (27.60, 'kit/tick.ogg', -17, 1.0, None, 0, 0),              # first line highlight
    (29.60, 'kit/click.ogg', -11, 1.0, None, 0.1, 0),           # one button
    (31.17, 'kit/pop.ogg', -18, 1.00, None, -0.1, 0),           # short form
    (31.29, 'kit/pop.ogg', -18, 1.08, None, 0.0, 0),
    (31.41, 'kit/pop.ogg', -18, 1.16, None, 0.1, 0),
    (32.30, 'ding/kenney-interface-confirmation-001.ogg', -16, 1.0, None, 0.2, 0),  # replied same day
    (34.10, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),
    (34.29, 'kit/tick.ogg', -21, 1.00, None, 0, 0),
    (34.39, 'kit/tick.ogg', -21, 1.04, None, 0, 0),
    (34.49, 'kit/tick.ogg', -21, 1.08, None, 0, 0),
    (34.59, 'kit/tick.ogg', -21, 1.12, None, 0, 0),
    (34.69, 'kit/tick.ogg', -21, 1.16, None, 0, 0),
    (34.79, 'kit/tick.ogg', -21, 1.20, None, 0, 0),
    (35.57, 'kit/tick.ogg', -21, 1.00, None, 0, 0),
    (35.74, 'kit/tick.ogg', -21, 1.04, None, 0, 0),
    (35.90, 'kit/tick.ogg', -21, 1.08, None, 0, 0),
    (36.07, 'kit/tick.ogg', -21, 1.12, None, 0, 0),
    (36.91, 'kit/tick.ogg', -21, 1.00, None, 0, 0),
    (37.01, 'kit/tick.ogg', -21, 1.04, None, 0, 0),
    (37.11, 'kit/tick.ogg', -21, 1.08, None, 0, 0),
    (37.21, 'kit/tick.ogg', -21, 1.12, None, 0, 0),
    (37.31, 'kit/tick.ogg', -21, 1.16, None, 0, 0),
    (37.41, 'kit/tick.ogg', -21, 1.20, None, 0, 0),
    (37.45, 'ding/kenney-interface-glass-001.ogg', -17, 1.0, None, 0, 0),
    (37.70, 'kit/riser.ogg', -19, 1.0, None, 0, 0),             # graph draws
    (38.67, 'kit/tick.ogg', -21, 1.00, None, 0, 0),
    (38.80, 'kit/tick.ogg', -21, 1.04, None, 0, 0),
    (38.94, 'kit/tick.ogg', -21, 1.08, None, 0, 0),
    (39.07, 'kit/tick.ogg', -21, 1.12, None, 0, 0),
    (39.20, 'kit/tick.ogg', -21, 1.16, None, 0, 0),
    (39.34, 'kit/tick.ogg', -21, 1.20, None, 0, 0),
    (39.47, 'kit/tick.ogg', -21, 1.24, None, 0, 0),
    (39.60, 'kit/tick.ogg', -21, 1.28, None, 0, 0),
    (39.74, 'kit/tick.ogg', -21, 1.32, None, 0, 0),
    (39.87, 'kit/tick.ogg', -21, 1.36, None, 0, 0),
    (39.90, 'kit/impact.ogg', -12, 1.0, None, 0, 0),            # +€12,000
    (42.40, 'transition/fs-786514-swoosh-v2.ogg', -18, 1.0, None, 0, 0),      # selling a course?
    (44.75, 'click/kenney-interface-toggle-002.ogg', -14, 1.0, None, 0.2, 0),  # €500 → your price
    (46.55, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -18, 1.0, None, 0, 0),
    (46.67, 'impact/kenney-impact-impactpunch-heavy-000.ogg', -16, 1.0, None, 0, 0),  # Comment COST
    (48.10, 'transition/kenney-interface-maximize-006.ogg', -20, 1.0, None, 0, 0),
    (48.50, 'kit/tick.ogg', -21, 1.00, None, 0, 0),
    (48.65, 'kit/tick.ogg', -21, 1.08, None, 0, 0),
    (48.80, 'kit/tick.ogg', -21, 1.16, None, 0, 0),
    (48.95, 'kit/tick.ogg', -21, 1.24, None, 0, 0),
    (49.30, 'kit/pop.ogg', -19, 1.0, None, 0, 0),
    (49.60, 'kit/pop.ogg', -19, 1.1, None, 0, 0),
    (49.90, 'ding/kenney-interface-glass-001.ogg', -17, 1.2, None, 0, 0),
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
