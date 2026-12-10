# Prompt za novi session: reklamni reelovi za firmu koja proizvodi kartonske kutije

Kopiraj sve ispod linije u novi chat (repo: hadzyczeyd/reels).

---

Radiš sa mnom na Instagram reelovima, ovaj put kao **reklame za klijenta: firmu koja proizvodi kartonske kutije**. Repo je `hadzyczeyd/reels`. Sav rad ide u novi folder `karton/` u repou, a sve commitaj i pushaj na radnu granu koju ti sesija dodijeli. Prije početka pročitaj ovaj prompt do kraja, pa `NEW_CHAT_PROMPT.md`, `reel-playbook.md` i `story-reels/SCRIPTS-v10.md` (to je moj zadnji, najbolji proces), i pogledaj `.claude/skills/`.

## Ko sam
- Zejd Hadžić, Z-One (z-one.dev, Instagram @tryzone.dev). Pričaj sa mnom na bosanskom.
- Ovo je posao za klijenta, ne za Z-One. Brend, ton i jezik videa su klijentovi. Ako ne kažem drugačije, tekst u videu i voiceover su na **bosanskom**. Prije pisanja me pitaj da li je publika lokalna (BiH/regija) ili strani kupci; ako je strana, sve ide na engleskom.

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
- **Oko 25–35 s, 70–90 riječi**, mehanizam u 2 koraka, kraj koji se vraća na hook, jedan CTA.
- **Animacija drži pažnju**: crna loptica koja skače po ključnim riječima i dijelovima slike, tipkanje teksta, "shake" na bitnom elementu. Gole slike bez pokreta su gubile gledaoce.
- Jedan reel dnevno, ne više objava isti dan.

## Alati i pipeline (već postoje u repou)
**Engine:** `story-reels/story3.html`, GSAP timeline koji se renderuje sa `silent-reels/render.mjs`.
- **Spec:** `story-reels/tools/specs10/_mk.js` daje pomoćne funkcije za mockupe (`EXW` dodaje "Example", `BAR`, `GSEARCH`, `BIZCARD`). Jedan spec po reelu, kao `tools/specs10/01-facebook.js`.
- **Tipovi scena:** hook, fact, punch, quote, lesson, cta. Tokeni: `riječ@izgovorena`, `@+`, `*bold*`.
- **`SPEC.ball` (loptica):** lista tačaka `{at:'riječ', target:'w:riječ' | '#id' | 'card:N' | '.selektor', dx, dy, on:'center'}`.
  - Engine je sam podiže iznad teksta, preskače sakrivene elemente i skače na novu scenu kad se scena promijeni.
- **`data-type="start,dur"`** tipka tekst, a **`data-shake="t1,t2"`** trese element.

**Koraci za jedan reel** (iz `story-reels/`, primjer za folder `$d`):
1. **Voiceover:**
   - Daješ mi tekst kao **jedan paragraf, bez tagova**.
   - Generisanje: ElevenLabs MCP (`creative_generate_speech`). Zadnji glas je bio "Lucan Rook" (voice_id `15CVCzDByBinCIoCblXo`, model `eleven_v4`), ali za klijenta biraj glas na jeziku reklame preko `creative_list_voices` i pitaj me.
   - Kredit troši moj nalog: nikad ne ponavljaj generisanje, `generations_count` ostaje 1.
2. **Transkripcija riječi s vremenima (Parakeet):**
   - `python3 ../zone-check/tools/asr.py <model dir> vo16k.wav asr.json` daje `words.js`.
   - Model je `sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8`. Ako ga nema u scratchpadu, preuzmi ga sa sherpa-onnx GitHub releases.
   - Model je engleski. Za bosanski VO prvo provjeri da li radi; ako ne radi, traži od mene drugo rješenje i ne pogađaj vremena.
3. **Spec:** `{ sed "s#IMG/#<folder>/img/#" v7/mocks.js; cat tools/specs10/_mk.js <spec>.js; } > <folder>/spec.js`
4. **Cues i zvuk:**
   - `node cues.mjs <folder> story3.html`
   - `python3 mix3.py <folder> <folder>/vo.mp3`
5. **Stills:** `bash tools/stills.sh <folder>`, ili `node ../silent-reels/render.mjs "story3.html?s=<folder>" out.png --stills 1.0,2.5,...`. Pregledaj, popravi, pa ponovo.
6. **Render:** `node ../silent-reels/render.mjs "story3.html?s=<folder>" out/<ime>.mp4 30 2 4`
7. **Master zvuka:** ffmpeg `volume=2.2dB,alimiter=limit=0.56:level=disabled:attack=1:release=60`, AAC 192k. Mjeri sa `ebur128=peak=true`.
8. **Cover:**
   - Napravi ga sa `node tools/cover.mjs "t=..|..&..." cover.jpg`.
   - Sve bitno drži između y 330 i 1620, zbog 3:4 grida.
   - `bash tools/withcover.sh in.mp4 cover.jpg out.mp4` doda cover kao zadnjih 0,3 s, da ga Buffer `thumbnailOffset` izabere.
- Playwright i Chromium su već instalirani: `require('playwright')`, `chromium.launch()`.
- Za reklamu s pravim snimcima pogledaj i skillove `business-motion-film`, `video-shotcraft`, `explainer-engaging` (jedan junak-objekat putuje kroz proces, npr. kutija od kartona do kamiona) i `breakdown` (kutija rastavljena u slojeve: val, liner, print).

## Objava (samo ako klijent to traži)
- **Buffer** (organizacija "My organization") i **PostZen** sada imaju samo moj @tryzone.dev. Za klijenta treba povezati njihov nalog. To radi klijent ili ja, ti ne unosiš njihove pristupne podatke.
- **Buffer:** videe uzima s javnog linka. Zadnji put sam koristio `raw.githubusercontent.com/hadzyczeyd/reels/<commit SHA>/...` za MP4, uz `thumbnailOffset` = trajanje − 150 ms.
- **PDF-ovi za DM:** idu preko `https://cdn.jsdelivr.net/gh/hadzyczeyd/reels@<SHA>/...`, jer se tako otvaraju u Instagram browseru. jsDelivr odbija .xlsx, njih šalji preko raw.githubusercontent.
- **PostZen:** auth ključ je sačuvan u okruženju, server je u `.mcp.json`. Comment-to-DM automatizacije su opisane u `resources/AUTOMATIONS.md`.
- **Meta Ads:** plaćenu reklamu ne pokrećeš ti. Pripremi video 9:16 (i 4:5 ako treba), tri varijante prve 3 sekunde za A/B test, primarni tekst, naslov i CTA dugme, a ja je postavljam.

## Prvi korak u novoj sesiji
Postavi mi pitanja iz "Šta mi treba od klijenta" (kratko, na bosanskom). Kad odgovorim:
1. Napravi 8–10 hookova kroz `hook-generator` i izaberi top 3.
2. Skripte za 3 reklame (`story-reel-scriptwriter`), svaka s drugim pravcem: proces, problem/rješenje, prije/poslije.
3. Za svaku daj VO kao jedan paragraf i opis prvog kadra.
4. Čekaj moje odobrenje prije generisanja glasa.
