#!/usr/bin/env python3
"""Builds the two PDF lead magnets (HTML -> PDF with Chromium): checklist + reply templates."""
from pathlib import Path
import html
HERE = Path(__file__).resolve().parent
FONTS = (HERE.parent / 'zone-default/fonts.css').read_text()
ZMARK = '<svg width="26" height="25" viewBox="175 188 649 622"><polygon fill="#FF4FA3" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#FF4FA3" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>'
CSS = FONTS + '''
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Geist, sans-serif; color: #111114; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; padding: 18mm 18mm 16mm; position: relative; page-break-after: always; overflow: hidden; background: #fff; }
.page:last-child { page-break-after: auto; }
.kick { font-family: 'Geist Mono', monospace; font-size: 9pt; letter-spacing: .1em; text-transform: uppercase; color: #FF4FA3; }
h1 { font-size: 30pt; line-height: 1.05; letter-spacing: -0.035em; margin: 3mm 0 4mm; font-weight: 600; }
h1 em { font-style: normal; background: rgba(255,79,163,.22); border-radius: 4px; padding: 0 4px; }
.lead { font-size: 11.5pt; line-height: 1.5; color: #4A4A52; max-width: 150mm; margin: 0 0 8mm; }
.foot { position: absolute; left: 18mm; right: 18mm; bottom: 11mm; display: flex; justify-content: space-between; align-items: center; font-size: 8.5pt; color: #8A8A94; border-top: 1px solid #E7E7EC; padding-top: 4mm; }
.foot b { display: flex; align-items: center; gap: 6px; color: #111114; font-weight: 600; font-size: 10pt; }
.item { display: grid; grid-template-columns: 9mm 1fr; gap: 4mm; padding: 4.2mm 0; border-bottom: 1px solid #EFEFF3; }
.cb { width: 6.5mm; height: 6.5mm; border: 1.6px solid #C9C9D1; border-radius: 1.6mm; margin-top: .6mm; }
.num { font-family: 'Geist Mono', monospace; color: #FF4FA3; font-size: 9pt; margin-right: 2mm; }
.it { font-weight: 600; font-size: 13pt; letter-spacing: -0.01em; }
.why { font-size: 10.3pt; line-height: 1.45; color: #4A4A52; margin-top: 1.2mm; }
.check { font-size: 9.5pt; line-height: 1.4; color: #111114; margin-top: 1.5mm; background: #F7F7F8; border-radius: 2mm; padding: 1.6mm 2.6mm; display: inline-block; }
.check span { font-family: 'Geist Mono', monospace; font-size: 8pt; color: #8A8A94; letter-spacing: .06em; margin-right: 2mm; }
.tpl { border: 1px solid #E7E7EC; border-radius: 4mm; padding: 5mm 6mm; margin-bottom: 5mm; }
.tpl .cat { font-family: 'Geist Mono', monospace; font-size: 8.5pt; letter-spacing: .08em; text-transform: uppercase; color: #8A8A94; }
.tpl h3 { margin: 1.2mm 0 1mm; font-size: 14pt; letter-spacing: -0.015em; font-weight: 600; }
.tpl .when { font-size: 9.8pt; color: #4A4A52; margin-bottom: 3mm; }
.msg { background: #F7F7F8; border-left: 3px solid #FF4FA3; border-radius: 0 3mm 3mm 0; padding: 3.5mm 4.5mm; font-size: 10.8pt; line-height: 1.55; white-space: pre-wrap; }
.msg i { font-style: normal; color: #C21F6E; font-weight: 500; }
.parts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin: 2mm 0 7mm; }
.part { background: #F7F7F8; border-radius: 3mm; padding: 4.5mm; }
.part .n { width: 8mm; height: 8mm; border-radius: 2mm; background: #FF4FA3; color: #fff; font-weight: 600; display: flex; align-items: center; justify-content: center; font-size: 11pt; }
.part h4 { margin: 3mm 0 1mm; font-size: 12.5pt; letter-spacing: -.01em; }
.part p { margin: 0; font-size: 9.8pt; line-height: 1.45; color: #4A4A52; }
.ba { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
.ba .lab { font-family: 'Geist Mono', monospace; font-size: 8.5pt; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 2mm; }
.tip { font-size: 9.8pt; line-height: 1.5; color: #4A4A52; background: #FFF1F7; border-radius: 3mm; padding: 4mm 5mm; margin-top: 6mm; }
'''
def foot(n, total, label):
    return f'<div class="foot"><b>{ZMARK} z-one.dev</b><span>{label} · page {n} of {total}</span></div>'

# ---------------- checklist ----------------
CHECK = [
 ('3 fields to start', 'Every extra box is a reason to quit. Ask for name, phone or email, and a message. Get the rest once they reply.', 'Count your fields. More than four? Cut until it hurts.'),
 ('Clear confirmation', 'After Send, show a message on the page that says it worked and what happens next.', 'Example: "Thanks, we got it. We\'ll reply today, usually within a few hours."'),
 ('Copy to the customer', 'Send an automatic email with their message, your reply time and a phone number. It looks professional and stops duplicate inquiries.', 'Fill in your own form. Did a copy land in your inbox within a minute?'),
 ('An inbox you actually check', 'Form messages should go to the address someone opens every day, not an old Gmail or a shared box nobody owns.', 'Write down who answers form messages. If it\'s "everyone", it\'s no one.'),
 ('Not in spam', 'Form emails often land in spam because of how they are sent. Send from your own domain and add the sender to your contacts.', 'Send a test and check the spam folder on your phone and computer.'),
 ('Call and WhatsApp too', 'Some people want to type, some want to call, some want WhatsApp. Put a tap-to-call number and a WhatsApp link next to the form.', 'On your phone, does tapping the number start a call?'),
 ('Reply the same day', 'Speed beats price more often than you think. The first business that answers is often the one that gets booked.', 'Set a rule: every inquiry answered before the end of the day.'),
 ('Works on a phone', 'Most visitors open your site on a phone. Fields must be big, the right keyboard should appear (numbers for phone), and the button must be visible.', 'Fill in the whole form on your own phone, with one thumb.'),
 ('A clear button', '"Submit" says nothing. Use what they get: "Send message", "Get a quote", "Book a time".', 'Read your button out loud. Does it say what happens?'),
 ('No captcha walls', 'Picture puzzles stop real people too. Use invisible spam protection (a hidden honeypot field or a time check) instead.', 'If you have to click traffic lights, so do your customers.'),
 ('"How did you find us?"', 'Add it as a dropdown (Instagram, Google, Flyer, A friend). After a month you know which channel brings customers.', 'Dropdown, not a text box. "insta i think" can\'t be counted.'),
 ('Test it every month', 'Forms break quietly: a plugin update, a full mailbox, a changed email. Nobody tells you.', 'Put a monthly reminder in your calendar: submit your own form.'),
]
def item(i, t, why, chk):
    return f'<div class="item"><div class="cb"></div><div><div class="it"><span class="num">{i:02d}</span>{html.escape(t)}</div><div class="why">{html.escape(why)}</div><div class="check"><span>CHECK</span>{html.escape(chk)}</div></div></div>'
p1 = ''.join(item(i + 1, *c) for i, c in enumerate(CHECK[:6]))
p2 = ''.join(item(i + 7, *c) for i, c in enumerate(CHECK[6:]))
checklist = f'''<!doctype html><html><head><meta charset="utf-8"><title>Contact form checklist</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">The 12-point checklist</div><h1>Is your contact form<br><em>losing you customers?</em></h1>
<p class="lead">Go through it with your own site open. Tick what's done, fix what isn't. Most of it takes minutes, and none of it needs more visitors.</p>
{p1}{foot(1, 2, 'Contact form checklist')}</div>
<div class="page" style="padding-top:16mm">{p2}
<div class="tip"><b>Score yourself.</b> 10–12 ticks: your form is doing its job. 6–9: you are losing some inquiries without knowing it. Under 6: fix points 1, 2, 4 and 7 first. They make the biggest difference.</div>
{foot(2, 2, 'Contact form checklist')}</div></body></html>'''
(HERE / 'contact-form-checklist.html').write_text(checklist)

# ---------------- reply templates ----------------
T = [
 ('Price questions', 'When the price is fixed', 'Someone asks "How much is…?" and you have one clear price.',
  'Hi <i>[Name]</i>, <i>[service]</i> is <i>[price]</i>, and that includes <i>[what\'s included]</i>.\nI have <i>[day]</i> at <i>[time]</i> free this week.\nShould I book it for you?'),
 ('Price questions', 'When the price depends', 'You can\'t give one number without more details. Give a range and ask one question.',
  'Hi <i>[Name]</i>, for <i>[service]</i> it\'s usually between <i>[low]</i> and <i>[high]</i>, depending on <i>[what it depends on]</i>.\nIf you send me <i>[one detail / a photo]</i>, I\'ll give you the exact price today.\nCan you send it over?'),
 ('Quotes', 'Sending the quote', 'You promised a quote. Send it with one clear next step.',
  'Hi <i>[Name]</i>, here is your quote for <i>[job]</i>: <i>[total]</i>, including <i>[key items]</i>.\nWe can start on <i>[date]</i>.\nShall I reserve that date for you?'),
 ('Quotes', 'Quote follow-up (no answer after 2 days)', 'Short, friendly, and easy to answer. No guilt.',
  'Hi <i>[Name]</i>, just checking you got the quote for <i>[job]</i>.\nI can still hold <i>[date]</i> for you until <i>[day]</i>.\nWant me to keep it?'),
 ('Availability', 'You have a free slot', 'They asked "Do you have time…?" Answer with one slot, not "whenever works".',
  'Hi <i>[Name]</i>, yes, we can do <i>[service]</i> this week.\nI have <i>[day]</i> at <i>[time]</i> free.\nShould I book it for you?'),
 ('Availability', 'You\'re fully booked', 'Don\'t just say no. Offer the nearest option.',
  'Hi <i>[Name]</i>, <i>[day]</i> is fully booked, sorry.\nThe first free slot is <i>[day]</i> at <i>[time]</i>, or <i>[day]</i> at <i>[time]</i>.\nWhich one suits you better?'),
 ('Follow-ups', 'They went quiet after your first reply', 'One gentle nudge, with the slot still on the table.',
  'Hi <i>[Name]</i>, I didn\'t want your message to get lost.\n<i>[Day]</i> at <i>[time]</i> is still free for <i>[service]</i>.\nShould I keep it for you?'),
 ('Follow-ups', 'The day before the appointment', 'Cuts no-shows and makes you look organised.',
  'Hi <i>[Name]</i>, a quick reminder: we\'re seeing you tomorrow, <i>[day]</i> at <i>[time]</i>, for <i>[service]</i>, at <i>[address]</i>.\nIf anything changes, just reply here.\nSee you tomorrow?'),
 ('Review requests', 'Right after the job', 'Ask while they\'re happy. Make it one tap.',
  'Hi <i>[Name]</i>, thanks for coming in today.\nIf you\'re happy with <i>[service]</i>, a short Google review would help us a lot: <i>[review link]</i>\nIt takes about 30 seconds. Would you mind?'),
 ('Review requests', 'A friendly reminder (a few days later)', 'Only once. Then let it go.',
  'Hi <i>[Name]</i>, hope <i>[result, e.g. the car]</i> is running well.\nIf you have a minute, here\'s the review link again: <i>[review link]</i>\nThank you, it really helps a small business like ours.'),
]
def tpl(i, c):
    cat, title, when, msg = c
    return f'<div class="tpl"><div class="cat">{i:02d} · {cat}</div><h3>{title}</h3><div class="when">{when}</div><div class="msg">{msg}</div></div>'
pages = [T[0:3], T[3:6], T[6:8], T[8:10]]
intro = '''<div class="page"><div class="kick">10 reply templates</div><h1>Your reply decides<br>whether they book.<br><em>Not your price.</em></h1>
<p class="lead">Every template here follows the same three-part structure. Copy them, replace the parts in pink, and send.</p>
<div class="parts">
<div class="part"><div class="n">1</div><h4>Answer</h4><p>Answer the exact question, in their words. It shows you actually read it.</p></div>
<div class="part"><div class="n">2</div><h4>Offer</h4><p>Offer one specific time or next step. Not "let us know when works".</p></div>
<div class="part"><div class="n">3</div><h4>Easy yes</h4><p>End with a question they can answer with one word.</p></div>
</div>
<div class="ba">
<div><div class="lab" style="color:#8A8A94">Before</div><div class="msg" style="border-left-color:#C9C9D1">Hi, yes we can do that. Let us know when works for you.</div></div>
<div><div class="lab" style="color:#FF4FA3">After</div><div class="msg">Hi Amra, yes, we can swap your winter tyres this week. I have Monday at 8:30 free. Should I book it for you?</div></div>
</div>
<div class="tip"><b>Two rules that matter more than the wording:</b> reply the same day, and always include a concrete time. A good reply sent tomorrow loses to an average reply sent today.</div>
''' + foot(1, 5, '10 reply templates') + '</div>'
body = intro
n = 0
for pi, group in enumerate(pages):
    inner = ''.join(tpl(n + j + 1, c) for j, c in enumerate(group)); n += len(group)
    extra = ''
    if pi == len(pages) - 1:
        extra = '<div class="tip"><b>Make them faster to send.</b> Save these as quick replies in WhatsApp Business, as email templates, or as text shortcuts on your phone. The fastest reply wins.</div>'
    body += f'<div class="page" style="padding-top:16mm">{inner}{extra}{foot(pi + 2, 5, "10 reply templates")}</div>'
templates = f'<!doctype html><html><head><meta charset="utf-8"><title>10 reply templates</title><style>{CSS}</style></head><body>{body}</body></html>'
(HERE / 'reply-templates.html').write_text(templates)
print('html written')
