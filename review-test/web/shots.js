// ---------- "Why you have so few Google reviews" (REVIEW) · stickman self-test in the z-one.dev theme · timed to audio/words.json ----------
// Note: the recording ends at "How many did you get?" (23.1 s); the CTA is on screen only (22.2–26.5 s).
const SHOTS = [];
const OWNER_Z = o => Object.assign({ cols: GUY_Z.cols, hat: 'none', belt: false, shadow: false }, o);           // the viewer: the one pink figure
const CUST_Z = o => Object.assign({ cols: ['#EDEDEB', '#C9CCD1'], hat: 'none', belt: false, shadow: false }, o);
const hand = (t, a = 3) => shake(t * .35, a, 1, 2);
function darkBg(ctx) { ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); }
function starsRow(c, x, y, size, filled, col = Z.pink) { for (let i = 0; i < 5; i++) { const k = clamp(filled - i); c.save(); star5(c, x + i * size * 1.3, y, size * .62, 0, k > 0 ? col : Z.n4); c.restore(); } }
// the checklist that builds at the top and stays (save card at the end)
const LIST = [['ask right after the job', 4.8], ['send a direct link', 8.64], ['reply to every review', 13.28]];
function listCard(ctx, t, hold = 0) {
  const shown = LIST.filter(([, ts]) => t >= ts - .1).length; if (shown === 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const h = 70 + shown * 66; rrect(ctx, 100, 200, 880, h, 28); fillStroke(ctx, Z.n2, 5, hold > 0 ? Z.pink : Z.n5);
  LIST.forEach(([s, ts], i) => { const k = inv(ts, ts + .25, t); if (k <= 0) return; const y = 250 + i * 66; ctx.globalAlpha = Math.min(1, k * 2);
    rrect(ctx, 140, y - 22, 44, 44, 10); fillStroke(ctx, Z.pink, 4, Z.n0);
    ctx.beginPath(); ctx.moveTo(150, y); ctx.lineTo(160, y + 10); ctx.lineTo(176, y - 10); ctx.lineWidth = 7; ctx.strokeStyle = Z.n0; ctx.lineCap = 'round'; ctx.stroke();
    zText(ctx, `${i + 1} · ${s}`, 210, y + 1, 40, Z.text, 'left', 600); ctx.globalAlpha = 1; });
  ctx.restore();
}
function bizCard(c, x, y, w, h, n, stars) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'Google reviews');
  rrect(c, x + w * .06, y + w * .26, w * .88, w * .5, w * .05); fillStroke(c, Z.n2, 3, Z.n4);
  zText(c, 'City Auto Care', x + w * .12, y + w * .36, w * .075, Z.text, 'left', 700);
  starsRow(c, x + w * .16, y + w * .5, w * .11, stars);
  zText(c, `${n} reviews`, x + w * .12, y + w * .64, w * .06, Z.muted, 'left', 500);
}
function searchScreen(c, x, y, w, h, dim) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); rrect(c, x + w * .05, y + w * .06, w * .9, w * .13, w * .065); fillStroke(c, Z.n2, 3, Z.n4);
  zText(c, 'car service sarajevo', x + w * .12, y + w * .125, w * .05, Z.muted, 'left', 500);
  for (let i = 0; i < 6; i++) { const ry = y + w * (.26 + i * .2); rrect(c, x + w * .06, ry, w * .55, w * .045, w * .02); c.fillStyle = i === 3 ? Z.n5 : Z.n3; c.fill(); rrect(c, x + w * .06, ry + w * .07, w * .8, w * .03, w * .015); c.fillStyle = Z.n2; c.fill(); }
  if (dim > 0) { c.fillStyle = `rgba(11,12,13,${.55 * dim})`; c.fillRect(x, y, w, h); }
}
function linkMsgScreen(c, x, y, w, h, tap, rated) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'City Auto Care');
  if (rated <= 0) {
    rrect(c, x + w * .06, y + w * .26, w * .8, w * .42, w * .05); fillStroke(c, Z.n2, 3, Z.n4);
    zText(c, 'Thanks for today!', x + w * .11, y + w * .34, w * .058, Z.text, 'left', 600);
    zText(c, 'One tap to leave a review:', x + w * .11, y + w * .43, w * .05, Z.muted, 'left', 500);
    rrect(c, x + w * .11, y + w * .5, w * .62, w * .11, w * .055); fillStroke(c, tap ? '#fff' : Z.pink, 3, Z.n0); zText(c, 'Leave a review', x + w * .42, y + w * .555, w * .05, Z.n0, 'center', 700);
  } else {
    zText(c, 'Rate City Auto Care', x + w * .5, y + w * .4, w * .065, Z.text, 'center', 700);
    starsRow(c, x + w * .19, y + w * .58, w * .1, rated * 5);
  }
}
function reviewList(c, x, y, w, h, reply) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'Google reviews');
  const R = [['Amra K.', 'Fast and fair price.'], ['Emir H.', 'Fixed it the same day.']];
  R.forEach(([n, m], i) => { const ry = y + w * (.26 + i * .62); rrect(c, x + w * .05, ry, w * .9, w * .32, w * .05); fillStroke(c, Z.n2, 3, Z.n4);
    zText(c, n, x + w * .1, ry + w * .07, w * .055, Z.text, 'left', 600); starsRow(c, x + w * .58, ry + w * .07, w * .045, 5);
    zText(c, '"' + m + '"', x + w * .1, ry + w * .18, w * .05, Z.muted, 'left', 500);
    const k = i === 0 ? reply : 0; if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 2); rrect(c, x + w * .15, ry + w * .35, w * .8, w * .2, w * .04); fillStroke(c, Z.n3, 3, Z.pink);
      zText(c, 'Owner: Thank you, Amra!', x + w * .2, ry + w * .45, w * .05, Z.text, 'left', 600); c.restore(); } });
  zText(c, 'Example', x + w * .5, y + h - w * .05, w * .035, Z.n5, 'center', 500);
}

// 1 · 0.00 "Let's find out why you have so few Google Reviews."  (frame 1: the review count, stars flicker, the owner frowns)
SHOTS.push({ start: 0, end: 3.45, tr: 'cut', draw(ctx, lt, t) {
  darkBg(ctx); phoneGlow(ctx, 640, 860, 640, .5);
  const z = 1 + lt * .03; ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  drawPhone(ctx, 660, 860, 520, 900, -.04, (c, x, y, w, h) => bizCard(c, x, y, w, h, 2, 1.0 + .25 * Math.sin(lt * 7)), .4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  stickLit(ctx, OWNER_Z({ x: 250, y: 1240, s: 520, arms: { L: [.3, -.1], R: { ik: [.24, -.5], bend: 1 } }, face: { eyes: 'normal', look: [.8, -.2], mouth: 'frown', browAng: -.25 } }));
  zTitle(ctx, [['So few reviews?', '#fff']], 300, inv(.1, .4, lt), 96);
} });
// 2 · 3.45 "Three questions:"
SHOTS.push({ start: 3.45, end: 4.75, tr: 'cut', draw(ctx, lt, t) {
  darkBg(ctx);
  zTitle(ctx, [['3 questions', Z.pink]], 760, inv(3.52, 3.75, t), 130);
  for (let i = 0; i < 3; i++) { const k = inv(3.8 + i * .15, 4.0 + i * .15, t); if (k <= 0) continue; ctx.save(); ctx.translate(360 + i * 180, 1000); const s = backOut(Math.min(1, k)); ctx.scale(s, s); rrect(ctx, -55, -55, 110, 110, 22); fillStroke(ctx, Z.n2, 6, Z.n5); zText(ctx, String(i + 1), 0, 2, 60, Z.text, 'center', 700); ctx.restore(); }
} });
// 3 · 4.75 "one, do you ask right after the job while they're still happy?"  (keys handed over, he asks right then)
SHOTS.push({ start: 4.75, end: 8.55, tr: 'whip', draw(ctx, lt, t) {
  const hh = hand(t); const cam = { x: 540 + hh[0], y: 960 + hh[1], z: 1.05 + lt * .02 };
  applyCam(ctx, cam, .3); ctx.fillStyle = Z.n1; ctx.fillRect(-900, -900, 2900, 2800); dotGrid(ctx, -600, -600, 1700, 1300, Z.n3);
  applyCam(ctx, cam, 1); ctx.fillStyle = Z.n0; ctx.fillRect(-900, 1240, 2900, 1200); line(ctx, -900, 1240, 2000, 1240, 4, Z.n4);
  // a car behind them
  rrect(ctx, 520, 930, 520, 190, 70); fillStroke(ctx, Z.n3, 7, Z.n5); rrect(ctx, 610, 840, 300, 120, 50); fillStroke(ctx, Z.n2, 7, Z.n5); circle(ctx, 620, 1130, 52); fillStroke(ctx, Z.n0, 8, Z.n5); circle(ctx, 940, 1130, 52); fillStroke(ctx, Z.n0, 8, Z.n5);
  const give = inv(.2, .7, lt);
  stickLit(ctx, OWNER_Z({ x: 300, y: 1250, s: 520, arms: { L: [.3, -.1], R: { ik: [lerp(.15, .32, give), -.5], bend: -1 } }, face: { eyes: 'happy', mouth: 'smile' } }));
  stickLit(ctx, CUST_Z({ x: 660, y: 1250, s: 520, flip: -1, arms: { L: [.3, -.1], R: { ik: [.3, -.5], bend: -1 } }, face: { eyes: 'happy', mouth: 'grin' } }));
  // keys
  ctx.save(); ctx.translate(lerp(390, 470, give), 980); circle(ctx, 0, 0, 16); fillStroke(ctx, Z.text, 5, Z.n0); rrect(ctx, 10, -6, 50, 12, 4); fillStroke(ctx, Z.text, 4, Z.n0); ctx.restore();
  sparkle(ctx, 720, 640, 50 * inv(7.6, 7.9, t), 1); sparkle(ctx, 610, 600, 34 * inv(7.7, 8.0, t), 1);
  thought(ctx, 540, 600, 'Mind leaving a review?', inv(5.84, 6.1, t), -.04, Z.text);
  listCard(ctx, t);
} });
// 4 · 8.55 "Two, do you send a direct link so it's one tap and not a search?"
SHOTS.push({ start: 8.55, end: 13.2, tr: 'whip', draw(ctx, lt, t) {
  darkBg(ctx);
  const split = inv(10.9, 11.3, t);
  ctx.save(); ctx.translate(lerp(540, 300, split), 0);
  drawPhone(ctx, 0, 980, 400, 700, -.03, (c, x, y, w, h) => searchScreen(c, x, y, w, h, split), .3);
  if (split > .5) { line(ctx, -120, 760, 120, 1200, 16, Z.pink); line(ctx, 120, 760, -120, 1200, 16, Z.pink); }
  ctx.restore();
  if (split > 0) { ctx.save(); ctx.globalAlpha = split; ctx.translate(lerp(1000, 770, easeOut(split)), 0);
    const tap = t > 11.68 && t < 11.85, rated = inv(11.9, 12.5, t);
    drawPhone(ctx, 0, 980, 400, 700, .03, (c, x, y, w, h) => linkMsgScreen(c, x, y, w, h, tap, rated), .5); ctx.restore();
    if (t > 11.2 && t < 12.0) finger(ctx, 780, kf(t, [[11.2, 1500], [11.6, 1010], [12.0, 1500]]), 50, tap ? 1 : 0); }
  zTitle(ctx, [['one tap', Z.pink]], 1190 - 0, inv(11.44, 11.6, t) * (1 - inv(12.9, 13.1, t)), 70);
  listCard(ctx, t);
} });
// 5 · 13.2 "Three, do you reply to the reviews you already have so people see someone reads them?"
SHOTS.push({ start: 13.2, end: 18.5, tr: 'whip', draw(ctx, lt, t) {
  darkBg(ctx); phoneGlow(ctx, 470, 960, 600, .45);
  const hh = hand(t, 2); ctx.translate(hh[0], hh[1]);
  drawPhone(ctx, 450, 960, 480, 840, 0, (c, x, y, w, h) => reviewList(c, x, y, w, h, inv(14.4, 14.9, t)), .4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // a new customer peeks in and nods on "people see"
  const pk = inv(16.7, 17.1, t);
  if (pk > 0) stickLit(ctx, CUST_Z({ x: lerp(1250, 880, easeOut(pk)), y: 1250, s: 460, flip: -1, arms: { L: [.3, -.1], R: [.3, -.1] }, face: { eyes: t > 17.5 ? 'happy' : 'normal', look: [-.8, 0], mouth: 'smile' }, headTilt: Math.sin(t * 6) * .06 * inv(17.4, 17.6, t) }));
  listCard(ctx, t);
} });
// 6 · 18.5 "Three yeses and asking takes you 10 seconds per customer."  (one saved message, a stopwatch, stars fill)
SHOTS.push({ start: 18.5, end: 22.25, tr: 'whip', draw(ctx, lt, t) {
  darkBg(ctx); phoneGlow(ctx, 540, 900, 640, .5);
  drawPhone(ctx, 540, 960, 440, 780, 0, (c, x, y, w, h) => bizCard(c, x, y, w, h, '', inv(19.0, 21.0, t) * 5), .4);
  stopwatch(ctx, 860, 720, 100, inv(20.66, 20.95, t), '10 s');
  if (t > 19.6) { const k = inv(19.6, 19.9, t); ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); rrect(ctx, 760, 900, 220, 90, 45); fillStroke(ctx, Z.pink, 4, Z.n0); zText(ctx, 'Sent', 870, 946, 40, Z.n0, 'center', 700); ctx.restore(); }
  listCard(ctx, t, 1);
} });
// 7 · 22.25 "How many did you get?" + on-screen CTA (no voice: the recording ends at 23.1 s)
SHOTS.push({ start: 22.25, end: 26.6, tr: 'cut', draw(ctx, lt, t) {
  darkBg(ctx);
  listCard(ctx, t, 1);
  zTitle(ctx, [['How many', '#fff'], ['did you get?', '#fff']], 700, inv(22.34, 22.6, t) * (1 - inv(23.7, 23.9, t)), 100);
  for (let i = 0; i <= 3; i++) { const k = inv(22.6 + i * .1, 22.8 + i * .1, t) * (1 - inv(23.7, 23.9, t)); if (k <= 0) continue; ctx.save(); ctx.globalAlpha = k; ctx.translate(300 + i * 160, 1000); rrect(ctx, -60, -60, 120, 120, 26); fillStroke(ctx, i === 3 ? Z.pink : Z.n2, 6, Z.n5); zText(ctx, String(i), 0, 2, 64, i === 3 ? Z.n0 : Z.text, 'center', 700); ctx.restore(); }
  const c = inv(23.8, 24.1, t);
  if (c > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, c * 2); const s = .85 + .15 * backOut(Math.min(1, c)); ctx.translate(540, 820); ctx.scale(s, s);
    zText(ctx, 'Comment', 0, -70, 90, Z.text, 'center', 700);
    ctx.font = '700 120px Geist'; const tw = ctx.measureText('REVIEW').width; rrect(ctx, -tw / 2 - 36, 0, tw + 72, 150, 32); fillStroke(ctx, Z.pink, 8, Z.n0); zText(ctx, 'REVIEW', 0, 78, 120, Z.n0, 'center', 700);
    zText(ctx, 'and get my review', 0, 230, 50, Z.muted, 'center', 500); zText(ctx, 'request templates', 0, 290, 50, Z.muted, 'center', 500); ctx.restore(); }
} });
