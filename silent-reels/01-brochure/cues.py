# 01 "Your website isn't a brochure." · one hit per word, no music. (time, sound, dB, pitch, pan, trim)
DUR = 12.0
W = [0.00, 0.38, 0.76, 1.14, 2.20, 2.55, 2.90, 3.25, 4.40, 5.00, 5.60, 6.25, 6.90, 7.85]
ACC = {3: 'thud', 7: 'thud', 10: 'thud', 13: 'thud'}          # big words land heavier
CUES = []
for i, t in enumerate(W):
    CUES.append((t, ['tick1', 'tick2'][i % 2], -14, 1.0 + (i % 4) * .04, (-.3, .3)[i % 2], None))
    CUES.append((t, 'swish', -24, 1.0 + (i % 3) * .06, (.3, -.3)[i % 2], None))   # the background flip
    if i in ACC: CUES.append((t, ACC[i], -14, 1.0, 0, None))
CUES += [
    (1.62, 'swipe', -16, 1.1, 0.2, None),       # strike through "brochure"
    (3.25, 'pop', -16, 1.0, 0, None),           # employee (pink)
    (8.10, 'riser', -16, 1.0, 0, None),         # into the logo
    (9.00, 'boom', -13, 1.0, 0, 2.6),           # logo lands
    (9.70, 'woosh', -18, 1.1, 0, None),         # pink sweep
    (10.00, 'pop', -18, 1.2, 0, None),          # subline
]
