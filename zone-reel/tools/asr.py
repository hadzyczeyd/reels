# Transcribe a 16 kHz mono wav with sherpa-onnx Parakeet TDT, output word timestamps as JSON.
import json, sys, wave
import numpy as np
import sherpa_onnx

mdir, wav, out = sys.argv[1], sys.argv[2], sys.argv[3]
rec = sherpa_onnx.OfflineRecognizer.from_transducer(
    encoder=f"{mdir}/encoder.int8.onnx", decoder=f"{mdir}/decoder.int8.onnx", joiner=f"{mdir}/joiner.int8.onnx",
    tokens=f"{mdir}/tokens.txt", model_type="nemo_transducer", num_threads=4)
with wave.open(wav) as w:
    sr = w.getframerate()
    audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768

# chunk on ~20 s windows at quiet points so the model stays accurate
words = []
win = 20 * sr
pos = 0
while pos < len(audio):
    end = min(len(audio), pos + win)
    if end < len(audio):
        # move the cut to the quietest 50 ms in the last 4 s of the window
        best, bi = 1e9, end
        for k in range(end - 4 * sr, end, sr // 50):
            e = float(np.mean(audio[k:k + sr // 20] ** 2))
            if e < best:
                best, bi = e, k + sr // 40
        end = bi
    s = rec.create_stream()
    s.accept_waveform(sr, audio[pos:end])
    rec.decode_stream(s)
    r = s.result
    off = pos / sr
    cur = None
    for tok, ts in zip(r.tokens, r.timestamps):
        if tok.startswith("▁") or tok.startswith(" ") or cur is None:
            if cur: words.append(cur)
            cur = {"w": tok.lstrip("▁ "), "start": round(off + ts, 3)}
        else:
            cur["w"] += tok
    if cur: words.append(cur)
    pos = end
for i, w in enumerate(words):
    w["end"] = round(words[i + 1]["start"] if i + 1 < len(words) else len(audio) / sr, 3)
json.dump(words, open(out, "w"), indent=0)
print(" ".join(f"{w['w']}[{w['start']}]" for w in words))
