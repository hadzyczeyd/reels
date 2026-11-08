#!/usr/bin/env python3
"""Sound pass for zone-default: VO + bundled CC0 sound effects, no music.

Every cue sits on a visual contact from the beat sheet in page.template.html.
Run: python3 mix.py  -> mix.wav (48 kHz stereo, not yet loudness-normalised)
"""
import subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SFX = HERE.parent / '.claude/skills'
DUR = 44.7

# (time s, file, gain dB, pitch ratio, trim length s or None, pan -1..1, fade-out s)
CUES = [
    (0.02, 'editing-videos/library/sfx/notification-1.wav', -20, 1.00, None, 0.20, 0),
    (0.85, 'editing-videos/library/sfx/select-1.wav', -22, 1.20, None, 0.30, 0),
    (2.10, 'editing-videos/library/sfx/clock-tick.wav', -22, 1.00, None, -0.30, 0),
    (2.50, 'editing-videos/library/sfx/clock-tick.wav', -22, 1.08, None, -0.30, 0),
    (2.85, 'editing-videos/library/sfx/clock-tick.wav', -22, 1.16, None, -0.30, 0),
    (3.15, 'editing-videos/library/sfx/clock-tick.wav', -22, 1.24, None, -0.30, 0),
    (3.40, 'editing-videos/library/sfx/clock-tick.wav', -22, 1.32, None, -0.30, 0),
    (3.60, 'editing-videos/library/sfx/disappear.wav', -13, 1.00, None, 0.00, 0),
    (3.95, 'editing-videos/library/sfx/impact-wood-light.wav', -17, 1.00, None, 0.20, 0),
    (4.35, 'editing-videos/library/sfx/whoosh-reverse-1s.wav', -15, 1.00, None, 0.00, 0),
    (5.45, 'editing-videos/library/sfx/whoosh-short.wav', -22, 1.00, None, 0.00, 0),
    (7.50, 'editing-videos/library/sfx/pencil-write.wav', -20, 1.00, 0.6, 0.00, 0.15),
    (9.50, 'editing-videos/library/sfx/question.wav', -15, 1.00, None, 0.00, 0),
    (9.55, 'editing-videos/library/sfx/pop-1.wav', -18, 1.00, None, -0.40, 0),
    (10.35, 'editing-videos/library/sfx/pop-2.wav', -18, 1.10, None, 0.30, 0),
    (10.95, 'editing-videos/library/sfx/pop-1.wav', -18, 1.20, None, 0.40, 0),
    (12.30, 'editing-videos/library/sfx/appear.wav', -17, 1.00, None, 0.00, 0),
    (12.55, 'editing-videos/library/sfx/tick-soft.wav', -22, 1.00, None, 0.00, 0),
    (12.80, 'editing-videos/library/sfx/tick-soft.wav', -22, 1.12, None, 0.00, 0),
    (13.05, 'editing-videos/library/sfx/tick-soft.wav', -22, 1.26, None, 0.00, 0),
    (13.75, 'editing-videos/library/sfx/whoosh-short.wav', -17, 1.00, None, 0.00, 0),
    (14.40, 'editing-videos/library/sfx/clock-tick.wav', -24, 0.90, None, -0.30, 0),
    (15.20, 'editing-videos/library/sfx/clock-tick.wav', -24, 0.90, None, -0.30, 0),
    (16.00, 'editing-videos/library/sfx/clock-tick.wav', -24, 0.90, None, -0.30, 0),
    (16.80, 'editing-videos/library/sfx/clock-tick.wav', -24, 0.90, None, -0.30, 0),
    (17.60, 'editing-videos/library/sfx/clock-tick.wav', -24, 0.90, None, -0.30, 0),
    (17.60, 'editing-videos/library/sfx/swell-soft-3s.wav', -26, 1.00, None, 0.00, 0),
    (18.00, 'editing-videos/library/sfx/sweep-long.wav', -27, 1.00, None, 0.00, 0),
    (19.66, 'editing-videos/library/sfx/back-nav.wav', -12, 1.00, None, 0.00, 0),
    (19.68, 'editing-videos/library/sfx/impact-soft-1.wav', -18, 1.00, None, 0.00, 0),
    (20.45, 'editing-videos/library/sfx/whoosh-short.wav', -21, 1.00, None, 0.00, 0),
    (20.85, 'editing-videos/library/sfx/scroll.wav', -21, 1.00, None, 0.20, 0),
    (21.70, 'editing-videos/library/sfx/scroll.wav', -21, 1.00, None, 0.20, 0),
    (22.55, 'editing-videos/library/sfx/scroll.wav', -21, 1.00, None, 0.20, 0),
    (23.40, 'editing-videos/library/sfx/scroll.wav', -21, 1.00, None, 0.20, 0),
    (23.00, 'editing-videos/library/sfx/error-buzz-soft.wav', -19, 1.00, None, 0.00, 0),
    (24.45, 'editing-videos/library/sfx/hover-1.wav', -20, 1.00, None, -0.20, 0),
    (26.05, 'editing-videos/library/sfx/whoosh-short.wav', -18, 1.00, None, 0.00, 0),
    (26.35, 'editing-videos/library/sfx/slide-1.wav', -20, 1.00, None, 0.00, 0),
    (26.85, 'editing-videos/library/sfx/dry-thud.wav', -17, 1.00, None, 0.30, 0),
    (27.30, 'editing-videos/library/sfx/page-turn.wav', -22, 1.00, None, 0.00, 0),
    (28.35, 'editing-videos/library/sfx/tap.wav', -14, 1.00, None, 0.10, 0),
    (29.00, 'editing-videos/library/sfx/whoosh-short.wav', -18, 1.00, None, 0.00, 0),
    (29.70, 'editing-videos/library/sfx/appear.wav', -19, 1.00, None, 0.00, 0),
    (31.95, 'editing-videos/library/sfx/switch-1.wav', -14, 1.00, None, 0.00, 0),
    (31.97, 'sound-effects/sfx/kit/tick.ogg', -18, 1.40, None, 0.00, 0),
    (32.60, 'editing-videos/library/sfx/pop-2.wav', -15, 1.00, None, 0.00, 0),
    (35.42, 'editing-videos/library/sfx/tap.wav', -11, 1.00, None, 0.00, 0),
    (35.45, 'editing-videos/library/sfx/click-sharp.wav', -17, 1.00, None, 0.00, 0),
    (36.12, 'editing-videos/library/sfx/success-bell.wav', -14, 1.00, None, 0.00, 0),
    (36.15, 'editing-videos/library/sfx/stinger-fanfare-short.wav', -21, 1.00, None, 0.00, 0),
    (36.75, 'editing-videos/library/sfx/whoosh-reverse-1s.wav', -15, 1.00, None, 0.00, 0),
    (38.90, 'editing-videos/library/sfx/check-mark.wav', -15, 1.00, None, 0.00, 0),
    (39.22, 'editing-videos/library/sfx/check-mark.wav', -15, 1.12, None, 0.00, 0),
    (39.55, 'editing-videos/library/sfx/check-mark.wav', -15, 1.26, None, 0.00, 0),
    (40.20, 'editing-videos/library/sfx/tap.wav', -13, 1.00, None, 0.00, 0),
    (40.42, 'editing-videos/library/sfx/cash-register-cha-ching.wav', -15, 1.00, None, 0.00, 0),
    (40.50, 'editing-videos/library/sfx/success-3.wav', -19, 1.00, None, 0.30, 0),
    (41.15, 'editing-videos/library/sfx/stinger-win-vibraphone.wav', -19, 1.00, None, 0.00, 0),
    (41.50, 'editing-videos/library/sfx/stamp-thud.wav', -17, 1.00, None, -0.20, 0),
    (42.15, 'editing-videos/library/sfx/tick-soft.wav', -19, 1.00, None, 0.30, 0),
    (42.45, 'editing-videos/library/sfx/tick-soft.wav', -19, 1.10, None, 0.30, 0),
    (42.75, 'editing-videos/library/sfx/tick-soft.wav', -19, 1.20, None, 0.30, 0),
    (43.05, 'editing-videos/library/sfx/tick-soft.wav', -19, 1.30, None, 0.30, 0),
]


def main():
    args = ['ffmpeg', '-v', 'error', '-y', '-i', str(HERE / 'audio/vo.wav')]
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
    args += ['-i', str(SFX / 'editing-videos/library/music/music-cozy-acoustic.mp3')]
    parts.append(f'[{len(CUES) + 1}:a]aresample=48000,atrim=0:{DUR},volume=-18dB,afade=t=in:d=1.0,afade=t=out:st={DUR - 2.5}:d=2.5[mus]'); labels.append('[mus]')
    parts.append(''.join(labels) + f'amix=inputs={len(labels)}:normalize=0[sfx]')
    parts.append('[vo][sfx]amix=inputs=2:normalize=0,atrim=0:%.3f[out]' % DUR)
    args += ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', str(HERE / 'mix.wav')]
    subprocess.run(args, check=True)
    print('mix.wav written')


if __name__ == '__main__':
    sys.exit(main())
