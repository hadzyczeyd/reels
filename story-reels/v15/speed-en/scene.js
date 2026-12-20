// SPEED: PageSpeed Insights, ignore the score, look at Largest Contentful Paint.
// Google's thresholds: good at or under 2.5 s, poor over 4 s. Report screens are illustrations.
const DUR = 22.4;
const URL = 'pagespeed.web.dev';

// 1. hook
{
  const S = scene(0, 2.95, { bg: 'cream', cam: { s0: 1.0, s1: 1.1, ry0: -4, ry1: 4, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, 'FAST?FAST?', 1480, { x0: 40, x1: -700, size: 520 });
  circle(S, .16, 660, 1180, 330, { instant: true, riso: true, off: [18, 12] });
  halftone(S, .26, 80, 1300, 380, 360, { color: EGG, cell: 20, op: .8, at: .2 });
  phoneK(S, .62, 620, 1760, 430, { pose: [[0, { ry: -26, rx: -8, rz: -5 }], [1.2, { ry: 16, rx: -4, rz: 4, s: 1.05 }], [2.95, { ry: -8, rz: -1, s: 1 }]], punch: [WT(4), WT(5)],
    state: (t) => ({ url: URL, page: (c, W2, H2) => sPSI(c, W2, H2, { score: 41, lcp: 5.1, p: clamp((t - 1.2) / 1.4) }) }) });
  pic(S, .8, '@stopwatch.png', 250, 1640, 300, { k: [[WT(4) - .3, { x: -700, r: -120, s: .6 }], [WT(4) + .3, { x: 0, r: -12, s: 1, o: 1 }]], swing: [10, 1.1], duo: 'cream' });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'Speed check', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 06', { size: 15 });
  vlabel(S, .2, 990, 600, 'PageSpeed Insights · mobile', { size: 15 });
  label(S, .25, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 7);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 3, size: 100, wt: 300 }, { a: 4, b: 5, size: 128, wt: 800, mt: -4, keep: true, pink: [4, 5] }], { cover: true, from: 0, slam: true });
  shake(S, [[WT(4) + .3, 10]]);
}
// 2. ignore the big score
{
  const S = scene(2.95, 4.35, { bg: 'egg', tin: { type: 'zoom', d: .4 }, cam: { s0: 1.15, s1: 1.0, r0: 2, r1: -1 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, '41', 1300, { x0: -100, x1: 200, size: 900 });
  phoneK(S, .6, 560, 1880, 520, { pose: [[2.95, { ry: 20, rx: -8, rz: 6, s: 1.1 }], [3.4, { ry: -6, rx: -6, rz: -2, s: 1.15, o: 1 }], [4.35, { ry: 4, s: 1.1 }]], punch: [WT(9)],
    state: () => ({ url: URL, page: (c, W2, H2) => sPSI(c, W2, H2, { score: 41, lcp: 5.1, dimScore: false }) }) });
  stamp(S, .85, 300, 1040, 'ignore', WT(6) + .05, { rot: -14, size: 90, color: BUT });
  label(S, .15, 800, 60, 'No. 02 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 300, [{ a: 6, b: 6, size: 150, wt: 800, pink: true }, { a: 7, b: 9, size: 130, wt: 300, mt: 4 }], { slam: true });
  shake(S, [[WT(6) + .2, 18]]);
}
// 3. look at one number: LCP. Stopwatch swings in big.
{
  const S = scene(4.35, 7.55, { bg: 'butter', tin: { type: 'push', d: .55 }, cam: { s0: 1.0, s1: 1.1, ry0: -3, ry1: 4 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'LCP LCP', 1500, { x0: 80, x1: -600, size: 560 });
  circle(S, .14, 300, 1180, 280, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  pic(S, .5, '@stopwatch.png', 300, 1560, 420, { k: [[4.3, { y: -1400, r: 40 }], [4.85, { y: 0, r: 0, o: 1 }]], swing: [16, .7], duo: 'ink', sfx: [[4.8, 'thud', -12]] });
  phoneK(S, .64, 720, 1820, 420, { pose: [[4.35, { ry: -30, rx: -6, s: .9 }], [WT(14) - .1, { ry: -14, s: 1 }], [WT(14) + .4, { ry: 8, rz: 3, s: 1.08, o: 1 }], [7.55, { ry: -4, s: 1 }]], punch: [WT(12), WT(16)],
    state: (t) => ({ url: URL, page: (c, W2, H2) => sPSI(c, W2, H2, { score: 41, lcp: 5.1, dimScore: true, hlLcp: t > WT(14) }) }) });
  stamp(S, .86, 520, 1160, 'LCP', WT(14) + .1, { rot: 8, size: 80, color: RASPD });
  label(S, .15, 800, 60, 'No. 03 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 110, 280, [{ a: 10, b: 13, size: 110, wt: 300, pink: [12] }, { a: 14, b: 16, size: 118, wt: 800, mt: 4, keep: true }], { slam: true });
  shake(S, [[4.8, 14], [WT(14) + .2, 10]]);
}
// 4. how long your main content takes to show up on a phone: page loads, clock spins
{
  const S = scene(7.55, 11.0, { bg: 'cream', tin: { type: 'slide', d: .55, color: BUT }, cam: { s0: 1.06, s1: .98, x0: -20, x1: 20, ry0: 4, ry1: -4 } });
  hairGrid(S, .02);
  bigWord(S, .04, '0 s → ?', 1500, { x0: -60, x1: 200, size: 540 });
  circle(S, .12, 760, 1100, 260, { at: 7.6, riso: true, off: [12, 10] });
  phoneK(S, .62, 560, 1800, 450, { pose: [[7.55, { ry: 26, rx: -8, rz: 5 }], [8.2, { ry: -8, rx: -5, rz: -1, o: 1 }], [WT(29), { ry: 8, s: 1.05 }], [11, { ry: -3, s: 1 }]], punch: [WT(25), WT(29)],
    state: (t) => ({ url: 'yourbusiness.com', page: t > WT(25) ? 'ok' : 'blank' }) });
  pic(S, .8, 'clock.png', 860, 1520, 300, { k: THROW(7.7, 900, 60), spin: 0, swing: [12, 2], duo: 'cream', sfx: [[8.2, 'clock', -12]] });
  ruler(S, .3, 120, 1150, 840, { txt: 'until the main content shows', at: 8.4 });
  label(S, .15, 800, 60, 'No. 04 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 27);
  kinetic(S, .34, 80, 280, [{ a: 17, b: 22, size: 98, wt: 300, pink: [21, 22] }, { a: 23, b: 29, size: 104, wt: 800, mt: 4, pink: [29] }], { slam: true });
  cue(WT(25), 'success', -15);
}
// 5. good under 2.5 s, poor over 4 s: the number counts on the phone, the 1889 foot-race card flies in
{
  const S = scene(11.0, 15.85, { bg: 'egg', tin: { type: 'push', d: .55 }, cam: { s0: 1.1, s1: 1.0, ry0: -5, ry1: 5, rx0: 2, rx1: -2 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, '2.5  4.0', 1500, { x0: -300, x1: 100, size: 480 });
  circle(S, .14, 760, 1100, 280, { instant: true, riso: true, off: [-14, 12] });
  pic(S, .46, '@web/footrace.jpg', 300, 1420, 480, { duo: false, frame: 10, k: THROW(11.2, -900, -30), tilt: [12, .45] });
  label(S, .5, 70, 1440, 'Foot Race, 1889\nThe Met, CC0', { size: 13, ls: .12 });
  phoneK(S, .64, 720, 1820, 410, { pose: [[11, { ry: -20, rx: -6 }], [WT(38) - .1, { ry: -14 }], [WT(38) + .4, { ry: 10, rz: 3, s: 1.06, o: 1 }], [WT(43) - .1, { ry: 10 }], [WT(43) + .4, { ry: -16, rz: -4, s: 1.08, o: 1 }], [15.85, { ry: -8, s: 1 }]],
    state: (t) => { const lcp = t < WT(38) ? lerp(4.6, 1.9, clamp((t - 11.4) / (WT(38) - 11.4))) : t < WT(39) ? 1.9 : lerp(1.9, 5.1, clamp((t - WT(39)) / (WT(43) - WT(39)))); return { url: URL, page: (c, W2, H2) => sPSI(c, W2, H2, { score: 41, lcp, dimScore: true, hlLcp: true }) }; } });
  stamp(S, .86, 80, 720, 'good ≤ 2.5 s', WT(38), { rot: -8, size: 54, color: BUT });
  stamp(S, .86, 420, 830, 'poor > 4 s', WT(43), { rot: 6, size: 54, color: RASP });
  label(S, .15, 800, 1830, 'No. 05 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, 1, 4, 37);
  kinetic(S, .34, 80, 280, [{ a: 30, b: 33, size: 96, wt: 300 }, { a: 34, b: 38, size: 104, wt: 800, mt: 4, pink: [38] }], { to: WT(39) - .05, slam: true });
  kinetic(S, .34, 80, 280, [{ a: 39, b: 41, size: 120, wt: 300 }, { a: 42, b: 43, size: 150, wt: 800, mt: 4, pink: [43] }], { from: WT(39) - .05, slam: true });
  shake(S, [[WT(38), 10], [WT(43), 16]]);
}
// 6. often it's one huge image: the old camera drops like a weight
{
  const S = scene(15.85, 18.5, { bg: 'rasp', tin: { type: 'zoom', d: .45 }, cam: { s0: 1.0, s1: 1.14, r0: -1, r1: 1, ry0: -4, ry1: 4 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, 'HUGE', 1420, { x0: 60, x1: -400, size: 680 });
  circle(S, .14, 540, 1220, 360, { instant: true, fill: BUT, riso: RASPD, off: [-16, 12] });
  pic(S, .62, 'camera.png', 540, 1640, 760, { k: [[WT(47) - .35, { y: -1600, r: 20, s: 1.3 }], [WT(47) + .05, { y: 0, r: -4, s: 1.12 }], [WT(47) + .4, { r: 0, s: 1, o: 1 }]], bob: [6, 1.5], duo: 'butter', sfx: [[WT(47) + .02, 'boom', -11]] });
  stamp(S, .86, 300, 1130, 'one huge image', WT(48), { rot: -8, size: 58, color: CREAM });
  label(S, .15, 800, 60, 'No. 06 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 290, [{ a: 44, b: 46, size: 110, wt: 300 }, { a: 47, b: 48, size: 170, wt: 800, mt: 4, pink: [47] }, { a: 49, b: 51, size: 110, wt: 300, mt: 4 }], { slam: true });
  shake(S, [[WT(47) + .05, 26]]);
}
endCard15(18.5, 52, 53, 54, 63, 'SPEED', { img: '@stopwatch.png', iw: 280, tag: 'websites that load fast', n: '06' });
