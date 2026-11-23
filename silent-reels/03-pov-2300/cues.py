# 03 "POV: it's 23:00." · clock, typing, the closed sign, days flip, the other site books. (time, sound, dB, pitch, pan, trim)
DUR = 11.5
CUES = [
    *[(0.03 + i * .09, 'tick1' if i % 2 else 'tick2', -12, 1.0 + i * .05, -.3 + i * .15, None) for i in range(5)],   # digits roll
    (0.45, 'thud', -10, 0.9, 0, None),                                     # 23:00 lands
    (0.90, 'swish', -17, 1.0, 0, None), (1.00, 'woosh', -17, 1.0, 0, None),  # line + phone rises
    *[(1.50 + i * .047, 'type1' if i % 2 else 'type2', -16, 1.0 + (i % 3) * .05, .1, None) for i in range(19)],   # "car service near me"
    *[(2.45 + i * .1, 'pop', -20, 1.0 + i * .08, 0, None) for i in range(3)],   # results
    (2.70, 'swipe', -15, 1.0, 0, None),                                    # your website
    (3.25, 'hit', -12, 1.0, 0, None),                                      # box on the hours
    (3.60, 'error', -14, 1.0, 0, None),                                    # CLOSED NOW
    (4.00, 'thud', -13, 0.85, 0, None),                                    # He waits.
    *[(4.35 + i * .3, 'clock', -14, 1.0, 0, None) for i in range(3)],      # 23:15 / 23:40 / 00:10
    (5.10, 'woosh', -15, 0.85, 0, None),                                   # phone falls away
    *[(5.50 + i * .25, 'page', -14, 1.0 + i * .06, 0, None) for i in range(3)],   # days flip
    (6.30, 'swish', -17, 1.0, 0, None), (6.45, 'woosh', -16, 1.1, 0, None),      # two days later, the other site
    (6.80, 'tap', -8, 1.0, 0, None), (7.05, 'success', -12, 1.0, 0, None),       # booked
    (7.80, 'hit', -10, 0.9, 0, None), (8.25, 'drama', -15, 1.0, 0, 2.0),         # Open at / 23:00?
    (8.90, 'riser', -18, 1.0, 0, None), (9.30, 'boom', -14, 1.0, 0, 2.2),        # end card
    (9.65, 'pop', -16, 1.0, 0, None), (10.2, 'tick1', -16, 1.1, 0, None),
]
