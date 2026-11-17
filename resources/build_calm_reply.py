#!/usr/bin/env python3
"""'Calm reply to an angry review: the prompt + 3 examples' (lead magnet for calm-reply, CTA: Comment CALM).
The reviews and replies are invented examples and are labelled as such. Reuses the CSS of build_pdfs.py.
Then: node topdf.cjs calm-reply.html "Calm reply to an angry review - prompt and 3 examples.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
PROMPT = ('Write a calm reply to this review. Thank them, say sorry for how they felt, give one fact, and offer to fix it '
          'by phone. Under 50 words, no arguing.\n\nReview: [paste the review]\nFact: [one thing that is true, e.g. what time the car was ready]\n'
          'My name and number: [name], [phone]')
EX = [
 ('Car service · the wait', '1 star: Waited 2 hours and the car still wasn\'t ready. Never again.',
  'Thanks for telling us, Emir. Sorry the wait felt long. Your car was ready at 16:40, later than we promised. Call me on [phone] and I\'ll make it right. Adnan'),
 ('Restaurant · cold food', '2 stars: The food came cold and nobody came to ask if everything was OK.',
  'Thank you for the honest review, Lejla, and sorry your dinner wasn\'t what it should be. Friday was our busiest night and we let it slip. Call me on [phone], dinner for two is on us. Mirza'),
 ('Hair salon · the colour', '1 star: Asked for light brown, got almost orange. Very disappointed.',
  'Thank you for letting us know, Ana, and sorry you left unhappy. Copper tones can show up warmer than planned on lighter hair. Call me on [phone] and we\'ll correct it free of charge. Selma'),
]
RULES = [('Wait until the morning.', 'Reply when you are calm, not when you are angry. A few hours do not change much; a rude reply stays online.'),
         ('One fact, no arguing.', 'One true sentence is enough. A list of everything they got wrong reads as a fight.'),
         ('Move it to the phone.', 'Offer a call. The details belong in a private conversation, not under the review.'),
         ('Change one word so it sounds like you.', 'Read the reply out loud. If it does not sound like you, change it.'),
         ('Never share private details.', 'No health, money or personal details in a public reply, even if the customer wrote them.'),
         ('Write the offer you can keep.', 'Only promise a refund, a redo or a free service if you will really give it.')]
def ex(title, review, reply):
    return (f'<div class="tpl" style="padding:3mm 5mm;margin-bottom:3mm"><div class="cat">Example · {E(title)}</div>'
            f'<div class="why" style="margin:1.5mm 0 1.5mm;font-size:9.6pt">{E(review)}</div>'
            f'<div class="msg" style="font-size:9.8pt;padding:2.4mm 3.5mm">{E(reply)}</div></div>')
items = ''.join(f'<div class="item" style="padding:2.2mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in RULES)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Calm reply to an angry review</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Claude at work · prompt card</div><h1 style="font-size:26pt">Calm reply to<br><em>an angry review.</em></h1>
<p class="lead" style="margin-bottom:4mm">Paste the review into Claude with the prompt below. Read the reply once, change one word so it sounds like you, and post it in the morning.</p>
<div class="tpl" style="padding:3.2mm 5mm;margin-bottom:4mm"><div class="cat">The prompt (copy this)</div><div class="msg" style="font-size:10pt;padding:2.6mm 3.5mm;margin-top:1.5mm;white-space:pre-wrap"><i>{E(PROMPT)}</i></div></div>
<div class="kick" style="margin-top:3mm">3 examples (invented reviews)</div>{''.join(ex(*e) for e in EX[:2])}
{foot(1, 2, 'Calm reply to an angry review')}</div>
<div class="page" style="padding-top:16mm">{ex(*EX[2])}<div class="kick" style="margin-top:6mm">Before you post</div>{items}
{foot(2, 2, 'Calm reply to an angry review')}</div></body></html>'''
(HERE / 'calm-reply.html').write_text(doc); print('html written')
