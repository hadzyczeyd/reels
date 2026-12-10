window.SPEC = { theme: 'bwp', tail: 1.4, beats: [
  { type: 'hook', instant: true, at: 'Ova stranica', ghost: 'CASE STUDY', line: 'Ova stranica prodaje kutije.', big: 'Nema@nema *shopa.*@shopa', bigSize: 170, bigTop: 450, hero: { html: PHONE('scroll', 0), w: 440, top: 840, rot: -3 } },
  { type: 'punch', at: 'Namjerno', text: 'Namjerno.@namjerno', size: 150, top: 520, stamp: { text: 'Po narudžbi', at: 'namjerno', top: 860 } },
  { type: 'fact', at: 'Svaka kutija', kicker: 'Svaka@svaka kutija@kutija po@po narudžbi@narudžbi', title: 'Jedan@jedan *posao:*@posao / mjere@mjere', titleSize: 96, obj: { img: 'slanje-bijela-otvorena.webp', paper: true, w: 560, top: 960 } },
  { type: 'punch', at: 'Izaberete vrstu', text: 'Vrsta,@vrstu boja,@boju / *mjere*@mjere → crtež@crtež', size: 84, top: 230, img: { html: PHONE('form', 0, 30), w: 460, top: 470, rot: -2 } },
  { type: 'punch', at: 'Jedan dodir', text: 'Jedan@jedan *dodir*@dodir / poruka@poruka spremna@spremna', size: 96, top: 250, img: { html: PHONE('form', 0, 175), w: 460, top: 520, rot: 2 } },
  { type: 'lesson', at: 'Pitanja koja', badge: 'ČESTA PITANJA', head: 'Odgovor@+ prije@+ *pitanja*@+', headSize: 72, items: [ { n: '1', t: 'Koliko košta kartonska kutija?', at: 'ljudi' }, { n: '2', t: 'Postoji li minimalna količina?', at: 'kupovine' }, { n: '3', t: 'U kojim bojama su kutije?', at: 'odgovor' } ], itemsTop: 700, itemSize: 50 },
  { type: 'fact', at: 'A Google', kicker: 'Google@google &@+ AI@ai alati@alati čitaju', title: 'iste@iste / *odgovore*@odgovore', titleSize: 100, obj: { html: LD, w: 760, top: 930, example: false } },
  { type: 'cta', at: 'Želite stranicu', follow: 'Komentarišite “ZONE”', followSize: 84, tomorrow: 'želite@želite ovakvu@stranicu stranicu?@+', text: 'javiću@javiću vam@vam se@se u@u *poruci*@poruci', size: 100 },
] };
SPEC.ball = [ { t: .5, target: 'w:shopa.' }, { at: 'namjerno', target: 'w:Namjerno.' }, { at: 'svaka', target: 'w:Svaka' }, { at: 'posao', target: 'w:posao:' }, { at: 'mjere.', target: 'w:mjere' },
  { at: 'vrstu', target: 'w:Vrsta,' }, { at: 'boju', target: 'w:boja,' }, { at: 'mjere', target: 'w:mjere' }, { at: 'crtež', target: 'w:crtež' }, { at: 'dodir', target: 'w:dodir' }, { at: 'spremna', target: 'w:spremna' },
  { at: 'ljudi', target: 'card:0', dx: -372 }, { at: 'kupovine', target: 'card:1', dx: -372 }, { at: 'odgovor.', target: 'card:2', dx: -372 }, { at: 'google', target: 'w:Google' }, { at: 'odgovore', target: 'w:odgovore' },
  { at: 'stranicu', target: 'w:ovakvu' }, { at: 'zone', target: '.box', dx: 330 }, { at: 'poruci', target: 'w:poruci' } ];
