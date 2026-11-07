# Kokoro TTS via sherpa-onnx: python3 say.py <model dir> <speaker id> <gb|us> <speed> <out.wav> <text file>
import sherpa_onnx, sys, wave, numpy as np
d, sid, acc, speed, out, txtf = sys.argv[1], int(sys.argv[2]), sys.argv[3], float(sys.argv[4]), sys.argv[5], sys.argv[6]
lex = f"{d}/../extra-lexicon.txt,{d}/lexicon-{'gb' if acc == 'gb' else 'us'}-en.txt"
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(
    model=f"{d}/model.onnx", voices=f"{d}/voices.bin", tokens=f"{d}/tokens.txt", data_dir=f"{d}/espeak-ng-data", dict_dir=f"{d}/dict", lexicon=lex), num_threads=4))
tts = sherpa_onnx.OfflineTts(cfg)
paras = [p.strip() for p in open(txtf).read().split('\n\n') if p.strip()]
sr = None
chunks = []
for p in paras:
    a = tts.generate(p, sid=sid, speed=speed)
    sr = a.sample_rate
    chunks.append(np.array(a.samples, dtype=np.float32))
    chunks.append(np.zeros(int(sr * 0.35), dtype=np.float32))  # pause between lines
audio = np.concatenate(chunks)
with wave.open(out, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes())
print(out, round(len(audio) / sr, 1), 's')
