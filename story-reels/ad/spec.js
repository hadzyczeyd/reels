// Z-One direct ad · "Your website closes at four". Claims checked against z-one.dev (2026-11-26):
// full website in 48–72 hours; inquiries in one inbox with their source; the assistant drafts the reply in your tone, you send;
// customers book free slots themselves; websites from €500; platform free for the first 6 months.
// Images: real Z-One platform screens (z-one.dev demo video, example data), The Met Open Access CC0 (daguerreotype 291820, pocket watch 206812).
const Z = '<svg width="300" height="287" viewBox="175 188 649 622"><polygon fill="#C0522D" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#C0522D" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>';
const CONTACT = `<div style="filter:drop-shadow(0 24px 24px rgba(60,35,20,.3))"><div style="background:#FBF8F2;padding:44px 50px;clip-path:polygon(0 2%,30% 0,60% 1.5%,100% 0,99% 40%,100% 100%,62% 98%,28% 100%,0 98%,1% 50%);font:600 50px/1.5 Archivo;color:#2A1A12">
  <div style="font:800 62px Archivo">Contact us</div><div>☎ 033 000 000</div><div style="color:#C0522D">Mon–Fri · 8:00–16:00</div><div style="color:#8C7E74;font-size:40px">No online booking</div></div></div>`;
window.SPEC = { tail: 1.4, beats: [
  { type: 'hook', at: 'Your', ghost: 'CLOSED', line: 'Your website closes at', big: '*4*@four *P.M.*@+', bigSize: 210,
    sign: { text: 'CLOSED', at: 'closes', x: 560, y: 700 }, hero: { img: 'watch_cut.png', paper: true, h: 900, drop: 120, rot: -8 } },
  { type: 'punch', at: 'Your customers', text: 'Your@Your customers@customers / *don\'t.*@don\'t', size: 150, top: 470,
    img: { img: 'watch_cut.png', paper: true, w: 420, top: 900, rot: 12 } },
  { type: 'person', at: 'This', name: '11:00@eleven PM@night', photo: { img: 'man_sq.jpg', paper: true }, turn: ['Ready to book', 'ready'], turnTop: 1250 },
  { type: 'fact', at: 'He got', kicker: 'He got', title: 'a@a phone@phone number@number', obj: { html: CONTACT, w: 760, top: 830, exampleDy: 230 }, number: 'and *office*@office *hours.*@hours', numberSize: 90 },
  { type: 'punch', at: 'So he', text: 'So he booked / *someone*@someone *else.*@else', size: 112, top: 330,
    img: { img: 'man_sq.jpg', paper: true, mode: 'photo', w: 540, top: 640, rot: 4, grey: 'booked' }, stamp: { text: 'Booked elsewhere', at: 'someone', top: 1000 } },
  { type: 'punch', at: 'Z-One', text: '*Z-One*@Z-One fixes@fixes that.@that', size: 108, top: 380, logo: Z, logoTop: 700 },
  { type: 'number', at: 'We build', label: 'We build your full website in', count: { from: 0, to: 72, at: 'forty-eight', dur: 1.3, size: 230, suffix: ' h' }, unit: '*48–72*@+ hours@hours', numTop: 500,
    shot: { img: 'site.png', w: 880, top: 1010, rot: -3, note: 'Real Z-One build · example business' } },
  { type: 'fact', at: 'Every', kicker: 'Every inquiry', title: 'one@one inbox@inbox', obj: { img: 'leads.png', paper: true, mode: 'photo', w: 800, top: 820, rot: -2 },
    note: 'Real Z-One screen · example data', noteTop: 1140, number: 'you see *where*@where it@it came@came from@from', numberSize: 80 },
  { type: 'fact', at: 'The assistant', kicker: 'The assistant', title: 'drafts@drafts the@the reply@reply', obj: { img: 'reply.png', paper: true, mode: 'photo', w: 780, top: 820, rot: 2 },
    note: 'Real Z-One screen · example data', noteTop: 1150, setup: 'in your tone.', number: 'You just press *send.*@send', numberSize: 88 },
  { type: 'fact', at: 'Customers', kicker: 'Customers pick a free slot', title: 'book@book themselves@themselves', titleSize: 64, obj: { img: 'booking.png', paper: true, mode: 'photo', w: 480, top: 840, rot: -3 },
    note: 'Real Z-One screen · example data', noteTop: 1215, number: 'even at *midnight.*@midnight', numberSize: 96 },
  { type: 'number', at: 'Websites', label: 'Websites start at', count: { from: 0, to: 500, at: 'five', dur: .9, size: 260, prefix: '€' }, unit: 'platform *free*@free for *6*@six *months*@months', numTop: 520,
    shot: { img: 'site.png', w: 700, top: 1080, rot: 4, tape: true } },
  { type: 'cta', at: 'Start your', follow: 'z-one.dev', tomorrow: 'Start@Start your project at', text: 'Your@z-one full@+ website@+ in@+ *48–72*@+ *hours*@+', size: 84 },
] };
