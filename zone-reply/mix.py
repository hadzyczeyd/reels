#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 56.8

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (3.05, 'kit/tick.ogg', -15, 1.0, None, 0, 0),           # "Not your price" highlight
    (3.45, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),                      # into the chat
    (3.70, 'kit/pop.ogg', -18, 1.0, None, -0.2, 0),        # customer question
    (6.00, 'typing/fs-79388-keyboard-typing-wav.ogg', -26, 1.0, 2.95, 0.15, 0.2),  # usual reply types
    (9.45, 'pop/kenney-interface-pluck-001.ogg', -18, 1.0, None, 0.2, 0),  # "Polite"
    (11.20, 'kit/pop.ogg', -17, 1.00, None, -0.3, 0),      # customer's questions
    (11.62, 'kit/pop.ogg', -17, 1.10, None, 0.0, 0),
    (12.04, 'kit/pop.ogg', -17, 1.20, None, 0.3, 0),
    (12.55, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -22, 1.0, None, 0, 0),  # does all the work
    (13.25, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (15.00, 'typing/fs-447909-keyboard-typing.ogg', -26, 1.0, 3.0, 0.15, 0.2),  # good reply types
    (18.50, 'typing/fs-447909-keyboard-typing.ogg', -26, 1.0, 1.35, 0.15, 0.15),
    (20.20, 'typing/fs-447909-keyboard-typing.ogg', -26, 1.0, 0.95, 0.15, 0.15),
    (21.30, 'ui-blip/kenney-digital-twotone1.ogg', -21, 1.0, None, 0.2, 0),
    (23.20, 'tick/fs528561.ogg', -14, 1.00, None, 0, 0),   # step 1
    (24.00, 'kit/tick.ogg', -18, 1.0, None, 0.2, 0),
    (29.10, 'tick/fs528561.ogg', -14, 1.12, None, 0, 0),   # step 2
    (30.40, 'kit/tick.ogg', -18, 1.1, None, 0.2, 0),
    (32.20, 'pop/kenney-interface-drop-001.ogg', -18, 1.0, None, 0, 0),  # whenever -> one slot
    (35.80, 'tick/fs528561.ogg', -14, 1.26, None, 0, 0),   # step 3
    (37.10, 'kit/tick.ogg', -18, 1.2, None, 0.2, 0),
    (39.05, 'ding/kenney-interface-confirmation-001.ogg', -17, 1.0, None, -0.2, 0),  # "Yes."
    (39.55, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -21, 1.0, None, 0, 0),
    (39.97, 'kit/tick.ogg', -16, 1.00, None, 0, 0),        # Answer. Offer. Easy yes.
    (40.77, 'kit/tick.ogg', -16, 1.12, None, 0, 0),
    (41.65, 'kit/tick.ogg', -16, 1.26, None, 0, 0),
    (44.60, 'pop/kenney-interface-pluck-001.ogg', -19, 1.00, None, -0.3, 0),  # business tags
    (44.85, 'pop/kenney-interface-pluck-001.ogg', -19, 1.12, None, -0.1, 0),
    (45.10, 'pop/kenney-interface-pluck-001.ogg', -19, 1.26, None, 0.1, 0),
    (45.35, 'pop/kenney-interface-pluck-001.ogg', -19, 1.41, None, 0.3, 0),
    (46.35, 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg', -20, 1.0, None, 0, 0),
    (46.60, 'ding/fs-349504-triangle-open-04.ogg', -19, 1.0, None, 0, 0),  # CTA lands
    (50.69, 'kit/pop.ogg', -18, 1.00, None, 0, 0),         # template list
    (51.89, 'kit/pop.ogg', -18, 1.06, None, 0, 0),
    (52.53, 'kit/pop.ogg', -18, 1.12, None, 0, 0),
    (53.41, 'kit/pop.ogg', -18, 1.19, None, 0, 0),
    (54.37, 'kit/pop.ogg', -18, 1.26, None, 0, 0),
    (55.00, 'ding/kenney-interface-glass-001.ogg', -20, 1.0, None, 0, 0),  # brand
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
