# Z-One demo video v2: skript i instrukcije za Claude sesiju

Ovaj fajl je cijeli brief. Daj ga Claude sesiji koja radi **na Zejdovom računaru**, jer samo ona vidi novi sajt na `http://localhost:3100/` (novi deploy još nije na z-one.dev).

Skript ispod je usklađen s novim sajtom na localhostu (20.12.2026): ponuda 700 € i 72 sata, platforma za vođenje posla online, ugrađeni ili vlastiti AI. Voiceover je generisan na ElevenLabsu (flow "Z-One demo v2 voiceover").

---

## 1. Skript (EN, oko 135 s), usklaÄ‘en s novim sajtom i platformom 2.0 (20.12.2026)

Ponuda na novom sajtu: **kompletna web stranica za 72 sata, fiksno 700 â‚¬**, uz nju **Z-One platforma za voÄ‘enje cijelog posla online**, prvih 6 mjeseci besplatno; ko veÄ‡ ima stranicu, platformu moÅ¾e uzeti i samu. Platforma 2.0 dodaje: spajanje Claudea i ChatGPT-a preko MCP-a (AI agenti), dokumente kao izvor odgovora (Knowledge), automatizacije, API i webhookove, i dva plana (Built-in AI / Your own AI).

### 1a. Voiceover kao jedan paragraf (za ElevenLabs, bez tagova)

Be online in seventy-two hours, for seven hundred euros. A fixed price, and a fixed timeline. Z-One designs and builds your full website. No ready-made themes: it's shaped around your brand, your customers and what you want visitors to do. In Bosnian, English and German, and fast on every screen. Every website includes search optimisation for Google and for AI search, online booking, and care after launch. We also redesign dated sites, build web apps, and make websites for agencies under their own name. Four steps: we talk it through, we build it, you review it, and it goes live. Then we stay with you. And every website comes with the Z-One platform, to run your whole business online, free for the first six months. Already have a website? You can use the platform on its own. Here's a car service, with example data. Every inquiry lands in one inbox, with where it came from. The assistant drafts a reply in the customer's language and your tone. You read it, and you send it. Customers book a free slot on your website, and the confirmation and reminder go out by themselves. Your team works in the same place, with tasks, roles and team chat. Every Monday you get post ideas, and tracked links show which post brought which customer. Add your price lists, policies and FAQs, and answers come from your own documents, with the source named. Automations take care of the routine: when a lead comes in, they create a task, add a note, or move it along. And now, the new part. Connect Claude or ChatGPT to Z-One, and run your business by chatting. Ask what came in this week, book a customer for Friday at ten, or write three posts and save them as drafts. It acts with your permissions, cancellations wait for your approval, and every action is logged. Use the AI built into Z-One, or bring your own on a lower-priced plan. And an API and webhooks connect Z-One to the rest of your tools. Z-One. Be online in seventy-two hours, with a platform to run your business. Start your project at z-one.dev.

### 1b. Isti tekst po scenama, sa slikom i tekstom na ekranu

Vremena su okvirna; konaÄna se uzimaju iz timinga rijeÄi u voiceoveru. Screenshotovi su u `shots/` (sajt 1920Ã—1080 @2x, platforma iz demo workspacea City Auto Care, primjer podaci).

| # | ~vrijeme | VO | Slika | Tekst na ekranu |
|---|---|---|---|---|
| **DIO A: PONUDA I STUDIO** |||||
| 1 | 0:00 | "Be online in seventy-two hours, for seven hundred euros. A fixed price, and a fixed timeline." | `site_hero_en`: naslov "Be online / in 72 hours / for just â‚¬700.", peÄat se okreÄ‡e. | **72 hours Â· â‚¬700** |
| 2 | 0:07 | "Z-One designs and builds your full website. No ready-made themes: it's shaped around your brand, your customers and what you want visitors to do." | `site_service_custom`, pa `site_service_custom_included` (Designed for you). | Designed for you |
| 3 | 0:16 | "In Bosnian, English and German, and fast on every screen." | `site_hero_bs` â†’ `site_hero_en` â†’ `site_hero_de` (brzi rez), pa `site_mobile_home` u okviru telefona. | BS Â· EN Â· DE |
| 4 | 0:20 | "Every website includes search optimisation for Google and for AI search, online booking, and care after launch." | `site_services_included` (Äetiri Ä‡elije). | Included with every website |
| 5 | 0:27 | "We also redesign dated sites, build web apps, and make websites for agencies under their own name." | `site_service_redesign_google`, pa `site_services_secondary`. | Redesign Â· Web apps Â· White label |
| 6 | 0:34 | "Four steps: we talk it through, we build it, you review it, and it goes live. Then we stay with you." | `site_process` (veliki "72"), pa `site_process_steps`, koraci se pale redom. | Talk Â· Build Â· Review Â· Live |
| **PRELAZ** |||||
| 7 | 0:42 | "And every website comes with the Z-One platform, to run your whole business online, free for the first six months." | Sajt se odmakne, iza njega `site_platform_hero`. | **Platform free for 6 months** |
| 8 | 0:50 | "Already have a website? You can use the platform on its own." | `site_platform_pricing_cards` (With a website / Built-in AI / Your own AI). | With a website, or on its own |
| **DIO B: PLATFORMA (City Auto Care, primjer podaci)** |||||
| 9 | 0:54 | "Here's a car service, with example data." | `app_switcher` (City Auto Care). | Example data |
| 10 | 0:57 | "Every inquiry lands in one inbox, with where it came from." | `app_leads`, novi red na vrhu, izvori (Instagram, Website, Email). | One inbox |
| 11 | 1:01 | "The assistant drafts a reply in the customer's language and your tone. You read it, and you send it." | `app_lead` (Amra KariÄ‡, "Reply with the assistant"). | The assistant drafts. You send. |
| 12 | 1:08 | "Customers book a free slot on your website, and the confirmation and reminder go out by themselves." | `app_booking_public`, pa `app_bookings`. | Booked |
| 13 | 1:14 | "Your team works in the same place, with tasks, roles and team chat." | `app_tasks`, `app_roles`, `app_chat`. | Tasks Â· Roles Â· Chat |
| 14 | 1:19 | "Every Monday you get post ideas, and tracked links show which post brought which customer." | `app_marketing`, pa `app_links`. | Post ideas every Monday |
| 15 | 1:25 | "Add your price lists, policies and FAQs, and answers come from your own documents, with the source named." | `app_knowledge` (dokument "Price list and policies"). | Answers from your documents |
| 16 | 1:32 | "Automations take care of the routine: when a lead comes in, they create a task, add a note, or move it along." | `app_automations` ("Call back every new website inquiry"). | Automations |
| **DIO C: NOVO U 2.0 (MCP)** |||||
| 17 | 1:39 | "And now, the new part. Connect Claude or ChatGPT to Z-One, and run your business by chatting." | `app_ai_agents` (adresa servera i tri koraka), zatim sintetiÄka scena: chat panel "Your AI app" (neutralan, bez tuÄ‘eg logotipa i izgleda). | **New: connect your AI** |
| 18 | 1:45 | "Ask what came in this week, book a customer for Friday at ten, or write three posts and save them as drafts." | Chat panel: tri pitanja s primjerima sa sajta, ispod svakog kartica rezultata (upiti ove sedmice, termin u petak u 10:00, tri nacrta objava). | Ask Â· Book Â· Write |
| 19 | 1:52 | "It acts with your permissions, cancellations wait for your approval, and every action is logged." | `site_platform_ai` stavke "You stay in control", zatim activity log iz `app_ai_agents`. | Your permissions. Your approval. |
| 20 | 1:59 | "Use the AI built into Z-One, or bring your own on a lower-priced plan." | `site_platform_ai_spread` (A: Built-in AI / B: Your own AI). | Our AI, or yours |
| 21 | 2:04 | "And an API and webhooks connect Z-One to the rest of your tools." | `app_developers` (API keys, webhooks). | API Â· Webhooks |
| 22 | 2:08 | "Z-One. Be online in seventy-two hours, with a platform to run your business. Start your project at z-one.dev." | `site_footer` ("Start a project"), logo, z-one.dev. | **z-one.dev** |

**Napomene uz skript**
- "72 sata" i fiksnih **700 â‚¬** su u voiceoveru jer su to glavna poruka sajta. Cijene planova platforme (USD) nisu, jer se mijenjaju u Staff adminu; spominje se samo da je plan s vlastitim AI-jem jeftiniji (tako piÅ¡e na sajtu).
- MCP dio: primjeri pitanja su sa sajta (`/platform`, "Use our AI, or bring yours"). Chat panel je sintetiÄka scena s neutralnim izgledom: bez Claudeovog ili ChatGPT-ovog logotipa i suÄelja, jer ih nemamo pravo kopirati; imena se samo izgovaraju.
- Ne spominjati niÅ¡ta oznaÄeno "coming soon" (automatsko objavljivanje, Instagram i WhatsApp u inboxu).
- Svaki brojÄani podatak u platformi je primjer i ima oznaku "Example data" na ekranu.
- Sajt sada piÅ¡e "Watch the 99-second demo". Novi video ima oko 2 min 15 s, pa taj tekst treba promijeniti (npr. "Watch the 2-minute demo").
- Vizuelno video prati novi sajt: Archivo, Instrument Serif kurziv, Space Mono za oznake; butter `#F7D37B`, raspberry `#CF386D`, eggplant `#392238` na skoro crnoj `#0D090D`. Logo ostaje u svojoj pink boji. Dio C (novo) ima svoje polje boje (eggplant), da se vidi da je to nova cjelina.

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
