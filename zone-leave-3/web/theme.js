// ---------- z-one.dev colour theme for the stick-figure series (ep. 3 onwards) ----------
// Site palette: near-black #0B0C0D / #121416, light #F7F7F8 / #EDEDEB, greys, pink #FF4FA3 only as the accent, Geist.
const Z = { bg: '#F7F7F8', bg2: '#EDEDF0', card: '#FFFFFF', line: '#E2E2E8', muted: '#8A8A94', ink: '#0B0C0D', text: '#EDEDEB',
            pink: '#FF4FA3', pinkD: '#C21F6E', n0: '#0B0C0D', n1: '#121416', n2: '#17191C', n3: '#1F2124', n4: '#2A2D31', n5: '#3A3D42' };
const GUY_Z = { cols: [Z.pink, Z.pink], hat: 'none', belt: false };              // the customer: the one pink thing in the frame
const SHOP_Z = { cols: ['#3A3D42', '#3A3D42'], hat: 'none', belt: false, vest: '#EDEDEB' };
const ZFONT = 'Geist';

// a character with a soft light rim, so the ink outlines read on dark backgrounds
function stickLit(ctx, o, rim = 'rgba(237,237,235,.55)', blur = 10) {
  ctx.save(); ctx.filter = `blur(${blur}px)`; drawStick(ctx, Object.assign({}, o, { sil: rim, shadow: false })); ctx.restore();
  drawStick(ctx, o);
}
function dotGrid(ctx, x0, y0, x1, y1, col, step = 48, r = 3) { ctx.fillStyle = col; for (let y = y0; y < y1; y += step) for (let x = x0; x < x1; x += step) { circle(ctx, x, y, r); ctx.fill(); } }
function zText(ctx, str, x, y, size, fill, align = 'center', weight = 600) { ctx.font = `${weight} ${size}px ${ZFONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = fill; ctx.fillText(str, x, y); }

// night bedroom (11 p.m.): dark site palette, moonlight window, digital clock, phone glow
function nightRoom(ctx, cam, t, o = {}) {
  applyCam(ctx, cam, .2);
  ctx.fillStyle = Z.n1; ctx.fillRect(-900, -900, 2900, 2700); dotGrid(ctx, -600, -600, 1700, 1200, Z.n3);
  applyCam(ctx, cam, .35);
  rrect(ctx, 620, 170, 360, 400, 20); fillStroke(ctx, '#0E1520', 10, Z.n5);
  ctx.save(); rrect(ctx, 620, 170, 360, 400, 20); ctx.clip();
  circle(ctx, 880, 270, 44); ctx.fillStyle = Z.text; ctx.fill(); circle(ctx, 900, 255, 40); ctx.fillStyle = '#0E1520'; ctx.fill();
  for (let i = 0; i < 9; i++) { circle(ctx, 650 + (i * 83) % 300, 210 + (i * 57) % 320, 3 + (i % 2)); ctx.fillStyle = 'rgba(237,237,235,.8)'; ctx.fill(); }
  ctx.restore(); line(ctx, 800, 170, 800, 570, 9, Z.n5); line(ctx, 620, 370, 980, 370, 9, Z.n5);
  // digital clock
  rrect(ctx, 110, 250, 330, 140, 22); fillStroke(ctx, Z.n2, 8, Z.n5);
  zText(ctx, o.clock || '23:00', 275, 322, 92, Z.pink, 'center', 600);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = Z.n0; ctx.fillRect(-900, 1120, 2900, 1500);
}
function bed(ctx, x, y, s = 1, front = false) {
  // back part (headboard, pillow) or front part (blanket) so a character can sit between them
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!front) { rrect(ctx, -420, -430, 840, 300, 40); fillStroke(ctx, Z.n2, 9, Z.n5); rrect(ctx, -300, -330, 260, 120, 50); fillStroke(ctx, Z.text, 8, Z.n5); rrect(ctx, 40, -330, 260, 120, 50); fillStroke(ctx, Z.text, 8, Z.n5); }
  else { rrect(ctx, -460, -150, 920, 230, 40); fillStroke(ctx, Z.n3, 9, Z.n5); line(ctx, -440, -110, 440, -110, 8, Z.pink); rrect(ctx, -460, 70, 920, 50, 18); fillStroke(ctx, Z.n2, 8, Z.n5); }
  ctx.restore();
}
function phoneGlow(ctx, x, y, r, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 10, x, y, r);
  g.addColorStop(0, `rgba(220,230,255,${.42 * a})`); g.addColorStop(1, 'rgba(220,230,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
// light room in the site's light palette (for day scenes)
function lightRoom(ctx, cam, t) {
  applyCam(ctx, cam, .2); ctx.fillStyle = Z.bg; ctx.fillRect(-900, -900, 2900, 2700); dotGrid(ctx, -600, -600, 1700, 1200, Z.line);
  applyCam(ctx, cam, .35); rrect(ctx, 620, 170, 360, 400, 20); fillStroke(ctx, '#DDEFFC', 10, Z.ink); line(ctx, 800, 170, 800, 570, 9, Z.ink); line(ctx, 620, 370, 980, 370, 9, Z.ink);
  applyCam(ctx, cam, 1); ctx.fillStyle = Z.bg2; ctx.fillRect(-900, 1120, 2900, 1500); line(ctx, -900, 1120, 2000, 1120, 6, Z.line);
}
// phone screens in the z-one.dev UI style (dark cards, grey text, one pink action)
function zHeader(c, x, y, w, name) {
  c.fillStyle = Z.n1; c.fillRect(x, y, w, w * .18); zText(c, name, x + w * .07, y + w * .09, w * .06, Z.text, 'left', 600);
  line(c, x, y + w * .18, x + w, y + w * .18, 2, Z.n4);
}
function callUsSite(c, x, y, w, h) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'Car service');
  zText(c, 'Car service', x + w * .07, y + w * .32, w * .09, Z.text, 'left', 700); zText(c, 'in Sarajevo.', x + w * .07, y + w * .43, w * .09, Z.text, 'left', 700);
  rrect(c, x + w * .07, y + w * .58, w * .86, w * .36, w * .05); fillStroke(c, Z.n2, 3, Z.n4);
  zText(c, 'Call us', x + w * .5, y + w * .69, w * .075, Z.text, 'center', 600);
  zText(c, 'Mon–Fri, 8–4', x + w * .5, y + w * .82, w * .06, Z.muted, 'center', 500);
  for (let i = 0; i < 3; i++) { rrect(c, x + w * .07, y + w * (1.05 + i * .1), w * (i === 2 ? .5 : .86), w * .035, w * .02); c.fillStyle = Z.n3; c.fill(); }
}
function slotsScreen(c, x, y, w, h, pick = 0, btn = 1) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'Other Garage');
  rrect(c, x + w * .07, y + w * .26, w * .86, w * .16, w * .08); c.fillStyle = Z.pink; c.globalAlpha = btn; c.fill(); c.globalAlpha = 1;
  zText(c, 'Book a time', x + w * .5, y + w * .34, w * .065, Z.n0, 'center', 700);
  zText(c, 'Free slots', x + w * .07, y + w * .52, w * .05, Z.muted, 'left', 500);
  const days = ['Fri', 'Sat', 'Mon'], times = ['8:00', '9:00', '11:00', '14:00'];
  days.forEach((d, i) => { zText(c, d, x + w * (.2 + i * .3), y + w * .6, w * .048, Z.text, 'center', 600);
    times.forEach((tm, j) => { const sx = x + w * (.08 + i * .3), sy = y + w * (.65 + j * .12), on = d === 'Sat' && tm === '9:00' && pick > 0;
      rrect(c, sx, sy, w * .24, w * .09, w * .03); fillStroke(c, on ? Z.pink : Z.n2, 3, on ? Z.pink : Z.n4); zText(c, tm, sx + w * .12, sy + w * .047, w * .045, on ? Z.n0 : Z.text, 'center', 600); }); });
}

// ---------- ep. 3 props ----------
function zTitle(ctx, rows, y, k, size = 100) {
  // rows: [[text, colour], ...] centred, Geist Bold with a dark outline
  if (k <= 0 || window.NO_HOOK) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.min(1, k * 2);
  const s = .85 + .15 * backOut(Math.min(1, k)); ctx.translate(540, y); ctx.scale(s, s);
  rows.forEach(([str, col], i) => { ctx.font = `700 ${size}px Geist`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const dark = col === Z.ink || col === Z.n0; ctx.lineWidth = size * .16; ctx.strokeStyle = dark ? '#fff' : Z.n0; ctx.strokeText(str, 0, i * size * 1.1); ctx.fillStyle = col; ctx.fillText(str, 0, i * size * 1.1); });
  ctx.restore();
}
function browserCard(ctx, x, y, w, h, name, scr) {
  rrect(ctx, x, y, w, h, 28); fillStroke(ctx, Z.n2, 6, Z.n4);
  for (let i = 0; i < 3; i++) { circle(ctx, x + 40 + i * 30, y + 38, 9); ctx.fillStyle = Z.n4; ctx.fill(); }
  rrect(ctx, x + 140, y + 20, w - 180, 36, 18); ctx.fillStyle = Z.n1; ctx.fill(); zText(ctx, name, x + 165, y + 39, 22, Z.muted, 'left', 500);
  ctx.save(); rrect(ctx, x + 12, y + 74, w - 24, h - 86, 18); ctx.clip(); ctx.fillStyle = Z.n0; ctx.fillRect(x, y, w, h); if (scr) scr(ctx, x + 12, y + 74, w - 24, h - 86); ctx.restore();
}
function doorSign(ctx, x, y, s, flip, swing) {
  // hanging sign, flip 0 = OPEN, 1 = CLOSED (flips around its vertical axis)
  ctx.save(); ctx.translate(x, y); ctx.rotate(swing); line(ctx, -70 * s, -150 * s, 0, -230 * s, 5 * s, Z.n5); line(ctx, 70 * s, -150 * s, 0, -230 * s, 5 * s, Z.n5);
  circle(ctx, 0, -232 * s, 9 * s); ctx.fillStyle = Z.n5; ctx.fill();
  const sx = Math.cos(flip * Math.PI); ctx.scale(Math.max(.04, Math.abs(sx)), 1);
  const closed = flip > .5; rrect(ctx, -190 * s, -150 * s, 380 * s, 190 * s, 24 * s); fillStroke(ctx, closed ? Z.pink : Z.text, 8 * s, Z.n0);
  zText(ctx, closed ? 'CLOSED' : 'OPEN', 0, -78 * s, 74 * s, Z.n0, 'center', 700);
  if (closed) zText(ctx, 'from 16:00', 0, -10 * s, 34 * s, Z.n0, 'center', 600);
  ctx.restore();
}
function cityNight(ctx, t, lit) {
  ctx.fillStyle = Z.n0; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, '#16181B');
  circle(ctx, 930, 520, 50); ctx.fillStyle = Z.text; ctx.fill(); circle(ctx, 951, 503, 46); ctx.fillStyle = Z.n0; ctx.fill();
  const B = [[60, 640, 230, 760], [300, 520, 220, 880], [530, 700, 210, 700], [750, 580, 270, 820]];
  let k = 0; B.forEach(([x, y, w, h], bi) => { rrect(ctx, x, y, w, h + 200, 14); fillStroke(ctx, Z.n2, 6, Z.n4);
    for (let r = 0; r < Math.floor(h / 110); r++) for (let c = 0; c < 2; c++) { const wx = x + 30 + c * (w / 2), wy = y + 40 + r * 110, on = (k++ * 7 % 23) / 23 < lit;
      rrect(ctx, wx, wy, w / 2 - 60, 70, 8); ctx.fillStyle = on ? 'rgba(255,79,163,.85)' : Z.n3; ctx.fill();
      if (on) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(wx + (w / 2 - 60) / 2, wy + 35, 4, wx + (w / 2 - 60) / 2, wy + 35, 90); g.addColorStop(0, 'rgba(255,79,163,.35)'); g.addColorStop(1, 'rgba(255,79,163,0)'); ctx.fillStyle = g; ctx.fillRect(wx - 70, wy - 60, w / 2 + 80, 190); ctx.restore(); } } });
}
function chip(ctx, n, str, x, y, k, w = 250) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(x, y); const s = .8 + .2 * backOut(Math.min(1, k)); ctx.scale(s, s);
  const L = str.split('\n'); const h = 50 + L.length * 40;
  rrect(ctx, -w / 2, -h / 2, w, h, 26); fillStroke(ctx, Z.n2, 5, Z.pink);
  circle(ctx, -w / 2 + 40, 0, 26); ctx.fillStyle = Z.pink; ctx.fill(); zText(ctx, n, -w / 2 + 40, 2, 32, Z.n0, 'center', 700);
  L.forEach((s2, i) => zText(ctx, s2, -w / 2 + 82, (i - (L.length - 1) / 2) * 40, 32, Z.text, 'left', 600));
  ctx.restore();
}
function confirmScreen(c, x, y, w, h, k) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'Other Garage');
  const cx = x + w / 2, cy = y + h * .36, r = w * .17 * backOut(Math.min(1, k));
  circle(c, cx, cy, r); c.fillStyle = Z.pink; c.fill();
  c.beginPath(); c.moveTo(cx - r * .42, cy); c.lineTo(cx - r * .1, cy + r * .32); c.lineTo(cx + r * .45, cy - r * .32); c.lineWidth = r * .16; c.strokeStyle = Z.n0; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  zText(c, 'Booked', cx, y + h * .56, w * .09, Z.text, 'center', 700);
  zText(c, 'Saturday, 9:00', cx, y + h * .63, w * .06, Z.muted, 'center', 500);
  zText(c, 'Confirmation sent', cx, y + h * .72, w * .05, Z.muted, 'center', 500);
}
function notifBanner(c, x, y, w, k) {
  if (k <= 0) return; const by = y + lerp(-w * .3, w * .04, easeOut(Math.min(1, k)));
  rrect(c, x + w * .04, by, w * .92, w * .22, w * .05); fillStroke(c, Z.n3, 3, Z.n5);
  rrect(c, x + w * .08, by + w * .05, w * .12, w * .12, w * .03); c.fillStyle = Z.pink; c.fill();
  zText(c, 'Reminder: tomorrow 9:00', x + w * .25, by + w * .085, w * .05, Z.text, 'left', 600);
  zText(c, 'Other Garage · car service', x + w * .25, by + w * .15, w * .042, Z.muted, 'left', 500);
}
function noIcon(ctx, x, y, kind, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
  circle(ctx, 0, 0, 80); fillStroke(ctx, Z.n2, 6, Z.n5);
  if (kind === 'call') { ctx.save(); ctx.rotate(-.6); rrect(ctx, -18, -45, 36, 90, 16); fillStroke(ctx, Z.text, 5, Z.n0); ctx.restore(); }
  else if (kind === 'wait') { path(ctx, [[-30, -45], [30, -45], [0, 0]]); fillStroke(ctx, Z.text, 5, Z.n0); path(ctx, [[-30, 45], [30, 45], [0, 0]]); fillStroke(ctx, Z.text, 5, Z.n0); }
  line(ctx, -55, 55, 55, -55, 12, Z.pink); ctx.restore();
}
function lightOffice(ctx, cam, t) {
  lightRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  rrect(ctx, 130, 930, 820, 56, 14); fillStroke(ctx, '#D9D9DF', 8, Z.ink); line(ctx, 190, 986, 190, 1180, 14, Z.ink); line(ctx, 890, 986, 890, 1180, 14, Z.ink);
  rrect(ctx, 600, 760, 280, 180, 14); fillStroke(ctx, Z.n2, 8, Z.ink); rrect(ctx, 700, 940, 80, 14, 6); ctx.fillStyle = Z.ink; ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(250 + i * 40, 900 - i * 10); ctx.rotate(-.1 + i * .08); rrect(ctx, -70, -50, 140, 100, 6); fillStroke(ctx, '#fff', 5, Z.ink); ctx.restore(); }
}
