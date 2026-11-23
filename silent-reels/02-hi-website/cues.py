# 02 "Hi. I'm your website." · typing ticks, swaps, glitch, zoom-through, end. (time, sound, dB, pitch, pan, trim)
DUR = 11.0
CUES = [
    (0.12, 'type1', -10, 1.0, -0.2, None), (0.30, 'type2', -10, 1.05, 0.0, None), (0.48, 'type1', -10, 1.1, 0.2, None),
    (0.90, 'thud', -11, 0.9, 0, None), (0.90, 'woosh', -16, 0.9, 0, None),          # the window slams in
    (1.35, 'tick1', -12, 1.0, 0, None), (1.35, 'swish', -20, 1.0, 0, None),         # "your website."
    (2.10, 'swipe', -15, 0.9, 0, None),                                              # it shrinks
    (2.40, 'pop', -16, 1.0, 0, None),                                                # "Your"
]
for i, t in enumerate([2.6, 3.4, 4.2]):                                             # word swaps + squiggle
    CUES += [(t, 'thud', -13, 1.0 + i * .06, 0, None), (t, 'tick2', -12, 1.0 + i * .08, (-.2, 0, .2)[i], None), (t + .15, 'swish', -19, 1.1 + i * .05, 0, None)]
CUES += [
    (5.10, 'glitch', -12, 1.0, 0, None), (5.10, 'noise', -18, 1.0, 0, 1.1), (5.45, 'glitch', -14, 0.9, 0.3, None), (5.80, 'error', -15, 1.0, 0, None),
    (6.20, 'rewind', -16, 1.2, 0, 0.7),                                              # zoom through the 0
    (6.85, 'hit', -10, 0.9, 0, None),
    (6.90, 'thud', -11, 1.0, 0, None), (7.35, 'drama', -16, 1.0, 0, 2.0),           # Treat me / better.
    (8.20, 'riser', -17, 1.0, 0, None), (8.60, 'boom', -14, 1.0, 0, 2.4),           # end card
    *[(8.9 + i * .12, 'tick1', -16, 1.0 + i * .05, -.3 + i * .15, None) for i in range(5)],
    (9.6, 'pop', -18, 1.1, 0, None),
]
