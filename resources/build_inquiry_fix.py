#!/usr/bin/env python3
"""'The inquiry fix list' PDF (lead magnet for zone-leave-2, "Why customers leave your website" ep. 2, CTA: Comment BOOK).
Reuses the CSS of build_pdfs.py. Then: node topdf.cjs inquiry-fix.html "The inquiry fix list.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape

THREE = [
 ('5 min', 'Show that it worked',
  'After Send, show a message on the page and send the customer an automatic copy. Without it, people can\'t tell if their message arrived, so they ask someone else too.',
  'Example: "Thanks, we got it. We\'ll reply today. A copy is on its way to your email." Then send your own form from your phone and check both.'),
 ('10 min', 'One inbox someone checks',
  'Form emails, WhatsApp, Instagram messages and calls should land where one named person looks every day. An old Gmail or a shared info@ that nobody owns is where inquiries wait.',
  'List every channel and who answers it. Forward form emails to that person, turn on phone notifications, and check the spam folder once.'),
 ('1 min a reply', 'Offer one time and ask for a yes',
  'Answer the exact question, offer one specific time, and end with a question they can answer with one word.',
  'Template: "Hi [Name], yes, we can do [service] on [day] at [time]. Should I book it?" Not: "Let us know when works for you."'),
]
MORE = [
 ('Set a reply rule and say it out loud', 'For example: every inquiry answered the same working day. Put it in your confirmation message so the customer knows when to expect you.'),
 ('Turn on WhatsApp Business away and greeting messages', 'People who write after hours get an instant answer with your opening hours and when you\'ll reply.'),
 ('Follow up once, the next day', 'No answer from them? One short message, then stop.'),
 ('Ask "How did you find us?"', 'A dropdown on the form (Instagram, Google, Flyer, A friend) shows which channel brings inquiries.'),
 ('Send yourself an inquiry every month', 'Did the confirmation show, did the copy arrive, and did someone answer? Forms break quietly.'),
]
TPL = [
 ('Price is fixed', 'Hi [Name], [service] is [price], including [what\'s included]. I have [day] at [time] free. Should I book it?'),
 ('Price depends', 'Hi [Name], it\'s usually [low] to [high], depending on [what it depends on]. Send me [one detail or a photo] and I\'ll give you the exact price today. Can you send it?'),
 ('You\'re fully booked', 'Hi [Name], this week is full, but I have [day] at [time] next week. Should I hold it for you?'),
 ('Next-day follow-up', 'Hi [Name], just checking: do you still want [day] at [time]? I can hold it until [time] today.'),
]

def big(t, title, why, how):
    return (f'<div class="item"><div class="cb"></div><div><div class="it"><span class="num">{E(t)}</span>{E(title)}</div>'
            f'<div class="why">{E(why)}</div><div class="check"><span>HOW</span>{E(how)}</div></div></div>')
more = ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in MORE)
tpl = ''.join(f'<div style="margin-bottom:3mm"><div class="kick" style="color:#8A8A94;font-size:8pt">{E(a)}</div><div class="msg" style="font-size:10pt;padding:2.6mm 4mm;margin-top:1mm">{E(b)}</div></div>' for a, b in TPL)

doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>The inquiry fix list</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">The inquiry fix list</div><h1>Stop losing people<br><em>after they hit send.</em></h1>
<p class="lead">In the video, he found you, asked, and still booked someone else. Three things lost him: he couldn't tell his message arrived, it landed where nobody looked, and the reply made him do the work. Fix these three first.</p>
{''.join(big(*x) for x in THREE)}
<div class="tip"><b>Then time yourself.</b> Send yourself an inquiry at 10:00 and write down when the answer goes out. That gap is what your customer feels.</div>
{foot(1, 2, 'The inquiry fix list')}</div>
<div class="page" style="padding-top:16mm"><div class="kick">When you have another 15 minutes</div><h1 style="font-size:20pt;margin-bottom:2mm">Five more quick wins</h1>{more}
<div class="kick" style="margin-top:6mm">Copy and paste</div><h1 style="font-size:16pt;margin:1.5mm 0 3mm">Four replies that end with a yes</h1>{tpl}
{foot(2, 2, 'The inquiry fix list')}</div></body></html>'''
(HERE / 'inquiry-fix.html').write_text(doc); print('html written')
