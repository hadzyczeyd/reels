// CARD: what LinkedIn shows when you paste your link. Times follow words.js.
const DUR = 21.7;
const LINK = 'yourbusiness.com';
const BAD = { img: 'none', title: 'Home', desc: 'Just another website', dom: LINK };
const GOOD = { img: 'ok', title: 'Your Business: kitchens made to measure', desc: 'Free quote in 24 hours. Sarajevo.', dom: LINK };

// 1. hook: phone with the post composer whips in
{
  const S = scene(0, 2.75, { bg: 'cream', cam: { s0: 1.0, s1: 1.12, ry0: -5, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, 'LINK.LINK.', 1480, { x0: 40, x1: -700, size: 540 });
  circle(S, .16, 700, 1180, 330, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1300, 380, 360, { color: EGG, cell: 20, op: .8, at: .2 });
  phoneK(S, .62, 640, 1760, 430, { pose: [[0, { ry: -28, rx: -8, rz: -6, s: 1 }], [.9, { ry: 18, rx: -4, rz: 4, s: 1.04 }], [1.6, { ry: -14, rx: -6, rz: -3, s: 1 }], [2.75, { ry: 10, rx: -4, rz: 2, s: 1.02 }]], punch: [WT(6), WT(7)],
    move: [[0, { x: 0, y: 0 }], [2.4, { x: -20, y: -30 }]],
    state: (t) => ({ url: 'linkedin.com', page: (c, W2, H2) => sComposer(c, W2, H2, { text: typed(LINK, .6, 1.5, t), card: t > 1.8 ? BAD : null }) }) });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'Link check', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 06', { size: 15 });
  vlabel(S, .2, 40, 600, 'LinkedIn · link preview', { size: 15 });
  label(S, .25, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 3);
  kinetic(S, .34, 80, 300, [
    { a: 0, b: 3, size: 96, wt: 300 },
    { a: 4, b: 7, size: 132, wt: 800, mt: -4, pink: [6] },
  ], { cover: true, from: 0, keep: true, slam: true });
  shake(S, [[WT(7), 10]]);
}
// 2. don't post it: postcard drops, stamp
{
  const S = scene(2.75, 5.2, { bg: 'egg', tin: { type: 'push', d: .6 }, cam: { s0: 1.12, s1: 1.0, x0: 20, x1: -20, ry0: 6, ry1: -5 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'CARD', 1460, { x0: -300, x1: 60, size: 560 });
  circle(S, .14, 760, 1120, 280, { instant: true, riso: true, off: [-14, 12] });
  pic(S, .6, '@postcard.png', 560, 1660, 640, { k: [[2.6, { y: -1500, r: 20 }], [3.15, { y: 0, r: -4, o: 1 }], [4.4, { y: -20, r: 3 }], [5.2, { y: 40, r: -6 }]], tilt: [14, .5], sfx: [[3.12, 'thud', -12]] });
  stamp(S, .8, 250, 1180, "don't post", WT(8) + .1, { rot: -12, size: 62 });
  vlabel(S, .2, 990, 520, 'Just look', { size: 15 });
  label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 }); label(S, .15, 800, 1830, 'No. 02 / 06', { size: 15 });
  bokeh(S, 1, 4, 9);
  kinetic(S, .34, 80, 300, [{ a: 8, b: 10, size: 132, wt: 800, pink: [9] }, { a: 11, b: 15, size: 110, wt: 300, mt: 4 }], { slam: true });
  shake(S, [[3.12, 16]]);
}
// 3. no image? wrong title?  broken card on the phone, old carte de visite thrown in
{
  const S = scene(5.2, 7.15, { bg: 'butter', tin: { type: 'zoom', d: .45 }, cam: { s0: 1.0, s1: 1.1, r0: -.6, r1: .8, ry0: -3, ry1: 4 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'NO IMAGE', 1500, { x0: 80, x1: -700, size: 460 });
  pic(S, .4, '@web/cdv.jpg', 250, 1500, 420, { duo: 'ink', frame: 10, k: [[5.1, { x: -700, r: -50 }], [5.6, { x: 0, r: -9, o: 1 }]], swing: [5, .9] });
  label(S, .45, 70, 1530, 'Carte de visite, 1858\nThe Met, CC0', { size: 13, ls: .12 });
  phoneK(S, .64, 700, 1800, 420, { pose: [[5.2, { ry: 40, rx: -6, rz: 8, s: .8 }], [5.7, { ry: -12, rx: -4, rz: -2, s: 1, o: 1 }], [6.4, { ry: 14, rx: -6, rz: 4, s: 1.06 }], [7.15, { ry: -6, s: 1 }]], punch: [WT(17), WT(20)],
    state: (t) => ({ url: 'linkedin.com', page: (c, W2, H2) => sComposer(c, W2, H2, { text: LINK, card: Object.assign({}, BAD, { hl: t > WT(20) ? 2 : t > WT(17) ? 1 : 0 }), postOff: true }) }) });
  stamp(S, .82, 520, 1240, 'no image', WT(17), { rot: 10, size: 50, color: RASPD });
  stamp(S, .82, 400, 1340, 'wrong title', WT(20), { rot: -7, size: 50, color: INK });
  label(S, .15, 800, 60, 'No. 03 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 110, 300, [{ a: 16, b: 17, size: 140, wt: 800, pink: [17] }, { a: 18, b: 20, size: 120, wt: 300, mt: 4 }], { slam: true });
  shake(S, [[WT(17), 12], [WT(20), 14]]);
}
// 4. three tags: the postcard turns into the anatomy of the card, leader lines
{
  const S = scene(7.15, 13.85, { bg: 'cream', tin: { type: 'slide', d: .6, color: RASP }, cam: { s0: 1.06, s1: .98, x0: -20, x1: 20, ry0: 5, ry1: -5, rx0: -2, rx1: 2 } });
  hairGrid(S, .02);
  bigWord(S, .04, 'og:', 1500, { x0: -100, x1: 200, size: 620 });
  circle(S, .12, 300, 760, 200, { at: 7.3, riso: true, off: [12, 10] });
  const cardEl = h('canvas', 'position:absolute;left:150px;top:820px;width:780px;height:695px;border-radius:24px;box-shadow:24px 30px 0 rgba(57,34,56,.2)');
  cardEl.width = 780; cardEl.height = 695;
  add(S, .5, cardEl, (t) => {
    const g = cardEl.getContext('2d'); g.clearRect(0, 0, 780, 695);
    const hl = t >= WT(33) ? 3 : t >= WT(31) ? 2 : t >= WT(30) ? 1 : 0;
    sCard(g, 0, 0, 780, Object.assign({}, t > WT(30) ? GOOD : BAD, { hl, img: t > WT(30) ? 'ok' : 'none', title: t > WT(31) ? GOOD.title : 'Home', desc: t > WT(33) ? GOOD.desc : BAD.desc }));
    const K = keys(t, [[7.15, { r: -24, s: .6, y: 500 }], [7.75, { r: -3, s: 1, y: 0, o: 1 }], [WT(30), { r: 2, s: 1.03 }], [WT(31), { r: -2, s: 1.0 }], [WT(33), { r: 1.5, s: 1.04 }], [13.85, { r: 0, s: 1 }]]);
    cardEl.style.transform = `translateY(${K.y}px) perspective(1400px) rotateY(${Math.sin((t - S.t0) * 1.3) * 10}deg) rotate(${K.r}deg) scale(${K.s * (1 + punchAt(t, [WT(30), WT(31), WT(33)], .06))})`;
  });
  [['og:image', WT(30), 540, 990, 700, 700], ['og:title', WT(31), 900, 1285, 760, 1640], ['og:description', WT(33), 520, 1345, 120, 1700]].forEach(([tx, at, x1, y1, x2, y2]) => { leader(S, .72, x1, y1, x2, y2, at, { color: RASPD }); stamp(S, .78, x2 - (x2 > 540 ? 40 : 0), y2 + (y2 < 900 ? -86 : 14), tx, at + .2, { rot: x2 > 540 ? 4 : -4, size: 40, color: RASPD }); });
  vlabel(S, .2, 990, 300, 'Three tags in your page', { size: 15 });
  label(S, .15, 800, 60, 'No. 04 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 41);
  kinetic(S, .34, 80, 280, [{ a: 21, b: 24, size: 118, wt: 800 }, { a: 25, b: 29, size: 104, wt: 300, mt: 4, pink: [25, 26] }], { to: WT(30) - .1, slam: true });
  kinetic(S, .34, 80, 300, [{ a: 30, b: 33, size: 66, wt: 800, keep: true, txt: ['og:image', 'og:title', 'og:description'], times: [WT(30), WT(31), WT(33)], pink: true }], { from: WT(30) - .1, slam: true });
}
// 5. fix them, then Post Inspector: the phone spins a full turn and the fresh card lands
{
  const S = scene(13.85, 18.3, { bg: 'rasp', tin: { type: 'push', d: .6 }, cam: { s0: 1.1, s1: 1.0, ry0: -6, ry1: 5, rx0: 3, rx1: -1 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, 'INSPECT', 1480, { x0: 60, x1: -760, size: 500 });
  circle(S, .14, 320, 1160, 300, { instant: true, fill: BUT, riso: RASPD, off: [-16, 12] });
  phoneK(S, .62, 600, 1780, 440, { pose: [[13.85, { ry: -20, rx: -6, s: .9 }], [WT(43) - .1, { ry: -12, rx: -5, s: 1 }], [WT(43) + .55, { ry: 348, rx: -4, s: 1.08, o: 1 }], [18.3, { ry: 360 - 10, s: 1 }]], punch: [WT(34), WT(46)],
    state: (t) => ({ url: 'linkedin.com/post-inspector', page: (c, W2, H2) => sInspector(c, W2, H2, { url: LINK, p: (t - WT(46)) / .5, card: GOOD }) }) });
  pic(S, .78, '@postcard.png', 230, 1780, 300, { k: THROW(WT(46), -900, -40), swing: [6, .7] });
  stamp(S, .85, 560, 1220, 'read again', WT(46) + .1, { rot: -9, size: 52, color: BUT });
  label(S, .15, 800, 60, 'No. 05 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 51);
  kinetic(S, .34, 80, 290, [{ a: 34, b: 37, size: 104, wt: 800 }, { a: 38, b: 43, size: 84, wt: 300, mt: 4, pink: [42, 43] }], { to: WT(44) - .05, slam: true });
  kinetic(S, .34, 80, 290, [{ a: 44, b: 48, size: 120, wt: 800 }], { from: WT(44) - .05, slam: true });
  shake(S, [[WT(43) + .55, 14]]);
}
endCard15(18.3, 49, 50, 51, 58, 'CARD', { img: '@postcard.png', iw: 330, tag: 'link previews that work', n: '06' });
