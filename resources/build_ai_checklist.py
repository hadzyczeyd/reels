#!/usr/bin/env python3
"""'Get recommended by AI' checklist PDF (lead magnet for the zone-ai reel). Reuses the CSS of build_pdfs.py."""
import html, re
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text()
ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns)   # FONTS, ZMARK, CSS, foot()
CSS, foot = ns['CSS'], ns['foot']
ITEMS = [
 ('A clear page for every offer', 'One page per product. The headline says the outcome, then who it is for (and who it is not for), what is included, the price and how long it takes. AI repeats what it can read clearly.', 'Show the page to a stranger for 10 seconds. Can they say what it is and who it is for?'),
 ('Reviews that mention the result', 'Ask buyers a specific question: "What could you do after the course that you could not before?" Publish those answers on your page with names, and collect them on at least one platform people trust in your niche.', 'Do at least three of your reviews name a concrete result?'),
 ('Other people talking about you', 'Podcast guest spots, guest articles, YouTube reviews or collaborations, "best courses for…" lists, honest answers in Reddit threads and forums (help, don\'t spam). AI trusts what others say about you more than your own page.', 'Search "[your product] review". Does anything show up that you didn\'t write?'),
 ('Structured data', 'Add Course or Product schema to the offer page: name, description, price and currency, duration, and rating only from real reviews. Add Organization schema with links to your social profiles.', 'Paste your URL into Google\'s Rich Results Test. Does it find your course?'),
 ('An FAQ with the questions people ask AI', 'Collect real questions from DMs, emails and sales calls. Answer each in plain sentences, with the first sentence answering directly. Mark it up as FAQPage schema.', 'At least eight real questions, each answered in the first sentence.'),
 ('The same story everywhere', 'Same product name, one-line description and price on your site, socials and every platform you sell on. Mixed signals make AI less sure about you.', 'Compare your bio, site headline and sales page. Do they say the same thing?'),
 ('Let AI read your site', 'Check that robots.txt doesn\'t block AI crawlers (GPTBot, ClaudeBot, PerplexityBot) unless you want that, and that your sales copy is real text on the page, not hidden in images or behind a login.', 'Open yoursite.com/robots.txt and look for "Disallow" lines.'),
]
TEST = ['What\'s the best online course for [your topic]?', 'Is [your product name] worth it?', 'What\'s a good [topic] course for complete beginners?', 'Who teaches [topic] for [your audience]?', '[Your product] vs [competitor]: which is better?']
def item(i, t, why, chk):
    return f'<div class="item"><div class="cb"></div><div><div class="it"><span class="num">{i:02d}</span>{html.escape(t)}</div><div class="why">{html.escape(why)}</div><div class="check"><span>CHECK</span>{html.escape(chk)}</div></div></div>'
p1 = ''.join(item(i + 1, *c) for i, c in enumerate(ITEMS[:4]))
p2 = ''.join(item(i + 5, *c) for i, c in enumerate(ITEMS[4:]))
tests = ''.join(f'<div style="font-size:10.4pt;padding:2mm 0;border-bottom:1px solid #EFEFF3"><span class="num">{i + 1:02d}</span>{html.escape(q)}</div>' for i, q in enumerate(TEST))
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Get recommended by AI</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">The checklist</div><h1>Get your course<br><em>recommended by AI.</em></h1>
<p class="lead">When people ask ChatGPT, Gemini, Claude or Perplexity what to buy, the answer comes from what these tools can read and trust about you. Tick what's done, fix what isn't.</p>
{p1}{foot(1, 2, 'Get recommended by AI')}</div>
<div class="page" style="padding-top:16mm">{p2}
<div class="tip" style="margin-top:5mm"><b>Test what AI says about you, once a month.</b> Ask these in ChatGPT, Gemini, Claude and Perplexity, in a fresh chat each time. Note whether you appear, who appears instead, and which sources they cite. Those sources are where you need to be mentioned next.
<div style="margin-top:3mm">{tests}</div></div>
{foot(2, 2, 'Get recommended by AI')}</div></body></html>'''
(HERE / 'ai-checklist.html').write_text(doc)
print('html written')
