#!/usr/bin/env python3
"""Lead magnets for v7 reels: GOOGLE (title + description template), CLAUDE (3 homepage prompts), PROFILE (Google listing checklist),
WHATSAPP (click-to-chat link). Examples are labelled as such. Then: node topdf.cjs <html> <pdf> for each."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
PRE = 'pre{background:#111;color:#f3f3f1;padding:5mm;border-radius:3mm;font:9.6pt/1.55 ui-monospace,Menlo,monospace;white-space:pre-wrap}'
def page(fname, title, kick, h1, lead, blocks, tip, label):
    body = ''
    for kind, val in blocks:
        if kind == 'pre': body += f'<pre>{E(val)}</pre>'
        elif kind == 'h': body += f'<div class="kick" style="margin-top:5mm">{E(val)}</div>'
        else: body += ''.join(f'<div class="item" style="padding:2.6mm 0"><div class="cb"></div><div><div class="it" style="font-size:12pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in val)
    (HERE / fname).write_text(f'<!doctype html><html><head><meta charset="utf-8"><title>{E(title)}</title><style>{CSS}{PRE}</style></head><body><div class="page">'
        f'<div class="kick">{E(kick)}</div><h1>{h1}</h1><p class="lead">{E(lead)}</p>{body}<div class="tip">{tip}</div>{foot(1, 1, label)}</div></body></html>')
page('google-template.html', 'Google title and description template', 'Your first two lines on Google · template', 'The blue line and the grey text.<br><em>Write them yourself.</em>',
  'The blue line in a Google result usually comes from your page title, and the grey text often comes from the meta description. Google can rewrite them, but these are what you give it to work with.',
  [('h', 'Copy, change, paste into the <head> of your home page'), ('pre', '<title>[What you do] in [Town] · [Business name]</title>\n<meta name="description" content="[One reason to pick you]. [What to do next].">'),
   ('h', 'Example (invented business)'), ('pre', '<title>Car Service in Sarajevo · City Auto Care</title>\n<meta name="description" content="Fixed quote before we start. Book online in two minutes.">'),
   ('list', [('Title: about 50–60 characters', 'Longer titles get cut off with "…". Put the service and the town first, your name last.'),
             ('Description: one or two short sentences', 'One reason to pick you, then the next step.'),
             ('One title per page', 'Every page gets its own: services, prices, contact. Never "Home".'),
             ('On WordPress, Wix or Squarespace', 'Look for "SEO title" and "meta description" in the page settings; no code needed.')])],
  '<b>Check it:</b> Google your business name again after a few days. Changes can take time to show.', 'Google title template')
page('claude-prompts.html', 'Homepage check with Claude - 3 prompts', 'Homepage check with Claude · 3 prompts', 'Send Claude a screenshot.<br><em>Ask like a stranger.</em>',
  'Take a screenshot of your homepage on your phone, attach it in Claude, and paste the prompts one by one.',
  [('h', 'Prompt 1 · What do I do?'), ('pre', 'You are seeing this website for the first time. Looking only at this screenshot: what does this business do, where, and who is it for? Answer in one sentence. If you are unsure, say what is unclear.'),
   ('h', 'Prompt 2 · What stops a booking?'), ('pre', 'You need this service today. What would stop you from booking or contacting this business from this screen? List the top 3 reasons, most important first.'),
   ('h', 'Prompt 3 · Rewrite the first screen'), ('pre', 'Rewrite the headline, the line under it and the main button for this business so a new visitor knows what it is, where it is and what to do next. Give me 3 options, plain words, no slogans.'),
   ('list', [('Do it for your phone screen', 'Most visitors see the phone version first. Screenshot that.'), ('Run it again after you change the site', 'The first answer should get clearer every time.')])],
  '<b>Tip:</b> if prompt 1 gets your service wrong, fix the headline first. Everything else comes after.', 'Claude homepage prompts')
page('profile-checklist.html', 'Google Business Profile checklist', 'Google listing · checklist', 'The box Google shows about you.<br><em>Make sure it is yours.</em>',
  'Google builds business listings from several sources and can merge details by mistake. With Google Business Profile you can claim and verify your listing and keep the details right.',
  [('list', [('Search yourself on your phone', 'Business name plus town. Is there a box? Is it your business?'),
             ('Claim it', 'Go to business.google.com and search for your business, or add it if it is missing.'),
             ('Verify it', 'Google asks you to prove it is your business. Follow the method it offers.'),
             ('Hours', 'Regular hours, plus special hours for holidays.'),
             ('Phone number and website', 'The number you answer, and the page where people can book or contact you.'),
             ('Category', 'Your main service as the primary category. Add secondary ones only if they are true.'),
             ('Photos', 'Your entrance or shop front, your work, your team.'),
             ('Check it monthly', 'Search yourself again. Fix anything that changed.')])],
  '<b>Never pay for "Google verification" calls.</b> Claiming your listing is done in your own Google account.', 'Google listing checklist')
page('whatsapp-link.html', 'WhatsApp link ready to copy', 'WhatsApp chat link · copy and paste', 'One tap,<br><em>message already typed.</em>',
  'A wa.me link opens a WhatsApp chat with your number. Add ?text= and the first message is already written for the customer, so they only press send.',
  [('h', 'The link'), ('pre', 'https://wa.me/[country code + number, no +, no spaces, no leading 0]?text=[your message]'),
   ('h', 'Example (invented number)'), ('pre', 'https://wa.me/38761000000?text=Hi%2C%20I%27d%20like%20to%20book%20a%20service'),
   ('list', [('Spaces in the message', 'Write them as %20 (a comma is %2C, an apostrophe %27). Or ask Claude: "Turn this message into a wa.me link for +387 61 000 000".'),
             ('Put it everywhere', 'The WhatsApp button on your website, your Instagram bio link page and your Google listing.'),
             ('Test it on your phone', 'Tap it. A chat with you should open, message typed, ready to send.')])],
  '<b>Use a number that has WhatsApp.</b> Check it with a friend\'s phone, not your own.', 'WhatsApp link')
print('ok')
