window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', instant: true, at: 'Type', ghost: 'HTTP', line: 'Type this in front of your website:', big: '*http://*@Type', bigSize: 170, bigTop: 520, hero: { html: EXW(BAR('http://citybakery.ba', true)), w: 900, top: 960, rot: -2 } },
  { type: 'punch', at: 'If Chrome', text: 'Chrome@Chrome says@says / *Not*@not *secure?*@secure', size: 120, top: 360, img: { html: EXW(BAR('http://citybakery.ba', true)), w: 880, top: 900, rot: 2 }, stamp: { text: 'Customers see it', at: 'customers', top: 1260 } },
  { type: 'fact', at: 'Since', kicker: 'Since@since *2018*@2018', title: 'every@every page@page / without@without *HTTPS*@https', titleSize: 92, obj: { html: BAR('http://citybakery.ba', true), w: 760, top: 900, exampleDy: 120 } },
  { type: 'punch', at: 'Most sites', text: 'Most@most sites@sites have@have it@HTTPS / the@the *old*@old *address*@address', size: 104, top: 360, img: { html: EXW(BIZCARD('http://citybakery.ba')), w: 700, top: 860, rot: -4 } },
  { type: 'punch', at: 'If it', text: 'Old@old link,@link old@old flyer,@flyer / old@old *card*@card', size: 104, top: 360, img: { html: EXW(BAR('http://citybakery.ba', true)), w: 860, top: 920, rot: 3 }, stamp: { text: 'Not secure', at: 'version', top: 1280 } },
  { type: 'lesson', at: 'The fix', badge: 'THE FIX', head: 'One@+ *redirect*@+', headSize: 96, items: [ { n: '1', t: 'http → https, at your host', at: 'host' }, { n: '2', t: 'Type http:// again', at: 'type' } ], itemsTop: 720, itemSize: 58 },
  { type: 'cta', at: 'Send this', follow: 'Send this', followSize: 110, tomorrow: 'to@to someone@someone who@who still@still', text: 'prints@prints it@website on@on *business*@business *cards*@cards', size: 100 },
] };
SPEC.ball = [ { t: .5, target: '#ns', dx: -60 }, { at: 'website.', target: 'w:http://' }, { at: 'secure,', target: 'w:secure?' }, { at: 'customers', target: '.stampbox' }, { at: '2018,', target: 'w:2018' }, { at: 'HTTPS.', target: 'w:HTTPS' },
  { at: 'old', target: 'w:old' }, { at: 'link,', target: 'w:link,' }, { at: 'flyer,', target: 'w:flyer,' }, { at: 'card', target: 'w:card' }, { at: 'version.', target: '.stampbox' }, { at: 'redirect.', target: 'w:redirect' },
  { at: 'host.', target: 'card:0', dx: -372 }, { at: 'type', target: 'card:1', dx: -372 }, { at: 'prints', target: 'w:prints' }, { at: 'cards.', target: 'w:cards' } ];
