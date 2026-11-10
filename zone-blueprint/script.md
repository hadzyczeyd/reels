# Reel #7: "Your website, taken apart" (BLUEPRINT)

3D exploded view of a website in seven layers. Z-One dark look (#0B0C0D, Geist / Geist Mono, pink #FF4FA3 only as accent). No music: voiceover + CC0 SFX.
CTA resource: `resources/The one-page website blueprint.pdf` (built by `resources/build_blueprint.py`).

## 1. Hooks (hook-generator)

| # | Structure | Spoken | On screen |
|---|-----------|--------|-----------|
| 1 | Curiosity gap | Your website looks fine. So why isn't it bringing in work? Let's take it apart. | Your website, taken apart. |
| 2 | Contrarian | A website isn't a design. It's seven layers, and design is only the top one. | Design is layer 1 of 7. |
| 3 | Mistake | If your website only looks good, you've built one layer out of seven. | 1 layer of 7 |
| 4 | Direct callout | If your website looks fine and the phone still doesn't ring, take it apart with me. | Looks fine. Phone's quiet. |
| 5 | Listicle promise | Seven layers every website needs, from the first line to the code underneath. | 7 layers. Top to bottom. |
| 6 | Curiosity gap | Two of the seven layers on a good website are invisible. Here are all seven. | 2 of these are invisible. |
| 7 | Contrarian | You don't need a new website. You need the layers under the one you have. | It's not the design. |

Cut in the quality loop: "I took a website apart to see why it gets booked" (story open, invented story), "Most websites only have two layers" (invented claim).

Top 3:
1. **#1 (winner)**: names the exact feeling ("looks fine, brings in nothing"), and "take it apart" lands on the first explode, so the hook *is* the visual.
2. **#6**: strong open loop; it holds the viewer to the invisible layers at the end. Used as the midpoint re-hook instead.
3. **#2**: good contrarian line; its idea becomes the payoff ("Design is just the top layer").

## 2. Script (story-reel-scriptwriter)

TITLE: Your website, taken apart
PLATFORM: Instagram Reels (also TikTok, Shorts) | LENGTH: ~48 s (133 words at ~2.75 words/s, the pace of the last voice) | GOAL: comments (BLUEPRINT) + saves

```
[0:00–0:05.5] HOOK
SAY: "Your website looks fine. So why isn't it bringing in work? Let's take it apart."
TEXT ON SCREEN: "Your website, taken apart."
SHOT: A clean example homepage (City Auto Care, "Example" tag) flat on screen. On "looks fine" the camera tilts it
      into 3D. On "take it apart" it splits into 7 floating slabs with a whoosh; leader lines start to draw.

[0:05.5–0:11.3] LAYER 01, THE PROMISE
SAY: "Layer one, the promise. Your first line says what you do and where. Not a slogan."
TEXT: 01 The promise / "what you do + where"
SHOT: Top slab lifts toward camera. "Quality you can trust" strikes through, swaps to
      "Car service in Sarajevo. Fixed price before we start."

[0:11.3–0:14.5] LAYER 02, PROOF
SAY: "Layer two, proof. One real review, right under it."
TEXT: 02 Proof
SHOT: Slab 2: five stars + short review card, labelled "Example review".

[0:14.5–0:18.5] LAYER 03, ONE BUTTON
SAY: "Layer three, one button. One next step, like Book a time."
TEXT: 03 One button
SHOT: Five small links collapse into one pink "Book a time" button; cursor tap + click SFX.

[0:18.5–0:23.3] LAYER 04, THE FORM
SAY: "Layer four, the form. Three fields, and a message that says it worked."
TEXT: 04 The form / 3 fields
SHOT: Form with 3 fields types itself; "Thanks, we got it." confirmation slides in.

[0:23.3–0:26.5] LAYER 05, SPEED
SAY: "Layer five, speed. It opens fast on a phone."
TEXT: 05 Speed
SHOT: Slab 5 becomes a phone frame; the page snaps in (no fake load times, no numbers).

[0:26.5–0:29.4] RE-HOOK
SAY: "Now the two layers your visitors never see."
TEXT: "What visitors never see"
SHOT: Camera dives under slab 5, past a dashed line. Light drops, the two lowest slabs are dark, wireframe, mono.

[0:29.4–0:35.6] LAYER 06, SCHEMA
SAY: "Six, schema. Code that lets Google and AI read what you sell, your prices and your hours."
TEXT: 06 Schema
SHOT: JSON-LD types on slab 6 ("@type": "AutoRepair", "priceRange", "openingHours"); small Google / AI chips read it.

[0:35.6–0:41.0] LAYER 07, SOURCE TRACKING
SAY: "Seven, source tracking. Every inquiry shows where it came from, so you know what's working."
TEXT: 07 Source tracking
SHOT: Three example inquiries drop in, each gets a tag: Instagram / Google / Flyer.

[0:41.0–0:44.7] PAYOFF
SAY: "Design is just the top layer. The work happens underneath."
TEXT: "Design is the top layer."
SHOT: Camera pulls back, all 7 slabs reassemble into the homepage; slabs 2–7 keep a thin pink edge for a beat.

[0:44.7–end] CTA
SAY: "Comment blueprint, and I'll send you the one-page website blueprint."
TEXT ON SCREEN: "Comment BLUEPRINT"
SHOT: The PDF (real page from resources/) floats in as an 8th slab; z-one.dev quiet sign-off.
```

Build notes: CSS 3D page + `render.mjs` (like the other zone-* reels), or the `breakdown` skill's three.js template
adapted to 7 slabs (the skill caps labels at 6, so the template needs a seventh part). Seven layers are a lot for 48 s:
each slab gets one clear motion, labels max 3 words.

Claims check: no statistics, no load-time numbers. Schema = schema.org structured data (AutoRepair, priceRange and
openingHours are real schema.org terms). Review, business and inquiries on screen are examples and labelled as such.

## 3. ElevenLabs (one paragraph)

See `voiceover.txt`.
