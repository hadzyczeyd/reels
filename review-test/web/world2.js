// ---------- ep. 2 "He asked you. He booked them.": new props on top of world.js ----------
const OTHER = { cols: ['#2f63c9', '#2f63c9'], hat: 'none', belt: false, vest: '#ffd23a' };   // the other mechanic
const BLUE = '#2f63c9', GREEN = '#3fbf86', YEL = '#ffd23a';
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const SIT = { L: [.42, -.25], R: [.42, -.25] };
const holdArms = { L: { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } };
function guyOnCouch(ctx, t, x, y, s, face, o = {}) {
  drawStick(ctx, C(GUY, { x, y, s, legs: SIT, arms: o.arms || holdArms, face, headTilt: o.tilt || 0, bob: Math.sin(t * 2.2) * .003, shadow: false, alpha: o.alpha, lean: o.lean || 0, squash: o.squash }));
  if (o.phone !== false) drawPhone(ctx, x + .005 * s, y - .44 * s, .14 * s, .24 * s, -.05, o.scr || null, o.glow == null ? 1 : o.glow);
}
const _roomCache = {};
function blurredRoom(ctx, t, amt = 10, night = false) {
  const key = amt + (night ? 'n' : 'd');
  if (!_roomCache[key]) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c2 = cv.getContext('2d'); c2.filter = `blur(${amt}px)`; drawRoom(c2, { x: 540, y: 900, z: 1.15 }, 0, { night }); _roomCache[key] = cv; }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(_roomCache[key], 0, 0); ctx.restore();
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(40,20,40,.18)'; ctx.fillRect(0, 0, W, H);
}
function wallClock(ctx, x, y, r, t, speed = 1) {
  circle(ctx, x, y, r); fillStroke(ctx, '#fff', 8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, 4); }
  const a1 = t * speed * TAU / 60 - Math.PI / 2, a2 = t * speed * TAU / 3600 * 12 - Math.PI / 2;
  line(ctx, x, y, x + Math.cos(a2) * r * .45, y + Math.sin(a2) * r * .45, 9); line(ctx, x, y, x + Math.cos(a1) * r * .75, y + Math.sin(a1) * r * .75, 5, PINK);
  circle(ctx, x, y, 8); ctx.fillStyle = INK; ctx.fill();
}

// big clock whose hands are driven directly (minutes since start)
function bigClock(ctx, x, y, r, minutes, blurAmt = 0) {
  circle(ctx, x, y, r * 1.08); fillStroke(ctx, PINK, r * .05);
  circle(ctx, x, y, r); fillStroke(ctx, '#fff', r * .04);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92, r * (i % 3 ? .018 : .035)); }
  const am = minutes / 60 * TAU - Math.PI / 2, ah = (minutes / 720 + 10 / 12) * TAU - Math.PI / 2;
  if (blurAmt > 0) { ctx.save(); ctx.globalAlpha = .18; for (let k = 1; k <= 6; k++) { const b = am - k * blurAmt * .12; line(ctx, x, y, x + Math.cos(b) * r * .78, y + Math.sin(b) * r * .78, r * .05, PINK); } ctx.restore(); }
  line(ctx, x, y, x + Math.cos(ah) * r * .48, y + Math.sin(ah) * r * .48, r * .06);
  line(ctx, x, y, x + Math.cos(am) * r * .78, y + Math.sin(am) * r * .78, r * .035, PINK);
  circle(ctx, x, y, r * .06); ctx.fillStyle = INK; ctx.fill();
}
function speedLines(ctx, cx, cy, a, t, col = 'rgba(255,255,255,.55)') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const R = rng(7);
  for (let i = 0; i < 36; i++) { const an = R() * TAU + t * .2, r0 = 380 + R() * 260 + ((t * 900 + i * 37) % 260), r1 = r0 + 120 + R() * 220;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); ctx.lineTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); ctx.lineWidth = 6 + R() * 10; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
// paper plane (the inquiry)
function paperPlane(ctx, x, y, s, rot = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[60, 0], [-50, -42], [-28, 0]]); fillStroke(ctx, '#fff', 5);
  path(ctx, [[60, 0], [-28, 0], [-50, 40]]); fillStroke(ctx, '#e9e4ef', 5);
  path(ctx, [[60, 0], [-28, 0], [-18, 16]]); fillStroke(ctx, PINK, 4);
  ctx.restore();
}
function dashTrail(ctx, pts, a = 1, col = 'rgba(255,255,255,.9)') {
  if (a <= 0 || pts.length < 2) return; ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([18, 16]); ctx.lineDashOffset = 0;
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ctx.lineWidth = 5; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
}
const bez = (p0, p1, p2, p3, k) => { const u = 1 - k; return [u * u * u * p0[0] + 3 * u * u * k * p1[0] + 3 * u * k * k * p2[0] + k * k * k * p3[0], u * u * u * p0[1] + 3 * u * u * k * p1[1] + 3 * u * k * k * p2[1] + k * k * k * p3[1]]; };
function flight(ctx, P, k, s = 1, trail = true) {
  // a plane along cubic bezier P (4 points), k 0..1
  if (k <= 0) return; k = Math.min(1, k);
  const pts = []; for (let i = 0; i <= 30; i++) pts.push(bez(...P, k * i / 30));
  if (trail) dashTrail(ctx, pts, .9);
  const p = bez(...P, k), q = bez(...P, Math.max(0, k - .02)); const rot = Math.atan2(p[1] - q[1], p[0] - q[0]);
  paperPlane(ctx, p[0], p[1], s, rot);
}
// big hook title at the top
function hookTitle(ctx, words, hl, k, y = 330, size = 104) {
  if (k <= 0 || window.NO_HOOK) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const sc = .8 + .2 * backOut(Math.min(1, k)); ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(540, y); ctx.scale(sc, sc);
  ctx.font = `700 ${size}px Poppins`; const full = words.join(' '); const tw = ctx.measureText(full).width; let x = -tw / 2;
  words.forEach((w, i) => { const ww = ctx.measureText(w).width; if (i === hl) { rrect(ctx, x - 16, -size * .62, ww + 32, size * 1.2, 20); fillStroke(ctx, PINK, 9); }
    text(ctx, w, x + ww / 2, 0, size, '#fff', INK, 16, 'Poppins', 700); x += ww + ctx.measureText(' ').width; });
  ctx.restore();
}
// storefront: x = centre, y = ground
function storefront(ctx, x, y, w, h, name, col, o = {}) {
  ctx.save();
  rrect(ctx, x - w / 2, y - h, w, h, 10); fillStroke(ctx, o.wall || '#fff3e0', 9);
  for (let i = 0; i < 5; i++) line(ctx, x - w / 2 + 10, y - h + 60 + i * 60, x + w / 2 - 10, y - h + 60 + i * 60, 3, 'rgba(160,110,80,.18)');
  // sign
  rrect(ctx, x - w * .42, y - h - 40, w * .84, 92, 16); fillStroke(ctx, col, 9);
  text(ctx, name, x, y - h + 6, Math.min(52, w * .085), '#fff', INK, 0, 'Poppins', 700);
  // awning
  const aw = y - h + 72, n = 7, sw = w / n;
  for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + i * sw, aw); ctx.lineTo(x - w / 2 + (i + 1) * sw, aw); ctx.lineTo(x - w / 2 + (i + 1) * sw, aw + 70); ctx.arc(x - w / 2 + (i + .5) * sw, aw + 70, sw / 2, 0, Math.PI); ctx.closePath(); fillStroke(ctx, i % 2 ? '#fff' : col, 6); }
  // window + door
  rrect(ctx, x - w * .44, y - h * .52, w * .5, h * .3, 10); fillStroke(ctx, '#bfe8ff', 8);
  line(ctx, x - w * .44 + 20, y - h * .52 + 30, x - w * .44 + 90, y - h * .52 + 100, 6, 'rgba(255,255,255,.8)');
  rrect(ctx, x + w * .12, y - h * .5, w * .3, h * .5, 10); fillStroke(ctx, mix(col, '#000000', .25), 8); circle(ctx, x + w * .17, y - h * .26, 8); ctx.fillStyle = YEL; ctx.fill();
  ctx.restore();
}
function mailbox(ctx, x, y, s, flag = 0, letters = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -8, -10, 16, 130, 4); fillStroke(ctx, '#8a8f99', 5);
  ctx.beginPath(); ctx.moveTo(-60, -10); ctx.lineTo(60, -10); ctx.lineTo(60, -80); ctx.arc(0, -80, 60, 0, Math.PI, true); ctx.closePath(); fillStroke(ctx, '#e0392f', 7);
  for (let i = 0; i < letters; i++) { ctx.save(); ctx.translate(-30 + i * 12, -84 - i * 4); ctx.rotate(-.3 + i * .25); rrect(ctx, -26, -18, 52, 34, 4); fillStroke(ctx, '#fff', 4); ctx.restore(); }
  ctx.save(); ctx.translate(60, -60); ctx.rotate(-flag * 1.4); rrect(ctx, 0, -6, 12, 60, 3); fillStroke(ctx, YEL, 4); ctx.restore();
  ctx.restore();
}
function street(ctx, cam, t) {
  applyCam(ctx, cam, .15); drawSky(ctx, '#7fd0ff', '#e4f6ff', -600, 1400);
  applyCam(ctx, cam, .3); drawCloud(ctx, 220 + (t * 14) % 200, 260, 90, 2); drawCloud(ctx, 860 - (t * 9) % 160, 360, 70, 5);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#cfc8c0'; ctx.fillRect(-900, 1180, 2900, 200); line(ctx, -900, 1180, 2000, 1180, 8);
  ctx.fillStyle = '#5a5560'; ctx.fillRect(-900, 1380, 2900, 1200);
  for (let x = -800; x < 2000; x += 260) { rrect(ctx, x, 1560, 140, 22, 11); ctx.fillStyle = '#f5f0e6'; ctx.fill(); }
}
// screens -------------------------------------------------------
function chatHeader(c, x, y, w, name, col) {
  c.fillStyle = '#fff'; c.fillRect(x, y, w, w * .2);
  circle(c, x + w * .12, y + w * .1, w * .065); fillStroke(c, col, 4); text(c, name[0], x + w * .12, y + w * .102, w * .06, '#fff', INK, 0);
  text(c, name, x + w * .22, y + w * .1, w * .062, INK, INK, 0, 'Poppins', 700, 'left');
  line(c, x, y + w * .2, x + w, y + w * .2, 3, '#e5e0e8');
}
function wrapLines(c, str, maxW, size) {
  c.font = `700 ${size}px Poppins`; const out = []; let cur = '';
  str.split(' ').forEach(w => { const tryS = cur ? cur + ' ' + w : w; if (c.measureText(tryS).width > maxW && cur) { out.push(cur); cur = w; } else cur = tryS; });
  if (cur) out.push(cur); return out;
}
// bubble: side -1 left (shop), 1 right (customer); returns height used
function bubble(c, x, y, w, str, side, k = 1, o = {}) {
  if (k <= 0 || !str) return 0;
  const size = o.size || w * .058, maxW = w * .66, L = wrapLines(c, str, maxW, size), lh = size * 1.3;
  c.font = `700 ${size}px Poppins`; const bw = Math.min(maxW, Math.max(...L.map(s => c.measureText(s).width))) + size * 1.2, bh = L.length * lh + size * .8;
  const bx = side < 0 ? x + w * .05 : x + w * .95 - bw;
  c.save(); const sc = .7 + .3 * backOut(Math.min(1, k)); c.translate(bx + (side < 0 ? 0 : bw), y); c.scale(sc, sc); c.translate(-(bx + (side < 0 ? 0 : bw)), -y); c.globalAlpha = Math.min(1, k * 2);
  rrect(c, bx, y, bw, bh, size * .7); fillStroke(c, o.fill || (side < 0 ? '#eeebf2' : PINK), 4, o.stroke || INK);
  L.forEach((s, i) => text(c, s, bx + size * .6, y + size * .4 + lh * (i + .5), size, side < 0 ? INK : '#fff', INK, 0, 'Poppins', 700, 'left'));
  if (o.hl) { const [word, hk] = o.hl; L.forEach((s, i) => { const j = s.indexOf(word); if (j < 0 || hk <= 0) return; c.font = `700 ${size}px Poppins`; const x0 = bx + size * .6 + c.measureText(s.slice(0, j)).width, ww = c.measureText(word).width; c.save(); c.globalAlpha = hk; rrect(c, x0 - 6, y + size * .4 + lh * i + 2, ww + 12, lh - 4, 8); c.lineWidth = 6; c.strokeStyle = YEL; c.stroke(); c.restore(); }); }
  c.restore();
  return bh;
}
function typingDots(c, x, y, w, t, side = -1) {
  const bx = side < 0 ? x + w * .05 : x + w * .7; rrect(c, bx, y, w * .25, w * .12, w * .06); fillStroke(c, '#eeebf2', 4);
  for (let i = 0; i < 3; i++) { circle(c, bx + w * (.06 + i * .065), y + w * .06 - Math.max(0, Math.sin(t * 9 - i)) * 6, w * .018); c.fillStyle = '#8a8394'; c.fill(); }
}
// words revealed on their VO times: [[word, t], ...]
const said = (list, t) => list.filter(([, s]) => t >= s).map(([w]) => w).join(' ');
function formScreen(c, x, y, w, h, o = {}) {
  siteNav(c, x, y, w, 'City Auto Care');
  text(c, 'Get a quote', x + w * .07, y + w * .3, w * .085, INK, INK, 0, 'Poppins', 700, 'left');
  const F = [['Name', 'Amir'], ['Phone', '061 ...'], ['Message', 'Car service this week?']];
  F.forEach(([k, v], i) => { const fy = y + w * (.42 + i * .26); text(c, k, x + w * .07, fy, w * .045, '#6e6878', INK, 0, 'Poppins', 700, 'left');
    rrect(c, x + w * .06, fy + w * .04, w * .88, w * .15, w * .03); fillStroke(c, '#fff', 4, '#d8d2dc'); text(c, v, x + w * .1, fy + w * .115, w * .05, INK, INK, 0, 'Poppins', 700, 'left'); });
  const by = y + w * 1.25, press = o.press || 0;
  c.save(); c.translate(x + w / 2, by); c.scale(1 - .06 * press, 1 - .06 * press);
  rrect(c, -w * .42, -w * .09, w * .84, w * .18, w * .09); fillStroke(c, o.grey ? '#c9c4cf' : PINK, 5); text(c, o.label || 'Send', 0, 0, w * .07, '#fff', INK, 0); c.restore();
}
function iconNoMsg(ctx, x, y, s, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(Math.min(1, k)), s * backOut(Math.min(1, k)));
  rrect(ctx, -70, -55, 140, 100, 28); fillStroke(ctx, '#fff', 8); path(ctx, [[-30, 40], [-50, 75], [5, 44]]); fillStroke(ctx, '#fff', 7);
  for (let i = 0; i < 3; i++) { circle(ctx, -30 + i * 30, -5, 9); ctx.fillStyle = '#c9c4cf'; ctx.fill(); }
  line(ctx, -85, 70, 85, -80, 14, '#e0392f'); ctx.restore();
}
function iconNoMail(ctx, x, y, s, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * backOut(Math.min(1, k)), s * backOut(Math.min(1, k)));
  rrect(ctx, -75, -50, 150, 100, 12); fillStroke(ctx, '#fff', 8); path(ctx, [[-75, -50], [0, 10], [75, -50]], false); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 70, -48, 34); fillStroke(ctx, '#e0392f', 6); text(ctx, '0', 70, -46, 40, '#fff', INK, 0); ctx.restore();
}
function tumbleweed(ctx, x, y, r, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const R = rng(4);
  for (let i = 0; i < 26; i++) { const a0 = R() * TAU, a1 = a0 + 1 + R() * 2.4, rr = r * (.4 + R() * .6); ctx.beginPath(); ctx.arc((R() - .5) * r * .3, (R() - .5) * r * .3, rr, a0, a1); ctx.lineWidth = 5; ctx.strokeStyle = i % 3 ? '#a8793f' : '#7a5228'; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
}
// office: desk, monitor, chair
function office(ctx, cam, t, o = {}) {
  applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -300, 0, 1400); g.addColorStop(0, o.alt ? '#e3f7e8' : '#d7ecff'); g.addColorStop(1, o.alt ? '#bfe8cc' : '#b8daf7'); ctx.fillStyle = g; ctx.fillRect(-900, -900, 2900, 2700);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let x = -800; x < 1900; x += 120) ctx.fillRect(x, -900, 50, 2700);
  applyCam(ctx, cam, .45);
  // shelf with tyres and a calendar
  rrect(ctx, 90, 260, 300, 22, 6); fillStroke(ctx, '#a0663e', 6);
  for (let i = 0; i < 3; i++) { circle(ctx, 140 + i * 95, 215, 42); fillStroke(ctx, '#2a2530', 7); circle(ctx, 140 + i * 95, 215, 18); fillStroke(ctx, '#9aa3ad', 5); }
  rrect(ctx, 760, 210, 200, 220, 12); fillStroke(ctx, '#fff', 8); rrect(ctx, 760, 210, 200, 56, 12); fillStroke(ctx, '#e0392f', 8); text(ctx, 'NOV', 860, 240, 34, '#fff', INK, 0);
  for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { rrect(ctx, 782 + q * 44, 290 + r * 42, 30, 26, 5); ctx.fillStyle = '#e2dde6'; ctx.fill(); }
  if (o.clock != null) wallClock(ctx, 540, 300, 80, o.clock, 1);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#9b6b4a'; ctx.fillRect(-900, 1120, 2900, 1500);
  // desk
  rrect(ctx, 120, 930, 840, 60, 14); fillStroke(ctx, '#c98b5b', 9);
  line(ctx, 180, 990, 180, 1180, 16); line(ctx, 900, 990, 900, 1180, 16);
  // keyboard
  rrect(ctx, 400, 890, 280, 44, 10); fillStroke(ctx, '#e9e4ef', 6);
}
function monitor(ctx, x, y, w, h, scr) {
  rrect(ctx, x - 24, y + h - 10, 48, 80, 8); fillStroke(ctx, '#4a4452', 7); rrect(ctx, x - 110, y + h + 62, 220, 24, 10); fillStroke(ctx, '#4a4452', 7);
  rrect(ctx, x - w / 2, y, w, h, 22); fillStroke(ctx, '#2a2530', 10);
  ctx.save(); rrect(ctx, x - w / 2 + 18, y + 18, w - 36, h - 36, 10); ctx.clip(); ctx.fillStyle = PAPER; ctx.fillRect(x - w / 2, y, w, h); if (scr) scr(ctx, x - w / 2 + 18, y + 18, w - 36, h - 36); ctx.restore();
}
function inboxScreen(c, x, y, w, h, n, drop, hl) {
  c.fillStyle = '#fff'; c.fillRect(x, y, w, h);
  text(c, 'Inbox', x + w * .06, y + w * .07, w * .065, INK, INK, 0, 'Poppins', 700, 'left');
  if (n > 0) { rrect(c, x + w * .27, y + w * .035, w * .1, w * .07, w * .035); fillStroke(c, '#e0392f', 3); text(c, String(n), x + w * .32, y + w * .071, w * .045, '#fff', INK, 0); }
  for (let i = 0; i < 5; i++) {
    const ry = y + w * (.15 + i * .12) + (i === 0 ? 0 : w * .12 * (1 - drop));
    if (i === 0 && drop <= 0) continue;
    c.save(); if (i === 0) c.globalAlpha = Math.min(1, drop * 2);
    rrect(c, x + w * .04, ry, w * .92, w * .1, w * .02); c.fillStyle = i === 0 ? `rgba(255,79,163,${.15 * hl + .05})` : '#f6f4f8'; c.fill();
    circle(c, x + w * .09, ry + w * .05, w * .018); c.fillStyle = i === 0 ? PINK : '#d8d2dc'; c.fill();
    if (i === 0) text(c, 'New inquiry: car service', x + w * .14, ry + w * .05, w * .042, INK, INK, 0, 'Poppins', 700, 'left'); else skel(c, x + w * .14, ry + w * .035, w * .7, 1, w * .05, '#e2dde6');
    c.restore();
  }
}
function officeChair(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, 0, 0, 0, 120, 14); for (let i = 0; i < 3; i++) { const a = rot + i * TAU / 3; line(ctx, 0, 120, Math.cos(a) * 90, 120 + Math.sin(a) * 18, 12); circle(ctx, Math.cos(a) * 90, 128 + Math.sin(a) * 18, 12); ctx.fillStyle = INK; ctx.fill(); }
  rrect(ctx, -110, -20, 220, 40, 16); fillStroke(ctx, '#2f63c9', 8);
  rrect(ctx, -95, -230, 190, 200, 40); fillStroke(ctx, '#2f63c9', 8); ctx.restore();
}
function spider(ctx, x, y, k) {
  if (k <= 0) return; const sy = y + k * 220; line(ctx, x, y, x, sy, 3, 'rgba(255,255,255,.9)');
  circle(ctx, x, sy + 16, 20); fillStroke(ctx, '#2a2530', 5);
  for (let i = 0; i < 4; i++) { line(ctx, x - 14, sy + 10 + i * 6, x - 40, sy + i * 12, 4); line(ctx, x + 14, sy + 10 + i * 6, x + 40, sy + i * 12, 4); }
  circle(ctx, x - 7, sy + 12, 5); ctx.fillStyle = '#fff'; ctx.fill(); circle(ctx, x + 7, sy + 12, 5); ctx.fill();
}
function thought(ctx, x, y, str, k, rot = 0, col = '#fff') {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
  ctx.font = '700 46px Poppins'; const tw = ctx.measureText(str).width;
  rrect(ctx, -tw / 2 - 30, -46, tw + 60, 92, 40); fillStroke(ctx, col, 8); text(ctx, str, 0, 2, 46, INK, INK, 0); ctx.restore();
}
function stopwatch(ctx, x, y, r, k, label) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
  rrect(ctx, -22, -r - 46, 44, 40, 8); fillStroke(ctx, '#9aa3ad', 7); circle(ctx, 0, 0, r); fillStroke(ctx, '#fff', 10);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU * (10 / 60) * Math.min(1, k)); ctx.closePath(); ctx.fillStyle = 'rgba(63,191,134,.45)'; ctx.fill();
  text(ctx, label, 0, r * .05, r * .42, INK, INK, 0); ctx.restore();
}
function stampBooked(ctx, x, y, k, str = 'BOOKED', col = GREEN, rot = -.18) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = k < 1 ? lerp(2.4, 1, easeIn(k)) : 1; ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 1.5);
  ctx.font = '700 120px Poppins'; const tw = ctx.measureText(str).width;
  rrect(ctx, -tw / 2 - 40, -95, tw + 80, 190, 24); ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.stroke(); text(ctx, str, 0, 4, 120, col, INK, 0); ctx.restore();
}
function tick(ctx, x, y, r, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(backOut(Math.min(1, k)), backOut(Math.min(1, k)));
  circle(ctx, 0, 0, r); fillStroke(ctx, GREEN, r * .13); ctx.beginPath(); ctx.moveTo(-r * .42, r * .03); ctx.lineTo(-r * .1, r * .35); ctx.lineTo(r * .45, -r * .32); ctx.lineWidth = r * .19; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
function label(ctx, str, x, y, k, align = 'center', size = 46) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(x, y); const s = .85 + .15 * backOut(Math.min(1, k)); ctx.scale(s, s);
  ctx.font = `700 ${size}px Poppins`; const tw = ctx.measureText(str).width; const bx = align === 'left' ? 0 : align === 'right' ? -tw - 44 : -tw / 2 - 22;
  rrect(ctx, bx, -size * .75, tw + 44, size * 1.5, size * .5); fillStroke(ctx, '#fff', 7); text(ctx, str, bx + 22 + tw / 2, 2, size, INK, INK, 0); ctx.restore();
}

function booked2(c, x, y, w, h, k, sub, subCol = BLUE) {
  c.fillStyle = '#eafaf1'; c.fillRect(x, y, w, h);
  const cx = x + w / 2, cy = y + h * .36, r = w * .2 * backOut(Math.min(1, k));
  circle(c, cx, cy, r); fillStroke(c, GREEN, 8);
  c.beginPath(); c.moveTo(cx - r * .45, cy); c.lineTo(cx - r * .1, cy + r * .35); c.lineTo(cx + r * .5, cy - r * .35); c.lineWidth = r * .16; c.strokeStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  text(c, 'Booked', cx, y + h * .58, w * .1, INK, INK, 0, 'Poppins', 700);
  text(c, 'Saturday, 9:00', cx, y + h * .66, w * .065, '#4a4452', INK, 0, 'Poppins', 700);
  text(c, sub, cx, y + h * .74, w * .065, subCol, INK, 0, 'Poppins', 700);
}
