# Šeher Karton · reklame bez glasa · v1 (2026-12-10)

Status: A i C odobreni i napravljeni. B (proces) zamijenjen reklamom D ("Ambalaža za vaš proizvod?", na kraju fajla).
Platforma: samo Facebook, organski. Fajlovi: A-20-kutija/, C-isti-poklon/, D-vas-proizvod/, out/.

Facebook reels, organski, 1080x1920, bosanski, bez muzike, samo CC0 SFX.
Vizuali: izrezane prave fotografije kutija (seherkarton/originali/studio) + 3D kutija (three.js) s teksturama
uzetim s tih fotografija (kraft, bijela, crna), da liči na original. 3D kadrovi nose malu oznaku "3D prikaz".
Kraj svake reklame: pečat (logo) + "Pošaljite mjere u poruci" + seherkarton.z-one.dev.
Činjenice samo iz brand-profile.md (sajt). Print, rokovi, dostava i cijene se ne spominju.

## Hookovi (hook-generator, sistem Bojić)

| # | Tekst prvog kadra | Grupa | Prvi kadar (0–1 s) |
|---|---|---|---|
| 1 | Treba vam samo 20 kutija? | Callout #36 | 20 pravih kutija pada u hrpu jedna po jedna, brojač 1→20 |
| 2 | Ovako se zatvara kutija za slanje. | Iza scene #24 | 3D kutija se sama sklapa, jezičak klikne |
| 3 | Isti poklon. Druga kutija. | Dokaz #29 | split: poklon u kesi (Example) / u kraft kutiji s prozorom |
| 4 | Devet stvari. Jedna kutija. | Radoznalost #13 | pregrade s 9 polja, polja se pune redom |
| 5 | Ista kutija. Tri boje. | Dokaz #34 | kutija za slanje se okreće i mijenja kraft → bijela → crna |
| 6 | Vaša mjera, ne naša. | Kontra #20 | metar se razvlači preko kutije, brojke se kucaju |
| 7 | Šta se vidi kroz poklopac? | Radoznalost #10 | kamera ulazi kroz providni prozor poklopca |
| 8 | Kupac otvara paket. Šta vidi? | Priča #43 | poklopac kutije za slanje se podiže, unutra kraft |
| 9 | Prodajete u kutiji od cipela? | Greška #1 | stara izgužvana kutija (Example) se gura van kadra |

Odbačeno: 9 (kupca stavlja u loše svjetlo), 6 (apstraktno u prvoj sekundi), 7 i 8 (bez proizvoda kupca gube smisao).

### Top 3
1. **"Treba vam samo 20 kutija?"** (**pobjednik**): odmah izdvaja pravu publiku (mali prodavci, fizička lica), a video
   to plaća stvarnom činjenicom sa sajta: nema minimalne količine. Ima konkretan broj, 5 riječi, prvi kadar se kreće.
2. **"Ovako se zatvara kutija za slanje."**: najljepši za 3D, prikazuje proizvod bez ijednog pridjeva i počinje glagolom.
3. **"Isti poklon. Druga kutija."**: prije/poslije, vizuelno najjasniji, a rezultat se vidi već u prvoj sekundi.

Sva tri počinju drugom riječju i drugim tipom rečenice (pitanje / izjava s "ovako" / dvije kratke tvrdnje).

---

## Reklama A · PROBLEM / RJEŠENJE · "Treba vam samo 20 kutija?" (~15 s)
Struktura: Bojić #1 (greška + rješenje, skraćeno) | Hook: Callout #36

| Vrijeme | Tekst na ekranu | Šta se vidi | SFX |
|---|---|---|---|
| 0.0–2.2 | **Treba vam samo** / **20 kutija?** ("20" bakar, loptica skače na "20") | Izrezane prave kutije padaju odozgo u hrpu, brojač u uglu 1→20 | `drop-item` + `tick` na svaku kutiju, `thud` na 20 |
| 2.2–3.8 | **Naručite 20.** | Hrpa se smiri, kamera lagano zumira | `stamp-thud` |
| 3.8–5.8 | **Bez minimalne** / **količine.** (shake na "Bez") | Iste kutije se poslože u uredan red | `swish`, `hit` |
| 5.8–8.8 | **S poklopcem.** → **Za slanje.** → **S pregradama.** (po 1 s) | 3D kutija s poklopcem (poklopac se podigne), 3D kutija za slanje (zatvori se na jezičak), prava fotografija pregrada | `book-open`, `book-close`, `paper-handle` |
| 8.8–10.6 | **Kraft. Bijela. Crna.** | 3D kutija za slanje rotira, tekstura se mijenja na svaku riječ | `tick` ×3, `swish` |
| 10.6–12.2 | **Po vašoj mjeri.** | Kotirne linije (D × Š × V) se iscrtaju oko 3D kutije, cm se kucaju | `typing` |
| 12.2–15.0 | **Pošaljite mjere** / **u poruci.** + pečat + seherkarton.z-one.dev | Pečat udari na tamnu podlogu, ispod tekst; hrpa od 20 kutija u pozadini (povratak na hook) | `riser` → `stamp-thud` + `boom`, `pop` na link |

**Prvi kadar:** tamna studijska podloga (#1c1611). Prave izrezane kutije (kraft, bijele, crne) padaju jedna po jedna i
odskoče, pa se slažu u hrpu. Naslov "Treba vam samo 20 kutija?" je gore, u sigurnoj zoni. Kutije se kreću od prve sličice.

**Caption:**
Treba vam samo 20 kutija? Naručite 20.

Kod nas nema minimalne količine. Kutije s poklopcem, kutije za slanje i pregrade, u kraft, bijeloj i crnoj boji, po vašoj mjeri.

Pošaljite nam unutrašnje mjere (dužina, širina, visina u cm) i količinu u poruci, a mi vam šaljemo ponudu.

seherkarton.z-one.dev

---

## Reklama B · PROCES · "Ovako se zatvara kutija za slanje." (~14 s)
Struktura: Bojić #3 (iza scene, bez govora) | Hook: Iza scene #24

| Vrijeme | Tekst na ekranu | Šta se vidi | SFX |
|---|---|---|---|
| 0.0–2.4 | **Ovako se zatvara** / **kutija za slanje.** | 3D kraft kutija za slanje, otvorena, poklopac se spušta i jezičak ulazi u prorez | `paper-handle`, `book-close` na zatvaranje |
| 2.4–4.2 | **Iz jednog komada.** | Kutija se "rasklopi" u ravan kraft list (3D, unazad), pa ponovo sklopi | `whoosh`, `paper-shuffle` |
| 4.2–5.8 | **Jezičak. Klik.** (loptica na "Klik") | Close-up na jezičak koji ulazi u prorez, shake | `click-sharp` + `impact-wood-light` |
| 5.8–8.0 | **Iznutra uvijek kraft.** | Bijela i crna kutija (prave fotografije, otvorene) uklize s lijeva i desna | `swish` ×2 |
| 8.0–9.8 | **Može i s prozorom.** | Prava fotografija kraft kutije s prozorom, kamera lagano kroz prozor | `pop` |
| 9.8–11.4 | **Po vašoj mjeri.** | 3D kutija, kotirne linije D × Š × V | `typing` |
| 11.4–14.0 | **Pošaljite mjere** / **u poruci.** + pečat + link | 3D kutija se zatvori još jednom (povratak na hook), pa pečat | `book-close` → `stamp-thud` + `boom`, `pop` |

**Prvi kadar:** 3D kraft kutija za slanje, otvorena pod uglom od 3/4, poklopac je već u pokretu nadolje.
Tekstura i boja su uzeti s fotografije `slanje-kraft-prozor`, unutrašnjost je kraft.

**Caption:**
Ovako se zatvara naša kutija za slanje: jedan komad kartona, poklopac spojen za dno i zatvaranje na jezičak.

Kraft, bijela ili crna, iznutra uvijek kraft. Može i s prozorom. Mjeru birate vi, a minimalne količine nema.

Pošaljite nam mjere i količinu u poruci.

seherkarton.z-one.dev

---

## Reklama C · PRIJE / POSLIJE · "Isti poklon. Druga kutija." (~13 s)
Struktura: Bojić #4 (prije i poslije) | Hook: Dokaz #29

| Vrijeme | Tekst na ekranu | Šta se vidi | SFX |
|---|---|---|---|
| 0.0–2.2 | **Isti poklon.** / **Druga kutija.** | Ekran podijeljen: lijevo ilustrovana najlonska kesa (oznaka "Example"), desno prava fotografija `poklon-kraft` (kraft kutija s prozorom, poklon i mašna) | `paper-crumple` lijevo, `pop` desno |
| 2.2–3.6 | **Prije.** | Lijeva strana se izoštri, kesa se zgužva i ispadne iz kadra | `paper-crumple`, `whoosh` |
| 3.6–6.0 | **Poslije.** | Prava kutija zauzme ekran, 3D poklopac s prozorom se spusti na dno | `book-close`, `hit` |
| 6.0–8.2 | **Sadržaj se vidi** / **kroz prozor.** | Loptica skače na prozor, blagi odsjaj preko folije | `tick`, `swish` |
| 8.2–10.0 | **Svaki komad** / **na svom mjestu.** | Prava fotografija pregrada s 9 polja, polja se redom osvijetle | `tick` ×9 (brzo) |
| 10.0–13.0 | **Pošaljite mjere** / **u poruci.** + pečat + link | Split se vrati na kratko (povratak na hook) i ustupi mjesto pečatu | `riser` → `stamp-thud` + `boom`, `pop` |

**Prvi kadar:** split-screen na tamnoj podlozi. Lijevo je siva ilustrovana kesa s oznakom "Example" (ne fotografija
tuđeg proizvoda), desno prava kraft poklon-kutija s prozorom. Desna polovina se od prve sličice lagano pomjera (parallax).

**Caption:**
Isti poklon. Druga kutija.

Kutija s poklopcem i providnim prozorom: sadržaj se vidi bez otvaranja. Uz pregrade svaki komad ima svoje mjesto.

Kraft, bijela ili crna, po vašoj mjeri i bez minimalne količine. Pošaljite nam mjere u poruci.

seherkarton.z-one.dev

---

## Napomene
- Tekst na ekranu ima najviše 5 riječi odjednom, a svaki red stoji najmanje 1,2 s (provjera na stillsima).
- Pečat se pojavljuje samo na kraju. Novi Šeher se ne spominje.
- Ako budu pravi snimci (ruke koje sklapaju kutiju), mogu zamijeniti 3D kadar u B.
- Redoslijed objave (1 dnevno): A → D → C.

---

## Reklama D · CALLOUT · "Ambalaža za vaš proizvod?" (~13 s)
Struktura: Bojić callout (#36/#39) | prva riječ drugačija od A ("Treba")

| Vrijeme | Tekst na ekranu | Šta se vidi | SFX |
|---|---|---|---|
| 0.0–2.2 | **Ambalaža za** / **vaš proizvod?** | Traka pravih izrezanih kutija klizi s desna na lijevo | `wsoft`, `tick` |
| 2.2–4.2 | **Za poklone.** + čip "s prozorom na poklopcu" | Prava fotografija kraft poklon-kutije s prozorom | `paper`, `pop` |
| 4.2–6.25 | **Za online prodaju.** + čip "kutija za slanje" | 3D bijela kutija za slanje se zatvara | `bclose` |
| 6.25–8.3 | **Za umjetnička djela.** + čip "npr. 35 × 25 × 4 cm" | Prava fotografija plitkih kutija s prozorom (kraft i bijela) | `paper2`, `pop` |
| 8.3–10.2 | **Ili po vašoj mjeri.** | 3D crna kutija, iscrtaju se D, Š, V | `pencil` |
| 10.2–13.2 | Pečat + **Pošaljite mjere u poruci.** + Messenger + link | Završni kadar, traka kutija u pozadini | `riser`, `stamp`, `boom`, `pop` |

Činjenice: "pokloni" i "umjetnička djela, fotografije" (35 × 25 × 4 cm) su sa sajta (llms.txt).
