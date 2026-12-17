// parts.js: shared poster parts (3D phone with browser, UI cards, leader lines)
// 3D phone (breakdown model) with a live browser on its screen; w = phone width in px, y = where its bottom edge sits
function phone(S, z, x, y, w, o) {
  const ph = w * 7.5 / 3.6, PH = Math.round(ph / .71), CW = Math.round(PH * .8);
  return phone3D(S, z, x, y + (PH - ph) / 2, CW, PH, {
    screen: (c, W2, H2, t) => { const st = o.state(t); scrBrowser(c, W2, H2, st.url.replace('&nbsp;', ''), st.page, st.caret && Math.floor(t * 3) % 2 === 0); },
    pose: (t) => { const u = (t - S.t0) / (S.t1 - S.t0); return { ry: lerp(o.ry0, o.ry1, eio(u)), rx: -(o.rx || 6), rz: -(o.rz || 0), ex: o.ex ? o.ex(t) : 0 }; },
    labels: o.labels,
  });
}
// small UI card with a thin leader line (for the DNS / redirect diagram)
function card(S, z, x, y, w, title, rows, at, o = {}) {
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${o.bg || '#fff'};color:#0b0b0c;border-radius:18px;padding:22px 26px;font-family:'Inter Tight';box-shadow:0 30px 60px rgba(0,0,0,.35)`,
    `<div style="font:600 17px/1 'Inter Tight';letter-spacing:.12em;color:#888;text-transform:uppercase">${title}</div>` +
    rows.map((r) => `<div style="display:flex;gap:18px;margin-top:16px;font:800 30px/1 'Inter Tight';letter-spacing:-.02em;white-space:nowrap">${r.map((c, i) => `<span style="${i === 0 ? 'color:' + PINK : ''}">${c}</span>`).join('')}</div>`).join(''));
  add(S, z, el, (t) => { const u = back((t - at) / .5); el.style.opacity = clamp((t - at) / .12); el.style.transform = `translateY(${(1 - Math.min(1, u)) * 60}px) scale(${.85 + .15 * u}) rotate(${o.rot || 0}deg)`; });
  cue(at, 'pop', -13, o.pitch || 1.1);
  return el;
}
function leader(S, z, x1, y1, x2, y2, at, o = {}) {   // thin line that draws itself, with a dot at the end
  const len = Math.hypot(x2 - x1, y2 - y1), c = o.color || (S.dark ? '#fff' : '#111');
  const el = h('div', 'position:absolute;left:0;top:0', `<svg width="1080" height="1920" style="overflow:visible"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2" stroke-dasharray="${len}" stroke-dashoffset="${len}"/><circle cx="${x2}" cy="${y2}" r="7" fill="${c}" opacity="0"/></svg>`);
  const ln = el.querySelector('line'), dot = el.querySelector('circle');
  add(S, z, el, (t) => { const u = eo((t - at) / .35); ln.setAttribute('stroke-dashoffset', len * (1 - u)); dot.setAttribute('opacity', u > .95 ? 1 : 0); });
  return el;
}
const typed = (str, a, b, t) => str.slice(0, Math.round(clamp((t - a) / (b - a)) * str.length));


// code / file card: monospace lines that appear and light up in pink on their times. lines: [{t, at, hl, pink, err}]
function codeCard(S, z, x, y, w, title, lines, o = {}) {
  const dark = o.dark ?? true, fg = dark ? '#f2f2f2' : '#111';
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${dark ? '#121212' : '#fff'};border-radius:22px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,.45);${o.css || ''}`);
  const bar = h('div', `height:54px;display:flex;align-items:center;gap:10px;padding:0 22px;background:${dark ? '#1d1d1d' : '#eee'};font:600 19px/1 'Inter Tight';letter-spacing:.06em;color:${dark ? '#aaa' : '#666'}`,
    `<i style="width:13px;height:13px;border-radius:50%;background:#555"></i><i style="width:13px;height:13px;border-radius:50%;background:#555"></i><i style="width:13px;height:13px;border-radius:50%;background:#555"></i><span style="margin-left:12px">${title}</span>`);
  const body = h('div', `padding:20px 26px 26px;font:600 ${o.fs || 28}px/1.55 JB;color:${fg};white-space:pre`);
  const rows = lines.map((L) => { const r = h('div', `border-radius:8px;padding:0 10px;margin:0 -10px;${L.err ? 'color:#ff5a6a;background:rgba(255,60,80,.12)' : L.warn ? 'color:#f2c14e;background:rgba(242,193,78,.1)' : ''}`, L.t); body.appendChild(r); return r; });
  el.append(bar, body);
  add(S, z, el, (t) => {
    const a = o.at ?? S.t0, u = back((t - a) / .5);
    el.style.opacity = clamp((t - a) / .15); el.style.transform = `translateY(${(1 - Math.min(1, u)) * 80}px) rotate(${o.rot || 0}deg)`;
    rows.forEach((r, i) => { const L = lines[i]; r.style.opacity = L.at == null || t >= L.at ? 1 : 0; const on = L.hl != null && t >= L.hl && (L.hlEnd == null || t < L.hlEnd);
      if (!L.err && !L.warn) { r.style.background = on ? PINK : 'transparent'; r.style.color = on ? '#fff' : fg; } });
  });
  lines.forEach((L) => { if (L.at != null && L.at > S.t0) cue(L.at, 'type1', -15, 1.1); if (L.hl != null) cue(L.hl, 'tick3', -13, 1); });
  cue(o.at ?? S.t0, 'pop', -13, 1);
  return el;
}
// quick black "N seconds" poster between hook and body
function quickSecs(t0, t1, iA, iB, big, o = {}) {
  const S = scene(t0, t1, { dark: true, flash: true, cam: { s0: 1.05, s1: 1.18, r0: -1.5, r1: 1 }, out: { d: .18, s: 1.6, blur: 14 } });
  bigWord(S, .05, big, 1330, { x0: -60, x1: -380, size: 640, color: '#1d1d1d' });
  circle(S, .3, 540, 1080, 330, { fill: 'none', stroke: 'rgba(255,255,255,.3)', sw: 2, instant: true });
  dottedRing(S, .35, 540, 1080, 410, { color: '#fff', spin: -30 });
  circle(S, .5, 540, 1080, 150, { at: t0 + .05 });
  if (o.img) img(S, .7, o.img, 540, 1330, o.w || 520, { pop: .8, inAt: t0, inDur: .3, rot: o.rot || 0 });
  else star(S, .7, 540, 1080, 90, { at: t0 + .1, color: '#fff', sw: 7 });
  label(S, .2, 70, 1800, o.l1 || 'timer', { size: 16 }); label(S, .2, 820, 1800, o.l2 || 'no tools needed', { size: 16 });
  glitch(S, .9, 200, 500, 680, 900, { bursts: [[t0, t0 + .2], [t1 - .3, t1]] });
  kinetic(S, .3, 70, 330, [{ a: iA, b: iA, size: 80, wt: 300 }, { a: iB, b: iB, size: 190, wt: 800, mt: -10 }], { align: 'center', width: 940 });
  cue(t0 + .05, 'clock', -12); cue(t1 - .15, 'woosh', -14, 1.1);
  return S;
}
// end card: "comment KEYWORD" over a pink disc, then the promise line, envelope flies in
function endCard(t0, iC, iK, iA, iB, word, o = {}) {
  const S = scene(t0, DUR, { flash: true, cam: { s0: 1.0, s1: 1.1 } });
  circle(S, .2, 540, 1120, 420, { at: t0 });
  dottedRing(S, .3, 540, 1120, 520, { color: '#111', spin: 12 });
  bigWord(S, .05, 'comment', 1540, { x0: 100, x1: -700, size: 420 });
  img(S, .65, 'envelope.png', 560, 1560, 600, { inAt: WT(iA) + .15, inDur: .45, rise: 160, rot: -6, drift: [6, 0, 2] });
  label(S, .1, 70, 70, 'z-one.dev', { size: 22, wt: 800, upper: false }); label(S, .1, 70, 100, o.tag || 'websites that get found', { size: 15 });
  badge(S, .15, 950, 60, o.n || '01');
  barcode(S, .4, 70, 1760, 240, 40, 21 + word.length);
  const sw = WT(iA) - .1;
  kinetic(S, .3, 70, 740, [{ a: iC, b: iC, size: 90, wt: 300 }, { a: iK, b: iK, size: Math.min(300, 1500 / word.length), wt: 800, mt: -20, upper: true, txt: [word] }], { align: 'center', width: 940, color: '#fff', shadow: true, to: sw });
  kinetic(S, .3, 70, 560, [{ a: iC, b: iK, size: 64, wt: 300, keep: true, txt: ['comment', word] }, { a: iA, b: iB, size: 96, wt: 800, mt: 0 }], { align: 'center', width: 940, from: sw });
  cue(WT(iK), 'drama', -12); cue(WT(iA) + .15, 'woosh', -14);
  return S;
}
