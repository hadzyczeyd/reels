# z-one.dev reel: "Five apps, one place"

- `voiceover.txt`: approved script.
- `voice-samples/`: the full voiceover generated locally with Kokoro (sherpa-onnx,
  model `kokoro-multi-lang-v1_0` from the k2-fsa GitHub releases) in four voices.
- `kokoro_say.py` + `kokoro-extra-lexicon.txt`: how they were made. The extra lexicon adds
  words Kokoro would otherwise skip (inquiries, WhatsApp, apps, logins, dev…).
  The TTS text replaces "Z-One" with "Z One" and drops quote marks.

```
pip install sherpa-onnx
python3 kokoro_say.py <model dir> 16 us 1.0 out.wav vo_tts.txt   # 16 = am_michael
```
(kokoro_say.py expects kokoro-extra-lexicon.txt saved as ../extra-lexicon.txt next to the model dir.)

## The video

34.7 s, synced to the supplied voiceover (short script, public/vo/vo.mp3). Part 1: five apps
floating in 3D, "log in" locks, messages falling through a crack, everything pulled into one
frame. Part 2: real screens of the Z-One demo workspace ("City Auto Care", example data,
@example.com addresses) in one 3D browser frame with camera moves: dashboard, leads inbox
(sources), board (new → won), bookings, AI reply drafts, AI post ideas, tasks, team chat,
then all screens side by side and the end card.

- Scenes: `src/scenes/Five.tsx`, cover: `src/Cover.tsx`, screens: `public/shots/`
- Sync: `python3 tools/sync_vo.py 32.2`
