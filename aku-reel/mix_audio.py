#!/usr/bin/env python3
"""Audio track for the Akademija promo (video stays untouched).

0.00–5.13  Bismillah (Mahmoud Khalil al-Husary, everyayah.com), alone, nothing under it.
5.2 →      optional vocal-only bed (licensed track from halalsoundtracks.com), faded in after the Bismillah
           + CC0 sound effects from the sound-effects skill, one per visual moment.

usage:  python3 mix_audio.py                      -> Bismillah + SFX only
        python3 mix_audio.py --bed track.mp3      -> with the vocal-only track (bed at -BED_DB under the SFX)
output: out/akademija-reel-audio.mp4 (video stream copied, audio replaced)
"""
import argparse, subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills/sound-effects/sfx'
DUR = 56.5
SOFT_W = 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg'

# (time, file, gain dB, pitch ratio, pan)   no cue before 5.2 s: the Bismillah stays alone
CUES = [
    (5.25, 'ding/fs-349504-triangle-open-04.ogg', -19, 1.0, 0),            # logo settles, after the Bismillah
    (5.40, 'kit/tick.ogg', -20, 1.00, 0),                                  # logo lines
    (6.10, 'kit/tick.ogg', -20, 1.12, 0),
    (6.80, 'kit/tick.ogg', -20, 1.26, 0),
    (9.45, SOFT_W, -20, 1.0, 0),                                          # books carousel
    (10.80, 'pop/kenney-interface-pluck-001.ogg', -21, 1.00, -0.3),        # akida, fikh, tefsir, hadis, usul
    (11.00, 'pop/kenney-interface-pluck-001.ogg', -21, 1.12, -0.15),
    (11.20, 'pop/kenney-interface-pluck-001.ogg', -21, 1.26, 0.0),
    (11.40, 'pop/kenney-interface-pluck-001.ogg', -21, 1.41, 0.15),
    (11.60, 'pop/kenney-interface-pluck-001.ogg', -21, 1.59, 0.3),
    (14.85, SOFT_W, -20, 1.0, 0),                                         # program: 6 semesters
    *[(15.70 + i * 0.4, 'tick/fs528561.ogg', -19, 1.0 + i * 0.07, -0.3 + i * 0.12) for i in range(6)],
    (19.25, SOFT_W, -21, 1.0, 0),                                         # "jedan dan na Akademiji?"
    (21.45, SOFT_W, -20, 1.0, 0),                                         # the day
    *[(22.40 + i * 1.3, 'kit/pop.ogg', -20, 1.0 + i * 0.06, 0.2) for i in range(4)],
    *[(23.20 + i * 1.3, 'ding/kenney-interface-confirmation-001.ogg', -23, 1.0, 0.2) for i in range(4)],
    (25.00, 'transition/kenney-interface-scroll-001.ogg', -22, 1.0, 0),   # book page -> lesson page
    (28.85, SOFT_W, -20, 1.0, 0),                                         # stairs of exams
    *[(29.50 + i * 0.6, 'pop/kenney-interface-pluck-001.ogg', -20, 1.0 + i * 0.19, 0) for i in range(4)],
    (33.85, SOFT_W, -20, 1.0, 0),                                         # progress
    (34.80, 'transition/kenney-interface-scroll-002.ogg', -22, 1.0, 0),
    (35.60, 'kit/pop.ogg', -20, 1.0, 0),
    (38.65, SOFT_W, -20, 1.0, 0),                                         # diploma / idžaza
    (40.70, 'transition/fs-786514-swoosh-v2.ogg', -22, 1.1, 0),           # certificate flip
    (41.15, 'ding/kenney-interface-glass-001.ogg', -21, 1.0, 0),
    (42.85, 'impact/kenney-impact-impactsoft-heavy-000.ogg', -26, 0.9, 0),  # quote, soft
    (46.25, SOFT_W, -20, 1.0, 0),                                         # devices
    (47.80, 'ding/fs-571513-soft-notifications-bell-ding-d.ogg', -20, 1.0, 0.2),  # notification toast
    (49.85, SOFT_W, -20, 1.0, 0),                                         # end card
    (50.10, 'ding/fs-349504-triangle-open-04.ogg', -19, 1.0, 0),
    (51.00, 'kit/tick.ogg', -21, 1.0, 0),
    (52.50, 'kit/pop.ogg', -21, 1.0, 0),                                  # Telegram row
    (53.00, 'kit/tick.ogg', -21, 1.12, 0),
]
BISMILLAH_DB = 6.0      # brings the recitation to about -16 LUFS
# bed level: --bed-db relative to the bed normalised at -16 LUFS (default -3 dB, so the vocals carry the video)
BED_IN = 5.4            # starts after the Bismillah


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--bed'); ap.add_argument('--out', default='akademija-reel-audio.mp4'); ap.add_argument('--bed-start', type=float, default=0.0); ap.add_argument('--bed-db', type=float, default=-1.0); a = ap.parse_args()
    video = HERE / 'out/akademija-reel.mp4'
    args = ['ffmpeg', '-v', 'error', '-y', '-i', str(video), '-i', str(HERE / 'audio/bismillah_husary.mp3')]
    for c in CUES: args += ['-i', str(SFX / c[1])]
    parts = [f'[1:a]aresample=48000,aformat=channel_layouts=stereo,volume={BISMILLAH_DB}dB,apad=whole_dur={DUR}[bis]']
    labels = ['[bis]']
    for i, (t, f, db, r, pan) in enumerate(CUES, start=2):
        ch = f'[{i}:a]aresample=48000,aformat=channel_layouts=mono'
        if r != 1.0: ch += f',asetrate={48000 * r:.0f},aresample=48000'
        l, rr = min(1, (1 - pan) / 2 ** 0.5), min(1, (1 + pan) / 2 ** 0.5)
        ch += f',pan=stereo|c0={l:.3f}*c0|c1={rr:.3f}*c0,volume={db}dB,adelay={int(t * 1000)}:all=1[s{i}]'
        parts.append(ch); labels.append(f'[s{i}]')
    if a.bed:
        n = len(CUES) + 2
        args += ['-ss', str(a.bed_start), '-i', a.bed]
        parts.append(f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2,volume={a.bed_db}dB,'
                     f'aloop=loop=-1:size=2147483647,atrim=0:{DUR - BED_IN},afade=t=in:d=1.5,afade=t=out:st={DUR - BED_IN - 2.5}:d=2.5,adelay={int(BED_IN * 1000)}:all=1[bed]')
        labels.append('[bed]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0,atrim=0:{DUR},'
                 'alimiter=limit=0.56:attack=1:release=60:level=false,aresample=48000[out]')
    out = HERE / 'out' / a.out
    args += ['-filter_complex', ';'.join(parts), '-map', '0:v', '-map', '[out]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', str(DUR), str(out)]
    subprocess.run(args, check=True)
    print('written', out)


if __name__ == '__main__':
    main()
