# v8: a deeper analysis and 3 new videos (2026-12-03)

## All results so far (views)
| Video | Views | Who the first sentence speaks to | What kind of first sentence |
|---|---|---|---|
| WhatsApp preview | **5,000+** | anyone with a website | action + immediate visible result |
| noindex | 1,345 | the site's code | **consequence** ("can hide it from Google") |
| JavaScript 10 days | 1,200 | everyone who uses a browser | surprising fact |
| Paste this into Claude | 1,153 | **"AI-built website"** | identity + curiosity ("this") |
| Invisible to AI | 1,085 | **"Built your website with AI?"** | identity |
| Check this switch | 728 | **"Vibe-coded an app?"** | identity + curiosity ("one switch") |
| robots.txt | 368 | the website address | bare instruction + jargon |
| Ask Claude | 286 | the homepage | bare instruction |
| Google yourself | 240 | the business | bare instruction |
| Fill your own form | 138 | the business | bare instruction + delay ("tonight") |
| v3 stories (5) | < 150 | a company (Nvidia, Slack…) | story about someone else |

## What I got wrong last time
I thought "a 10-second test on your phone" was what worked. The data says otherwise:
- **robots.txt was a 10-second test and still failed.**
- **The switch has a delayed test ("tonight") and still got 728.**

The difference is **who the first sentence speaks to**:
1. **People who build sites with AI or code** (the vibe coders, the AI website crowd).
   - Every video over 700 talks to them, either directly ("Built your website with AI?", "Vibe-coded an app?", "AI-built website") or about the code itself ("website's code", "a language built in 10 days").
   - That is the account's real audience right now. It is the audience that follows Claude and AI content.
2. **The local business owner doing a basic task** ("Google your business name", "Fill out your own contact form") gets 138–286.
   - The v7 batch moved away from what worked and back towards generic local SEO.
3. **A bare instruction with no reason fails.**
   - Every loser starts with a plain command.
   - Every winner except WhatsApp adds identity, a consequence or curiosity in the first sentence.
   - WhatsApp is the exception because the action itself is universal and the result is a surprise on your own phone.

Two other factors:
- **Two posts on the same day** (Google yourself and Ask Claude) may have split reach.
- **Days 2 and 3 of v7 (hours, tap your number) are aimed at the same weak audience.**
  - My advice is not to post 04 and 05.
  - 06 WhatsApp button is borderline: it has WhatsApp but a bare instruction.

**What I still need from you to be sure:** for 2 winners and 2 losers, Instagram Insights → the reel →
- the retention graph or "skip rate",
- average watch time,
- shares,
- % of non-followers.

Views alone don't tell whether people scrolled away in the first second or halfway.

## New per-second rules (v8)
| Time | What happens |
|---|---|
| **0.0 s** | The first frame already shows the problem and the hook text: no empty card, no word-by-word build from nothing. Instagram can show this frame in the feed. |
| **0–2 s** | Identity in the first 3–5 words ("Built your website with AI?", "Vibe-coded an app?"). Under 8 words. |
| **2–5 s** | What to check, shown as a real screen (tab, page source). The viewer starts checking their own site. |
| **5–9 s** | The consequence, concrete ("Google shows that as your name"). The reason to keep watching. |
| **9–20 s** | The mechanism in 2 short beats, one picture per 2–3 s, one term at most. |
| **20–26 s** | One fix, one card. |
| **last 3 s** | CTA (Comment WORD → a real PDF, or "send this to…"). |

- **Length:** 25–30 s (~80 words). The winners were 36–45 s, but the extra length bought nothing.

---

## 01 · VITE + REACT (the tab title)

**Hook variations:**
- A: "Built your website with AI? Look at the browser tab." **← winner**
- B: "If your tab says Vite plus React, Google says it too."

**VO:** Built your website with AI? Look at the browser tab. If it says Vite plus React, nobody changed the title. That's the placeholder from the starter template. And Google usually shows that title as the blue link in your search result. So a customer searching for you reads, Vite plus React. The fix is one line. Ask your AI builder to set the page title to what you do, and where. Then look at the tab again. Comment TITLE and I'll send you the prompt.

**Visuals per second:**
- **0 s:** a browser tab "Vite + React + TS" big + the hook text.
- **3 s:** close-up of the tab.
- **6 s:** a Google result with the blue line "Vite + React + TS".
- **12 s:** customer searching, "Vite + React".
- **16 s:** fix card.
- **20 s:** tab "Car Service in Sarajevo".
- **end:** CTA.

**Facts:** Vite's starter templates use `<title>Vite + React + TS</title>` / `Vite + React` / `Vite + JS` (vitejs/vite, packages/create-vite, checked 2026-12-03). Wikipedia "Meta element": titles are displayed as the page title in search results.

**CTA:** TITLE → "Google title and description - template.pdf"

## 02 · THE KEY IN YOUR PAGE SOURCE

**Hook variations:**
- A: "Built an app with AI that uses ChatGPT? Open View page source and search for the word key." **← winner**
- B: "Your AI app might be paying for strangers."

**VO:** Built an app with AI that uses ChatGPT? Open View page source and search for the word key. If you find a long secret key in there, anyone can copy it. See, everything in the page source is public. It's sent to every visitor's browser. OpenAI's own help center says never to put your key in a browser app. Someone who copies it can make requests on your account, and you pay. The fix: move that call to a server function, and create a new key. Send this to someone who just shipped their first AI app.

**Facts:** OpenAI Help Center, "Best practices for API key safety" (help.openai.com/en/articles/5112595): never deploy your key in client-side environments like browsers or mobile apps; others can make requests on your behalf.

**CTA:** share

## 03 · PASTE THIS INTO CLAUDE (safety check), the sequel to a 1,153-view video

**VO:** Vibe-coded an app? Before you share the link, paste this into Claude. Give it your project files, and ask: where could a visitor see a secret key, a password, or customer data? See, AI builders write code that works. They don't always write code that's safe. Claude reads it like someone trying to break in, and points at the exact line. Then ask it to fix them, one by one. Comment SAFE and I'll send you the full prompt.

**CTA:** SAFE → "Vibe-coded app safety check - Claude prompt.pdf"
