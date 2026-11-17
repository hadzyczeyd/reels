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
