// v15 style test: Z-One palette, Japanese-Swiss poster language, real 3D layer depth, overlapping transitions, heavy grain.
// No voice: word times are set by hand. Copy is from z-one.dev.
const DUR = 13.4;

// ---------- 1. cream poster: the hook ----------
{
  const S = scene(0, 3.6, { bg: 'cream', cam: { s0: 1.0, s1: 1.1, y0: 10, y1: -30, ry0: -4, ry1: 3, rx0: 2, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, '48—72', 1440, { x0: 40, x1: -520, size: 560 });
  circle(S, .18, 640, 1060, 330, { instant: true, riso: true, off: [16, 12] });
  halftone(S, .28, 80, 1240, 460, 380, { color: EGG, cell: 20, op: .85, at: .3 });
  img(S, .55, 'laptop.png', 600, 1470, 720, { drift: [8, 0, 1.2] });
  regMark(S, .12, 70, 70); regMark(S, .12, 1010, 1850);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 });
  label(S, .15, 110, 92, 'Web studio', { size: 15 });
  label(S, .15, 820, 60, 'No. 01 / 04', { size: 15 });
  vlabel(S, .2, 990, 330, 'Web studio · Bosnia and Herzegovina', { size: 15 });
  ruler(S, .25, 80, 1720, 420, { txt: 'from brief to live site', at: .4 });
  label(S, .25, 80, 1790, 'Illustration', { size: 13, ls: .16 });
  bokeh(S, .98, 4, 3, { op: .35, blur: 18 });
  kinetic(S, .32, 80, 300, [
    { txt: ['Your', 'full', 'website,'], times: [.2, .45, .7], size: 96, wt: 300 },
    { txt: ['ready', 'in'], times: [1.15, 1.4], size: 150, wt: 800, mt: -4 },
    { txt: ['48–72', 'hours.'], times: [1.7, 2.05], size: 150, wt: 800, mt: -10, pink: [0] },
  ], { cover: true, from: 0 });
}
// ---------- 2. eggplant poster: inquiries (push up) ----------
{
  const S = scene(3.6, 7.0, { bg: 'egg', tin: { type: 'push', d: .75 }, cam: { s0: 1.1, s1: 1.0, x0: 10, x1: 30, ry0: 3, ry1: -4, rx0: -3, rx1: 2 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'INBOX', 1480, { x0: -400, x1: 40, size: 520 });
  circle(S, .14, 360, 1080, 300, { instant: true, riso: true, off: [-14, 12] });
  dottedRing(S, .2, 360, 1080, 390, { spin: 9 });
  phone(S, .6, 640, 1700, 430, { ry0: -26, ry1: -10, rz: -3, state: (t) => ({ url: 'yourbusiness.com', caret: false, page: t > 4.6 ? 'ok' : 'blank' }) });
  img(S, .82, 'envelope.png', 250, 1500, 330, { inAt: 4.3, inDur: .9, dx: -360, rise: 80, rot: -8 });
  halftone(S, .3, 700, 120, 300, 150, { color: BUT, cell: 14, dir: 'x', inv: true, op: .7, at: 3.9 });
  vlabel(S, .2, 40, 520, 'Form · booking page · email', { size: 15 });
  label(S, .15, 80, 1800, 'Example', { size: 13, ls: .16 });
  label(S, .15, 820, 1800, 'No. 02 / 04', { size: 15 });
  bokeh(S, 1, 5, 11, { op: .3, blur: 20 });
  kinetic(S, .34, 110, 330, [
    { txt: ['Inquiries', 'land'], times: [4.05, 4.4], size: 120, wt: 800 },
    { txt: ['in', 'one', 'inbox.'], times: [4.7, 4.9, 5.15], size: 120, wt: 300, mt: 6, pink: [2] },
  ]);
  cue(4.62, 'notif', -16);
}
// ---------- 3. butter poster: bookings (iris from the sun) ----------
{
  const S = scene(7.0, 10.3, { bg: 'butter', tin: { type: 'iris', d: .8, x: 360, y: 1080 }, cam: { s0: 1.0, s1: 1.12, x0: 20, x1: -20, ry0: -5, ry1: 4, r0: -1, r1: .5 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'BOOKED', 1460, { x0: 60, x1: -460, size: 500 });
  circle(S, .16, 540, 1120, 360, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  halftone(S, .26, 600, 1300, 420, 420, { color: RASPD, cell: 22, op: .8, at: 7.3 });
  img(S, .6, 'clock.png', 540, 1530, 560, { pop: .86, inAt: 7.15, inDur: .8, duo: 'cream' });
  [['Mon', 9.0], ['Tue', 9.15], ['Wed', 9.3]].forEach(([d, a], i) => label(S, .75, 110 + i * 120, 1700, d + '\n10:30', { size: 26, wt: 800, ls: .02, at: a, color: i === 1 ? RASPD : 'rgba(26,15,25,.85)' }));
  regMark(S, .12, 1010, 70);
  vlabel(S, .2, 990, 520, 'Confirmation and reminder, automatic', { size: 15 });
  label(S, .15, 80, 60, 'No. 03 / 04', { size: 15 });
  bokeh(S, 1, 4, 21, { op: .3, blur: 18 });
  kinetic(S, .34, 80, 300, [
    { txt: ['Customers', 'book'], times: [7.6, 7.95], size: 120, wt: 800 },
    { txt: ['free', 'slots'], times: [8.25, 8.5], size: 120, wt: 800, mt: -4, pink: [0, 1] },
    { txt: ['themselves.'], times: [8.8], size: 96, wt: 300, mt: 6 },
  ]);
  cue(9.15, 'success', -15);
}
// ---------- 4. raspberry end card (slide with a butter band) ----------
{
  const S = scene(10.3, DUR, { bg: 'rasp', tin: { type: 'slide', d: .75, color: BUT }, cam: { s0: 1.08, s1: 1.0, ry0: 4, ry1: 0, rx0: -2, rx1: 0 } });
  hairGrid(S, .02, { op: .1 });
  circle(S, .15, 820, 520, 220, { at: 10.4, fill: BUT, riso: RASPD, off: [-12, 10] });
  halftone(S, .25, 80, 1260, 920, 300, { color: EGG, cell: 18, op: .55, at: 10.5 });
  regMark(S, .12, 70, 70); regMark(S, .12, 1010, 1850);
  vlabel(S, .2, 40, 620, 'Website · platform · support', { size: 15 });
  ruler(S, .3, 120, 1150, 840, { txt: 'start a project', at: 11.2 });
  label(S, .15, 820, 1800, 'No. 04 / 04', { size: 15 });
  bokeh(S, 1, 4, 31, { op: .28, blur: 20 });
  kinetic(S, .36, 120, 760, [
    { txt: ['z-one.dev'], times: [10.75], size: 190, wt: 800, keep: true },
    { txt: ['Your', 'website,', 'and', 'the', 'system', 'behind', 'it.'], times: [11.3, 11.42, 11.6, 11.72, 11.85, 12.0, 12.15], size: 50, wt: 300, mt: 26 },
  ], { width: 860 });
}
