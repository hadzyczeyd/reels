# z-one.dev reel: "…and then what?"

1080×1920 motion-graphics reel (about 65 s) built with Remotion, in the style of the
"So you… BUT…" reference reel: magenta on near-black, light scenes in between,
headline captions at the top, a red BUT stamp on every problem.

- Script / pacing: `src/timeline.ts` (`BEATS`). `voiceover.txt` is the same script, spelled for AI voices.
- Scenes: `src/scenes/Act1.tsx` (the trap), `src/scenes/Act2.tsx` (z-one.dev + Z-One platform + end card).
- Mock UIs (client website, Z-One dashboard): `src/scenes/Mocks.tsx`.
- Colours / fonts: `src/theme.ts`. Fonts are bundled in `public/fonts`.

## Render

```
npm install
export REMOTION_BROWSER=/path/to/chrome-headless-shell   # optional, if Remotion can't download its own
npx remotion render src/index.ts Explainer out/zone-reel.mp4      # 30 fps
npx remotion render src/index.ts Explainer60 out/zone-reel60.mp4  # 60 fps
node stills.mjs check 5 20 40 && ./sheet.sh check               # quick preview stills
```

## Voiceover

Put the voiceover at `public/vo/vo.mp3`, transcribe it with word timestamps and write
`src/voTiming.ts`. Every beat and every caption word then re-times itself to the voice.

### How the voiceover was synced

```
ffmpeg -i <voiceover video> -vn -ac 1 -ar 44100 public/vo/vo.mp3
ffmpeg -i public/vo/vo.mp3 -ar 16000 -ac 1 vo16.wav
pip install sherpa-onnx    # model: sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8 (k2-fsa GitHub releases)
python3 tools/asr.py <model dir> vo16.wav tools/vo_words.json
python3 tools/sync_vo.py 64.28          # writes src/voTiming.ts
ffmpeg -i out/raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 out/zone-reel.mp4
```
`sync_vo.py` maps spoken phrases onto the shorter captions ("search engine optimization" → SEO,
"z one dot dev" → z-one.dev) and stops if the voice and the script drift apart.
