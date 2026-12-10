// v11 shared helpers (Šeher Karton case study). Phone frames play real frame sequences (v11/seq/*).
const SQ = { form: [229, 780, 1688], scroll: [204, 780, 1688], 'A-20-kutija': [450, 480, 854], 'C-isti-poklon': [390, 480, 854], 'D-vas-proizvod': [396, 480, 854] };
const PHONE = (seq, off = 0, from = 0, id = '') => { const [n, w, h] = SQ[seq]; return `<div ${id ? `data-b="${id}"` : ''} style="filter:drop-shadow(0 30px 30px rgba(0,0,0,.30))"><div style="background:#111;border-radius:64px;padding:16px;border:3px solid #111"><div style="border-radius:50px;overflow:hidden;background:#000;line-height:0"><canvas data-seq="v11/seq/${seq}" data-n="${n}" data-off="${off}" data-from="${from}" width="${w}" height="${h}" style="width:100%;display:block"></canvas></div></div></div>`; };
const PHONES3 = (off = 0) => `<div style="display:flex;gap:26px;align-items:center"><div style="flex:1;transform:rotate(-5deg) translateY(40px)">${PHONE('A-20-kutija', off, 0, 'pa')}</div><div style="flex:1">${PHONE('C-isti-poklon', off, 0, 'pc')}</div><div style="flex:1;transform:rotate(5deg) translateY(40px)">${PHONE('D-vas-proizvod', off, 0, 'pd')}</div></div>`;
const PECAT = `<img src="v11/img/pecat.webp" style="width:340px;display:block">`;
const PHOTO = (f, w = '100%') => `<div style="filter:drop-shadow(0 26px 26px rgba(60,35,20,.30))"><div style="background:#FBF8F2;padding:18px;transform:rotate(-2deg)"><img src="v11/img/${f}" style="width:${w};display:block"></div></div>`;
const CUT = f => `<img src="v11/img/${f}" style="width:100%;display:block;filter:drop-shadow(0 28px 24px rgba(60,35,20,.35))">`;
const CODE = (lines) => `<div style="filter:drop-shadow(0 24px 24px rgba(60,35,20,.25))"><div style="background:#111;color:#bbb;border-radius:22px;padding:30px 34px;font:500 34px/1.45 ui-monospace,Menlo,monospace;white-space:pre-wrap">${lines}</div></div>`;
const LD = CODE(`{ "@type": "<b style="color:#fff">FAQPage</b>",\n  "mainEntity": [{\n    "@type": "<b style="color:#fff">Question</b>",\n    "name": "Koliko košta\n      kartonska kutija?" }]}`);
window.SPEC = { theme: 'bwp', tail: 1.3, beats: [
  { type: 'hook', instant: true, at: 'This website', ghost: 'CASE STUDY', line: 'This website sells boxes.', big: 'No@no *shop.*@shop', bigSize: 170, bigTop: 450, hero: { html: PHONE('scroll', 0), w: 440, top: 720, rot: -3 } },
  { type: 'punch', at: 'That\'s on', text: 'On@on purpose.@purpose', size: 150, top: 520, stamp: { text: 'Made to order', at: 'purpose', top: 860 } },
  { type: 'fact', at: 'Shaher', kicker: 'Every@every box@box to@to order', title: 'One@one *job:*@job / measurements@measurements', titleSize: 84, obj: { img: 'slanje-bijela-otvorena.webp', paper: true, w: 560, top: 960 } },
  { type: 'punch', at: 'Pick the', text: 'Type,@type color,@color / *size*@size → drawing@drawing', size: 84, top: 230, img: { html: PHONE('form', 0, 30), w: 460, top: 470, rot: -2 } },
  { type: 'punch', at: 'One tap', text: 'One@one *tap*@tap / message@message ready@ready', size: 96, top: 250, img: { html: PHONE('form', 0, 175), w: 460, top: 520, rot: 2 } },
  { type: 'lesson', at: 'The questions', badge: 'FAQ', head: 'Answered@questions before@+ anyone@+ *asks*@+', headSize: 72, items: [ { n: '1', t: 'How much does a box cost?', at: 'people' }, { n: '2', t: 'Is there a minimum order?', at: 'before' }, { n: '3', t: 'What colors are there?', at: 'already' } ], itemsTop: 700, itemSize: 52 },
  { type: 'fact', at: 'and Google', kicker: 'Google@google &@+ AI@ai tools@tools read', title: 'the@the same@same / *answers*@answers', titleSize: 100, obj: { html: LD, w: 760, top: 930, example: false } },
  { type: 'cta', at: 'Want a', follow: 'Comment “ZONE”', followSize: 100, tomorrow: 'want@want a@a site@site like@+ this?@well', text: 'I’ll@I\'ll *message*@message you@you', size: 110 },
] };
SPEC.ball = [ { t: .5, target: 'w:shop.' }, { at: 'purpose', target: 'w:purpose.' }, { at: 'every', target: 'w:Every' }, { at: 'job', target: 'w:job:' }, { at: 'measurements', target: 'w:measurements' },
  { at: 'type', target: 'w:Type,' }, { at: 'color', target: 'w:color,' }, { at: 'size', target: 'w:size' }, { at: 'drawing', target: 'w:drawing' }, { at: 'tap', target: 'w:tap' }, { at: 'ready', target: 'w:ready' },
  { at: 'people', target: 'card:0', dx: -372 }, { at: 'before', target: 'card:1', dx: -372 }, { at: 'already', target: 'card:2', dx: -372 }, { at: 'google', target: 'w:Google' }, { at: 'answers', target: 'w:answers' },
  { at: 'site', target: 'w:site' }, { at: 'zone', target: '.box', dx: 330 }, { at: 'message', target: 'w:message' } ];
