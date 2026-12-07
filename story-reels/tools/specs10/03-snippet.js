const SNIP = (title, desc, cut) => MK.card(`<div style="width:540px"><div style="font:500 28px Archivo;color:#777">citybakery.ba</div><div style="font:600 46px/1.2 Archivo;color:#1a1a1a;text-decoration:underline;margin:6px 0 10px"><span data-b="title">${title}</span></div><div data-b="desc" data-shake="0.5,16.6" style="font:400 32px/1.4 Archivo;color:#666;${cut ? 'background:#E8E8E8;outline:6px solid #E8E8E8' : ''}">${desc}</div></div>`);
const BAD = SNIP('Home', 'We use cookies to improve your experience. Accept all · Manage settings…', true);
const GOOD = SNIP('City Bakery | Fresh Bread in Sarajevo', 'Bread, pastries and cakes baked every morning in Grbavica. Order by 9 am, pick up by noon.', false);
const META = MK.code(`&lt;meta name="<b style="color:#fff">description</b>"\n  content="Bread, pastries and\n  cakes baked every morning..."&gt;`);
window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', instant: true, at: 'Google wrote', ghost: 'GOOGLE', line: 'Google wrote a sentence about your business.', big: 'You@+ *never*@+ *approved*@+ it.@+', bigSize: 120, bigTop: 540, hero: { html: EXW(BAD), w: 820, top: 900, rot: -2 } },
  { type: 'punch', at: 'Search', text: 'Read@read the@the *grey*@gray *text*@text / under@under your@your link@link', size: 100, top: 360, img: { html: EXW(BAD), w: 800, top: 860, rot: 2 } },
  { type: 'fact', at: 'Google mostly', kicker: 'Google@Google mostly@mostly takes@takes it@text', title: 'from@from your@your / *page*@page', titleSize: 104, obj: { img: 'laptop.png', paper: true, w: 620, top: 900 } },
  { type: 'punch', at: 'Sometimes', text: 'Sometimes@sometimes / a@a *description*@description / you@you *wrote*@wrote', size: 108, top: 420, img: { html: EXW(META), w: 800, top: 1060, rot: -2 } },
  { type: 'punch', at: 'No description', text: 'No@no description@description / +@+ a@a *cookie*@cookie *notice?*@notice', size: 100, top: 360, img: { html: EXW(BAD), w: 800, top: 860, rot: -3 }, stamp: { text: 'Your sentence', at: 'sentence', top: 1280 } },
  { type: 'lesson', at: 'The fix', badge: 'THE FIX', head: 'Give@+ Google@+ a@+ *better*@+ one@+', headSize: 84, items: [ { n: '1', t: 'Write a meta description', at: 'meta' }, { n: '2', t: 'First paragraph: what + where', at: 'paragraph' } ], itemsTop: 720, itemSize: 58 },
  { type: 'fact', at: 'Then Google', kicker: 'Then@then Google@Google has@has', title: 'something@something / *better*@better', titleSize: 100, obj: { html: GOOD, w: 800, top: 880, exampleDy: 250 } },
  { type: 'cta', at: 'Comment', follow: 'Comment “GOOGLE”', followSize: 84, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *template*@template', size: 120 },
] };
SPEC.ball = [ { t: .5, target: '#desc' }, { at: 'never', target: 'w:never' }, { at: 'approved', target: 'w:approved' }, { at: 'gray', target: 'w:grey' }, { at: 'link.', target: '#title' }, { at: 'page', target: 'w:page' },
  { at: 'description', target: 'w:description' }, { at: 'wrote', target: 'w:wrote' }, { at: 'cookie', target: 'w:cookie' }, { at: 'sentence.', target: '.stampbox' }, { at: 'meta', target: 'card:0', dx: -372 }, { at: 'paragraph', target: 'card:1', dx: -372 },
  { at: 'better', target: 'w:better' }, { at: 'template.', target: 'w:template' } ];
