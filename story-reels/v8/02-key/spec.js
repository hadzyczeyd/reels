// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v8/02-key/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const SRC = (hi) => MK.code(`const client = new OpenAI({\n  apiKey: "<b style="color:#fff;${hi ? 'background:#555;padding:0 6px' : ''}">sk-proj-8fK2…x91Q</b>"\n})`);
const FIND = MK.card(`<div style="display:flex;align-items:center;gap:16px;font:600 44px Archivo"><span style="font:800 34px Archivo;color:#777">Find:</span><span style="border:3px solid #111;border-radius:12px;padding:6px 18px">key</span><span style="font:500 30px Archivo;color:#777">1 of 3</span></div>`, '24px 30px');
window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', instant: true, at: 'Built an', ghost: 'KEY', line: 'Built an app with AI that uses ChatGPT?', big: 'Search@Search your@+ source@+ for@+ *“key”*@+', bigSize: 120, bigTop: 580, hero: { html: SRC(true), w: 880, top: 980, rot: -2 } },
  { type: 'fact', at: 'Open View', kicker: 'Open', title: 'view@View page@page source@source', titleSize: 66, obj: { html: FIND, w: 640, top: 830, exampleDy: 110 }, setup: 'search@search for@for the@the word', number: '*key*@key', numberSize: 130 },
  { type: 'punch', at: 'If you find', text: 'A@a long@long secret@secret key@key? / *Anyone*@anyone can@can *copy*@copy it@it', size: 106, top: 380, img: { html: SRC(true), w: 820, top: 940, rot: 2 } },
  { type: 'fact', at: 'See, everything', kicker: 'Everything in the page source is', title: 'public@public', titleSize: 140, obj: { img: 'magnifier.png', paper: true, w: 380, top: 900, rot: -14 }, setup: 'sent@sent to every', number: '*visitor’s*@visitor\'s *browser*@browser', numberSize: 90 },
  { type: 'quote', at: "OpenAI's own", label: 'OpenAI’s own help center:', bubbles: [['“Never deploy your key in client-side environments like browsers.”', 'never']] },
  { type: 'punch', at: 'Someone who', text: 'They@Someone make@make requests@requests / on@on your@your account@account. / *You*@you *pay.*@pay', size: 104, top: 360, img: { img: 'robot.png', paper: true, w: 300, top: 1150, rot: 6 } },
  { type: 'lesson', at: 'The fix?', badge: 'THE FIX', head: 'Two@+ steps@+', headSize: 90, items: [ { n: '1', t: 'Move the call to a server function', at: 'Move' }, { n: '2', t: 'Create a new key', at: 'create' } ], itemsTop: 700 },
  { type: 'cta', at: 'Send this', follow: 'Send this', followSize: 110, tomorrow: 'to@to someone@someone who@who just@just', text: 'shipped@shipped their@their first@first *AI*@AI *app*@app', size: 104 },
] };
