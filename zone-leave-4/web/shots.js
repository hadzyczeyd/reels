// ---------- "Why customers leave your website" ep. 4 (FIX) · Frame C self-test · z-one.dev theme · timed to audio/words.json ----------
// VO (Kokoro am_michael): 0.00 hook · 2.53 guy · 4.35 one · 8.52 two · 11.54 three · 13.86 four · 17.77 payoff · 21.57 score · 23.10 CTA
const SHOTS = [];
const ZG = o => Object.assign({ cols: GUY_Z.cols, hat: 'none', belt: false, shadow: false }, o);
const hand = (t, a = 3) => shake(t * .35, a, 1, 2);
const T0 = 2.6, LEFT = t => Math.max(0, 20 - Math.max(0, Math.min(t, 19.7) - T0));   // countdown stops when he books (19.7)

function darkBg(ctx) { ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); }
// countdown ring: 20 s, drains clockwise
function ring(ctx, x, y, r, t, k = 1) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
  const left = LEFT(t), f = left / 20;
  circle(ctx, 0, 0, r); fillStroke(ctx, Z.n2, r * .08, Z.n4);
  ctx.beginPath(); ctx.arc(0, 0, r * .84, -Math.PI / 2, -Math.PI / 2 + TAU * f); ctx.lineWidth = r * .16; ctx.strokeStyle = Z.pink; ctx.lineCap = 'round'; ctx.stroke();
  zText(ctx, String(Math.ceil(left - 1e-6)), 0, -r * .06, r * .78, Z.text, 'center', 700);
  zText(ctx, 'sec', 0, r * .45, r * .26, Z.muted, 'center', 500);
  ctx.restore();
}
// the 4-item list on the right; each row: pink number, short fix, tick
const FIXES = [['1', 'says what\n+ where', 7.4], ['2', 'one button\non top', 10.4], ['3', 'tap-to-call\nnumber', 13.2], ['4', 'fast on\nmobile data', 16.9]];
function fixList(ctx, t, x = 860, y0 = 520, gap = 188) {
  FIXES.forEach(([n, s, ts], i) => chip(ctx, n, s, x, y0 + i * gap, inv(ts, ts + .25, t), 300));
}
function zTick(ctx, x, y, r, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
  circle(ctx, 0, 0, r); ctx.fillStyle = Z.pink; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-r * .42, 0); ctx.lineTo(-r * .1, r * .32); ctx.lineTo(r * .45, -r * .32); ctx.lineWidth = r * .18; ctx.strokeStyle = Z.n0; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
function zCross(ctx, x, y, r, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
  circle(ctx, 0, 0, r); fillStroke(ctx, Z.n2, r * .1, Z.pink); line(ctx, -r * .38, -r * .38, r * .38, r * .38, r * .16, Z.pink); line(ctx, r * .38, -r * .38, -r * .38, r * .38, r * .16, Z.pink); ctx.restore();
}
function phoneShot(ctx, t, scr) {
  darkBg(ctx); phoneGlow(ctx, 430, 760, 700, .5);
  const hh = hand(t, 2); ctx.save(); ctx.translate(hh[0], hh[1]); drawPhone(ctx, 430, 760, 520, 920, 0, scr, .4); ctx.restore();
}
// ---- the customer's view of "your website"
function siteTop(c, x, y, w, name = 'your-website.com') { c.fillStyle = Z.n0; c.fillRect(x, y, w, w * 3); zHeader(c, x, y, w, name); }
function headline(c, x, y, w, rows, col = Z.text) { rows.forEach((r, i) => zText(c, r, x + w * .07, y + w * (.32 + i * .11), w * .09, col, 'left', 700)); }
function bars(c, x, y, w, n, y0 = .62) { for (let i = 0; i < n; i++) { rrect(c, x + w * .07, y + w * (y0 + i * .085), w * (i === n - 1 ? .5 : .86), w * .035, w * .02); c.fillStyle = Z.n3; c.fill(); } }
function bookBtn(c, x, y, w, yy = .58, k = 1) {
  if (k <= 0) return; c.save(); c.globalAlpha = Math.min(1, k * 1.5); const cx = x + w * .5, cy = y + w * (yy + .08), s = .7 + .3 * backOut(Math.min(1, k));
  c.translate(cx, cy); c.scale(s, s); rrect(c, -w * .43, -w * .08, w * .86, w * .16, w * .08); c.fillStyle = Z.pink; c.fill(); zText(c, 'Book a time', 0, 0, w * .065, Z.n0, 'center', 700); c.restore();
}

// 1 · 0.00 "Let's test your website in twenty seconds."
SHOTS.push({ start: 0, end: 2.53, tr: 'cut', draw(ctx, lt, t) {
  darkBg(ctx);
  const z = 1 + lt * .03; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  browserCard(ctx, 110, 760, 860, 560, 'your-website.com', (c, x, y, w, h) => { zText(c, 'Quality you', x + 50, y + 80, 58, Z.text, 'left', 700); zText(c, 'can trust.', x + 50, y + 150, 58, Z.text, 'left', 700); bars(c, x, y - 80, 760, 3, .4); });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  zTitle(ctx, [['20-second', Z.pink], ['website test', '#fff']], 300, inv(.1, .4, lt), 104);
  ring(ctx, 540, 600, 120, 0, inv(1.3, 1.6, lt));
} });
// 2 · 2.53 "This guy is your customer."  (he pops in, the clock starts)
SHOTS.push({ start: 2.53, end: 4.35, tr: 'whip', draw(ctx, lt, t) {
  darkBg(ctx);
  const up = kf(lt, [[0, 0], [.35, 1, backOut]]);
  stickLit(ctx, ZG({ x: 540, y: 1300, s: 640 * (0.6 + .4 * up), arms: { L: { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } }, face: { eyes: 'normal', look: [0, .5], mouth: 'smile' } }));
  phoneGlow(ctx, 545, 1300 - 640 * .44, 360, up); drawPhone(ctx, 543, 1300 - 640 * .44 * (0.6 + .4 * up) / 1, 88, 150, -.05, (c, x, y, w, h) => { c.fillStyle = Z.n0; c.fillRect(x, y, w, h); }, up);
  zTitle(ctx, [['your customer', '#fff']], 330, inv(.5, .8, lt), 96);
  ring(ctx, 880, 560, 95, t, inv(.1, .35, lt));
} });
// 3 · 4.35 "One: he reads your first line. Does he know what you do, and where?"
SHOTS.push({ start: 4.35, end: 8.52, tr: 'whip', draw(ctx, lt, t) {
  const sw = inv(6.6, 6.9, t);
  phoneShot(ctx, t, (c, x, y, w, h) => {
    siteTop(c, x, y, w);
    if (sw < .5) headline(c, x, y, w, ['Quality you', 'can trust.']); else headline(c, x, y, w, ['Car service', 'in Sarajevo.']);
    if (sw > 0 && sw < 1) { c.fillStyle = `rgba(11,12,13,${1 - Math.abs(sw - .5) * 2})`; c.fillRect(x, y + w * .2, w, w * .3); }
    bars(c, x, y, w, 4);
    const u = inv(5.2, 6.0, t) * (1 - sw); if (u > 0) line(c, x + w * .07, y + w * .5, x + w * (.07 + .7 * u), y + w * .5, 7, Z.pink);
  });
  fixList(ctx, t);
  zCross(ctx, 640, 470, 56, inv(5.9, 6.1, t) * (1 - sw));
  zTick(ctx, 640, 470, 56, inv(7.0, 7.2, t));
  zTitle(ctx, [['1 · first line', '#fff']], 230, inv(4.4, 4.65, t), 84);
  ring(ctx, 900, 1245, 70, t, 1);
} });
// 4 · 8.52 "Two: is there one big button on the first screen?"
SHOTS.push({ start: 8.52, end: 11.54, tr: 'whip', draw(ctx, lt, t) {
  const m = ease(inv(9.9, 10.4, t));
  phoneShot(ctx, t, (c, x, y, w, h) => {
    siteTop(c, x, y, w); headline(c, x, y, w, ['Car service', 'in Sarajevo.']);
    const L = ['Home', 'About us', 'Services', 'Gallery', 'Blog', 'Contact'];
    L.forEach((s, i) => { const col = i % 2, row = Math.floor(i / 2), sx = x + w * (.07 + col * .44), sy = y + w * (.58 + row * .12);
      const tx = x + w * .07, ty = y + w * .58; c.save(); c.globalAlpha = 1 - m;
      rrect(c, lerp(sx, tx, m), lerp(sy, ty, m), w * .42, w * .09, w * .03); fillStroke(c, Z.n2, 3, Z.n4); zText(c, s, lerp(sx, tx, m) + w * .21, lerp(sy, ty, m) + w * .046, w * .045, Z.muted, 'center', 500); c.restore(); });
    bookBtn(c, x, y, w, .58, inv(10.2, 10.5, t));
    bars(c, x, y, w, 3, .86);
  });
  fixList(ctx, t);
  zTick(ctx, 640, 650, 56, inv(10.6, 10.8, t));
  zTitle(ctx, [['2 · one button', '#fff']], 230, inv(8.6, 8.85, t), 84);
  ring(ctx, 900, 1245, 70, t, 1);
} });
// 5 · 11.54 "Three: can he tap your number and call?"
SHOTS.push({ start: 11.54, end: 13.86, tr: 'whip', draw(ctx, lt, t) {
  const tap = t > 12.85, call = inv(12.9, 13.1, t);
  phoneShot(ctx, t, (c, x, y, w, h) => {
    siteTop(c, x, y, w); headline(c, x, y, w, ['Car service', 'in Sarajevo.']); bookBtn(c, x, y, w, .58, 1);
    zText(c, 'Call', x + w * .07, y + w * .9, w * .05, Z.muted, 'left', 500);
    zText(c, '033 123 456', x + w * .07, y + w * 1.0, w * .085, tap ? Z.pink : Z.text, 'left', 700);
    line(c, x + w * .07, y + w * 1.06, x + w * .62, y + w * 1.06, 4, tap ? Z.pink : Z.n4);
    if (call > 0) { c.save(); c.fillStyle = `rgba(11,12,13,${.85 * call})`; c.fillRect(x, y, w, h); const r = w * .12 * (1 + .12 * Math.sin(t * 14));
      circle(c, x + w * .5, y + h * .45, r * 1.6); c.fillStyle = `rgba(255,79,163,${.25 * call})`; c.fill(); circle(c, x + w * .5, y + h * .45, r); c.fillStyle = Z.pink; c.fill();
      c.save(); c.translate(x + w * .5, y + h * .45); c.rotate(-.6); rrect(c, -r * .22, -r * .55, r * .44, r * 1.1, r * .2); c.fillStyle = Z.n0; c.fill(); c.restore();
      zText(c, 'Calling…', x + w * .5, y + h * .62, w * .07, Z.text, 'center', 600); c.restore(); }
  });
  if (t > 12.2 && t < 13.2) finger(ctx, 330, kf(t, [[12.2, 1500], [12.85, 790], [13.2, 1500]]), 58, t > 12.8 && t < 12.95 ? 1 : 0);
  fixList(ctx, t);
  zTick(ctx, 640, 800, 56, inv(13.15, 13.35, t));
  zTitle(ctx, [['3 · tap to call', '#fff']], 230, inv(11.6, 11.85, t), 84);
  ring(ctx, 900, 1245, 70, t, 1);
} });
// 6 · 13.86 "Four: does it open fast on his phone, on mobile data?"
SHOTS.push({ start: 13.86, end: 17.77, tr: 'whip', draw(ctx, lt, t) {
  const load = inv(15.3, 15.6, t);
  phoneShot(ctx, t, (c, x, y, w, h) => {
    c.fillStyle = Z.n0; c.fillRect(x, y, w, h);
    // status bar: mobile data, not wifi
    zText(c, '4G', x + w * .82, y + w * .05, w * .045, Z.text, 'center', 700);
    for (let i = 0; i < 4; i++) { rrect(c, x + w * (.62 + i * .035), y + w * (.065 - i * .012), w * .022, w * (.02 + i * .012), 2); c.fillStyle = i < 3 ? Z.text : Z.n4; c.fill(); }
    // address bar + progress
    rrect(c, x + w * .06, y + w * .1, w * .88, w * .09, w * .045); c.fillStyle = Z.n2; c.fill(); zText(c, 'your-website.com', x + w * .12, y + w * .145, w * .045, Z.muted, 'left', 500);
    if (load < 1) { rrect(c, x + w * .06, y + w * .2, w * .88 * load, w * .012, 2); c.fillStyle = Z.pink; c.fill(); }
    if (load >= 1) { c.save(); c.translate(0, w * .12); siteTop(c, x, y, w); headline(c, x, y, w, ['Car service', 'in Sarajevo.']); bookBtn(c, x, y, w, .58, 1); bars(c, x, y, w, 3, .82); c.restore(); }
  });
  if (load >= 1) burst(ctx, 430, 560, 200 * easeOut(inv(15.6, 15.75, t)) * (1 - inv(15.8, 16.0, t)), 12, Z.pink, 3);
  fixList(ctx, t);
  zTick(ctx, 640, 560, 56, inv(16.8, 17.0, t));
  zTitle(ctx, [['4 · fast on 4G', '#fff']], 230, inv(13.9, 14.15, t), 84);
  ring(ctx, 900, 1245, 70, t, 1);
} });
// 7 · 17.77 "Four yeses, and he books before the twenty seconds are up."
SHOTS.push({ start: 17.77, end: 21.57, tr: 'whip', draw(ctx, lt, t) {
  darkBg(ctx);
  const booked = inv(19.7, 19.95, t);
  const up = booked;
  stickLit(ctx, ZG({ x: 300, y: 1330, s: 560, arms: { L: up > 0 ? [lerp(.3, 2.7, up), .2] : { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } }, face: { eyes: booked > .5 ? 'happy' : 'normal', look: [.4, .3], mouth: booked > .5 ? 'grin' : 'smile' } }));
  phoneGlow(ctx, 330, 900, 420, .6);
  drawPhone(ctx, 610, 860, 400, 700, .04, (c, x, y, w, h) => {
    if (booked < .5) { siteTop(c, x, y, w); headline(c, x, y, w, ['Car service', 'in Sarajevo.']); bookBtn(c, x, y, w, .58, 1); bars(c, x, y, w, 3, .86);
      const pr = t > 19.3 && t < 19.6; if (pr) { rrect(c, x + w * .07, y + w * .58, w * .86, w * .16, w * .08); c.lineWidth = 8; c.strokeStyle = '#fff'; c.stroke(); } }
    else { confirmScreen(c, x, y, w, h, inv(19.75, 20.1, t)); zHeader(c, x, y, w, 'your-website.com'); }
  }, .4);
  if (t > 18.6 && t < 19.9) finger(ctx, 610, kf(t, [[18.6, 1600], [19.35, 820], [19.9, 1600]]), 52, t > 19.3 && t < 19.5 ? 1 : 0);
  if (booked > 0) confetti(ctx, 610, 700, Math.max(0, t - 19.75) * .6, 26, 6);
  zTitle(ctx, [['4 yeses = booked', '#fff']], 230, inv(17.85, 18.1, t), 84);
  ring(ctx, 880, 1120, 100, t, 1);
  if (booked > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, booked * 2); zText(ctx, 'seconds to spare', 880, 1262, 40, Z.pink, 'center', 700); ctx.restore(); }
} });
// 8 · 21.57 "How many did you get?" + 23.10 "Comment fix, and I'll send you the ten-minute fix list."
SHOTS.push({ start: 21.57, end: 28.4, tr: 'cut', draw(ctx, lt, t) {
  darkBg(ctx);
  if (t < 23.1) {
    // the save card: the four checks, held on screen, score 0-4
    rrect(ctx, 110, 420, 860, 760, 36); fillStroke(ctx, Z.n2, 6, Z.pink);
    zText(ctx, 'The 20-second test', 160, 500, 52, Z.text, 'left', 700);
    [['1', 'First line says what + where'], ['2', 'One big button on top'], ['3', 'Tap-to-call number'], ['4', 'Fast on mobile data']].forEach(([n, s], i) => {
      const yy = 620 + i * 125, k = inv(21.6 + i * .12, 21.85 + i * .12, t); ctx.save(); ctx.globalAlpha = k;
      circle(ctx, 190, yy, 32); ctx.fillStyle = Z.pink; ctx.fill(); zText(ctx, n, 190, yy + 2, 38, Z.n0, 'center', 700); zText(ctx, s, 245, yy, 42, Z.text, 'left', 600); ctx.restore(); });
    zTitle(ctx, [['How many did', '#fff'], ['you get?', Z.pink]], 230, inv(21.6, 21.85, t), 90);
    const sc = inv(22.2, 22.45, t); if (sc > 0) { ctx.save(); ctx.translate(540, 1110); ctx.scale(backOut(Math.min(1, sc)), backOut(Math.min(1, sc))); zText(ctx, '0  1  2  3  4', 0, 0, 70, Z.pink, 'center', 700); ctx.restore(); }
    return;
  }
  const lt2 = t - 23.1, up = kf(lt2, [[0, 0], [.35, 1, backOut]]);
  stickLit(ctx, ZG({ x: 360, y: 1290, s: 600, arms: { L: [lerp(.3, 2.6, up), lerp(-.1, .2, up)], R: [lerp(.3, 2.6, up), lerp(-.1, .2, up)] }, face: { eyes: 'happy', mouth: 'grin' } }));
  ctx.save(); ctx.translate(360, 1290 - 600 * lerp(.6, 1.08, up)); ctx.rotate(Math.sin(t * 3) * .03);
  rrect(ctx, -170, -95, 340, 170, 26); fillStroke(ctx, Z.pink, 10, Z.n0); zText(ctx, 'FIX', 0, -6, 110, Z.n0, 'center', 700); ctx.restore();
  // the PDF: the ten-minute fix list, four ticks
  const k = kf(lt2, [[.3, 0], [.7, 1, backOut]]);
  ctx.save(); ctx.translate(800, 880 + (1 - k) * 400); ctx.rotate(.06);
  rrect(ctx, -170, -230, 340, 460, 24); fillStroke(ctx, Z.n3, 10, Z.n5); zText(ctx, '10-minute', 0, -185, 34, Z.text, 'center', 700); zText(ctx, 'fix list', 0, -145, 34, Z.pink, 'center', 700);
  for (let i = 0; i < 4; i++) { const ty = -70 + i * 80, tk = inv(1.0 + i * .3, 1.2 + i * .3, lt2); rrect(ctx, -125, ty - 22, 44, 44, 10); fillStroke(ctx, Z.n1, 5, Z.n5); if (tk > 0) { ctx.beginPath(); ctx.moveTo(-116, ty); ctx.lineTo(-105, ty + 12); ctx.lineTo(-88, ty - 12); ctx.lineWidth = 9; ctx.strokeStyle = Z.pink; ctx.lineCap = 'round'; ctx.stroke(); } rrect(ctx, -60, ty - 9, 160, 18, 9); ctx.fillStyle = Z.n4; ctx.fill(); }
  ctx.restore();
  zTitle(ctx, [['Comment FIX', Z.pink]], 300, inv(23.15, 23.4, t), 100);
} });
