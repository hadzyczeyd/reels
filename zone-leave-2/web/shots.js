// ---------- "Why customers leave your website" (ep. 2): he asked you, he booked them · shots timed to audio/words.json ----------
const SHOTS = [];
const PLANE1 = [[548, 1000], [760, 820], [760, 520], [1180, 380]];
const formOnPhone = o => (c, x, y, w, h) => formScreen(c, x, y, w, h, o);

// A · 0.00 "This guy just sent you an inquiry."  (hook: in action on frame 1, plane launches)
SHOTS.push({ start: 0, end: 2.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 545 + hh[0] + lt * 22, y: 960 + hh[1] - lt * 30, z: 1.3 + lt * .08 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  drawCouch(ctx, 540, 1180, 1.05);
  const press = lt > .45 && lt < .62 ? 1 : 0;
  guyOnCouch(ctx, t, 540, 1260, 560, { eyes: 'normal', look: [0, .6], mouth: lt > .7 ? 'smile' : 'flat', browUp: lt > .7 ? .6 : 0 },
    { scr: formOnPhone({ press }), glow: 1 });
  const fk = inv(.62, 1.95, lt); flight(ctx, PLANE1, ease(fk), 1.9);
  sparkle(ctx, 560, 990, 46 * inv(.5, .65, lt) * (1 - inv(.8, 1.0, lt)), 1);
  hookTitle(ctx, ['He', 'asked', 'you.'], 2, inv(.15, .45, lt));
} });
// B · 2.00 "Two hours later,"  (clock spins two hours)
SHOTS.push({ start: 2.0, end: 3.22, tr: 'cut', draw(ctx, lt, t) {
  const g = ctx.createRadialGradient(540, 760, 50, 540, 760, 1300); g.addColorStop(0, '#ffe6a3'); g.addColorStop(1, '#ff9f5a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sp = inv(.08, .95, lt); speedLines(ctx, 540, 760, sp > 0 && sp < 1 ? 1 : .3, t);
  const z = .9 + .1 * backOut(Math.min(1, lt / .25)); const hh = shake(t, sp > 0 && sp < 1 ? 6 : 0, 2);
  ctx.save(); ctx.translate(540 + hh[0], 760 + hh[1]); ctx.scale(z, z); ctx.translate(-540, -760);
  bigClock(ctx, 540, 760, 330, ease(sp) * 120, sp > 0 && sp < 1 ? 1 : 0); ctx.restore();
  label(ctx, '+2 hours', 540, 1170, inv(.28, .5, lt), 'center', 64);
  hookTitle(ctx, ['He', 'asked', 'you.'], 2, 1 - inv(.0, .15, lt));
} });
// C · 3.22 "he booked someone else."  (handshake at the other garage, BOOKED stamp)
SHOTS.push({ start: 3.22, end: 4.5, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 600 + hh[0], y: 880 + hh[1], z: 1.12 + lt * .05 };
  street(ctx, cam, t); applyCam(ctx, cam, 1);
  storefront(ctx, 600, 1180, 760, 640, 'Other Garage', BLUE);
  const shk = Math.sin(lt * 14) * .12 * inv(.1, .3, lt);
  drawStick(ctx, C(GUY, { x: 430, y: 1240, s: 520, arms: { L: [.3, -.1], R: { ik: [.2, -.42 + shk * .2], bend: -1 } }, face: { eyes: 'happy', mouth: 'grin' } }));
  drawStick(ctx, C(OTHER, { x: 760, y: 1240, s: 520, flip: -1, arms: { L: [.3, -.1], R: { ik: [.2, -.42 - shk * .2], bend: -1 } }, face: { eyes: 'happy', mouth: 'grin' } }));
  const sk = inv(.12, .3, lt);
  if (sk >= 1) burst(ctx, 600, 690, 170 * easeOut(inv(.3, .45, lt)) * (1 - inv(.45, .7, lt)), 13, YEL, 6);
  ctx.save(); ctx.translate(600, 690); ctx.scale(.75, .75); stampBooked(ctx, 0, 0, sk); ctx.restore();
  hookTitle(ctx, ['He', 'booked', 'them.'], 2, inv(.05, .3, lt), 250);
} });
// D · 4.50 "Here's why."  (rewind: the plane flies back into the phone)
SHOTS.push({ start: 4.5, end: 5.42, tr: 'whip', draw(ctx, lt, t) {
  const cam = { x: 560, y: 900, z: 1.12 - lt * .05 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1); drawCouch(ctx, 540, 1180, 1.05);
  guyOnCouch(ctx, t, 540, 1260, 560, { eyes: 'normal', look: [0, .6], mouth: 'flat' }, { scr: formOnPhone({}) });
  flight(ctx, PLANE1, 1 - inv(0, .6, lt), 1.25);
  rewindFX(ctx, 1 - inv(.6, .92, lt), t);
} });
// E · 5.42 "He hits send."  (close-up: the form, finger taps Send)
SHOTS.push({ start: 5.42, end: 7.0, tr: 'cut', draw(ctx, lt, t) {
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const z = kf(lt, [[0, .94], [1.6, 1.0]]); ctx.translate(540, 700); ctx.scale(z, z); ctx.translate(-540, -700);
  const press = lt > .72 && lt < .9 ? 1 : 0, sent = lt > .9;
  drawPhone(ctx, 540, 700, 620, 1100, 0, formOnPhone({ press, grey: sent, label: sent ? 'Send' : 'Send' }), .5);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (lt < 1.2) finger(ctx, 560, kf(lt, [[0, 1500], [.72, 1010], [1.2, 1500]]), 64, press);
  if (lt > .74) { const k = inv(.74, .95, lt); burst(ctx, 540, 1000, 130 * easeOut(k) * (1 - inv(.95, 1.15, lt)), 12, YEL, 3); }
  flight(ctx, [[540, 980], [560, 700], [640, 400], [760, -150]], easeIn(inv(.85, 1.5, lt)), 1.1, false);
} });
// F · 7.00 "And nothing. No message, no email. Did it even go through?"
SHOTS.push({ start: 7.0, end: 11.66, tr: 'whip', draw(ctx, lt, t) {
  blurredRoom(ctx, t, 14);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const z = kf(lt, [[0, 1.0], [4.6, 1.05]]); ctx.translate(540, 760); ctx.scale(z, z); ctx.translate(-540, -760);
  drawPhone(ctx, 540, 760, 560, 990, 0, formOnPhone({ grey: true, press: lt > 3.6 && ((lt - 3.6) % .3) < .12 ? 1 : 0 }), .4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // "And nothing." a tumbleweed rolls through
  const tw = inv(.0, 1.6, lt); if (tw > 0 && tw < 1) tumbleweed(ctx, lerp(-160, 1240, tw), 1150 - Math.abs(Math.sin(tw * 8)) * 90, 110, tw * 12);
  iconNoMsg(ctx, 215, 420, 1, inv(1.4, 1.7, lt));
  iconNoMail(ctx, 865, 420, 1, inv(2.28, 2.58, lt));
  // "Did it even go through?" question marks + tapping again
  qmark(ctx, 190, 760, 150, inv(3.24, 3.5, lt), -.25); qmark(ctx, 900, 720, 180, inv(3.55, 3.8, lt), .2); qmark(ctx, 870, 1000, 120, inv(3.85, 4.1, lt), .35);
  if (lt > 3.3) finger(ctx, 560, kf((lt - 3.3) % .3, [[0, 1180], [.12, 1090], [.3, 1180]]), 60, ((lt - 3.3) % .3) < .12 ? 1 : 0);
  sweat(ctx, 780, 300, 40 * inv(3.3, 3.5, lt), inv(3.3, 3.5, lt));
} });
// G · 11.66 "So he asks the next shop too."  (street: your shop, the other garage, a second plane)
SHOTS.push({ start: 11.66, end: 13.72, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 545 + hh[0] + lt * 10, y: 920 + hh[1], z: 1.1 };
  street(ctx, cam, t); applyCam(ctx, cam, 1);
  storefront(ctx, 290, 1180, 420, 560, 'City Auto Care', '#e0392f');
  storefront(ctx, 800, 1180, 420, 560, 'Other Garage', BLUE);
  mailbox(ctx, 150, 1180, .8, 0, 1);          // your mailbox: the first inquiry sits there
  const land = inv(1.1, 1.45, lt); mailbox(ctx, 940, 1180, .8, land, land >= 1 ? 1 : 0);
  drawStick(ctx, C(GUY, { x: 520, y: 1260, s: 470, arms: { L: [.3, -.1], R: { ik: [.08, -.5], bend: 1 } }, face: { eyes: 'normal', look: [.8, -.2], mouth: 'flat', browAng: -.1 } }));
  drawPhone(ctx, 560, 1260 - .5 * 470, 50, 86, .1, null, .6);
  flight(ctx, [[560, 1020], [640, 700], [840, 720], [935, 1060]], ease(inv(.4, 1.25, lt)), 1.2);
  if (land > 0 && land < 1) burst(ctx, 940, 1080, 70 * easeOut(land), 9, YEL, 2);
} });
// H · 13.72 "Your inquiry lands in an inbox nobody checks."  (your office: empty chair, cobweb, spider)
SHOTS.push({ start: 13.72, end: 16.95, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.05], [3.2, 1.18]]) };
  office(ctx, cam, t); applyCam(ctx, cam, 1);
  const drop = inv(.9, 1.25, lt);
  monitor(ctx, 540, 420, 620, 430, (c, x, y, w, h) => inboxScreen(c, x, y, w, h, drop >= 1 ? 1 : 0, drop, .6 + .4 * Math.sin(t * 6)));
  // envelope falls into the monitor
  if (drop < 1) { const ey = kf(lt, [[.3, -150], [.95, 520, easeIn]]); ctx.save(); ctx.translate(540, ey); ctx.rotate(Math.sin(lt * 9) * .2); rrect(ctx, -70, -45, 140, 90, 10); fillStroke(ctx, '#fff', 7); path(ctx, [[-70, -45], [0, 10], [70, -45]], false); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  officeChair(ctx, 540, 1000, 1, t * .6);
  cobweb(ctx, 230, 420, 150 * inv(1.9, 2.6, lt), inv(1.9, 2.3, lt));
  spider(ctx, 850, 380, easeOut(inv(2.1, 2.8, lt)));
  if (lt > 2.0) for (let i = 0; i < 6; i++) { const k = ((lt - 2.0) * .35 + i / 6) % 1; ctx.save(); ctx.globalAlpha = .5 * Math.sin(k * Math.PI); circle(ctx, 300 + i * 90 + Math.sin(t + i) * 20, 900 - k * 500, 5); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
} });
// I · 16.95 "When you finally reply,"  (owner rushes in and types; the clock shows two hours later)
SHOTS.push({ start: 16.95, end: 18.52, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 880 + hh[1], z: 1.1 };
  office(ctx, cam, t, { clock: 7200 + lt * 60 }); applyCam(ctx, cam, 1);
  monitor(ctx, 540, 420, 620, 430, (c, x, y, w, h) => inboxScreen(c, x, y, w, h, 1, 1, 1));
  const ink = inv(0, .35, lt); const ox = lerp(1300, 540, easeOut(ink));
  const typ = lt > .4 ? Math.sin(lt * 30) * .15 : 0;
  drawStick(ctx, C(OWNER, { x: ox, y: 1220, s: 560, arms: { L: { ik: [-.12 + typ * .2, -.42], bend: -1 }, R: { ik: [.12 - typ * .2, -.42], bend: 1 } }, face: { eyes: lt < .5 ? 'wide' : 'normal', look: [0, -.6], mouth: lt < .5 ? 'o' : 'flat', browUp: lt < .5 ? 1 : 0 }, lean: ink < 1 ? -.15 : 0, shadow: false }));
  if (ink < 1) puff(ctx, ox + 260, 1100, 90 * ink, t, '#f3efe6', 3, 1 - ink);
  label(ctx, '2 hours later', 540, 210, inv(.1, .35, lt), 'center', 52);
  sweat(ctx, ox + 125, 720, 34, inv(.3, .5, lt));
} });
// J · 18.52 "it says: Let us know when works for you."  (the vague reply arrives on his phone)
const VAGUE = [['Let', 19.05], ['us', 19.2], ['know', 19.36], ['when', 19.61], ['works', 19.84], ['for', 20.09], ['you.', 20.25]];
SHOTS.push({ start: 18.52, end: 20.72, tr: 'whip', draw(ctx, lt, t) {
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  drawPhone(ctx, 540, 700, 620, 1100, 0, (c, x, y, w, h) => {
    c.fillStyle = '#fbf9fd'; c.fillRect(x, y, w, h); chatHeader(c, x, y, w, 'City Auto Care', '#e0392f');
    const yy = y + w * .26; let used = bubble(c, x, yy, w, 'Car service this week?', 1, 1);
    text(c, 'Sent 2 hours ago', x + w * .95, yy + used + w * .05, w * .035, '#8a8394', INK, 0, 'Poppins', 700, 'right');
    const s = said(VAGUE, t);
    if (!s && lt > .1) typingDots(c, x, yy + used + w * .12, w, t);
    bubble(c, x, yy + used + w * .12, w, s, -1, inv(19.0, 19.15, t), { size: w * .066 });
  }, .5);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (t > 20.3) qmark(ctx, 900, 380, 140, inv(20.3, 20.5, t), .2);
} });
// K · 20.72 "Now he has to do the work. He doesn't."  (questions pile on him, he tosses the phone)
SHOTS.push({ start: 20.72, end: 23.58, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.12 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1); drawCouch(ctx, 540, 1180, 1.05);
  const nope = t > 22.73, nk = inv(22.73, 22.95, t);
  const pile = inv(21.0, 22.2, t), squash = 1 - .1 * pile * (1 - nk);
  const Q = [['which day?', 21.1, 300, 520, -.12], ['what time?', 21.45, 760, 470, .1], ['how much?', 21.8, 330, 360, .08], ['call them?', 22.1, 740, 320, -.08]];
  if (!nope) {
    guyOnCouch(ctx, t, 540, 1260, 560, { eyes: pile > .5 ? 'half' : 'normal', look: [0, .6], mouth: 'frown', browAng: -.25 }, { scr: (c, x, y, w, h) => { c.fillStyle = '#fbf9fd'; c.fillRect(x, y, w, h); bubble(c, x, y + w * .3, w, 'Let us know when works for you.', -1, 1, { size: w * .09 }); }, squash });
    Q.forEach(([s, ts, x, y, r]) => thought(ctx, x, y - pile * 40, s, inv(ts, ts + .2, t), r));
  } else {
    drawStick(ctx, C(GUY, { x: 540, y: 1260, s: 560, legs: SIT, arms: { L: [lerp(.3, 2.2, nk), lerp(-.1, -1.9, nk)], R: [lerp(.3, 2.2, nk), lerp(-.1, -1.9, nk)] }, face: { eyes: 'half', mouth: 'flat', browAng: -.2 }, headTilt: -.1 * nk, lean: -.05 * nk, shadow: false }));
    const k = inv(22.75, 23.4, t); drawPhone(ctx, lerp(560, 980, k), lerp(1010, 1080, k) - Math.sin(Math.PI * k) * 300, 76, 130, k * 6, null, 0);
    Q.forEach(([s, ts, x, y, r], i) => { const pk = inv(22.73 + i * .04, 22.9 + i * .04, t); if (pk < 1) thought(ctx, x, y - 40, s, 1 - pk, r); burst(ctx, x, y - 40, 90 * pk * (1 - pk) * 4, 9, YEL, i); });
  }
} });
// L · 23.58 "The other shop answered in ten minutes:"  (other garage counter, stopwatch, quick reply)
SHOTS.push({ start: 23.58, end: 25.92, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 880 + hh[1], z: 1.08 + lt * .04 };
  office(ctx, cam, t, { alt: true }); applyCam(ctx, cam, 1);
  monitor(ctx, 540, 420, 620, 430, (c, x, y, w, h) => { inboxScreen(c, x, y, w, h, 0, 1, 1); const rk = inv(24.5, 25.4, t); if (rk > 0) { rrect(c, x + w * .5, y + w * .3, w * .44, w * .1, w * .03); c.fillStyle = BLUE; c.fill(); text(c, 'Reply sent', x + w * .72, y + w * .35, w * .045, '#fff', INK, 0); } });
  const typ = Math.sin(lt * 40) * .2;
  drawStick(ctx, C(OTHER, { x: 540, y: 1220, s: 560, arms: { L: { ik: [-.12 + typ * .2, -.42], bend: -1 }, R: { ik: [.12 - typ * .2, -.42], bend: 1 } }, face: { eyes: 'normal', look: [0, -.6], mouth: 'smile', browUp: .5 }, shadow: false }));
  for (let i = 0; i < 3; i++) { const k = (lt * 3 + i / 3) % 1; line(ctx, 330 - k * 40, 870 + i * 26, 270 - k * 40, 870 + i * 26, 7, 'rgba(255,255,255,.9)'); line(ctx, 750 + k * 40, 870 + i * 26, 810 + k * 40, 870 + i * 26, 7, 'rgba(255,255,255,.9)'); }
  stopwatch(ctx, 880, 240, 110, inv(25.0, 25.3, t), '10 min');
  label(ctx, 'Other Garage', 330, 230, inv(23.7, 23.95, t), 'center', 50);
  flight(ctx, [[540, 600], [700, 520], [900, 380], [1250, 260]], easeIn(inv(25.35, 25.9, t)), 1.0, false);
} });
// M · 25.92 "Yes, we can do Saturday at nine. Should I book it?"  ·  N · 28.7 "He types one word. Yes."
const CLEAR = [['Yes,', 26.0], ['we', 26.41], ['can', 26.57], ['do', 26.73], ['Saturday', 26.96], ['at', 27.36], ['9:00.', 27.52], ['Should', 27.93], ['I', 28.09], ['book', 28.25], ['it?', 28.41]];
SHOTS.push({ start: 25.92, end: 31.12, tr: 'whip', draw(ctx, lt, t) {
  blurredRoom(ctx, t);
  const hh = handheld(t, 2); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(hh[0], hh[1]);
  const z = kf(t, [[25.92, .96], [28.6, 1.0], [30.4, 1.04]]); ctx.translate(540, 700); ctx.scale(z, z); ctx.translate(-540, -700);
  const booked = t > 30.85;
  drawPhone(ctx, 540, 700, 620, 1100, 0, (c, x, y, w, h) => {
    if (booked) { booked2(c, x, y, w, h, inv(30.85, 31.05, t), 'Other Garage', BLUE); return; }
    c.fillStyle = '#fbf9fd'; c.fillRect(x, y, w, h); chatHeader(c, x, y, w, 'Other Garage', BLUE);
    const yy = y + w * .26; let used = bubble(c, x, yy, w, 'Car service this week?', 1, 1);
    text(c, '10 minutes later', x + w / 2, yy + used + w * .06, w * .035, '#8a8394', INK, 0);
    const s = said(CLEAR, t); const by = yy + used + w * .13;
    const h2 = bubble(c, x, by, w, s, -1, inv(25.95, 26.1, t), { size: w * .066, fill: '#dff3ff', hl: ['Saturday', inv(27.0, 27.3, t)] });
    // his "Yes"
    const typed = t > 29.36 ? (t > 29.68 ? (t > 29.95 ? 'Yes' : 'Ye') : 'Y') : '';
    if (t > 28.85 && t < 30.41) { rrect(c, x + w * .05, y + h - w * .2, w * .9, w * .13, w * .065); fillStroke(c, '#fff', 4, '#d8d2dc'); text(c, typed || 'Message', x + w * .1, y + h - w * .135, w * .055, typed ? INK : '#b8b2c0', INK, 0, 'Poppins', 700, 'left'); }
    if (t >= 30.41) bubble(c, x, by + h2 + w * .06, w, 'Yes', 1, inv(30.41, 30.55, t), { size: w * .1 });
  }, .6);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (t > 28.85 && t < 30.5) finger(ctx, 520 + Math.sin(t * 9) * 30, kf(t, [[28.85, 1500], [29.25, 1180]]), 60, (t > 29.36 && t < 29.45) || (t > 29.68 && t < 29.77) || (t > 29.95 && t < 30.04) || (t > 30.38 && t < 30.47) ? 1 : 0);
  if (t > 30.41 && t < 30.9) { const k = inv(30.41, 30.6, t); sparkle(ctx, 860, 820, 60 * k, 1 - inv(30.7, 30.9, t)); sparkle(ctx, 640, 760, 40 * k, 1 - inv(30.7, 30.9, t)); }
  confetti(ctx, 540, 900, Math.max(0, t - 30.85) * .9);
} });
// O · 31.12 "Same guy, same need. Three small fixes and he books with you."
SHOTS.push({ start: 31.12, end: 35.32, tr: 'whip', draw(ctx, lt, t) {
  if (t < 32.9) {
    const cam = { x: 540, y: 900, z: 1.15 + lt * .03 };
    drawRoom(ctx, cam, t); applyCam(ctx, cam, 1); drawCouch(ctx, 540, 1180, 1.05);
    guyOnCouch(ctx, t, 540, 1260, 560, { eyes: 'normal', look: [0, .6], mouth: 'flat' }, { scr: formOnPhone({}) });
    rewindFX(ctx, 1 - inv(.55, .9, lt), t);
    label(ctx, 'same guy', 300, 330, inv(31.25, 31.45, t), 'center', 50); label(ctx, 'same need', 790, 330, inv(32.16, 32.36, t), 'center', 50);
    return;
  }
  blurredRoom(ctx, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const fx = [inv(33.05, 33.3, t), inv(33.37, 33.62, t), inv(33.69, 33.94, t)];
  const booked = t > 34.41;
  drawPhone(ctx, 540, 720, 500, 900, 0, (c, x, y, w, h) => {
    if (booked) { booked2(c, x, y, w, h, inv(34.41, 34.7, t), 'City Auto Care', '#e0392f'); return; }
    c.fillStyle = '#fbf9fd'; c.fillRect(x, y, w, h); chatHeader(c, x, y, w, 'City Auto Care', '#e0392f');
    const yy = y + w * .26; let used = bubble(c, x, yy, w, 'Car service this week?', 1, 1);
    if (fx[0] > 0) used += w * .05 + bubble(c, x, yy + used + w * .05, w, 'Thanks, we got it.', -1, fx[0], { fill: '#e6f8ee' });
    if (fx[2] > 0) bubble(c, x, yy + used + w * .05, w, 'Saturday at 9:00?', -1, fx[2], { fill: '#e6f8ee' });
  }, .6);
  const L = [['it worked', 0, 190, 330], ['one inbox', 1, 890, 560], ['one time', 2, 190, 790]];
  L.forEach(([n, i, x, y]) => { tick(ctx, x, y, 62, fx[i]); label(ctx, n, x, y + 105, fx[i], 'center', 40); });
  if (booked) { const k = inv(34.5, 34.8, t); drawStick(ctx, C(OWNER, { x: 880, y: 1240 + (1 - backOut(Math.min(1, k))) * 300, s: 500, arms: { L: [.3, -.1], R: [2.6, .5] }, face: { eyes: 'happy', mouth: 'grin' }, shadow: false })); }
  confetti(ctx, 540, 880, Math.max(0, t - 34.45) * .9, 50, 4);
} });
// P · 35.32 "Comment book and I'll send you the inquiry fix list."
SHOTS.push({ start: 35.32, end: 39.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 880 + hh[1], z: 1.15 + lt * .03 };
  drawRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  const up = kf(lt, [[0, 0], [.35, 1, backOut]]);
  drawStick(ctx, C(GUY, { x: 360, y: 1250, s: 600, arms: { L: [lerp(.3, 2.6, up), lerp(-.1, .2, up)], R: [lerp(.3, 2.6, up), lerp(-.1, .2, up)] }, face: { eyes: 'happy', mouth: 'grin' } }));
  ctx.save(); ctx.translate(360, 1250 - 600 * lerp(.6, 1.08, up)); ctx.rotate(Math.sin(t * 3) * .03);
  rrect(ctx, -190, -95, 380, 170, 22); fillStroke(ctx, YEL, 10); text(ctx, 'BOOK', 0, -8, 104, INK, INK, 0, 'Poppins', 700); ctx.restore();
  const k = kf(lt, [[.3, 0], [.7, 1, backOut]]);
  ctx.save(); ctx.translate(800, 820 + (1 - k) * 400); ctx.rotate(.06);
  rrect(ctx, -170, -230, 340, 460, 24); fillStroke(ctx, '#c98b5b', 10); rrect(ctx, -140, -200, 280, 400, 12); fillStroke(ctx, '#fff', 7); rrect(ctx, -60, -250, 120, 50, 12); fillStroke(ctx, '#9aa3ad', 7);
  for (let i = 0; i < 4; i++) { const ty = -140 + i * 90, tk = inv(1.0 + i * .3, 1.2 + i * .3, lt); rrect(ctx, -115, ty - 22, 44, 44, 10); fillStroke(ctx, '#fff', 6); if (tk > 0) { ctx.beginPath(); ctx.moveTo(-106, ty); ctx.lineTo(-95, ty + 12); ctx.lineTo(-78, ty - 12); ctx.lineWidth = 9; ctx.strokeStyle = GREEN; ctx.lineCap = 'round'; ctx.stroke(); } rrect(ctx, -50, ty - 9, 150, 18, 9); ctx.fillStyle = '#e2dde6'; ctx.fill(); }
  ctx.restore();
} });
