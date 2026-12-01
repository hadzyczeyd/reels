// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v7/03-robots/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const BAR = MK.card(`<div style="display:flex;align-items:center;gap:16px;font:600 40px Archivo"><span style="width:26px;height:26px;border-radius:50%;border:3px solid #111"></span>yourbusiness.com<b>/robots.txt</b></div>`, '26px 34px');
const RULE = MK.code('User-agent: <b style="color:#fff">*</b>\nDisallow: <b style="color:#fff;background:#555;padding:0 8px">/</b>');
const BUILD = MK.card(`<div style="text-align:center;font:900 60px Archivo;letter-spacing:.04em">UNDER<br>CONSTRUCTION</div>`, '40px 44px');
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Type your', ghost: 'ROBOTS', line: 'Type your website address, then', big: '*/robots.txt*@robots.txt', bigSize: 140, bigTop: 560, hero: { img: 'laptop.png', paper: true, h: 520, drop: 40, rot: -5 } },
  { type: 'fact', at: 'Most sites', kicker: 'Most sites have', title: 'one@one small@small file@file', obj: { html: BAR, w: 840, top: 840, exampleDy: 110 } },
  { type: 'fact', at: "See? It's", kicker: "It's a note for", title: 'crawlers@crawlers', titleSize: 120, obj: { img: 'robot.png', paper: true, w: 340, top: 860, rot: -4 }, setup: 'programs@programs that read your site', number: 'for@for *search*@search and@and *AI*@AI', numberSize: 90 },
  { type: 'punch', at: 'If you see', text: 'If@If you@you see@see this@user', size: 120, top: 400, img: { html: RULE, w: 640, top: 760 } },
  { type: 'punch', at: 'Every crawler', text: 'Every@Every crawler@crawler / *stays*@stay *out.*@out / Google@Google included@included', size: 108, top: 360, img: { img: 'robot.png', paper: true, w: 300, top: 1100, rot: 8, grey: 'out' } },
  { type: 'fact', at: 'That line', kicker: 'Often left over from', title: 'the@the build@built', titleSize: 100, obj: { html: BUILD, w: 620, top: 840, exampleDy: 180 } },
  { type: 'fact', at: 'If the file', kicker: 'No file at all?', title: "that's@that's fine@fine", titleSize: 100, setup: 'crawlers@Crawlers assume they can', number: 'read@read *everything*@everything', numberSize: 96 },
  { type: 'lesson', at: 'Found that', badge: 'THE FIX', head: 'Found@Found that@that *line?*@line', items: [ { n: '1', t: 'Ask whoever built your site to delete it', at: 'Ask' } ], itemsTop: 760 },
  { type: 'cta', at: 'Send this', follow: 'Send this', followSize: 110, tomorrow: 'to@to someone@someone who@who just', text: 'launched@launched a@a *website*@website', size: 110 },
] };
