#!/usr/bin/env python3
"""Quiet music bed for the Z-One demo, synthesised in code (no licence needed): soft detuned pads moving through
Dmaj9 - Bm9 - Gmaj9 - A6sus, sparse bell plucks on chord tones, a long synthetic reverb, a lift into the end card.
Writes music.wav (48 kHz stereo). It is mixed far under the voice in mix.py."""
import numpy as np, wave
from pathlib import Path

SR, DUR = 48000, 99.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
t = np.arange(N) / SR
midi = lambda m: 440.0 * 2 ** ((m - 69) / 12)
CHORDS = [[50, 57, 61, 64, 66], [47, 54, 57, 61, 64], [43, 50, 54, 57, 62], [45, 52, 54, 57, 62]]   # D, Bm, G, A (with 7/9/6)
LEN = 6.0

def env(n, a, r):
    e = np.ones(n); ai = int(a * SR); ri = int(r * SR)
    e[:ai] = np.linspace(0, 1, ai) ** 2; e[-ri:] *= np.linspace(1, 0, ri) ** 1.5
    return e

def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); z = 0.0
    for i in range(len(x)): z = (1 - a) * x[i] + a * z; y[i] = z
    return y

L = np.zeros(N); R = np.zeros(N)
k = 0
while k * LEN < DUR:
    t0 = k * LEN; ch = CHORDS[k % 4]
    if t0 >= 92.0: break
    n = int((LEN + 2.5) * SR); s0 = int(t0 * SR); s1 = min(N, s0 + n); m = s1 - s0
    tt = np.arange(m) / SR
    pad = np.zeros(m)
    for note in ch:
        f = midi(note)
        for det in (-0.12, 0.0, 0.11):
            ph = rng.random() * 2 * np.pi
            ff = f * 2 ** (det / 12)
            pad += (np.sin(2 * np.pi * ff * tt + ph) + 0.25 * np.sin(2 * np.pi * 2 * ff * tt + ph)) / 3
    pad *= env(m, 1.8, 2.6)
    pan = 0.15 * np.sin(k)
    L[s0:s1] += pad * (1 - pan); R[s0:s1] += pad * (1 + pan)
    k += 1
# the end chord: D major, opened up, from 92.4
s0 = int(92.4 * SR); m = N - s0; tt = np.arange(m) / SR
end = sum(np.sin(2 * np.pi * midi(n) * tt) for n in [38, 50, 57, 62, 66, 69]) * env(m, 0.6, 4.0)
L[s0:] += end * 0.9; R[s0:] += end * 0.9
pad_l, pad_r = lowpass(L, 1400), lowpass(R, 1300)

# bell plucks: chord tones an octave up, every 1.5 s with some left out
bell = np.zeros((2, N))
step = 1.5
for i in range(int(92.0 / step)):
    if rng.random() < 0.35: continue
    tb = 3.0 + i * step + rng.uniform(-0.04, 0.04)
    if tb > 91.5: break
    ch = CHORDS[int(tb // LEN) % 4]
    f = midi(rng.choice(ch[1:]) + 12)
    s0 = int(tb * SR); m = min(N - s0, int(2.2 * SR)); tt = np.arange(m) / SR
    b = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2.01 * f * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.4) * (1 - np.exp(-tt * 400))
    p = rng.uniform(-0.5, 0.5)
    bell[0, s0:s0 + m] += b * 0.35 * (1 - p); bell[1, s0:s0 + m] += b * 0.35 * (1 + p)

dry_l, dry_r = pad_l + bell[0], pad_r + bell[1]
# synthetic reverb: decaying noise impulse response, convolved by FFT
irn = int(2.8 * SR); irt = np.arange(irn) / SR
def ir(seed):
    r2 = np.random.default_rng(seed).standard_normal(irn) * np.exp(-irt * 2.3); return lowpass(r2, 3500)
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
wet_l, wet_r = conv(dry_l, ir(1)), conv(dry_r, ir(2))
wet_l /= np.max(np.abs(wet_l)) + 1e-9; wet_r /= np.max(np.abs(wet_r)) + 1e-9
dl = dry_l / (np.max(np.abs(dry_l)) + 1e-9); dr = dry_r / (np.max(np.abs(dry_r)) + 1e-9)
out_l, out_r = 0.55 * dl + 0.45 * wet_l, 0.55 * dr + 0.45 * wet_r
fade = np.ones(N); fade[:int(3 * SR)] = np.linspace(0, 1, int(3 * SR)) ** 2; fade[-int(3.5 * SR):] *= np.linspace(1, 0, int(3.5 * SR)) ** 2
out = np.stack([out_l * fade, out_r * fade], axis=1)
out /= np.max(np.abs(out)) / 0.8
pcm = (out * 32767).astype(np.int16)
with wave.open(str(Path(__file__).with_name('music.wav')), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('music.wav written')
