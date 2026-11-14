#!/usr/bin/env python3
"""'The online booking checklist' PDF (lead magnet for zone-leave-3, "Why customers leave your website" ep. 3, CTA: Comment NIGHT).
Reuses the CSS of build_pdfs.py. Then: node topdf.cjs booking-checklist.html "The online booking checklist.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape

THREE = [
 ('10 min', 'One "Book a time" button on top',
  'Put it on the first screen and in the menu, so it is on every page. Use words that say what happens: "Book a time", not "Contact us".',
  'Open your site on your phone at night. Can you start a booking with one tap?'),
 ('20 min', 'Show real free slots',
  'Let people pick a day and time that is actually free, instead of sending a request and waiting for you. Set your working hours, how long each service takes and a short break between jobs.',
  'If a slot shows as free, you must be able to take it. Block holidays and days off in the calendar.'),
 ('10 min', 'Confirm right away, remind the day before',
  'Show "Booked" on the screen and send a confirmation by email or SMS with the date, time, address and a link to change it. Send a reminder the day before.',
  'Book a test slot yourself. Did the confirmation arrive within a minute? Did the reminder arrive?'),
]
MORE = [
 ('Ask only what you need', 'Name, phone, service. Anything else can be optional.'),
 ('Show what the slot is for', 'Next to each service: how long it takes and the price or "from" price, only if you can stand behind it.'),
 ('Let people change or cancel with the link', 'A change they can make themselves is better than a no-show.'),
 ('Keep your phone number too', 'Some people still want to call during the day.'),
 ('Use the same booking link everywhere', 'Your Instagram bio, Google Business Profile and WhatsApp Business profile.'),
 ('Test it at 11 p.m. once a month', 'Book, change, cancel. Fix whatever gets in the way.'),
]

def big(t, title, why, how):
    return (f'<div class="item"><div class="cb"></div><div><div class="it"><span class="num">{E(t)}</span>{E(title)}</div>'
            f'<div class="why">{E(why)}</div><div class="check"><span>CHECK</span>{E(how)}</div></div></div>')
more = ''.join(f'<div class="item" style="padding:2.8mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in MORE)

doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>The online booking checklist</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">The online booking checklist</div><h1>Your website closes at 4.<br><em>Your bookings don't have to.</em></h1>
<p class="lead">In the video, he wanted to book at 11 p.m. The website said "call us, Monday to Friday, 8 to 4". By morning he had forgotten, and two days later he booked a shop that let him do it at night. These three fixes let a customer book at any hour, in a few taps.</p>
{''.join(big(*x) for x in THREE)}
<div class="tip"><b>Then watch the clock.</b> For the first month, note the time of every online booking. The ones outside your working hours are the bookings a "call us" page could not take.</div>
{foot(1, 2, 'The online booking checklist')}</div>
<div class="page" style="padding-top:16mm"><div class="kick">When you have another 15 minutes</div><h1 style="font-size:20pt;margin-bottom:2mm">Six more quick wins</h1>{more}
{foot(2, 2, 'The online booking checklist')}</div></body></html>'''
(HERE / 'booking-checklist.html').write_text(doc); print('html written')
