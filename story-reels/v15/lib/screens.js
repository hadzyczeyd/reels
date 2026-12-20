// screens.js: page painters for the phone screen (720 x 1500 canvas; the browser bar ends near y = 240).
// All mock-ups are generic illustrations (no real brand UI), labelled "Illustration" in the scenes.
function cText(c, s, x, y, font, col, maxW) { c.font = font; c.fillStyle = col; if (maxW) { let t = s; while (c.measureText(t).width > maxW && t.length > 3) t = t.slice(0, -2); if (t !== s) t = t.slice(0, -1) + '…'; c.fillText(t, x, y); } else c.fillText(s, x, y); }
function cWrap(c, s, x, y, lh, maxW, font, col) { c.font = font; c.fillStyle = col; let line = '', yy = y; s.split(' ').forEach((w) => { const tt = line ? line + ' ' + w : w; if (c.measureText(tt).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; } else line = tt; }); if (line) c.fillText(line, x, yy); return yy; }
const rr = (c, x, y, w, hh, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, hh, r); c.fill(); };
// link preview card. o: {img: 'ok'|'none'|'old', title, desc, dom, hl: 0..3 (which part is highlighted)}
function sCard(c, x, y, w, o) {
  const ih = Math.round(w / 1.91);
  rr(c, x, y, w, ih + 230, 22, '#fff'); c.save(); c.beginPath(); c.roundRect(x, y, w, ih + 230, 22); c.clip();
  if (o.img === 'ok') { const g = c.createLinearGradient(x, y, x + w, y + ih); g.addColorStop(0, RASP); g.addColorStop(1, BUT); c.fillStyle = g; c.fillRect(x, y, w, ih); c.fillStyle = CREAM; c.beginPath(); c.arc(x + w * .72, y + ih * .45, ih * .26, 0, 7); c.fill(); cText(c, 'Your Business', x + 34, y + ih - 40, "800 46px 'Inter Tight'", INK); }
  else { c.fillStyle = '#d9d4ce'; c.fillRect(x, y, w, ih); c.strokeStyle = '#a69e95'; c.lineWidth = 6; c.beginPath(); c.moveTo(x + w / 2 - 50, y + ih / 2 - 50); c.lineTo(x + w / 2 + 50, y + ih / 2 + 50); c.moveTo(x + w / 2 + 50, y + ih / 2 - 50); c.lineTo(x + w / 2 - 50, y + ih / 2 + 50); c.stroke(); }
  cText(c, o.title, x + 30, y + ih + 70, "800 38px 'Inter Tight'", INK, w - 60);
  cText(c, o.desc, x + 30, y + ih + 125, "500 28px 'Inter Tight'", '#6b6268', w - 60);
  cText(c, o.dom, x + 30, y + ih + 185, "600 26px 'Inter Tight'", '#8e858b', w - 60);
  c.restore();
  if (o.hl) { const box = [[x, y, w, ih], [x + 16, y + ih + 28, w - 32, 56], [x + 16, y + ih + 92, w - 32, 46]][o.hl - 1]; c.strokeStyle = RASP; c.lineWidth = 8; c.beginPath(); c.roundRect(...box, 14); c.stroke(); }
  return ih + 230;
}
function sComposer(c, W2, H2, o) {
  rr(c, 40, 280, W2 - 80, H2 - 360, 30, '#fff');
  c.fillStyle = EGG; c.beginPath(); c.arc(110, 360, 40, 0, 7); c.fill();
  cText(c, 'You', 170, 352, "800 32px 'Inter Tight'", INK); cText(c, 'Post to Anyone', 170, 392, "500 24px 'Inter Tight'", '#8e858b');
  cText(c, o.text || '', 80, 490, "600 34px 'Inter Tight'", '#2a6bd1', W2 - 160);
  if (o.card) sCard(c, 80, 560, W2 - 160, o.card);
  rr(c, W2 - 260, H2 - 180, 180, 70, 35, o.postOff ? '#d9d4ce' : '#2a6bd1'); cText(c, 'Post', W2 - 208, H2 - 133, "800 30px 'Inter Tight'", '#fff');
}
function sInspector(c, W2, H2, o) {
  cText(c, 'Post Inspector', 60, 330, "800 54px 'Inter Tight'", INK);
  rr(c, 60, 380, W2 - 120, 84, 16, '#fff'); cText(c, o.url || '', 84, 434, "600 30px 'Inter Tight'", INK, W2 - 300);
  rr(c, W2 - 230, 392, 150, 60, 12, RASP); cText(c, 'Inspect', W2 - 212, 432, "800 26px 'Inter Tight'", '#fff');
  if (o.p > 0) { c.globalAlpha = Math.min(1, o.p); sCard(c, 60, 520, W2 - 120, o.card); c.globalAlpha = 1; }
}
function sGoogle(c, W2, H2, o) {
  cText(c, 'Search', 60, 330, "800 50px 'Inter Tight'", INK);
  rr(c, 50, 370, W2 - 100, 90, 45, '#fff'); cText(c, o.q || '', 90, 428, "600 30px 'Inter Tight'", INK, W2 - 180);
  (o.res || []).forEach((r, i) => { const y = 540 + i * 230; if (o.n != null && i >= o.n) return;
    if (r.hl) rr(c, 40, y - 50, W2 - 80, 205, 20, 'rgba(207,56,109,.16)');
    cText(c, r.dom, 60, y, "600 26px 'Inter Tight'", r.hl ? RASPD : '#5f6368', W2 - 120);
    cText(c, r.title, 60, y + 52, "800 36px 'Inter Tight'", '#2a4fb8', W2 - 120);
    cWrap(c, r.desc || '', 60, y + 100, 34, W2 - 120, "500 26px 'Inter Tight'", '#6b6268'); });
}
function gauge(c, cx, cy, r, v, col, lw = 26) { c.lineWidth = lw; c.strokeStyle = '#e6dfd6'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke(); c.strokeStyle = col; c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + v * Math.PI * 2); c.stroke(); }
function sPSI(c, W2, H2, o) {
  cText(c, 'Speed report', 60, 330, "800 50px 'Inter Tight'", INK); cText(c, 'Mobile', 60, 380, "600 28px 'Inter Tight'", '#8e858b');
  const sc = Math.round(o.score * (o.p ?? 1)), col = sc < 50 ? '#d93025' : sc < 90 ? '#e8890c' : '#188038';
  c.globalAlpha = o.dimScore ? .3 : 1; gauge(c, W2 / 2, 560, 120, sc / 100, col); cText(c, String(sc), W2 / 2 - (sc > 9 ? 44 : 22), 590, "800 80px 'Inter Tight'", col); c.globalAlpha = 1;
  rr(c, 50, 760, W2 - 100, 300, 24, '#fff');
  if (o.hlLcp) { c.strokeStyle = RASP; c.lineWidth = 8; c.beginPath(); c.roundRect(50, 760, W2 - 100, 300, 24); c.stroke(); }
  cText(c, 'Largest Contentful Paint', 80, 830, "700 32px 'Inter Tight'", '#5f6368');
  const lc = o.lcp, lcol = lc <= 2.5 ? '#188038' : lc <= 4 ? '#e8890c' : '#d93025';
  cText(c, lc.toFixed(1) + ' s', 80, 960, "800 110px 'Inter Tight'", lcol);
  [['good', '≤ 2.5 s', '#188038'], ['poor', '> 4 s', '#d93025']].forEach(([a, b, cc], i) => { c.fillStyle = cc; c.beginPath(); c.arc(90 + i * 300, 1130, 14, 0, 7); c.fill(); cText(c, a + '  ' + b, 115 + i * 300, 1140, "700 28px 'Inter Tight'", INK); });
}
function sChat(c, W2, H2, o) {
  cText(c, o.title || 'Chat', 60, 330, "800 50px 'Inter Tight'", INK);
  let y = 400;
  (o.msgs || []).forEach((m) => {
    if (m.p != null && m.p <= 0) return;
    c.globalAlpha = m.p != null ? Math.min(1, m.p * 3) : 1;
    if (m.img) { rr(c, W2 - 400, y, 340, 220, 20, '#fff'); rr(c, W2 - 380, y + 20, 300, 70, 10, EGG); rr(c, W2 - 380, y + 110, 200, 20, 6, '#ddd'); rr(c, W2 - 380, y + 145, 150, 20, 6, '#ddd'); rr(c, W2 - 380, y + 180, 110, 26, 13, RASP); y += 250; }
    else { c.font = "600 30px 'Inter Tight'"; const txt = m.p != null && m.typed ? m.t.slice(0, Math.round(m.t.length * Math.min(1, m.p))) : m.t;
      const lines = []; let line = ''; txt.split(' ').forEach((w) => { const tt = line ? line + ' ' + w : w; if (c.measureText(tt).width > W2 - 240 && line) { lines.push(line); line = w; } else line = tt; }); if (line) lines.push(line);
      const bw = Math.min(W2 - 160, Math.max(...lines.map((l) => c.measureText(l).width)) + 60), bh = lines.length * 42 + 40, bx = m.me ? W2 - 60 - bw : 60;
      rr(c, bx, y, bw, bh, 26, m.me ? RASP : '#fff'); lines.forEach((l, i) => cText(c, l, bx + 30, y + 52 + i * 42, "600 30px 'Inter Tight'", m.me ? '#fff' : INK)); y += bh + 24; }
    c.globalAlpha = 1;
  });
  if (o.typing) { rr(c, 60, y, 140, 70, 35, '#fff'); for (let i = 0; i < 3; i++) { c.fillStyle = '#9a9196'; c.beginPath(); c.arc(100 + i * 30, y + 35 + Math.sin(o.typing * 9 + i) * 6, 9, 0, 7); c.fill(); } }
}
function s404(c, W2, H2, o) {
  if (!o.good) { cText(c, '404', 60, 520, "800 200px 'Inter Tight'", '#cfc8c0'); cText(c, 'Not Found', 60, 640, "800 60px 'Inter Tight'", INK); cText(c, 'The requested URL was not found', 60, 710, "500 28px 'Inter Tight'", '#8e858b'); cText(c, 'on this server.', 60, 750, "500 28px 'Inter Tight'", '#8e858b'); return; }
  const k = o.p ?? 1;
  cText(c, 'Sorry, that page', 60, 380, "800 56px 'Inter Tight'", INK); cText(c, 'moved or never existed.', 60, 446, "800 56px 'Inter Tight'", INK);
  ['Services', 'Prices', 'About us'].forEach((s, i) => { if (k > .3 + i * .15) { rr(c, 60, 520 + i * 120, W2 - 120, 96, 20, '#fff'); cText(c, s + '  →', 90, 582 + i * 120, "700 36px 'Inter Tight'", INK); } });
  if (k > .8) { rr(c, 60, 920, W2 - 120, 110, 55, RASP); cText(c, 'Call or message us', 110, 990, "800 36px 'Inter Tight'", '#fff'); }
}
function sList(c, W2, H2, o) {   // generic AI-answer list: o.items [{t, you}]
  cText(c, o.title || 'Answer', 60, 330, "800 50px 'Inter Tight'", INK);
  rr(c, 50, 370, W2 - 100, 100, 26, RASP); cText(c, o.q || '', 80, 432, "600 30px 'Inter Tight'", '#fff', W2 - 160);
  (o.items || []).forEach((it, i) => { if (o.n != null && i >= o.n) return; const y = 520 + i * 150;
    rr(c, 50, y, W2 - 100, 125, 20, it.you ? 'rgba(207,56,109,.18)' : '#fff');
    cText(c, (i + 1) + '.', 80, y + 78, "800 44px 'Inter Tight'", it.you ? RASPD : '#b5aca4'); cText(c, it.t, 150, y + 76, "700 36px 'Inter Tight'", it.you ? RASPD : INK, W2 - 260); });
}
