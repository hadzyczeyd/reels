# Prompt za novi session: reklamni reelovi za firmu koja proizvodi kartonske kutije

Kopiraj sve ispod linije u novi chat (repo: hadzyczeyd/reels).

---

Radiš sa mnom na Instagram reelovima, ovaj put kao **reklame za klijenta: firmu koja proizvodi kartonske kutije**. **Reklame idu BEZ GLASA (bez voiceovera):** priču nose tekst na ekranu, animacija i pravi snimci, uz zvučne efekte. Repo je `hadzyczeyd/reels`. Sav rad ide u novi folder `karton/` u repou, a sve commitaj i pushaj na radnu granu koju ti sesija dodijeli. Prije početka pročitaj ovaj prompt do kraja, pa `NEW_CHAT_PROMPT.md`, `reel-playbook.md`, `story-reels/SCRIPTS-v10.md` (moji podaci o tome šta radi) i `silent-reels/` (moji reelovi bez glasa: `01-brochure`, `02-hi-website`, `03-pov-2300`), i pogledaj `.claude/skills/`.

## Ko sam
- Zejd Hadžić, Z-One (z-one.dev, Instagram @tryzone.dev). Pričaj sa mnom na bosanskom.
- Ovo je posao za klijenta, ne za Z-One. Brend, ton i jezik videa su klijentovi. Ako ne kažem drugačije, tekst u videu je na **bosanskom**. Nema voiceovera i ne koristi ElevenLabs. Prije pisanja me pitaj da li je publika lokalna (BiH/regija) ili strani kupci; ako je strana, sve ide na engleskom.

## Šta mi treba od klijenta (pitaj me prije nego išta napraviš)
Ne pravi ništa dok ovo nemaš. Ono što ne znam, ne izmišljaj.
1. Ime firme, logo (SVG ili PNG s transparentnom pozadinom), boje i font, ako ih imaju.
2. Šta tačno proizvode: vrste kutija (transportne, ambalaža za proizvode, pizza kutije, kutije s printom...), materijal (troslojni ili petoslojni val...), da li rade print i po mjeri.
3. Kome prodaju: B2B (proizvođači, webshopovi, pekare, selidbe) ili i fizičkim licima.
4. Provjerljive činjenice koje smijem koristiti: godina osnivanja, kapacitet, minimalna narudžba, rok isporuke, certifikati (npr. FSC), lokacija, gradovi u koje dostavljaju. Samo što klijent potvrdi.
5. **Pravi snimci i fotografije**: pogon, mašine, kutije, pakovanje, ljudi na poslu. Reklama s pravim snimcima prolazi bolje od mockupa. Ako ih nema, koristi ilustrovane primjere s oznakom "Example".
6. Cilj reklame: upiti (poziv, WhatsApp, forma), posjete sajtu ili prepoznatljivost. Kontakt podaci i sajt za CTA.
7. Da li ide kao plaćena reklama (Meta Ads) ili organski na njihov profil, i na čiji Instagram. Moj Buffer i PostZen su povezani samo na @tryzone.dev; klijentove reklame **ne objavljuj na mom profilu**.
8. Muzika: Z-One reelovi idu bez muzike, ali za klijenta pitaj. Ako može, samo licencirana ili CC0 muzika uz dokaz licence u `CREDITS.txt`.

## Pravila (obavezno)
1. **Nikad ne izmišljaj činjenice ni statistike** o klijentu, kutijama ili industriji. Brojke samo iz izvora (link u `CREDITS.txt`) ili od klijenta. Mockupi i primjeri nose oznaku "Example".
2. Bez emojija u captionima. Bez fraza "game-changer", "unlock", "elevate", "delve", "here's the thing", "nobody is talking about" (i bosanskih ekvivalenata tipa "revolucionarno", "podignite na viši nivo").
3. Jedan jasan CTA na kraju: poziv, WhatsApp ili "pošalji upit". Za "Comment RIJEČ" mora postojati stvaran resurs (npr. PDF "Kako izabrati pravu kutiju").
4. Zvučni efekti samo iz CC0 biblioteka u repou (`.claude/skills/sound-effects/sfx/`, `.claude/skills/editing-videos/library/sfx/`). Cilj oko −16 LUFS integrated i true peak ispod −4 dBFS, **izmjereno na izvezenom MP4**. Napiši `CREDITS.txt`.
5. **Lozinke i pristupne podatke koje ti dam nikad ne upisuj u fajlove ni u repo; koristi ih samo kroz env varijable u toku sesije.**
6. **Ne dodaji mrežne hostove bez razloga; ako treba, traži kroz alat okruženja.** (Mixkit sam odbio.)
7. Prije finalnog rendera uvijek napravi stills (contact sheet), pregledaj ih i popravi framing, preklapanja i titlove.
8. Na kraju pošalji video, cover i caption, plus kratak izvještaj s izmjerenim LUFS i peak.

## Šta je radilo kod mojih reelova (primijeni na reklamu)
Ovo su podaci iz mojih 29 reelova (`story-reels/SCRIPTS-v10.md`).
- **Prvi kadar već pokazuje rezultat**: ovdje gotova kutija s printom, ruka koja je sklapa, kutija koja izdrži pad. Nema logotipa ni uvoda na početku.
- **Hook je konkretan i vizuelan**, a ne "Trebate kutije?". Primjeri pravaca:
  - "Ovu kutiju smo napravili za X sati."
  - "Ovako izgleda 1.000 kutija prije nego postanu kutije."
  - "Zašto se vaši paketi lome u transportu?"
  - Svaka nova reklama ima drugačiju prvu riječ i drugačiji tip prve rečenice.
- **Bez glasa je kraće: oko 10–20 s**, jedna misao po kadru, najviše 3–6 riječi na ekranu odjednom. Svaki red mora stajati dovoljno dugo da se pročita (provjeri na stillsima), kraj se vraća na hook i ima jedan CTA.
- **Ljudi gledaju bez zvuka**, pa sve bitno mora biti u tekstu i slici. Zvučni efekti su dodatak, ne nose poruku.
- **Animacija drži pažnju**: crna loptica koja skače po ključnim riječima i dijelovima slike, tipkanje teksta, "shake" na bitnom elementu. Gole slike bez pokreta su gubile gledaoce.
- Jedan reel dnevno, ne više objava isti dan.

## Alati i pipeline (već postoje u repou)
**Osnova: `silent-reels/`**, moji reelovi bez glasa (pravila v4, 2026-11-23).
- **Stranica:** svaki reel je jedna `page.html` sa `seek(t)` funkcijom, 1080x1920, i učitava zajednički `lib.js`.
  - Pomoćne funkcije u `lib.js`: `el`, easing (`ease`, `eout`, `expo`, `spring`), `grain`, `vignette`, `ready(DUR, seek)`.
  - Paleta i logo u `lib.js` su Z-One. Za klijenta napravi `karton/lib.js` (kopija) s njihovim bojama, fontom i logom.
- **Zvuk:** `<dir>/cues.py` sadrži `DUR` i listu `CUES` (vrijeme, zvuk, dB, pitch, pan, trim). Udarac ide na svaku riječ i rez, a jači `thud` ili `boom` na bitne riječi i logo.
  - `python3 mix.py <dir>` pravi `<dir>/mix.wav`. Zvukovi su iz CC0 biblioteka, a spisak ključeva je u `mix.py`.
- **Render:** `node render.mjs "<dir>/page.html" out/<dir>_silent.mp4 30 2 4`. Stills se prave dodavanjem `--stills 0.5,2,4,...` na istu komandu.
- **Master:**
  - `bash master.sh <dir> <gain dB>` stavlja zvuk na video, limitira ga na AAC i mjeri na MP4.
  - Cilj je oko −16 LUFS i true peak ispod −4 dBFS. Ako ne pogodiš, podesi gain i ponovi.
- **Cover i caption:** `silent-reels/cover.html` i `shoot_covers.mjs` prave cover, a `captions.txt` i `CREDITS.txt` su primjeri formata.
- **Loptica i animacija iz story enginea:** `story-reels/story3.html` ima crnu lopticu (`SP.ball`) koja skače po riječima i elementima, `data-type` tipkanje i `data-shake`. Ako ih želiš, prenesi tu logiku u `page.html` ili koristi `story3` s ručno zadatim vremenima. Story3 inače vremena uzima iz glasa, a glasa ovdje nema.
- **Pravi snimci:** za reklame sa snimcima pogona i kutija pogledaj skillove:
  - `business-motion-film`: reklama za firmu, AI i pravi snimci, kvaliteta;
  - `video-shotcraft`;
  - `explainer-engaging`: jedan objekat putuje kroz proces, npr. kutija od kartona do kamiona;
  - `breakdown`: kutija rastavljena u slojeve (val, liner, print);
  - `object-separation`.
- **Cover u Bufferu:** `story-reels/tools/withcover.sh in.mp4 cover.jpg out.mp4` doda cover kao zadnjih 0,3 s, da ga Buffer `thumbnailOffset` izabere.
- Playwright i Chromium su već instalirani: `require('playwright')`, `chromium.launch()`.

## Objava (samo ako klijent to traži)
- **Buffer** (organizacija "My organization") i **PostZen** sada imaju samo moj @tryzone.dev. Za klijenta treba povezati njihov nalog. To radi klijent ili ja, ti ne unosiš njihove pristupne podatke.
- **Buffer:** videe uzima s javnog linka. Zadnji put sam koristio `raw.githubusercontent.com/hadzyczeyd/reels/<commit SHA>/...` za MP4, uz `thumbnailOffset` = trajanje − 150 ms.
- **PDF-ovi za DM:** idu preko `https://cdn.jsdelivr.net/gh/hadzyczeyd/reels@<SHA>/...`, jer se tako otvaraju u Instagram browseru. jsDelivr odbija .xlsx, njih šalji preko raw.githubusercontent.
- **PostZen:** auth ključ je sačuvan u okruženju, server je u `.mcp.json`. Comment-to-DM automatizacije su opisane u `resources/AUTOMATIONS.md`.
- **Meta Ads:** plaćenu reklamu ne pokrećeš ti. Pripremi video 9:16 (i 4:5 ako treba), tri varijante prve 3 sekunde za A/B test, primarni tekst, naslov i CTA dugme, a ja je postavljam.

## Prvi korak u novoj sesiji
Postavi mi pitanja iz "Šta mi treba od klijenta" (kratko, na bosanskom). Kad odgovorim:
1. Napravi 8–10 hookova (tekst za prvi kadar, najviše 6 riječi) kroz `hook-generator` i izaberi top 3.
2. Skripte za 3 reklame bez glasa (`story-reel-scriptwriter`), svaka s drugim pravcem: proces, problem/rješenje, prije/poslije. Za svaku daj:
   - kadar po kadar: vrijeme, tekst na ekranu, šta se vidi i koji zvučni efekat ide;
   - opis prvog kadra;
   - caption.
3. Čekaj moje odobrenje, pa tek onda pravi stranice, stills i render.
