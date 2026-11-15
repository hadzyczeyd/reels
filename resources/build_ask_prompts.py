#!/usr/bin/env python3
"""'10 prompts that make Claude ask first' PDF (lead magnet for claude-ask, CTA: Comment ASK).
Prompts only, no feature claims. Reuses the CSS of build_pdfs.py. Then: node topdf.cjs ask-prompts.html "10 prompts that make Claude ask first.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']
E = html.escape
LEAD = 'Before you write anything, ask me {n} questions, one at a time. Wait for each answer.'
P = [
 ('Instagram caption', 5, 'Then write an Instagram caption for this post: [what the photo or video shows]. Under 80 words, no emojis.'),
 ('Reply to a customer', 3, 'Then write a reply to this message: [paste it]. Answer the exact question and end with one clear next step.'),
 ('Quote email', 5, 'Then write a short email with my quote for [job]. Include the price, what is included and when I can start.'),
 ('Homepage first line', 5, 'Then write 5 options for the first line of my website: what I do, where, and for whom. No slogans.'),
 ('Reply to a Google review', 3, 'Then write a reply to this review: [paste it]. Thank them by name, mention the job, keep it under 40 words.'),
 ('Price list wording', 5, 'Then turn my prices into a clear list for my website: [paste prices]. One line per service, plain words.'),
 ('Follow-up after no reply', 3, 'Then write a friendly follow-up to someone who asked for a price and went quiet. One question at the end.'),
 ('Instagram bio', 5, 'Then write 3 versions of my Instagram bio in 4 lines: who I help, where, one proof, one link.'),
 ('Job ad', 5, 'Then write a short job post for [role]: what the work is, hours, pay range if I give one, how to apply.'),
 ('This week\'s plan', 5, 'Then make a simple plan for my week with the 3 things that matter most, in order, with one first step each.'),
]
TIPS = [('Answer in a few words.', 'Short answers are enough. Claude fills in the rest from what you said.'),
        ('Then steer it.', 'Say "shorter", "more like me", "less formal" or "give me 3 options".'),
        ('Keep the ones you like.', 'Save your best prompts in a note so you can paste them again next time.')]
def card(i, title, n, rest):
    return (f'<div class="tpl" style="padding:3.2mm 5mm;margin-bottom:3mm"><div class="cat">{i:02d} · {E(title)}</div>'
            f'<div class="msg" style="font-size:9.6pt;padding:2.4mm 3.5mm;margin-top:1.5mm"><i>{E(LEAD.format(n=n))}</i>\n{E(rest)}</div></div>')
p1 = ''.join(card(i + 1, *x) for i, x in enumerate(P[:5])); p2 = ''.join(card(i + 6, *x) for i, x in enumerate(P[5:]))
tips = ''.join(f'<div class="item" style="padding:2.4mm 0"><div class="cb"></div><div><div class="it" style="font-size:11.5pt">{E(a)}</div><div class="why">{E(b)}</div></div></div>' for a, b in TIPS)
doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>10 prompts that make Claude ask first</title><style>{CSS}</style></head><body>
<div class="page"><div class="kick">Claude at work</div><h1 style="font-size:26pt">10 prompts that make<br><em>Claude ask first.</em></h1>
<p class="lead" style="margin-bottom:5mm">Every prompt starts with the same line. Claude asks you a few questions, you answer in a few words, and what it writes sounds like you. Copy a prompt, fill in the [brackets], paste it into Claude.</p>
{p1}{foot(1, 2, '10 prompts that make Claude ask first')}</div>
<div class="page" style="padding-top:16mm">{p2}<div class="kick" style="margin-top:4mm">How to get the most out of it</div>{tips}
{foot(2, 2, '10 prompts that make Claude ask first')}</div></body></html>'''
(HERE / 'ask-prompts.html').write_text(doc); print('html written')
