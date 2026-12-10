# D "Ambalaža za vaš proizvod?" · CC0 SFX only, no music. (time s, sound, dB, pitch, pan, trim)
DUR = 13.2
T = dict(pok=2.2, onl=4.2, umj=6.25, mj=8.3, end=10.2)
CUES = [(0.0, 'wsoft', -20, 1.0, 0, None), (0.5, 'tap', -18, 1.0, 0, None)]
# the conveyor: a soft tick each time a box passes the centre (about every 0.8 s)
CUES += [(0.15 + i * .78, 'tick3', -24, 1.0 + i * .04, (-.3, .3)[i % 2], None) for i in range(3)]
CUES += [
    (T['pok'] - .1, 'woosh', -19, 1.0, 0, None), (T['pok'] + .05, 'paper', -14, 1.0, 0, None), (T['pok'] + .1, 'tap', -18, 1.0, 0, None),
    (T['pok'] + .4, 'pop', -19, 1.1, 0, None),       # chip
    (T['onl'] - .1, 'swipe', -20, 1.0, .3, None), (T['onl'] + .3, 'tap', -18, 1.05, 0, None),
    (T['onl'] + .4, 'pop', -19, 1.1, 0, None),
    (T['onl'] + 1.35, 'bclose', -12, 1.0, 0, None),  # lid shuts
    (T['umj'] - .1, 'woosh', -19, 1.1, 0, None), (T['umj'] + .05, 'paper2', -15, 1.0, 0, None), (T['umj'] + .3, 'tap', -18, 1.1, 0, None),
    (T['umj'] + .4, 'pop', -19, 1.1, 0, None),
    (T['mj'] - .1, 'swish', -19, .95, 0, None), (T['mj'] + .35, 'tap', -18, 1.15, 0, None),
    (T['mj'] + .6, 'pencil', -15, 1.0, 0, .8),
    (T['end'] - .55, 'riser', -17, 1.0, 0, None),
    (T['end'] + .15, 'stamp', -11, .9, 0, None), (T['end'] + .15, 'boom', -16, 1.0, 0, 2.4),
    (T['end'] + .55, 'pop', -18, 1.0, 0, None), (T['end'] + 1.0, 'tap', -16, 1.0, 0, None), (T['end'] + 1.25, 'pop2', -20, 1.1, 0, None),
]
