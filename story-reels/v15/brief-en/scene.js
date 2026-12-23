// BRIEF: "I built a contact form that writes the project brief for me." Screens are real screenshots of the
// z-one.dev project form (local build of the site repo), with example answers.
const DUR = 24.6;
window.MOTION = .45;
const URL = 'z-one.dev · start a project';

// 1. hook: the real form
{
  const S = scene(0, 3.45, { bg: 'cream', cam: { s0: 1.0, s1: 1.08, ry0: -3, ry1: 3, rx0: 1.5, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, 'BRIEF BRIEF', 1500, { x0: 40, x1: -600, size: 520 });
  circle(S, .16, 760, 1380, 260, { instant: true, riso: true, off: [16, 12] });
  winShot(S, .5, 70, 860, 940, { url: URL, src: '@zone/cfg-1-empty.png', dark: true, k: [[0, { r: -2 }], [3.45, { r: -1, s: 1.02 }]], tilt: [4, .3], punch: [WT(9)] });
  pic(S, .72, '@clipboard.png', 820, 1860, 320, { k: [[0, { r: 6 }], [3.45, { r: -2 }]], duo: 'cream', swing: [5, .5] });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'I built', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 05', { size: 15 });
  label(S, .25, 80, 1830, 'z-one.dev project form', { size: 13, ls: .16 });
  bokeh(S, .98, 3, 81);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 4, size: 100, wt: 300, keep: true, txt: ['I', 'built', 'a', 'contact', 'form'] }, { a: 5, b: 11, size: 96, wt: 800, mt: 2, pink: [8, 9] }], { cover: true, from: 0, slam: true });
}
// 2. no empty message box
{
  const S = scene(3.45, 4.95, { bg: 'egg', tin: { type: 'zoom', d: .4 }, cam: { s0: 1.1, s1: 1.0, r0: 1, r1: -.5 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'EMPTY', 1460, { x0: -200, x1: 100, size: 560 });
  const box = h('div', `position:absolute;left:140px;top:900px;width:800px;padding:34px;border-radius:20px;background:${CREAM};box-shadow:20px 26px 0 rgba(20,10,20,.5);font:600 28px/1.2 'Inter Tight';color:#8e858b`,
    `Message<div style="margin-top:18px;height:230px;border:3px solid #d9d0c6;border-radius:14px"></div><div style="margin-top:22px;display:inline-block;padding:14px 28px;border-radius:30px;background:#bdb3a9;color:#fff;font-weight:800">Send</div>`);
  add(S, .5, box, (t) => { box.style.transform = `rotate(${-3 + (t > WT(15) ? 1.5 : 0)}deg)`; });
  label(S, .55, 150, 1420, 'Illustration: a usual contact form', { size: 13, ls: .12, color: CREAM });
  stamp(S, .86, 260, 1040, 'empty', WT(13), { rot: -10, size: 110, color: BUT });
  label(S, .15, 800, 1830, 'No. 02 / 05', { size: 15 });
  kinetic(S, .34, 90, 320, [{ a: 12, b: 15, size: 130, wt: 800, pink: [13] }], { slam: true });
  shake(S, [[WT(13), 10]]);
}
// 3. three questions: what do you need, what should the website bring, when
{
  const S = scene(4.95, 10.15, { bg: 'cream', tin: { type: 'slide', d: .5, color: RASP }, cam: { s0: 1.04, s1: .98, ry0: 3, ry1: -3 } });
  hairGrid(S, .02);
  bigWord(S, .04, '1 · 2 · 3', 1520, { x0: -60, x1: 200, size: 500 });
  winShot(S, .5, 70, 880, 940, { url: URL, dark: true, srcs: [[0, '@zone/cfg-1-empty.png'], [WT(19), '@zone/cfg-2-type.png'], [WT(23), '@zone/cfg-4-need.png'], [WT(28), '@zone/cfg-5a-when-empty.png']], k: [[4.95, { y: 300 }], [5.6, { y: 0 }]], tilt: [3, .3], punch: [WT(19), WT(23), WT(28)] });
  [['1', WT(19), 90, 1360], ['2', WT(23), 210, 1400], ['3', WT(28), 330, 1440]].forEach(([n, at, x, y], i) => stamp(S, .8, x, y, n, at, { rot: [-8, 5, -4][i], size: 80, color: [RASPD, INK, RASPD][i] }));
  label(S, .15, 800, 60, 'No. 03 / 05', { size: 15 }); label(S, .15, 80, 1830, 'Real form · example answers', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 280, [{ a: 16, b: 18, size: 110, wt: 800, pink: [16] }, { a: 19, b: 22, size: 80, wt: 300, mt: 4, pink: [22] }, { a: 23, b: 27, size: 80, wt: 300, mt: 2, pink: [27] }, { a: 28, b: 29, size: 80, wt: 300, mt: 2, pink: [29] }], { slam: true });
}
// 4. every answer drops into a brief, the first message already says what the job is
{
  const S = scene(10.15, 16.0, { bg: 'butter', tin: { type: 'push', d: .5 }, cam: { s0: 1.06, s1: 1.0, ry0: -3, ry1: 3 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'THE JOB', 1520, { x0: 60, x1: -500, size: 520 });
  winShot(S, .55, 380, 820, 620, { url: 'Project brief', src: '@zone/cfg-brief-full.png', dark: true, k: [[10.15, { x: 500, r: 6 }], [10.8, { x: 0, r: 2 }]], tilt: [4, .3], punch: [WT(35), WT(49)] });
  pic(S, .42, '@web/switchboard.jpg', 250, 1620, 400, { duo: 'ink', frame: 10, k: THROW(WT(39), -700, -15), tilt: [6, .4] });
  label(S, .5, 60, 1640, 'Telephone operators, Seattle, 1952\nSeattle Municipal Archives, item 24092, CC BY 2.0', { size: 12, ls: .1 });
  stamp(S, .86, 380, 1440, 'the job, already', WT(46), { rot: -6, size: 50, color: RASPD });
  label(S, .15, 800, 60, 'No. 04 / 05', { size: 15 });
  kinetic(S, .34, 80, 280, [{ a: 30, b: 34, size: 100, wt: 800, pink: [32] }, { a: 35, b: 38, size: 100, wt: 300, mt: 2, pink: [35] }], { to: WT(39) - .05, slam: true });
  kinetic(S, .34, 80, 280, [{ a: 39, b: 44, size: 90, wt: 300, keep: true, txt: ['so', 'the', 'first', 'message', 'I', 'get'], pink: [3] }, { a: 45, b: 50, size: 104, wt: 800, mt: 4, pink: [49] }], { from: WT(39) - .05, slam: true });
}
// 5. copy the idea: ask what, why and when
{
  const S = scene(16.0, 20.35, { bg: 'rasp', tin: { type: 'push', d: .5 }, cam: { s0: 1.06, s1: 1.0, ry0: -4, ry1: 3 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, 'WHAT WHY WHEN', 1500, { x0: 60, x1: -900, size: 440 });
  pic(S, .55, '@clipboard.png', 760, 1800, 440, { k: [[16.0, { y: -1400, r: 10 }], [16.6, { y: 0, r: -3 }]], swing: [5, .5], duo: 'butter' });
  [['what?', WT(59), 90, 900, -8, BUT], ['why?', WT(60), 140, 1040, 6, CREAM], ['when?', WT(62), 90, 1180, -4, BUT]].forEach(([tx, at, x, y, r, col]) => stamp(S, .86, x, y, tx, at, { rot: r, size: 90, color: col }));
  label(S, .15, 800, 60, 'No. 05 / 05', { size: 15 });
  kinetic(S, .34, 80, 290, [{ a: 51, b: 57, size: 96, wt: 300 }, { a: 58, b: 62, size: 120, wt: 800, mt: 4, pink: [59, 60, 62] }], { slam: true });
  shake(S, [[WT(62), 8]]);
}
endCard15(20.35, 63, 64, 65, 74, 'BRIEF', { img: '@clipboard.png', iw: 280, tag: 'forms that bring real inquiries', n: '05', vl: 'Free · reply within a day' });
