# Z-One: plan prodaje kroz reelove (od 16.12.2026)

Izvor brojeva je PostZen analitika za @tryzone.dev, 40 reelova od 8.11. do 15.12.2026, stanje na dan 16.12.

## 1. Šta performa, a šta ne

| Reel | Pregledi | Sačuvano | Dijeljeno | Komentari | Format |
|---|---|---|---|---|---|
| WhatsApp verzija vašeg sajta (Open Graph), ključna riječ PREVIEW | **5.525** | **188** | **50** | **33** | provjera od nekoliko sekundi + resurs u DM-u |
| robots.txt za 10 sekundi | 2.217 | 59 | 11 | 2 | provjera |
| http:// ispred sajta za 5 sekundi | 1.517 | 14 | 7 | 0 | provjera |
| Ctrl+F noindex za 10 sekundi | 1.369 | 37 | 7 | 0 | provjera |
| site:vašsajt.com za 5 sekundi | 1.232 | 37 | 9 | 2 | provjera |
| .env na GitHubu (vibe-coded app) | 1.229 | 11 | 4 | 2 | AI / provjera |
| "Your AI builder won't check this. Claude will" | 1.165 | 36 | 13 | 4 | AI / provjera |
| Stickman priče "posjetilac ode" | 1.220–1.250 | – | – | – | priča |
| Priče o osnivačima (Nvidia, Slack, Shopify...) | 64–158 | 0–1 | 0–1 | 0 | priča, bez provjere |
| Google Business profil teme | 139–245 | 0–1 | 0 | 0 | provjera, ali ne o sajtu |
| v12 motion (5x ROAS, prvi ekran, forma) | **6–132** | 0–1 | 0 | 0–2 | case study / lekcija |
| Bosanske verzije | 11–132 | 0–1 | 0 | 0 | |

**Zaključci:**
1. Pobjeđuje jedan format: **"uradi ovo na svom sajtu za X sekundi"**. Gledalac odmah nešto provjeri, a tehnički termin je imenovan, ali jednostavan (robots.txt, noindex, site:, Open Graph).
2. Najveći skok dolazi kad **ključna riječ u komentaru donosi konkretan resurs** (PREVIEW: tagovi za kopiranje). Zato taj video ima 33 komentara, a ostali 0 do 4.
3. Teme o **AI-izgrađenim sajtovima i vibe codingu** su drugi najjači stub (500 do 1.200 pregleda, mnogo sačuvanih).
4. Case study, lekcije, priče o firmama i Google Business teme ne rade. v12 motion stil je dobio najmanje pregleda od svega.
5. Bosanski videi imaju premalo publike. Pravimo ih samo kao kopije engleskih koji su već uspjeli.

## 2. Pravila sadržaja od danas

- **Jezik:** engleski je osnova, 5 do 7 reelova sedmično. Bosanski samo kao kopija engleskog reela koji za 72 sata pređe **1.500 pregleda ili 40 sačuvanih**, najviše jedan sedmično.
- **Teme:** AI i web stranice, ne "small business" savjeti.
  - Oko 60% su provjere sajta (SEO, preview, sigurnost, brzina, forme).
  - Oko 30% su AI-izgrađeni sajtovi i aplikacije (Lovable, Bolt, Supabase, ChatGPT/Claude kao alat za provjeru).
  - Oko 10% je dokaz (rezultati klijenata), ali isto u formatu provjere, ne kao case study.
- **Hook:** radnja i vrijeme ("Type X before your website. 5 seconds."). Vrijednost mora početi do 3. sekunde.
- **Trajanje:** 25 do 30 sekundi, s titlovima riječ po riječ.
- **CTA:** "Comment [RIJEČ]" i stvaran resurs u DM-u. **Na svakom videu druga riječ** (WWW, SITEMAP, SPEED, FORM...). Ni jedna se ne ponavlja dok ne prođe cijela lista.
- **Hashtagovi:** bez #smallbusiness. Koristiti teme: #websitetips #webdesign #seo #vibecoding #aitools #webdeveloper (najviše 3 do 5).
- **Stil (od 20.12.2026, odobren):** v15, uz agresivniju animaciju (bacanja, padovi, njihanje, 3D telefon po ključnim kadrovima, udarni zoom na riječi, trešnja kamere): isti poster motion, nova Z-One paleta (butter #F7D37B, raspberry #CF386D, eggplant #392238; pomoćne #B02A5B, cream #F6EFE6, ink #1A0F19; logo roza #FF4FA3 samo za logo), japansko-švicarski jezik (hairline grid, vertikalne etikete, ravno sunce s riso pomakom, halftone, registracijski znakovi), prava 3D dubina slojeva, glatki prelazi (push, iris, slide, zoom), jači grain i tekstura papira. Alat: `story-reels/v15/` (`bash v15/make.sh <dir>`).
- **Prethodni stil (od 17.12.2026):** v14 "poster motion": siva izrezana figura, pink akcent, parallax slojevi, kinetički tekst u dvije debljine, ogromna riječ u pozadini, 3D telefon iz breakdown skilla (može se i rastaviti s etiketama). Bez stola i bez loptice. U svakom videu su nove Krea slike, stare Krea slike obrađene na nov način, animacija i slike s interneta (Met, Wikimedia, CC0 / public domain). Alat: `story-reels/v14/` (`bash v14/make.sh <dir>`).
- **Cover:** ni PostZen ni Buffer ne mogu postaviti Instagram cover preko API-ja (PostZen ga podržava samo za TikTok, YouTube i Pinterest). Zato je prvi kadar svakog videa ujedno i cover: hook kartica je vidljiva od 0. sekunde. Objavljujemo i dalje preko Buffera.

## 3. Lijevak: od reela do klijenta

1. **Reel (EN)**: provjera koju gledalac sam uradi.
2. **Komentar s ključnom riječi**: PostZen automatski šalje DM s resursom (koraci, tagovi za kopiranje, checklist).
3. **U istom DM-u**: "Want me to check the rest of your site? Send the link." To je besplatna kratka provjera: snimak ekrana ili video od 60 sekundi s 3 problema.
4. **Provjera** → poziv ili ponuda. Paketi bez iznosa u sadržaju:
   - popravka AI-izgrađenog sajta (SEO osnove, preview tagovi, sigurnost, forme)
   - nova sales stranica (kao za Šeher Karton: jedna reklama + jednostavna stranica)
   - mjesečno održavanje i provjere
5. **Praćenje:** ko je dobio resurs, a nije poslao link, dobija nakon 3 dana jednu poruku s novim savjetom. Bez više od jednog podsjetnika.

## 4. Brojke koje pratimo svake sedmice (PostZen)

| Metrika | Cilj za prvi mjesec |
|---|---|
| Prosječni pregledi po EN reelu | 1.500+ |
| Sačuvano po reelu | 30+ |
| Komentari s ključnom riječi po reelu | 10+ |
| DM-ovi koji pošalju link sajta | 5 sedmično |
| Besplatne provjere urađene | 5 sedmično |
| Pozivi / ponude | 2 sedmično |

Ponedjeljkom: povučem analitiku, upišem je u `reel-playbook.md` i biram sljedećih 5 tema prema onome što je raslo.

## 5. Teme za sljedeće dvije sedmice (EN; svaka činjenica se provjeri prije snimanja)

| # | Hook | Ključna riječ | Stub |
|---|---|---|---|
| 1 | Type your website with and without www. 5 seconds. *(urađen, v14)* | WWW | web |
| 2 | Type yourwebsite.com/sitemap.xml. 5 seconds. *(urađen, v14)* | SITEMAP | web/SEO |
| 3 | Paste your site into PageSpeed Insights. Look at one number. *(urađen, v15)* | SPEED | web |
| 4 | Fill in your own contact form. Did the email arrive? | FORM | web |
| 5 | Type yourwebsite.com/anything. What does your 404 say? *(urađen, v15)* | LOST | web |
| 6 | Built with Lovable or Bolt? View source, find the title tag. | TITLE | AI |
| 7 | Vibe-coded app? Open the console. Red lines? *(urađen, v14)* | CONSOLE | AI |
| 8 | Does your robots.txt block ChatGPT's crawler? *(urađen, v14)* | GPTBOT | AI/SEO |
| 9 | Paste your link into LinkedIn. What does the card show? *(urađen, v15)* | CARD | web |
| 10 | Right-click your hero image. How heavy is it? | HEAVY | web |
| 11 | Ask Claude to read your homepage like a customer. *(urađen, v15)* | READ | AI |
| 12 | Your staging site is on Google? site: + vercel.app *(urađen, v15)* | STAGING | AI |
| 13 | Ask ChatGPT for the best place for your service in your city. *(urađen, v15)* | VISIBLE | AI |

**Prva bosanska kopija:** WhatsApp preview (5.525 pregleda), ključna riječ PREGLED. **Druga:** robots.txt.
