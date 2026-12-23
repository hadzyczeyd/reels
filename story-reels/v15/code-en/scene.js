// CODE: "I built my Instagram reels in code." Every code line shown is from this engine (lib/poster.js, words.js, render log).
const DUR = 26.0;
window.MOTION = .45;

// 1. hook: a real frame of our CARD reel in a browser window, the film reel
{
  const S = scene(0, 2.45, { bg: 'cream', cam: { s0: 1.0, s1: 1.08, ry0: -3, ry1: 3, rx0: 1.5, rx1: -1 } });
  hairGrid(S, .02);
  bigWord(S, .05, '</> </>', 1480, { x0: 40, x1: -500, size: 560 });
  circle(S, .16, 700, 1260, 300, { instant: true, riso: true, off: [16, 12] });
  winShot(S, .5, 300, 760, 420, { url: 'card-en/page.html', src: '@zone/reel-card.jpg', k: [[0, { r: -4 }], [2.45, { r: -2, s: 1.02 }]], tilt: [6, .3], punch: [WT(6)] });
  pic(S, .7, '@filmreel.png', 820, 1800, 360, { k: [[0, { r: -6 }], [2.45, { r: 4 }]], duo: 'cream', swing: [6, .5] });
  regMark(S, .12, 70, 70);
  label(S, .15, 110, 60, 'Z-One', { size: 22, wt: 800, ls: .02 }); label(S, .15, 110, 92, 'I built', { size: 15 });
  label(S, .15, 800, 60, 'No. 01 / 06', { size: 15 });
  vlabel(S, .2, 40, 820, 'HTML · Playwright · FFmpeg', { size: 15 });
  bokeh(S, .98, 3, 61);
  kinetic(S, .34, 80, 300, [{ a: 0, b: 4, size: 104, wt: 300, keep: true, txt: ['I', 'built', 'my', 'Instagram', 'reels'] }, { a: 5, b: 6, size: 170, wt: 800, mt: -4, pink: [6] }], { cover: true, from: 0, slam: true });
}
// 2. no video editor
{
  const S = scene(2.45, 3.82, { bg: 'egg', tin: { type: 'zoom', d: .4 }, cam: { s0: 1.1, s1: 1.0, r0: 1, r1: -.5 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, 'EDITOR', 1460, { x0: -200, x1: 100, size: 520 });
  const tl = h('div', `position:absolute;left:140px;top:1000px;width:800px;height:240px;border-radius:18px;background:#2a1d27;overflow:hidden`,
    [0, 1, 2].map((r) => `<div style="position:absolute;left:24px;top:${30 + r * 66}px;height:46px;width:${[520, 380, 610][r]}px;border-radius:10px;background:${[RASP, BUT, '#7a5a76'][r]};opacity:.75"></div>`).join(''));
  add(S, .5, tl, (t) => { tl.style.transform = `rotate(${-3 + (t > WT(9) ? 2 : 0)}deg)`; tl.style.filter = t > WT(9) ? 'grayscale(1) brightness(.6)' : 'none'; });
  label(S, .55, 150, 1260, 'Illustration: a video editor timeline', { size: 13, ls: .12 });
  stamp(S, .86, 240, 1060, 'no', WT(7), { rot: -12, size: 140, color: BUT });
  label(S, .15, 800, 1830, 'No. 02 / 06', { size: 15 });
  kinetic(S, .34, 90, 320, [{ a: 7, b: 9, size: 150, wt: 800, pink: [9] }], { slam: true });
  shake(S, [[WT(7), 10]]);
}
// 3. every frame is a web page
{
  const S = scene(3.82, 5.9, { bg: 'butter', tin: { type: 'push', d: .5 }, cam: { s0: 1.0, s1: 1.1, ry0: -3, ry1: 3 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'FRAME FRAME', 1520, { x0: 60, x1: -600, size: 460 });
  winShot(S, .5, 190, 760, 700, { url: 'localhost/card-en/page.html  ·  t = 11.00 s', src: '@zone/reel-card2.jpg', k: [[3.82, { y: 300, r: 4 }], [4.5, { y: 0, r: -2 }]], tilt: [5, .3], punch: [WT(14)] });
  label(S, .15, 800, 60, 'No. 03 / 06', { size: 15 }); label(S, .15, 80, 1830, 'A real frame of our CARD reel', { size: 13, ls: .14 });
  kinetic(S, .34, 120, 300, [{ a: 10, b: 11, size: 130, wt: 800, pink: [11] }, { a: 12, b: 15, size: 120, wt: 300, mt: 4, pink: [14, 15] }], { slam: true });
}
// 4. one function moves everything to a moment in time
{
  const S = scene(5.9, 8.9, { bg: 'cream', tin: { type: 'slide', d: .5, color: RASP }, cam: { s0: 1.05, s1: .98, ry0: 4, ry1: -3 } });
  hairGrid(S, .02);
  bigWord(S, .04, 'seek(t)', 1480, { x0: -60, x1: 200, size: 520 });
  codeCard(S, .5, 70, 760, 940, 'lib/poster.js', [
    { t: 'window.seek = (t) => {', at: 6.0, hl: WT(17) },
    { t: '  for (const S of SCENES) {', at: 6.15 },
    { t: "    S.el.style.display = on ? 'block' : 'none';", at: 6.3 },
    { t: '    S.upd.forEach((f) => f(t));', at: 6.45, hl: WT(22) },
    { t: '  }', at: 6.6 }, { t: '};', at: 6.7 },
  ], { at: 5.95, fs: 30 });
  const tc = label(S, .7, 90, 1240, 't = 0.00 s', { size: 64, wt: 800, upper: false, ls: 0, color: RASPD });
  S.upd.push((t) => { tc.textContent = 't = ' + Math.max(0, (t - WT(22)) * 4).toFixed(2) + ' s'; });
  ruler(S, .6, 90, 1340, 900, { txt: 'any moment in time', at: WT(22) });
  label(S, .15, 800, 60, 'No. 04 / 06', { size: 15 });
  kinetic(S, .34, 80, 300, [{ a: 16, b: 19, size: 110, wt: 800, pink: [17] }, { a: 20, b: 24, size: 104, wt: 300, mt: 4, pink: [22] }], { slam: true });
}
// 5. a headless browser takes a picture of every frame, FFmpeg stitches them: Muybridge, 1878
{
  const S = scene(8.9, 14.45, { bg: 'egg', tin: { type: 'push', d: .5 }, cam: { s0: 1.08, s1: 1.0, ry0: -4, ry1: 4 } });
  hairGrid(S, .02, { op: .08 });
  bigWord(S, .04, '30 fps', 1500, { x0: -300, x1: 100, size: 520 });
  const strip = h('img', 'position:absolute;left:0;top:760px;height:240px;filter:url(#d-cream)'); strip.src = IMG15 + 'web/muybridge-strip.png';
  add(S, .45, strip, (t) => { strip.style.transform = `translateX(${lerp(1080, -900, clamp((t - 9.0) / 5.4))}px) rotate(-3deg)`; });
  label(S, .5, 80, 1020, 'Muybridge, The Horse in Motion, 1878 · public domain', { size: 13, ls: .12 });
  codeCard(S, .55, 70, 1090, 940, 'terminal', [
    { t: '$ node render.mjs page.html card-en.mp4 30', at: 9.1 },
    { t: '630/651 frames', at: WT(30), hl: WT(33) },
    { t: 'video -> out/v15/card-en.mp4', at: WT(35), hl: WT(40) },
  ], { at: 9.0, fs: 28 });
  pic(S, .78, '@filmreel.png', 860, 1860, 280, { k: THROW(WT(35), 700, 20), spin: 20, duo: 'cream' });
  label(S, .15, 800, 1830, 'No. 05 / 06', { size: 15 });
  bokeh(S, 1, 3, 71);
  kinetic(S, .34, 80, 290, [{ a: 25, b: 27, size: 110, wt: 800, pink: [27] }, { a: 28, b: 33, size: 96, wt: 300, mt: 4, pink: [33] }], { to: WT(34) - .05, slam: true });
  kinetic(S, .34, 80, 290, [{ a: 34, b: 35, size: 130, wt: 800, keep: true, txt: ['and', 'FFmpeg'], pink: [1] }, { a: 36, b: 40, size: 104, wt: 300, mt: 4 }], { from: WT(34) - .05, slam: true });
}
// 6. the voice comes from a script, text lights up on each word's timestamp
{
  const S = scene(14.45, 19.15, { bg: 'rasp', tin: { type: 'push', d: .5 }, cam: { s0: 1.06, s1: 1.0, ry0: -4, ry1: 3 } });
  hairGrid(S, .02, { op: .1 });
  bigWord(S, .04, 'WORDS', 1480, { x0: 60, x1: -500, size: 560 });
  codeCard(S, .5, 70, 860, 940, 'card-en/words.js', [
    { t: '{text: "Paste", start: 0.000},', at: 14.6, hl: WT(49) },
    { t: '{text: "your", start: 0.400},', at: 14.7, hl: WT(50) },
    { t: '{text: "website", start: 0.720},', at: 14.8, hl: WT(53) },
    { t: '{text: "link", start: 1.080},', at: 14.9, hl: WT(55) },
  ], { at: 14.5, fs: 30 });
  label(S, .15, 80, 1830, 'Voice: ElevenLabs · timestamps from the voice file', { size: 13, ls: .14, color: CREAM });
  kinetic(S, .34, 80, 290, [{ a: 41, b: 46, size: 100, wt: 300, pink: [42, 46] }, { a: 47, b: 55, size: 90, wt: 800, mt: 4, pink: [50, 51, 55] }], { slam: true });
}
// 7. I describe the scene to Claude, it writes the code
{
  const S = scene(19.15, 22.35, { bg: 'butter', tin: { type: 'iris', d: .55, x: 540, y: 1200 }, cam: { s0: 1.0, s1: 1.08, ry0: -3, ry1: 3 } });
  hairGrid(S, .02, { op: .12 });
  bigWord(S, .05, 'CLAUDE', 1500, { x0: 80, x1: -500, size: 520 });
  circle(S, .14, 300, 1200, 280, { instant: true, fill: RASP, riso: EGG, off: [12, 16] });
  phoneK(S, .62, 700, 1840, 420, { pose: [[19.15, { ry: -18, rx: -6 }], [WT(61), { ry: -6, s: 1.02 }], [22.35, { ry: 6, s: 1 }]], punch: [WT(61), WT(64)],
    state: (t) => ({ url: 'claude.ai', page: (c, W2, H2) => sChat(c, W2, H2, { title: 'Claude', msgs: [{ me: true, t: 'The postcard drops in at 3.1 s and a stamp says DON\'T POST.', typed: true, p: (t - 19.3) / 1.2 }, { t: "pic(S, .6, '@postcard.png', 560, 1660, 640, { k: DROP(2.6) });", typed: true, p: (t - WT(64)) / .8 }] }) }) });
  pic(S, .8, 'typewriter.png', 260, 1760, 380, { k: THROW(WT(57), -700, -20), bob: [6, 1.2], duo: 'ink' });
  label(S, .15, 800, 60, 'No. 06 / 06', { size: 15 }); label(S, .15, 80, 1830, 'Illustration', { size: 13, ls: .16 });
  kinetic(S, .34, 80, 290, [{ a: 56, b: 61, size: 96, wt: 800, keep: true, txt: ['I', 'describe', 'the', 'scene', 'to', 'Claude,'], pink: [5] }, { a: 62, b: 66, size: 110, wt: 300, mt: 4, pink: [66] }], { slam: true });
}
endCard15(22.35, 67, 68, 69, 78, 'CODE', { img: '@filmreel.png', iw: 280, tag: 'reels made in code', n: '06', vl: 'Free prompt · reply within a day' });
