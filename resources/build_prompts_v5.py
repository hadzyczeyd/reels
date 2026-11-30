#!/usr/bin/env python3
"""Two prompt cards for the v5 reels: 'Make AI crawlers see your site - prompt' (CTA HTML) and
'Pre-launch check - Claude prompt' (CTA AUDIT). Source for the crawler claim: Vercel + MERJ, 'The rise of the AI crawler', 17 Dec 2024.
Then: node topdf.cjs prompt-html.html "Make AI crawlers see your site - prompt.pdf"; node topdf.cjs prompt-audit.html "Pre-launch check - Claude prompt.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
PRE = 'pre{background:#111;color:#f3f3f1;padding:5mm;border-radius:3mm;font:9.6pt/1.55 ui-monospace,Menlo,monospace;white-space:pre-wrap}'
def page(title, kick, h1, lead, prompt, rows, tip, label):
    rr = ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in rows)
    return (f'<!doctype html><html><head><meta charset="utf-8"><title>{E(title)}</title><style>{CSS}{PRE}</style></head><body><div class="page">'
            f'<div class="kick">{E(kick)}</div><h1>{h1}</h1><p class="lead">{E(lead)}</p><pre>{E(prompt)}</pre>{rr}<div class="tip">{tip}</div>{foot(1, 1, label)}</div></body></html>')
HTML_PROMPT = '''My website is a JavaScript app: when I open View page source, the page is almost empty (one <div id="root">).
AI crawlers such as the ones behind ChatGPT, Claude and Perplexity don't run JavaScript, so they only see that empty file.

Please make every public page deliver its real content as HTML in the first response:
1. Pre-render each public page to static HTML at build time (static export / prerendering), or use server-side rendering.
2. Keep the design, text and behaviour exactly the same.
3. Put the page title, meta description and Open Graph tags (og:title, og:description, og:image, og:url) into that HTML.
4. Don't change forms, logins or anything behind a login.
When you're done, tell me which pages changed and how to check them with View page source.'''
a = page('Make AI crawlers see your site', 'Make AI crawlers see your site · prompt', 'Your site looks full.<br><em>Make the raw file full too.</em>',
  'A 2024 study by Vercel and MERJ found that the major AI crawlers (OpenAI, Anthropic, Perplexity and others) don\'t render JavaScript, while Google\'s crawler does. Paste this into your AI builder (Lovable, Bolt, Cursor, v0) or into Claude together with your project.',
  HTML_PROMPT,
  [('Check before', 'Open your page, right-click, View page source, press Ctrl+F and search for your main headline. Not there? The content is JavaScript-only.'),
   ('Check after', 'Same search. Your headline, your text and your "Book" or "Contact" link should now be in the source.'),
   ('If your tool can\'t do it', 'Ask about moving the public pages to a framework that renders on the server or at build time, such as Next.js or Astro.')],
  '<b>Only the public pages need this.</b> Dashboards and pages behind a login can stay as they are.', 'AI crawler prompt')
(HERE / 'prompt-html.html').write_text(a)
AUDIT = '''You are checking my website before launch. Below is the full page source (View page source).
Check it and answer in a table with three columns: Check, PASS or FIX, and the exact line to add or change.

1. noindex: is there a robots meta tag with "noindex"? It must not be there on a page I want found.
2. Link preview: are og:title, og:description, og:image and og:url present, and is og:image a full https:// address?
3. Contact form: does the form send to a real endpoint or service, or does it only show a success message?
4. Images: does every <img> have a short, useful alt text?
5. JavaScript-only content: is my main text in the source, or is the body almost empty (for example one <div id="root">)?
Also check: <title>, meta description, <html lang="...">, and the mobile viewport meta tag.

Explain each FIX in one plain sentence for a business owner, then give the code.

[paste the page source here]'''
b = page('Pre-launch check - Claude prompt', 'Pre-launch check · Claude prompt', 'Paste this into Claude<br><em>before you publish.</em>',
  'Claude can read the raw code your visitors never see. Open your page, choose View page source, select all, copy, and paste it under this prompt.',
  AUDIT,
  [('Do it per page', 'Run it on the home page, the contact page and your most important service page.'),
   ('Test the form for real', 'Claude can see where the form sends. Then send yourself a test inquiry and check the inbox and the spam folder.'),
   ('Run it again after changes', 'Every time your AI builder rewrites the site, the tags can change.')],
  '<b>Tip:</b> in a Claude Project, save this prompt in the project instructions, so you only paste the source next time.', 'Claude pre-launch check')
(HERE / 'prompt-audit.html').write_text(b); print('ok')
