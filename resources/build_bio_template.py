#!/usr/bin/env python3
"""'Your Instagram bio in 4 lines: template + 10 examples' (lead magnet for insta-bio, CTA: Comment BIO).
The 10 bios are invented examples and are labelled as such. Reuses the CSS of build_pdfs.py.
Then: node topdf.cjs bio-template.html "Instagram bio in 4 lines - template and 10 examples.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
LINES = [('1 · Who you help', 'What you do, for whom. Plain words a customer would use.', 'Car service for busy people'),
         ('2 · Where', 'Your town or the areas you serve. People look for someone near them.', 'Sarajevo and Ilidža'),
         ('3 · One proof', 'One thing that is true and easy to check: years, a guarantee, a number of reviews.', 'Family garage since 2009'),
         ('4 · One action', 'What to do now. Then point the link straight to that action.', 'Book a time below ↓')]
EX = [('Car service', 'Car service for busy people\nSarajevo and Ilidža\nFamily garage since 2009\nBook a time below ↓', 'link → booking page'),
      ('Dentist', 'Dental check-ups for the whole family\nTuzla, centre\nEvening hours until 20:00\nBook your check-up below ↓', 'link → online booking'),
      ('Hair salon', 'Colour and cuts for curly hair\nMostar\nFree 10-minute consultation\nPick a time below ↓', 'link → booking page'),
      ('Physiotherapist', 'Back and neck pain, without pills\nBanja Luka\nFirst session: a 45-minute assessment\nBook a session below ↓', 'link → booking page'),
      ('Restaurant', 'Bosnian home cooking, lunch every day\nZenica, near the old town\nMenu changes daily, posted at 11:00\nReserve a table below ↓', 'link → reservations'),
      ('Plumber', 'Leaks, boilers and bathrooms\nSarajevo, all municipalities\nWritten price before we start\nTap to call ↓', 'link → call / WhatsApp'),
      ('Accountant', 'Bookkeeping for small companies and freelancers\nOnline, all of BiH\nFixed monthly price\nAsk for a quote below ↓', 'link → quote form'),
      ('Photographer', 'Wedding photos that look like you\nHerzegovina and Dalmatia\nFull gallery in 3 weeks\nCheck free dates below ↓', 'link → calendar'),
      ('Driving school', 'Driving lessons for nervous beginners\nSarajevo, Novi Grad\nCars with dual controls\nSign up below ↓', 'link → sign-up form'),
      ('Bakery', 'Sourdough bread, baked every morning\nBihać\nFresh at 7:00, sold out by noon\nOrder for tomorrow below ↓', 'link → order form')]
CHECK = [('One link, one action.', 'The link goes to the action in line 4 (booking, call, order), not to your homepage.'),
         ('No slogans.', '"Quality, passion, trust" tells the visitor nothing. Say what you do.'),
         ('Proof you can back up.', 'Only write what is true. If a customer checks it, it should hold.'),
         ('Read it on a phone.', 'Each line fits on one line on a small screen.')]
def line(t, why, ex):
    return (f'<div class="item" style="padding:2.2mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(t)}</div>'
            f'<div class="why">{E(why)} <i>Example: {E(ex)}</i></div></div></div>')
def bio(name, body, link):
    return (f'<div class="tpl" style="padding:2.6mm 4.5mm;margin-bottom:2.6mm;break-inside:avoid"><div class="cat">Example · {E(name)}</div>'
            f'<div class="msg" style="font-size:9.6pt;padding:2.2mm 3.4mm;margin-top:1.2mm;white-space:pre-wrap">{E(body)}</div>'
            f'<div class="why" style="margin-top:1mm;font-size:8.6pt">{E(link)}</div></div>')
items = ''.join(f'<div class="item" style="padding:2.2mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in CHECK)
grid = lambda xs: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 4mm">' + ''.join(bio(*x) for x in xs) + '</div>'
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Instagram bio in 4 lines</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Small business · template</div><h1 style="font-size:26pt">Your Instagram bio<br><em>in 4 lines.</em></h1>
<p class="lead" style="margin-bottom:3mm">Who you help, where, one proof, one action. Then one link that goes straight to that action.</p>
{''.join(line(*l) for l in LINES)}
<div class="kick" style="margin-top:5mm">Before you save it</div>{items}
{foot(1, 2, 'Instagram bio in 4 lines')}</div>
<div class="page" style="padding-top:14mm"><div class="kick">10 examples (invented businesses)</div>{grid(EX)}
{foot(2, 2, 'Instagram bio in 4 lines')}</div></body></html>'''
(HERE / 'bio-template.html').write_text(doc); print('html written')
