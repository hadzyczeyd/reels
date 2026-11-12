# Seminar „PROPISI POSTA“ (Akademija Ibn Usejmin)

Slike (PNG) i videi napravljeni u kodu; svi tekstovi su doslovno iz briefa (`lib.js`, objekat `TXT`).

- `lib.js` - tekstovi, boje, pozadina (gradijent + girih + amblem 6 %), ilustracija, ikone, kartice, dugme
- `poster.template.html` + `shoot.mjs` → `out/slike/*.png` (A post, B kvadrat, C story, D karusel 1–4, E cover)
- `video.template.html` + `render.mjs` → videi (`?f=story|square|wide&v=long|short`), `render_all.sh`
- `mix.py long|short [--vo naracija.mp3 --vo-start 5.3]` → zvuk; `make_srt.py` → `out/titlovi-*.srt`
- `build.py` ubacuje fontove, logo i lib u stranice

```
python3 build.py && node shoot.mjs            # slike
bash render_all.sh 8.6                        # 6 videa + mastering (volume 8.6 dB, alimiter -5.2 dBFS, AAC 192k)
```
Kad stigne snimljena naracija: transkribovati riječi, upisati vremena u `SUBS` (video.template.html), `python3 make_srt.py`,
`python3 mix.py long --vo vo.mp3`, ponovo `render_all.sh`.
