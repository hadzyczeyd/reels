# C "Isti poklon. Druga kutija." · CC0 SFX only, no music. (time s, sound, dB, pitch, pan, trim)
DUR = 13.0
T = dict(prije=2.2, poslije=3.6, d3=4.55, prozor=6.0, preg=8.2, end=10.0)
CUES = [
    (0.0, 'crumple', -22, 1.1, -.5, .6),            # bag rustle on the left
    (0.1, 'pop', -19, 1.0, .5, None),               # gift box on the right
    (0.5, 'tap', -18, 1.0, 0, None),                # ball on "kutija"
    (T['prije'], 'tick1', -15, 1.0, -.3, None),
    (T['prije'] + .45, 'crumple', -13, 1.0, -.4, 1.0),   # bag crumples
    (T['prije'] + .95, 'woosh', -18, .9, -.4, None),     # and falls out
    (T['poslije'], 'hit', -15, 1.0, 0, None), (T['poslije'] + .05, 'tap', -18, 1.1, 0, None),
    (T['d3'] - .1, 'swish', -20, 1.0, 0, None), (T['d3'] + .85, 'bclose', -12, 1.0, 0, None),
    (T['prozor'] - .1, 'swipe', -20, 1.0, .3, None), (T['prozor'] + .05, 'tick2', -16, 1.0, 0, None),
    (T['prozor'] + .45, 'tap', -16, 1.2, 0, None),        # ball lands on the window
    (T['preg'] - .15, 'woosh', -20, 1.0, 0, None), (T['preg'] + .05, 'paper', -15, 1.0, 0, None),
    (T['preg'] + .4, 'tap', -18, 1.0, 0, None),
] + [(T['preg'] + .55 + i * .12, 'tick3', -20, 1.0 + i * .05, (-.4, 0, .4)[i % 3], None) for i in range(9)] + [
    (T['end'] - .55, 'riser', -17, 1.0, 0, None),
    (T['end'] + .15, 'stamp', -11, .9, 0, None), (T['end'] + .15, 'boom', -16, 1.0, 0, 2.4),
    (T['end'] + .55, 'pop', -18, 1.0, 0, None), (T['end'] + 1.0, 'tap', -16, 1.0, 0, None), (T['end'] + 1.25, 'pop2', -20, 1.1, 0, None),
]
