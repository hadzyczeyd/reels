#!/usr/bin/env python3
"""Lead magnet for v9/04-icon (CTA ICON): a prompt to replace the default starter favicon.
Sources: vitejs/vite packages/create-vite templates (<link rel="icon" href="/favicon.svg">, checked 2026-12-03);
Google Search Central, "Define a favicon to show in search results".
Then: node topdf.cjs icon-prompt.html "Favicon - replace the starter icon - prompt.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
PRE = 'pre{background:#111;color:#f3f3f1;padding:5mm;border-radius:3mm;font:9.4pt/1.55 ui-monospace,Menlo,monospace;white-space:pre-wrap}'
P = '''Replace the default favicon in this project with my own logo.

1. Find every icon the starter template added (for example favicon.svg, vite.svg, favicon.ico, apple-touch-icon) and every <link rel="icon"> in index.html or the layout file.
2. Use my logo file [attach it or give the path]. Make it square. Create an SVG version if possible, plus a PNG of 96x96 or larger (a multiple of 48, for example 96x96 or 192x192) and a 180x180 apple-touch-icon.
3. Put one <link rel="icon"> on the home page that points to the new icon, with a stable URL that won't change on every build.
4. Delete the old starter icons so they can't be served by mistake.
5. Tell me which files you changed.'''
doc = (f'<!doctype html><html><head><meta charset="utf-8"><title>Replace the starter favicon</title><style>{CSS}{PRE}</style></head><body><div class="page">'
       '<div class="kick">AI-built website · favicon prompt</div><h1>Replace the starter icon<br><em>with your own logo.</em></h1>'
       '<p class="lead">Paste this into your AI builder (Lovable, Bolt, Cursor, Claude Code) together with your logo.</p>'
       f'<pre>{E(P)}</pre>'
       + ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in [
         ('Check the tab', 'Open your site in a new tab. You should see your logo, not a lightning bolt or the builder\'s logo.'),
         ('Google follows later', 'Google picks up a new favicon when it crawls your home page again. That can take a few days or longer, and Google does not guarantee it will show one.'),
         ('Keep it simple', 'Very small icons are hard to read. A bold symbol or one or two letters works better than a full logo with text.')]) +
       '<div class="tip"><b>Source:</b> Google Search Central, "Define a favicon to show in search results". Vite starter templates link to /favicon.svg by default.</div>' + foot(1, 1, 'Replace the starter favicon') + '</div></body></html>')
(HERE / 'icon-prompt.html').write_text(doc); print('ok')
