#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 49.5

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.00, 'kit/impact.ogg', -16, 1.1, None, 0, 0),            # open
    (0.72, 'impact/kenney-impact-impactpunch-heavy-000.ogg', -16, 1.0, None, -0.2, 0),  # INSTAGRAM
    (1.44, 'impact/kenney-impact-impactpunch-heavy-001.ogg', -16, 1.0, None, 0.2, 0),   # GOOGLE
    (2.32, 'impact/kenney-impact-impactpunch-heavy-000.ogg', -16, 0.9, None, 0, 0),     # FLYERS
    (2.55, 'kit/tick.ogg', -16, 1.3, None, 0, 0),
    (3.30, 'transition/fs-702773-swipe-wav.ogg', -19, 1.0, None, 0, 0),
    (3.36, 'kit/tick.ogg', -15, 1.00, None, -0.2, 0),          # question lines
    (3.76, 'kit/tick.ogg', -15, 1.06, None, -0.1, 0),
    (4.40, 'kit/tick.ogg', -15, 1.12, None, 0.0, 0),
    (4.88, 'kit/tick.ogg', -15, 1.19, None, 0.1, 0),
    (5.36, 'kit/tick.ogg', -13, 1.33, None, 0.2, 0),
    (6.25, 'transition/fs-702773-swipe-wav.ogg', -19, 1.1, None, 0, 0),
    (6.35, 'glitch/fs-402451-fast-forward.ogg', -26, 1.0, 1.2, 0, 0.3),   # timer spins
    (8.48, 'kit/impact.ogg', -12, 1.0, None, 0, 0),             # FOR FREE
    (9.30, 'transition/fs-702773-swipe-wav.ogg', -19, 0.95, None, 0, 0),
    (9.36, 'impact/kenney-impact-impactpunch-heavy-001.ogg', -15, 0.9, None, 0, 0),     # 01
    (10.30, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.0, None, 0, 0),
    (12.80, 'kit/tick.ogg', -16, 1.0, None, 0.2, 0),
    (14.50, 'click/kenney-interface-click-001.ogg', -14, 1.0, None, 0.2, 0),            # dropdown opens
    (14.60, 'pop/kenney-interface-pluck-001.ogg', -21, 1.00, None, 0.2, 0),
    (14.67, 'pop/kenney-interface-pluck-001.ogg', -21, 1.12, None, 0.2, 0),
    (14.74, 'pop/kenney-interface-pluck-001.ogg', -21, 1.26, None, 0.2, 0),
    (14.81, 'pop/kenney-interface-pluck-001.ogg', -21, 1.41, None, 0.2, 0),
    (15.60, 'ui-blip/kenney-digital-twotone2.ogg', -21, 0.8, None, -0.2, 0),            # not a text box
    (16.95, 'transition/fs-702773-swipe-wav.ogg', -19, 1.0, None, 0, 0),
    (17.065, 'impact/kenney-impact-impactpunch-heavy-000.ogg', -15, 0.9, None, 0, 0),   # 02
    (18.10, 'whoosh/fs-683101-quick-woosh.ogg', -18, 1.0, None, 0, 0),
    (20.185, 'kit/pop.ogg', -14, 1.00, None, -0.2, 0),          # links
    (21.785, 'kit/pop.ogg', -14, 1.10, None, 0.0, 0),
    (23.305, 'kit/pop.ogg', -14, 1.20, None, 0.2, 0),
    (24.90, 'typing/fs-416777-digital-typing-wav.ogg', -25, 1.0, 1.45, 0.1, 0.2),     # tags type
    (26.70, 'whoosh/fs-683101-quick-woosh.ogg', -19, 0.9, None, 0, 0),
    (27.30, 'typing/fs-511418-data-reveal-sound.ogg', -24, 1.0, 1.4, 0, 0.3),         # bars grow
    (29.50, 'transition/fs-702773-swipe-wav.ogg', -19, 1.05, None, 0, 0),
    (29.625, 'impact/kenney-impact-impactpunch-heavy-001.ogg', -15, 0.9, None, 0, 0),  # 03
    (31.30, 'tick/fs528561.ogg', -13, 1.00, None, 0.2, 0),       # rows
    (32.43, 'tick/fs528561.ogg', -13, 1.08, None, 0.2, 0),
    (33.39, 'tick/fs528561.ogg', -13, 1.16, None, 0.2, 0),
    (34.25, 'tick/fs528561.ogg', -13, 1.24, None, 0.2, 0),
    (35.13, 'tick/fs528561.ogg', -13, 1.32, None, 0.2, 0),
    (35.95, 'transition/fs-702773-swipe-wav.ogg', -19, 0.9, None, 0, 0),
    (36.17, 'kit/impact.ogg', -13, 0.95, None, 0, 0),           # 30 DAYS
    (37.50, 'typing/fs-511418-data-reveal-sound.ogg', -24, 1.1, 1.2, 0, 0.3),
    (39.00, 'ding/kenney-interface-confirmation-001.ogg', -16, 1.0, None, -0.3, 0),  # KEEP
    (41.00, 'click/kenney-interface-toggle-001.ogg', -12, 1.0, None, 0.3, 0),       # switch off
    (41.90, 'transition/fs-702773-swipe-wav.ogg', -18, 0.85, None, 0, 0),
    (41.93, 'impact/kenney-impact-impactpunch-heavy-000.ogg', -15, 1.0, None, 0, 0),   # COMMENT
    (42.49, 'kit/impact.ogg', -11, 1.0, None, 0, 0),            # SOURCE
    (43.90, 'whoosh/fs-683101-quick-woosh.ogg', -18, 0.9, None, 0, 0),
    (44.30, 'kit/pop.ogg', -19, 1.00, None, 0, 0),
    (44.45, 'kit/pop.ogg', -19, 1.08, None, 0, 0),
    (44.60, 'kit/pop.ogg', -19, 1.16, None, 0, 0),
    (44.75, 'kit/pop.ogg', -19, 1.24, None, 0, 0),
    (45.13, 'click/kenney-interface-click-001.ogg', -14, 1.0, None, 0.2, 0),  # Link builder tab
    (46.40, 'ding/fs-349504-triangle-open-04.ogg', -18, 1.0, None, 0, 0),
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
