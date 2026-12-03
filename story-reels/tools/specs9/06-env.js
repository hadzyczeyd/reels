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
