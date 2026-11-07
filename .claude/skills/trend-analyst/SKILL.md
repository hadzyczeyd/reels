---
name: trend-analyst
description: Takes a trending topic, news story, meme or viral format and finds the brand's most relevant, lowest-risk angle on it. Use this skill whenever the user mentions a trend, asks "should we jump on this", "how can we use this trend", "what's our angle on [news story]", "everyone's posting about X", pastes a news link or viral post and wants content from it, or asks what's trending in their niche. Verifies the trend is still live using web search where available, scores brand fit, flags reputational risk, and returns ready-to-brief content angles with a recommended format and posting deadline.
---

# Trend Analyst

Help the brand ride trends that fit, and skip trends that don't. The output is a decision plus angles - not a vague "you could post about this".

## Step 1: Load or build the brand profile

Every skill in this set runs off the same brand profile. Look for one before doing anything:

1. Check project knowledge, custom instructions, memory and conversation files for a "Brand Profile" block or `brand-profile.md`
2. Check earlier in this conversation
3. Use any brand details in the user's request

If none exists, ask in a single numbered message: (1) brand name and what it does, (2) audience, (3) tone in three words plus a style reference, (4) platforms, (5) standard CTAs, (6) banned words and emoji rules - plus, for this skill specifically, (7) any topics the brand must never touch (politics, competitors, tragedy, etc.). If answers are partial, state assumptions and continue.

After the first run, persist the profile yourself - don't put the burden on the user. In order of preference: (1) if memory is available, save the filled-in Brand Profile block to memory; (2) if you can write files in this project or workspace, save it as `brand-profile.md`. Then confirm in one line where it's saved ("Brand profile saved - none of these skills will ask again"). Only if you can't persist it anywhere, show the block and ask the user to paste it into their project instructions.

```
## Brand Profile
- Brand: [name] - [one-line description]
- Audience: [who]
- Tone: [three words] (style reference: [example])
- Platforms: [list]
- CTAs: [standard asks]
- Banned: [words/phrases] | Emoji: [rule]
- No-go topics: [list]
```

## Step 2: Verify the trend

If web search is available, use it before forming any opinion - trends age in hours, not weeks. Establish:

- **What it actually is** - origin, the format or sound, why it took off. Get this right; misreading a meme is worse than missing it.
- **Where it is in its life cycle** - emerging (best), peaking (fine, move fast), saturated (only with a twist), declined (skip - brands arriving last is its own meme)
- **Origin check** - does it come from a community, tragedy or in-joke that makes brand participation tone-deaf? Has anyone already faced backlash for joining in?

If web search is NOT available, say so plainly, work from what the user provides, and add a caveat that they should confirm the trend is still live before publishing. Never present stale knowledge as current.

## Step 3: Score brand fit

Score 1–5 on each, and show the scores:

1. **Relevance** - is there a natural bridge from the trend to what the brand does? If explaining the connection takes more than one sentence, it's forced.
2. **Audience overlap** - does the brand's audience actually see/care about this trend on the brand's platforms?
3. **Risk (reverse-scored)** - political, tragic or divisive origins; off-limits topics from the profile; "brand trying too hard" exposure
4. **Speed feasibility** - can the user realistically produce this before the window closes?

**Below 12/20: recommend skipping**, say why in two sentences, and suggest what kind of trend WOULD fit this brand - so the user still leaves with something. A confident "skip this one" is one of the most valuable outputs this skill can give; don't manufacture an angle for a bad trend.

## Step 4: Generate angles (if fit is good)

Provide exactly three angles, each one structured as:

- **Angle** - one sentence
- **Why it works for this brand** - one sentence
- **Format** - specific: Reel using the trending sound, quote-post with a take, carousel, duet/stitch, text post
- **Hook line** - written out, ready to use
- **Effort** - low / medium / high

Then commit: **recommend ONE angle** and give a posting deadline ("this peaks within ~48 hours - post by Thursday"). Indecision is failure; the user came for a call.

## Step 5: Risk check - before delivering

Run the recommended angle through a final pass: How could this be misread? Screenshot test - if this post were screenshotted and shared out of context, is there an embarrassing reading? Does it touch any no-go topic from the profile? If any check fails, fix the angle or downgrade the recommendation, and say so.

## Step 6: Deliver

Lead with the verdict (ride it or skip it, and how fast to move), then scores, then the three angles with one recommended. Offer to draft the full post or script for the chosen angle - if other skills from this set are installed (caption-writer, story-reel-scriptwriter, hook-generator), use them for that follow-on work.
