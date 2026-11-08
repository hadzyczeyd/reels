#!/usr/bin/env python3
"""'The 10-minute fix list' PDF (lead magnet for the zone-leave reel). Reuses the CSS of build_pdfs.py."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
TEN = [
 ('3 min', 'Rewrite your first line', 'Say what you do, where, and for whom. Not a slogan. "Quality you can trust" tells a visitor nothing.', 'Template: [What you do] in [city]. [What they get]. Example: "Car service in Sarajevo. Fixed price before we start."'),
 ('3 min', 'One button on the first screen', 'Pick the one thing you want visitors to do and put it right under the first line, big and in your brand colour.', 'Use what they get: "Book a time", "Get a quote", "Call now". Never "Submit" or "Learn more".'),
 ('2 min', 'Make your number tappable at the top', 'On a phone, a number people have to copy is a number nobody calls. Put it in the header as a tap-to-call link.', 'Check: open your site on your phone, tap the number. Does it start a call?'),
 ('2 min', 'Shrink your biggest image', 'The hero photo is usually the heaviest thing on the page and the main reason it loads slowly on a phone.', 'Run it through a free compressor (Squoosh or TinyPNG) and upload the smaller version. Then test the page on Google PageSpeed Insights.'),
]
MORE = [
 ('Add WhatsApp next to the button', 'Some people would rather text than fill in a form.'),
 ('Show one real proof near the top', 'A short review or your Google rating, only if it is real.'),
 ('Cut the contact form to 3 fields', 'Name, phone or email, message. Ask the rest later.'),
 ('Remove pop-ups and sliders on mobile', 'They cover the one thing people came for.'),
 ('Show a price, or "from €X"', 'People who know the range are more likely to ask.'),
 ('Do the one-thumb test', 'Open your site on your phone and try to book using one thumb. Fix whatever stops you.'),
]
def big(t, title, why, how):
    return f'<div class="item"><div class="cb"></div><div><div class="it"><span class="num">{t}</span>{html.escape(title)}</div><div class="why">{html.escape(why)}</div><div class="check"><span>HOW</span>{html.escape(how)}</div></div></div>'
more = ''.join(f'<div class="item" style="padding:3mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{html.escape(a)}</div><div class="why">{html.escape(b)}</div></div></div>' for a, b in MORE)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>The 10-minute fix list</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">The fix list</div><h1>Stop losing visitors<br><em>in 10 minutes.</em></h1>
<p class="lead">Three things send visitors away fast: they can't tell what you do, the page is slow on their phone, and there's no obvious next step. These four fixes take about ten minutes together and handle all three.</p>
{''.join(big(*x) for x in TEN)}{foot(1, 2, 'The 10-minute fix list')}</div>
<div class="page" style="padding-top:16mm"><div class="kick">When you have another 20 minutes</div><h1 style="font-size:22pt;margin-bottom:3mm">Six more quick wins</h1>{more}
<div class="tip"><b>Then test it like a stranger.</b> Send the link to a friend who doesn't know your business and give them 8 seconds. Ask: what do we do, and what would you tap? If they can answer both, your website is doing its job.</div>
{foot(2, 2, 'The 10-minute fix list')}</div></body></html>'''
(HERE / 'fix-list.html').write_text(doc); print('html written')
