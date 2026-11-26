// Z-One direct ad v2 · "Three months for a website? We do it in 72 hours." Claims checked against z-one.dev (2026-11-26):
// full website in 48–72 hours after the content is in; built for the business; Z-One platform with assistant, content/marketing
// (weekly post ideas), tasks, team, Monday report; websites from €500; platform free for the first 6 months.
// Images: real Z-One platform screens from the z-one.dev demo video (example data); The Met Open Access CC0 pocket watch (206812).
const Z = '<svg width="300" height="287" viewBox="175 188 649 622"><polygon fill="#C0522D" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#C0522D" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>';
const QUOTE = `<div style="filter:drop-shadow(0 24px 24px rgba(60,35,20,.3))"><div style="background:#FBF8F2;padding:46px 54px;clip-path:polygon(0 2%,30% 0,60% 1.5%,100% 0,99% 40%,100% 100%,62% 98%,28% 100%,0 98%,1% 50%);font:600 46px/1.5 Archivo;color:#2A1A12">
  <div style="font:900 70px Archivo;letter-spacing:.06em">QUOTE</div><div style="color:#8C7E74">Website · draft 3</div><div style="color:#8C7E74">Meeting next week?</div><div style="height:14px;background:#E6CDB6;border-radius:7px;margin:18px 0 10px;width:90%"></div><div style="height:14px;background:#E6CDB6;border-radius:7px;width:70%"></div></div></div>`;
const shot = (img, w, rot) => ({ img, paper: true, mode: 'photo', w: Math.min(w * 1.15, 740), top: 880, rot });
const NOTE = 'Real Z-One screen · example data';
window.SPEC = { tail: 1.4, beats: [
  { type: 'punch', at: 'Three months', text: '*3*@Three MONTHS@months / for@for a@a website?@website', size: 190, top: 330,
    img: { img: 'watch_cut.png', paper: true, w: 360, top: 1190, rot: -10 }, stamp: { text: 'Too slow', at: 'website', top: 880 } },
  { type: 'number', at: 'We do', label: 'We do it in', count: { from: 0, to: 72, at: '72', dur: .9, size: 300, suffix: ' h' }, unit: '*hours.*@hours', numTop: 470,
    shot: { img: 'site.png', w: 860, top: 1060, rot: -3, note: 'after we have your texts, photos and logo', noteTop: 1500 } },
  { type: 'punch', at: 'Not a', text: 'Not@Not a@a ~template.~@template', size: 150, top: 380, img: { img: 'site.png', paper: true, mode: 'photo', w: 900, top: 760, rot: 3 } },
  { type: 'fact', at: 'live while', kicker: 'Live, while others are still sending', title: 'quotes@quotes', titleSize: 110, obj: { html: QUOTE, w: 640, top: 830, exampleDy: 260, grey: 'quotes' } },
  { type: 'punch', at: 'And we', text: "And we don't stop / at the *website.*@website", size: 112, top: 520 },
  { type: 'punch', at: 'You get', text: 'You@You get@get *Z-One*@Z1', size: 140, top: 360, logo: Z, logoTop: 720 },
  { type: 'fact', at: 'your whole', kicker: 'Your whole business', title: 'in@in one@one place@place', obj: shot('dashboard.png', 700, -2), note: NOTE, noteTop: 1400 },
  { type: 'fact', at: 'an assistant', kicker: 'An assistant that', title: 'writes@writes with@with you@you', obj: shot('reply.png', 780, 2), note: NOTE, noteTop: 1230 },
  { type: 'fact', at: 'a marketing', kicker: 'A marketing advisor', title: 'plans@plans your@your posts@posts', obj: shot('marketing.png', 700, -2), note: NOTE, noteTop: 1490 },
  { type: 'fact', at: 'a task', kicker: 'A task manager', title: 'for@for your@your team@team', obj: shot('tasks.png', 800, 2), note: NOTE, noteTop: 1230 },
  { type: 'fact', at: 'and a report', kicker: 'And a report', title: 'every@every Monday@Monday', obj: shot('report.png', 560, -3), note: NOTE, noteTop: 1440 },
  { type: 'number', at: 'Websites from', label: 'Websites from', count: { from: 0, to: 500, at: 'five', dur: .8, size: 280, prefix: '€' }, unit: 'platform *free*@free for *6*@six *months*@months', numTop: 500,
    shot: { img: 'dashboard.png', w: 560, top: 1050, rot: 4 } },
  { type: 'punch', at: 'You can', text: 'You can / keep *waiting.*@waiting', size: 150, top: 560 },
  { type: 'punch', at: 'Your competitors', text: 'Your competitors / *won\'t.*@won\'t', size: 150, top: 480, img: { img: 'watch_cut.png', paper: true, w: 380, top: 980, rot: 14 } },
  { type: 'cta', at: 'Z one', follow: 'z-one.dev', tomorrow: 'Start@Z your@+ project@+ at@+', text: 'Your website in *72*@dot *hours*@+', size: 96 },
] };
