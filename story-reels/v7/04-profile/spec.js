// shared Example mock-ups for v7 (black-and-white). All business names and numbers are examples.
window.MK = {
  card: (inner, pad = '30px 36px') => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:${pad};font:500 34px/1.5 Archivo;color:#111">${inner}</div></div>`,
  code: (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 40px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`,
  serp: (title, url, desc) => MK.card(`<div style="font:500 26px Archivo;color:#777">${url}</div><div style="font:600 44px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px">${title}</div><div style="font:400 30px/1.4 Archivo;color:#666">${desc}</div>`),
  phone: (inner, w = 'auto') => `<div style="position:relative;filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><img src="v7/04-profile/img/phone.png" style="width:100%;display:block"><div style="position:absolute;left:17%;right:17%;top:17%;bottom:11%;display:flex;flex-direction:column;gap:14px">${inner}</div></div>`,
};
const BOX = MK.card(`<div style="font:800 44px Archivo">City Auto Care</div><div style="color:#777;font-size:30px">Car repair · Sarajevo</div><div style="margin-top:14px;font:600 34px Archivo">Hours: <span style="background:#ddd;padding:0 10px">Closed today</span></div><div style="font:600 34px Archivo">Phone: 033 000 000</div>`);
const SRC = MK.card(['Source 1', 'Source 2', 'Source 3'].map(x => `<div style="border:2px dashed #999;border-radius:12px;padding:12px 18px;margin:8px 0;color:#777">${x}</div>`).join('') + '<div style="text-align:center;font:800 40px Archivo;margin-top:10px">↓ one box</div>');
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Google your', ghost: 'HOURS', line: 'Google your business on your phone.', big: 'Check@Check the@the *hours*@hours', bigSize: 140, bigTop: 560, hero: { html: BOX, w: 760, top: 980, rot: -3 } },
  { type: 'fact', at: 'See, Google', kicker: 'Google builds that box from', title: 'many@many sources@sources', obj: { html: SRC, w: 620, top: 860, exampleDy: 320 }, number: 'not@not just@just *you*@you', numberSize: 96 },
  { type: 'punch', at: 'Sometimes it', text: 'It@it can@+ *merge*@merges / two@+ businesses@businesses / into@into one@one', size: 110, top: 380, img: { img: 'stamp.png', paper: true, w: 320, top: 1120, rot: -10 } },
  { type: 'punch', at: 'meaning the', text: 'The@the hours@hours they@+ see / might@might not@not be@be *yours.*@yours', size: 106, top: 380, img: { img: 'clock.png', paper: true, w: 440, top: 980, rot: 6 } },
  { type: 'lesson', at: 'You can', badge: 'TAKE IT OVER', head: 'In@+ *Google*@+ *Business*@+ *Profile*@+', headSize: 64, items: [ { n: '1', t: 'Claim the listing', at: 'Claim' }, { n: '2', t: 'Verify it', at: 'verify' }, { n: '3', t: 'Add hours, phone, category, photos', at: 'add' } ], itemsTop: 720 },
  { type: 'fact', at: 'Then search', kicker: 'Then', title: 'search@search yourself@yourself again@again', titleSize: 54, obj: { img: 'phone.png', paper: true, w: 300, top: 860, rot: 5 } },
  { type: 'cta', at: 'Comment Profile', follow: 'Comment “PROFILE”', followSize: 90, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *checklist*@checklist', size: 110 },
] };
