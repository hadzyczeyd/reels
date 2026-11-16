# Kur'an riječ po riječ: premium promo

Tri videa (H.264, 30 fps, AAC) + cover i thumbnail, sve iz jedne seek stranice:

| Fajl | Format | Trajanje |
|---|---|---|
| `out/kuran-promo-9x16.mp4` | 1080×1920 | 58,5 s |
| `out/kuran-promo-16x9.mp4` | 1920×1080 | 58,5 s |
| `out/kuran-promo-15s-9x16.mp4` | 1080×1920 | 15 s |
| `out/cover-9x16.png`, `out/thumbnail-16x9.png` | cover / thumbnail | |

Tekst, hookovi, scenarij i provjera tvrdnji: `script.md`. Caption, YouTube opis, alt tekst i hashtagovi: `caption.txt`.
Zvuk i licence: `CREDITS.txt`.

## Kako je napravljeno

- `assets/shots/`: pravi screenshotovi sajta (Playwright, mobilno 390×844 @3×, desktop 1440×900 @2×, kolačići odbijeni prije snimanja).
  `rp_qul.jpg` je cijeli panel korijena za قُلۡ, snimljen kao jedan visok element da se može skrolati u videu.
- `assets/fonts/`: Amiri Quran i Atkinson Hyperlegible Next, isti fajlovi koje sajt učitava (oba SIL OFL).
- `promo.html`: seek(t) stranica. `?f=v` 9:16, `?f=h` 16:9, `?f=s` 15 s. Boje su tokeni iz CSS-a sajta (`--qac-*`, `--accent`, `--bg`,
  svijetla i tamna tema). Arapski tekst ajeta 112:1 je kopiran iz DOM-a sajta.
- `render.mjs`: Playwright → ffmpeg, 3 podkadra po kadru (motion blur), `--stills` za contact sheet.
- `mix.py`: zvučni efekti (CC0) na trenucima animacije, `master.sh`: spajanje, mastering i mjerenje na izvezenom MP4.
- `cover.html` + `shoot_cover.mjs`: cover i thumbnail.

```
node render.mjs "promo.html?f=v" out/kuran-promo-9x16.mp4 30 3 4    # pravi out/kuran-promo-9x16_silent.mp4
node render.mjs "promo.html?f=h" out/kuran-promo-16x9.mp4 30 3 4
node render.mjs "promo.html?f=s" out/kuran-promo-15s-9x16.mp4 30 3 4
bash master.sh
node shoot_cover.mjs
node render.mjs "promo.html?f=v" out/sheet.png --stills 1,6,12,24,33,45,56   # provjera kadrova
```

Skillovi korišteni kao pravila (ne kao gotov kod): video-shotcraft (pravi screenshotovi, tokeni iz proizvoda, jedan pokret po kadru,
pauze ≥1 s, nezavisna završna provjera), motion-promo i remotion-marketing-video (dvije orijentacije iz istog timelinea),
video-audio-stack i sound-effects (efekti vezani za radnju na ekranu, bez muzike), hook-generator i story-reel-scriptwriter (tekst),
caption-writer i social-seo-researcher (caption). Remotion nije korišten jer ovdje radi provjereni Playwright render bez preuzimanja
dodatnog Chromea; tajming i pokreti su napisani po istim pravilima.
