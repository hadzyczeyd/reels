#!/usr/bin/env python3
"""Audio for the seminar video: no music, no instruments.

0.00–5.13  Bismillah (Mahmoud Khalil al-Husary, everyayah.com 001001), alone.
5.2 →      a very quiet real room tone (Freesound CC0) and a few paper sounds (Kenney / OpenGameArt CC0) on visual moments.
The narration is not recorded yet; when it arrives it goes in as --vo and the subtitles are re-timed to it.

usage: python3 mix.py long|short [--vo narration.mp3 --vo-start 5.3]  -> out/mix-<v>.wav (48 kHz stereo, not normalised)
"""
import argparse, subprocess
from pathlib import Path
HERE = Path(__file__).resolve().parent
BISM = HERE.parent / 'aku-reel/audio/bismillah_husary.mp3'
EV = HERE.parent / '.claude/skills/editing-videos/library/sfx'
SE = HERE.parent / '.claude/skills/sound-effects/sfx'
ROOM = SE / 'ambience/fs-426767-apartment-room-tone-wav.ogg'
DUR = {'long': 45.0, 'short': 16.0}
# (time, file, gain dB)
CUES = {
    'long': [(5.45, EV / 'page-turn.wav', -14),        # camera slides over the open book
             (17.45, EV / 'paper-handle-1.wav', -16),   # step 2: the PDF
             (24.55, EV / 'paper-handle-2.wav', -18),   # date cards
             (30.10, EV / 'book-open.wav', -16),        # the link
             (37.10, EV / 'page-turn.wav', -19)],       # dova
    'short': [(7.70, EV / 'paper-handle-1.wav', -16),
              (10.00, EV / 'paper-handle-2.wav', -18),
              (12.80, EV / 'book-open.wav', -16)],
}

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('v', choices=['long', 'short'])
    ap.add_argument('--vo'); ap.add_argument('--vo-start', type=float, default=5.3); ap.add_argument('--room-db', type=float, default=-36)
    a = ap.parse_args(); dur = DUR[a.v]
    args = ['ffmpeg', '-v', 'error', '-y', '-i', str(BISM), '-stream_loop', '-1', '-i', str(ROOM)]
    for _, f, _ in CUES[a.v]: args += ['-i', str(f)]
    if a.vo: args += ['-i', a.vo]
    parts = [f'[0:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={dur}[b]',
             f'[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{dur - 5.2:.2f},afade=t=in:d=2,afade=t=out:st={dur - 5.2 - 1.5:.2f}:d=1.5,volume={a.room_db}dB,adelay=5200:all=1,apad=whole_dur={dur}[r]']
    labs = ['[b]', '[r]']
    for i, (t, _, db) in enumerate(CUES[a.v], start=2):
        parts.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={db}dB,adelay={int(t * 1000)}:all=1,apad=whole_dur={dur}[s{i}]'); labs.append(f'[s{i}]')
    if a.vo:
        k = 2 + len(CUES[a.v])
        parts.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(a.vo_start * 1000)}:all=1,apad=whole_dur={dur}[vo]'); labs.append('[vo]')
    parts.append(''.join(labs) + f'amix=inputs={len(labs)}:normalize=0,atrim=0:{dur}[out]')
    (HERE / 'out').mkdir(exist_ok=True)
    out = HERE / f'out/mix-{a.v}.wav'
    subprocess.run(args + ['-filter_complex', ';'.join(parts), '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', str(out)], check=True)
    print(out.name, 'written')

if __name__ == '__main__':
    main()
