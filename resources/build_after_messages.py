#!/usr/bin/env python3
"""'3 messages to send after every job' (lead magnet for after-job, CTA: Comment AFTER).
Templates only, no statistics. Reuses the CSS of build_pdfs.py.
Then: node topdf.cjs after-messages.html "3 messages to send after every job.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
MSGS = [
 ('1 · The same day', 'Thank them and keep the door open.',
  'Hi [name], thanks for coming in today. Any questions about the work, just reply here. [Your name], [business]',
  ['Hi [name], thanks for choosing us today. If anything feels off with the [job], reply here and we will look at it.',
   'Thanks for today, [name]. Here is what we did: [one line]. Questions? Just reply.']),
 ('2 · Two days later', 'Ask for the review once, with the link in the message.',
  "Hi [name], if you're happy with the result, a short review would help us a lot. Here's the link: [review link]",
  ['Hi [name], how is the [job] holding up? If you are happy with it, two lines on Google would help us a lot: [review link]',
   'Hi [name], one small favour: if you liked the work, could you leave a short review? [review link] Thank you!']),
 ('3 · Before they need you again', 'Remind them when it is useful for them, not for you.',
  "Hi [name], it's been [6 months] since your last [service]. Want me to save you a time?",
  ['Hi [name], your [service] is due around [month]. We have free times on [day] and [day]. Want one?',
   'Hi [name], it is almost [season]. Good moment for a [service] before the rush. Shall I book you in?']),
]
TIPS = [('Use their name and the actual job.', 'A message that mentions the [job] reads like a person wrote it, not a system.'),
        ('Send from the number they already know.', 'The same number they called or messaged before, so the message is not ignored as spam.'),
        ('Put the review link in the message.', 'One tap, no searching. Use the short "ask for reviews" link from your Google Business Profile.'),
        ('Ask for a review once.', 'One polite ask. No reminder if they do not leave one.'),
        ('Set the third message when they leave.', 'Put a reminder in your calendar the day of the job, with their name and the date to send it.'),
        ('Ask before you message.', 'Only send these to customers who gave you their number for this and are happy to hear from you.')]
def tpl(title, body):
    return (f'<div class="tpl" style="padding:3mm 5mm;margin-bottom:2.6mm"><div class="cat">{E(title)}</div>'
            f'<div class="msg" style="font-size:9.8pt;padding:2.4mm 3.5mm;margin-top:1.4mm">{E(body)}</div></div>')
def block(head, why, main, alts):
    return (f'<div class="kick" style="margin-top:4mm">{E(head)}</div><p class="lead" style="margin:1mm 0 2mm">{E(why)}</p>'
            + tpl('Copy this', main) + ''.join(tpl(f'Or this', a) for a in alts))
items = ''.join(f'<div class="item" style="padding:2.2mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in TIPS)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>3 messages to send after every job</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Small business · templates</div><h1 style="font-size:26pt">3 messages to send<br><em>after every job.</em></h1>
<p class="lead" style="margin-bottom:3mm">A thank-you the same day, a review request two days later, and a reminder before they need you again. Fill in the [brackets] and save them in your phone's text replacements or notes.</p>
{block(*MSGS[0])}{block(*MSGS[1])}
{foot(1, 2, '3 messages to send after every job')}</div>
<div class="page" style="padding-top:16mm">{block(*MSGS[2])}<div class="kick" style="margin-top:6mm">Make them work</div>{items}
{foot(2, 2, '3 messages to send after every job')}</div></body></html>'''
(HERE / 'after-messages.html').write_text(doc); print('html written')
