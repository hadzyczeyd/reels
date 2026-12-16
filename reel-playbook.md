# Z-One reel playbook (what actually got views)

Read this before writing any Z-One hook or script. It overrides the generic structure lists in
hook-generator and story-reel-scriptwriter. Update the results table every time new numbers come in.

## Results so far (Instagram, views after ~3 days, numbers reported by Zejd)

| Reel | Hook (first spoken sentence) | Format | Words / s | Word captions | Views |
|---|---|---|---|---|---|
| **zone-check** | "Let's check your website in thirty seconds." | self-test, 4 yes/no questions | 91 / 32.7 | yes | **1,187 · 24 likes · 24 saves · 9 s avg** |
| **zone-leave** | "This guy just found your website. Eight seconds later, he's gone." | visitor story (stick figure) | 122 / 44.4 | yes (1–3 words) | **1,215 · 18 likes · 18 s avg** |
| **zone-leave-2** | "This guy just sent you an inquiry. Two hours later, he booked someone else." | visitor story (stick figure) | 112 / 38.3 | yes | **1,237 · 13 likes · 17 s avg** |
| **zone-leave-3** | "Your website closes at four. Your customers don't." | visitor story, z-one.dev theme, fixes said + chips | 110 / 42.8 | yes (Geist) | **629 in 6 h (fastest) · 11 likes · 16 s avg** |
| zone-form | "Most contact forms lose people before they ever hit send." | lesson, 5 reasons | 157 / 58.7 | no | 120–163 |
| zone-reply | "Your reply decides whether they book, not your price." | lesson, 3 changes | 152 / 55.5 | key lines only | 120–163 |
| zone-source | "You're paying for Instagram, Google, and flyers." | lesson, 3 steps | 143 / 46.6 | no | 120–163 |
| zone-cost | "Same website, same visitors, 12,000 euros more a year." | maths on an example | 134 / 50.1 | no | 120–163 |
| zone-ai | "I asked ChatGPT for the best online course on making money." | lesson, 5 things (course creators) | 135 / 50.3 | no | 120–163 |
| zone-blueprint | "Your website looks fine, so why isn't it bringing in work?" | lesson, 7 layers | 134 / 51.6 | no | 120–163 |
| zone-default | "Introducing the Z1 platform…" | product promo | 119 / 47.5 | key lines only | 120–163 |
| zone-five | "Email for inquiries, WhatsApp for customers…" | product promo | 78 / 32.1 | yes | 120–163 |
| zone-reel | "So you want to advertise your business online." | problem → product promo | 176 / 64.2 | yes | 120–163 |
| zone-reel-ai | "So you ask ChatGPT for the best metal shop in your city." | story → product promo | 87 / 33.5 | yes | 120–163 |
| zone-engaging | "Watch one inquiry." | product journey | 60 / 22.9 | no | 120–163 |

Two winners out of thirteen is a small sample, and posting time, the first hour and the voice all play a part.
Treat the rules below as the current best guess. Check them against Instagram Insights (skip rate / 3-second
hold and average watch time per reel), not just views.

## What only the two winners have in common

1. **The viewer is inside it from word one.** Both hooks say "your website" in the first 4–6 words and put the viewer
   in a situation: their site is being tested, or a customer is on their site right now. The losers open with a claim
   about "most forms", a principle, an example business, or the product.
2. **A small, concrete time that the video itself pays off.** "Thirty seconds" (the video is 33 s long), "eight seconds"
   (we watch those 8 seconds). It promises a short, finished experience. No hypothetical money, no "five reasons" to sit through.
3. **A short first sentence.** 6–7 words, finished by about 2 s. The second beat lands by 4–5 s and is already content
   ("One, does it load…" / "Eight seconds later, he's gone.").
4. **An experience, not a lesson.** The viewer either answers questions about their own site (self-test) or watches a person
   use a website and leave (story). Every losing value reel is a lesson ("here are N things / here's the math").
5. **Plain words from the customer's side.** "Does it load on a phone?", "Does ChatGPT mention you?", "Back button."
   No SEO / AIO / GEO / schema / structured data / pipeline in the first 10 s. The technical idea shows up as what the visitor sees.
6. **Short.** 33 s and 44 s, 91 and 122 words. Most losing value reels run 47–59 s with 134–157 words.
7. **Big word-by-word captions synced to the voice.** Both winners have them. None of the losing HTML value reels caption
   the whole voiceover (at most a few key lines or section titles). Captions alone don't save a promo (zone-five, zone-reel and zone-reel-ai had them and still lost),
   but a reel without them loses everyone who watches with the sound off.
8. **No pitch in the middle.** Every product promo (default, five, reel, reel-ai, engaging) sits in the low group, even with a good story opening (reel-ai).

## Content mix (from 2026-11-15, Zejd's direction)

Not every video is about a Z-One solution, and not every video is a stickman. The goal is reach and strong value for the viewer.

**Pillars (rough share over 8 videos):**
- **Claude at work (~3 in 8):** tips, tricks and short tutorials that make a small-business owner's day easier
  (replies, quotes, reviews, captions, price lists, planning). Prefer *prompts and habits* (always true) over *feature claims*.
  Every claim about a Claude feature (Projects, file and image uploads, Artifacts, web search …) must be checked in the current
  Claude app or docs before recording. No plan or price claims. Show the exact prompt on screen so it can be saved.
- **General small-business value (~3 in 8):** reviews, Instagram, messages after a job, pricing, follow-ups. No product.
- **Website and customer tips (~2 in 8):** the "Why customers leave your website" stickman series and self-tests. z-one.dev at most as a quiet sign-off.

**Formats (rotate, never more than two in a row of the same):**
- **Stickman:** Frame C self-test (default) or a short Frame B story under rules v3. z-one.dev theme.
- **Motion graphics:** kinetic type + UI close-ups in the z-one.dev look (the zone-* pages, `render.mjs`), with word captions.
- **Chat tutorial (motion graphics):** a simulated chat window labelled "Claude" with the prompt typing in and the answer appearing.
  Don't copy Anthropic's logo or interface pixel-for-pixel; a neutral chat window with the name is enough. If Zejd can record the real
  Claude screen, that beats a simulation.

All rules v3 still apply to every pillar: hook checklist, value before 10 s, 25–32 s, list on screen, viewer as hero, word captions, no music
(except when Zejd asks), and a "Comment [WORD]" CTA with a real resource.

## The four videos over 1,000 views, compared (2026-11-15)

| | Views | Likes | Like rate | Saves | Avg watch | Watched of length | Value starts at |
|---|---|---|---|---|---|---|---|
| 30-second check | 1,187 | 24 | 2.0 % | 24 | 9 s | 9 of 33 s (27 %) | **3 s** (question 1) |
| Stickman ep. 1 | 1,215 | 18 | 1.5 % | ? | 18 s | 18 of 44 s (41 %) | 24 s ("The next site says…") |
| Stickman ep. 2 | 1,237 | 13 | 1.1 % | ? | 17 s | 17 of 39 s (44 %) | 24 s ("The other shop answered…") |
| Stickman ep. 3 (6 h) | 629 | 11 | 1.7 % | ? | 16 s | 16 of 43 s (37 %) | 20 s ("Here's what they had") |

What this says (small numbers, so a difference of a few likes is noise; treat this as a direction, not proof):
1. **The hooks work.** These four are the only videos over 1,000 views. Every other reel sits around 150.
2. **Stickman holds people about twice as long (16–18 s against 9 s), but earns fewer likes and saves.**
   The average viewer leaves at 16–18 s, and in all three episodes the useful part starts at 20–24 s.
   Most viewers never see the fixes, so they have nothing to like or save.
3. **The 30-second check gives the first useful question at 3 s** and one every few seconds after that.
   People get the value, like it, save the list (24 saves) and swipe on. Short watch time with high saves means the list was the product.
4. **Ep. 3 (viewer as hero, fixes shown as chips) got more likes per view than ep. 2 (1.7 % vs 1.1 %)** and reached views fastest.
   The fixes still came after the drop-off point, though.

## Rules v3 (replace the old length and structure rules)

- **Value before 10 s.** The first fix or the first check question is spoken by second 8–10. Nothing that only sets up the story runs past 6 s.
- **Problem and fix in the same beat.** Each beat is one line about what goes wrong, then the fix ("No button. Put one 'Book a time' button on top.").
  No long "first it fails, then a competitor gets it right" structure. The competitor is at most one line.
- **25–32 s, 70–90 words.** All three stickman episodes lose the average viewer at 16–18 s, so the last fix must land by about 20 s.
- **The list builds on screen from the first fix.** Numbered items accumulate and stay. At the end the full list holds for about 2 s so it can be saved.
- **Frame C (new, the default when the format is stickman): stickman self-test.** It combines the two best performers: the 30-second-check structure
  (questions from 3 s, saves) with the stickman look (watch time, reach). "Let's test your website in 20 seconds. This guy is your customer."
  Then 3–4 checks, one stick scene each, a countdown on screen, and a tick or an X per check. End with "How many did you get?" and the keyword CTA.
- **Keep:** the hook checklist, burned-in word captions, the viewer as the hero, no music, and the z-one.dev theme (ep. 3 reached views fastest).
- **Ask for more numbers every time:** saves, shares, keyword comments and the retention graph (the second where the curve drops). Likes alone are too few to decide on.

## Reach is solved, engagement is not (added after ep. 2)

Ep. 2 reached 1,220 views in 6 hours but got only 13 likes (about 1 like per 94 views). The hook format clearly gets the reel
shown and watched. People just don't press like. Likely reasons (hypotheses, check them against Insights: saves, shares,
"BOOK" comments, average watch time):
1. **The viewer is the villain.** Every problem in ep. 2 is the owner's fault ("an inbox nobody checks", "when you finally reply").
   People watch that, but they don't like a post that calls them slow in public.
2. **The fixes are not in the video.** The three fixes show up for one second as ticks. The value sits in the PDF, so there is
   nothing to save or like for someone who doesn't comment.
3. **It ends on the CTA, not on a payoff.** No punchline, no "aha", no win the viewer feels.
4. **The cartoon also pulls in viewers who are not business owners.** They enjoy the story but have no reason to like it.
5. **The CTA asks for a comment, not a like.** That is by design. Count the BOOK comments before calling the reel weak.

## Engagement rules (on top of the frames)

- **The viewer is the hero, not the culprit.** The mistake belongs to "a website", "this shop", or the old way.
  "You" gets the win: "Your website could take that booking tonight", not "your inbox nobody checks".
- **Say the fixes in the video.** Name every fix in one short line, on screen as a numbered card, before the CTA. The PDF is the
  bonus, never the only place the value lives.
- **Show the viewer's own experience as a customer.** Pick a moment everyone has lived (booking at night, waiting for a reply,
  a form that won't send). Then owners and non-owners both recognise it, which drives likes and shares.
- **End on a win or a twist, then a short CTA.** The last story beat should feel good (booked, solved, "that's it?").
  The CTA comes after it and stays under 4 s.
- **Give one reason to save.** The numbered fixes card stays on screen for about 2 s, so the viewer can pause and save it.

## Rules for every new Z-One script

**Pick one of the two proven frames.** Anything else counts as an experiment: label it as one, and keep it to at most 1 in 4 reels.

- **Frame A, self-test:** "Let's check your [website / Google listing / reply to an inquiry] in [30] seconds."
  Then 3–4 numbered yes/no questions the viewer answers about their own business. Then "If you said no to even one…" and the CTA.
- **Frame B, visitor story:** "This [guy / woman] just [found your website / sent you an inquiry / searched for (service) in (city)].
  [N] seconds later, [he's gone / she booked someone else]." Then "Here's why." We watch what they see (max 3 problems),
  they go to a competitor whose site is right, then "Same guy, same need. [N] small fixes and he books with you." Then the CTA.
  This is the "Why customers leave your website" series. Episodes 2, 3… use this frame.

**Hook checklist.** Every item must be a yes before a hook can win:
- First sentence ≤ 7 words, spoken in about 2 s.
- Says "your website" (or "your Google listing", "your reply", "your inquiry") in the first 6 words.
- Contains a small concrete time or count that this video literally pays off (30 seconds, 8 seconds, 4 questions).
- The second sentence is already the first beat of content or the turn ("…later, he's gone"). No setup line.
- Zero jargon (SEO, AIO, GEO, schema, structured data, conversion, CRM, pipeline) and no product name in the first 10 s.
- None of these openings: "Introducing", "Most businesses / most forms…", "Here are N reasons", "So you want to…",
  a principle stated as a fact ("Your reply decides…"), or a hypothetical money figure.
- On-screen text in the first frame says the same promise in ≤ 6 words ("30-second website check", "He left in 8 seconds").

**Body.**
- 25–32 s, 70–90 spoken words (rules v3; was 30–45 s / 90–125 words). Hard cap 95.
- At most 4 items. Each one is a question the viewer answers or a moment the viewer watches, never a definition.
- Technical ideas are said as what the visitor or owner experiences: "Does ChatGPT mention you?" instead of "structured data".
- One emotional turn: the customer leaves, books someone else, or "you didn't even know".
- No product pitch in the body. z-one.dev appears only as a quiet sign-off at the end, or not at all.

**CTA.** Value reels still end with "Comment [WORD] and I'll send you [real resource]" (brand rule).
In a self-test, tie it to the score: "How many did you pass? Comment your score and the word [WORD], and I'll send you [resource]."
Test that wording once against the plain keyword CTA and record the result here.

**Visual notes for the SHOT lines.**
- Burned-in captions, 1–3 words at a time, synced to the VO (word times from Parakeet), key word highlighted in pink.
- The first frame shows the subject (the website, the phone, the person), not a title card or an empty dark screen.
- A person on screen (stick figure, a hand, a cursor with a name) beats floating UI cards.

## Hook system (from 2026-11-17, Milan Bojić's "50 hookova za Reels")

Every video now also follows `.claude/skills/hook-generator/references/hook-system-bojic.md`. How it fits the rules above:
- It matches what our data already showed: value early (3 s+ DELIVER ≈ rules v3 "value before 10 s"), one promise per video,
  a list with big numbers on screen, works without sound. Our proven frames map onto its groups:
  Frame A "Let's check your website in 30 s" = Callout #36/#41 + List script 6; Frame B "This guy just found your website…" = Story
  (visitor story) + Mistake; Frame C stickman self-test = Callout #41 + List script 6.
- New from the system: label every hook with its group and template number; plan the first frame (motion in second 0–1); hook text
  8 words max in the safe zone; run the red list; use the "Not an ad" test (the viewer's problem, never "we/our").
- New formats to try, one at a time and logged: Myth vs truth (script 2), Reply to a comment (script 5, once we get real comments),
  How much it costs (script 9, only with real Z-One prices), the golden hook #50 ("I build websites, and I shouldn't tell you this…",
  only with a true statement we can defend).
- Measure as the system says: skip rate (if the account shows it), average watch time, saves and shares, DMs per video. If people
  leave in the first 3 s, repost the same video with a different hook from another group. At month end remake the top 3 with new hooks.

### Videos already made, labelled with the system
| Video | Hook group | Script structure |
|---|---|---|
| zone-check "Let's check your website in 30 s" | Callout #41 | List "3 things" (6) |
| zone-leave ep. 1–3 | Story #43-type (visitor story) + Mistake | Mistake + fix (1) |
| ep. 4 FIX, review-test | Callout #41 (self-test) | List (6) |
| claude-ask ASK | Mistake #1 ("Stop telling Claude…") | Mistake + fix (1) |
| claude-price PRICE | Behind the scenes #24 (photo → result) | Mistake + fix (1) |
| after-job AFTER | Curiosity #11 ("3 messages after every job") | List (6) |
| calm-reply CALM | Story (one night) + Mistake #1 ("not with your thumbs") | Mistake + fix (1) |
| insta-bio BIO | Callout + List | List (6) |
| claude-setup SETUP | Mistake #6 (explaining every time) | From message to result (10) |

## Hook bank (derived from the two winners; only the first two are proven)

- Let's check your website in thirty seconds. *(proven)*
- This guy just found your website. Eight seconds later, he's gone. *(proven)*
- Let's check your Google listing in twenty seconds.
- She just sent you an inquiry. Two hours later, she booked someone else.
- This woman just Googled "car service Sarajevo". Watch where she clicks.
- Answer four questions. Find out if your website is working.
- He just opened your website on his phone. Watch his thumb.
- Let's test your contact form in thirty seconds.

## Log

- 2026-11: zone-check and zone-leave about 1,200 views each; the other 11 reels 120–163. Playbook written from that.
- 2026-11-14: zone-leave-2 (ep. 2, BOOK) made with Frame B: hook "This guy just sent you an inquiry. Two hours later, he booked someone else.", 112 words / 38.3 s, on-screen hook "He asked you. / He booked them." Views: to be added.
- 2026-11-14: ep. 2 at 6 h: 1,220 views, 13 likes. Views confirm Frame B; likes are low. Added the engagement rules above; ep. 3 follows them (viewer as hero, fixes said in the video, win before the CTA) and uses the z-one.dev colour theme.
- 2026-11-14: zone-leave-3 (ep. 3, NIGHT) made with Frame B + the engagement rules, in the z-one.dev theme: hook "Your website closes at four. Your customers don't.", 110 words / 42.8 s, fixes said + numbered chips + save card. Views/likes/saves: to be added.
- 2026-11-15: compared the four 1k+ videos. Stickman viewers leave at 16–18 s; the fixes started at 20–24 s. Added rules v3 (value before 10 s, problem+fix per beat, 25–32 s, Frame C stickman self-test). Ep. 4 is written in Frame C.
- 2026-11-15: content mix widened (Claude tips pillar, general value, format rotation stickman / motion graphics / chat tutorial). Plan in content-plan.md.
- 2026-11-15: made plan #1 claude-ask (ASK, chat tutorial, 83 words / 28.8 s, the prompt line typed big from 6 s) and #2 review-test (REVIEW, stickman self-test, 23.5 s VO; the CTA sentence was missing from the recording, so the CTA is on screen only). Results: to be added.
- 2026-11-16/17: made plan #3–#8 (FIX, PRICE, AFTER, CALM, BIO, SETUP) with the Kokoro voice. Results: to be added.
- 2026-11-17: adopted Milan Bojić's hook system for all videos (see the section above); hook-generator and story-reel-scriptwriter load it.
- 2026-11-23: Zejd: the last four videos (Kokoro-voiced explainers, 28–32 s) did badly. New direction: silent, text-led reels with strong
  visuals and sound effects only (no voice, no music), 5–16 s, in the style of four reference reels. Rules v4 and ideas: reel-styles-v4.md.
  Exact numbers for the four videos: to be added when Zejd sends them.
- 2026-11-25: Zejd: none of the silent reels did well. New direction from reference.mp4: story reels for growth (story-reels/). Built 01-nike, 02-instagram, 03-vera-wang previews with a guide voice; waiting for his VO.
- 2026-11-25: v2 story scripts (12–16 s) rejected by Zejd: too short, no story, no applicable value. v3: 6 stories of 35–45 s with a 'your move' lesson and a tomorrow teaser (story-reels/SCRIPTS-v3.md).
- 2026-11-25: v3 built from Zejd's ElevenLabs VO: 5 full-frame reels (story-reels/out/v3), engine story3.html, quieter SFX (mix3.py). Wikimedia blocked downloads (robot policy), so most objects are drawn (art.js) and people without free photos are shown as initials.
- 2026-11-26: Zejd: no corner bracket arrows (top-left / bottom-right) in any video from now on. Removed from story3.html.
- 2026-11-29: v3 story reels (6 posted) all under 150 views (worst 50). New direction v4: viewer self-test + mechanism + fix + comment keyword, written with the viral-reel-generator skill (anti-slop rules). story-reels/SCRIPTS-v4.md.
- 2026-11-30: 06-javascript (first black-and-white reel, Krea photo-real objects, ElevenLabs VO generated here) reached ~1,200 views in 10 h, v3 01–05 all under 150. Measured differences: first sentence about something the viewer uses ("Every web browser…") instead of a company name; shortest (39 s); lesson about the viewer's own website; CTA without a 'tomorrow' teaser; first BW + real-looking objects. One data point: confirm with Insights (skip rate, avg watch time, shares, non-follower reach, posting time).
- 2026-11-30: editorial style test (v6/01-invisible, story6.html) rejected by Zejd. Keep the black-and-white story-card style (story3.html, SPEC.theme 'bw').
- 2026-12-01: v4/v5 results: WhatsApp preview 4,915 (104 likes, 15 PREVIEW comments), noindex 1,345, Invisible to AI 1,085, Paste into Claude 1,035, RLS 161 (4 h), spam form 138. Winners = a 10-second test on the viewer's own phone/Google with a household name in the first words and an instantly visible result; losers = delayed test or niche setup plus jargon. v7 (6 reels) built on that: story-reels/SCRIPTS-v7.md.
- 2026-12-03: v7 results: Google yourself 240, Ask Claude 286, robots.txt 368; Paste into Claude 1,153, Check this switch 728, WhatsApp 5k+. Re-analysis: hits speak to people who BUILD sites with AI/code (identity in the first words: 'Built your website with AI?', 'Vibe-coded an app?', 'AI-built', 'website's code') or a consequence; misses are bare instructions to local business owners. v8 (story-reels/SCRIPTS-v8.md): identity hook, instant first frame (SPEC hook instant:true), 26–32 s, one post a day. Advice: skip v7 04 and 05.
- 2026-12-03: Posting goes through Buffer (Instagram tryzone.dev). Videos are linked from the public repo by commit SHA (raw.githubusercontent.com). v8 01/02/03 scheduled for Dec 4/5/6 at 19:00 Sarajevo time.
- 2026-12-03 (later): Zejd wants 2 reels a day and covers set by Claude. Buffer can't take a custom video cover, so tools/withcover.sh appends the cover as the last 0.3 s and thumbnailOffset points at it. Schedule: Dec 4-6, 12:30 (v9 05, 04, 06) and 19:00 (v8 01, 02, 03). Comment-to-DM: Meta Business Suite account problems; suggested CreatorFlow / LinkDM free tiers (ManyChat free is 25 contacts).

## Update 2026-12-16 (PostZen numbers, 40 reels) and Zejd's new rules

- Winner by far: "WhatsApp version of your website" (Open Graph), 5,525 views, 188 saves, 50 shares, 33 comments, keyword PREVIEW with a real resource.
  Next: robots.txt 2,217 · http:// 1,517 · noindex 1,369 · site: 1,232 · .env 1,229 · "AI builder won't check this" 1,165.
- Losers: founder stories (64–158), Google Business topics (139–245), v12 motion case studies and lessons (6–132), all Bosnian posts (11–132).
- Rules from now: English first. Bosnian only as a copy of an English reel that passed 1,500 views or 40 saves in 72 h.
  Topics: AI and websites, not small-business advice. No #smallbusiness. A different comment keyword on every video.
- Style: v13 (story-reels/v13): 3D desk with paper, halftone cut-outs, 3D phone, follow-ball that lands on what the voice names,
  DOF camera. Every video has new Krea images, old Krea images in a new treatment, animation and internet images (CC0/PD).
  No Krea credits for 3D: models are built in three.js, textures/HDR from CC0 sources.
- Covers: no API sets an Instagram cover (PostZen only for TikTok/YouTube/Pinterest), so frame 0 is the cover.
- Full plan: sales-plan.md.
