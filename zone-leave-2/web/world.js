// ---------- "Why customers leave your website": room, phone, screens, props ----------
const PINK = '#ff4fa3', PINK_D = '#c21f6e', PAPER = '#fffdf8';
const GUY = { cols: ['#2fa36b', '#f6f1e8'], hat: 'none', belt: false };
const OWNER = { cols: ['#e0392f', '#e0392f'], hat: 'none', belt: false, vest: '#f6f1e8' };

// living room (parallax layers through applyCam)
function drawRoom(ctx, cam, t, o = {}) {
  applyCam(ctx, cam, .2);
  const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, o.night ? '#3b3f7a' : '#ffd9a8'); g.addColorStop(1, o.night ? '#56508f' : '#ffc38a');
  ctx.fillStyle = g; ctx.fillRect(-900, -900, 2900, 2700);
  // wallpaper dots
  ctx.fillStyle = o.night ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.22)';
  for (let y = -600; y < 1200; y += 90) for (let x = -600; x < 1700; x += 90) { circle(ctx, x + ((y / 90) % 2) * 45, y, 7); ctx.fill(); }
  applyCam(ctx, cam, .35);
  // window with sky and clouds
  rrect(ctx, 600, 160, 380, 420, 18); fillStroke(ctx, o.night ? '#1d2453' : '#7fd0ff', 12);
  ctx.save(); rrect(ctx, 600, 160, 380, 420, 18); ctx.clip();
  if (o.night) { ctx.fillStyle = '#fff6c9'; circle(ctx, 880, 260, 46); ctx.fill(); for (let i = 0; i < 12; i++) { star5(ctx, 630 + (i * 73) % 330, 200 + (i * 51) % 330, 6 + (i % 3) * 2, 0, '#fff6c9'); } }
  else { drawCloud(ctx, 700 + (t * 12) % 300, 290, 70, 2); drawCloud(ctx, 900 - (t * 7) % 200, 440, 55, 3); }
  ctx.restore();
  line(ctx, 790, 160, 790, 580, 10); line(ctx, 600, 370, 980, 370, 10);
  rrect(ctx, 585, 575, 410, 26, 8); fillStroke(ctx, '#fff3e0', 8);
  // picture frame
  rrect(ctx, 120, 220, 250, 190, 10); fillStroke(ctx, '#fff3e0', 10);
  ctx.save(); rrect(ctx, 136, 236, 218, 158, 6); ctx.clip(); ctx.fillStyle = '#9be0b8'; ctx.fillRect(130, 230, 230, 170);
  path(ctx, [[136, 394], [210, 300], [260, 350], [300, 290], [354, 394]]); fillStroke(ctx, '#3fa35b', 6); circle(ctx, 320, 270, 18); fillStroke(ctx, '#ffd23a', 5); ctx.restore();
  applyCam(ctx, cam, .7);
  // lamp
  line(ctx, 130, 1100, 130, 720, 10); path(ctx, [[60, 720], [200, 720], [170, 610], [90, 610]]); fillStroke(ctx, '#ffd23a', 8);
  if (o.lamp !== false) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const lg = ctx.createRadialGradient(130, 700, 10, 130, 760, 330); lg.addColorStop(0, 'rgba(255,230,140,.55)'); lg.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = lg; ctx.fillRect(-200, 400, 700, 700); ctx.restore(); }
  ellipse(ctx, 130, 1105, 70, 16); fillStroke(ctx, '#6a4b3a', 7);
  // plant
  rrect(ctx, 920, 980, 120, 130, 14); fillStroke(ctx, '#e56b3a', 8);
  for (let i = 0; i < 6; i++) { const a = -1.9 + i * .38 + Math.sin(t * 1.2 + i) * .04; ellipse(ctx, 980 + Math.cos(a) * 80, 960 + Math.sin(a) * 110, 22, 60, a + Math.PI / 2); fillStroke(ctx, '#3fa35b', 7); }
  applyCam(ctx, cam, 1);
  // floor + rug
  ctx.fillStyle = '#b97b52'; ctx.fillRect(-900, 1110, 2900, 1400);
  for (let x = -900; x < 2000; x += 160) line(ctx, x, 1110, x - 60, 2600, 5, 'rgba(60,30,20,.25)');
  ellipse(ctx, 540, 1300, 520, 120); fillStroke(ctx, '#ff8fb8', 8);
  ellipse(ctx, 540, 1300, 420, 86); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke();
}
function drawCouch(ctx, x, y, s = 1, col = '#2f8fd8') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -330, -260, 660, 200, 40); fillStroke(ctx, col, 10);         // back
  rrect(ctx, -380, -150, 110, 230, 40); fillStroke(ctx, col, 10);         // arms
  rrect(ctx, 270, -150, 110, 230, 40); fillStroke(ctx, col, 10);
  rrect(ctx, -280, -90, 560, 120, 28); fillStroke(ctx, mix(col, '#ffffff', .18), 10);  // seat
  line(ctx, 0, -86, 0, 26, 7);
  rrect(ctx, -300, 30, 600, 50, 18); fillStroke(ctx, mix(col, '#000000', .2), 10);
  line(ctx, -250, 80, -250, 120, 14); line(ctx, 250, 80, 250, 120, 14);
  ctx.restore();
}
// phone with a screen drawer: scr(ctx, x, y, w, h)
function drawPhone(ctx, cx, cy, w, h, rot, scr, glow = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot || 0);
  if (glow > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(0, 0, w * .2, 0, 0, w * 1.6); g.addColorStop(0, `rgba(200,230,255,${.5 * glow})`); g.addColorStop(1, 'rgba(200,230,255,0)'); ctx.fillStyle = g; ctx.fillRect(-w * 2, -h * 1.5, w * 4, h * 3); ctx.restore(); }
  rrect(ctx, -w / 2, -h / 2, w, h, w * .14); fillStroke(ctx, '#2a2530', Math.max(4, w * .03));
  const sx = -w / 2 + w * .06, sy = -h / 2 + w * .1, sw = w * .88, sh = h - w * .2;
  ctx.save(); rrect(ctx, sx, sy, sw, sh, w * .08); ctx.clip(); ctx.fillStyle = PAPER; ctx.fillRect(sx, sy, sw, sh);
  if (scr) scr(ctx, sx, sy, sw, sh);
  ctx.restore();
  rrect(ctx, -w * .14, -h / 2 + w * .035, w * .28, w * .035, w * .02); ctx.fillStyle = '#4a4452'; ctx.fill();
  ctx.restore();
}
// generic site pieces (u = screen width unit)
function siteNav(ctx, x, y, w, name, col = '#221c22') {
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y, w, w * .16);
  text(ctx, name, x + w * .07, y + w * .08, w * .065, col, INK, 0, 'Poppins', 700, 'left');
  for (let i = 0; i < 3; i++) { rrect(ctx, x + w * (.6 + i * .11), y + w * .07, w * .07, w * .02, 4); ctx.fillStyle = '#c9c4cf'; ctx.fill(); }
  line(ctx, x, y + w * .16, x + w, y + w * .16, 3, '#e5e0e8');
}
function skel(ctx, x, y, w, n, gap, col = '#e2dde6', lw = .9) {
  for (let i = 0; i < n; i++) { rrect(ctx, x, y + i * gap, w * (i === n - 1 ? .6 : lw), gap * .42, gap * .2); ctx.fillStyle = col; ctx.fill(); }
}
function heroImage(ctx, x, y, w, h, col1 = '#bfe3ff', col2 = '#7fbf8a') {
  ctx.save(); rrect(ctx, x, y, w, h, w * .04); ctx.clip(); ctx.fillStyle = col1; ctx.fillRect(x, y, w, h);
  path(ctx, [[x, y + h], [x + w * .3, y + h * .45], [x + w * .5, y + h * .7], [x + w * .75, y + h * .35], [x + w, y + h]]); ctx.fillStyle = col2; ctx.fill();
  circle(ctx, x + w * .8, y + h * .25, w * .07); ctx.fillStyle = '#ffd23a'; ctx.fill(); ctx.restore();
}
function vagueSite(ctx, x, y, w, h, o = {}) {
  siteNav(ctx, x, y, w, 'City Auto Care');
  heroImage(ctx, x + w * .06, y + w * .22, w * .88, w * .55);
  const hl = o.hl == null ? 1 : o.hl;
  ctx.save(); ctx.globalAlpha = hl;
  ctx.font = `700 ${w * .095}px Poppins`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText('Quality you', x + w * .07, y + w * .83); ctx.fillText('can trust.', x + w * .07, y + w * .95);
  ctx.restore();
  skel(ctx, x + w * .07, y + w * 1.12, w * .86, 4, w * .06);
  heroImage(ctx, x + w * .06, y + w * 1.42, w * .88, w * .4, '#ffd9c2', '#e8a17a');
}
function spinnerScreen(ctx, x, y, w, h, t) {
  siteNav(ctx, x, y, w, 'City Auto Care');
  for (let i = 0; i < 4; i++) { rrect(ctx, x + w * .06, y + w * (.24 + i * .3), w * .88, w * .22, w * .04); ctx.fillStyle = `rgba(226,221,230,${.6 + .4 * Math.sin(t * 4 + i)})`; ctx.fill(); }
  const cx = x + w / 2, cy = y + h * .5;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 7);
  ctx.beginPath(); ctx.arc(0, 0, w * .12, 0, Math.PI * 1.4); ctx.lineWidth = w * .03; ctx.strokeStyle = PINK; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
}
function longPage(ctx, x, y, w, h, scroll, t, hideA = 0) {
  ctx.save(); ctx.translate(0, -scroll);
  siteNav(ctx, x, y, w, 'City Auto Care');
  heroImage(ctx, x + w * .06, y + w * .22, w * .88, w * .55);
  ctx.font = `700 ${w * .095}px Poppins`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('Quality you', x + w * .07, y + w * .83); ctx.fillText('can trust.', x + w * .07, y + w * .95);
  for (let b = 0; b < 6; b++) { const by = y + w * (1.15 + b * .62); skel(ctx, x + w * .07, by, w * .86, 3, w * .06); heroImage(ctx, x + w * .06, by + w * .2, w * .88, w * .34, b % 2 ? '#ffe2f0' : '#d9f2e2', b % 2 ? '#f29ac4' : '#8fd0a4'); }
  // footer with the hidden phone number
  const fy = y + w * 4.9; ctx.fillStyle = '#2a2530'; ctx.fillRect(x, fy, w, w * .55);
  skel(ctx, x + w * .07, fy + w * .08, w * .5, 2, w * .06, '#4a4452');
  text(ctx, 'tel 061 234 567', x + w * .07, fy + w * .36, w * .035, '#6e6878', INK, 0, 'Poppins', 700, 'left');
  if (hideA > 0) { ctx.save(); ctx.globalAlpha = hideA; const hx = x + w * .4, hy = fy + w * .33; circle(ctx, hx, hy, w * .05); fillStroke(ctx, HEAD, 3); circle(ctx, hx - w * .015, hy - w * .005, w * .008); ctx.fillStyle = INK; ctx.fill(); circle(ctx, hx + w * .015, hy - w * .005, w * .008); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function googleScreen(ctx, x, y, w, h, pick = 0, fadeMine = 0) {
  ctx.fillStyle = '#fff'; ctx.fillRect(x, y, w, h);
  rrect(ctx, x + w * .06, y + w * .1, w * .88, w * .14, w * .07); fillStroke(ctx, '#fff', 4, '#d8d2dc');
  text(ctx, 'car service near me', x + w * .14, y + w * .17, w * .05, '#4a4452', INK, 0, 'Poppins', 700, 'left');
  circle(ctx, x + w * .85, y + w * .17, w * .03); ctx.lineWidth = 4; ctx.strokeStyle = '#4285f4'; ctx.stroke();
  const RES = [['City Auto Care', 'Quality you can trust.', fadeMine], ['Other Garage', 'Car service in Sarajevo. Book online.', 0], ['Some Workshop', '…', 0]];
  RES.forEach(([n, d, fade], i) => {
    const ry = y + w * (.36 + i * .36);
    ctx.save(); ctx.globalAlpha = 1 - .6 * fade;
    if (i === 1 && pick > 0) { rrect(ctx, x + w * .04, ry - w * .03, w * .92, w * .3, w * .04); ctx.fillStyle = `rgba(255,79,163,${.14 * pick})`; ctx.fill(); ctx.lineWidth = 5 * pick; ctx.strokeStyle = PINK; ctx.stroke(); }
    text(ctx, n, x + w * .08, ry + w * .04, w * .06, '#1a3fb0', INK, 0, 'Poppins', 700, 'left');
    text(ctx, d, x + w * .08, ry + w * .13, w * .04, '#4a4452', INK, 0, 'Poppins', 700, 'left');
    skel(ctx, x + w * .08, ry + w * .18, w * .8, 2, w * .045);
    ctx.restore();
  });
}
function clearSite(ctx, x, y, w, h, o = {}) {
  // a site that says what it does, loads at once and has one big button
  siteNav(ctx, x, y, w, o.name || 'Other Garage', o.navCol || INK);
  ctx.font = `700 ${w * .088}px Poppins`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  const L = o.lines || ['Car service in', 'Sarajevo.', 'Book online.'];
  L.forEach((s, i) => { ctx.globalAlpha = o.hl == null ? 1 : o.hl; ctx.fillText(s, x + w * .07, y + w * (.26 + i * .11)); }); ctx.globalAlpha = 1;
  if (o.hlBox) { rrect(ctx, x + w * .05, y + w * .24, w * .9, w * (.11 * L.length + .04), w * .03); ctx.lineWidth = 6 * o.hlBox; ctx.strokeStyle = PINK; ctx.stroke(); }
  heroImage(ctx, x + w * .06, y + w * .66, w * .88, w * .42, '#d9f2e2', '#8fd0a4');
  const b = o.btn == null ? 1 : o.btn, bs = o.press ? 1 - .06 * o.press : 1;
  if (b > 0) {
    ctx.save(); ctx.translate(x + w / 2, y + w * 1.32); ctx.scale(bs * (.6 + .4 * backOut(Math.min(1, b))), bs * (.6 + .4 * backOut(Math.min(1, b))));
    rrect(ctx, -w * .42, -w * .1, w * .84, w * .2, w * .1); fillStroke(ctx, PINK, 6);
    text(ctx, 'Book a time', 0, 0, w * .075, '#fff', INK, 0, 'Poppins', 700); ctx.restore();
  }
  if (o.phone) { rrect(ctx, x + w * .3, y + w * 1.5, w * .4, w * .11, w * .055); fillStroke(ctx, '#fff', 4, '#d8d2dc'); text(ctx, 'call us', x + w * .5, y + w * 1.555, w * .045, INK, INK, 0, 'Poppins', 700); }
}
function bookedScreen(ctx, x, y, w, h, k) {
  ctx.fillStyle = '#eafaf1'; ctx.fillRect(x, y, w, h);
  const cx = x + w / 2, cy = y + h * .4, r = w * .2 * backOut(Math.min(1, k));
  circle(ctx, cx, cy, r); fillStroke(ctx, '#3fbf86', 8);
  ctx.beginPath(); ctx.moveTo(cx - r * .45, cy); ctx.lineTo(cx - r * .1, cy + r * .35); ctx.lineTo(cx + r * .5, cy - r * .35); ctx.lineWidth = r * .16; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  text(ctx, 'Booked', cx, y + h * .62, w * .1, INK, INK, 0, 'Poppins', 700);
  text(ctx, 'Monday, 8:30', cx, y + h * .7, w * .06, '#4a4452', INK, 0, 'Poppins', 700);
}
function cobweb(ctx, x, y, s, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) { const an = Math.PI / 2 * i / 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * s, y + Math.sin(an) * s); ctx.stroke(); }
  for (let r = .25; r <= 1; r += .25) { ctx.beginPath(); for (let i = 0; i <= 5; i++) { const an = Math.PI / 2 * i / 5; const px = x + Math.cos(an) * s * r, py = y + Math.sin(an) * s * r; i ? ctx.quadraticCurveTo(x + Math.cos(an - .16) * s * r * .9, y + Math.sin(an - .16) * s * r * .9, px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.restore();
}
function qmark(ctx, x, y, s, k, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(backOut(Math.min(1, k)), backOut(Math.min(1, k))); text(ctx, '?', 0, 0, s, '#ffd23a', INK, s * .12, 'Poppins', 700); ctx.restore(); }
function confetti(ctx, x, y, t, n = 60, seed = 9) {
  if (t <= 0) return; const R = rng(seed); const cols = [PINK, '#ffd23a', '#3fbf86', '#4aa8ff', '#ff8a3d'];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (R() - .5) * 2.4, v = 700 + R() * 900; const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 900 * t * t;
    ctx.save(); ctx.translate(px, py); ctx.rotate(t * (4 + R() * 8)); ctx.fillStyle = cols[i % 5]; ctx.fillRect(-9, -5, 18, 10); ctx.restore(); }
}
function finger(ctx, x, y, s, press = 0) {
  // a cartoon fingertip coming from below
  ctx.save(); ctx.translate(x, y + press * 14);
  rrect(ctx, -s * .5, 0, s, s * 4, s * .5); fillStroke(ctx, HEAD, 7);
  ellipse(ctx, 0, s * .45, s * .3, s * .22); fillStroke(ctx, '#fff', 4);
  ctx.restore();
}
function rewindFX(ctx, a, t) {
  if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  for (let i = 0; i < 9; i++) { const y = ((t * 900 + i * 260) % 2100) - 100; ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, y, W, 18 + (i % 3) * 10); }
  text(ctx, '◀◀', 140, 170, 90, '#fff', INK, 12, 'Poppins', 700); ctx.restore();
}
