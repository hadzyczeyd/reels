# Content plan: the next 8 reels (from 2026-11-15)

Mix per `reel-playbook.md` → "Content mix": Claude at work 3, general small-business value 3, website and customer tips 2.
Formats rotate (never more than two in a row): stickman, motion graphics, chat tutorial. All under rules v3 (value before 10 s,
25–32 s, list on screen, word captions, no music, "Comment WORD" with a real resource).
"Resource" says whether the CTA file already exists or has to be built when the video is made.

| # | Pillar | Format | Working title / hook | CTA · resource |
|---|---|---|---|---|
| 1 | Claude at work | Chat tutorial (motion) | "Stop telling Claude what to write. Let it ask you first." One line that makes Claude interview you before it writes. | ASK · "10 prompts that start with questions" (build) |
| 2 | General value | Stickman self-test | "Let's find out why you have so few Google reviews. Three questions." | REVIEW · the review requests in "10 reply templates" (exists) |
| 3 | Website tips | Stickman self-test | Ep. 4: "Let's test your website in twenty seconds." (script ready: `zone-leave-4/`) | FIX · "The 10-minute fix list" (exists) |
| 4 | Claude at work | Motion graphics | "Take a photo of your price list. Get your website text." Photo → clean table → website copy, prompt on screen. | PRICE · prompt card (build) |
| 5 | General value | Motion graphics (kinetic type) | "Send these 3 messages after every job." Thank-you, review link, rebook reminder. | AFTER · 3 message templates (build) |
| 6 | Claude at work | Stickman story (short, rules v3) | "An angry review at 11 p.m. Here's the calm reply in 20 seconds." The prompt that keeps you polite. | CALM · angry-review reply prompt + 3 examples (build) |
| 7 | General value | Motion graphics | "Your Instagram bio in 4 lines." Who you help, where, proof, one link. | BIO · bio template (build) |
| 8 | Claude at work | Chat tutorial (motion) | "Stop explaining your business to Claude every time." Put your prices, FAQ and tone in one place once (check how Projects work in the current app before recording). | SETUP · setup checklist (build) |

Rules for the Claude videos: show the exact prompt on screen (people save prompts), keep the answer on screen short and readable,
don't claim features, plans or prices you haven't checked in the current app, and don't present a simulated window as Anthropic's own design.

## Status (2026-11-17)

All 8 are made. From #3 on, the voiceover is made here with Kokoro-82M (open-source, free; voice am_michael, speed 1.0) through
`.claude/skills/stickman-film/scripts/tts.py`, because Microsoft neural voices (edge-tts) and Piper models are blocked by this
environment's network. Word timings come from its aligner (`zone-leave-4/words_from_align.py` maps them back onto the script).

| # | Folder | Video | CTA file (resources/) |
|---|---|---|---|
| 1 | `claude-ask/` | out/ (ElevenLabs VO) | 10 prompts that make Claude ask first.pdf |
| 2 | `review-test/` | out/ (ElevenLabs VO) | 10 reply templates.pdf |
| 3 | `zone-leave-4/` | out/zone-leave-4.mp4 | The 10-minute fix list.pdf |
| 4 | `claude-price/` | out/claude-price.mp4 | Price list to website text - prompt card.pdf |
| 5 | `after-job/` | out/after-job.mp4 | 3 messages to send after every job.pdf |
| 6 | `calm-reply/` | out/calm-reply.mp4 | Calm reply to an angry review - prompt and 3 examples.pdf |
| 7 | `insta-bio/` | out/insta-bio.mp4 | Instagram bio in 4 lines - template and 10 examples.pdf |
| 8 | `claude-setup/` | out/claude-setup.mp4 | Claude project setup - checklist.pdf (Projects facts checked on the Claude Help Center) |

Posting order that keeps formats rotating: 3 (stickman) → 4 (chat) → 5 (kinetic) → 6 (stickman) → 7 (motion) → 8 (chat).

# Next 12 reels (4 weeks), planned with the hook system (2026-11-17)

Rhythm from the system: **Monday education · Wednesday trust · Friday proof or sale**, three a week. Pillars and formats still rotate
(stickman, motion graphics, chat tutorial; never more than two in a row in one format). Every hook is labelled with its group and
template number from `.claude/skills/hook-generator/references/hook-system-bojic.md`; every script uses one of its 10 structures.
Proof and sale videos only use real facts: where a video needs something only Zejd can give (real prices, a real story, a client's
permission), it is marked **needs input** and is not made until that exists.

| Wk | Day | Pillar | Hook (group #) | Script | Format | CTA · resource |
|---|---|---|---|---|---|---|
| 1 | Mon | Website tips | "If your website's first line says 'Welcome', stop. Here's why people leave." (Mistake #1) | 1 Mistake + fix | stickman | FIX · 10-minute fix list (exists) |
| 1 | Wed | Website tips | "This is what happens to an inquiry before you see it." (Behind the scenes #26) | 10 From message to result | motion | INQUIRY · inquiry fix list (exists) |
| 1 | Fri | Website tips | "Same website. Ten minutes apart." (Proof #29; a demo site labelled Example, before → after) | 4 Before and after | motion | FIX · fix list (exists) |
| 2 | Mon | Claude | "Myth: Claude can't write like you. Truth: you never showed it how." (Contrarian #17) | 2 Myth vs truth | chat | ASK · 10 prompts (exists) |
| 2 | Wed | General value | "Three signs your Google profile is losing you calls." (Callout #41) | 6 List | stickman self-test | REVIEW · 10 reply templates (exists) |
| 2 | Fri | Website tips | "How much does a website for a small business really cost? Honestly." (Callout #42) | 9 How much it costs | motion | **needs input**: real Z-One price ranges |
| 3 | Mon | Claude | "Don't send a quote until Claude checks these 3 things." (Mistake #3) | 6 List | chat | QUOTE · quote check prompt (build) |
| 3 | Wed | Website tips | "I build websites, and I shouldn't tell you this: most small businesses need one page, not ten." (Golden #50) | 2 Myth vs truth | stickman | BLUEPRINT · one-page blueprint (exists) |
| 3 | Fri | General value | "Do you also answer 'how much?' ten times a day?" (Callout #38) | 1 Mistake + fix | motion | PRICE · prompt card (exists) |
| 4 | Mon | Claude | "This question gets 5 different answers from 5 staff. Here's the fix." (Curiosity #14) | 10 From message to result | chat | SETUP · setup checklist (exists) |
| 4 | Wed | Brand | "A year ago Z-One was [humble start]. Today [now]." (Story #44) | 8 Why we started | motion | **needs input**: Zejd's real story |
| 4 | Fri | Website tips | "Replying to a comment: 'Instagram is enough, I don't need a website.'" (Callout #40) | 5 Reply to a comment | stickman | BLUEPRINT (exists) · use a real comment when one comes |

After each week: log views, average watch time, saves, shares and DMs in reel-playbook.md. If a video loses people in the first
3 s, repost it with a hook from a different group.
