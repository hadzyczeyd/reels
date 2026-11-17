#!/usr/bin/env python3
"""'Claude project setup for your business: checklist' (lead magnet for claude-setup, CTA: Comment SETUP).
Facts about Projects checked on support.claude.com ("What are projects?") on 2026-11-17: projects have their own chats and a
knowledge base (uploaded files) plus project instructions; free accounts can create up to five projects; a new version is
rolling out in beta. Reuses the CSS of build_pdfs.py.
Then: node topdf.cjs setup-checklist.html "Claude project setup - checklist.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
FILES = [('Price list', 'Every service with its price, what is included and what changes the price. One line per service.'),
         ('Most asked questions, with your answers', 'The 10 questions customers ask most (hours, parking, payment, how long it takes) and your real answers.'),
         ('Services and area', 'What you do and what you don\'t do, the towns or areas you cover.'),
         ('Booking and contact', 'How people book, your phone, your booking link, when you reply.'),
         ('Policies', 'Cancellations, guarantees, refunds, deposits. Only what you really do.'),
         ('3 messages you liked', 'Paste three replies you wrote yourself that sound like you. Claude can copy the style.')]
INSTR = ('You help me run [business], a [type of business] in [town].\n'
         'Write the way I talk: [three words, e.g. calm, direct, friendly]. Short sentences, no emojis.\n'
         'Use only the prices and facts in the project files. If something is not in the files, ask me; do not guess.\n'
         'When you write to a customer, end with one clear next step (book, call or reply).')
STEPS = [('Make one project for the business.', 'Name it after your business. Keep personal chats outside it.'),
         ('Paste the instructions below and fill in the [brackets].', 'This sets the tone and the rules for every chat in the project.'),
         ('Add the files from the list.', 'A text file or PDF per topic is enough. Keep them short and up to date.'),
         ('Test it with a real question.', 'Ask: "Reply to a customer who asks how much an oil change is." Check the price it uses.'),
         ('Update the files when something changes.', 'New price, new hours: change the file, not every chat.')]
def items(rows):
    return ''.join(f'<div class="item" style="padding:2.2mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in rows)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>Claude project setup</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Claude at work · setup checklist</div><h1 style="font-size:26pt">Set up Claude<br><em>for your business, once.</em></h1>
<p class="lead" style="margin-bottom:3mm">A project in Claude keeps its own chats, files and instructions. Put your business in once, and every chat in that project starts from it.</p>
<div class="kick" style="margin-top:3mm">5 steps</div>{items(STEPS)}
<div class="tpl" style="padding:3.2mm 5mm;margin-top:4mm"><div class="cat">Project instructions (copy this)</div><div class="msg" style="font-size:9.8pt;padding:2.6mm 3.5mm;margin-top:1.5mm;white-space:pre-wrap"><i>{E(INSTR)}</i></div></div>
{foot(1, 2, 'Claude project setup')}</div>
<div class="page" style="padding-top:16mm"><div class="kick">What to put in the files</div>{items(FILES)}
<div class="kick" style="margin-top:6mm">Good to know</div>
<p class="lead" style="font-size:9.6pt">Free Claude accounts can create up to five projects. Projects are being updated: a new version is rolling out in stages,
so the buttons may look different in your app. Checked on the Claude Help Center (support.claude.com, "What are projects?"), 17 November 2026.
Don't put passwords, card numbers or customers' private details in project files.</p>
{foot(2, 2, 'Claude project setup')}</div></body></html>'''
(HERE / 'setup-checklist.html').write_text(doc); print('html written')
