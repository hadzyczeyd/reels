// VISIBLE: ask an AI search for the best place for your service in your city. Are you on the list?
// Business names in the answer are invented examples. Screens are illustrations.
const DUR = 20.3;
const ITEMS = [{ t: 'Studio Nord Kitchens' }, { t: 'Kitchen Lab' }, { t: 'Mira Interiors' }];

// 1. hook: ask for the best place for your service, in your city
{
  const S = scene(0, 4.9, { bg: 'cream', cam: { s0: 1.0, s1: 1.12, ry0: -4, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, 'BEST? BEST?', 1480, { x0: 40, x1: -800, size: 520 });
  circle(S, .16, 660, 1200, 330, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1320, 380, 360, { color: EGG, cell: 20, op: .8, at: .2 });
  phoneK(S, .62, 620, 1800, 430, { pose: [[0, { ry: -26, rx: -8, rz: -5 }], [1.4, { ry: 14, rx: -4, rz: 4, s: 1.04 }], [3.2, { ry: -12, rz: -2, s: 1 }], [4.9, { ry: 8, s: 1.04 }]], punch: [WT(1), WT(10), WT(13)],
    state: (t) => ({ url: 'ai search', page: (c, W2, H2) => sList(c, W2, H2, { title: 'AI search', q: typed('best kitchen maker in Sarajevo', 1.6, 4.3, t), items: ITEMS, n: t > 4.5 ? 3 : 0 }) }) });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'AI visibility', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 05', { size: 15 });
  vlabel(S, .2, 990, 640, 'ChatGPT search · your city', { size: 15 });
  label(S, .25, 80, 1830, 'Illustration · example names', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 12);
  kinetic(S, .34, 80, 260, [{ a: 0, b: 3, size: 110, wt: 800, keep: true, pink: [1] }, { a: 4, b: 10, size: 76, wt: 300, mt: 6, pink: [10] }, { a: 11, b: 13, size: 110, wt: 800, mt: 2, pink: [13] }], { cover: true, from: 0, slam: true });
  shake(S, [[WT(13), 10]]);
}
// 2. are you on the list?
{
  const S = scene(4.9, 6.15, { bg: 'egg', tin: { type: 'zoom', d: .4 }, cam: { s0: 1.14, s1: 1.0, r0: 2, r1: -1 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, '?', 1000, { x0: 300, x1: 500, size: 1300, color: 'rgba(247,211,123,.12)' });
  phoneK(S, .6, 600, 1880, 430, { pose: [[4.9, { ry: 24, rx: -8, rz: 6, s: .9 }], [5.3, { ry: -6, rx: -6, rz: -2, s: 1, o: 1 }], [6.15, { ry: 4, s: 1 }]], punch: [WT(18)],
    state: () => ({ url: 'ai search', page: (c, W2, H2) => sList(c, W2, H2, { title: 'AI search', q: 'best kitchen maker in Sarajevo', items: ITEMS, n: 3 }) }) });
  pic(S, .82, '@binoculars.png', 830, 1500, 330, { k: SPININ(4.95), tilt: [20, 1.2], duo: 'cream' });
  stamp(S, .86, 110, 700, 'you?', WT(18), { rot: -12, size: 110, color: BUT });
  label(S, .15, 800, 1830, 'No. 02 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration · example names', { size: 13, ls: .16 });
  kinetic(S, .34, 90, 300, [{ a: 14, b: 15, size: 130, wt: 300 }, { a: 16, b: 18, size: 170, wt: 800, mt: 4, pink: [18] }], { slam: true });
  shake(S, [[WT(18), 18]]);
}
// 3. AI search can only recommend what it can find and read: binoculars, the 1900 Bastille telescope
{
  const S = scene(6.15, 9.75, { bg: 'butter', tin: { type: 'push', d: .5 }, cam: { s0: 1.0, s1: 1.12, ry0: -5, ry1: 5 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'FIND READ', 1500, { x0: 80, x1: -700, size: 480 });
  circle(S, .14, 760, 1160, 300, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  pic(S, .42, '@web/telescope.jpg', 330, 1460, 520, { duo: 'ink', frame: 10, k: THROW(6.25, -900, -35), tilt: [12, .4] });
  label(S, .5, 90, 1480, 'Telescope, Place de la Bastille, ca. 1900\nThe Met, CC0', { size: 13, ls: .12 });
  pic(S, .7, '@binoculars.png', 740, 1720, 520, { k: [[WT(23) - .3, { y: -1500, r: 30 }], [WT(23) + .2, { y: 0, r: -4, o: 1 }]], swing: [10, .8], duo: 'ink', sfx: [[WT(23) + .15, 'thud', -12]] });
  stamp(S, .86, 120, 760, 'find', WT(27), { rot: -9, size: 80, color: RASPD });
  stamp(S, .86, 520, 840, 'read', WT(29), { rot: 7, size: 80, color: INK });
  label(S, .15, 800, 60, 'No. 03 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 90, 280, [{ a: 19, b: 22, size: 110, wt: 300, keep: true, txt: ['AI', 'search', 'can', 'only'], pink: [0] }, { a: 23, b: 26, size: 118, wt: 800, mt: 4 }, { a: 27, b: 29, size: 130, wt: 800, mt: 4, pink: [27, 29] }], { slam: true });
  shake(S, [[WT(23) + .15, 14], [WT(29), 8]]);
}
// 4. service and city written plainly on your homepage
{
  const S = scene(9.75, 13.2, { bg: 'cream', tin: { type: 'slide', d: .5, color: RASP }, cam: { s0: 1.06, s1: .98, ry0: 5, ry1: -4, rx0: -2, rx1: 1 } });
  hairGrid(S, .02);
  bigWord(S, .04, 'PLAIN', 1460, { x0: -60, x1: 200, size: 640 });
  circle(S, .14, 300, 1180, 260, { at: 9.8, riso: true, off: [12, 10] });
  const home = (c, W2, H2, t) => {
    rr(c, 40, 280, W2 - 80, 360, 26, EGG); cText(c, 'Your Business', 70, 360, "800 40px 'Inter Tight'", CREAM);
    cWrap(c, 'Kitchens made to measure in Sarajevo', 70, 440, 62, W2 - 140, "800 56px 'Inter Tight'", CREAM);
    if (t > WT(32)) { c.strokeStyle = BUT; c.lineWidth = 7; c.beginPath(); c.roundRect(60, 395, 470, 125, 14); c.stroke(); }
    if (t > WT(35)) { c.strokeStyle = RASP; c.lineWidth = 7; c.beginPath(); c.roundRect(60, 520, 300, 75, 14); c.stroke(); }
    cWrap(c, 'Free quote in 24 hours. Call or message us.', 60, 720, 42, W2 - 120, "600 32px 'Inter Tight'", INK);
    rr(c, 60, 820, 320, 90, 45, RASP); cText(c, 'Get a quote', 100, 878, "800 32px 'Inter Tight'", '#fff');
  };
  phoneK(S, .62, 660, 1820, 450, { pose: [[9.75, { ry: 26, rx: -8, rz: 5 }], [10.3, { ry: -8, rx: -5, rz: -1, o: 1 }], [WT(32), { ry: 6, s: 1.04 }], [WT(35), { ry: -6, s: 1.06 }], [13.2, { ry: 2, s: 1 }]], punch: [WT(32), WT(35), WT(40)],
    state: (t) => ({ url: 'yourbusiness.com', page: (c, W2, H2) => home(c, W2, H2, t) }) });
  stamp(S, .86, 90, 760, 'service', WT(32), { rot: -8, size: 64, color: INK });
  stamp(S, .86, 130, 880, 'city', WT(35), { rot: 6, size: 70, color: INK });
  label(S, .15, 800, 60, 'No. 04 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 52);
  kinetic(S, .34, 80, 280, [{ a: 30, b: 35, size: 96, wt: 800, pink: [32, 35] }, { a: 36, b: 40, size: 104, wt: 300, mt: 4, pink: [37] }], { slam: true });
  shake(S, [[WT(32), 8], [WT(35), 8]]);
}
// 5. robots.txt lets OAI-SearchBot in
{
  const S = scene(13.2, 17.05, { bg: 'egg', tin: { type: 'push', d: .5 }, cam: { s0: 1.1, s1: 1.0, ry0: -5, ry1: 5, rx0: 2, rx1: -2 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'Allow: /', 1520, { x0: -300, x1: 100, size: 440 });
  circle(S, .14, 800, 1500, 260, { instant: true, riso: true, off: [-14, 12] });
  codeCard(S, .55, 90, 760, 900, 'yourbusiness.com/robots.txt', [
    { t: 'User-agent: *', at: 13.4 }, { t: 'Allow: /', at: 13.5 }, { t: ' ', at: 13.5 },
    { t: 'User-agent: OAI-SearchBot', at: WT(44), hl: WT(45) }, { t: 'Allow: /', at: WT(45), hl: WT(46) },
  ], { at: 13.3, fs: 34 });
  pic(S, .75, 'robot.png', 820, 1820, 360, { k: THROW(WT(45) - .2, 900, 40), swing: [6, 1.2], duo: 'cream' });
  stamp(S, .86, 520, 1290, 'let it in', WT(46), { rot: -8, size: 64, color: BUT });
  label(S, .15, 800, 1830, 'No. 05 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Per OpenAI docs', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 62);
  kinetic(S, .34, 80, 290, [{ a: 41, b: 43, size: 110, wt: 300, keep: true, txt: ['does', 'your', 'robots.txt'], pink: [2] }, { a: 44, b: 46, size: 104, wt: 800, mt: 4, keep: true, txt: ['let', 'OAI-SearchBot', 'in?'], pink: [1] }], { slam: true });
  shake(S, [[WT(46), 12]]);
}
endCard15(17.05, 47, 48, 49, 55, 'VISIBLE', { img: '@binoculars.png', iw: 340, tag: 'found by people and AI', n: '05' });
