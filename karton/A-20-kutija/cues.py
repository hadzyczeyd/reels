# A "Treba vam samo 20 kutija?" · CC0 SFX only, no music. (time s, sound, dB, pitch, pan, trim)
DUR = 15.0
T = dict(naruc=2.45, bez=4.0, row=4.0, lid=5.9, mail=6.95, preg=8.0, col=9.05, kraft=9.1, bijela=9.65, crna=10.2, mjera=10.95, end=12.45)
CUES = [(0.0, 'wsoft', -22, 1.0, 0, None)]
for i in range(20):                       # each box lands (page: t = -.45 + i*.088, hits floor/stack after .42 s)
    t = -.45 + i * .088 + .42
    if t < 0: continue
    snd = ['dthud', 'wood', 'drop'][i % 3]
    CUES.append((t, snd, -21 + (i % 2) * 2, .9 + (i % 5) * .05, (-.4, .4, 0, -.2)[i % 4], .5))
    CUES.append((t + .3, 'tick1', -26, 1.0 + i * .015, 0, None))   # counter tick
CUES += [
    (1.64, 'thud', -14, 1.0, 0, None),               # 20 / 20
    (0.55, 'tap', -18, 1.1, 0, None),                # ball lands on "20"
    (T['naruc'], 'stamp', -13, 1.0, 0, None),        # "Naručite 20."
    (T['bez'], 'swish', -18, 1.0, -.3, None), (T['bez'] + .05, 'tap', -18, 1.0, 0, None),
    (T['bez'] + .1, 'hit', -15, 1.0, 0, None),       # shake on "Bez"
    (T['row'] + .1, 'pop', -18, .95, -.5, None), (T['row'] + .22, 'pop', -18, 1.05, 0, None), (T['row'] + .34, 'pop', -18, 1.15, .5, None),
    (T['lid'] - .2, 'woosh', -20, 1.1, 0, None), (T['lid'] + .15, 'bopen', -14, 1.0, 0, None),
    (T['mail'] - .1, 'swipe', -20, 1.0, .3, None), (T['mail'] + .1, 'paper', -14, 1.0, 0, None),
    (T['preg'], 'slide', -16, 1.0, 0, None), (T['preg'] + .05, 'paper2', -18, 1.0, 0, None),
    (T['col'] - .3, 'bclose', -14, 1.0, 0, None), (T['col'] - .2, 'woosh', -20, .9, 0, None),
    (T['kraft'], 'tick2', -15, 1.0, -.2, None), (T['bijela'], 'tick2', -15, 1.08, 0, None), (T['crna'], 'tick2', -15, 1.16, .2, None),
    (T['kraft'] + .02, 'tap', -19, 1.0, 0, None), (T['bijela'] + .02, 'tap', -19, 1.05, 0, None), (T['crna'] + .02, 'tap', -19, 1.1, 0, None),
    (T['mjera'] + .1, 'pencil', -15, 1.0, 0, .8),
    (T['end'] - .55, 'riser', -17, 1.0, 0, None),
    (T['end'] + .15, 'stamp', -11, .9, 0, None), (T['end'] + .15, 'boom', -16, 1.0, 0, 2.4),
    (T['end'] + .55, 'pop', -18, 1.0, 0, None), (T['end'] + 1.0, 'tap', -16, 1.0, 0, None), (T['end'] + 1.25, 'pop2', -20, 1.1, 0, None),
]
