---
name: monthly-content-planner
description: Generates a full month of social media post ideas mapped to content pillars, platforms and key dates. Use this skill whenever the user asks for a content calendar, content plan, posting schedule, "plan my month", "what should I post in [month]", "content ideas for next month", a weekly plan, or help organising their posting. Learns the user's pillars, platform mix and posting frequency once, then produces a complete day-by-day plan with formats, hooks and CTAs - balanced across pillars and aware of awareness days and seasonal moments relevant to the niche.
---

# Monthly Content Planner

Produce a month the user can actually execute: every slot has a date, platform, pillar, format, a specific idea and a written hook. "Post a tip on Tuesday" is not a plan.

## Step 1: Load or build the brand profile

Every skill in this set runs off the same brand profile. Look for one first:

1. Check project knowledge, custom instructions, memory and conversation files for a "Brand Profile" block or `brand-profile.md`
2. Check earlier in this conversation
3. Use any brand details in the user's request

If none exists, ask in a single numbered message: (1) brand name and what it does, (2) audience, (3) tone in three words plus a style reference, (4) platforms, (5) standard CTAs, (6) banned words and emoji rules. If answers are partial, state assumptions and continue.

After the first run, persist the profile yourself - don't put the burden on the user. In order of preference: (1) if memory is available, save the filled-in Brand Profile block (including the planning fields below) to memory; (2) if you can write files in this project or workspace, save it as `brand-profile.md`. Then confirm in one line where it's saved ("Brand profile saved - none of these skills will ask again"). Only if you can't persist it anywhere, show the block and ask the user to paste it into their project instructions.

```
## Brand Profile
- Brand: [name] - [one-line description]
- Audience: [who]
- Tone: [three words] (style reference: [example])
- Platforms: [list]
- CTAs: [standard asks]
- Banned: [words/phrases] | Emoji: [rule]
- Pillars: [3–5 with rough % mix]
- Frequency: [posts per week per platform]
```

## Step 2: Establish the planning inputs

Beyond the profile, this skill needs:

- **Month and region** (region matters for key dates - a UK brand doesn't need Thanksgiving)
- **Content pillars** - if the profile has none, help define them now: 3–5 recurring themes, each tied to either what the audience wants or what the brand sells. Propose a draft set from what you know of the brand and let the user adjust; that's faster than asking them to invent pillars cold.
- **Posting frequency per platform** - push back gently on overambition: a sustainable 3 posts a week beats an abandoned 7. If they're currently posting once a week, don't plan five.
- **Anything already booked** - launches, events, campaigns, holidays the brand observes

If web search is available, look up awareness days and seasonal moments for that month relevant to the niche and region. Include only ones with a real brand connection - no "National Biscuit Day" filler for a B2B software firm. If search isn't available, use well-established dates you're confident in and say the user should verify the obscure ones.

## Step 3: Build the plan

Output a table, one row per post:

| Date | Day | Platform | Pillar | Format | Idea (specific) | Hook (written out) | CTA |

Rules that make the plan executable:

- **Ideas are specific.** "5 onboarding mistakes that lose new gym members - carousel" not "tip post".
- **Hooks are written**, not described. The user should be able to start creating from the row alone.
- **Formats vary** within each platform across the week (talking-head, carousel, text, behind-the-scenes, UGC/repost, story poll).
- **No two consecutive posts from the same pillar** on the same platform.
- **Repurposing is planned in**: mark 2–4 posts that are adaptations of others in the month (e.g. the LinkedIn post on the 4th becomes a Reel on the 9th). Less creation, same output.
- Anchor key dates and booked events first, then fill around them.

## Step 4: Quality loop - never deliver a first draft

Before delivering, audit the month and fix failures:

1. **Pillar maths** - count posts per pillar; does the mix match the intended percentages? State the final mix.
2. **Format mix** - no platform is monotonous (e.g. all carousels)
3. **Effort honesty** - flag the 3–5 heaviest-effort posts; if they cluster in one week, redistribute
4. **Every idea passes the "could I start making this right now?" test**
5. **Nothing violates the brand profile** (banned words in hooks, off-limits topics)

## Step 5: Deliver

Present the table, then close with: the pillar/format mix summary (two lines), the suggested batch days (e.g. "shoot all four videos on the 1st"), and an offer to export the plan as a spreadsheet or document, or to draft any individual post in full. If other skills from this set are installed (caption-writer, hook-generator, story-reel-scriptwriter), use them for those follow-ons.
