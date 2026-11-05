# Kur'an riječ po riječ: reel #3 (kviz: glagol ili imenica?)

1080×1920, 47 s, bez voiceovera (muzika se dodaje u Instagramu). Mirni "mushaf" stil:
krem papir, zlatni okvir, EB Garamond naslovi, arapski u Amiri Quran fontu kao u aplikaciji,
boje gramatičkih uloga preuzete tačno iz legende na kuran-rijecporijec.com.

- Scene i tajminzi: `src/Reel.tsx` (objekat `S`)
- Cover: `src/Cover.tsx`
- Screenshotovi aplikacije (telefon, 400 px viewport, 3×): `public/shots/`

```
npm install
npx remotion render src/index.ts Reel out/kuran-reel.mp4
npx remotion still src/index.ts Cover out/cover.png
```
