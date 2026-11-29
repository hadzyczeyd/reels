#!/usr/bin/env python3
"""'Contact form spam test' PDF (lead magnet for v4/03-spam, CTA: Comment SPAM).
Facts: Wikipedia "DMARC" (extends SPF and DKIM; tells receivers what to do when checks fail: e.g. reject or quarantine).
Then: node topdf.cjs spam-test.html "Contact form spam test.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
STEPS = [('1 min', 'Send yourself an inquiry', 'Fill out your own contact form like a customer would. Use a name you will recognise, for example "TEST 1".', 'Note the time you pressed send.'),
         ('1 min', 'Look in three places', 'Check your inbox, your spam folder and, in Gmail, the Promotions and Updates tabs.', 'Did it arrive within two minutes? Where?'),
         ('30 s', 'Read the verdict', 'In Gmail, open the message, press the three dots and choose "Show original". It lists SPF, DKIM and DMARC with PASS or FAIL.', 'Any FAIL, or a message in spam, means the setup needs a look.')]
ASK = [('Which server sends our form emails?', 'The website itself, or our email provider?'),
       ('Is that server in our SPF record?', 'SPF lists the servers allowed to send for our domain.'),
       ('Are form emails signed with DKIM for our domain?', 'DKIM is the signature receivers check.'),
       ('What does our DMARC record say?', 'It tells receivers what to do when SPF and DKIM fail: nothing, quarantine (spam) or reject.')]
def big(t, title, why, how):
    return (f'<div class="item"><div class="cb"></div><div><div class="it"><span class="num">{E(t)}</span>{E(title)}</div>'
            f'<div class="why">{E(why)}</div><div class="check"><span>CHECK</span>{E(how)}</div></div></div>')
ask = ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in ASK)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Contact form spam test</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Contact form spam test · 2 minutes</div><h1>"Message sent" doesn't mean<br><em>you got it.</em></h1>
<p class="lead">Many websites send form messages from the web server, with your business address in the From line. Receiving mail servers check that against your SPF and DKIM records, and your DMARC record tells them what to do when the checks fail. Run this test tonight.</p>
{''.join(big(*x) for x in STEPS)}
<div class="kick" style="margin-top:6mm">If it failed: 4 questions for whoever built your site</div>
{ask}
<div class="tip"><b>Run it again after any change</b> to your website, your hosting or your email provider.</div>
{foot(1, 1, 'Contact form spam test')}</div></body></html>'''
(HERE / 'spam-test.html').write_text(doc); print('spam-test.html')
