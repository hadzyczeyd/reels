// STAGING: the free vercel.app / netlify.app / lovable.app address may still be live and on Google.
const DUR = 25.6;
const DOM = 'yourbusiness.com', FREE = 'yourbusiness.vercel.app';
const RES = (free) => [{ dom: free, title: 'Your Business: kitchens made to measure', desc: 'Free quote in 24 hours. Sarajevo.', hl: true }, { dom: DOM, title: 'Your Business: kitchens made to measure', desc: 'Free quote in 24 hours. Sarajevo.' }];

// 1. hook: your domain
{
  const S = scene(0, 2.05, { bg: 'cream', cam: { s0: 1.0, s1: 1.1, ry0: -4, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, '.com.com', 1480, { x0: 40, x1: -500, size: 540 });
  circle(S, .16, 660, 1180, 330, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1300, 380, 360, { color: EGG, cell: 20, op: .8, at: .2 });
  phoneK(S, .62, 640, 1760, 430, { pose: [[0, { ry: -26, rx: -8, rz: -5 }], [1.0, { ry: 16, rx: -4, rz: 4, s: 1.05 }], [2.05, { ry: -6, rz: -1, s: 1 }]], punch: [WT(5)], state: () => ({ url: DOM, page: 'ok' }) });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'Domain check', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 06', { size: 15 });
  vlabel(S, .2, 40, 600, 'Vercel · Netlify · Lovable', { size: 15 });
  label(S, .25, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 5);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 2, size: 104, wt: 300 }, { a: 3, b: 5, size: 150, wt: 800, mt: -4, pink: [5] }], { cover: true, from: 0, slam: true });
  shake(S, [[WT(5), 10]]);
}
// 2. but the free address may still be live: scaffold drops, phone flips to the free address
{
  const S = scene(2.05, 5.2, { bg: 'egg', tin: { type: 'push', d: .6 }, cam: { s0: 1.12, s1: 1.0, x0: 20, x1: -10, ry0: 6, ry1: -5 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'STILL LIVE', 1480, { x0: -300, x1: 100, size: 480 });
  circle(S, .14, 300, 1100, 280, { instant: true, riso: true, off: [-14, 12] });
  pic(S, .5, '@scaffold.png', 290, 1720, 470, { k: DROP(2.3), swing: [3, .8], sfx: [[2.78, 'thud', -12]] });
  phoneK(S, .66, 720, 1800, 400, { pose: [[2.05, { ry: -8, rx: -6 }], [WT(9) - .1, { ry: -8 }], [WT(9) + .6, { ry: 352, rx: -6, o: 1 }], [5.2, { ry: 356 }]], punch: [WT(16)],
    state: (t) => ({ url: t > WT(9) + .25 ? FREE : DOM, page: 'ok' }) });
  stamp(S, .84, 420, 1260, 'still live', WT(16), { rot: -10, size: 60, color: BUT });
  label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 }); label(S, .15, 800, 1830, 'No. 02 / 06', { size: 15 });
  bokeh(S, 1, 4, 13);
  kinetic(S, .34, 90, 290, [{ a: 6, b: 9, size: 110, wt: 300, pink: [8, 9] }, { a: 10, b: 12, size: 110, wt: 300 }, { a: 13, b: 16, size: 132, wt: 800, mt: 6 }], { slam: true });
  shake(S, [[2.78, 14], [WT(16), 10]]);
}
// 3a. search site:vercel.app + your name
{
  const S = scene(5.2, 9.95, { bg: 'cream', tin: { type: 'slide', d: .6, color: RASP }, cam: { s0: 1.06, s1: .98, ry0: 5, ry1: -4, rx0: -2, rx1: 1 } });
  hairGrid(S, .02);
  bigWord(S, .04, 'site:', 1500, { x0: -60, x1: 200, size: 620 });
  circle(S, .14, 760, 1060, 260, { at: 5.3, riso: true, off: [12, 10] });
  phoneK(S, .64, 560, 1800, 460, { pose: [[5.2, { ry: 30, rx: -10, rz: 6, s: .85 }], [5.8, { ry: -8, rx: -5, rz: -1, s: 1, o: 1 }], [WT(24), { ry: 8, s: 1.04 }], [9.95, { ry: -4, s: 1 }]], punch: [WT(20), WT(24) + .3],
    move: [[5.2, { x: 0, y: 300 }], [5.8, { x: 0, y: 0, o: 1 }]],
    state: (t) => ({ url: 'google.com', page: (c, W2, H2) => sGoogle(c, W2, H2, { q: typed('site:vercel.app yourbusiness', WT(20), WT(24) + .3, t), res: RES(FREE), n: t > WT(24) + .45 ? 2 : 0 }) }) });
  pic(S, .8, 'magnifier.png', 860, 1500, 340, { k: THROW(WT(20), 900, 50), swing: [8, .9], duo: 'cream' });
  stamp(S, .86, 80, 1150, 'vercel.app', WT(20) + .2, { rot: -6, size: 52 });
  label(S, .15, 800, 60, 'No. 03 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 23);
  kinetic(S, .34, 80, 280, [{ a: 17, b: 19, size: 110, wt: 300 }, { a: 20, b: 20, size: 118, wt: 800, keep: true, pink: true }, { a: 21, b: 24, size: 92, wt: 300, mt: 6 }], { slam: true });
  shake(S, [[WT(20), 10]]);
}
// 3b. or netlify.app, or lovable.app
{
  const S = scene(9.95, 13.65, { bg: 'butter', tin: { type: 'zoom', d: .45 }, cam: { s0: 1.0, s1: 1.12, r0: -.8, r1: .8, ry0: -4, ry1: 4 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, '.app .app', 1500, { x0: 80, x1: -600, size: 500 });
  circle(S, .16, 540, 1150, 340, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  phoneK(S, .62, 540, 1820, 440, { pose: [[9.95, { ry: -20, rx: -6 }], [WT(26) - .1, { ry: -20 }], [WT(26) + .45, { ry: 20, rz: 4, s: 1.06, o: 1 }], [WT(28) - .1, { ry: 20 }], [WT(28) + .45, { ry: -18, rz: -4, s: 1.06, o: 1 }], [13.65, { ry: -10, s: 1 }]],
    state: (t) => { const q = t > WT(28) ? 'site:lovable.app yourbusiness' : 'site:netlify.app yourbusiness'; const f = t > WT(28) ? 'yourbusiness.lovable.app' : 'yourbusiness.netlify.app'; return { url: 'google.com', page: (c, W2, H2) => sGoogle(c, W2, H2, { q, res: RES(f), n: 2 }) }; } });
  stamp(S, .84, 90, 700, 'netlify.app', WT(26), { rot: -8, size: 54, color: RASPD });
  stamp(S, .84, 500, 820, 'lovable.app', WT(28), { rot: 7, size: 54, color: INK });
  label(S, .15, 800, 60, 'No. 03 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 90, 290, [{ a: 25, b: 26, size: 120, wt: 800, keep: true, pink: [26] }, { a: 27, b: 28, size: 120, wt: 800, keep: true, mt: 4, pink: [28] }], { slam: true });
  shake(S, [[WT(26), 12], [WT(28), 12]]);
}
// 4. second copy, visitors land on the old one: the 1880s construction photo doubles, the old leaving man walks off
{
  const S = scene(13.65, 19.5, { bg: 'egg', tin: { type: 'push', d: .6 }, cam: { s0: 1.1, s1: 1.0, x0: -20, x1: 20, ry0: -5, ry1: 5, rx0: 2, rx1: -2 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'COPY COPY', 1500, { x0: -400, x1: 100, size: 480 });
  pic(S, .42, '@web/construction.jpg', 400, 1420, 560, { duo: 'cream', frame: 12, k: [[13.6, { x: -900, r: -30 }], [14.2, { x: 0, r: -6, o: 1 }]], tilt: [10, .4] });
  pic(S, .5, '@web/construction.jpg', 680, 1520, 560, { duo: 'butter', frame: 12, k: [[WT(41) - .2, { x: 900, r: 30, op: 0 }], [WT(41) - .15, { op: 1 }], [WT(41) + .35, { x: 0, r: 5, o: 1 }]], tilt: [10, .45], sfx: [[WT(41) + .3, 'thud', -12]] });
  label(S, .55, 120, 1450, 'Construction site, 1880s\nThe Met, CC0', { size: 13, ls: .12 });
  stamp(S, .84, 560, 1100, 'second copy', WT(41) + .3, { rot: -9, size: 56, color: BUT });
  pic(S, .78, 'leaving.png', 300, 1860, 300, { k: [[WT(44), { x: 900, op: 1 }], [WT(46) + .2, { x: 0 }], [19.5, { x: -260 }]], bob: [8, 2.4], duo: 'cream' });
  label(S, .15, 800, 1830, 'No. 04 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 33);
  kinetic(S, .34, 80, 290, [{ a: 29, b: 33, size: 100, wt: 300 }, { a: 34, b: 37, size: 100, wt: 300 }, { a: 38, b: 42, size: 120, wt: 800, mt: 6, pink: [41, 42] }], { to: WT(43) - .05, slam: true });
  kinetic(S, .34, 80, 290, [{ a: 43, b: 46, size: 108, wt: 300 }, { a: 47, b: 50, size: 140, wt: 800, mt: 4, pink: [49, 50] }], { from: WT(43) - .05, slam: true });
  shake(S, [[WT(41) + .3, 14]]);
}
// 5. one redirect: the address line swaps and an arrow throws the visitor to your real domain
{
  const S = scene(19.5, 22.7, { bg: 'rasp', tin: { type: 'push', d: .6 }, cam: { s0: 1.1, s1: 1.0, ry0: -6, ry1: 5 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, 'REDIRECT', 1480, { x0: 60, x1: -700, size: 480 });
  circle(S, .14, 760, 1160, 280, { instant: true, fill: BUT, riso: RASPD, off: [-16, 12] });
  phoneK(S, .62, 560, 1800, 440, { pose: [[19.5, { ry: -20, rx: -6, s: .9 }], [WT(53) - .1, { ry: -14, s: 1 }], [WT(53) + .55, { ry: 346, rx: -4, s: 1.08, o: 1 }], [22.7, { ry: 350, s: 1 }]], punch: [WT(59)],
    state: (t) => ({ url: t > WT(53) + .3 ? DOM : FREE, page: 'ok' }) });
  label(S, .7, 90, 560, FREE, { size: 30, wt: 800, upper: false, ls: 0, color: CREAM, at: WT(51) });
  leader(S, .7, 120, 630, 600, 690, WT(52), { color: BUT });
  label(S, .7, 520, 715, '→ ' + DOM, { size: 34, wt: 800, upper: false, ls: 0, color: BUT, at: WT(58) });
  label(S, .15, 800, 60, 'No. 05 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 43);
  kinetic(S, .34, 80, 290, [{ a: 51, b: 53, size: 120, wt: 800, pink: [52] }, { a: 54, b: 59, size: 100, wt: 300, mt: 6 }], { slam: true });
  shake(S, [[WT(53) + .55, 12]]);
}
endCard15(22.7, 60, 61, 62, 67, 'STAGING', { img: '@scaffold.png', iw: 300, tag: 'one domain, one site', n: '06' });
