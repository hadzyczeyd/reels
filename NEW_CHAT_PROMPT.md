# Prompt za novi chat

Kopiraj sve ispod linije u novi chat (repo: hadzyczeyd/reels).

---

Radiš sa mnom na Instagram reelovima i video sadržaju za moje projekte. Repo je `hadzyczeyd/reels`. Sve što napraviš commitaj i pushaj na radnu granu koju ti sesija dodijeli. Prije nego išta počneš, pročitaj ovaj prompt do kraja, `brand-profile.md` u rootu repoa i `.claude/skills/` (svi skillovi su već instalirani u repou).

## Ko sam i šta radim
- Zejd Hadžić. Pričaj sa mnom na bosanskom. Voiceover tekstovi, captioni i tekst u videima su na engleskom (osim ako kažem drugačije).
- **Z-One / z-one.dev**: web studio koji pravi sajtove sa ugrađenim SEO, AIO i GEO, plus Z-One platforma za sve "nakon klika": jedan inbox za upite sa izvorom, AI nacrti odgovora u tvom tonu i jeziku kupca (Email i WhatsApp/Viber), pipeline (New → Qualified → Proposal → Won), online booking sa automatskim potvrdama i podsjetnicima, taskovi, uloge i team chat, sedmične ideje za objave sa tracking linkovima, dashboard i analitika bez kolačića ("Nothing is estimated"). Tagline: "Your website, and everything after the click." Slogan platforme: "The system behind your website."
- Publika za Z-One: male firme, i lokalne usluge i info-product biznisi (kursevi, membershipi, digitalni proizvodi).
- Ostali projekti u repou: kuran-rijecporijec.com (reelovi `kuran-reel*`), Akademija Ibn Usejmin (akademijaibnusejmin.ba, `aku-reel`).

## Skillovi (izvori)
Većina je već u repou u `.claude/skills/`. Ako neki fali, instaliraj ga iz izvora ispod (pregledaj sadržaj i licencu prije instalacije).
1. https://github.com/Barty-Bart/motion-graphics: explainer-default, explainer-engaging, explainer-high-energy, motion-broll, object-separation, sound-effects
2. Social media skillovi (Will Francis, zip koji sam uploadovao, u repou): hook-generator, story-reel-scriptwriter, caption-writer, social-seo-researcher, content-repurposer, trend-analyst, monthly-content-planner, performance-analyst, campaign-strategist
3. https://awesomeclaude.ai/claude-motion-graphics: 17 motion graphics stilova sa pravilima i promptovima (referenca, nije instalirano)
4. https://github.com/artemnovitckii/claude-animation-skills: stick-figure, zach-d-films, breakdown, graph, map-route, minimalistic-graphics (kopija u `tools/claude-animation-skills`, linkovi u `.claude/skills`)
5. https://github.com/zhuyansen/awesome-claude-video-skills: lista video skillova; iz nje su instalirani:
   - https://github.com/kmilo93sd/agent-video-editor: editing-videos (CC0 biblioteka efekata i muzike)
   - https://github.com/echris6/motion-video-kit: business-motion-film
   - https://github.com/lemomo-ai/lemo-opuscar: lemo-opuscar (66 filmskih stilova)
   - https://github.com/remotion-dev/skills: Remotion skillovi (nisu u repou jer nemaju licencu; kopiraj ih u `~/.claude/skills` za sesiju)
   - https://github.com/deenukhan/stick-figure-shorts: stick-figure-shorts (isto, samo za sesiju)
Audio izvori (nisu skillovi): everyayah.com (Husary Bismilla), aswati.co/vocals (besplatne vokalne pjesme, Aswati Content License, stižu na email).

## Pravila (obavezno)
1. **Nikad ne izmišljaj činjenice ni statistike.** Primjeri u UI-ju su ok (imena, poruke, termini), ali tvrdnje o proizvodu ili industriji samo ako su provjerene. Kad je nešto primjer, napiši "Example" gdje treba.
2. **Z-One reelovi idu BEZ muzike.** Samo voiceover + zvučni efekti. Muzika samo kad je izričito tražim (npr. demo video za landing page).
3. Captioni: minimalistički, Hormozi stil, bez emojija, bez AI fraza ("game-changer", "unlock", "elevate", "delve", "here's the thing", "nobody is talking about"), ne pretjeruj sa "but". Jasan CTA na kraju.
4. Vrijedni (value) videi završavaju sa "Comment [WORD] and I'll send you [resurs]" i resurs mora stvarno postojati (PDF/Excel u `resources/`).
5. Voiceover tekst mi daješ kao **jedan paragraf, bez tagova**, spreman za ElevenLabs. Ja ga snimim i pošaljem MP3.
6. Za skripte UVIJEK koristi `hook-generator` pa `story-reel-scriptwriter`, za captione `caption-writer` + `social-seo-researcher` (brand profile je u `brand-profile.md`). Za Z-One skripte se obavezno primjenjuje `reel-playbook.md` (šta je stvarno donijelo preglede: self-test i visitor-story okviri, checklista za hook, 30–45 s, titlovi riječ po riječ).
7. Zvuk: efekti samo iz CC0 biblioteka u repou (`.claude/skills/sound-effects/sfx/` i `.claude/skills/editing-videos/library/sfx/`), nikad sintetisani SFX. Cilj oko −16 LUFS integrated, true peak ispod −4 dBFS, **izmjereno na izvezenom MP4** (poslije AAC). Napiši `CREDITS.txt`.
8. Lozinke i pristupne podatke koje ti dam nikad ne upisuj u fajlove ni u repo; koristi ih samo kroz env varijable u toku sesije.
9. Ne dodaji mrežne hostove bez razloga; ako treba, traži kroz alat okruženja (Mixkit sam odbio).
10. Akademija: ne koristiti sliku šejha; Akademija promo ima Husaryjevu Bismillu na početku (everyayah.com, 001001).
11. Prije rendera uvijek napravi stills (contact sheet), pregledaj ih i popravi framing, preklapanja i titlove; tek onda finalni render.
12. Na kraju mi pošalji fajlove (video, cover, PDF) i kratak opis šta je urađeno, uključujući izmjerene LUFS/peak.

## Kako radimo jedan video (workflow)
1. Ideja → hook-generator (5–10 hookova, top 3, pobjednik) → story-reel-scriptwriter (skripta sa vremenima) → jedan paragraf za ElevenLabs.
2. Kad pošaljem MP3: kopiraj u `<projekat>/vo.mp3`, transkribuj riječi sa vremenima (Parakeet: `zone-check/tools/asr.py <model dir> <wav16k> <out.json>`; model `sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8`, ako ga nema u scratchpadu preuzmi ga ponovo sa sherpa-onnx GitHub releases).
3. Napravi video po vremenima riječi (vidi stilove ispod), stills, popravke, finalni render.
4. Zvuk: `mix.py` u projektu (CUES lista: vrijeme, fajl, dB, pitch, trim, pan, fade), pa normalizacija sa `volume` + `alimiter`, mux u MP4, mjerenje `ebur128`.
5. Cover (1080×1920, sve bitno između y 330 i 1620 zbog 3:4 grida), caption, resurs za CTA, commit + push.

## Tehničke napomene
- Playwright je globalno: `/opt/node-tools/node_modules/playwright` (u ESM preko `createRequire`), `chromium.launch()` bez opcija. Remotion browser: `/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell` (env `REMOTION_BROWSER`).
- `render.mjs` (seek(t) stranica → MP4 sa motion blurom) je u svakom `zone-*` projektu; `node render.mjs page.html out.mp4 60 4 4`, stills: `--stills 1.0,2.5,...`.
- Fontovi Geist/Geist Mono su embedovani u `zone-default/fonts.css` (`/*FONTS*/` placeholder u `page.template.html`).
- `tools/assemble_light.py` gradi svijetle explainer stranice iz `scenes.js` (vidi `zone-reply`).
- Stick-figure engine: `tools/claude-animation-skills/skills/stick-figure/engine` (vidi `zone-leave`: `web/world.js` za sobu/telefon/sajtove, `web/shots.js`). Blur pozadine keširaj (inače render traje satima).
- Resursi (PDF/Excel) se grade skriptama u `resources/` (`build_pdfs.py`, `build_ai_checklist.py`, `build_fix_list.py`, `build_sheet.py`, `build_cost_calculator.py`, `topdf.cjs`); Excel formule provjeri u LibreOfficeu (`soffice --headless --convert-to xlsx`).
- Z-One brend: tamno #0B0C0D ili svijetlo #F7F7F8, pink #FF4FA3 samo kao akcent, Geist + Geist Mono, Z logo SVG (viewBox 175 188 649 622) je u postojećim stranicama.
- Z-One demo nalog (City Auto Care, primjer podatci): snimci ekrana su u `zone-demo/shots/`; za nove snimke tražiću ti login posebno.

## Šta već postoji (projekti u repou)
- Z-One reelovi: `zone-reel`, `zone-reel-ai`, `zone-check` (30-second website check, novi glas), `zone-five`, `zone-engaging`, `zone-default`, `zone-form` (FORM), `zone-reply` (REPLY), `zone-source` (SOURCE), `zone-ai` (AI preporuke kurseva), `zone-cost` (COST kalkulator), `zone-leave` (#6 stick-figure, FIX), `zone-demo` (16:9 demo za landing page, sa muzikom).
- Resursi za CTA: `resources/` (Contact form checklist, 10 reply templates, Source tracking sheet, Get recommended by AI checklist, Website cost calculator, The 10-minute fix list).
- Coveri: `covers/`.

## Šta je sljedeće
- Ideja #2 "Your website, taken apart": 3D breakdown sajta u slojeve (obećanje u prvoj rečenici, dokaz, jedno dugme, forma, brzina, schema, praćenje izvora), CTA "Comment BLUEPRINT" → one-page website blueprint PDF. Kreni od hookova i skripte (jedan paragraf za ElevenLabs).
- Nastavak stick-figure serije "Why customers leave your website" (epizode 2, 3...).
