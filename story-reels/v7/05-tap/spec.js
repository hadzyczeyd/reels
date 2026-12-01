// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v7/05-tap/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const NUM = MK.phone(`<div style="font:800 26px Archivo">Contact us</div><div style="font:600 32px Archivo;color:#111">033 000 000</div><div style="font:500 18px Archivo;color:#888">hello@yourbusiness.com</div>`);
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Open your', ghost: 'TAP', line: 'Open your website on your phone and', big: '*tap*@tap your@your *number*@number', bigSize: 150, bigTop: 560, hero: { html: NUM, w: 420, top: 960, rot: -5 } },
  { type: 'punch', at: 'If nothing', text: 'Nothing@nothing happens?@happens / It’s@your just@just *text.*@text', size: 120, top: 400, img: { img: 'rotary.png', paper: true, w: 440, top: 980, rot: -6, grey: 'text' } },
  { type: 'fact', at: 'See, a phone', kicker: 'A phone only dials a', title: 'link@link', titleSize: 130, obj: { html: MK.code('&lt;a href="<b style="color:#fff">tel:</b>+38733000000"&gt;\n  033 000 000&lt;/a&gt;'), w: 780, top: 860, exampleDy: 170 } },
  { type: 'lesson', at: 'Without it,', badge: 'WITHOUT IT', head: 'The@+ customer@customer has@has to@to', items: [ { n: '1', t: 'Copy it', at: 'copy' }, { n: '2', t: 'Switch apps', at: 'switch' }, { n: '3', t: 'Paste it', at: 'paste' } ], itemsTop: 720 },
  { type: 'fact', at: 'The fix', kicker: 'The fix:', title: 'one@one line@line', titleSize: 120, setup: 'your web person adds it', number: 'in@in a@a *minute*@minute', numberSize: 100 },
  { type: 'fact', at: 'The same', kicker: 'Same for email', title: 'mailto:@Mailto', titleSize: 110, obj: { html: MK.code('&lt;a href="<b style="color:#fff">mailto:</b>hello@yourbusiness.com"&gt;'), w: 820, top: 860, exampleDy: 140 } },
  { type: 'punch', at: 'Tap it', text: 'Tap@Tap it@it again. / The@number number@+ is@+ *ready.*@ready', size: 112, top: 380, img: { img: 'rotary.png', paper: true, w: 440, top: 960, rot: 5 } },
  { type: 'cta', at: 'Send this', follow: 'Send this', followSize: 110, tomorrow: 'to@to someone@someone whose@whose', text: 'number@number you@you *can’t*@can\'t *tap*@tap', size: 110 },
] };
