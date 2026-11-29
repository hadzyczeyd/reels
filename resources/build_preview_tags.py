#!/usr/bin/env python3
"""'Link preview tags - copy and paste' PDF (lead magnet for v4/01-preview, CTA: Comment PREVIEW).
Facts: Wikipedia "Open Graph protocol" (core tags og:title, og:type, og:image, og:url; used by messaging apps for link previews).
Then: node topdf.cjs preview-tags.html "Link preview tags - copy and paste.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
TAGS = '''<meta property="og:title" content="Your Business · what you do, where">
<meta property="og:description" content="One sentence a customer would want to read.">
<meta property="og:image" content="https://yourdomain.com/share-image.jpg">
<meta property="og:url" content="https://yourdomain.com/">
<meta property="og:type" content="website">'''
ROWS = [('og:title', 'The bold line on the card. Your business name and what you do.'),
        ('og:description', 'The grey text under it. One plain sentence.'),
        ('og:image', 'The picture. Use a full address that starts with https://, not a short path.'),
        ('og:url', 'The main address of the page.'),
        ('og:type', '"website" for a normal business site.')]
rows = ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt"><span class="num">{E(a)}</span></div><div class="why">{E(b)}</div></div></div>' for a, b in ROWS)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Link preview tags</title><style>{CSS}
pre{{background:#111;color:#f3f3f1;padding:5mm;border-radius:3mm;font:9.6pt/1.55 ui-monospace,Menlo,monospace;white-space:pre-wrap}}</style></head><body>
<div class="page"><div class="kick">Link preview tags · copy and paste</div><h1>Your link has a WhatsApp face.<br><em>These tags decide what it shows.</em></h1>
<p class="lead">When someone pastes your link into WhatsApp or iMessage, the app reads Open Graph tags in the page's head and builds the card from them. If they are missing, the card has nothing to show. Copy the block below into the &lt;head&gt; of your home page and change the text.</p>
<pre>{E(TAGS)}</pre>
{rows}
<div class="tip"><b>Test it.</b> Send your link to yourself on WhatsApp before and after. If your site runs on WordPress, an SEO plugin can fill these tags in for you: look for "social" or "Open Graph" in its settings. Ask whoever built your site if you can't edit the head yourself.</div>
{foot(1, 1, 'Link preview tags')}</div></body></html>'''
(HERE / 'preview-tags.html').write_text(doc); print('preview-tags.html')
