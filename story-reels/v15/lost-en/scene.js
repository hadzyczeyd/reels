// LOST: type your website, a slash and a random word. What does your 404 page say? Screens are illustrations.
const DUR = 19.2;
const DOM = 'yourbusiness.com';

// 1. hook: type your website, then a slash
{
  const S = scene(0, 2.25, { bg: 'cream', cam: { s0: 1.0, s1: 1.1, ry0: -4, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, '/ / / / /', 1480, { x0: 40, x1: -500, size: 560 });
  circle(S, .16, 660, 1180, 330, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1300, 380, 360, { color: EGG, cell: 20, op: .8, at: .2 });
  phoneK(S, .62, 620, 1760, 430, { pose: [[0, { ry: -26, rx: -8, rz: -5 }], [1.2, { ry: 14, rx: -4, rz: 4 }], [WT(5), { ry: 4 }], [WT(5) + .3, { ry: -10, s: 1.08, o: 1 }], [2.25, { ry: -4, s: 1 }]], punch: [WT(5)],
    state: (t) => ({ url: typed(DOM, .3, 1.1, t) + (t > WT(5) ? '/' : ''), caret: true, page: 'blank' }) });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, '404 check', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 06', { size: 15 });
  vlabel(S, .2, 990, 600, 'Broken links · typos', { size: 15 });
  label(S, .25, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 9);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 2, size: 110, wt: 300 }, { a: 3, b: 5, size: 150, wt: 800, mt: -4, pink: [5] }], { cover: true, from: 0, slam: true });
  shake(S, [[WT(5), 10]]);
}
// 2. and any random word: signpost spins in
{
  const S = scene(2.25, 4.0, { bg: 'butter', tin: { type: 'zoom', d: .4 }, cam: { s0: 1.0, s1: 1.12, r0: -1, r1: 1, ry0: -4, ry1: 4 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, '/xqzt', 1460, { x0: 80, x1: -400, size: 600 });
  circle(S, .14, 300, 1200, 300, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  pic(S, .5, '@signpost.png', 300, 1700, 430, { k: SPININ(2.3), swing: [7, .9], duo: 'ink', sfx: [[2.4, 'swish', -13]] });
  phoneK(S, .64, 720, 1830, 410, { pose: [[2.25, { ry: -24, rx: -6 }], [WT(8), { ry: -6, s: 1.04 }], [4.0, { ry: 10, s: 1 }]], punch: [WT(8)],
    state: (t) => ({ url: DOM + '/' + typed('xqzt', WT(7), WT(9) + .2, t), caret: true, page: 'blank' }) });
  label(S, .15, 800, 60, 'No. 02 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 90, 300, [{ a: 6, b: 7, size: 120, wt: 300 }, { a: 8, b: 9, size: 160, wt: 800, mt: 4, pink: [8] }], { slam: true });
}
// 3. that's your 404 page
{
  const S = scene(4.0, 5.8, { bg: 'egg', tin: { type: 'push', d: .5 }, cam: { s0: 1.14, s1: 1.0, r0: 2, r1: -1 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, '404', 1150, { x0: -60, x1: 100, size: 900, color: 'rgba(247,211,123,.14)' });
  phoneK(S, .62, 560, 1860, 500, { pose: [[4.0, { ry: 30, rx: -8, rz: 8, s: .8 }], [WT(12) - .05, { ry: 10, s: .95 }], [WT(12) + .25, { ry: -8, rx: -5, rz: -2, s: 1.1, o: 1 }], [5.8, { ry: 4, s: 1.06 }]], punch: [WT(12)],
    state: (t) => ({ url: DOM + '/xqzt', page: t > WT(12) ? (c, W2, H2) => s404(c, W2, H2, { good: false }) : 'blank' }) });
  label(S, .15, 800, 1830, 'No. 03 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 90, 300, [{ a: 10, b: 11, size: 120, wt: 300 }, { a: 12, b: 13, size: 190, wt: 800, mt: 4, pink: [12] }], { slam: true });
  shake(S, [[WT(12), 22]]);
  cue(WT(12), 'drama', -13);
}
// 4. after a broken link or a typo: the 1787 "How to lose your way" print
{
  const S = scene(5.8, 8.95, { bg: 'cream', tin: { type: 'slide', d: .5, color: RASP }, cam: { s0: 1.06, s1: .98, ry0: 5, ry1: -4, rx0: -2, rx1: 1 } });
  hairGrid(S, .02);
  bigWord(S, .04, 'LOST', 1440, { x0: -60, x1: 200, size: 720 });
  circle(S, .14, 760, 1060, 260, { at: 5.9, riso: true, off: [12, 10] });
  pic(S, .5, '@web/loseway.jpg', 360, 1700, 470, { duo: false, frame: 10, k: [[5.8, { y: -1600, r: 30 }], [6.35, { y: 0, r: -5, o: 1 }]], tilt: [14, .5], sfx: [[6.3, 'thud', -12]] });
  label(S, .55, 90, 1730, 'Bunbury, How to lose your way, 1787\nThe Met, CC0', { size: 13, ls: .12 });
  pic(S, .7, 'doors.png', 800, 1640, 360, { k: THROW(WT(18), 900, 40), swing: [5, .8], duo: 'cream' });
  stamp(S, .86, 470, 680, 'broken link', WT(21), { rot: 6, size: 58, color: INK });
  stamp(S, .86, 110, 760, 'typo', WT(24), { rot: -10, size: 70, color: RASPD });
  label(S, .15, 800, 60, 'No. 04 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 49);
  kinetic(S, .34, 80, 280, [{ a: 14, b: 17, size: 104, wt: 300 }, { a: 18, b: 21, size: 120, wt: 800, mt: 4, pink: [20, 21] }, { a: 22, b: 24, size: 120, wt: 800, mt: 4, pink: [24] }], { slam: true });
  shake(S, [[6.3, 12], [WT(21), 8], [WT(24), 10]]);
}
// 5. blank error, they leave
{
  const S = scene(8.95, 11.3, { bg: 'rasp', tin: { type: 'push', d: .5 }, cam: { s0: 1.1, s1: 1.0, ry0: -6, ry1: 5 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, 'BYE', 1420, { x0: 60, x1: -400, size: 760 });
  circle(S, .14, 760, 1160, 280, { instant: true, fill: BUT, riso: RASPD, off: [-16, 12] });
  phoneK(S, .6, 600, 1820, 430, { pose: [[8.95, { ry: -24, rx: -6 }], [WT(29), { ry: -6, s: 1.04 }], [WT(31), { ry: -6 }], [WT(31) + .4, { ry: 30, rz: 10, s: .9, o: 1 }], [11.3, { ry: 40, rz: 14, s: .85 }]],
    state: () => ({ url: DOM + '/xqzt', page: (c, W2, H2) => s404(c, W2, H2, { good: false }) }) });
  pic(S, .8, 'leaving.png', 300, 1860, 330, { k: [[WT(30) - .2, { x: 0, op: 1 }], [11.3, { x: -1000 }]], bob: [12, 3.2], duo: 'cream' });
  stamp(S, .86, 380, 1060, 'blank error', WT(29), { rot: -8, size: 60, color: CREAM });
  label(S, .15, 800, 60, 'No. 05 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 290, [{ a: 25, b: 29, size: 120, wt: 300, pink: [28, 29] }, { a: 30, b: 31, size: 180, wt: 800, mt: 4 }], { slam: true });
  shake(S, [[WT(31), 16]]);
}
// 6. a good one: sorry, links, how to reach you
{
  const S = scene(11.3, 16.15, { bg: 'butter', tin: { type: 'iris', d: .6, x: 760, y: 1160 }, cam: { s0: 1.0, s1: 1.1, ry0: -4, ry1: 4 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'SORRY', 1460, { x0: 80, x1: -500, size: 560 });
  circle(S, .14, 300, 1180, 300, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  pic(S, .5, '@signpost.png', 260, 1720, 400, { k: DROP(11.4), swing: [9, .7], duo: 'ink', sfx: [[11.88, 'thud', -12]] });
  phoneK(S, .64, 720, 1830, 420, { pose: [[11.3, { ry: -20, rx: -6 }], [WT(36), { ry: -8, s: 1.04 }], [WT(41), { ry: 8, s: 1.04 }], [WT(47), { ry: -8, s: 1.06 }], [16.15, { ry: 0, s: 1 }]], punch: [WT(36), WT(41), WT(47)],
    state: (t) => ({ url: DOM + '/xqzt', page: (c, W2, H2) => s404(c, W2, H2, { good: true, p: t < WT(36) ? .1 : t < WT(41) ? .65 : t < WT(46) ? .75 : 1 }) }) });
  [['sorry', WT(36), 80, 700, -8, RASPD], ['main pages', WT(41), 120, 820, 6, INK], ['reach you', WT(47), 80, 940, -5, RASPD]].forEach(([tx, at, x, y, r, col]) => stamp(S, .86, x, y, tx, at, { rot: r, size: 56, color: col }));
  label(S, .15, 800, 60, 'No. 06 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 280, [{ a: 32, b: 36, size: 110, wt: 800, pink: [36] }, { a: 37, b: 41, size: 96, wt: 300, mt: 4, pink: [40, 41] }], { to: WT(42) - .05, slam: true });
  kinetic(S, .34, 80, 280, [{ a: 42, b: 47, size: 104, wt: 800, pink: [46, 47] }], { from: WT(42) - .05, slam: true });
  shake(S, [[11.88, 12]]);
}
endCard15(16.15, 48, 49, 50, 58, 'LOST', { img: '@signpost.png', iw: 300, tag: 'no dead ends', n: '06' });
