#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 49.0

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (1.10, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -20, 1.0, None, 0, 0),                     # into the brand moment
    (1.35, 'ding/fs-349504-triangle-open-04.ogg', -22, 1.0, None, 0, 0),  # Z mark lands
    (4.40, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, -0.2, 0),                  # to the problem line
    (7.05, 'kit/tick.ogg', -16, 1.0, None, 0, 0),          # highlight sweep
    (7.65, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0.2, 0),                   # to "one inbox"
    (9.05, 'kit/tick.ogg', -16, 1.1, None, 0, 0),
    (9.65, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),                     # into the inbox
    (10.16, 'kit/pop.ogg', -15, 1.00, None, -0.1, 0),      # Website row
    (10.80, 'kit/pop.ogg', -15, 1.08, None, 0.0, 0),       # Booking page row
    (11.84, 'kit/pop.ogg', -15, 1.16, None, 0.1, 0),       # Email row
    (12.90, 'pop/kenney-interface-drop-001.ogg', -18, 1.0, None, 0.2, 0),  # "3 new"
    (14.30, 'tick/fs528561.ogg', -16, 1.00, None, 0.3, 0), # source chips light
    (14.50, 'tick/fs528561.ogg', -16, 1.12, None, 0.3, 0),
    (14.70, 'tick/fs528561.ogg', -16, 1.26, None, 0.3, 0),
    (15.55, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (16.50, 'kit/tick.ogg', -16, 1.0, None, 0, 0),
    (17.05, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (17.50, 'typing/fs-79388-keyboard-typing-wav.ogg', -26, 1.0, 3.1, -0.1, 0.25),  # draft types
    (18.85, 'pop/kenney-interface-pluck-001.ogg', -17, 1.0, None, 0.2, 0),  # "Your tone"
    (20.10, 'pop/kenney-interface-pluck-001.ogg', -17, 1.19, None, 0.3, 0), # "German"
    (22.25, 'kit/click.ogg', -12, 1.0, None, 0.2, 0),      # Send
    (22.40, 'ui-blip/kenney-digital-twotone1.ogg', -22, 1.0, None, 0.2, 0),
    (22.65, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (25.00, 'kit/tick.ogg', -16, 1.0, None, 0, 0),
    (25.45, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (25.55, 'click/kenney-interface-click-001.ogg', -14, 1.0, None, 0.1, 0),  # slot tapped
    (26.00, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -19, 1.0, None, 0, 0),  # confirmation
    (26.85, 'kit/pop.ogg', -17, 0.94, None, 0, 0),         # reminder
    (28.30, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (29.25, 'kit/tick.ogg', -16, 1.0, None, 0, 0),
    (29.75, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (30.17, 'tick/fs528561.ogg', -16, 1.00, None, 0.2, 0), # post ideas
    (30.49, 'tick/fs528561.ogg', -16, 1.12, None, 0.2, 0),
    (30.81, 'tick/fs528561.ogg', -16, 1.26, None, 0.2, 0),
    (31.60, 'typing/fs-511418-data-reveal-sound.ogg', -26, 1.0, 1.3, 0, 0.3),  # bars grow
    (33.00, 'pop/kenney-interface-drop-001.ogg', -17, 1.0, None, 0.2, 0),  # Top source
    (34.05, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (34.30, 'kit/pop.ogg', -17, 1.0, None, 0, 0),          # task card
    (35.19, 'pop/kenney-interface-pluck-001.ogg', -18, 1.00, None, -0.3, 0),  # roles
    (35.35, 'pop/kenney-interface-pluck-001.ogg', -18, 1.12, None, 0.0, 0),
    (35.51, 'pop/kenney-interface-pluck-001.ogg', -18, 1.26, None, 0.3, 0),
    (35.95, 'kit/pop.ogg', -17, 1.05, None, -0.2, 0),      # chat bubbles
    (36.70, 'kit/pop.ogg', -17, 1.15, None, 0.2, 0),
    (37.70, 'ding/kenney-interface-confirmation-001.ogg', -19, 1.0, None, -0.1, 0),  # task done
    (38.15, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (40.00, 'kit/tick.ogg', -16, 1.0, None, 0, 0),
    (40.25, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (40.55, 'typing/fs-511418-data-reveal-sound.ogg', -26, 1.0, 1.2, 0, 0.3),  # chart draws
    (42.07, 'ding/kenney-interface-glass-001.ogg', -18, 1.0, None, 0, 0),  # Nothing estimated
    (42.85, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -20, 1.0, None, 0, 0),
    (45.40, 'kit/tick.ogg', -16, 1.0, None, 0, 0),
    (45.95, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -20, 1.0, None, 0, 0),
    (46.05, 'ding/fs-349504-triangle-open-04.ogg', -17, 1.0, None, 0, 0),  # end card chime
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
