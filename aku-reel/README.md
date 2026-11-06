# Akademija Ibn Usejmin: promotivni reel

1080×1920, 56.5 s, bez voiceovera. Boje i fontovi Akademije (bordo/šljiva, zlato, krem;
Playfair Display + Inter), CSS 3D: uređaji u perspektivi, carousel knjiga, 3D stepenice ispita,
diploma koja se okreće.

- Scene i tajminzi: `src/Reel.tsx` (objekat `S`), cover: `src/Cover.tsx`
- Pravi screenshotovi platforme (promo nalog, Grupa D): `public/shots/`. Baneri sa
  nezavršenim zadacima testnog naloga su sakriveni samo na screenshotu.
- Historija testa i diploma/idžaza su ilustracije u stilu platforme (nalog još nema rezultata).

```
npm install
npx remotion render src/index.ts Reel out/reel.mp4
npx remotion still src/index.ts Cover out/cover.png
```
