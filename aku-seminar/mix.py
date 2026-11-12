#!/usr/bin/env python3
"""Sound effects for the seminar video (1080x1920, 45 s and 15 s). No music, no recitation, no instruments:
only CC0 recordings of whooshes, soft pops/clicks, ticks, a soft impact and paper. Each cue sits on an animation
moment of video.template.html. The client adds an ilahija later, so the effects are mixed to sit under it.

usage: python3 mix.py long|short  -> out/mix-<v>.wav (48 kHz stereo, not normalised)
"""
import argparse, subprocess
from pathlib import Path
HERE = Path(__file__).resolve().parent
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
DUR = {'long': 45.0, 'short': 16.0}
SOFTW = SE / 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg'   # Sadiquecat, Freesound CC0
QUICKW = SE / 'whoosh/fs-683101-quick-woosh.ogg'                        # florianreichelt, Freesound CC0
WOOSH = SE / 'transition/fs-683096-woosh.ogg'                           # florianreichelt, Freesound CC0
KW = SE / 'kit/whoosh.ogg'                                              # qubodup, Freesound CC0
POP = SE / 'kit/pop.ogg'                                                # ethernel0, Freesound CC0
TICK = SE / 'kit/tick.ogg'                                              # Squirrel_404, Freesound CC0
IMPACT = SE / 'kit/impact.ogg'                                          # peoplearehappy, Freesound CC0
CLICK = SE / 'click/kenney-interface-select-001.ogg'                    # Kenney CC0
PAGE = EV / 'page-turn.wav'                                             # Kenney RPG Audio CC0
PAPER1, PAPER2 = EV / 'paper-handle-1.wav', EV / 'paper-handle-2.wav'   # Luckius, OpenGameArt CC0

# (time s, file, gain dB, pitch ratio, pan)
CUES = {
  'long': [
    (0.25, SOFTW, -20, 0.9, 0),        # warm light rises
    (1.00, QUICKW, -24, 1.0, 0.25),    # hilal fades in
    (1.60, KW, -22, 1.0, 0),           # logo rises
    (2.65, IMPACT, -20, 1.0, 0),       # Seminar „PROPISI POSTA“ lands
    (5.20, PAGE, -15, 1.0, -0.1),      # camera pushes over the open book
    (9.60, SOFTW, -21, 1.0, 0),        # illustration dims, work line
    (9.85, PAPER2, -19, 1.0, 0),
    (13.70, WOOSH, -21, 1.0, 0),       # step 1 (headphones)
    (14.05, POP, -17, 1.0, 0),
    (17.30, WOOSH, -21, 1.05, 0),      # step 2 (PDF)
    (17.50, PAPER1, -15, 1.0, 0),
    (19.30, WOOSH, -21, 1.1, 0),       # step 3 (three checks)
    (19.60, TICK, -15, 1.00, -0.15), (19.95, TICK, -15, 1.08, 0), (20.30, TICK, -15, 1.16, 0.15),
    (21.50, SOFTW, -21, 1.0, 0),       # summary row
    (21.70, POP, -20, 1.00, -0.25), (21.95, POP, -20, 1.06, 0), (22.20, POP, -20, 1.12, 0.25),
    (24.40, SOFTW, -21, 1.0, 0),       # date cards
    (24.65, CLICK, -16, 1.0, 0), (27.05, CLICK, -16, 1.06, 0),
    (29.90, KW, -21, 1.0, 0),          # CTA scene
    (30.45, IMPACT, -18, 1.1, 0),      # button lands
    (37.00, SOFTW, -21, 0.95, 0),      # dova
    (37.30, PAGE, -18, 0.95, 0.1),
    (44.30, SOFTW, -24, 0.85, 0),      # fade out
  ],
  'short': [
    (0.25, SOFTW, -20, 0.9, 0),
    (1.00, QUICKW, -24, 1.0, 0.25),
    (1.60, KW, -22, 1.0, 0),
    (2.65, IMPACT, -20, 1.0, 0),
    (5.10, WOOSH, -21, 1.0, 0),        # steps row
    (5.30, POP, -18, 1.00, -0.25), (6.70, POP, -18, 1.06, 0), (8.10, POP, -18, 1.12, 0.25),
    (9.90, SOFTW, -21, 1.0, 0),        # date cards
    (10.15, CLICK, -16, 1.0, 0), (10.95, CLICK, -16, 1.06, 0),
    (12.70, KW, -21, 1.0, 0),          # CTA
    (13.25, IMPACT, -18, 1.1, 0),
    (15.30, SOFTW, -24, 0.85, 0),
  ],
}

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('v', choices=['long', 'short']); a = ap.parse_args()
    dur, cues = DUR[a.v], CUES[a.v]
    args = ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo']
    for c in cues: args += ['-i', str(c[1])]
    parts, labs = [], ['[0:a]']
    for i, (t, _, db, r, pan) in enumerate(cues, start=1):
        ch = f'[{i}:a]aresample=48000,aformat=channel_layouts=mono'
        if r != 1.0: ch += f',asetrate={48000 * r:.0f},aresample=48000'
        l, rr = (1 - pan) / 2 ** 0.5, (1 + pan) / 2 ** 0.5
        ch += f',pan=stereo|c0={min(1, l):.3f}*c0|c1={min(1, rr):.3f}*c0,volume={db}dB,adelay={int(t * 1000)}:all=1[s{i}]'
        parts.append(ch); labs.append(f'[s{i}]')
    parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur}[out]')
    (HERE / 'out').mkdir(exist_ok=True)
    out = HERE / f'out/mix-{a.v}.wav'
    subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', str(out)], check=True)
    print(out.name, 'written')

if __name__ == '__main__':
    main()
