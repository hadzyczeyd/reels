---
name: content-repurposer
description: Turns one piece of content into five platform-native posts. Use this skill whenever the user wants to repurpose, recycle, adapt, atomise or "get more out of" existing content - a blog post, YouTube video, podcast episode, newsletter, webinar, talk or long social post. Trigger on phrases like "repurpose this", "turn this into posts", "make social posts from this article", "what can I do with this video", "spin this into content for my channels", or when the user pastes/uploads long-form content and wants social media output. Adapts format, length and tone for each channel rather than copy-pasting, and applies the user's saved brand voice automatically.
---

# Content Repurposer

Turn one piece of content into five posts that each feel made for their platform. The failure mode to avoid: truncating the same text five times. Every derivative must stand alone for someone who will never see the original.

## Step 1: Load or build the brand profile

Every skill in this set runs off the same brand profile. Before doing anything, look for one:

1. Check project knowledge, custom instructions, memory and conversation files for a "Brand Profile" block or `brand-profile.md`
2. Check earlier in this conversation
3. Use any brand details in the user's request

If none exists, ask in a single numbered message: (1) brand name and what it does, (2) audience, (3) tone in three words plus a style reference, (4) platforms, (5) standard CTAs, (6) banned words and emoji rules. If answers are partial, state your assumptions in one line and continue - don't stall.

After the first run, persist the profile yourself - don't put the burden on the user. In order of preference: (1) if memory is available, save the filled-in Brand Profile block to memory; (2) if you can write files in this project or workspace, save it as `brand-profile.md`. Then confirm in one line where it's saved ("Brand profile saved - none of these skills will ask again"). Only if you can't persist it anywhere, show the block and ask the user to paste it into their project instructions.

```
## Brand Profile
- Brand: [name] - [one-line description]
- Audience: [who]
- Tone: [three words] (style reference: [example])
- Platforms: [list]
- CTAs: [standard asks]
- Banned: [words/phrases] | Emoji: [rule]
```

## Step 2: Ingest the source properly

- If the user gave a URL, fetch it. If they uploaded a file, read it in full. If it's a video or podcast, work from the transcript (ask for one if needed - or fetch it if tools allow).
- Read the whole thing before extracting. Skimming produces derivative posts that all rehash the introduction.

## Step 3: Build the idea inventory

Before writing any posts, extract from the source:

- **Core argument** - the one thing this content says
- **3–7 standalone insights** - points that work without the surrounding context
- **Specifics** - numbers, examples, quotes, stories, mistakes, before/afters. These carry the posts; vague summaries kill them.
- **The spikiest claim** - the most contrarian or surprising line in the piece

Show this inventory briefly to the user before the posts, so they can redirect if you've picked the wrong emphasis.

## Step 4: Produce the five posts

Default mix below - swap to match the platforms in the brand profile. Each post takes a DIFFERENT insight or a different angle on the core argument; five posts on the identical point is repetition, not repurposing.

1. **LinkedIn text post** - one insight argued properly. Strong first line (only ~210 characters show before "…see more"), short paragraphs, a specific takeaway, ends with a question worth answering. No hashtag stuffing (0–3).
2. **Instagram carousel outline** - 7–10 slides. Slide 1 is a hook with a curiosity gap; one idea per slide, max ~20 words each; final slide is the CTA. Plus caption (front-load the first 125 characters) and 3–5 hashtags.
3. **Short-form video script (Reel/TikTok/Short)** - 30–45 seconds. Spoken hook in the first two seconds plus matching on-screen text, 3–4 body beats with visual suggestions, CTA. Conversational language at roughly 2.5 words per second.
4. **X/Threads post** - the spikiest claim, stated plainly. One or two sentences. No hashtags.
5. **Newsletter or Facebook blurb** - 50–100 words, conversational, with a one-line link tease back to the full piece.

## Step 5: Quality loop - never deliver a first draft

Score each post internally before delivering; rewrite anything under 4/5:

1. **Standalone** - makes complete sense to someone who never saw the original
2. **Native** - reads like it was written for that platform, not adapted to it
3. **Specific** - contains at least one number, example or concrete detail from the source
4. **Voice** - matches the brand profile; zero banned words
5. **Distinct** - no two posts make the same point the same way

Then do one adversarial pass: read the set as a follower who follows the brand on all five channels. If seeing all five in a week would feel repetitive, differentiate further.

## Step 6: Deliver

Present the posts grouped by platform, each ready to copy and paste. Close with a suggested posting order across 1–2 weeks (lead with the strongest, don't post two derivatives on the same day) - one line per post, no essay.
