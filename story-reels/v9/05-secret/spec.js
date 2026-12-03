// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v9/05-secret/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const SRC = MK.code(`const supabase = createClient(\n  URL,\n  <b style="color:#fff;background:#555;padding:0 6px">SERVICE_ROLE_KEY</b>\n)`);
const KEYS = MK.card(`<div style="display:flex;flex-direction:column;gap:22px;font:600 40px Archivo"><div style="display:flex;justify-content:space-between;gap:30px"><span>Publishable</span><span style="font-weight:500;color:#666">browser</span></div><div style="height:3px;background:#111"></div><div style="display:flex;justify-content:space-between;gap:30px"><span>Secret · service_role</span><span style="font-weight:800">server only</span></div></div>`, '36px 40px');
window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', instant: true, at: 'Vibe coded', ghost: 'KEY', line: 'Vibe-coded an app with Supabase?', big: 'Search@Search your@+ code@+ for@+ *service*@+ *role*@+', bigSize: 112, bigTop: 560, hero: { html: SRC, w: 900, top: 1000, rot: -2 } },
  { type: 'fact', at: 'gives you two', kicker: 'Supabase gives you', title: 'two@two *keys*@keys', titleSize: 130, obj: { html: KEYS, w: 860, top: 880, exampleDy: 220 } },
  { type: 'punch', at: 'The public', text: 'Public@public one:@one *browser.*@browser / Secret@secret one:@one *not.*@not', size: 100, top: 380, img: { img: 'key.png', paper: true, w: 420, top: 960, rot: -10 } },
  { type: 'quote', at: 'See', label: 'Supabase’s own docs:', bubbles: [['“A secret key bypasses every Row Level Security policy you have.”', 'secret']] },
  { type: 'punch', at: 'So if', text: 'In@in your@your frontend?@front / *Anyone*@anyone can@can *read*@read / and@and *change*@change it@database', size: 100, top: 340, img: { html: SRC, w: 820, top: 1060, rot: 2 }, stamp: { text: 'Whole database', at: 'database', top: 1360 } },
  { type: 'lesson', at: 'The fix', badge: 'THE FIX', head: 'Three@+ steps@+', headSize: 90, items: [ { n: '1', t: 'Remove it from the frontend', at: 'remove' }, { n: '2', t: 'Replace it with a new key', at: 'replace' }, { n: '3', t: 'Keep that one on the server', at: 'server' } ], itemsTop: 700 },
  { type: 'cta', at: 'Send this', follow: 'Send this', followSize: 110, tomorrow: 'to@to someone@someone who@who', text: 'builds@builds with@with *Lovable*@Lovable', size: 108 },
] };
