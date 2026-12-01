// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v7/01-google/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const BAD = MK.serp('Home', 'yourbusiness.com', 'Welcome to our website. We are a team of professionals…');
const GOOD = MK.serp('Car Service in Sarajevo · City Auto Care', 'cityautocare.ba', 'Book online in two minutes. Fixed quote before we start.');
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Google your', ghost: 'GOOGLE', line: 'Google your business name. Look at', big: 'the@the *blue*@blue *line*@line', bigSize: 140, bigTop: 560, hero: { html: BAD, w: 760, top: 960, rot: -3 } },
  { type: 'fact', at: 'See, that', kicker: 'That line comes from', title: 'a@a tag@tag called@called title@title', titleSize: 66, obj: { html: MK.code('&lt;<b style="color:#fff">title</b>&gt;Home&lt;/title&gt;'), w: 760, top: 840, exampleDy: 140 } },
  { type: 'punch', at: 'If it says', text: 'Says@says *“Home”*@home? / That’s@that\'s the@the first@first thing@thing / they@+ read@reads', size: 104, top: 360, img: { html: BAD, w: 700, top: 1040, rot: 3 } },
  { type: 'fact', at: 'The gray', kicker: 'The grey text under it', title: 'meta@meta description@description', titleSize: 74, obj: { html: MK.code('&lt;meta name="<b style="color:#fff">description</b>"\n  content="…"&gt;'), w: 760, top: 840, exampleDy: 170 } },
  { type: 'punch', at: 'meaning you', text: 'You@you write@write the@the / *first*@first *two*@two lines@lines', size: 116, top: 380, img: { img: 'typewriter.png', paper: true, w: 520, top: 920, rot: -4 } },
  { type: 'lesson', at: 'Put what', badge: 'WRITE THEM', head: 'Two@+ lines@+ that@+ *sell*@+', items: [ { n: '1', t: '<b>Title</b> · what you do + where', at: 'what' }, { n: '2', t: '<b>Description</b> · one reason to pick you', at: 'reason' } ], itemsTop: 720 },
  { type: 'fact', at: 'Comment Google', kicker: 'Comment “GOOGLE”', title: 'the@the template@template', obj: { html: GOOD, w: 760, top: 860, exampleDy: 250 } },
] };
