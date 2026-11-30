# Scripts v5: vibe-coded websites and Claude (up-to-date tips)

Written 2026-11-30 with the viral-reel-generator skill. The format follows what worked for 06 JavaScript (1,200 views in 10 h):
- the first sentence is about the viewer's own site or tool;
- 33–38 s;
- the lesson is about their own website;
- no "tomorrow" teaser.

Look: the black-and-white story cards, Krea images, ElevenLabs voice (Lucan Rook).

Sources (checked 2026-11-30):
- **Vercel + MERJ, "The rise of the AI crawler" (17 Dec 2024).** None of the major AI crawlers render JavaScript: OpenAI (OAI-SearchBot, ChatGPT-User, GPTBot), Anthropic (ClaudeBot), Perplexity and others. Google's Gemini uses Googlebot, which does render JavaScript. Their advice is to server-render important content.
- **Supabase docs, "Row Level Security" (updated 25 Nov 2026).** A table in an exposed schema without RLS is readable and writable by any role with a grant on it. Enable RLS on every table in an exposed schema.

---

## 01 · THE EMPTY PAGE (AI crawlers and JavaScript)

- **Style:** Punchy
- **Hook strategy:** Mechanism Reveal + self-test

**Hook variations:**
- A: "Built your website with AI? Right-click it and choose View page source." **← winner**
- B: "ChatGPT might be reading a blank page where your website is."

**Script:**

| Time | Visual | Audio |
|---|---|---|
| 0:00 | Text: **VIEW PAGE SOURCE** · a laptop (Krea), the cursor right-clicks | Built your website with AI? Right-click it and choose View page source. |
| 0:04 | Code: almost empty, one line `<div id="root"></div>` highlighted (Example) | If all you find is one empty div called root, that's what ChatGPT sees too. |
| 0:09 | Two papers: on the left the full site (what the browser shows), on the right an empty page (the raw file) | See, many AI-built sites draw everything with JavaScript after the page loads. Your browser runs that code, so you see the full site. |
| 0:16 | Stamp **2024 · VERCEL STUDY** | A 2024 study by Vercel found that the crawlers behind ChatGPT, Claude and Perplexity don't run JavaScript. |
| 0:21 | Three crawlers get an empty page, Google gets the full one | They only read the raw file. Google's crawler is the one that runs it. |
| 0:25 | The fix as a card | The fix: ask your AI builder to render the main text as real HTML, with server-side rendering or a static export. |
| 0:31 | View page source again, now full of text | Then check the source again. Your words should be right there. |
| 0:35 | **Comment HTML** | Comment HTML and I'll send you the exact prompt to paste. |

- **VO for ElevenLabs:** Built your website with AI? Right-click it and choose View page source. If all you find is one empty div called root, that's what ChatGPT sees too. See, many AI-built sites draw everything with JavaScript after the page loads. Your browser runs that code, so you see the full site. A 2024 study by Vercel found that the crawlers behind ChatGPT, Claude and Perplexity don't run JavaScript. They only read the raw file. Google's crawler is the one that runs it. The fix: ask your AI builder to render the main text as real HTML, with server-side rendering or a static export. Then check the source again. Your words should be right there. Comment HTML and I'll send you the exact prompt to paste.
- **Caption hook:** "Your site looks full. ChatGPT may see it empty."
- **Keywords:** #vibecoding #aiwebsite #websitetips #chatgpt #smallbusiness
- **Thumbnail text:** CHATGPT SEES THIS
- **Resource:** "Make AI crawlers see your site - prompt" (a prompt for Lovable, Bolt, Cursor or Claude + how to check)

---

## 02 · THE ONE SWITCH (Supabase Row Level Security)

- **Style:** Punchy
- **Hook strategy:** Negative Urgency

**Hook variations:**
- A: "Vibe-coded an app with a login? Check one switch tonight." **← winner**
- B: "Your vibe-coded app might let strangers read your customer list."

**Script:**

| Time | Visual | Audio |
|---|---|---|
| 0:00 | Text: **ONE SWITCH** · a light switch / toggle (Krea) | Vibe-coded an app with a login? Check one switch tonight. |
| 0:04 | Logos as words only: Lovable · Bolt → **Supabase** | See, tools like Lovable and Bolt can connect your app to a Supabase database. |
| 0:09 | The browser talks directly to the database, a key labelled **public key** in the page code (Example) | The app talks to it straight from the browser, using a public key anyone can find in the page code. |
| 0:15 | Toggle: **Row Level Security · ON** | That's fine, but only if a setting called Row Level Security is on. |
| 0:19 | A quote from the docs as a paper card: "readable and writable by any role" | Supabase's own docs say a table without it is readable and writable by anyone with access. |
| 0:25 | The customers table spills out (paper), a stamp | Meaning, someone with that public key could read, or change, your customer list. |
| 0:30 | Supabase table list, each row **RLS enabled** (Example) | Open Supabase, go to your tables, and check that every one says RLS enabled. |
| 0:35 | Claude writes the rules (prompt card) | Then ask Claude to write the rules for who can see what. |
| 0:38 | **Send this to someone who just built an app** | Send this to someone who just vibe-coded their first app. |

- **VO for ElevenLabs:** Vibe-coded an app with a login? Check one switch tonight. See, tools like Lovable and Bolt can connect your app to a Supabase database. The app talks to it straight from the browser, using a public key anyone can find in the page code. That's fine, but only if a setting called Row Level Security is on. Supabase's own docs say a table without it is readable and writable by anyone with access. Meaning, someone with that public key could read, or change, your customer list. Open Supabase, go to your tables, and check that every one says RLS enabled. Then ask Claude to write the rules for who can see what. Send this to someone who just vibe-coded their first app.
- **Caption hook:** "One switch between your customer list and everyone."
- **Keywords:** #vibecoding #supabase #lovable #appsecurity #nocode
- **Thumbnail text:** CHECK THIS SWITCH
- **CTA:** send it on (reach). No resource.

---

## 03 · PASTE THIS INTO CLAUDE (pre-launch check)

- **Style:** Punchy
- **Hook strategy:** Curiosity Gap

**Hook variations:**
- A: "Before you publish an AI-built website, paste this into Claude." **← winner**
- B: "One Claude prompt catches the launch mistakes your AI builder makes."

**Script:**

| Time | Visual | Audio |
|---|---|---|
| 0:00 | Text: **PASTE THIS INTO CLAUDE** · a prompt card on paper | Before you publish an AI-built website, paste this into Claude. |
| 0:04 | View page source → Ctrl+A → Ctrl+C (paper keys) | Open your page, choose View page source, copy all of it, and paste it in with one line: check this page for launch problems. |
| 0:11 | Code under a magnifying glass (Krea) | See, Claude can read the raw code your visitors never look at. |
| 0:15 | A list of 5 cards, each popping in | Ask it to check five things. A noindex tag. Missing link preview tags. A contact form that doesn't send anywhere. Images without alt text. And text that only shows up through JavaScript. |
| 0:29 | Stamp **CAUGHT** | Meaning, the usual launch mistakes get caught before a customer finds them. |
| 0:33 | **Comment AUDIT** | Comment AUDIT and I'll send you the full prompt. |

- **VO for ElevenLabs:** Before you publish an AI-built website, paste this into Claude. Open your page, choose View page source, copy all of it, and paste it in with one line: check this page for launch problems. See, Claude can read the raw code your visitors never look at. Ask it to check five things. A noindex tag. Missing link preview tags. A contact form that doesn't send anywhere. Images without alt text. And text that only shows up through JavaScript. Meaning, the usual launch mistakes get caught before a customer finds them. Comment AUDIT and I'll send you the full prompt.
- **Caption hook:** "Your AI builder won't check this. Claude will."
- **Keywords:** #claudeai #vibecoding #websitetips #aitools #smallbusiness
- **Thumbnail text:** PASTE THIS INTO CLAUDE
- **Resource:** "Pre-launch check - Claude prompt" (the full prompt with the 5 checks + what to do with each result)

---

## Anti-slop check

- No three-word loops and no question-answer pairs. The hook questions ("Built your website with AI?") are real questions to the viewer, followed by an action.
- No hype adjectives and no "let's dive in".
- The connectors "See" and "Meaning" are used.
- Each script explains a mechanism and has one fix.
- Every claim has a source (Vercel 2024, Supabase docs). Everything else is a check the viewer can do themselves.
