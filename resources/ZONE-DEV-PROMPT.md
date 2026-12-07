# Prompt for the z-one.dev project

Paste everything below the line into a Claude Code session on the z-one.dev repository.

---

Add a free resources page to z-one.dev that lists the PDFs I give away on Instagram (@tryzone.dev). The PDFs and their list live in my GitHub repo, not in this project. The page must read them from GitHub so that a new PDF shows up on the site without a change here.

**Source of truth**

- Manifest (JSON): `https://raw.githubusercontent.com/hadzyczeyd/reels/ccr-81edca24-hcqeec/resources/manifest.json`
- Shape:
  ```json
  { "updated": "2026-12-07", "source": "...",
    "items": [ { "title": "...", "file": "...pdf", "keyword": "PREVIEW" | null,
                 "description": "..." | null,
                 "url": "https://cdn.jsdelivr.net/gh/hadzyczeyd/reels@<commit>/resources/<file>.pdf" } ] }
  ```
- `url` is a jsDelivr link to the file in the GitHub repo. It is served as `application/pdf`, so it opens in the browser, including Instagram's in-app browser. Link to `url` as given. Do not copy the PDFs into this repo and do not link `raw.githubusercontent.com` for PDFs, because it serves them as a download.
- Put the manifest URL in one constant (or env var) so the branch can be changed in one place later.

**What to build**

1. First look at how this project is built (framework, routing, styling, how other pages fetch data) and follow the same patterns. Don't add a new framework or UI library for this.
2. A page at `/free` (or the closest fit to existing routes) with a short heading, one line saying the files are free, and a card per item: title, description when present, an "Open PDF" link to `url` (`target="_blank" rel="noopener"`). If `keyword` is set, show a small note: "On Instagram: comment KEYWORD".
3. Support a deep link: `/free?k=PREVIEW` (case-insensitive) scrolls to and highlights the matching item, so I can put it in replies and in the bio.
4. Fetch the manifest on the server, not in the browser. Cache it and revalidate about once an hour (ISR or the framework's equivalent). If the fetch fails, render the last good copy, or a short "List unavailable, try again later" message. Never break the page build because GitHub is down.
5. Validate the JSON before rendering: skip items without `title` or `url`, and only accept `url` values that start with `https://cdn.jsdelivr.net/gh/hadzyczeyd/reels@`.
6. Add a link to the page from the footer or the main nav, wherever it fits best in the current design.
7. Basic SEO: page title "Free website checklists and templates | Z-One", a meta description, and Open Graph tags.

**Rules**

- No secrets are needed: everything is public.
- Keep the site's existing look. Mobile first: most visitors come from Instagram.
- No emoji, and no invented numbers or testimonials on the page.
- Show me the page running locally (with a screenshot) before you commit. Then commit and push to a new branch.
