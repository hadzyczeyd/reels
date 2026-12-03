// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v9/06-env/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const FILES = MK.card(`<div style="font:500 40px/1.75 ui-monospace,Menlo,monospace;color:#555">src/<br>package.json<br><b style="color:#fff;background:#111;padding:2px 14px;border-radius:8px">.env</b><br>README.md</div>`, '30px 44px');
const ENV = MK.code(`OPENAI_API_KEY=<b style="color:#fff">sk-proj-…</b>\nSTRIPE_SECRET_KEY=<b style="color:#fff">sk_live_…</b>\nDATABASE_URL=<b style="color:#fff">postgres://…</b>`);
const HIST = MK.card(`<div style="font:500 34px/1.9 ui-monospace,Menlo,monospace;color:#111"><span style="color:#888">a1f3</span> add .env<br><span style="color:#888">7c2e</span> remove .env<br><span style="color:#888">9b40</span> update homepage</div>`, '28px 40px');
window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', instant: true, at: 'Vibe coded', ghost: '.ENV', line: 'Vibe-coded an app and put it on GitHub?', big: 'Look@Look for@+ *.env*@+', bigSize: 150, bigTop: 560, hero: { html: FILES, w: 640, top: 960, rot: -3 } },
  { type: 'punch', at: "If it's there", text: 'Public@+ repo?@+ / *Every*@every *key*@key / is@is *public*@public too@too', size: 104, top: 340, img: { html: ENV, w: 900, top: 1040, rot: 2 } },
  { type: 'fact', at: 'And deleting', kicker: 'Deleting the file', title: 'doesn’t@doesn\'t fix@fix it@it', titleSize: 100, obj: { html: HIST, w: 760, top: 860, exampleDy: 200 }, setup: "it's still in your", number: '*commit*@commit *history*@history', numberSize: 90 },
  { type: 'quote', at: "GitHub's own", label: 'GitHub’s own docs:', bubbles: [['“Any sensitive data in the commit should be considered compromised.”', 'treat']] },
  { type: 'lesson', at: 'The fix', badge: 'THE FIX', head: 'Three@+ steps@+', headSize: 90, items: [ { n: '1', t: 'Make new keys', at: 'make' }, { n: '2', t: 'Add .env to .gitignore', at: 'add' }, { n: '3', t: 'Keep secrets in your host’s settings', at: 'keep' } ], itemsTop: 700 },
  { type: 'cta', at: 'Comment', follow: 'Comment “SAFE”', followSize: 100, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *full*@full *check*@check', size: 120 },
] };
