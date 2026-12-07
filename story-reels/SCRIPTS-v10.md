# v10: analysis of all 29 reels and a new batch (2026-12-07)

Data: Buffer Insights for tryzone.dev, 29 reels, metrics as of 2026-12-06 19:20.
Reels from Dec 4–6 are only 0–2.5 days old, and older reels keep growing (robots.txt went from 368 to 2,199 views in 4 days).
So views alone are unfair to the newest reels. The comparison below therefore also uses **engagement rate, saves/reach and average watch time**, which do not depend on age.

## The numbers

| Reel | Days | Views | Eng. % | Saves/reach | Shares | Avg. watch |
|---|---|---|---|---|---|---|
| WhatsApp version (v4) | 7 | **5,402** | 8.9 | 4.3% | 50 | 11.9 s |
| robots.txt (v7) | 4 | **2,199** | 6.6 | 3.6% | 11 | 15.1 s |
| noindex (v4) | 7 | 1,362 | 6.3 | 3.2% | 7 | 12.8 s |
| Claude will check (v5) | 6 | 1,160 | 8.6 | 3.7% | 13 | 8.0 s |
| ChatGPT sees it empty (v5) | 6 | 1,190 | 3.5 | 2.0% | 2 | 9.4 s |
| One switch / RLS (v5) | 6 | 737 | 9.1 | 3.5% | 9 | 12.8 s |
| **Dec 4–6 (v7 04/06, v8, v9), 8 reels** | 0–2.5 | 123–852 | **1.7–5.2** | **0.2–3.1%** | 0–3 | **4.7–9.9 s** |

## Why the last batch is weaker

1. **4 reels on Dec 4 and 2 a day after that.**
   - On Dec 4, reels went out at 11:31, 14:00 (posted by hand), 18:05 and 20:00 (posted by hand).
   - The same account competes with itself.
   - On every Buffer day, the 18:05 reel did much worse than the 11:31 one: 156 vs 472, 567 vs 852, 123 vs 635. Part of that is age (7 h less), but the gap is too large to be only that.
2. **Six hooks in a row open with the same question.**
   - "Built your site with AI?", "Built your website with AI?", "Built an app with AI…?", "Vibe-coded an app…?" ×3.
   - Followers see the same first line every day and scroll past.
   - The v8 rule ("identity in the first 3–5 words") worked once; repeating it every day wore it out.
3. **The topics moved from "your website" to "your app's secret keys".**
   - Supabase service role, OpenAI key, .env: that is real and useful, but only for someone who has built an app.
   - The winners are about something **anyone with a website** can check, with a **surprising result on their own screen**.
4. **Watch time dropped** from 12–15 s to 7–9 s.
   - The new reels lose people in the first seconds, so the hook and the first picture are the problem, not the ending.

## What actually works (pattern of the top 4)

- **"How X sees your website"**: WhatsApp builds a card, Google is told to stay out (robots, noindex), Claude finds problems.
- **The viewer can check it themselves in seconds** and sees a result **on their own website**.
- **The consequence is concrete:** customers see an empty card, Google doesn't show you.
- **The CTA is a keyword and a real resource** (WhatsApp: 30 comments on PREVIEW).

Note: the installed `/ig-reel` hook scorer gives the WhatsApp hook 35/100 (the weakest), even though it is our best reel by far.
Our own data comes first; the scorer is only used to catch weak specificity.

## New rules (v10)

1. **1 reel a day at 11:30** through Buffer, and no extra reels posted by hand on the same day.
2. **No two days in a row with the same opening word or the same type of first sentence.**
3. **Back to the "how X sees your website" series** for anyone with a website. The vibe-coding topics take a break of at least a week; later, at most 1 in 5.
4. The first frame already shows **the result on someone else's screen** (a Facebook card, the Chrome bar, a Google result), labelled "Example".
5. About 30 s (80–90 words), mechanism in 2 beats, loop back to the hook, keyword CTA with a real PDF.

---

## 01 · FACEBOOK CARD (sequel to the WhatsApp winner)

- **Fact check:** the Open Graph protocol was introduced by Facebook in 2010 (Wikipedia, "Open Graph protocol"). Facebook's Sharing Debugger shows the card and re-reads the tags.
- **Hook A:** "Your website has a Facebook version too. The tags behind it were invented there." **← winner**
- **Hook B:** "Paste your website into a Facebook post. Don't post it. Look at the card."
- **First frame:** a Facebook post composer with an empty grey card (Example) and the text **YOUR FACEBOOK VERSION**.
- **VO:** Your website has a Facebook version too. Paste your link into a new post, don't publish it, and look at the card. Grey box, no picture? That card comes from Open Graph tags in your page's head, and Facebook introduced them in 2010. Same tags WhatsApp reads. og title, og description, og image. Missing tags, empty card, on every share. Add them, then run your link through Facebook's Sharing Debugger so it reads them again. Comment PREVIEW and I'll send you the tags to copy.
- **Caption hook:** "Your website has a Facebook version too."
- **Resource:** `resources/Link preview tags - copy and paste.pdf` (exists)

## 02 · NOT SECURE

- **Fact check:** since Chrome 68 (July 2018), Chrome marks every HTTP page "Not secure" (Google blog, 24 Jul 2018).
- **Hook A:** "Type http:// in front of your website. If Chrome says Not secure, customers see that too." **← winner (76.6 in the scorer)**
- **Hook B:** "Your website might have a version that Chrome calls Not secure."
- **First frame:** the Chrome address bar with "Not secure" next to http://yourbusiness.com (Example).
- **VO:** Type http colon slash slash in front of your website. If Chrome says Not secure, customers see that too. Since 2018 Chrome puts that label on every page that loads without HTTPS. Most sites have HTTPS. The problem is the old address. If http doesn't forward to https, anyone with an old link, an old business card or an old Google result lands on the Not secure version. The fix is one redirect, set on your host. Type it again after. Send this to someone who still prints their website on business cards.
- **Caption hook:** "Type http:// before your website. 5 seconds."
- **CTA:** share, no resource needed.

## 03 · GOOGLE'S SENTENCE

- **Fact check:** Google Search Central, "Control your snippets": snippets are primarily created from the page content; Google sometimes uses the meta description if it describes the page better.
- **Hook A:** "Google wrote a sentence about your business. You never approved it." **← winner**
- **Hook B:** "Google your business. Read the grey text under your link."
- **First frame:** a Google result with grey text cut off mid-sentence ("Home | Welcome to our website. Cookies…", Example).
- **VO:** Google wrote a sentence about your business. You never approved it. Search your business name and read the grey text under your link. Google mostly takes that text from your page itself. Sometimes it uses a description you wrote, if it fits better. No description, and a homepage that starts with a cookie notice? That's your sentence. Write a meta description, and make your first paragraph say what you do and where. Then Google has something better to pick. Comment GOOGLE and I'll send you the template.
- **Caption hook:** "Google wrote a sentence about your business."
- **Resource:** `resources/Google title and description - template.pdf` (exists)

## 04 · DOES GOOGLE KNOW YOU EXIST

- **Fact check:** Google Search Central, "site: search operator": it shows results from a domain. Google says it doesn't necessarily show every indexed URL, so the script only uses "nothing at all" as the warning sign.
- **Hook A:** "Type site: and your website into Google. If nothing shows up, Google can't send you anyone." **← winner**
- **Hook B:** "Five seconds to see if Google knows your website exists."
- **First frame:** a Google search for `site:yourbusiness.com` with "Your search did not match any documents" (Example).
- **VO:** Type site colon and your website into Google. If nothing shows up, Google can't send you anyone. That search shows pages Google has in its index for your domain. It won't list every page, but zero results means Google hasn't put your site in search. Usual reasons: the site is new, nothing links to it, or it's asking Google to stay out. Add it to Google Search Console and submit your sitemap. Then search site colon again next week. Send this to someone who just launched a website.
- **Caption hook:** "site:yourwebsite.com. 5 seconds."
- **CTA:** share.

## 05 · THE MAPS BUTTON

- **Fact check:** in Google Business Profile, the owner adds the website link; without it there is no Website button. Keep the wording general, with no numbers.
- **Hook A:** "Your Google Maps listing might have no website button at all." **← winner**
- **Hook B:** "Open your own Google Maps listing. Tap Website. Where does it go?"
- **First frame:** a Maps listing with Directions, Call, Share and **no** Website button (Example).
- **VO:** Your Google Maps listing might have no website button at all. Open your own listing and look at the row of buttons. Directions, Call, Share, and no Website? Then everyone who finds you on Maps can't reach your site from there. If the button is there, tap it. An old domain or a dead page is worse than no button. That link comes from your Google Business Profile, and you can edit it yourself. Comment PROFILE and I'll send you the checklist.
- **Caption hook:** "Open your own Google Maps listing."
- **Resource:** `resources/Google Business Profile - checklist.pdf` (exists)

## Order (1 a day, 11:30)
01 Facebook card → 02 Not secure → 03 Google's sentence → 05 Maps → 04 site:
(The two Google reels are not on consecutive days.)
