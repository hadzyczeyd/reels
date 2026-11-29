# Scripts v4: viewer self-tests with a mechanism (viral-reel-generator)

Written 2026-11-29 after 6 story reels (v3) all stayed under 150 views (the worst at 50).
Scriptwriting skill: viral-reel-generator by BeerSpitNight (MIT), installed in `.claude/skills/viral-reel-generator`.
Look stays the same: black-and-white story cards, paper cut-outs, Krea images, ElevenLabs voice (Lucan Rook).

## Why v3 failed

1. **The stories were about Nvidia, Slack and Shopify, not about the viewer.**
   - "Brand origin story" is a crowded genre: the viewer has seen it many times.
   - It gives nothing to check or do.
   - Our only two reels over 1,000 views were both about **the viewer's own website** ("Let's check your website in thirty seconds", 1,187 views; "This guy just found your website…", 1,215 views).
2. **No mechanism.** The scripts listed facts (year, money, number) but never explained how something works. The skill's first rule: if the mechanism is missing, the script fails.
3. **The "lesson" was generic.** "Read your last 20 messages" or "ship the first version" is advice from a hundred other accounts.
4. **AI patterns** the skill bans:
   - "Not months. Seventy-two hours.": a three-word loop.
   - "Three months for a website?": a question-answer pair.
   - "Follow. Tomorrow…": meta talk.

## The new format: a 10-second self-test

1. The hook is **an action the viewer can do right now on their own phone or website**: visible, specific, under 15 words.
2. Then **the mechanism**: why it happens, in plain words ("See…", "Meaning…").
3. Then **one fix**.
4. The ending **loops back to the hook**.
5. The CTA is **"Comment WORD"**, and the resource really exists (it is made before posting).

Length is 30–40 s, Punchy style.

Every fact below was checked on Wikipedia, 2026-11-29: "Open Graph protocol", "Noindex", "DMARC". Anything that could not be checked has been removed.

---

## 01 · WHATSAPP PREVIEW

- **Topic:** Open Graph tags decide what your link looks like in WhatsApp
- **Style:** Punchy
- **Hook strategy:** Visual Pattern Interrupt + self-test

**Hook variations:**
- A: "Send your website link to yourself on WhatsApp. Look at the preview." **← winner**
  - It is an action.
  - The viewer immediately sees their own result.
- B: "Your website has a second face. Most owners have never seen it."

**Script:**

| Time | Visual | Audio |
|---|---|---|
| 0:00 | Text: **SEND IT TO YOURSELF** · a phone with a WhatsApp chat and the link bubble sliding in (Example UI) | Send your website link to yourself on WhatsApp. Look at the preview. |
| 0:04 | Two bubbles side by side: a bare blue link vs a card with a picture and a title (Example) | If you see a plain link with no picture, your site is missing a few lines of code. |
| 0:09 | The page's code, zoomed in on `<head>`, tags typing in | See, WhatsApp doesn't open your homepage. It reads hidden tags in the page's head, called Open Graph. |
| 0:15 | Three labels pop onto the card: og:title → the bold line, og:description → the grey text, og:image → the picture | og title is the bold line, og description is the grey text, og image is the picture. Meaning, the card is whatever those tags say. |
| 0:23 | A browser window looks normal, a green tick | The site looks fine in a browser, which is why nobody notices they're missing. |
| 0:28 | The empty card passes from one phone to another (paper cut-out) | But every time a customer shares your link with a friend, the friend gets that empty card. |
| 0:33 | Back to the first shot, now with a full card | Send it to yourself again after the fix. That card is the first thing their friend sees of your business. |
| 0:38 | **Comment PREVIEW** | Comment PREVIEW and I'll send you the tags to copy. |

- **VO for ElevenLabs:** Send your website link to yourself on WhatsApp. Look at the preview. If you see a plain link with no picture, your site is missing a few lines of code. See, WhatsApp doesn't open your homepage. It reads hidden tags in the page's head, called Open Graph. O G title is the bold line, O G description is the grey text, O G image is the picture. Meaning, the card is whatever those tags say. The site looks fine in a browser, which is why nobody notices they're missing. But every time a customer shares your link with a friend, the friend gets that empty card. Send it to yourself again after the fix. That card is the first thing their friend sees of your business. Comment PREVIEW and I'll send you the tags to copy.
- **Caption hook:** "Your website has a WhatsApp version. Have you seen it?"
- **Keywords:** #websitetips #smallbusiness #webdesign #whatsappbusiness
- **Thumbnail text:** SEND IT TO YOURSELF
- **Resource to make:** `resources/Link preview tags - copy and paste.pdf` (the 4 Open Graph tags plus description, with an example)

---

## 02 · NOINDEX

- **Topic:** One tag can ask Google to leave your site out
- **Style:** Punchy
- **Hook strategy:** Negative Urgency + 10-second self-test

**Hook variations:**
- A: "One word in your website's code can hide it from Google. Check yours in ten seconds." **← winner**
- B: "Your website might be asking Google to ignore it."

**Script:**

| Time | Visual | Audio |
|---|---|---|
| 0:00 | Text: **ONE WORD** · a magnifying glass over code, the word `noindex` turns black | One word in your website's code can hide it from Google. Check yours in ten seconds. |
| 0:05 | A laptop (Krea), the cursor right-clicks, "View page source" | Open your site on a computer. Right-click, View page source. |
| 0:09 | Keys "Ctrl" + "F" as paper cut-outs, a search bar types `noindex` | Press Control F and type noindex. |
| 0:12 | The line `<meta name="robots" content="noindex">` with the word underlined | If it shows up inside a tag called robots, your page is asking search engines to leave it out. |
| 0:18 | A "site under construction" card (Example), a stamp | See, developers add that tag while a site is being built, so half-finished pages stay out of search. |
| 0:24 | A calendar flips to "launch day", the tag stays | Meaning, if nobody removes it on launch day, the finished site keeps asking to stay hidden. |
| 0:29 | A phone loads the site normally | The site still loads for anyone who has the link, which is why nobody notices. |
| 0:33 | Two paths: "found it" → delete the tag; "not found" → share | If you find it, ask whoever built your site to remove that one tag. If you don't, send this to someone who just launched a website. |

- **VO for ElevenLabs:** One word in your website's code can hide it from Google. Check yours in ten seconds. Open your site on a computer. Right-click, View page source. Press Control F and type noindex. If it shows up inside a tag called robots, your page is asking search engines to leave it out. See, developers add that tag while a site is being built, so half-finished pages stay out of search. Meaning, if nobody removes it on launch day, the finished site keeps asking to stay hidden. The site still loads for anyone who has the link, which is why nobody notices. If you find it, ask whoever built your site to remove that one tag. If you don't, send this to someone who just launched a website.
- **Caption hook:** "Ctrl+F, type noindex. 10 seconds."
- **Keywords:** #seo #websitetips #smallbusiness #googleranking
- **Thumbnail text:** ONE WORD HIDES YOU
- **CTA:** send this to someone (shares bring new people). No resource needed.

---

## 03 · CONTACT FORM IN SPAM

- **Topic:** DMARC, SPF and DKIM decide whether your own inquiry arrives
- **Style:** Punchy
- **Hook strategy:** Negative Urgency + self-test

**Hook variations:**
- A: "Fill out your own contact form tonight. Then check your spam folder." **← winner**
- B: "Your contact form says 'Message sent.' Your inbox might never get it."

**Script:**

| Time | Visual | Audio |
|---|---|---|
| 0:00 | Text: **CHECK YOUR SPAM** · a form fills itself in, a green "Message sent" | Fill out your own contact form tonight. Then check your spam folder. |
| 0:04 | An envelope (Krea) travels from the "web server" to the "inbox", with the From line: your address | See, many websites send form messages from the web server, with your business address in the From line. |
| 0:10 | Two paper stamps: SPF and DKIM | Email providers check that with two records. SPF lists which servers may send for your domain. DKIM signs the message. |
| 0:17 | A third stamp, DMARC, with three paths: inbox, spam, rejected | A third one, DMARC, tells the receiving server what to do when those checks fail: deliver it, mark it as spam, or reject it. |
| 0:25 | The envelope falls into "spam", a customer waits (paper photo) | Meaning, if your web server isn't allowed to send for you, a customer's inquiry can land in spam before you ever see it. |
| 0:31 | The green tick again | And the form still shows a green tick, because the website did its part. |
| 0:35 | **Comment SPAM** | Comment SPAM and I'll send you the two-minute test and what to ask your web person. |

- **VO for ElevenLabs:** Fill out your own contact form tonight. Then check your spam folder. See, many websites send form messages from the web server, with your business address in the From line. Email providers check that with two records. SPF lists which servers may send for your domain. DKIM signs the message. A third one, DMARC, tells the receiving server what to do when those checks fail: deliver it, mark it as spam, or reject it. Meaning, if your web server isn't allowed to send for you, a customer's inquiry can land in spam before you ever see it. And the form still shows a green tick, because the website did its part. Comment SPAM and I'll send you the two-minute test and what to ask your web person.
- **Caption hook:** "'Message sent' doesn't mean you got it."
- **Keywords:** #emailmarketing #smallbusiness #websitetips #contactform
- **Thumbnail text:** CHECK YOUR SPAM
- **Resource to make:** `resources/Contact form spam test.pdf` (the self-test + 3 questions for whoever built the site)

---

## Anti-slop check (all three)

- No three-word loops and no question-answer pairs.
- No "let's dive in", "imagine…" or hype adjectives.
- The connectors "See" and "Meaning" are used; each script has a contrast (a browser looks fine vs the WhatsApp card).
- Each hook is under 15 words and visible in the first frame.
- None of them starts with "So" or a greeting.
- Every claim is a mechanism we checked. None of the numbers is invented.
