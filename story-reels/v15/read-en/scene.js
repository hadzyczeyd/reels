// READ: screenshot your homepage, ask Claude to read it like a first-time customer. Chat screens are illustrations.
const DUR = 17.0;
const Q = 'Read this like a first-time customer. What do I sell, who is it for, and what should I do next?';

// 1. hook: screenshot flash
{
  const S = scene(0, 2.0, { bg: 'cream', cam: { s0: 1.0, s1: 1.1, ry0: -4, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, 'SNAP.SNAP.', 1480, { x0: 40, x1: -600, size: 540 });
  circle(S, .16, 660, 1180, 330, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1300, 380, 360, { color: EGG, cell: 20, op: .8, at: .2 });
  phoneK(S, .62, 620, 1760, 430, { pose: [[0, { ry: -26, rx: -8, rz: -5 }], [WT(2), { ry: 4, rx: -5, rz: 0, s: 1 }], [WT(2) + .15, { s: .86 }], [WT(2) + .5, { ry: 12, s: 1.04, o: 1 }], [2.0, { ry: -4, s: 1 }]], state: () => ({ url: 'yourbusiness.com', page: 'ok' }) });
  const fl = h('div', `position:absolute;inset:0;background:${CREAM}`); add(S, .9, fl, (t) => { fl.style.opacity = t >= WT(2) ? Math.max(0, .95 - (t - WT(2)) * 3) : 0; });
  cue(WT(2), 'click', -10); cue(WT(2) + .02, 'tap', -12);
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'Homepage check', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 05', { size: 15 });
  vlabel(S, .2, 990, 600, 'Screenshot · Claude', { size: 15 });
  label(S, .25, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 8);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 2, size: 120, wt: 800, pink: [2] }, { a: 3, b: 5, size: 110, wt: 300, mt: 4 }], { cover: true, from: 0, slam: true });
  shake(S, [[WT(2), 12]]);
}
// 2. send it to Claude and ask
{
  const S = scene(2.0, 3.85, { bg: 'egg', tin: { type: 'push', d: .5 }, cam: { s0: 1.12, s1: 1.0, ry0: 6, ry1: -5 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'ASK', 1420, { x0: -200, x1: 120, size: 720 });
  circle(S, .14, 320, 1100, 280, { instant: true, riso: true, off: [-14, 12] });
  phoneK(S, .62, 600, 1800, 450, { pose: [[2.0, { ry: 30, rx: -6, rz: 6, s: .9 }], [2.5, { ry: -10, rx: -5, s: 1, o: 1 }], [3.85, { ry: 6, s: 1.02 }]], punch: [WT(9)],
    state: (t) => ({ url: 'claude.ai', page: (c, W2, H2) => sChat(c, W2, H2, { title: 'Claude', msgs: [{ me: true, img: true, p: (t - WT(6)) / .3 }] }) }) });
  pic(S, .8, 'envelope.png', 260, 1500, 300, { k: [[WT(6) - .2, { x: -700, y: 200, r: -40 }], [WT(6) + .3, { x: 200, y: -500, r: 20, op: 1 }], [WT(6) + .6, { x: 500, y: -900, r: 40, op: 0 }]], duo: 'cream' });
  label(S, .15, 800, 1830, 'No. 02 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 90, 300, [{ a: 6, b: 9, size: 120, wt: 300, pink: [9], keep: true }, { a: 10, b: 11, size: 150, wt: 800, mt: 4 }], { slam: true });
  cue(WT(6) + .1, 'swish', -14);
}
// 3a. read this like a first-time customer: the glasses land, the reading etching
{
  const S = scene(3.85, 6.05, { bg: 'cream', tin: { type: 'slide', d: .5, color: RASP }, cam: { s0: 1.06, s1: .98, ry0: 5, ry1: -4 } });
  hairGrid(S, .02);
  bigWord(S, .04, 'READ', 1440, { x0: -60, x1: 200, size: 700 });
  circle(S, .14, 760, 1060, 260, { at: 3.9, riso: true, off: [12, 10] });
  pic(S, .4, '@web/reading.jpg', 330, 1380, 520, { duo: 'cream', frame: 12, k: THROW(3.9, -900, -30), tilt: [12, .45] });
  label(S, .5, 90, 1400, 'Woman Reading, Rembrandt\nThe Met, CC0', { size: 13, ls: .12 });
  pic(S, .72, '@glasses.png', 640, 1700, 620, { k: [[WT(12) - .3, { y: -1500, r: 30, s: 1.2 }], [WT(12) + .2, { y: 0, r: -6, s: 1, o: 1 }]], tilt: [18, .6], sfx: [[WT(12) + .15, 'thud', -12]] });
  stamp(S, .86, 480, 1120, 'first-time', WT(16), { rot: 7, size: 60, color: INK });
  label(S, .15, 800, 60, 'No. 03 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 19);
  kinetic(S, .34, 80, 290, [{ a: 12, b: 14, size: 140, wt: 800, pink: [12] }, { a: 15, b: 17, size: 110, wt: 300, mt: 4 }], { slam: true });
  shake(S, [[WT(12) + .15, 14]]);
}
// 3b. what do I sell, who is it for, what next: three questions slam
{
  const S = scene(6.05, 9.75, { bg: 'butter', tin: { type: 'zoom', d: .45 }, cam: { s0: 1.0, s1: 1.12, r0: -.8, r1: .8, ry0: -4, ry1: 4 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, '? ? ?', 1460, { x0: 80, x1: -400, size: 600 });
  circle(S, .14, 300, 1240, 300, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  phoneK(S, .62, 700, 1830, 420, { pose: [[6.05, { ry: -24, rx: -6 }], [WT(21), { ry: -10, s: 1.04 }], [WT(25), { ry: 10, s: 1.04 }], [WT(31), { ry: -8, s: 1.06 }], [9.75, { ry: 2, s: 1 }]], punch: [WT(21), WT(25), WT(31)],
    state: (t) => ({ url: 'claude.ai', page: (c, W2, H2) => sChat(c, W2, H2, { title: 'Claude', msgs: [{ me: true, img: true }, { me: true, t: Q, typed: true, p: (t - 6.1) / 3.2 }] }) }) });
  [['what?', WT(21), 80, 760, -9], ['who?', WT(25), 120, 880, 6], ['next?', WT(31), 60, 1000, -4]].forEach(([tx, at, x, y, r]) => stamp(S, .86, x, y, tx, at, { rot: r, size: 70, color: [RASPD, INK, INK][['what?', 'who?', 'next?'].indexOf(tx)] }));
  label(S, .15, 800, 60, 'No. 03 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 280, [{ a: 18, b: 21, size: 104, wt: 800, pink: [3], keep: true, txt: ['what', 'do', 'I', 'sell,'] }, { a: 22, b: 25, size: 104, wt: 800, pink: [3], keep: true, txt: ['who', 'is', 'it', 'for,'] }, { a: 26, b: 31, size: 90, wt: 300, mt: 4, pink: [5], keep: true, txt: ['and', 'what', 'should', 'I', 'do', 'next?'] }], { slam: true });
  shake(S, [[WT(21), 8], [WT(25), 8], [WT(31), 12]]);
}
// 4. if Claude gets it wrong, a visitor in a hurry will too
{
  const S = scene(9.75, 13.3, { bg: 'egg', tin: { type: 'push', d: .5 }, cam: { s0: 1.1, s1: 1.0, ry0: -5, ry1: 5, rx0: 2, rx1: -2 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'HURRY', 1480, { x0: -300, x1: 200, size: 560 });
  circle(S, .14, 760, 1100, 280, { instant: true, riso: true, off: [-14, 12] });
  phoneK(S, .62, 560, 1820, 430, { pose: [[9.75, { ry: 26, rx: -6, s: .9 }], [10.3, { ry: -8, s: 1, o: 1 }], [WT(36), { ry: -8 }], [WT(36) + .3, { ry: 14, rz: 6, s: 1.08, o: 1 }], [13.3, { ry: 4, rz: 0, s: 1 }]],
    state: (t) => ({ url: 'claude.ai', page: (c, W2, H2) => sChat(c, W2, H2, { title: 'Claude', msgs: [{ me: true, t: 'Read this like a first-time customer…' }, { t: 'It looks like a design studio, maybe furniture? I can’t tell what you sell or what to click first.', typed: true, p: (t - 10.2) / 1.2 }], typing: t < 10.2 ? t : 0 }) }) });
  stamp(S, .86, 520, 600, 'wrong', WT(36), { rot: -12, size: 84, color: RASP });
  pic(S, .8, 'leaving.png', 240, 1860, 320, { k: [[WT(38) - .1, { x: 1100 }], [WT(41) + .2, { x: 0 }], [13.3, { x: -900 }]], bob: [10, 3], duo: 'cream' });
  label(S, .15, 800, 1830, 'No. 04 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 29);
  kinetic(S, .34, 80, 280, [{ a: 32, b: 36, size: 112, wt: 800, keep: true, pink: [36] }, { a: 37, b: 41, size: 104, wt: 300, mt: 4, pink: [41] }, { a: 42, b: 43, size: 112, wt: 800, mt: 4 }], { slam: true });
  shake(S, [[WT(36), 16]]);
}
endCard15(13.3, 44, 45, 46, 52, 'READ', { img: '@glasses.png', iw: 360, iy: 1660, tag: 'homepages people understand', n: '05' });
