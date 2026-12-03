// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v8/03-safe/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const PROMPT = MK.card(`<div style="font:800 26px Archivo;color:#888;letter-spacing:.06em">PROMPT · CLAUDE</div><div style="margin-top:8px;font:500 34px/1.45 Archivo">Where could a visitor see a <b>secret key</b>, a <b>password</b> or <b>customer data</b>? Show me the file and line.</div>`);
const FOUND = MK.code(`<span style="color:#888">// api/chat.js · line 12</span>\nconst key = "<b style="color:#fff;background:#555;padding:0 6px">sk-proj-…</b>"\n<span style="color:#888">// db/users.js · line 4</span>\nselect * from <b style="color:#fff;background:#555;padding:0 6px">customers</b>`);
window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', instant: true, at: 'Vibecoded', ghost: 'CLAUDE', line: 'Vibe-coded@Vibecoded an app?', big: 'Paste@+ this@+ into@+ *Claude*@+', bigSize: 140, bigTop: 520, hero: { html: PROMPT, w: 820, top: 900, rot: -2 } },
  { type: 'fact', at: 'Before you', kicker: 'Before you share the link', title: 'give@Give it@it your@your files@files', titleSize: 76, obj: { img: 'laptop.png', paper: true, w: 520, top: 870, rot: -4 } },
  { type: 'lesson', at: 'and ask,', badge: 'ASK', head: 'Where@where could@could a@a visitor@visitor see@see', headSize: 64, items: [ { n: '1', t: 'A secret key', at: 'secret' }, { n: '2', t: 'A password', at: 'password' }, { n: '3', t: 'Customer data', at: 'customer' } ], itemsTop: 680 },
  { type: 'punch', at: 'See, AI', text: 'AI@AI builders@builders write@write / code@code that@that *works.*@works', size: 112, top: 400, img: { img: 'laptop.png', paper: true, w: 460, top: 960, rot: 4 } },
  { type: 'punch', at: "They don't", text: 'Not@don\'t always@always / code@code that’s@that\'s *safe.*@safe', size: 120, top: 420, stamp: { text: 'Unsafe', at: 'safe', top: 980 } },
  { type: 'fact', at: 'Claude reads', kicker: 'Claude reads it like someone', title: 'trying@trying to@to break@break in@in', titleSize: 70, obj: { html: FOUND, w: 860, top: 880, exampleDy: 220 }, number: 'the@the *exact*@exact *line*@line', numberSize: 90 },
  { type: 'fact', at: 'Then ask', kicker: 'Then ask it to', title: 'fix@fix them@them', titleSize: 120, obj: { img: 'magnifier.png', paper: true, w: 380, top: 880, rot: -12 }, number: 'one@one by@by *one*@one', numberSize: 100 },
  { type: 'cta', at: 'Comment safe', follow: 'Comment “SAFE”', followSize: 100, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *full*@full *prompt*@prompt', size: 120 },
] };
