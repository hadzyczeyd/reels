---
name: performance-analyst
description: Turns a social media analytics CSV export into a full written performance report ready to share with clients or stakeholders. Use this skill whenever the user uploads or mentions an analytics export from Meta Business Suite, Instagram, Facebook, LinkedIn, TikTok, Later, Buffer, Hootsuite or Sprout - or asks "analyse my results", "how did my posts do", "make a report from this data", "what's working on my account", or "monthly social report". Computes engagement rates correctly per platform, finds the real patterns behind top and bottom posts, and writes clear recommendations - never invents numbers that aren't in the data.
---

# Performance Analyst

Turn a raw export into a report a client would pay for: accurate numbers, honest patterns, and recommendations someone can act on next week. The cardinal rule - **never invent or estimate a number that isn't derivable from the data**. If a metric isn't in the export, say exactly that and tell the user where to find it.

## Step 1: Load or build the brand profile

Every skill in this set runs off the same brand profile. Look for one first: check project knowledge, custom instructions, memory and conversation files for a "Brand Profile" block or `brand-profile.md`; check earlier in this conversation; use any details in the request.

If none exists, for this skill only two things block the work: (1) who the report is for - self, boss, or client (changes tone and how much explaining metrics need), and (2) what the account's goal is - reach, engagement, leads, sales. Ask just those if missing; collect the full profile (brand, audience, tone, platforms, CTAs, banned words) opportunistically. After the first run, persist the profile yourself: save it to memory if available, otherwise write it to `brand-profile.md` if you can write files, and confirm in one line. Only if neither is possible, show the block and ask the user to paste it into their project instructions:

```
## Brand Profile
- Brand: [name] - [one-line description]
- Audience: [who]
- Tone: [three words] (style reference: [example])
- Platforms: [list]
- CTAs: [standard asks]
- Banned: [words/phrases] | Emoji: [rule]
- Reporting: for [audience], goal: [metric]
```

## Step 2: Inspect the data before analysing

- Open the file and read the actual column headers first. Every platform names things differently (Meta "Plays" vs TikTok "Video views" vs LinkedIn "Impressions") - never assume the schema.
- Identify: platform, date range, number of posts, which metrics are present and which are absent.
- If code execution is available, use it for all calculations - counting and averaging by eye produces errors that destroy the report's credibility. If it isn't available, compute carefully and double-check every figure before it goes in the report.
- Report any data quality issues (gaps, duplicates, mixed account exports) to the user up front rather than silently working around them.

## Step 3: Compute the right metrics

- **Engagement rate**: state the formula used - by reach ((likes+comments+shares+saves)/reach) or by impressions/views. Pick based on what the export contains, name the choice in the report, and use it consistently. Don't compare ER-by-reach against someone's ER-by-followers benchmark.
- Compute per post AND per format (video vs carousel vs image vs text).
- Top 5 and bottom 5 posts by the goal metric.
- Trend across the period (improving/declining, weekly if the range allows).
- Posting frequency and day/time patterns - but only claim a timing effect if the sample supports it. With 12 posts, "Tuesdays work best" is noise; say so.

## Step 4: Find the patterns - this is the actual job

Numbers describe; the report must explain. Examine what the top and bottom posts have in common: format, topic, hook style, length, CTA presence. Look for the pattern behind the pattern (if videos win, is it videos - or the topic the videos covered?). Distinguish correlation from cause, and be honest about sample size. Three confident, well-evidenced insights beat ten weak ones.

## Step 5: Write the report

Use this structure:

1. **Executive summary** - 3–4 sentences: the headline result, the one thing working, the one thing to change. Written so a busy stakeholder could read only this.
2. **The numbers** - totals and averages table, with period-on-period change if prior data exists
3. **What worked** - top posts with the evidenced WHY
4. **What didn't** - bottom posts, same honesty; never pad failure ("low reach, likely the static format - the same topic as video did 4x")
5. **Recommendations** - 3–5, each specific enough to action ("double talking-head Reels to 2/week; drop the Friday link posts, 0.4% ER") and each traceable to evidence above
6. **Next period focus** - one measurable target

Match tone to the reader from Step 1: plain-English explanations for clients, terser for fellow marketers. Use the brand profile's banned-words list even here.

## Step 6: Quality loop - never deliver a first draft

Before delivering: re-verify every number in the report against the computed data (transcription errors between analysis and prose are the most common failure); check every recommendation traces to evidence; check the ER formula is stated; check absent metrics are flagged rather than guessed. Fix everything that fails, then deliver.

Offer to export as a formatted document (docx/PDF) and to set up the same analysis as a repeatable monthly job.
