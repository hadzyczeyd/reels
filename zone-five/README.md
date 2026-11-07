# z-one.dev reel: "Five apps, one business" (in progress)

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
