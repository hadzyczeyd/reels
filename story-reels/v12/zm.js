// zm.js · "Z-One Motion" (v12): one continuous camera over a world, a pink ball that carries every transition,
// kinetic type, real screens. seek(t) page, 1080x1920, rendered with silent-reels/render.mjs (motion blur).
// Palette: black / white + one pink accent.
const C = { ink: '#0B0B0C', ink2: '#161618', paper: '#F4F4F2', paper2: '#E6E6E3', pink: '#FF3D8B', grey: '#8C8C91', mid: '#5B5B60' };
const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eout = x => 1 - Math.pow(1 - clamp(x), 3), ein = x => Math.pow(clamp(x), 3);
const expo = x => (x = clamp(x), x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
const expoIO = x => (x = clamp(x), x === 0 ? 0 : x === 1 ? 1 : x < .5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2);
function spring(t, w = 16, z = .55) { if (t <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); }
const stage = document.getElementById('stage');
function el(css, html = '', parent = stage, cls = '') { const d = document.createElement('div'); if (cls) d.className = cls; d.style.position = 'absolute'; Object.assign(d.style, css); d.innerHTML = html; parent.appendChild(d); return d; }
const ZMARK = (s = 60, col = C.pink) => `<svg width="${s}" height="${s * 622 / 649}" viewBox="175 188 649 622" style="display:block"><polygon fill="${col}" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="${col}" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>`;
const UPD = [];                     // per-frame updaters: f(t)
const CUES = [];                    // sound cues (t, key, dB, pitch, pan, trim) collected while building
const cue = (t, k, db = -16, p = 1, pan = 0, trim = null) => CUES.push([+t.toFixed(3), k, db, p, pan, trim]);

// ---------- background, world, camera ----------
const bg = el({ left: 0, top: 0, width: W + 'px', height: H + 'px', zIndex: 0 });
const world = el({ left: 0, top: 0, width: '1px', height: '1px', zIndex: 5, transformOrigin: '0 0' });
const grid = el({ left: '-6000px', top: '-6000px', width: '14000px', height: '16000px', zIndex: 0, pointerEvents: 'none' }, '', world);
const BGS = [];                     // [{t, color}] background colour from time t (switched under a wipe)
function bgAt(t) { let c = BGS[0].color; for (const b of BGS) if (t >= b.t) c = b.color; return c; }
function setGrid(t) {
  const dark = bgAt(t) === C.ink, col = dark ? 'rgba(255,255,255,.11)' : 'rgba(0,0,0,.10)';
  grid.style.backgroundImage = `radial-gradient(circle, ${col} 2.2px, transparent 2.6px)`;
  grid.style.backgroundSize = '72px 72px';
}
const CAM = [];                     // keys {t0, t1, x, y, z, r, e}
function camAt(t) {
  let c = { x: 540, y: 960, z: 1, r: 0 };
  for (const k of CAM) {
    if (t <= k.t0) break;
    const e = (k.e || expoIO)(seg(t, k.t0, k.t1)), n = { ...c };
    for (const p of ['x', 'y', 'z', 'r']) if (k[p] !== undefined) n[p] = lerp(c[p], k[p], e);
    c = n;
  }
  // never static: slow breathing push and drift
  return { ...c, z: c.z * (1 + .012 * Math.sin(t * .9)), x: c.x + 6 * Math.sin(t * .7), y: c.y + 5 * Math.cos(t * .6) };
}
function cam(t0, t1, k, e) { CAM.push({ t0, t1, ...k, e }); if (t1 - t0 > .3) cue(t0, 'swish', -24, 1 + (CAM.length % 3) * .05, (CAM.length % 2 ? .25 : -.25)); }
let CUR = { x: 540, y: 960, z: 1, r: 0 };
function toScreen(wx, wy) {
  const c = CUR, cs = Math.cos(c.r), sn = Math.sin(c.r), dx = wx - c.x, dy = wy - c.y;
  return [540 + c.z * (cs * dx - sn * dy), 960 + c.z * (sn * dx + cs * dy)];
}
function applyCam(t) {
  CUR = camAt(t);
  world.style.transform = `translate(540px,960px) scale(${CUR.z}) rotate(${CUR.r}rad) translate(${-CUR.x}px,${-CUR.y}px)`;
}

// ---------- kinetic type ----------
// kt(parent, '6 *sati.*', {x,y,size,...}) ; *pink*  ~strike~  _squiggle_  |  line break
// times: array of per-word start times (VO sync) or {t, step}
function kt(parent, src, o = {}) {
  const box = el({ left: (o.x ?? 0) + 'px', top: (o.y ?? 0) + 'px', width: (o.w ?? 1080) + 'px', textAlign: o.align || 'center', zIndex: o.z || 20,
    fontFamily: o.font || 'Archivo', fontWeight: o.weight || 800, fontSize: (o.size || 96) + 'px', lineHeight: o.lh || 1.0,
    letterSpacing: o.ls || '-0.02em', color: o.color || C.ink, whiteSpace: 'normal' }, '', parent);
  const words = [];
  src.split('|').forEach((line, li) => {
    if (li) box.appendChild(document.createElement('br'));
    line.trim().split(/\s+/).forEach(tok => {
      let kind = '', txt = tok;
      const m = tok.match(/^([*~_])(.+)\1([.,!?:]*)$/);
      if (m) { kind = m[1]; txt = m[2] + m[3]; }
      const s = document.createElement('span');
      s.style.cssText = 'display:inline-block;position:relative;white-space:pre;will-change:transform,filter,opacity';
      s.textContent = txt.replace(/\+/g, ' ');
      if (kind === '*') s.style.color = o.accent || C.pink;
      box.appendChild(s); box.appendChild(document.createTextNode(' '));
      let deco = null;
      if (kind === '~') { deco = document.createElement('i'); deco.style.cssText = `position:absolute;left:-4%;top:52%;height:.09em;width:108%;background:${C.pink};transform-origin:0 50%;transform:scaleX(0)`; s.appendChild(deco); }
      if (kind === '_') { deco = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); deco.setAttribute('viewBox', '0 0 200 20'); deco.setAttribute('preserveAspectRatio', 'none');
        deco.style.cssText = 'position:absolute;left:0;bottom:-.18em;width:100%;height:.22em;overflow:visible';
        deco.innerHTML = `<path d="M2 12 Q 14 2 26 12 T 50 12 T 74 12 T 98 12 T 122 12 T 146 12 T 170 12 T 198 12" fill="none" stroke="${C.pink}" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`; s.appendChild(deco); }
      words.push({ s, kind, deco });
    });
  });
  const T = Array.isArray(o.times) ? o.times : words.map((_, i) => (o.t ?? 0) + i * (o.step ?? .09));
  const mode = o.mode || 'rise', out = o.out ?? 1e9, outMode = o.outMode || 'up';
  words.forEach((w, i) => { if (!o.silent) cue(T[i], i % 2 ? 'tick2' : 'tick1', o.db ?? -17, 1 + (i % 4) * .05, i % 2 ? .2 : -.2); if (w.kind === '~') cue(T[i] + .35, 'swipe', -18, 1.1); if (w.kind === '_') cue(T[i] + .3, 'swish', -22, 1.4); });
  if (o.pop !== undefined) cue(T[o.pop], 'thud', -15);
  const upd = t => {
    box.style.display = (t < T[0] - .05 || t > out + .5) ? 'none' : '';
    if (box.style.display) return;
    words.forEach((w, i) => {
      const a = t - T[i];
      let op = 0, y = 0, bl = 0, sc = 1, wd = o.wdth || 100;
      if (a > 0) {
        if (mode === 'rise') { const k = spring(a, 15, .6); op = clamp(a / .14); y = (1 - k) * .55; bl = (1 - clamp(a / .22)) * 14; sc = .86 + .14 * k; }
        else if (mode === 'pop') { const k = spring(a, 19, .42); op = clamp(a / .06); sc = k; }
        else if (mode === 'wdth') { const k = spring(a, 9, .45); op = clamp(a / .1); wd = lerp(62, o.wdth || 100, k); bl = (1 - clamp(a / .2)) * 10; }
        else if (mode === 'drop') { const k = spring(a, 14, .5); op = clamp(a / .1); y = -(1 - k) * 1.2; }
        else if (mode === 'cut') { op = 1; }
      }
      const b = t - out;
      if (b > 0) { const k = ein(clamp(b / .28)); op *= 1 - k; if (outMode === 'up') { y -= k * .5; bl += k * 12; } else if (outMode === 'scale') sc *= 1 + k * .6; }
      w.s.style.opacity = op; w.s.style.transform = `translateY(${y}em) scale(${sc})`;
      w.s.style.filter = bl > .3 ? `blur(${bl}px)` : 'none';
      w.s.style.fontVariationSettings = `'wdth' ${wd}`;
      if (w.kind === '~' && w.deco) w.deco.style.transform = `scaleX(${eout(seg(a, .3, .6))})`;
      if (w.kind === '_' && w.deco) w.deco.querySelector('path').setAttribute('stroke-dashoffset', 1 - eio(seg(a, .25, .75)));
    });
  };
  UPD.push(upd);
  return { box, words, T };
}

// ---------- the ball ----------
// keys: {t, at: el | [sx,sy] | fn(t)->[sx,sy], hop (px), squash} ; ball travels from previous key to this key, landing at key.t
const ball = el({ left: 0, top: 0, width: '44px', height: '44px', borderRadius: '50%', background: C.pink, zIndex: 40, boxShadow: '0 10px 24px rgba(255,61,139,.35)' });
const BALL = [];
const BR = 22;
function ballKey(t, at, o = {}) { BALL.push({ t, at, ...o }); if (!o.silent) cue(t, o.snd || 'tap', o.db ?? -15, 1 + (BALL.length % 5) * .06, 0); }
function resolve(at, t) {
  if (typeof at === 'function') return at(t);
  if (Array.isArray(at)) return at;
  const r = at.getBoundingClientRect(), off = at.dataset && at.dataset.ballOff ? +at.dataset.ballOff : 10;
  return [r.left + r.width * (at.dataset && at.dataset.bx ? +at.dataset.bx : .5), r.top - BR - off];
}
function ballAt(t) {
  if (!BALL.length || t < BALL[0].t - (BALL[0].fly ?? .01)) return null;
  let i = BALL.findIndex(k => k.t > t);
  if (i === -1) { const k = BALL[BALL.length - 1]; if (k.hideAfter !== undefined && t > k.hideAfter) return null; return { p: resolve(k.at, t), sq: 1, s: k.scale ?? 1 }; }
  if (i === 0) return { p: resolve(BALL[0].at, t), sq: 1, s: BALL[0].scale ?? 1 };
  const a = BALL[i - 1], b = BALL[i], dur = Math.min(b.fly ?? .42, b.t - a.t), t0 = b.t - dur;
  if (a.hideAfter !== undefined && t > a.hideAfter && t < t0) return null;
  if (t < t0) { const p = resolve(a.at, t); const since = t - a.t, sq = 1 - .28 * Math.exp(-since * 14) * Math.cos(since * 40); return { p, sq, s: a.scale ?? 1 }; }
  const k = (t - t0) / dur, e = eio(k), p0 = resolve(a.at, t), p1 = resolve(b.at, t);
  const dist = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), hop = b.hop ?? Math.min(420, 90 + dist * .35);
  return { p: [lerp(p0[0], p1[0], e), lerp(p0[1], p1[1], e) - Math.sin(Math.PI * k) * hop], sq: 1 + .22 * Math.sin(Math.PI * k), s: lerp(a.scale ?? 1, b.scale ?? 1, e) };
}
// ---------- wipes: pink circle, then the new background circle, from the ball ----------
const wipeA = el({ left: 0, top: 0, width: '10px', height: '10px', borderRadius: '50%', background: C.pink, zIndex: 45, display: 'none' });
const wipeB = el({ left: 0, top: 0, width: '10px', height: '10px', borderRadius: '50%', zIndex: 46, display: 'none' });
const WIPES = [];
function wipe(t, color, d = .55) { WIPES.push({ t, color, d }); BGS.push({ t: t + d, color }); cue(t - .05, 'woosh', -15, 1.05); cue(t + d * .55, 'thud', -16, 1); }
function drawWipes(t, bp) {
  wipeA.style.display = wipeB.style.display = 'none';
  for (const w of WIPES) {
    if (t < w.t || t >= w.t + w.d) continue;
    let c = w.at;
    if (!c) { applyCam(w.t); const b0 = ballAt(w.t); c = b0 ? b0.p : [540, 960]; applyCam(t); }
    const k1 = expoIO(seg(t, w.t, w.t + w.d * .6)), k2 = expoIO(seg(t, w.t + w.d * .15, w.t + w.d * .8));
    const R = 2300;
    [[wipeA, k1, C.pink], [wipeB, k2, w.color]].forEach(([e, k, col]) => {
      const r = Math.max(1, k * R); e.style.display = k > 0 ? '' : 'none'; e.style.background = col;
      e.style.width = e.style.height = 2 * r + 'px'; e.style.left = c[0] - r + 'px'; e.style.top = c[1] - r + 'px';
    });
  }
}

// ---------- pieces ----------
function img(src, css, parent) { const i = document.createElement('img'); i.src = src; i.style.position = 'absolute'; i.style.display = 'block'; Object.assign(i.style, css); (parent || stage).appendChild(i); return i; }
// frame-sequence player on a canvas: frames dir with 0000.jpg ...
const SEQ = [];
function seq(parent, dir, n, css, { fps = 30, t0 = 0, loop = false, map = null } = {}) {
  const cv = document.createElement('canvas'); cv.width = parseInt(css.width); cv.height = parseInt(css.height);
  cv.style.position = 'absolute'; Object.assign(cv.style, css); parent.appendChild(cv);
  const g = cv.getContext('2d'), frames = [];
  for (let i = 0; i < n; i++) { const im = new Image(); im.src = `${dir}/${String(i).padStart(4, '0')}.jpg`; frames.push(im); SEQ.push(im); }
  let last = -1;
  UPD.push(t => { let f = map ? Math.round(map(t)) : Math.floor((t - t0) * fps); f = loop ? ((f % n) + n) % n : clamp(f, 0, n - 1); if (f !== last && frames[f].complete) { g.drawImage(frames[f], 0, 0, cv.width, cv.height); last = f; } });
  return cv;
}
function phone(parent, x, y, w = 560, { dark = true } = {}) {
  const h = Math.round(w * 2.05), r = w * .14;
  const p = el({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: r + 'px', background: '#0E0E10',
    boxShadow: '0 60px 120px rgba(0,0,0,.45), 0 0 0 2px #2A2A2E inset' }, '', parent);
  const scr = el({ left: w * .035 + 'px', top: w * .035 + 'px', width: w * .93 + 'px', height: h - w * .07 + 'px', borderRadius: r * .82 + 'px', overflow: 'hidden', background: dark ? '#000' : '#fff' }, '', p);
  el({ left: '50%', top: w * .03 + 'px', width: w * .28 + 'px', height: w * .075 + 'px', marginLeft: -w * .14 + 'px', borderRadius: '99px', background: '#000', zIndex: 5 }, '', scr);
  return { p, scr, w: w * .93, h: h - w * .07 };
}
function hud(lines) {    // editorial corner marks + mono labels (screen space)
  const col = () => bgAt(NOW) === C.ink ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.5)';
  const marks = el({ left: 0, top: 0, width: W + 'px', height: H + 'px', zIndex: 30, pointerEvents: 'none' });
  const L = el({ left: '64px', top: '96px', fontFamily: "'Geist Mono'", fontSize: '24px', letterSpacing: '.12em', textTransform: 'uppercase', zIndex: 31 }, lines[0]);
  const R = el({ right: '64px', top: '96px', fontFamily: "'Geist Mono'", fontSize: '24px', letterSpacing: '.12em', textAlign: 'right', zIndex: 31 }, lines[1] || '');
  const B = el({ left: '64px', bottom: '120px', fontFamily: "'Geist Mono'", fontSize: '22px', letterSpacing: '.12em', zIndex: 31 }, '');
  UPD.push(t => {
    const c = col(); L.style.color = R.style.color = B.style.color = c;
    marks.innerHTML = `<svg width="${W}" height="${H}"><g stroke="${c}" stroke-width="3" fill="none">
      <path d="M40 150 v-40 h40"/><path d="M1040 150 v-40 h-40"/><path d="M40 1770 v40 h40"/><path d="M1040 1770 v40 h-40"/></g></svg>`;
    const s = Math.max(0, t); B.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}:${String(Math.floor((s % 1) * 30)).padStart(2, '0')}`;
  });
}
function grain(alpha = .07) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), id = g.createImageData(256, 256);
  let s = 7; for (let i = 0; i < id.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = s % 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0);
  const d = el({ left: 0, top: 0, width: W + 'px', height: H + 'px', backgroundImage: `url(${c.toDataURL()})`, opacity: alpha, mixBlendMode: 'overlay', pointerEvents: 'none', zIndex: 60 });
  UPD.push(t => { const f = Math.floor(t * 24); d.style.backgroundPosition = `${(f * 37) % 256}px ${(f * 91) % 256}px`; });
}
function vignette(a = .3) { el({ left: 0, top: 0, width: W + 'px', height: H + 'px', background: `radial-gradient(ellipse 85% 70% at 50% 50%, transparent 55%, rgba(0,0,0,${a}) 100%)`, pointerEvents: 'none', zIndex: 59 }); }
// visibility window helper with a scale/blur in and out
function show(e, t0, t1, { inD = .35, outD = .3, from = .85, blur = 10 } = {}) {
  UPD.push(t => {
    if (t < t0 || t > t1 + outD) { e.style.visibility = 'hidden'; return; }
    e.style.visibility = 'visible';
    const a = spring(t - t0, 13, .6), b = ein(seg(t, t1, t1 + outD));
    e.style.opacity = clamp((t - t0) / (inD * .5)) * (1 - b);
    e.style.filter = (1 - clamp((t - t0) / inD)) * blur + b * blur > .3 ? `blur(${(1 - clamp((t - t0) / inD)) * blur + b * blur}px)` : 'none';
    e.dataset.sc = lerp(from, 1, a) * (1 + b * .08);
    e.style.transform = (e.dataset.tf || '') + ` scale(${e.dataset.sc})`;
  });
}
let NOW = 0;
async function start(dur) {
  BGS.sort((a, b) => a.t - b.t);
  await document.fonts.ready;
  await Promise.all(["800 100px Archivo", "600 40px Archivo", "500 40px Geist", "400 30px 'Geist Mono'"].map(f => document.fonts.load(f)));
  await Promise.all([...document.images, ...SEQ].map(i => i.complete ? (i.decode ? i.decode().catch(() => {}) : 0) : new Promise(r => { i.onload = i.onerror = r; })));
  const seek = t => {
    NOW = t;
    bg.style.background = bgAt(t); setGrid(t); applyCam(t);
    UPD.forEach(f => f(t));
    const b = ballAt(t);
    if (b) { ball.style.display = ''; const s = b.s ?? 1; ball.style.transform = `translate(${b.p[0] - BR}px,${b.p[1] - BR}px) scale(${s / Math.sqrt(b.sq)},${s * b.sq})`; } else ball.style.display = 'none';
    drawWipes(t, b && b.p);
  };
  window.VIDEO = { w: W, h: H, duration: dur }; window.seek = seek; window.CUES = CUES;
  seek(+(new URLSearchParams(location.search).get('t') || 0));
}
