#!/usr/bin/env python3
"""'The one-page website blueprint' PDF (lead magnet for the zone-blueprint reel, CTA: Comment BLUEPRINT).
Reuses the CSS of build_pdfs.py. Then: node topdf.cjs blueprint.html "The one-page website blueprint.pdf"."""
import html
from pathlib import Path
HERE = Path(__file__).resolve().parent
src = (HERE / 'build_pdfs.py').read_text(); ns = {'__file__': str(HERE / 'build_pdfs.py')}
exec(src[:src.index('# ---------------- checklist')], ns); CSS, foot = ns['CSS'], ns['foot']

# (title, what it is + how, check)
SEEN = [
 ('The promise', 'Your first line says what you do and where. Not a slogan. Example: "Car service in Sarajevo. Fixed price before we start."',
  'Can a stranger tell what you do after one look?'),
 ('Proof', 'One real review or your Google rating, right under the first line. Only real ones.',
  'Is there proof on the first screen of your phone?'),
 ('One button', 'One next step, in words that say what happens: "Book a time", "Get a quote". Never "Submit". Make your number tap-to-call.',
  'Count what asks for a tap on the first screen. More than two? Cut.'),
 ('The form', 'Three fields: name, phone or email, message. A message on the page that says it worked, and an automatic copy to the customer.',
  'Fill in your own form on your phone. Did both arrive?'),
 ('Speed', 'It opens fast on a phone, not just on your laptop. Compress the biggest image (Squoosh or TinyPNG), drop sliders and pop-ups on mobile.',
  'Google PageSpeed Insights, mobile. Then try it on mobile data.'),
]
UNSEEN = [
 ('Schema', 'Structured data (JSON-LD) in the page code, so Google and AI tools can read your business type, services, prices and hours. Only facts that are also on the page.',
  "Google's Rich Results Test or validator.schema.org."),
 ('Source tracking', 'Every inquiry shows where it came from. Tagged (UTM) links in your Instagram bio and Google Business Profile, plus a "How did you find us?" dropdown on the form.',
  'Can you name the source of each of your last 10 inquiries?'),
]

def row(n, title, what, chk):
    return (f'<div class="bp"><div class="cb"></div><div><div class="it"><span class="num">{n:02d}</span>{html.escape(title)}</div>'
            f'<div class="why">{html.escape(what)}</div>'
            f'<div class="check"><span>CHECK</span>{html.escape(chk)}</div></div></div>')

seen = ''.join(row(i + 1, *x) for i, x in enumerate(SEEN))
unseen = ''.join(row(i + 6, *x) for i, x in enumerate(UNSEEN))

def tag(n): return f'<i class="tg">{n:02d}</i>'
WIRE = f'''<div class="wire">
 <div class="bar"><span></span><span></span><span></span><em>example.com</em>{tag(5)}</div>
 <div class="w-body">
  <div class="w-l w-h"></div><div class="w-l w-h2"></div>{tag(1)}
  <div class="w-stars">&#9733;&#9733;&#9733;&#9733;&#9733;<small>Example</small></div>{tag(2)}
  <div class="w-btn">Book a time</div>{tag(3)}
  <div class="w-form"><div></div><div></div><div class="big"></div><b>Send message</b></div>{tag(4)}
 </div>
 <div class="w-line"><span>visitors never see this</span></div>
 <div class="w-code">{{ "@type": "AutoRepair",<br>&nbsp;&nbsp;"priceRange": "€€",<br>&nbsp;&nbsp;"openingHours":<br>&nbsp;&nbsp;&nbsp;&nbsp;"Mo-Fr 08:00-17:00" }}{tag(6)}</div>
 <div class="w-src"><u>Instagram</u><u>Google</u><u>Flyer</u>{tag(7)}</div>
</div>'''

EXTRA = '''
.grid { display: grid; grid-template-columns: 50mm 1fr; gap: 7mm; }
.bp { display: grid; grid-template-columns: 7.5mm 1fr; gap: 2.5mm; padding: 2.3mm 0; border-bottom: 1px solid #EFEFF3; }
.bp .cb { width: 5.5mm; height: 5.5mm; }
.bp .it { font-size: 11.5pt; }
.bp .why { font-size: 9.2pt; margin-top: .8mm; line-height: 1.4; }
.how { font-size: 8.8pt; line-height: 1.4; color: #6A6A73; margin-top: .8mm; }
.bp .check { font-size: 8.6pt; margin-top: 1.2mm; padding: 1.2mm 2.2mm; }
.sep { font-family: 'Geist Mono', monospace; font-size: 8pt; letter-spacing: .1em; text-transform: uppercase; color: #8A8A94;
       margin: 3.5mm 0 .5mm; display: flex; align-items: center; gap: 3mm; }
.sep::after { content: ''; flex: 1; border-top: 1px dashed #C9C9D1; }
.wire { border: 1.4px solid #D9D9DF; border-radius: 3mm; overflow: hidden; background: #fff; font-family: Geist, sans-serif; position: sticky; }
.wire .tg { position: absolute; right: -2.4mm; font-style: normal; font-family: 'Geist Mono', monospace; font-size: 7pt; font-weight: 600;
            color: #fff; background: #FF4FA3; border-radius: 1.4mm; padding: .5mm 1.1mm; }
.bar { position: relative; display: flex; align-items: center; gap: 1.2mm; padding: 2mm 2.4mm; background: #F7F7F8; border-bottom: 1px solid #E7E7EC; }
.bar span { width: 1.8mm; height: 1.8mm; border-radius: 50%; background: #D9D9DF; }
.bar em { font-style: normal; font-family: 'Geist Mono', monospace; font-size: 6.5pt; color: #8A8A94; margin-left: 2mm; }
.bar .tg { top: 1.6mm; right: 1.6mm; }
.w-body { position: relative; padding: 4mm 3.4mm 4mm; display: flex; flex-direction: column; gap: 2.6mm; }
.w-body > * { position: relative; }
.w-l { height: 3.2mm; border-radius: 1mm; background: #111114; }
.w-h { width: 78%; } .w-h2 { width: 56%; margin-top: -1.2mm; }
.w-body .tg { position: absolute; right: 1.6mm; }
.w-body .tg:nth-of-type(1) { top: 4mm; }
.w-stars { color: #FF4FA3; font-size: 9pt; letter-spacing: .5mm; }
.w-stars small { font-family: 'Geist Mono', monospace; font-size: 6pt; color: #8A8A94; letter-spacing: .05em; margin-left: 2mm; vertical-align: 1px; }
.w-body .tg:nth-of-type(2) { top: 13.2mm; }
.w-btn { align-self: flex-start; background: #FF4FA3; color: #fff; font-size: 8pt; font-weight: 600; border-radius: 1.6mm; padding: 1.6mm 3.4mm; }
.w-body .tg:nth-of-type(3) { top: 20.4mm; }
.w-form { border: 1px solid #E7E7EC; border-radius: 2mm; padding: 2.4mm; display: flex; flex-direction: column; gap: 1.6mm; margin-top: 2mm; }
.w-form div { height: 3.4mm; border: 1px solid #E1E1E6; border-radius: 1mm; background: #FBFBFC; }
.w-form .big { height: 7mm; }
.w-form b { align-self: flex-start; font-size: 7pt; background: #111114; color: #fff; border-radius: 1.2mm; padding: 1.1mm 2.4mm; }
.w-body .tg:nth-of-type(4) { top: 33mm; }
.w-line { border-top: 1.4px dashed #C9C9D1; text-align: center; height: 0; margin: 2mm 0 4mm; }
.w-line span { position: relative; top: -2.2mm; background: #fff; padding: 0 2mm; font-family: 'Geist Mono', monospace; font-size: 6pt;
               letter-spacing: .08em; text-transform: uppercase; color: #8A8A94; }
.w-code { position: relative; margin: 0 3.4mm 2.6mm; background: #0B0C0D; color: #E7E7EC; border-radius: 2mm; padding: 2.4mm 2.6mm;
          font-family: 'Geist Mono', monospace; font-size: 5.5pt; line-height: 1.6; padding-right: 8mm; }
.w-code .tg { top: 1.6mm; right: 1.6mm; }
.w-src { position: relative; display: flex; gap: 1.4mm; flex-wrap: wrap; padding: 0 8mm 3.6mm 3.4mm; }
.w-src u { text-decoration: none; font-family: 'Geist Mono', monospace; font-size: 6.2pt; border: 1px solid #FF4FA3; color: #C21F6E;
           border-radius: 4mm; padding: .7mm 1.8mm; }
.w-src .tg { top: 0; right: 1.6mm; }
.cap { font-size: 8.2pt; line-height: 1.45; color: #6A6A73; margin-top: 3mm; }
'''

doc = f'''<!doctype html><html><head><meta charset="utf-8"><title>The one-page website blueprint</title><style>{CSS}{EXTRA}</style></head><body>
<div class="page" style="padding-top:15mm"><div class="kick">The website blueprint</div>
<h1 style="font-size:25pt;margin-bottom:2.5mm">Your website, <em>taken apart.</em></h1>
<p class="lead" style="font-size:10.5pt;margin-bottom:5mm">Seven layers, top to bottom. Visitors see five. Two work in the background. Open your own site on your phone, tick what's done, fix what isn't.</p>
<div class="grid"><div>{WIRE}<div class="cap">The numbers on the sketch match the list. Business details on the sketch are examples.</div><div class="tip" style="margin-top:5mm;padding:3.5mm 4mm;font-size:8.8pt"><b>Design is the top layer. The work happens underneath.</b> Fix them in order: a clear promise and one button come first, because the rest only helps once people know what you do and what to tap.</div></div>
<div><div class="sep" style="margin-top:0">What visitors see</div>{seen}<div class="sep">What visitors never see</div>{unseen}</div></div>

{foot(1, 1, 'The one-page website blueprint')}</div></body></html>'''
(HERE / 'blueprint.html').write_text(doc); print('html written')
