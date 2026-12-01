// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v7/06-whatsapp/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const CHAT = MK.phone(`<div style="font:800 24px Archivo;border-bottom:2px solid #ddd;padding-bottom:10px">City Auto Care</div><div style="margin-top:auto;background:#eee;border-radius:16px;padding:12px 14px;font:500 22px Archivo">Hi, I'd like to book a service.</div><div style="align-self:flex-end;background:#111;color:#fff;border-radius:50%;width:64px;height:64px;display:flex;align-items:center;justify-content:center;font:800 30px Archivo">➤</div>`);
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Tap the', ghost: 'WHATSAPP', line: 'Tap the WhatsApp button on your website.', big: 'Does@Does a@a *chat*@chat open?@open', bigSize: 130, bigTop: 560, hero: { html: CHAT, w: 420, top: 960, rot: -5 } },
  { type: 'fact', at: 'See, a', kicker: 'A WhatsApp link', title: 'does@do two@two things@things', titleSize: 90 },
  { type: 'fact', at: 'wa.me', kicker: 'One:', title: 'wa.me/number@wa.me', titleSize: 90, obj: { html: MK.code('https://<b style="color:#fff">wa.me</b>/38761000000'), w: 800, top: 840, exampleDy: 120 }, number: 'opens@opens a@a *chat*@chat', numberSize: 100 },
  { type: 'fact', at: 'Add question', kicker: 'Two:', title: '?text=@question', titleSize: 110, obj: { html: MK.code('https://wa.me/38761000000\n<b style="color:#fff">?text=</b>Hi%2C%20I\'d%20like…'), w: 800, top: 840, exampleDy: 170 }, number: 'the@the first@first message@message is@is *written*@written', numberSize: 60 },
  { type: 'quote', at: 'something like,', label: 'Something like:', bubbles: [["Hi, I'd like to book a service.", 'Hi']] },
  { type: 'punch', at: 'meaning they', text: 'They@they only@only / press@press *send.*@send', size: 130, top: 400, img: { html: CHAT, w: 360, top: 880, rot: 4 } },
  { type: 'punch', at: 'If your', text: 'Opens@opens the@+ homepage?@home / The@the link@link is@is *wrong.*@wrong', size: 106, top: 400, img: { img: 'envelope.png', paper: true, w: 520, top: 1060, rot: -8, grey: 'wrong' } },
  { type: 'cta', at: 'Comment WhatsApp', follow: 'Comment “WHATSAPP”', followSize: 82, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *link*@link ready@Ready to@to copy@copy', size: 104 },
] };
