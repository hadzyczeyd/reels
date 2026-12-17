// CONSOLE reel (vibe-coded apps). Word indexes refer to words.js.
const DUR = 23.8;
const APP = 'yourapp.lovable.app';
const ERR1 = "Uncaught TypeError: Cannot read", ERR1b = "  properties of undefined", ERR2 = "POST /api/signup 500";
const signup = (state) => (c, W2) => {   // a signup form on the phone; 'sending' spins forever
  c.fillStyle = '#111'; c.font = "800 64px 'Inter Tight'"; c.fillText('Create account', 60, 380);
  [['Name', 'Ana'], ['Email', 'ana@mail.com']].forEach(([l, v], i) => { const y = 470 + i * 170; c.fillStyle = '#888'; c.font = "600 28px 'Inter Tight'"; c.fillText(l, 64, y);
    c.strokeStyle = '#ccc'; c.lineWidth = 3; c.beginPath(); c.roundRect(60, y + 18, W2 - 120, 90, 18); c.stroke(); c.fillStyle = '#111'; c.font = "700 34px 'Inter Tight'"; c.fillText(v, 86, y + 76); });
  c.fillStyle = PINK; c.beginPath(); c.roundRect(60, 860, W2 - 120, 110, 55); c.fill();
  c.fillStyle = '#fff'; c.font = "800 38px 'Inter Tight'"; c.textAlign = 'center'; c.fillText(state === 'sending' ? 'Sending…' : 'Sign up', W2 / 2, 928); c.textAlign = 'left';
};

// 1. hook: old Krea robot as "the AI builder", tool names on leader lines
{
  const S = scene(0, 3.12, { noCut: true, cam: { s0: 1.0, s1: 1.1, y0: 0, y1: -30 } });
  label(S, .1, 70, 70, 'Vibe-coded app\ncheck in 10 seconds', { size: 22, wt: 800 }); label(S, .1, 70, 132, 'by z-one.dev', { size: 15 });
  badge(S, .15, 950, 60, '03'); label(S, .1, 860, 140, 'tip / 003', { size: 15 });
  bigWord(S, .05, 'vibe coded.', 1500, { x0: 40, x1: -700, size: 460 });
  circle(S, .3, 520, 1140, 360, { instant: true });
  dottedRing(S, .35, 520, 1140, 460, { spin: 10 });
  img(S, .6, 'robot.png', 520, 1780, 560, { drift: [8, 0, 1.4] });
  [['Lovable', .96, 860], ['Bolt', 1.6, 1010], ['Cursor', 2.24, 1160]].forEach(([n, at, yy], i) => {
    leader(S, .7, 700, yy + 60, 820, yy, at); label(S, .7, 830, yy - 20, n, { size: 26, wt: 800, upper: false, at: at + .15, css: 'background:#fff;padding:8px 16px;border-radius:99px' });
  });
  barcode(S, .45, 70, 1690, 240, 46, 13); label(S, .45, 70, 1770, 'Illustration', { size: 14, ls: .14 });
  kinetic(S, .3, 70, 330, [{ a: 0, b: 3, size: 78, wt: 300 }, { a: 4, b: 7, size: 124, wt: 800, mt: -8, pink: [0, 1, 3], keep: true, txt: ['Lovable,', 'Bolt', 'or', 'Cursor?'] }], { cover: true, from: 0 });
}
// 2. open it in Chrome / right-click, Inspect, Console: steps as UI chips over the old Krea laptop
{
  const S = scene(3.12, 7.28, { dark: true, flash: true, cam: { s0: 1.08, s1: 1.0, x0: -20, x1: 20 } });
  bigWord(S, .05, 'inspect.', 1420, { x0: -80, x1: -620, size: 520, color: '#1d1d1d' });
  circle(S, .15, 760, 1260, 300, { at: 3.2 });
  img(S, .45, 'laptop.png', 520, 1760, 880, { pop: .9, inAt: 3.12, inDur: .3 });
  card(S, .75, 120, 760, 360, 'Step 1', [['Right-click']], 4.4, { rot: -3 });
  card(S, .78, 360, 920, 360, 'Step 2', [['Inspect']], 5.4, { rot: 2, pitch: 1.15 });
  card(S, .8, 600, 1080, 380, 'Step 3', [['Console']], 6.32, { rot: -2, pitch: 1.3 });
  label(S, .3, 70, 1800, 'Chrome on desktop. Shortcut: Ctrl+Shift+J / Cmd+Option+J', { size: 14, ls: .08 });
  kinetic(S, .3, 70, 260, [{ a: 8, b: 11, size: 150, wt: 800 }], { to: 4.3 });
  kinetic(S, .3, 70, 260, [{ a: 12, b: 14, size: 120, wt: 800, keep: true, txt: ['right-click,', 'Inspect,', 'then'] }, { a: 15, b: 15, size: 150, wt: 800, mt: -6, pink: true, txt: ['Console'] }], { from: 4.3, keep: true });
}
quickSecs(7.28, 8.4, 16, 17, '00:10', { img: 'magnifier.png', w: 520, rot: -14, l1: 'T-minus 00:10' });
// 4. red lines are errors: a console card + the 1947 "first actual case of bug" log (internet, public domain)
{
  const S = scene(8.4, 11.12, { cam: { s0: 1.0, s1: 1.12, r0: -1, r1: 1 } });
  rect(S, .15, 640, 520, 360, 520, { at: 8.4 });
  bigWord(S, .05, 'errors.', 1500, { x0: 60, x1: -420, size: 540 });
  const wrap = h('div', 'position:absolute;left:600px;top:560px;width:380px;height:430px;perspective:1600px');
  const im = h('img', 'width:100%;height:100%;object-fit:cover;box-shadow:0 30px 60px rgba(0,0,0,.4)'); im.src = IMG + 'moth.jpg'; wrap.appendChild(im);
  add(S, .45, wrap, (t) => { im.style.transform = `rotateY(${lerp(-24, 8, eio((t - S.t0) / 2.7))}deg) rotateZ(5deg)`; });
  label(S, .5, 140, 900, '1947: the first logged computer\n"bug" was a real moth', { size: 15, wt: 800 });
  label(S, .3, 70, 1800, 'A Moth, Nicolaas Struyk, 18th century / The Met, CC0', { size: 14, ls: .08 });
  codeCard(S, .7, 70, 980, 920, 'Console', [
    { t: '> app loaded', at: 8.5 }, { t: ERR1, at: 8.7, err: true }, { t: ERR1b, at: 8.7, err: true },
    { t: '[vite] connected', at: 9.0 }, { t: 'Warning: Each child in a list…', at: 9.3, warn: true }, { t: ERR2, at: 9.6, err: true }], { at: 8.45, fs: 27, css: 'margin-top:90px' });
  label(S, .1, 70, 70, 'Illustration', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'red = error, yellow = warning', { size: 15 });
  kinetic(S, .3, 70, 260, [{ a: 18, b: 19, size: 78, wt: 300 }, { a: 20, b: 21, size: 150, wt: 800, mt: -6, pink: [21] }], { to: 10.0 });
  kinetic(S, .3, 70, 260, [{ a: 22, b: 22, size: 78, wt: 300 }, { a: 23, b: 24, size: 150, wt: 800, mt: -6 }], { from: 10.0 });
  cue(9.28, 'error', -13); cue(9.6, 'glitch', -16);
}
// 5. a red line on your signup page: the form never sends (3D phone)
{
  const S = scene(11.12, 14.88, { dark: true, flash: true, cam: { s0: 1.0, s1: 1.1, y0: 30, y1: -10 } });
  bigWord(S, .05, 'sending…', 1460, { x0: 60, x1: -700, size: 460, color: '#1d1d1d' });
  circle(S, .15, 380, 1130, 320, { at: 11.2 });
  dottedRing(S, .3, 380, 1130, 420, { color: '#fff', spin: -12 });
  phone(S, .6, 380, 1760, 400, { ry0: 18, ry1: 6, rz: 3, state: (t) => ({ url: APP + '/signup', page: signup(t > 13.36 ? 'sending' : 'idle') }) });
  codeCard(S, .75, 470, 1300, 560, 'Console', [{ t: ERR2, err: true }, { t: 'never resolved', at: 14.0 }], { at: 13.76, fs: 24, rot: 2 });
  label(S, .3, 70, 1800, 'Illustration', { size: 14, ls: .1 });
  kinetic(S, .3, 70, 240, [{ a: 25, b: 30, size: 72, wt: 300 }, { a: 31, b: 32, size: 140, wt: 800, mt: -6, pink: [31] }], { to: 12.75 });
  kinetic(S, .3, 70, 240, [{ a: 33, b: 35, size: 72, wt: 300 }, { a: 36, b: 38, size: 140, wt: 800, mt: -6 }], { from: 12.75 });
  cue(13.36, 'tap', -10); cue(13.76, 'error', -13);
}
// 6. visitors won't tell you, they just leave: NEW Krea image, a man walking out through a door
{
  const S = scene(14.88, 17.52, { cam: { s0: 1.12, s1: 1.0, x0: 30, x1: -30 } });
  rect(S, .15, 330, 560, 420, 1060, { at: 14.88, from: 'top' });
  rect(S, .2, 290, 520, 500, 1140, { stroke: '#111', sw: 2, instant: true, sfx: false });
  bigWord(S, .05, 'gone.', 1480, { x0: -400, x1: 80, size: 560 });
  img(S, .6, 'leaving.png', 540, 1840, 640, { drift: [5, 0, 1.6] });
  label(S, .1, 70, 70, 'no error message', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'no email, no complaint', { size: 15 });
  label(S, .1, 860, 1800, 'Illustration', { size: 14, ls: .14 });
  kinetic(S, .3, 70, 280, [{ a: 39, b: 40, size: 78, wt: 300 }, { a: 41, b: 43, size: 150, wt: 800, mt: -6 }], { to: 16.25 });
  kinetic(S, .3, 70, 280, [{ a: 44, b: 45, size: 78, wt: 300 }, { a: 46, b: 46, size: 190, wt: 800, mt: -6, pink: true }], { from: 16.25 });
  cue(16.72, 'woosh', -14);
}
// 7. copy the red text into Claude: exploded 3D phone, the pasted error on its screen
{
  const S = scene(17.52, 20.88, { dark: true, flash: true, cam: { s0: 1.0, s1: 1.08 } });
  bigWord(S, .05, 'ask.', 1460, { x0: 40, x1: -300, size: 600, color: '#1c1c1c' });
  circle(S, .15, 420, 1080, 280, { at: 17.6 });
  const chat = (c, W2) => {
    c.fillStyle = '#f1f1f1'; c.beginPath(); c.roundRect(120, 330, W2 - 160, 330, 30); c.fill();
    c.fillStyle = '#d4243a'; c.font = "600 26px JB"; ['POST /api/signup 500', 'TypeError: Cannot read', 'properties of undefined'].forEach((l, i) => c.fillText(l, 150, 400 + i * 44));
    c.fillStyle = '#111'; c.font = "700 32px 'Inter Tight'"; c.fillText('What does this break', 150, 560); c.fillText('in my signup flow?', 150, 604);
    c.fillStyle = '#e8e8e8'; c.beginPath(); c.roundRect(40, H2 - 210, W2 - 80, 110, 55); c.fill();
  }; const H2 = 1500;
  phone3D(S, .6, 400, 1720, 700, 1200, { dist: 29,
    screen: (c, W2, Hh) => scrBrowser(c, W2, Hh, 'claude.ai', chat),
    pose: (t) => ({ ry: lerp(-30, -18, eio((t - S.t0) / 3.3)), rx: 10, rz: -4 }) });
  label(S, .3, 70, 1800, 'Illustration', { size: 14, ls: .1 });
  label(S, .3, 800, 640, 'paste the\nwhole red text', { size: 18, wt: 800, css: 'text-align:left' });
  leader(S, .5, 790, 690, 560, 760, 18.2, { color: '#fff' });
  kinetic(S, .3, 70, 240, [{ a: 47, b: 50, size: 72, wt: 300 }, { a: 51, b: 52, size: 150, wt: 800, mt: -6, keep: true, txt: ['into', 'Claude'], pink: [1] }], { to: 19.25 });
  kinetic(S, .3, 70, 240, [{ a: 53, b: 54, size: 72, wt: 300 }, { a: 55, b: 57, size: 150, wt: 800, mt: -6 }], { from: 19.25 });
  cue(18.16, 'type2', -12); cue(19.52, 'notif', -14);
}
endCard(20.88, 58, 59, 60, 65, 'CONSOLE', { n: '03', tag: 'websites and apps that work' });
