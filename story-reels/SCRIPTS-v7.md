# v7: what worked and 6 videos for 3 days (2026-12-01)

## Results (reported by Zejd)
| Video | Views | Notes |
|---|---|---|
| WhatsApp preview | **4,915** | 104 likes, 15 "PREVIEW" comments |
| Hide it from Google (noindex) | 1,345 | |
| Invisible to AI | 1,085 | posted today |
| Paste this into Claude | 1,035 | posted today |
| Check this switch (Supabase RLS) | 161 | only 4 h old |
| Fill your own form (spam) | 138 | |

## What the winners share
1. **The hook is a test the viewer can do right now, on their phone, while watching.**
   - Send your link to yourself on WhatsApp.
   - Ctrl+F noindex.
   - View page source.
   - Paste into Claude.
2. **A name everyone uses is in the first five words:** WhatsApp, Google, ChatGPT, Claude.
3. **The result is visible at once:** an empty card, an empty div. The viewer immediately knows "this is me".
4. **A CTA with a real resource:** PREVIEW got 15 comments. Comments push reach.

## What the losers share
1. **The test has to wait or needs a special setup:**
   - "Tonight" plus a form and a spam folder.
   - A Supabase app with a login, which only a few viewers have.
2. **Jargon in the body:** SPF, DKIM, DMARC, Row Level Security. Too many unfamiliar terms in a row.

## Rules for v7
- **Hook:** an action on the phone or on Google that the viewer can do in 10 seconds.
- **Familiar names:** WhatsApp, Google or Claude near the start.
- **Jargon:** at most one technical term per video, explained in plain words.
- **CTA:** 4 of 6 videos use "Comment WORD" + PDF; 2 use "send this".
- **Length:** 30–36 s, about 95 words (shorter than v5).

## Posting plan
| Day | Morning | Evening |
|---|---|---|
| 1 | 01 Google yourself (GOOGLE) | 02 Ask Claude about your site (CLAUDE) |
| 2 | 03 /robots.txt (share) | 04 Check your hours (PROFILE) |
| 3 | 05 Tap your number (share) | 06 WhatsApp button (WHATSAPP) |

## Sources (checked 2026-12-01)
- **01:** Wikipedia "Meta element". The title shows as the page title in search results; Google supports the description tag.
- **02:** Wikipedia "Claude (AI)". Claude can analyze uploaded images.
- **03:** Wikipedia "Robots.txt". `User-agent: *` + `Disallow: /` tells all robots not to enter; without the file, robots assume no limits.
- **04:** Wikipedia "Google Maps · Business listings". Google collates listings from multiple sources, sometimes merges businesses, and owners can claim and verify via Google Business Profile.
- **05:** the HTML link scheme `tel:` (RFC 3966) and `mailto:`.
- **06:** WhatsApp click-to-chat, `wa.me/<number>?text=`.
