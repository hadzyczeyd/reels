// v3 · 05 Shopify: he didn't like his store software. Facts: Wikipedia "Shopify", "Tobias Lütke" (checked 2026-11-25).
// UI mock-ups are labelled "Example". Photos: Wikimedia Commons, credits in img/credits.json and CREDITS.txt.
const CODE = `<div class="card" style="padding:34px 40px;background:#2E1610;border-color:#2E1610;font:500 36px/1.55 ui-monospace,Menlo,monospace;color:#F4EBE2"><div><span style="color:#E0704A">class</span> Store</div><div>&nbsp;&nbsp;<span style="color:#E0704A">def</span> checkout</div><div>&nbsp;&nbsp;&nbsp;&nbsp;cart.pay!</div><div>&nbsp;&nbsp;<span style="color:#E0704A">end</span></div><div><span style="color:#E0704A">end</span></div></div>`;
window.SPEC = { tail: 1.2, beats: [
  { type: 'hook', at: 'Shopify', ghost: 'SNOWDEVIL', line: 'Shopify exists because', big: '*one*@one *programmer*@programmer', bigSize: 118, sub: "didn't like his store software", subTop: 620,
    hero: { art: 'snowboard', w: 880, top: 980, rot: -10 } },
  { type: 'fact', at: 'In 2004,', kicker: 'In 2004', title: 'Snowdevil@Snowdevil', obj: { art: 'snowboard', w: 640, top: 830, rot: -12 }, setup: 'an online', number: '*snowboard*@snowboard shop@shop' },
  { type: 'person', at: 'Lutke looked', name: 'Tobias@Lutke Lütke@+', photo: { initials: 'TL' }, bold: 'looked@looked at@at the@the store@e-commerce tools@tools', turn: ["Didn't like any", 'any'] },
  { type: 'fact', at: 'So he', kicker: 'So he built', title: 'his@his own@own', obj: { html: CODE, w: 600, top: 820 }, setup: 'with Ruby on Rails', number: '*2*@Two months@months later: live@live', numberSize: 84 },
  { type: 'fact', at: 'Soon', kicker: 'Soon after', title: 'stopped@stopped snowboards@snowboards', titleSize: 56, obj: { art: 'snowboard', w: 560, top: 830, rot: -12, grey: 'stopped' }, setup: 'started selling', number: 'the *store*@store *software*@software', numberSize: 84 },
  { type: 'payoff', at: 'In two', top: 'In@In 2006@two they@they called@called it@it *Shopify*@Shopify', obj: { art: 'laptop', shop: true, w: 460 }, objAt: 'The', last: 'Never@never the@+ snowboards.@+', pay: 'The@business store.@store' },
  { type: 'lesson', at: 'So write', head: 'Write down what *annoys*@annoys you most', items: [ { t: 'If it annoys you…', at: 'If' }, { t: '…it annoys others too', at: 'others' }, { t: 'That\'s your next <b class="rust">offer</b>', at: 'offer' } ], itemsTop: 780 },
  { type: 'cta', at: 'Follow', tomorrow: 'Tomorrow:@Tomorrow', text: 'the@The *10*@10 days@Days that@That built@Built the@the web@Web' },
] };
