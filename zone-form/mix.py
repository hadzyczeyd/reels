#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 61.0

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.05, 'kit/pop.ogg', -15, 1.0, None, 0, 0),             # ball appears
    (0.40, 'tick/fs528561.ogg', -22, 1.00, None, -0.3, 0),   # roll ticks, slowing
    (0.85, 'tick/fs528561.ogg', -22, 1.05, None, -0.2, 0),
    (1.40, 'tick/fs528561.ogg', -22, 1.10, None, -0.1, 0),
    (2.10, 'tick/fs528561.ogg', -23, 1.15, None, 0.0, 0),
    (3.25, 'whoosh/fs830856.ogg', -17, 0.9, None, 0.3, 0),   # drops away
    (4.24, 'kit/tick.ogg', -12, 1.00, None, -0.4, 0),        # five reasons
    (4.56, 'kit/tick.ogg', -12, 1.12, None, -0.2, 0),
    (5.12, 'kit/tick.ogg', -12, 1.26, None, 0.0, 0),
    (5.44, 'kit/tick.ogg', -12, 1.41, None, 0.2, 0),
    (5.84, 'kit/tick.ogg', -12, 1.59, None, 0.4, 0),
    (6.75, 'whoosh/fs-683101-quick-woosh.ogg', -17, 1.0, None, -0.3, 0),
    (7.50, 'kit/pop.ogg', -14, 1.00, None, 0.2, 0),          # lands on the long form
    (8.10, 'pop/kenney-interface-drop-001.ogg', -16, 0.95, None, 0.2, 0),  # heavier with every box
    (8.68, 'pop/kenney-interface-drop-001.ogg', -16, 0.89, None, 0.2, 0),
    (9.30, 'pop/kenney-interface-drop-001.ogg', -16, 0.84, None, 0.2, 0),
    (9.98, 'pop/kenney-interface-drop-001.ogg', -16, 0.79, None, 0.2, 0),
    (10.75, 'pop/kenney-interface-drop-001.ogg', -16, 0.74, None, 0.2, 0),
    (10.92, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -20, 1.0, None, 0, 0),  # closed the tab
    (11.25, 'transition/fs-786514-swoosh-v2.ogg', -20, 1.1, None, 0.3, 0),  # extra fields vanish
    (11.68, 'kit/pop.ogg', -14, 1.00, None, 0.2, 0),         # name, contact, message
    (12.40, 'kit/pop.ogg', -14, 1.12, None, 0.2, 0),
    (13.28, 'kit/pop.ogg', -14, 1.26, None, 0.2, 0),
    (14.62, 'kit/click.ogg', -9, 1.0, None, 0.1, 0),         # Send
    (15.75, 'whoosh/fs830856.ogg', -17, 1.0, None, 0.3, 0),
    (16.75, 'kit/pop.ogg', -15, 1.0, None, 0.2, 0),
    (18.35, 'kit/click.ogg', -9, 1.0, None, 0.2, 0),         # Send… nothing
    (19.55, 'kit/click.ogg', -12, 0.95, None, 0.2, 0),
    (20.55, 'ui-blip/kenney-digital-twotone1.ogg', -20, 0.85, None, -0.2, 0),  # Did it work?
    (22.75, 'whoosh/fs810485.ogg', -17, 1.0, None, -0.3, 0),  # leaves for the other garage
    (23.35, 'ding/kenney-interface-bong-001.ogg', -18, 1.0, None, -0.3, 0),
    (24.30, 'whoosh/fs-683101-quick-woosh.ogg', -17, 1.0, None, 0, 0),
    (25.25, 'kit/pop.ogg', -15, 1.0, None, 0.2, 0),
    (27.80, 'tick/fs528561.ogg', -13, 1.00, None, 0.2, 0),   # gmail / shared / spam
    (28.75, 'tick/fs528561.ogg', -13, 0.90, None, 0.2, 0),
    (29.80, 'tick/fs528561.ogg', -13, 0.80, None, 0.2, 0),
    (30.90, 'impact/kenney-impact-impactsoft-heavy-001.ogg', -21, 0.85, None, 0, 0),  # lead gone
    (31.40, 'pop/kenney-interface-drop-001.ogg', -18, 1.0, None, 0.2, 0),  # 1 unread
    (33.25, 'riser/kenney-digital-phaserup1.ogg', -24, 1.0, None, 0, 0),  # relights
    (33.50, 'whoosh/fs830856.ogg', -17, 1.0, None, 0.3, 0),
    (34.45, 'kit/pop.ogg', -15, 1.0, None, 0.2, 0),
    (37.11, 'pop/kenney-interface-pluck-001.ogg', -15, 1.00, None, 0.1, 0),  # type / call / WhatsApp
    (38.31, 'pop/kenney-interface-pluck-001.ogg', -15, 1.19, None, 0.1, 0),
    (39.19, 'pop/kenney-interface-pluck-001.ogg', -15, 1.41, None, 0.1, 0),
    (40.60, 'ding/kenney-interface-glass-001.ogg', -19, 1.0, None, 0, 0),
    (41.85, 'whoosh/fs810485.ogg', -17, 0.95, None, -0.3, 0),
    (42.70, 'kit/pop.ogg', -15, 1.0, None, -0.2, 0),
    (44.40, 'transition/fs-786514-swoosh-v2.ogg', -19, 0.9, None, 0, 0),  # race
    (45.15, 'kit/tick.ogg', -16, 0.9, None, 0.3, 0),          # €10 cheaper
    (46.40, 'kit/tick.ogg', -13, 1.3, None, 0.3, 0),          # replied 09:31
    (49.03, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -15, 1.0, None, 0.1, 0),  # Booked
    (49.40, 'tick/fs528561.ogg', -20, 0.8, None, -0.3, 0),    # too late
    (49.90, 'whoosh/fs810485.ogg', -15, 0.85, None, 0, 0),    # launch
    (50.20, 'kit/riser.ogg', -19, 1.0, None, 0, 0),
    (50.45, 'kit/pop.ogg', -17, 1.00, None, -0.3, 0),         # FIXED ×5
    (50.77, 'kit/pop.ogg', -17, 1.08, None, 0.3, 0),
    (51.09, 'kit/pop.ogg', -17, 1.16, None, -0.3, 0),
    (51.41, 'kit/pop.ogg', -17, 1.24, None, 0.3, 0),
    (51.73, 'kit/pop.ogg', -17, 1.32, None, -0.3, 0),
    (54.25, 'transition/fs-786514-swoosh-v2.ogg', -17, 0.9, None, 0, 0),
    (55.60, 'kit/impact.ogg', -11, 1.0, None, 0, 0),          # into the FORM pill
    (57.00, 'transition/kenney-interface-maximize-005.ogg', -21, 1.0, None, 0, 0),  # checklist
    (58.40, 'ding/fs-349504-triangle-open-04.ogg', -19, 1.0, None, 0, 0),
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
