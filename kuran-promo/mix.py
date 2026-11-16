#!/usr/bin/env python3
"""Sound for the kuran-rijecporijec.com promo. No music, no instruments, no voice, no recitation:
only quiet CC0 recordings (paper, book, card slides, soft clicks, whooshes), one cue per animation moment in promo.html.

usage: python3 mix.py long|short  -> out/mix-<v>.wav (48 kHz stereo, before mastering)
The 9:16 and 16:9 main versions share the long timeline.
"""
import argparse, subprocess
from pathlib import Path
HERE = Path(__file__).resolve().parent
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
DUR = {'long': 58.5, 'short': 15.0}

SOFTW = SE / 'transition/fs-816262-broomstick-whoosh-3-quiet-okm1.ogg'   # Sadiquecat, Freesound CC0
QUICKW = SE / 'whoosh/fs-683101-quick-woosh.ogg'                        # florianreichelt, Freesound CC0
WOOSH = SE / 'transition/fs-683096-woosh.ogg'                           # florianreichelt, Freesound CC0
KW = SE / 'kit/whoosh.ogg'                                              # qubodup, Freesound CC0
TICK = SE / 'kit/tick.ogg'                                              # Squirrel_404, Freesound CC0
IMPACT = SE / 'kit/impact.ogg'                                          # peoplearehappy, Freesound CC0
TAP = EV / 'click-soft.wav'                                             # Kenney UI Audio (click1) CC0
TAP2 = EV / 'click-mouse.wav'                                           # Kenney UI Audio (mouseclick1) CC0
TOGGLE = EV / 'toggle.wav'                                              # Kenney Interface Sounds (toggle_001) CC0
SHEET_UP = EV / 'slide-1.wav'                                           # Kenney Casino Audio (card-slide-1) CC0
SHEET_DN = EV / 'slide-2.wav'                                           # Kenney Casino Audio (card-slide-5) CC0
SCROLL = EV / 'scroll.wav'                                              # Kenney Interface Sounds (scroll_001) CC0
BOOK = EV / 'book-open.wav'                                             # Kenney RPG Audio (bookOpen) CC0
PAGE = EV / 'page-turn.wav'                                             # Kenney RPG Audio (bookFlip1) CC0
PAPER1, PAPER2 = EV / 'paper-handle-1.wav', EV / 'paper-handle-2.wav'   # Luckius, OpenGameArt CC0
SOFTHIT = EV / 'impact-soft-3.wav'                                      # Kenney Impact Sounds (impactSoft_medium_003) CC0

# (time s, file, gain dB, pitch ratio, pan)
def long_cues():
    c = [
        (0.05, BOOK, -24, 1.0, 0),          # the ayah fades in
        (1.25, QUICKW, -26, 1.0, 0),        # the question
    ]
    for i, a in enumerate([2.4, 2.9, 3.4, 3.9]):          # gold marks under the words, right to left
        c.append((a, TICK, -21, 1.0 + .04 * i, .25 - .17 * i))
    c += [
        (5.15, SOFTW, -19, 1.0, 0),         # light opens (theme wipe)
        (6.08, TAP, -15, 1.0, 0.05),        # tap on أَحَدٌ
        (6.40, PAPER1, -23, 1.0, 0),        # translation appears
        (8.25, KW, -25, 1.0, 0),            # logo line
        (10.15, SOFTW, -24, 1.1, 0),        # ayah moves up
    ]
    for i, a in enumerate([11.0, 13.6, 16.2, 18.8]):      # four taps, right to left, and the card changes
        c.append((a - .02, TAP if i % 2 == 0 else TAP2, -15, 1.0, .2 - .13 * i))
        c.append((a + .08, SHEET_DN if i else SHEET_UP, -24, 1.0 + .03 * i, 0))
    c += [
        (20.95, SOFTW, -25, 1.0, 0),        # card leaves
        (21.75, WOOSH, -21, 1.0, 0),        # phone with the colour legend rises
        (22.65, SOFTHIT, -27, 1.0, 0),      # phone settles
    ]
    for i in range(4):                                     # each line reaches its legend dot
        c.append((23.3 + i * .55 + .75, TICK, -24, 1.1 + .05 * i, -.15))
    c += [
        (29.55, SOFTW, -23, 1.0, 0),        # back to the sura screen
        (30.88, TAP, -15, 1.0, .15),        # tap on قُلۡ
        (31.02, SHEET_UP, -19, 1.0, 0),     # root panel slides up
        (32.20, SOFTW, -25, .95, 0),        # camera pushes in
        (34.90, SCROLL, -22, 1.0, 0),       # panel scrolls to the verbs
        (35.80, SCROLL, -25, 1.06, 0),
        (39.95, SHEET_DN, -22, .95, 0),     # panel closes
        (40.40, WOOSH, -21, .95, 0),        # desktop + phone
        (43.80, TOGGLE, -16, 1.0, .2),      # dark theme
        (46.55, PAGE, -18, 1.0, .1),        # the list of suras
        (47.20, SCROLL, -24, 1.0, .1),
        (49.80, SOFTW, -19, .9, 0),         # dark closes in
        (51.15, QUICKW, -27, .95, 0),       # second line
        (53.45, IMPACT, -22, 1.0, 0),       # logo
        (54.15, PAPER2, -25, 1.0, 0),       # button
    ]
    return c

def short_cues():
    c = [(0.05, BOOK, -24, 1.0, 0), (0.70, QUICKW, -26, 1.0, 0)]
    for i in range(4):
        c.append((1.55 + .32 * i, TICK, -21, 1.0 + .04 * i, .25 - .17 * i))
    c += [
        (3.35, SOFTW, -19, 1.0, 0),
        (4.08, TAP, -15, 1.0, .05),
        (4.40, PAPER1, -23, 1.0, 0),
        (6.95, WOOSH, -21, 1.0, 0),         # phone rises
        (7.68, TAP, -15, 1.0, .15),
        (7.82, SHEET_UP, -19, 1.0, 0),
        (8.50, SOFTW, -25, .95, 0),
        (9.40, SCROLL, -22, 1.0, 0),
        (10.75, SOFTW, -19, .9, 0),         # dark closes in
        (11.55, IMPACT, -22, 1.0, 0),       # logo
        (12.20, PAPER2, -25, 1.0, 0),
    ]
    return c

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('v', choices=['long', 'short']); a = ap.parse_args()
    dur, cues = DUR[a.v], (long_cues() if a.v == 'long' else short_cues())
    args = ['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo']
    for c in cues: args += ['-i', str(c[1])]
    parts, labs = [], ['[0:a]']
    # balance: sustained sounds (whoosh, paper, slides, book) carry the loudness, short clicks/ticks stay under them
    SUST = {SOFTW, QUICKW, WOOSH, KW, SHEET_UP, SHEET_DN, BOOK, PAGE, PAPER1, PAPER2, SCROLL}
    cues = [(t, f, db + (5 if f in SUST else -3), r, pan) for (t, f, db, r, pan) in cues]
    for i, (t, _, db, r, pan) in enumerate(cues, start=1):
        ch = f'[{i}:a]aresample=48000,aformat=channel_layouts=mono'
        if r != 1.0: ch += f',asetrate={48000 * r:.0f},aresample=48000'
        l, rr = (1 - pan) / 2 ** 0.5, (1 + pan) / 2 ** 0.5
        ch += f',pan=stereo|c0={min(1, l):.3f}*c0|c1={min(1, rr):.3f}*c0,volume={db}dB,adelay={int(t * 1000)}:all=1[s{i}]'
        parts.append(ch); labs.append(f'[s{i}]')
    parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur}[out]')
    (HERE / 'out').mkdir(exist_ok=True)
    out = HERE / f'out/mix-{a.v}.wav'
    subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', str(out)], check=True)
    print(out)

if __name__ == '__main__':
    main()
