// motion.js: aggressive motion for v15. Keyframed poses for pictures and the 3D phone, throws, slams, swings,
// punches on spoken words, fly-outs and camera shake. All pure functions of t.
// keyframes: [[t, {k: v, ...}], ...] -> values at t, eased with smootherstep (or back-overshoot when key has o:1)
function keys(t, K) {
  if (t <= K[0][0]) return Object.assign({}, K[0][1]);
  for (let i = 0; i < K.length - 1; i++) {
    const [a, A] = K[i], [b, B] = K[i + 1];
    if (t < b) { const u = (t - a) / (b - a), e = B.o ? back(u) : esm(u), r = {}; for (const k in B) if (k !== 'o') r[k] = lerp(A[k] ?? B[k], B[k], e); for (const k in A) if (!(k in r) && k !== 'o') r[k] = A[k]; return r; }
  }
  return Object.assign({}, K[K.length - 1][1]);
}
const MO = () => window.MOTION ?? 1;
const punchAt = (t, ts, amt = .12, w = 10) => ts.reduce((s, p) => s + (t >= p ? amt * MO() * Math.exp(-(t - p) * w) * Math.cos((t - p) * 16) : 0), 0);
// picture with keyframed motion. k: keyframes of {x,y,s,r,ry,o(pacity)} offsets; plus swing/bob/spin/punch
function pic(S, z, src, x, y, w, m = {}) {
  const wrap = h('div', `position:absolute;left:${x - w / 2}px;top:0;width:${w}px;transform-origin:50% 100%;will-change:transform`);
  const el = h('img', 'display:block;width:100%'); el.src = src[0] === '@' ? IMG15 + src.slice(1) : (m.raw ? '' : IMG) + src; wrap.appendChild(el);
  el.onload = () => { wrap.style.top = (y - el.naturalHeight * w / el.naturalWidth) + 'px'; };
  const d = m.duo === false ? '' : `url(#d-${m.duo || (S.bgName === 'butter' ? 'ink' : 'cream')}) `;
  el.style.filter = d + (m.shadow === false ? '' : `drop-shadow(${m.shx ?? 20}px ${m.sh ?? 28}px 0 ${S.dark ? 'rgba(20,10,20,.55)' : 'rgba(57,34,56,.24)'})`);
  if (m.frame) el.style.cssText += `;border:${m.frame}px solid ${CREAM};box-shadow:0 30px 60px rgba(26,15,25,.35)`;
  add(S, z, wrap, (t) => {
    const K = m.k ? keys(t, m.k) : {}; const lt = t - S.t0;
    const sw = m.swing ? Math.sin(lt * m.swing[1] * 6.283) * m.swing[0] * MO() : 0;
    const bob = m.bob ? Math.sin(lt * m.bob[1] * 6.283) * m.bob[0] * MO() : 0;
    const p = m.punch ? punchAt(t, m.punch, m.pamt || .12) : 0;
    const ry = (K.ry || 0) + (m.tilt ? Math.sin(lt * m.tilt[1] * 6.283) * m.tilt[0] * MO() : 0);
    wrap.style.opacity = K.op ?? 1;
    wrap.style.transform = `translate(${K.x || 0}px,${(K.y || 0) + bob}px) perspective(1200px) rotateY(${ry}deg) rotate(${(K.r || 0) + sw + (m.spin ? lt * m.spin : 0)}deg) scale(${(K.s ?? 1) * (1 + p)})`;
  });
  if (m.sfx) m.sfx.forEach(([tt, k, db, r]) => cue(tt, k, db ?? -14, r ?? 1));
  return wrap;
}
// presets for keyframes (relative to an entry time a and an exit time b)
const THROW = (a, dx = -900, r = -40, b) => [[a, { x: dx * (.5 + .5 * MO()), y: -200 * MO(), r: r * MO(), s: 1 - .3 * MO(), op: 1 }], [a + .55, { x: 0, y: 0, r: 0, s: 1, o: 1 }], ...(b ? [[b - .35, { x: 0, y: 0, r: 0, s: 1 }], [b, { x: -dx * .9, y: -300, r: -r, s: .8 }]] : [])];
const DROP = (a, b) => [[a, { y: -1500, r: 14 * MO(), s: 1 }], [a + .5, { y: 0, r: 0, s: 1, o: 1 }], ...(b ? [[b - .3, { y: 0 }], [b, { y: 1600, r: -10 }]] : [])];
const SLAM = (a) => [[a, { s: 2.4, op: 0 }], [a + .12, { s: 2.2, op: 1 }], [a + .42, { s: 1, o: 1 }]];
const SPININ = (a) => [[a, { s: 0, r: -200 * MO(), ry: 80 * MO() }], [a + .7, { s: 1, r: 0, ry: 0, o: 1 }]];
// 3D phone with keyframed pose {ry,rx,rz,s,dy,ex} and keyframed screen offset {x,y}; punches scale on times
function phoneK(S, z, x, y, w, o) {
  const ph = w * 7.5 / 3.6, PH = Math.round(ph / .71), CW = Math.round(PH * .8);
  const wrap = phone3D(S, z, x, y + (PH - ph) / 2, CW, PH, {
    screen: (c, W2, H2, t) => { const st = o.state(t); scrBrowser(c, W2, H2, (st.url || '').replace('&nbsp;', ''), st.page, st.caret && Math.floor(t * 3) % 2 === 0); },
    pose: (t) => { const P = keys(t, o.pose); const p = o.punch ? punchAt(t, o.punch, .1) : 0; return { ry: P.ry || 0, rx: P.rx || 0, rz: P.rz || 0, ex: P.ex || 0, s: (P.s ?? 1) * (1 + p), dy: P.dy || 0 }; },
    labels: o.labels,
  });
  if (o.move) S.upd.push((t) => { const M = keys(t, o.move); wrap.style.transform = `translate(${M.x || 0}px,${M.y || 0}px) rotate(${M.r || 0}deg)`; });
  return wrap;
}
// camera shake impulses: shake(S, [[t, strength], ...])
function shake(S, list) { list = list.map(([a, b]) => [a, b * MO()]); S.shakes = (S.shakes || []).concat(list); list.forEach(([tt, st]) => cue(tt, st > 14 ? 'hit' : 'thud', st > 14 ? -12 : -15, 1)); }
// stamp: a slammed rotated label box (Japanese hanko feel, Latin text)
function stamp(S, z, x, y, txt, at, o = {}) {
  const col = o.color || accent(S);
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;padding:14px 22px;border:5px solid ${col};color:${col};font:800 ${o.size || 46}px/1 'Inter Tight';letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;border-radius:${o.round ? 999 : 6}px;mix-blend-mode:${S.dark ? 'normal' : 'multiply'}`, txt);
  add(S, z, el, (t) => { const u = clamp((t - at) / .22); el.style.opacity = t < at ? 0 : 1; el.style.transform = `rotate(${o.rot ?? -8}deg) scale(${lerp(1 + 1.6 * MO(), 1, eo(u))})`; });
  cue(at + .18, 'punch', -14, 1.1);
  return el;
}
// v15 end card: keyword slams in on a raspberry sun, the promise line follows, Krea object thrown in
function endCard15(t0, iC, iK, iA, iB, word, o = {}) {
  const S = scene(t0, DUR, { bg: o.bg || 'cream', tin: { type: 'iris', d: .7, x: 540, y: 1100 }, cam: { s0: 1.0, s1: 1.12, ry0: -4, ry1: 3 } });
  hairGrid(S, .02);
  circle(S, .18, 540, 1120, 420, { at: t0 - .2, riso: true, off: [18, 14] });
  dottedRing(S, .3, 540, 1120, 520, { spin: 14 });
  bigWord(S, .05, 'comment', 1560, { x0: 120, x1: -760, size: 420 });
  halftone(S, .25, 80, 1520, 380, 300, { color: EGG, cell: 18, op: .7, at: t0 + .3 });
  if (o.img) pic(S, .72, o.img, o.ix || 760, o.iy || 1640, o.iw || 380, { k: THROW(WT(iA), 900, 40), swing: [4, .6], duo: o.duo });
  pic(S, .66, 'envelope.png', 300, 1640, 420, { k: THROW(WT(iA) + .15, -900, -30), bob: [10, .8] });
  label(S, .1, 110, 60, 'z-one.dev', { size: 22, wt: 800, upper: false, ls: .01 }); label(S, .1, 110, 92, o.tag || 'websites that get found', { size: 15 });
  vlabel(S, .2, 990, 360, o.vl || 'Free · reply within a day', { size: 15 });
  regMark(S, .12, 70, 70); regMark(S, .12, 1010, 1850);
  const sw = WT(iA) - .1;
  kinetic(S, .32, 70, 760, [{ a: iC, b: iC, size: 90, wt: 300 }, { a: iK, b: iK, size: Math.min(300, 1500 / word.length), wt: 800, mt: -20, upper: true, txt: [word] }], { align: 'center', width: 940, color: CREAM, to: sw, slam: true });
  kinetic(S, .32, 70, 520, [{ a: iC, b: iK, size: 64, wt: 300, keep: true, txt: ['comment', word], pink: [1] }, { a: iA, b: iB, size: 92, wt: 800, mt: 0, keep: true }], { align: 'center', width: 940, from: sw });
  shake(S, [[WT(iK), 18]]);
  cue(WT(iK), 'drama', -13);
  return S;
}
// browser window with a real screenshot inside; srcs: [[t, '@path'], ...] swaps the picture on time (crossfade)
function winShot(S, z, x, y, w, o) {
  const dark = o.dark ?? false;
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;border-radius:18px;overflow:hidden;background:${dark ? '#1b1218' : '#fff'};box-shadow:20px 26px 0 ${S.dark ? 'rgba(20,10,20,.5)' : 'rgba(57,34,56,.2)'}`);
  const bar = h('div', `height:46px;display:flex;align-items:center;gap:9px;padding:0 18px;background:${dark ? '#2a1d27' : '#ece6de'};font:600 17px/1 'Inter Tight';color:${dark ? '#bba' : '#6b6268'}`,
    `<i style="width:11px;height:11px;border-radius:50%;background:#c9bfb5"></i><i style="width:11px;height:11px;border-radius:50%;background:#c9bfb5"></i><i style="width:11px;height:11px;border-radius:50%;background:#c9bfb5"></i><span style="margin-left:14px;padding:6px 14px;border-radius:14px;background:${dark ? '#1b1218' : '#fff'}">${o.url || ''}</span>`);
  const body = h('div', 'position:relative');
  const imgs = (o.srcs || [[0, o.src]]).map(([t, src], i) => { const im = h('img', `display:block;width:100%;${i ? 'position:absolute;left:0;top:0;' : ''}`); im.src = src[0] === '@' ? IMG15 + src.slice(1) : IMG + src; body.appendChild(im); return [t, im]; });
  el.append(bar, body);
  add(S, z, el, (t) => {
    imgs.forEach(([ts, im], i) => { if (i) im.style.opacity = clamp((t - ts) / .25); });
    const K = o.k ? keys(t, o.k) : {};
    el.style.opacity = K.op ?? 1;
    el.style.transform = `translate(${K.x || 0}px,${K.y || 0}px) perspective(1400px) rotateY(${(K.ry || 0) + (o.tilt ? Math.sin((t - S.t0) * o.tilt[1] * 6.283) * o.tilt[0] * MO() : 0)}deg) rotate(${K.r || 0}deg) scale(${(K.s ?? 1) * (1 + (o.punch ? punchAt(t, o.punch, .05) : 0))})`;
  });
  imgs.slice(1).forEach(([ts]) => cue(ts, 'tap', -16, 1));
  return el;
}
