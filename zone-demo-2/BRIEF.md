# Z-One demo video v2: skript i instrukcije za Claude sesiju

Ovaj fajl je cijeli brief. Daj ga Claude sesiji koja radi **na Zejdovom računaru**, jer samo ona vidi novi sajt na `http://localhost:3100/` (novi deploy još nije na z-one.dev).

Tekst ponude u skriptu je uzet sa z-one.dev (početna, /usluge, /platform), 20.12.2026. Novi sajt na localhostu može imati drugačije formulacije. **Prvi korak sesije je da svaku rečenicu skripta provjeri na localhostu i ispravi ono što se ne poklapa.**

---

## 1. Skript (EN, oko 110 s)

### 1a. Voiceover kao jedan paragraf (za ElevenLabs, bez tagova)

Z-One builds your full website in forty-eight to seventy-two hours, once we have your texts and photos. No ready-made themes. It's designed around your brand, your customers and what you want visitors to do. In your languages, Bosnian, English and German, and fast on every screen. Every site comes with search optimisation, for Google and for AI search, to help ChatGPT, Gemini and Google AI recommend you when customers ask. Already have a site that looks dated? We redesign it without losing what works on Google. We also build web apps, and for agencies, websites under their own name. It takes four steps. We talk it through, we build it, you review it, and it goes live. After launch, the people who built it stay, for changes, upkeep and help. But the website is only the front door. Every site we build is connected to the Z-One platform, the system behind your website, free for the first six months. Here's a car service, with example data. A customer sends an inquiry from the website form, the booking page or email. It lands in one inbox, with where they came from. Open it, and the assistant drafts a reply in the customer's language and your tone. You read it, and you send it, by email or WhatsApp. The customer picks a free slot on your website. The confirmation and the reminder go out by themselves. Your team works in the same place, with tasks, deadlines, roles and team chat. Every Monday you get post ideas: the caption, what to photograph, and how. Tracked links show which post brought which customer. And the Monday briefing tells you how many inquiries came in, from where, and what turned into business, measured without cookies. Z-One. Your website in seventy-two hours, and the system behind it. Start your project at z-one.dev.

(Oko 300 riječi. Lucan Rook čita približno 2,7 riječi u sekundi, što daje 105 do 115 s.)

### 1b. Isti tekst po scenama, sa slikom i tekstom na ekranu

Vremena su okvirna. Konačna vremena uzmi iz timinga riječi u voiceoveru.

| # | ~vrijeme | VO | Slika (screenshot sa localhost:3100 ili iz platforme) | Tekst na ekranu |
|---|---|---|---|---|
| **DIO A: STUDIO I PONUDA** |||||
| 1 | 0:00 | "Z-One builds your full website in forty-eight to seventy-two hours, once we have your texts and photos." | Hero početne stranice ("Your full website, ready in 48–72 hours"). Kamera polako ulazi. | **48–72 hours** |
| 2 | 0:07 | "No ready-made themes. It's designed around your brand, your customers and what you want visitors to do." | /usluge, kartica "Websites in 48–72 hours", kursor prelazi preko "Designed for you". Može i par primjera stranica sa portfolija, ako ih novi sajt ima. | Designed for you |
| 3 | 0:14 | "In your languages, Bosnian, English and German, and fast on every screen." | Prebacivanje jezika bs → en → de (tri screenshota iste sekcije, brzi rez), zatim ista stranica u okviru telefona (screenshot 390×844). | BS · EN · DE |
| 4 | 0:20 | "Every site comes with search optimisation, for Google and for AI search, to help ChatGPT, Gemini and Google AI recommend you when customers ask." | /usluge, "Included with every website", kartica "Advanced SEO, AIO and GEO". Zoom na karticu. | SEO · AIO · GEO |
| 5 | 0:29 | "Already have a site that looks dated? We redesign it without losing what works on Google." | Kartica "Website redesign" (stavka "Nothing lost on Google"). | Redesign |
| 6 | 0:35 | "We also build web apps, and for agencies, websites under their own name." | Kartice "Web app development" i "White label development", jedna pored druge. | Web apps · White label |
| 7 | 0:40 | "It takes four steps. We talk it through, we build it, you review it, and it goes live." | Sekcija "Process" na početnoj: traka 0H → 72H, koraci 01–03 se pale redom. | Talk · Build · Review · Live |
| 8 | 0:47 | "After launch, the people who built it stay, for changes, upkeep and help." | Korak 04 "Stay supported" i kartica "Care and support". | Care and support |
| **PRELAZ** |||||
| 9 | 0:52 | "But the website is only the front door. Every site we build is connected to the Z-One platform, the system behind your website, free for the first six months." | Početna stranica se odmakne u stranu, iza nje izlazi /platform hero ("The system behind your website."). Strelica forme ide sa sajta u platformu. | **Platform free for 6 months** |
| **DIO B: PLATFORMA (demo workspace, primjer podaci)** |||||
| 10 | 1:02 | "Here's a car service, with example data." | Prebacivač workspacea u platformi, demo firma (City Auto Care). | Example data |
| 11 | 1:05 | "A customer sends an inquiry from the website form, the booking page or email. It lands in one inbox, with where they came from." | Leads / Inbox. Tri izvora uleću u listu, novi red se pojavi na vrhu, oznaka izvora (Website / Instagram / Email). | One inbox |
| 12 | 1:13 | "Open it, and the assistant drafts a reply in the customer's language and your tone. You read it, and you send it, by email or WhatsApp." | Stranica jednog leada: klik na "Draft a reply", nacrt se ispisuje, kursor bira Email/WhatsApp, Send. | The assistant drafts. You send. |
| 13 | 1:22 | "The customer picks a free slot on your website. The confirmation and the reminder go out by themselves." | Javna booking stranica: izbor termina, potvrda. Zatim red u Bookings i kartica potvrde/podsjetnika. | Booked |
| 14 | 1:29 | "Your team works in the same place, with tasks, deadlines, roles and team chat." | Tasks (zadatak sa rokom), ekran rola, poruka u Team chat. | Tasks · Roles · Chat |
| 15 | 1:35 | "Every Monday you get post ideas: the caption, what to photograph, and how. Tracked links show which post brought which customer." | Content / post ideas (caption, uputa za sliku), pa Posting plan kalendar, pa Tracked links sa brojem klikova i leadova. | Post ideas every Monday |
| 16 | 1:44 | "And the Monday briefing tells you how many inquiries came in, from where, and what turned into business, measured without cookies." | Dashboard / Reports, izvori upita, zatim Monday briefing email. | No tracking cookies |
| 17 | 1:52 | "Z-One. Your website in seventy-two hours, and the system behind it. Start your project at z-one.dev." | Logo, ispod "Start a project", z-one.dev. | **z-one.dev** |

**Napomene uz skript**
- Cijene (od 500 €, 39 €/mj) namjerno nisu u voiceoveru jer se mogu promijeniti, a video ostaje na sajtu. Ako ih Zejd želi, mogu ići samo kao tekst na ekranu u sceni 9, uz provjeru na localhostu.
- Ne spominjati ništa što je na sajtu označeno "coming soon" (automatsko objavljivanje, Instagram i WhatsApp u inboxu).
- Svaki brojčani podatak u platformi (posjete, rezultati objava) je primjer podatak i mora imati oznaku "Example data" na ekranu.
- Početna stranica sada piše "Watch the 99-second demo". Novi video ima oko 110 s, pa treba ili prilagoditi taj tekst na sajtu ili skratiti skript (najlakše je izbaciti scenu 6 ili 14).

---

## 2. Instrukcije za Claude sesiju (kopiraj sve ispod kao prvu poruku)

> Pravimo novi 16:9 demo video za z-one.dev (Z-One, web studio + platforma, vlasnik Zejd Hadžić). Odgovaraj mi na bosanskom.
>
> **Izvori**
> - Novi sajt radi lokalno na `http://localhost:3100/`. Ne koristi z-one.dev, tamo je stari deploy.
> - Brief i skript: `zone-demo-2/BRIEF.md` u repou `hadzyczeyd/reels`, branch `ccr-81edca24-hcqeec`. Tu je i stari demo kao polazna osnova: `zone-demo/` (`page.template.html` = scena sa kamerom i overlayima, `render.mjs` = Playwright render kadar po kadar, `mix.py` = SFX, `music_bed.py` = muzička podloga sintetizovana u kodu, `CREDITS.txt`).
> - Platforma: demo workspace (City Auto Care, primjer podaci). Login podatke ću ti dati posebno. **Lozinke i pristupne podatke nikad ne upisuj u fajlove ni u repo; koristi ih samo kroz env varijable u toku sesije** (npr. `ZONE_DEMO_EMAIL`, `ZONE_DEMO_PASSWORD`).
>
> **Koraci**
> 1. **Provjera teksta.** Otvori localhost:3100 (početna, usluge, platforma, cijene, na en/bs/de) i uporedi svaku rečenicu skripta iz BRIEF.md sa sajtom. Ispravi skript gdje se ne poklapa i pokaži mi izmjene prije snimanja voiceovera. Ne izmišljaj ništa što ne piše na sajtu ili u platformi.
> 2. **Screenshotovi.** Playwright (chromium), viewport 1920×1080, `deviceScaleFactor: 2`, čekaj `networkidle` i završetak animacija (ili ih isključi preko `prefers-reduced-motion`). Za mobilni prikaz koristi emulaciju iPhonea. Spremi u `zone-demo-2/shots/` sa jasnim imenima. Potrebni snimci:
>    - Sajt: hero početne, "What you get", "Process" (traka 0H–72H), /usluge (sve 4 usluge i "Included with every website"), ista sekcija na bs/en/de, početna na telefonu, /platform hero, pricing.
>    - Platforma: workspace switcher, Leads/Inbox, jedan lead sa AI nacrtom odgovora, pipeline/board, javna booking stranica i Bookings lista, Tasks, role, Team chat, Content (post ideje), Posting plan, Tracked links, Dashboard/Reports, Monday briefing email.
>    - Napravi i "prazne" verzije ekrana tamo gdje overlay treba da animira novi red ili tekst (kao u starom demou).
> 3. **Voiceover.** Pitaj me hoću li snimiti sam ili da ide ElevenLabs: glas Lucan Rook (`15CVCzDByBinCIoCblXo`), model `eleven_v4`, jedna generacija, bez ponavljanja. Ako ide ElevenLabs, uzmi timinge riječi iz rezultata. Ako snimam ja, napravi transkript sa timinzima.
> 4. **Scena.** Kopiraj `zone-demo/` u `zone-demo-2/` i prepravi `page.template.html` po tabeli iz BRIEF.md: novi `DUR`, nova lista scena, novi screenshotovi u okviru browsera, kursor, zoom/pan, overlayi gdje se nešto pomjera. Dio A (studio) mora izgledati isto kao dio B: isti okvir browsera, ista tipografija (Geist), isti tempo kamere. Boje sa sajta (pink akcent kao na localhostu).
> 5. **Titlovi.** Video na sajtu ide bez zvuka, sa titlovima. Napravi dvije verzije: (a) sa zvukom, bez upisanih titlova, i (b) bez zvuka sa upisanim titlovima (2 reda max, kratki redovi, sinhronizovano sa riječima). Napravi i `captions.en.vtt`.
> 6. **Stills prije rendera.** Renderuj po jedan kadar iz svake scene u kontakt-list (`render.mjs --stills ...`), pokaži mi i čekaj odobrenje.
> 7. **Zvuk.** Tiha muzička podloga iz `music_bed.py` (oko 13 dB ispod glasa), SFX samo CC0 (kao u `zone-engaging/CREDITS.txt`). Cilj: oko −16 LUFS, true peak ispod −4 dBFS, mjereno na gotovom MP4.
> 8. **Render i izvoz.** 1920×1080, 30 fps, H.264 + AAC, `-movflags +faststart`. Za sajt i verzija ispod ~15 MB, plus poster slika (prvi kadar, JPG/WebP). Ako sajt koristi drugu rezoluciju ili format u `<video>`, prilagodi tome.
> 9. **QC.** Pregledaj cijeli video po kadrovima (kontakt-list svakih 2 s): da nijedan tekst nije odsječen, da su svi primjer podaci označeni "Example data", da nema emojija i fraza game-changer / unlock / elevate / delve. Upiši izvore i licence u `zone-demo-2/CREDITS.txt`.
> 10. **Predaja.** Commit i push na branch, pošalji mi oba MP4, poster i VTT. Reci mi ako treba promijeniti "99-second demo" tekst na sajtu.
