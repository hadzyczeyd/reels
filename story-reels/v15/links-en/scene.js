// LINKS: answer to a comment, "how do I get backlinks for my website". Google spam policies: buying links for ranking is link spam.
// Screens and the ad card are illustrations.
const DUR = 30.3;
window.MOTION = .45;   // calmer than the six earlier v15 reels
const DOM = 'yourbusiness.com';
const pageHead = (c, W2, title) => { cText(c, title, 60, 330, "800 48px 'Inter Tight'", INK); };

// 1. hook: the comment
{
  const S = scene(0, 2.4, { bg: 'cream', cam: { s0: 1.0, s1: 1.1, ry0: -4, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, 'LINKS LINKS', 1480, { x0: 40, x1: -700, size: 520 });
  circle(S, .16, 660, 1240, 320, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1350, 380, 340, { color: EGG, cell: 20, op: .8, at: .2 });
  const bub = h('div', `position:absolute;left:110px;top:760px;width:760px;padding:26px 32px;background:#fff;border-radius:28px;box-shadow:18px 22px 0 rgba(57,34,56,.18);font:600 34px/1.3 'Inter Tight';color:${INK}`,
    `<div style="font:700 20px/1 'Inter Tight';letter-spacing:.12em;text-transform:uppercase;color:${RASPD};margin-bottom:14px">A comment on our last reel</div>how do i get backlinks for my website`);
  add(S, .5, bub, (t) => { const K = keys(t, [[0, { r: -4, s: 1 }], [.3, { r: -4, s: 1 }], [.6, { r: 0, s: 1.03 }], [2.4, { r: -1, s: 1 }]]); bub.style.transform = `rotate(${K.r}deg) scale(${K.s * (1 + punchAt(t, [WT(4)], .06))})`; });
  pic(S, .72, '@chain.png', 760, 1720, 420, { k: [[0, { x: 0, r: -4 }], [2.4, { x: -30, r: -2 }]], swing: [9, .8], duo: 'cream' });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'You asked', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 05', { size: 15 });
  vlabel(S, .2, 990, 1100, 'Backlinks · the safe way', { size: 15 });
  bokeh(S, .98, 4, 14);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 3, size: 110, wt: 300 }, { a: 4, b: 4, size: 160, wt: 800, mt: -4, pink: true }, { a: 5, b: 7, size: 90, wt: 300, mt: 4 }], { cover: true, from: 0, slam: true });
  shake(S, [[WT(4), 10]]);
}
// 2. not by buying them: link spam
{
  const S = scene(2.4, 6.1, { bg: 'egg', tin: { type: 'push', d: .55 }, cam: { s0: 1.12, s1: 1.0, ry0: 6, ry1: -5 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'SPAM', 1460, { x0: -300, x1: 100, size: 640 });
  circle(S, .14, 760, 1140, 280, { instant: true, riso: true, off: [-14, 12] });
  const ad = h('div', `position:absolute;left:150px;top:900px;width:700px;padding:40px;background:${CREAM};border-radius:20px;box-shadow:20px 26px 0 rgba(20,10,20,.5);font:800 60px/1.05 'Inter Tight';color:${INK}`,
    `<div style="font:700 20px/1 'Inter Tight';letter-spacing:.14em;text-transform:uppercase;color:#8e858b;margin-bottom:18px">Sponsored offer</div>Get 1,000 backlinks this week<div style="margin-top:24px;display:inline-block;padding:14px 30px;border-radius:40px;background:${RASP};color:#fff;font:800 32px/1 'Inter Tight'">Buy now</div>`);
  add(S, .5, ad, (t) => { const K = keys(t, [[2.4, { y: -1400, r: 6 }], [3.0, { y: 0, r: -3 }], [WT(15), { r: -5 }], [WT(15) + .3, { r: -1, s: .97 }], [6.1, { r: -1, s: .96 }]]); ad.style.transform = `translateY(${K.y}px) rotate(${K.r}deg) scale(${K.s ?? 1})`; ad.style.filter = t > WT(15) ? 'grayscale(.6) brightness(.85)' : 'none'; });
  cue(2.92, 'thud', -12);
  stamp(S, .86, 200, 1200, 'link spam', WT(15), { rot: -12, size: 96, color: BUT });
  label(S, .15, 80, 1830, 'Illustration · Google Search spam policies', { size: 13, ls: .14 }); label(S, .15, 800, 1830, 'No. 02 / 05', { size: 15 });
  bokeh(S, 1, 4, 24);
  kinetic(S, .34, 90, 300, [{ a: 8, b: 11, size: 130, wt: 800, pink: [10] }, { a: 12, b: 15, size: 110, wt: 300, mt: 6, keep: true, txt: ['Google', 'calls', 'that', 'link spam.'], pink: [3] }], { slam: true });
  shake(S, [[2.92, 14], [WT(15), 20]]);
}
// 3. do this instead: 1 2 3
{
  const S = scene(6.1, 7.65, { bg: 'butter', tin: { type: 'zoom', d: .4 }, cam: { s0: 1.0, s1: 1.14, r0: -1, r1: 1 } });
  hairGrid(S, .02, { op: .12 });
  [['1', 6.55, 150, 1000], ['2', 6.85, 430, 1100], ['3', 7.15, 710, 1000]].forEach(([n, at, x, y], i) => {
    circle(S, .4 + i * .05, x + 110, y + 140, 120, { at: at - .05, fill: [RASP, EGG, RASP][i], sfx: false });
    stamp(S, .7, x + 70, y + 60, n, at, { rot: [-8, 5, -4][i], size: 120, color: [CREAM, BUT, CREAM][i] });
  });
  label(S, .15, 800, 60, 'No. 03 / 05', { size: 15 });
  kinetic(S, .34, 80, 320, [{ a: 17, b: 19, size: 170, wt: 800, pink: [19] }], { slam: true });
}
// 4. step 1: the businesses you already work with
{
  const S = scene(7.65, 15.45, { bg: 'cream', tin: { type: 'slide', d: .55, color: RASP }, cam: { s0: 1.06, s1: .97, x0: -20, x1: 20, ry0: 5, ry1: -5, rx0: -2, rx1: 1 } });
  hairGrid(S, .02);
  bigWord(S, .04, '01', 1260, { x0: -100, x1: 200, size: 900 });
  circle(S, .12, 300, 1220, 260, { at: 7.7, riso: true, off: [12, 10] });
  pic(S, .42, 'tradecard.jpg', 300, 1560, 420, { duo: false, frame: 10, k: THROW(WT(23), -900, -30), tilt: [12, .45] });
  label(S, .5, 90, 1580, 'Trade card, Paris, 1835\nThe Met, CC0', { size: 13, ls: .12 });
  const partners = (c, W2, H2, t) => {
    pageHead(c, W2, 'Our partners');
    ['Oak & Co. timber', 'Hinge Supply', 'Stone Works', DOM].forEach((n, i) => { const y = 400 + i * 140, you = i === 3;
      if (you && t < WT(33)) return;
      rr(c, 50, y, W2 - 100, 115, 20, you ? 'rgba(207,56,109,.16)' : '#fff'); cText(c, n, 80, y + 70, "700 36px 'Inter Tight'", you ? RASPD : INK, W2 - 200);
      if (you) { c.fillStyle = RASPD; c.fillRect(80, y + 82, c.measureText(n).width, 4); } });
  };
  phoneK(S, .62, 760, 1840, 400, { pose: [[7.65, { ry: -30, rx: -8, rz: -6, s: .9 }], [8.3, { ry: -10, rx: -5, s: 1, }], [WT(33) - .1, { ry: -10 }], [WT(33) + .6, { ry: 10, s: 1.03 }], [15.45, { ry: 4, s: 1 }]], punch: [WT(29), WT(30), WT(33)],
    state: (t) => ({ url: 'supplier-site.com/partners', page: (c, W2, H2) => partners(c, W2, H2, t) }) });
  [['suppliers', WT(29), 90, 820, -8, RASPD], ['partners', WT(30), 130, 940, 6, INK], ['local association', WT(33), 70, 1060, -4, INK]].forEach(([tx, at, x, y, r, col]) => stamp(S, .86, x, y, tx, at, { rot: r, size: 52, color: col }));
  pic(S, .8, '@chain.png', 520, 1880, 260, { k: THROW(WT(35), 900, 50), swing: [10, 1], duo: 'cream' });
  label(S, .15, 800, 60, 'No. 04 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration · example names', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 34);
  kinetic(S, .34, 80, 270, [{ a: 20, b: 20, size: 120, wt: 800, pink: true, keep: true, txt: ['One:'] }, { a: 21, b: 27, size: 96, wt: 800, mt: 2 }], { to: WT(28) - .05, slam: true });
  kinetic(S, .34, 80, 270, [{ a: 28, b: 33, size: 84, wt: 300, pink: [29, 30, 32, 33] }, { a: 34, b: 40, size: 104, wt: 800, mt: 4, pink: [35] }], { from: WT(28) - .05, slam: true });
  shake(S, [[WT(33) + .5, 12]]);
}
// 5. step 2: mentions without a link
{
  const S = scene(15.45, 21.95, { bg: 'egg', tin: { type: 'push', d: .55 }, cam: { s0: 1.1, s1: 1.0, ry0: -5, ry1: 5, rx0: 2, rx1: -2 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, '02', 1260, { x0: -100, x1: 200, size: 900, color: 'rgba(247,211,123,.1)' });
  circle(S, .14, 780, 1160, 270, { instant: true, riso: true, off: [-14, 12] });
  const Q = '"your business" -site:' + DOM;
  phoneK(S, .62, 560, 1840, 440, { pose: [[15.45, { ry: 28, rx: -8, rz: 6, s: .9 }], [16.1, { ry: -8, rx: -5, s: 1, }], [WT(57), { ry: -8 }], [WT(57) + .6, { ry: 8, rz: 2, s: 1.03 }], [21.95, { ry: 6, s: 1 }]], punch: [WT(51), WT(55)],
    state: (t) => ({ url: 'google.com', page: (c, W2, H2) => sGoogle(c, W2, H2, { q: typed(Q, WT(42), WT(46) + .3, t), n: t > WT(48) ? 2 : 0,
      res: [{ dom: 'sarajevo-home-blog.com', title: '5 kitchen makers we liked this year', desc: '…Your Business made our table in two weeks…', hl: t > WT(53) }, { dom: 'city-news.ba', title: 'Local makers open their doors', desc: '…including Your Business…' }] }) }) });
  pic(S, .78, 'magnifier.png', 860, 1520, 300, { k: THROW(WT(42), 900, 50), swing: [10, .9], duo: 'cream' });
  stamp(S, .86, 90, 760, 'no link?', WT(55), { rot: -9, size: 64, color: BUT });
  pic(S, .84, 'envelope.png', 250, 1500, 320, { k: [[WT(56) - .1, { x: -600, y: 200, r: -15 }], [WT(57) + .35, { x: 0, y: 0, r: -4 }], [21.7, { x: 300, y: -800, r: 30, op: 0 }]], duo: 'cream', sfx: [[WT(57), 'swish', -13]] });
  stamp(S, .88, 120, 880, 'ask', WT(57), { rot: 6, size: 80, color: RASP });
  label(S, .15, 800, 1830, 'No. 05 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration · example sites', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 44);
  kinetic(S, .34, 80, 270, [{ a: 41, b: 41, size: 120, wt: 800, pink: true, keep: true, txt: ['Two:'] }, { a: 42, b: 46, size: 96, wt: 800, mt: 2, pink: [1], keep: true, txt: ['search', 'Google', 'for', 'your', 'business name.'] }], { to: WT(48) - .05, slam: true });
  kinetic(S, .34, 80, 270, [{ a: 48, b: 55, size: 90, wt: 300, pink: [53, 55] }, { a: 56, b: 61, size: 110, wt: 800, mt: 4, pink: [57, 60] }], { from: WT(48) - .05, slam: true });
  shake(S, [[WT(55), 10], [WT(57) + .3, 10]]);
}
// 6. step 3: one useful page people want to share
{
  const S = scene(21.95, 26.95, { bg: 'rasp', tin: { type: 'push', d: .55 }, cam: { s0: 1.1, s1: 1.0, ry0: -6, ry1: 5 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, '03', 1260, { x0: -100, x1: 200, size: 900, color: 'rgba(246,239,230,.1)' });
  pic(S, .4, 'map.jpg', 330, 1480, 560, { duo: 'butter', frame: 10, k: THROW(22.05, -900, -30), tilt: [10, .4] });
  label(S, .5, 70, 1500, 'Waldseemüller world map, 1507\nLibrary of Congress, public domain', { size: 13, ls: .12, color: CREAM });
  const guide = (c, W2, H2, t) => {
    pageHead(c, W2, 'Kitchen price guide');
    cWrap(c, 'What changes the price of a kitchen, with examples.', 60, 390, 40, W2 - 120, "600 30px 'Inter Tight'", '#6b6268');
    ['Size', 'Materials', 'Worktop', 'Fitting'].forEach((n, i) => { const y = 500 + i * 120, w = [420, 520, 360, 300][i] * Math.min(1, Math.max(0, (t - 22.6 - i * .2) / .5));
      cText(c, n, 60, y + 40, "700 32px 'Inter Tight'", INK); rr(c, 60, y + 58, Math.max(1, w), 30, 15, [RASP, BUT, EGG, RASP][i]); });
    if (t > WT(73)) { rr(c, 60, 1020, 260, 80, 40, RASP); cText(c, 'Share', 130, 1073, "800 32px 'Inter Tight'", '#fff'); }
  };
  phoneK(S, .62, 760, 1840, 400, { pose: [[21.95, { ry: -30, rx: -8, s: .9 }], [22.6, { ry: -10, rx: -5, s: 1, }], [WT(66), { ry: 10, s: 1.04 }], [WT(70), { ry: -12, s: 1.08 }], [26.95, { ry: -4, s: 1 }]], punch: [WT(65), WT(70), WT(75)],
    state: (t) => ({ url: DOM + '/price-guide', page: (c, W2, H2) => guide(c, W2, H2, t) }) });
  [[700, 980, 420, 1250], [640, 1180, 470, 1380]].forEach(([x1, y1, x2, y2], i) => leader(S, .66, x1, y1, x2, y2, WT(75) + i * .15, { color: BUT }));
  stamp(S, .86, 90, 820, 'useful', WT(65), { rot: -8, size: 72, color: BUT });
  stamp(S, .86, 140, 940, 'shareable', WT(75), { rot: 5, size: 64, color: CREAM });
  label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16, color: CREAM });
  bokeh(S, 1, 4, 54);
  kinetic(S, .34, 80, 270, [{ a: 62, b: 62, size: 120, wt: 800, pink: true, keep: true, txt: ['Three:'] }, { a: 63, b: 66, size: 104, wt: 800, mt: 2, pink: [65] }, { a: 67, b: 75, size: 84, wt: 300, mt: 4, pink: [69, 70, 75] }], { slam: true });
  shake(S, [[WT(65), 8], [WT(75), 12]]);
}
endCard15(26.95, 76, 77, 78, 85, 'LINKS', { img: '@chain.png', iw: 300, tag: 'backlinks without spam', n: '05' });
