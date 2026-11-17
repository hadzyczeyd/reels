#!/usr/bin/env python3
"""'Price list to website text' prompt card (lead magnet for claude-price, CTA: Comment PRICE).
Prompts only, no feature claims beyond uploading a photo to Claude. Reuses the CSS of build_pdfs.py.
Then: node topdf.cjs price-prompt.html "Price list to website text - prompt card.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
MAIN = ('Turn this price list into a clean table. Then write a short prices section for my website. '
        'Plain words, no hype.')
EXTRA = [
 ('Group it', 'Group the services into 3 to 5 categories, in the order a customer would look for them.'),
 ('"From" prices', 'Where a price depends on the job, write "from" before it and add one short line on what changes the price.'),
 ('What is included', 'Under each price, add what is included in one short line. Only use what is on my list; ask me if something is missing.'),
 ('Instagram version', 'Now make a version for an Instagram post: the 5 most asked services and prices, one per line, no emojis.'),
 ('Another language', 'Now write the same prices section in [language]. Keep the prices and the currency exactly as they are.'),
]
CHECK = [
 ('Compare every price with the photo.', 'Go line by line. A photo can be misread: a 6 can become an 8, a decimal point can go missing.'),
 ('Check the currency and the unit.', 'KM, EUR, per hour, per piece. Make sure each price says what it is for.'),
 ('Delete anything you no longer offer.', 'Old services on a website bring calls you have to turn down.'),
 ('Add the date.', '"Prices valid from [month, year]" stops arguments about an old list.'),
 ('Read it on your phone.', 'One line per service, nothing cut off on a small screen.'),
]
PHOTO = [('Flat and straight', 'Lay the list flat and take the photo from straight above.'),
         ('Good light, no shadow', 'Daylight or a bright room. Your hand and phone should not cast a shadow on the text.'),
         ('The whole list in the frame', 'If the list is long, take one photo per page and upload them together.')]
def tpl(title, body, italic=False):
    b = f'<i>{E(body)}</i>' if italic else E(body)
    return (f'<div class="tpl" style="padding:3.2mm 5mm;margin-bottom:3mm"><div class="cat">{E(title)}</div>'
            f'<div class="msg" style="font-size:10pt;padding:2.6mm 3.5mm;margin-top:1.5mm">{b}</div></div>')
def items(rows):
    return ''.join(f'<div class="item" style="padding:2.2mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in rows)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Price list to website text</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Claude at work · prompt card</div><h1 style="font-size:26pt">Price list to<br><em>website text.</em></h1>
<p class="lead" style="margin-bottom:5mm">Take a photo of your price list, upload it to Claude, and paste the prompt below. You get a clean table and a short prices section you can put on your website. Then check every price before you publish.</p>
{tpl('The prompt (copy this)', MAIN, True)}
<div class="kick" style="margin-top:5mm">Add one of these after the first answer</div>
{''.join(tpl(a, b) for a, b in EXTRA)}
{foot(1, 2, 'Price list to website text')}</div>
<div class="page" style="padding-top:16mm"><div class="kick">Before you publish</div>{items(CHECK)}
<div class="kick" style="margin-top:6mm">How to take the photo</div>{items(PHOTO)}
{foot(2, 2, 'Price list to website text')}</div></body></html>'''
(HERE / 'price-prompt.html').write_text(doc); print('html written')
