// ---------- "Why customers leave your website" (ep. 1) · shots timed to audio/words.json ----------
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const SIT = { L: [.42, -.25], R: [.42, -.25] };
const holdArms = { L: { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } };
function guyOnCouch(ctx, t, x, y, s, face, o = {}) {
  drawStick(ctx, C(GUY, { x, y, s, legs: SIT, arms: o.arms || holdArms, face, headTilt: o.tilt || 0, bob: Math.sin(t * 2.2) * .003, shadow: false, alpha: o.alpha, lean: o.lean || 0 }));
  if (o.phone !== false) drawPhone(ctx, x + .005 * s, y - .44 * s, .14 * s, .24 * s, -.05, o.scr || null, o.glow == null ? 1 : o.glow);
}
const _roomCache = {};
function blurredRoom(ctx, t, amt = 10, night = false) {
  // the blurred room is drawn once and reused: blurring a full frame every frame is what made rendering slow
  const key = amt + (night ? 'n' : 'd');
  if (!_roomCache[key]) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c2 = cv.getContext('2d'); c2.filter = `blur(${amt}px)`; drawRoom(c2, { x: 540, y: 900, z: 1.15 }, 0, { night }); _roomCache[key] = cv; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(_roomCache[key], 0, 0); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(40,20,40,.18)'; ctx.fillRect(0, 0, W, H);
}
// clock on the wall
function wallClock(ctx, x, y, r, t, speed = 1) {
  circle(ctx, x, y, r); fillStroke(ctx, '#fff', 8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, 4); }
  const a1 = t * speed * TAU / 60 - Math.PI / 2, a2 = t * speed * TAU / 3600 * 12 - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(a2) * r * .45, y + Math.sin(a2) * r * .45, 9); line(ctx, x, y, x + Math.cos(a1) * r * .75, y + Math.sin(a1) * r * .75, 5, PINK);
  circle(ctx, x, y, 8); ctx.fillStyle = INK; ctx.fill();
}

const SHOTS = [];
// A — "This guy just found your website."
SHOTS.push({ start: 0, end: 2.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 930 + hh[1], z: 1.05 + lt * .06 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  wallClock(ctx, 480, 300, 70, t, 2);
  drawCouch(ctx, 540, 1180, 1.05);
  guyOnCouch(ctx, t, 540, 1260, 560, { eyes: 'normal', look: [0, .6], mouth: lt > .8 ? 'smile' : 'flat', browUp: lt > .8 ? 1 : 0 }, { scr: (c, x, y, w, h) => vagueSite(c, x, y, w, h), glow: 1 });
  const sa = kf(lt, [[.8, 0], [1.0, 1], [1.6, 0]]); sparkle(ctx, 590, 960, 50 * sa, sa);
} });
// B — "Eight seconds later, he's gone."
SHOTS.push({ start: 2.0, end: 4.35, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4); const cam = { x: 540 + hh[0], y: 860 + hh[1], z: 1.25 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  wallClock(ctx, 480, 300, 80, t - 2, kf(lt, [[0, 30], [1.4, 300]]));
  drawCouch(ctx, 540, 1180, 1.05);
  const gone = lt > 1.62;
  if (!gone) guyOnCouch(ctx, t, 540, 1260, 560, { eyes: lt > 1.0 ? 'squint' : 'normal', look: [0, .6], mouth: lt > 1.0 ? 'flat' : 'smile', browAng: lt > 1.0 ? -.3 : 0 }, { scr: (c, x, y, w, h) => vagueSite(c, x, y, w, h) });
  else {
    const k = lt - 1.62;
    puff(ctx, 540, 900, 220 * easeOut(Math.min(1, k * 3)), t, '#f3efe6', 4, 1 - inv(.35, .75, k));
    const py = kf(k, [[0, 1010], [.35, 1085, easeIn]]); drawPhone(ctx, 560, py, 76, 130, kf(k, [[0, -.05], [.35, 1.35]]), (c, x, y, w, h) => vagueSite(c, x, y, w, h), 0);
    burst(ctx, 560, 1090, 50 * inv(.3, .4, k) * (1 - inv(.4, .7, k)), 9, '#ffd23a', 3);
  }
} });
// C — "Here's why." rewind
SHOTS.push({ start: 4.35, end: 5.45, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 880, z: 1.15 - lt * .05 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1); drawCouch(ctx, 540, 1180, 1.05);
  const k = inv(0, .55, lt);
  if (k > .35) guyOnCouch(ctx, t, 540, 1260, 560, { eyes: 'normal', look: [0, .6], mouth: 'flat' }, { scr: (c, x, y, w, h) => vagueSite(c, x, y, w, h) });
  puff(ctx, 540, 900, 220 * (1 - k), t, '#f3efe6', 4, 1 - k);
  rewindFX(ctx, 1 - inv(.7, 1.1, lt), t);
} });
// D — "First, he reads your headline: Quality you can trust."
SHOTS.push({ start: 5.45, end: 9.4, tr: 'cut', draw(ctx, lt, t) {
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const z = kf(lt, [[0, .92], [3.9, 1.0]]); ctx.translate(540, 700); ctx.scale(z, z); ctx.translate(-540, -700);
  drawPhone(ctx, 540, 700, 620, 1100, 0, (c, x, y, w, h) => {
    vagueSite(c, x, y, w, h, { hl: 1 });
    const u = inv(2.05, 2.6, lt); if (u > 0) { c.save(); c.beginPath(); const x0 = x + w * .07, x1 = x + w * (.07 + .6 * u); for (let px = x0; px <= x1; px += 6) { const py = y + w * 1.07 + Math.sin(px * .08) * 6; px === x0 ? c.moveTo(px, py) : c.lineTo(px, py); } c.lineWidth = 9; c.strokeStyle = PINK; c.lineCap = 'round'; c.stroke(); c.restore(); }
  }, .6);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  drawStick(ctx, C(GUY, { x: 210, y: 2350, s: 1000, arms: { L: [.2, -.1], R: [.2, -.1] }, face: { eyes: 'normal', look: [.5, -.8], mouth: lt > 2.1 ? 'o' : 'flat', browUp: lt > 2.1 ? 1 : 0 }, shadow: false }));
} });
// E — "Okay, quality what? He has no idea what you do."
SHOTS.push({ start: 9.4, end: 13.75, tr: 'whip', draw(ctx, lt, t) {
  blurredRoom(ctx, t, 14);
  const hh = handheld(t, 3); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const z = kf(lt, [[0, 1], [4.3, 1.08]]); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000);
  const tilt = kf(lt, [[0, 0], [.9, -.12], [2.0, .1], [3.2, -.05]]);
  drawStick(ctx, C(GUY, { x: 540, y: 2060, s: 1450, headTilt: tilt, arms: { L: [.2, -.1], R: lt > 2.2 ? { ik: [.12, -.82], bend: 1 } : [.3, -.1] }, face: { eyes: lt > .9 ? 'squint' : 'normal', eyesR: lt > .9 ? 'normal' : undefined, look: [0, -.2], mouth: lt > 1.6 ? 'frown' : 'flat', browOne: 1, browAng: lt > .9 ? .25 : 0 }, shadow: false }));
  qmark(ctx, 250, 420, 150, inv(.12, .4, lt), -.25); qmark(ctx, 820, 330, 190, inv(.9, 1.2, lt), .2); qmark(ctx, 900, 640, 120, inv(1.5, 1.8, lt), .35);
  // thought bubble: what do you do? car, scissors, tooth
  const b = inv(2.9, 3.3, lt);
  if (b > 0) {
    ctx.save(); ctx.globalAlpha = Math.min(1, b * 1.5); const bx = 540, by = 400, bs = backOut(Math.min(1, b));
    ctx.translate(bx, by); ctx.scale(bs, bs);
    ellipse(ctx, 0, 0, 340, 170); fillStroke(ctx, '#fff', 9); circle(ctx, -120, 200, 30); fillStroke(ctx, '#fff', 7); circle(ctx, -150, 250, 16); fillStroke(ctx, '#fff', 6);
    const icons = Math.floor((lt - 2.9) * 4) % 3;
    for (let i = 0; i < 3; i++) {
      const ix = -200 + i * 200; ctx.globalAlpha = i === icons ? 1 : .35;
      if (i === 0) { rrect(ctx, ix - 70, -30, 140, 50, 16); fillStroke(ctx, '#ff8a3d', 7); rrect(ctx, ix - 40, -65, 80, 40, 12); fillStroke(ctx, '#ffd9b8', 7); circle(ctx, ix - 40, 25, 18); fillStroke(ctx, INK, 4); circle(ctx, ix + 40, 25, 18); fillStroke(ctx, INK, 4); }
      if (i === 1) { circle(ctx, ix - 25, 40, 22); fillStroke(ctx, '#fff', 7); circle(ctx, ix + 25, 40, 22); fillStroke(ctx, '#fff', 7); line(ctx, ix - 15, 20, ix + 30, -60, 9); line(ctx, ix + 15, 20, ix - 30, -60, 9); }
      if (i === 2) { ctx.beginPath(); ctx.moveTo(ix - 50, -50); ctx.quadraticCurveTo(ix, -80, ix + 50, -50); ctx.quadraticCurveTo(ix + 60, 0, ix + 30, 60); ctx.lineTo(ix + 10, 10); ctx.lineTo(ix - 10, 10); ctx.lineTo(ix - 30, 60); ctx.quadraticCurveTo(ix - 60, 0, ix - 50, -50); fillStroke(ctx, '#fff', 7); }
    }
    ctx.restore();
  }
} });
// F — "So he waits for the page. On his phone, it's still loading. And loading. Back button."
SHOTS.push({ start: 13.75, end: 20.45, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const night = lt > 4.3 ? inv(4.3, 4.9, lt) : 0;
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 900], [2.0, 860], [5.6, 820]]) + hh[1], z: kf(lt, [[0, 1.1], [2.0, 1.35], [5.6, 1.5]]) };
  drawRoom(ctx, cam, t, { night: night > .5 }); applyCam(ctx, cam, 1);
  wallClock(ctx, 480, 300, 80, t * (1 + night * 40), 1 + night * 200);
  drawCouch(ctx, 540, 1180, 1.05);
  const back = lt > 5.92;
  guyOnCouch(ctx, t, 540, 1260, 560, { eyes: back ? 'squint' : (lt > 3.5 ? 'half' : 'normal'), look: [0, .7], mouth: back ? 'frown' : 'flat', blink: (lt % 2.4) < .1 ? 1 : 0 },
    { scr: (c, x, y, w, h) => { if (back) { c.fillStyle = '#fff'; c.fillRect(x, y, w, h); text(c, '←', x + w / 2, y + h / 2, w * .5, PINK, INK, 0, 'Poppins', 700); } else spinnerScreen(c, x, y, w, h, t); }, glow: 1 });
  // foot tapping, cobweb, zzz
  cobweb(ctx, 540 - .19 * 560, 1260 - .95 * 560, 140 * inv(3.8, 5.2, lt), inv(3.8, 4.4, lt));
  if (lt > 2.3 && lt < 5.9) for (let i = 0; i < 3; i++) { const k = ((lt - 2.3) * .8 + i * .33) % 1; text(ctx, 'z', 700 + k * 120, 760 - k * 200 - i * 10, 40 + k * 30, '#fff', INK, 6, 'Poppins', 700); }
  if (back) { const k = lt - 5.92; burst(ctx, 640, 1040, 70 * easeOut(Math.min(1, k * 4)) * (1 - inv(.3, .5, k)), 11, '#ffd23a', 7); }
} });
// G — "Even when it loads, there's no next step. No button. The phone number is hiding in the footer."
SHOTS.push({ start: 20.45, end: 26.05, tr: 'cut', draw(ctx, lt, t) {
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const zoom = kf(lt, [[0, 1], [4.2, 1], [4.9, 1.7]]); ctx.translate(540, 700); ctx.scale(zoom, zoom); ctx.translate(-540 + kf(lt, [[4.2, 0], [4.9, 110]]), -700 + kf(lt, [[4.2, 0], [4.9, -80]]));
  const pw = 620; const scroll = kf(lt, [[.3, 0], [3.7, pw * .88 * 4.2]]);
  drawPhone(ctx, 540, 700, pw, 1100, 0, (c, x, y, w, h) => longPage(c, x, y, w, h, scroll, t, inv(4.0, 4.5, lt)), .4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // magnifier looking for a button
  const m = inv(2.2, 2.5, lt) * (1 - inv(3.5, 3.8, lt));
  if (m > 0) { const mx = 540 + Math.cos(lt * 3) * 180, my = 600 + Math.sin(lt * 4) * 160; ctx.save(); ctx.globalAlpha = m; circle(ctx, mx, my, 90); ctx.fillStyle = 'rgba(200,235,255,.35)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); line(ctx, mx + 64, my + 64, mx + 150, my + 150, 26); ctx.restore(); }
  // swiping finger
  if (lt < 3.8) finger(ctx, 760, kf(lt % .85, [[0, 1000], [.6, 620], [.85, 1000]]), 60);
} });
// H — "He gives up."
SHOTS.push({ start: 26.05, end: 27.3, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 540, y: 880, z: 1.2 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1); drawCouch(ctx, 540, 1180, 1.05);
  const sh = kf(lt, [[.1, 0], [.35, 1, backOut]]);
  drawStick(ctx, C(GUY, { x: 540, y: 1260, s: 560, legs: SIT, arms: { L: [lerp(.3, 2.4, sh), lerp(-.1, -1.6, sh)], R: [lerp(.3, 2.4, sh), lerp(-.1, -1.6, sh)] }, face: { eyes: 'half', mouth: 'frown', browAng: -.2 }, headTilt: .12 * sh, shadow: false }));
  const k = inv(.3, .9, lt); drawPhone(ctx, lerp(560, 820, k), lerp(1010, 1080, k) - Math.sin(Math.PI * k) * 160, 76, 130, k * 4, null, 0);
} });
// I — "So he goes back to Google."
SHOTS.push({ start: 27.3, end: 29.0, tr: 'cut', draw(ctx, lt, t) {
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  drawPhone(ctx, 540, 700, 620, 1100, 0, (c, x, y, w, h) => googleScreen(c, x, y, w, h, inv(1.0, 1.2, lt), inv(.3, .6, lt)), .5);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  finger(ctx, 600, kf(lt, [[0, 1500], [.9, 640], [1.7, 640]]), 60, lt > 1.05 && lt < 1.25 ? 1 : 0);
} });
// J — "The next site says what it does in one line, loads in a blink, and has one big button. Book a time. Tap. Done."
SHOTS.push({ start: 29.0, end: 36.75, tr: 'whip', draw(ctx, lt, t) {
  const done = lt > 7.1;
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const z = kf(lt, [[0, .95], [3.5, 1.0], [4.5, 1.08], [6.5, 1.08]]); ctx.translate(540, 760); ctx.scale(z, z); ctx.translate(-540, -760);
  drawPhone(ctx, 540, 700, 620, 1100, 0, (c, x, y, w, h) => {
    if (done) { bookedScreen(c, x, y, w, h, inv(7.1, 7.4, lt)); return; }
    clearSite(c, x, y, w, h, { hl: 1, hlBox: inv(.7, 1.0, lt) * (1 - inv(2.2, 2.4, lt)), btn: inv(3.6, 3.9, lt), press: lt > 6.4 && lt < 6.7 ? 1 : 0 });
    // "loads in a blink"
    const fl = inv(2.95, 3.05, lt) * (1 - inv(3.05, 3.3, lt)); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(x, y, w, h); }
  }, .6);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt > 2.95 && lt < 3.6) { const k = inv(2.95, 3.6, lt); star5(ctx, 880, 300, 70 * backOut(Math.min(1, k * 2)) * (1 - k * .6), k * 2, '#ffd23a'); }
  if (lt > 5.0 && !done) finger(ctx, 560, kf(lt, [[5.0, 1500], [6.2, 980], [7.0, 980]]), 64, lt > 6.4 && lt < 6.7 ? 1 : 0);
  if (lt > 6.4 && lt < 7.0) burst(ctx, 540, 960, 140 * easeOut(inv(6.4, 6.6, lt)) * (1 - inv(6.75, 7.0, lt)), 12, '#ffd23a', 4);
  confetti(ctx, 540, 900, Math.max(0, lt - 7.1) * .9);
} });
// K — "Same guy, same need. Three small fixes, and he books with you."
SHOTS.push({ start: 36.75, end: 41.15, tr: 'whip', draw(ctx, lt, t) {
  if (lt < 1.95) {
    const cam = { x: 540, y: 880, z: 1.2 + lt * .03 };
    drawRoom(ctx, cam, t); applyCam(ctx, cam, 1); drawCouch(ctx, 540, 1180, 1.05);
    guyOnCouch(ctx, t, 540, 1260, 560, { eyes: 'normal', look: [0, .6], mouth: 'flat' }, { scr: (c, x, y, w, h) => vagueSite(c, x, y, w, h) });
    rewindFX(ctx, 1 - inv(.5, .9, lt), t);
    return;
  }
  blurredRoom(ctx, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const fx = [inv(2.15, 2.4, lt), inv(2.47, 2.72, lt), inv(2.8, 3.05, lt)];
  const booked = lt > 3.65;
  drawPhone(ctx, 540, 700, 620, 1100, 0, (c, x, y, w, h) => {
    if (booked) { bookedScreen(c, x, y, w, h, inv(3.65, 3.95, lt)); return; }
    if (fx[0] < .5) vagueSite(c, x, y, w, h);
    else clearSite(c, x, y, w, h, { name: 'City Auto Care', lines: ['Car service in', 'Sarajevo.', 'Book in 2 min.'], btn: fx[2], press: lt > 3.45 && lt < 3.65 ? 1 : 0, phone: fx[2] > .5 });
  }, .6);
  // the three fixes as ticks beside the phone
  const L = [['clear line', 0], ['fast', 1], ['one button', 2]];
  L.forEach(([n, i]) => { const k = fx[i]; if (k <= 0) return; ctx.save(); const x = i === 1 ? 150 : 930, y = 300 + i * 260; ctx.translate(x, y); ctx.scale(backOut(Math.min(1, k)), backOut(Math.min(1, k)));
    circle(ctx, 0, 0, 62); fillStroke(ctx, '#3fbf86', 8); ctx.beginPath(); ctx.moveTo(-26, 2); ctx.lineTo(-6, 22); ctx.lineTo(28, -20); ctx.lineWidth = 12; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); });
  if (lt > 3.2 && !booked) finger(ctx, 560, kf(lt, [[3.2, 1500], [3.45, 1150]]), 64, lt > 3.45 ? 1 : 0);
  confetti(ctx, 540, 900, Math.max(0, lt - 3.65) * .9, 50, 4);
  // the owner gets the booking
  if (booked) { const k = inv(3.7, 4.0, lt); drawStick(ctx, C(OWNER, { x: 870, y: 1250 + (1 - backOut(Math.min(1, k))) * 300, s: 520, arms: { L: [.3, -.1], R: [2.6, .5] }, face: { eyes: 'happy', mouth: 'grin' }, shadow: false })); }
} });
// L — "Comment fix, and I'll send you the 10-minute fix list."
SHOTS.push({ start: 41.15, end: 44.7, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 880 + hh[1], z: 1.15 + lt * .03 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  const up = kf(lt, [[0, 0], [.35, 1, backOut]]);
  drawStick(ctx, C(GUY, { x: 360, y: 1250, s: 600, arms: { L: [lerp(.3, 2.6, up), lerp(-.1, .2, up)], R: [lerp(.3, 2.6, up), lerp(-.1, .2, up)] }, face: { eyes: 'happy', mouth: 'grin' } }));
  // sign "FIX" held up
  ctx.save(); ctx.translate(360, 1250 - 600 * lerp(.6, 1.08, up)); ctx.rotate(Math.sin(t * 3) * .03);
  rrect(ctx, -170, -95, 340, 170, 22); fillStroke(ctx, '#ffd23a', 10); text(ctx, 'FIX', 0, -8, 110, INK, INK, 0, 'Poppins', 700); ctx.restore();
  // checklist clipboard
  const k = kf(lt, [[.3, 0], [.7, 1, backOut]]);
  ctx.save(); ctx.translate(800, 820 + (1 - k) * 400); ctx.rotate(.06);
  rrect(ctx, -170, -230, 340, 460, 24); fillStroke(ctx, '#c98b5b', 10); rrect(ctx, -140, -200, 280, 400, 12); fillStroke(ctx, '#fff', 7); rrect(ctx, -60, -250, 120, 50, 12); fillStroke(ctx, '#9aa3ad', 7);
  for (let i = 0; i < 4; i++) { const ty = -140 + i * 90, tk = inv(1.0 + i * .3, 1.2 + i * .3, lt); rrect(ctx, -115, ty - 22, 44, 44, 10); fillStroke(ctx, '#fff', 6); if (tk > 0) { ctx.beginPath(); ctx.moveTo(-106, ty); ctx.lineTo(-95, ty + 12); ctx.lineTo(-78, ty - 12); ctx.lineWidth = 9; ctx.strokeStyle = '#3fbf86'; ctx.lineCap = 'round'; ctx.stroke(); } rrect(ctx, -50, ty - 9, 150, 18, 9); ctx.fillStyle = '#e2dde6'; ctx.fill(); }
  ctx.restore();
} });
