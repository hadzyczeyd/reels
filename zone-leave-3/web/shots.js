// ---------- "Why customers leave your website" (ep. 3, NIGHT) in the z-one.dev theme · shots timed to audio/words.json ----------
const SHOTS = [];
const SITB = { L: [.42, -.25], R: [.42, -.25] };
const HOLD = { L: { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } };
const ZG = o => Object.assign({ cols: GUY_Z.cols, hat: 'none', belt: false, shadow: false }, o);
const hand = (t, a = 3) => shake(t * .35, a, 1, 2);
function guyInBed(ctx, t, face, scr, o = {}) {
  const x = 540, y = 1180, s = 560;
  bed(ctx, x, y, 1.05);
  stickLit(ctx, ZG({ x, y: y + (o.down || 0) * 120, s, legs: SITB, arms: o.arms || HOLD, face, lean: o.lean || 0, bob: Math.sin(t * 2) * .003 }));
  if (o.phone !== false) { phoneGlow(ctx, 545, 940 + (o.down || 0) * 120, 380, o.glow == null ? 1 : o.glow); drawPhone(ctx, 543, y - .44 * s + (o.down || 0) * 120, 78, 134, -.05, scr, 1); }
  bed(ctx, x, y, 1.05, true);
}

// 1 · 0.00 "Your website closes at 4."  (frame 1 in motion: the sign swings, then flips to CLOSED on "4")
SHOTS.push({ start: 0, end: 2.0, tr: 'cut', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3);
  const z = 1 + lt * .04; ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  browserCard(ctx, 110, 470, 860, 820, 'your-website.com', (c, x, y, w, h) => {
    zText(c, 'Car service', x + 50, y + 90, 64, Z.text, 'left', 700); zText(c, 'in Sarajevo.', x + 50, y + 165, 64, Z.text, 'left', 700);
    for (let i = 0; i < 3; i++) { rrect(c, x + 50, y + 250 + i * 46, i === 2 ? 360 : 640, 22, 11); c.fillStyle = Z.n3; c.fill(); }
  });
  const flip = inv(1.3, 1.6, lt), swing = Math.sin(lt * 5) * .12 * (1 - inv(1.6, 2.0, lt)) + (flip > 0 && flip < 1 ? .08 : 0);
  if (flip >= 1) burst(ctx, 540, 1060, 260 * easeOut(inv(1.6, 1.75, lt)) * (1 - inv(1.75, 1.95, lt)), 13, Z.n4, 4);
  doorSign(ctx, 540, 1150, 1.05, ease(flip), swing);
  zTitle(ctx, [['Closes at 4.', '#fff']], 300, inv(.15, .45, lt));
} });
// 2 · 2.00 "Your customers don't."  (the city at night, windows and phones light up)
SHOTS.push({ start: 2.0, end: 3.76, tr: 'whip', draw(ctx, lt, t) {
  const z = 1.05 - lt * .03; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  cityNight(ctx, t, inv(.1, 1.1, lt));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  zTitle(ctx, [['Closes at 4.', '#fff'], ["They don't.", Z.pink]], 300, 1);
} });
// 3 · 3.76 "This guy wants a car service. It's 11 p.m."
SHOTS.push({ start: 3.76, end: 7.1, tr: 'whip', draw(ctx, lt, t) {
  const hh = hand(t); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [3.3, 1.12]]) };
  nightRoom(ctx, cam, t, { clock: '23:00' }); applyCam(ctx, cam, 1);
  // the clock pulses on "11"
  const p = inv(6.0, 6.2, t) * (1 - inv(6.6, 6.9, t)); if (p > 0) { ctx.save(); ctx.globalAlpha = p; rrect(ctx, 100, 240, 350, 160, 26); ctx.lineWidth = 10; ctx.strokeStyle = Z.pink; ctx.stroke(); ctx.restore(); }
  guyInBed(ctx, t, { eyes: 'normal', look: [0, .6], mouth: 'flat' }, (c, x, y, w, h) => { c.fillStyle = Z.n0; c.fillRect(x, y, w, h); rrect(c, x + w * .08, y + w * .2, w * .84, w * .16, w * .08); c.fillStyle = Z.n3; c.fill(); });
  // thought: car service
  const b = inv(4.8, 5.1, t); if (b > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, b * 1.6) * (1 - inv(6.9, 7.1, t)); ctx.translate(310, 540); const s = backOut(Math.min(1, b)); ctx.scale(s, s);
    rrect(ctx, -170, -95, 340, 190, 80); fillStroke(ctx, Z.n2, 7, Z.n5); circle(ctx, 120, 120, 22); fillStroke(ctx, Z.n2, 6, Z.n5);
    rrect(ctx, -95, -25, 190, 70, 22); fillStroke(ctx, Z.pink, 6, Z.n0); rrect(ctx, -55, -70, 110, 54, 16); fillStroke(ctx, Z.text, 6, Z.n0);
    circle(ctx, -55, 50, 24); fillStroke(ctx, Z.n4, 6, Z.n0); circle(ctx, 55, 50, 24); fillStroke(ctx, Z.n4, 6, Z.n0); ctx.restore(); }
} });
// 4 · 7.10 "The website says, Call us Monday to Friday, 8 to 4."
SHOTS.push({ start: 7.1, end: 11.42, tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); phoneGlow(ctx, 540, 740, 760, .55);
  const hh = hand(t, 2); ctx.translate(hh[0], hh[1]); const z = kf(lt, [[0, .95], [4.3, 1.02]]); ctx.translate(540, 720); ctx.scale(z, z); ctx.translate(-540, -720);
  drawPhone(ctx, 540, 720, 600, 1060, 0, (c, x, y, w, h) => {
    callUsSite(c, x, y, w, h);
    const box = inv(8.4, 8.6, t); if (box > 0) { rrect(c, x + w * .07, y + w * .58, w * .86, w * .36, w * .05); c.lineWidth = 7 * box; c.strokeStyle = Z.pink; c.stroke(); }
    const u = inv(9.1, 10.9, t); if (u > 0) { c.save(); c.beginPath(); c.moveTo(x + w * .2, y + w * .87); c.lineTo(x + w * (.2 + .6 * u), y + w * .87); c.lineWidth = 8; c.strokeStyle = Z.pink; c.lineCap = 'round'; c.stroke(); c.restore(); }
  }, .5);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // now: 23:00 next to the opening hours
  const k = inv(10.3, 10.6, t); if (k > 0) { ctx.save(); ctx.translate(880, 250); ctx.scale(backOut(Math.min(1, k)), backOut(Math.min(1, k))); rrect(ctx, -140, -62, 280, 124, 24); fillStroke(ctx, Z.n2, 6, Z.pink); zText(ctx, 'now 23:00', 0, 2, 50, Z.pink, 'center', 700); ctx.restore(); }
} });
// 5 · 11.42 "So he waits."  (phone down, lights out)
SHOTS.push({ start: 11.42, end: 12.88, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 920, z: 1.1 };
  nightRoom(ctx, cam, t, { clock: '23:01' }); applyCam(ctx, cam, 1);
  const d = inv(.3, .9, lt);
  guyInBed(ctx, t, { eyes: d > .5 ? 'half' : 'normal', look: [0, .3], mouth: 'flat' }, null, { down: d * .9, glow: 1 - d, lean: -.06 * d });
  darkness(ctx, .45 * inv(.8, 1.3, lt));
  if (lt > .9) for (let i = 0; i < 3; i++) { const k = ((lt - .9) * .9 + i * .33) % 1; zText(ctx, 'z', 680 + k * 120, 780 - k * 200, 50 + k * 30, Z.text, 'center', 700); }
} });
// 6 · 12.88 "Morning comes, he's at work, he forgets."  (light theme: the day takes over)
SHOTS.push({ start: 12.88, end: 16.02, tr: 'whip', draw(ctx, lt, t) {
  const hh = hand(t); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.08 };
  if (t < 14.0) {
    lightRoom(ctx, cam, t); applyCam(ctx, cam, 1);
    const sun = inv(12.9, 13.5, t); ctx.save(); ctx.globalAlpha = sun; circle(ctx, 880, 300, 50); ctx.fillStyle = '#FFD86B'; ctx.fill(); ctx.restore();
    const st = kf(lt, [[0, 0], [.4, 1, backOut]]);
    drawStick(ctx, ZG({ x: 540, y: 1230, s: 560, arms: { L: [lerp(.3, 2.8, st), lerp(-.1, .4, st)], R: [lerp(.3, 2.8, st), lerp(-.1, .4, st)] }, face: { eyes: 'half', mouth: 'o' } }));
    zTitle(ctx, [['7:00', Z.ink]], 300, inv(12.95, 13.2, t), 90);
  } else {
    lightOffice(ctx, cam, t); applyCam(ctx, cam, 1);
    const typ = Math.sin(t * 30) * .12;
    drawStick(ctx, ZG({ x: 420, y: 1230, s: 540, arms: { L: { ik: [.1 + typ * .2, -.42], bend: 1 }, R: { ik: [.2 - typ * .2, -.45], bend: 1 } }, face: { eyes: 'normal', look: [.6, -.3], mouth: 'flat', browAng: -.15 } }));
    // the car service thought pops and vanishes on "forgets"
    const b = inv(14.3, 14.55, t), gone = inv(15.2, 15.45, t);
    if (b > 0 && gone < 1) { ctx.save(); ctx.globalAlpha = 1 - gone; ctx.translate(300, 520); ctx.scale(backOut(Math.min(1, b)) * (1 + gone * .4), backOut(Math.min(1, b)) * (1 + gone * .4));
      rrect(ctx, -150, -80, 300, 160, 70); fillStroke(ctx, '#fff', 7, Z.ink); rrect(ctx, -80, -20, 160, 60, 20); fillStroke(ctx, Z.pink, 6, Z.ink); rrect(ctx, -45, -58, 90, 46, 14); fillStroke(ctx, Z.bg2, 6, Z.ink); ctx.restore(); }
    if (gone > 0) puff(ctx, 300, 520, 160 * easeOut(gone), t, '#ffffff', 5, 1 - inv(15.45, 15.9, t));
    zTitle(ctx, [['at work', Z.ink]], 300, inv(14.0, 14.25, t), 90);
  }
} });
// 7 · 16.02 "Two days later, He books the shop that let him do it at night."
SHOTS.push({ start: 16.02, end: 19.62, tr: 'whip', draw(ctx, lt, t) {
  if (t < 17.05) {
    ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3);
    const f = inv(16.1, 16.9, t), days = ['MON', 'TUE', 'WED'], i = Math.min(2, Math.floor(f * 3));
    ctx.save(); ctx.translate(540, 820); rrect(ctx, -260, -300, 520, 600, 40); fillStroke(ctx, Z.n2, 8, Z.n5); rrect(ctx, -260, -300, 520, 140, 40); fillStroke(ctx, Z.pink, 8, Z.n0);
    zText(ctx, days[i], 0, -228, 80, Z.n0, 'center', 700); zText(ctx, String(23 + i), 0, 40, 260, Z.text, 'center', 700);
    const pf = (f * 3) % 1; if (pf > .7 && i < 2) { ctx.globalAlpha = 1 - (pf - .7) / .3; ctx.save(); ctx.scale(1, 1 - (pf - .7) / .3); rrect(ctx, -260, -160, 520, 460, 30); ctx.fillStyle = Z.n3; ctx.fill(); ctx.restore(); }
    ctx.restore();
    zTitle(ctx, [['+2 days', Z.pink]], 1260 - 60, inv(16.1, 16.3, t), 80);
    return;
  }
  const hh = hand(t); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.1 };
  nightRoom(ctx, cam, t, { clock: '23:00' }); applyCam(ctx, cam, 1);
  guyInBed(ctx, t, { eyes: t > 18.5 ? 'happy' : 'normal', look: [0, .6], mouth: t > 18.5 ? 'grin' : 'smile' }, (c, x, y, w, h) => slotsScreen(c, x, y, w, h, 0));
  sparkle(ctx, 610, 900, 50 * inv(18.6, 18.9, t), 1 - inv(19.2, 19.5, t));
} });
// phone close-up used by the three fixes
function fixPhone(ctx, t, scr) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); phoneGlow(ctx, 430, 720, 700, .5);
  const hh = hand(t, 2); ctx.save(); ctx.translate(hh[0], hh[1]);
  drawPhone(ctx, 430, 720, 520, 920, 0, scr, .4); ctx.restore();
}
const CHIPS = [['1', 'one button', 20.96], ['2', 'free slots', 23.61], ['3', 'confirm\n+ remind', 27.36]];
const chipsAt = (ctx, t) => CHIPS.forEach(([n, s, ts], i) => chip(ctx, n, s, 860, 420 + i * 230, inv(ts, ts + .25, t), 290));
// 8 · 19.62 "Here's what they had: one button on top. Book a time."
SHOTS.push({ start: 19.62, end: 23.45, tr: 'whip', draw(ctx, lt, t) {
  fixPhone(ctx, t, (c, x, y, w, h) => {
    slotsScreen(c, x, y, w, h, 0, 1);
    const g = inv(21.2, 21.5, t) * (1 - inv(23.2, 23.45, t)); if (g > 0) { rrect(c, x + w * .05, y + w * .24, w * .9, w * .2, w * .1); c.lineWidth = 8 * g; c.strokeStyle = '#fff'; c.stroke(); }
  });
  chipsAt(ctx, t);
  const press = t > 22.32 && t < 22.5 ? 1 : 0; if (t > 21.7) finger(ctx, 430, kf(t, [[21.7, 1500], [22.32, 470], [23.0, 1500]]), 58, press);
  zTitle(ctx, [["Here's what they had", Z.text]], 230, inv(19.7, 19.95, t) * (1 - inv(20.9, 21.1, t)), 72);
} });
// 9 · 23.45 "Real free slots. He taps Saturday at 9."
SHOTS.push({ start: 23.45, end: 27.05, tr: 'cut', draw(ctx, lt, t) {
  const pick = t > 26.57 ? 1 : 0;
  fixPhone(ctx, t, (c, x, y, w, h) => { slotsScreen(c, x, y, w, h, pick, 1);
    const sg = inv(23.6, 24.1, t) * (1 - inv(25.3, 25.6, t)); if (sg > 0) { rrect(c, x + w * .05, y + w * .55, w * .9, w * .58, w * .05); c.lineWidth = 7 * sg; c.strokeStyle = '#fff'; c.stroke(); } });
  chipsAt(ctx, t);
  if (t > 25.4) finger(ctx, 430, kf(t, [[25.4, 1500], [26.4, 690], [27.05, 690]]), 58, t > 26.5 && t < 26.7 ? 1 : 0);
  if (pick) burst(ctx, 430, 655, 90 * easeOut(inv(26.57, 26.75, t)) * (1 - inv(26.8, 27.0, t)), 10, Z.pink, 2);
} });
// 10 · 27.05 "A confirmation right away and a reminder the day before."
SHOTS.push({ start: 27.05, end: 30.92, tr: 'cut', draw(ctx, lt, t) {
  fixPhone(ctx, t, (c, x, y, w, h) => { confirmScreen(c, x, y, w, h, inv(27.36, 27.6, t)); notifBanner(c, x, y + w * .2, w, inv(29.36, 29.7, t)); });
  chipsAt(ctx, t);
  confetti(ctx, 430, 760, Math.max(0, t - 27.4) * .6, 22, 6);
} });
// 11 · 30.92 "No call, no waiting. 30 seconds in bed."
SHOTS.push({ start: 30.92, end: 34.72, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 920, z: kf(lt, [[0, 1.05], [3.8, 1.14]]) };
  nightRoom(ctx, cam, t, { clock: '23:01' }); applyCam(ctx, cam, 1);
  const d = inv(33.6, 34.3, t);
  guyInBed(ctx, t, { eyes: 'happy', mouth: 'grin' }, (c, x, y, w, h) => confirmScreen(c, x, y, w, h, 1), { down: d * .7, glow: 1 - d * .7, lean: -.05 * d });
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  noIcon(ctx, 230, 560, 'call', inv(31.05, 31.3, t)); noIcon(ctx, 850, 560, 'wait', inv(32.01, 32.26, t));
  stopwatch(ctx, 540, 330, 110, inv(32.97, 33.3, t), '30 s');
} });
// 12 · 34.72 "Same guy. Same need. Your website could take that booking tonight."  (rewind; your site gets the fixes; save card)
SHOTS.push({ start: 34.72, end: 39.45, tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3);
  const fixed = inv(36.95, 37.6, t);
  ctx.save(); const z = .9; ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  phoneGlow(ctx, 540, 980, 600, .5);
  drawPhone(ctx, 540, 1000, 440, 760, 0, (c, x, y, w, h) => {
    if (fixed < .5) { callUsSite(c, x, y, w, h); c.fillStyle = `rgba(11,12,13,${fixed * 2})`; c.fillRect(x, y, w, h); }
    else { slotsScreen(c, x, y, w, h, 1, 1); zHeader(c, x, y, w, 'your-website.com'); c.fillStyle = `rgba(11,12,13,${(1 - fixed) * 2})`; c.fillRect(x, y, w, h); }
  }, .4);
  ctx.restore();
  if (lt < .8) rewindFX(ctx, 1 - inv(.5, .8, lt), t);
  zTitle(ctx, [['Same guy.', Z.text], ['Same need.', Z.text]], 300, inv(34.9, 35.2, t) * (1 - inv(36.7, 36.9, t)), 90);
  // the save card: three fixes, held on screen
  const ck = inv(37.0, 37.3, t);
  if (ck > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, ck * 2); rrect(ctx, 110, 180, 860, 400, 32); fillStroke(ctx, Z.n2, 6, Z.pink);
    zText(ctx, 'Take bookings tonight', 160, 245, 46, Z.text, 'left', 700);
    [['1', 'One "Book a time" button on top'], ['2', 'Real free slots'], ['3', 'Confirm right away, remind the day before']].forEach(([n, s], i) => {
      const yy = 330 + i * 80, k = inv(37.1 + i * .18, 37.35 + i * .18, t); ctx.globalAlpha = Math.min(1, ck * 2) * k;
      circle(ctx, 180, yy, 26); ctx.fillStyle = Z.pink; ctx.fill(); zText(ctx, n, 180, yy + 2, 32, Z.n0, 'center', 700); zText(ctx, s, 225, yy, 34, Z.text, 'left', 600); });
    ctx.restore(); }
} });
// 13 · 39.45 "Comment night, and I'll send you the online booking checklist."
SHOTS.push({ start: 39.45, end: 43.3, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 900, z: 1.08 + lt * .02 };
  nightRoom(ctx, cam, t, { clock: '23:00' }); applyCam(ctx, cam, 1);
  const up = kf(lt, [[0, 0], [.35, 1, backOut]]);
  stickLit(ctx, ZG({ x: 360, y: 1250, s: 600, arms: { L: [lerp(.3, 2.6, up), lerp(-.1, .2, up)], R: [lerp(.3, 2.6, up), lerp(-.1, .2, up)] }, face: { eyes: 'happy', mouth: 'grin' } }));
  ctx.save(); ctx.translate(360, 1250 - 600 * lerp(.6, 1.08, up)); ctx.rotate(Math.sin(t * 3) * .03);
  rrect(ctx, -200, -95, 400, 170, 26); fillStroke(ctx, Z.pink, 10, Z.n0); zText(ctx, 'NIGHT', 0, -6, 100, Z.n0, 'center', 700); ctx.restore();
  const k = kf(lt, [[.3, 0], [.7, 1, backOut]]);
  ctx.save(); ctx.translate(800, 830 + (1 - k) * 400); ctx.rotate(.06);
  rrect(ctx, -170, -230, 340, 460, 24); fillStroke(ctx, Z.n3, 10, Z.n5); rrect(ctx, -140, -200, 280, 400, 12); fillStroke(ctx, Z.n2, 6, Z.n5); rrect(ctx, -60, -250, 120, 50, 12); fillStroke(ctx, Z.n5, 6, Z.n0);
  for (let i = 0; i < 4; i++) { const ty = -140 + i * 90, tk = inv(1.0 + i * .3, 1.2 + i * .3, lt); rrect(ctx, -115, ty - 22, 44, 44, 10); fillStroke(ctx, Z.n1, 5, Z.n5); if (tk > 0) { ctx.beginPath(); ctx.moveTo(-106, ty); ctx.lineTo(-95, ty + 12); ctx.lineTo(-78, ty - 12); ctx.lineWidth = 9; ctx.strokeStyle = Z.pink; ctx.lineCap = 'round'; ctx.stroke(); } rrect(ctx, -50, ty - 9, 150, 18, 9); ctx.fillStyle = Z.n4; ctx.fill(); }
  ctx.restore();
} });
