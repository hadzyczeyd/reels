// SITEMAP reel. Word indexes refer to words.js (voice-over timings).
const DUR = 29.3;
const SITE = 'yourbusiness.com';
const xmlPage = (rows) => (c, W2) => {   // a sitemap.xml as the browser shows it
  c.fillStyle = '#111'; c.font = "600 25px JB"; let y = 330;
  c.fillStyle = '#777'; c.fillText('<urlset>', 60, y); y += 54;
  rows.forEach((r) => { c.fillStyle = '#777'; c.fillText('<url><loc>', 80, y); c.fillStyle = '#111'; c.font = "800 30px 'Inter Tight'"; c.fillText(r, 100, y + 44); c.font = "600 25px JB"; y += 120; });
  c.fillStyle = '#777'; c.fillText('</urlset>', 60, y);
};
const notFound = (c) => { c.fillStyle = '#111'; c.font = "800 220px 'Inter Tight'"; c.fillText('404', 60, 620); c.font = "800 58px 'Inter Tight'"; c.fillText('Page not found', 66, 720); };

// 1. hook: the 3D phone types /sitemap.xml
{
  const S = scene(0, 4.4, { noCut: true, cam: { s0: 1.0, s1: 1.1, y0: 0, y1: -30 } });
  label(S, .1, 70, 70, 'Website check\nin 5 seconds', { size: 22, wt: 800 }); label(S, .1, 70, 132, 'by z-one.dev', { size: 15 });
  badge(S, .15, 950, 60, '02'); label(S, .1, 860, 140, 'tip / 002', { size: 15 });
  bigWord(S, .05, 'sitemap.xml', 1480, { x0: 40, x1: -900, size: 480 });
  circle(S, .3, 560, 1150, 360, { instant: true });
  dottedRing(S, .35, 560, 1150, 460, { spin: 10 });
  circle(S, .55, 900, 1560, 40, { at: 1.6 });
  const full = SITE + '/sitemap.xml';
  phone(S, .65, 560, 1790, 430, { ry0: -22, ry1: -8, rz: -4, state: (t) => ({ url: t < 1 / 60 ? full : SITE + typed('/sitemap.xml', 1.68, 3.9, t), caret: t > 1 / 60 && t < 4.0, page: 'blank' }) });
  barcode(S, .45, 70, 1690, 240, 46, 6); label(S, .45, 70, 1770, 'Illustration', { size: 14, ls: .14 });
  glitch(S, .8, 220, 700, 640, 500, { bursts: [[3.36, 3.6]] });
  kinetic(S, .3, 70, 330, [{ a: 0, b: 2, size: 78, wt: 300 }, { a: 4, b: 7, size: 150, wt: 800, mt: -8, txt: ['/sitemap', '.xml'], times: [1.68, 3.36], pink: [1], gap: 0 }], { cover: true, from: 0 });
  for (let i = 0; i < 12; i++) cue(1.68 + i * .18, i % 2 ? 'type1' : 'type2', -16, 1 + (i % 3) * .05);
}
// 2. five seconds (old Krea clock, new crop)
quickSecs(4.4, 5.6, 8, 9, '00:05', { img: 'clock.png', w: 560, rot: -8, l1: 'T-minus 00:05' });
// 3. see a list of your pages? NEW Krea: man unrolling an endless list
{
  const S = scene(5.6, 10.16, { cam: { s0: 1.0, s1: 1.12, x0: 20, x1: -20 } });
  rect(S, .15, 300, 640, 470, 980, { at: 5.6, from: 'top' });
  rect(S, .2, 250, 590, 570, 1080, { stroke: '#111', sw: 2, instant: true, sfx: false });
  bigWord(S, .05, 'pages.', 1500, { x0: 80, x1: -420, size: 540 });
  img(S, .6, 'scroll.png', 520, 1850, 720, { drift: [6, 0, 1.3] });
  [['/', 6.24, 1250], ['/about', 6.5, 1360], ['/services', 6.75, 1470], ['/contact', 7.0, 1580]].forEach(([p, at, yy], i) => {
    leader(S, .7, 640, yy - 40 + i * 6, 820, yy - 120, at); label(S, .7, 830, yy - 140, p, { size: 22, wt: 800, upper: false, at: at + .2, css: 'background:#fff;padding:6px 12px;border-radius:99px' });
  });
  label(S, .1, 70, 70, 'Fig. 1', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'a sitemap is a list of your pages', { size: 15 });
  label(S, .1, 860, 1800, 'Illustration', { size: 14, ls: .14 });
  star(S, .7, 900, 640, 36, { at: 6.96, color: PINK });
  kinetic(S, .3, 70, 280, [{ a: 10, b: 13, size: 78, wt: 300 }, { a: 14, b: 16, size: 150, wt: 800, mt: -6, pink: [16] }], { to: 7.6 });
  kinetic(S, .3, 70, 280, [{ a: 17, b: 21, size: 78, wt: 300 }, { a: 22, b: 24, size: 150, wt: 800, mt: -6 }], { from: 7.6 });
  cue(6.96, 'success', -13);
}
// 4. got an error? try sitemap_index.xml (3D phone, black)
{
  const S = scene(10.16, 14.64, { dark: true, flash: true, cam: { s0: 1.08, s1: 1.0, x0: -20, x1: 20, r0: 1, r1: -1 } });
  bigWord(S, .05, '404 / 200', 1420, { x0: -100, x1: -700, size: 480, color: '#1f1f1f' });
  circle(S, .2, 640, 1180, 330, { at: 11.2 });
  dottedRing(S, .3, 640, 1180, 430, { color: '#fff', spin: -10 });
  phone(S, .65, 540, 1760, 380, { ry0: 20, ry1: 8, rz: 3, state: (t) => t < 11.6
    ? { url: SITE + '/sitemap.xml', page: notFound }
    : { url: SITE + '/' + typed('sitemap_index.xml', 11.6, 13.4, t), caret: t < 13.6, page: t > 13.7 ? xmlPage(['/page-sitemap.xml', '/post-sitemap.xml']) : 'blank' } });
  label(S, .3, 70, 1800, 'Illustration / the index file name depends on your setup', { size: 14, ls: .1 });
  glitch(S, .9, 150, 700, 760, 700, { bursts: [[10.48, 10.8]] });
  kinetic(S, .3, 70, 260, [{ a: 25, b: 27, size: 150, wt: 800, pink: [27] }], { to: 11.15 });
  kinetic(S, .3, 70, 260, [{ a: 28, b: 28, size: 78, wt: 300 }, { a: 29, b: 33, size: 112, wt: 800, mt: -6, txt: ['sitemap_index', '.xml'], times: [11.6, 13.68], gap: 0 }], { from: 11.15 });
  cue(10.48, 'error', -12);
  for (let i = 0; i < 10; i++) cue(11.6 + i * .18, i % 2 ? 'type1' : 'type2', -16, 1 + (i % 3) * .05);
  cue(13.7, 'success', -13);
}
// 5. still nothing? the 1507 world map (internet, public domain) + magnifier (old Krea)
{
  const S = scene(14.64, 20.64, { cam: { s0: 1.0, s1: 1.14, r0: -1, r1: 1.5 } });
  circle(S, .15, 760, 1000, 300, { at: 14.7 });
  bigWord(S, .05, 'on its own.', 1480, { x0: 60, x1: -1100, size: 420 });
  const wrap = h('div', 'position:absolute;left:110px;top:820px;width:860px;height:476px;perspective:1800px');
  const mp = h('img', 'width:100%;height:100%;object-fit:cover;box-shadow:0 40px 70px rgba(0,0,0,.45)'); mp.src = IMG + 'map.jpg'; wrap.appendChild(mp);
  add(S, .5, wrap, (t) => { const u = (t - S.t0) / 6; mp.style.transform = `rotateY(${lerp(22, -10, eio(u))}deg) rotateX(${lerp(14, 6, u)}deg) rotateZ(${lerp(-4, 2, u)}deg)`; });
  const mg = img(S, .8, 'magnifier.png', 0, 1500, 460, { rot: -18, drift: [10, 0, 1] });
  S.upd.push((t) => { const u = (t - S.t0) / 6; mg.style.left = lerp(150, 560, eio(u)) - 230 + 'px'; });
  label(S, .3, 70, 1800, 'Waldseemüller world map, 1507 / Library of Congress, public domain', { size: 14, ls: .08 });
  label(S, .1, 70, 70, 'without a sitemap', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'google explores by following links', { size: 15 });
  kinetic(S, .3, 70, 280, [{ a: 34, b: 35, size: 150, wt: 800 }], { to: 15.6 });
  kinetic(S, .3, 70, 260, [{ a: 36, b: 40, size: 72, wt: 300 }, { a: 41, b: 45, size: 130, wt: 800, mt: -6 }], { from: 15.6, to: 18.4 });
  kinetic(S, .3, 70, 260, [{ a: 46, b: 49, size: 72, wt: 300 }, { a: 50, b: 52, size: 140, wt: 800, mt: -6, pink: [52] }], { from: 18.4 });
  cue(14.7, 'page', -12); cue(18.48, 'slide', -14);
}
// 6a. most builders make one: the 3D phone explodes into its layers, each labelled with a builder
{
  const S = scene(20.64, 23.36, { dark: true, flash: true, cam: { s0: 1.0, s1: 1.08 } });
  bigWord(S, .05, 'auto.', 1500, { x0: 40, x1: -300, size: 560, color: '#1c1c1c' });
  circle(S, .15, 420, 1000, 260, { at: 20.7 });
  const L = [['WordPress', '/wp-sitemap.xml', 4, [1.7, .05, -2.6], 21.3, 640, 330], ['Shopify', '/sitemap.xml', 3, [1.6, .06, -1.0], 21.5, 640, 500],
             ['Wix', '/sitemap.xml', 2, [1.8, .3, .4], 21.7, 640, 670], ['Squarespace', '/sitemap.xml', 0, [1.7, .08, 2.2], 21.9, 640, 840]];
  phone3D(S, .6, 400, 1720, 700, 1200, { dist: 46, labels: L.map((l) => [l[0], l[1], l[2], l[3], l[4], l[5], l[6]]),
    screen: (c, W2, H2) => scrBrowser(c, W2, H2, SITE + '/sitemap.xml', xmlPage(['/', '/about', '/services', '/contact'])),
    pose: (t) => ({ ry: lerp(-42, -30, eio((t - S.t0) / 2.7)), rx: 22, rz: -6, ex: eio((t - 20.9) / 1.1) }) });
  label(S, .3, 70, 1800, 'Default sitemap paths. WordPress: without an SEO plugin', { size: 14, ls: .1 });
  kinetic(S, .3, 70, 220, [{ a: 53, b: 55, size: 72, wt: 300 }, { a: 56, b: 61, size: 104, wt: 800, mt: -6 }]);
  cue(20.95, 'holo', -15); cue(21.3, 'tick2', -12); cue(21.5, 'tick2', -12, 1.06); cue(21.7, 'tick2', -12, 1.12); cue(21.9, 'tick2', -12, 1.18);
}
// 6b. submit it once in Search Console (old Krea laptop + UI card)
{
  const S = scene(23.36, 26.48, { cam: { s0: 1.08, s1: 1.0, y0: -20, y1: 20 } });
  circle(S, .15, 330, 1200, 300, { at: 23.4 });
  bigWord(S, .05, 'submit.', 1420, { x0: -100, x1: -560, size: 560 });
  img(S, .45, 'laptop.png', 520, 1720, 900, { pop: .9, inAt: 23.36, inDur: .3 });
  card(S, .75, 380, 760, 620, 'Search Console / Sitemaps', [['Add a new sitemap'], ['URL', SITE + '/sitemap.xml']], 23.84, { rot: 2 });
  card(S, .8, 120, 1040, 420, 'Status', [['✓', 'Success']], 24.4, { rot: -2, pitch: 1.2 });
  label(S, .3, 70, 1800, 'Illustration', { size: 14, ls: .1 });
  label(S, .1, 70, 70, 'one time', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'google checks it again by itself', { size: 15 });
  kinetic(S, .3, 70, 260, [{ a: 62, b: 66, size: 78, wt: 300 }, { a: 67, b: 70, size: 120, wt: 800, mt: -6, keep: true, txt: ['in', 'Google', 'Search', 'Console'] }]);
  cue(24.4, 'success', -13);
}
endCard(26.48, 71, 72, 73, 78, 'SITEMAP', { n: '02' });
