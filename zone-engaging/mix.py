#!/usr/bin/env python3
"""Sound pass for zone-engaging: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 24.6

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.00, 'kit/pop.ogg', -14, 1.00, None, 0, 0),                       # hero appears in the form
    (1.70, 'typing/fs-447909-keyboard-typing.ogg', -20, 1.0, 0.45, -0.15, 0.08),  # name types
    (2.55, 'kit/tick.ogg', -10, 1.00, None, 0.1, 0),                    # word hops, rising
    (2.85, 'kit/tick.ogg', -10, 1.12, None, 0.1, 0),
    (3.10, 'kit/tick.ogg', -10, 1.26, None, 0.1, 0),
    (3.32, 'kit/tick.ogg', -10, 1.41, None, 0.1, 0),
    (3.58, 'kit/click.ogg', -8, 1.00, None, 0.2, 0),                    # Send pressed
    (3.70, 'whoosh/fs-683101-quick-woosh.ogg', -16, 1.0, None, 0.3, 0),  # hop to the inbox
    (4.35, 'kit/pop.ogg', -11, 0.94, None, 0, 0),                       # lands, row inserts
    (5.50, 'ding/kenney-interface-glass-001.ogg', -15, 1.0, None, 0.2, 0),  # "Website" chip
    (6.90, 'whoosh/fs830856.ogg', -17, 1.0, None, -0.3, 0),             # fall to the assistant
    (7.38, 'tick/fs528561.ogg', -12, 1.0, None, 0, 0),                  # lands in the draft
    (7.55, 'typing/fs-79388-keyboard-typing-wav.ogg', -23, 1.0, 2.05, -0.1, 0.15),  # reply drafts
    (9.62, 'ui-blip/kenney-digital-twotone1.ogg', -19, 1.0, None, 0.2, 0),  # "Draft ready"
    (10.33, 'kit/click.ogg', -8, 1.00, None, 0.2, 0),                   # Send pressed
    (10.55, 'whoosh/fs-683101-quick-woosh.ogg', -16, 0.92, None, 0.3, 0),
    (11.30, 'pop/kenney-interface-pluck-001.ogg', -13, 1.00, None, -0.2, 0),  # slot bounces, rising
    (11.70, 'pop/kenney-interface-pluck-001.ogg', -13, 1.19, None, 0.2, 0),
    (12.15, 'pop/kenney-interface-pluck-001.ogg', -12, 1.33, None, 0, 0),
    (12.15, 'kit/pop.ogg', -15, 1.00, None, 0, 0),                      # 08:30 fills
    (12.80, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -16, 1.0, None, 0, 0),  # Booking confirmed
    (13.65, 'whoosh/fs830856.ogg', -17, 1.06, None, -0.3, 0),           # fall to the pipeline
    (14.15, 'tick/fs528561.ogg', -12, 1.0, None, -0.3, 0),              # lands on "New"
    (14.70, 'kit/tick.ogg', -11, 1.12, None, -0.1, 0),                  # passes the stages
    (14.80, 'kit/tick.ogg', -11, 1.26, None, 0.0, 0),
    (14.90, 'kit/tick.ogg', -11, 1.41, None, 0.1, 0),
    (15.30, 'ding/kenney-interface-confirmation-001.ogg', -15, 1.0, None, 0.25, 0),  # Won
    (15.55, 'whoosh/fs-683101-quick-woosh.ogg', -16, 1.06, None, 0.3, 0),
    (16.30, 'kit/pop.ogg', -12, 0.9, None, 0.1, 0),                     # lands on the Website bar
    (16.40, 'typing/fs-511418-data-reveal-sound.ogg', -24, 1.0, 1.2, 0, 0.3),  # bars grow
    (17.90, 'pop/kenney-interface-drop-001.ogg', -15, 1.0, None, 0, 0),  # "came from your website"
    (19.00, 'whoosh/fs810485.ogg', -15, 0.9, None, 0, 0),               # launch
    (19.45, 'kit/riser.ogg', -17, 1.0, None, 0, 0),                   # reveal, slow motion
    (20.95, 'transition/fs-786514-swoosh-v2.ogg', -16, 1.0, None, 0, 0),  # dive into the end card
    (21.55, 'kit/impact.ogg', -10, 1.0, None, 0, 0),                    # hero becomes the dot
    (22.30, 'tick/fs528561.ogg', -18, 1.2, None, 0, 0),                 # tagline settles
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
