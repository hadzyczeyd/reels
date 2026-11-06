# z-one.dev reel: "30-second website check"

1080×1920, 46.5 s, synced to the ElevenLabs voiceover in public/vo/vo.mp3. Quiet z-one.dev look:
near-black, Geist + Geist Mono, thin borders, pink (#FF4FA3) only as an accent, cards in CSS 3D.
Example data (City Auto Care, Amra K. "Winter tyres this Saturday?") follows the car-workshop demo on z-one.dev.

- Script / sync: `src/timeline.ts`, `tools/asr.py`, `tools/sync_vo.py 44.67`
- Scenes: `src/scenes/Check.tsx`, cover: `src/Cover.tsx`
- Real site screenshot: `public/shots/d_home.png`

```
npx remotion render src/index.ts Explainer out/raw.mp4
ffmpeg -i out/raw.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 out/zone-check.mp4
```
