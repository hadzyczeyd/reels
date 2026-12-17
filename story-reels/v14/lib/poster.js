// poster.js: "poster motion" engine. Each scene is an editorial poster: grey paper or black, a greyscale cut-out,
// one pink accent shape, thin line decor, tiny type details, a huge sliding background word and word-synced
// two-weight kinetic type. Every element sits on a depth layer; the virtual camera pushes and pans so near layers
// move more than far ones (2.5D parallax). Everything is a pure function of t (window.seek), so renders are exact.
const W = 1080, H = 1920, PINK = '#ff3d8b';
const root = document.getElementById('v');
const CUES = window.CUES = [];
const cue = (t, k, db = -12, r = 1, pan = 0, trim = null) => CUES.push([+t.toFixed(3), k, db, r, pan, trim]);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const eo = (u) => 1 - Math.pow(1 - clamp(u), 3);
const eio = (u) => { u = clamp(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const back = (u) => { u = clamp(u); const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const h = (tag, css = '', html = '') => { const e = document.createElement(tag); e.style.cssText = css; if (html) e.innerHTML = html; return e; };
const WT = (i) => WORDS[i].start;
const clean = (s) => s.replace(/[,]/g, '').replace(/\.$/, '');

const SCENES = [];
function scene(t0, t1, o = {}) {
  const el = h('div', `position:absolute;inset:0;overflow:hidden;display:none;background:${o.dark ? 'radial-gradient(ellipse 120% 80% at 50% 45%,#141414 0%,#050505 70%)' : 'radial-gradient(ellipse 95% 70% at 50% 42%,#f4f4f3 0%,#dededc 55%,#b9b9b7 100%)'}`);
  root.appendChild(el);
  const S = { t0, t1, el, layers: [], upd: [], dark: !!o.dark, cam: Object.assign({ s0: 1, s1: 1.07, x0: 0, x1: 0, y0: 0, y1: 0, r0: 0, r1: 0 }, o.cam || {}), out: o.out || null, inn: o.inn || null };
  SCENES.push(S);
  if (!o.noCut) cue(t0, o.dark ? 'thud' : 'tick2', o.dark ? -11 : -10, 1);
  if (o.flash) S.flash = true;
  return S;
}
// a depth layer: full-frame wrapper scaled/translated by the camera with strength z (0 = far wall, 1 = right at lens)
function layer(S, z) {
  const el = h('div', `position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:${W / 2}px ${H / 2}px;will-change:transform`);
  S.el.appendChild(el); S.layers.push({ el, z }); return el;
}
function add(S, z, el, upd) { layer(S, z).appendChild(el); if (upd) S.upd.push(upd); return el; }

// ---------- building blocks ----------
function img(S, z, src, x, y, w, o = {}) {   // x,y = centre-bottom anchor
  const el = h('img', `position:absolute;left:${x - w / 2}px;width:${w}px;transform-origin:50% 100%;${o.css || ''}`);
  el.src = IMG + src; el.onload = () => { el.style.top = (y - el.naturalHeight * w / el.naturalWidth) + 'px'; };
  if (o.shadow !== false) el.style.filter = `drop-shadow(0 ${o.sh || 30}px ${o.blur || 40}px rgba(0,0,0,${S.dark ? .8 : .35}))${o.filter ? ' ' + o.filter : ''}`;
  add(S, z, el, (t) => {
    const u = o.inAt != null ? eo((t - o.inAt) / (o.inDur || .5)) : 1;
    const drift = o.drift ? Math.sin((t - S.t0) * o.drift[2]) * o.drift[0] : 0;
    const rise = o.rise ? (1 - u) * o.rise : 0;
    const sc = o.pop ? lerp(o.pop, 1, back((t - (o.inAt ?? S.t0)) / .45)) : 1;
    el.style.opacity = o.inAt != null ? clamp((t - o.inAt) / .2) : 1;
    el.style.transform = `translate(${o.dx ? o.dx * (1 - u) : 0}px,${rise + drift}px) scale(${sc}) rotate(${(o.rot || 0) + (o.spin ? (t - S.t0) * o.spin : 0)}deg)`;
  });
  return el;
}
function circle(S, z, cx, cy, r, o = {}) {
  const el = h('div', `position:absolute;left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;` +
    (o.stroke ? `border:${o.sw || 2}px ${o.dash ? 'dashed' : 'solid'} ${o.stroke};` : `background:${o.fill || PINK};`) + (o.css || ''));
  add(S, z, el, (t) => { const a = o.at ?? S.t0; const u = o.instant ? 1 : back((t - a) / (o.dur || .55)); el.style.transform = `scale(${Math.max(0, u)})`; el.style.opacity = o.op ?? 1; });
  if (o.sfx !== false && !o.instant) cue((o.at ?? S.t0) + .02, 'pop', -15, o.pitch || 1);
  return el;
}
function rect(S, z, x, y, w, hh, o = {}) {   // pink block or thin frame; wipes in from one side
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;` +
    (o.stroke ? `border:${o.sw || 2}px solid ${o.stroke};border-radius:${o.rad || 0}px;` : `background:${o.fill || PINK};border-radius:${o.rad || 0}px;`) + (o.css || ''));
  add(S, z, el, (t) => { const u = o.instant ? 1 : eo((t - (o.at ?? S.t0)) / (o.dur || .45)); el.style.clipPath = o.from === 'top' ? `inset(0 0 ${100 - u * 100}% 0)` : `inset(0 ${100 - u * 100}% 0 0)`; });
  if (o.sfx !== false && !o.instant) cue((o.at ?? S.t0) + .02, 'swipe', -18, 1.2);
  return el;
}
function dottedRing(S, z, cx, cy, r, o = {}) {
  const c = o.color || (S.dark ? '#fff' : PINK);
  const el = h('div', `position:absolute;left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px`,
    `<svg width="${2 * r}" height="${2 * r}" viewBox="0 0 ${2 * r} ${2 * r}"><circle cx="${r}" cy="${r}" r="${r - 3}" fill="none" stroke="${c}" stroke-width="${o.sw || 3}" stroke-dasharray="${o.dash || '1 13'}" stroke-linecap="round" opacity="${o.op || .9}"/></svg>`);
  add(S, z, el, (t) => { el.style.transform = `rotate(${(t - S.t0) * (o.spin || 8)}deg)`; });
  return el;
}
function label(S, z, x, y, txt, o = {}) {
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;font:${o.wt || 600} ${o.size || 19}px/1.25 'Inter Tight';letter-spacing:${o.ls ?? .06}em;` +
    `color:${o.color || (S.dark ? 'rgba(255,255,255,.75)' : 'rgba(10,10,10,.8)')};text-transform:${o.upper === false ? 'none' : 'uppercase'};white-space:pre;${o.css || ''}`, txt);
  add(S, z, el, (t) => { el.style.opacity = o.at != null ? (t >= o.at ? 1 : 0) : 1; });
  return el;
}
function barcode(S, z, x, y, w, hh, seed = 1) {
  let s = '', px = 0, i = 0; while (px < w) { const bw = 1 + Math.floor(rnd(seed + i) * 4); if (rnd(seed + i * 7) > .4) s += `<rect x="${px}" y="0" width="${bw}" height="${hh}"/>`; px += bw + 1 + Math.floor(rnd(seed * 3 + i) * 3); i++; }
  return add(S, z, h('div', `position:absolute;left:${x}px;top:${y}px`, `<svg width="${w}" height="${hh + 16}" fill="${S.dark ? '#fff' : '#111'}">${s}<text x="0" y="${hh + 14}" font-size="11" font-family="Inter Tight" letter-spacing="2">${String(Math.floor(rnd(seed) * 1e12)).padStart(12, '0')}</text></svg>`));
}
function grid(S, z, x, y, n = 9, cell = 7, seed = 3) {   // QR-like dot grid (decoration only)
  let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (rnd(seed + i * 31 + j) > .5 || (i < 3 && j < 3) || (i < 3 && j > n - 4) || (i > n - 4 && j < 3)) s += `<rect x="${j * cell}" y="${i * cell}" width="${cell}" height="${cell}"/>`;
  return add(S, z, h('div', `position:absolute;left:${x}px;top:${y}px`, `<svg width="${n * cell}" height="${n * cell}" fill="${S.dark ? '#fff' : '#111'}">${s}</svg>`));
}
function badge(S, z, x, y, n, o = {}) {
  const c = S.dark ? '#fff' : '#111';
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:58px;height:58px`,
    `<svg width="58" height="58" viewBox="0 0 58 58"><defs><path id="bp${n}" d="M29,29 m-21,0 a21,21 0 1,1 42,0 a21,21 0 1,1 -42,0"/></defs><text font-size="7.5" font-family="Inter Tight" font-weight="600" letter-spacing="1.6" fill="${c}"><textPath href="#bp${n}">${o.ring || 'WEBSITE CHECK · Z-ONE · '}</textPath></text><circle cx="29" cy="29" r="12" fill="none" stroke="${c}" stroke-width="1.2"/><text x="29" y="33" text-anchor="middle" font-size="12" font-family="Inter Tight" font-weight="800" fill="${c}">${n}</text></svg>`);
  add(S, z, el, (t) => { el.style.transform = `rotate(${(t - S.t0) * 25}deg)`; });
  return el;
}
function star(S, z, cx, cy, r, o = {}) {
  let p = ''; const n = o.n || 12; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; p += `<line x1="${r + Math.cos(a) * r * .25}" y1="${r + Math.sin(a) * r * .25}" x2="${r + Math.cos(a) * r}" y2="${r + Math.sin(a) * r}"/>`; }
  const el = h('div', `position:absolute;left:${cx - r}px;top:${cy - r}px`, `<svg width="${2 * r}" height="${2 * r}" stroke="${o.color || (S.dark ? '#fff' : '#111')}" stroke-width="${o.sw || 5}" stroke-linecap="round">${p}</svg>`);
  add(S, z, el, (t) => { const a = o.at ?? S.t0; const u = back((t - a) / .4); el.style.transform = `scale(${Math.max(0, u)}) rotate(${(t - a) * 40}deg)`; });
  return el;
}
function bigWord(S, z, txt, y, o = {}) {    // huge cropped background word that slides sideways
  const el = h('div', `position:absolute;left:0;top:${y}px;white-space:nowrap;font:800 ${o.size || 520}px/0.8 'Inter Tight';letter-spacing:-.06em;color:${o.color || (S.dark ? '#2a2a2a' : '#cfcfcd')};${o.css || ''}`, txt);
  add(S, z, el, (t) => { const u = (t - S.t0) / (S.t1 - S.t0); el.style.transform = `translateX(${lerp(o.x0 ?? 60, o.x1 ?? -340, o.ease ? eio(u) : u)}px)`; });
  return el;
}
function glitch(S, z, x, y, w, hh, o = {}) {   // small jumping squares, re-placed every 3 frames during bursts
  const n = o.n || 6, els = [];
  for (let i = 0; i < n; i++) { const e = h('div', `position:absolute;background:${o.color || (S.dark ? '#fff' : '#fff')};${o.css || ''}`); els.push(e); add(S, z, e); }
  S.upd.push((t) => {
    const f = Math.floor(t * 10), on = (o.bursts || [[S.t0, S.t1]]).some(([a, b]) => t >= a && t < b);
    els.forEach((e, i) => { const r = rnd(f * 13 + i * 7); const s = 10 + Math.floor(rnd(f + i * 3) * 3) * 12; e.style.display = on && r > .35 ? 'block' : 'none';
      e.style.left = (x + rnd(f * 5 + i) * w) + 'px'; e.style.top = (y + rnd(f * 9 + i * 11) * hh) + 'px'; e.style.width = e.style.height = s + 'px'; });
  });
}
// two-weight kinetic type. lines: [{a,b, size, wt}] word-index ranges; words sit dim, then light up on their spoken time
function kinetic(S, z, x, y, lines, o = {}) {
  const col = o.color || (S.dark ? '#fff' : '#0b0b0c');
  const box = h('div', `position:absolute;left:${x}px;top:${y}px;width:${o.width || 900}px;text-align:${o.align || 'left'};color:${col};${o.shadow ? 'text-shadow:0 6px 30px rgba(0,0,0,.35)' : ''}`);
  const words = [];
  lines.forEach((L) => {
    const ln = h('div', `font:${L.wt || 800} ${L.size}px/${L.lh || .92} 'Inter Tight';letter-spacing:${L.ls ?? (L.wt === 300 ? '-.03em' : '-.055em')};white-space:nowrap;margin-left:${L.indent || 0}px;margin-top:${L.mt || 0}px`);
    const n = L.txt ? L.txt.length : L.b - L.a + 1;   // txt may hold a different number of words than a..b; each takes the time of word a+k (capped at b)
    for (let k = 0; k < n; k++) {
      const i = Math.min(L.a + k, L.b ?? L.a);
      const raw = L.txt ? L.txt[k] : clean(WORDS[i].text); const tx = L.upper ? raw.toUpperCase() : (o.keep || L.keep ? raw : raw.toLowerCase());
      const pk = L.pink && (L.pink === true || L.pink.includes(L.txt ? k : i));
      const s = h('span', `display:inline-block;transform-origin:50% 80%;margin-right:${L.gap ?? L.size * .2}px${pk ? ';color:' + PINK : ''}`, tx);
      ln.appendChild(s); words.push({ s, t: L.times ? L.times[k] : WT(i), dim: L.dim ?? (o.dim ?? .22) });
    }
    box.appendChild(ln);
  });
  const show = o.from ?? (words[0].t - .18), hide = o.to ?? S.t1;
  const maxW = (o.width || 900) - 20; let fitted = false;
  add(S, z, box, (t) => {
    box.style.display = t >= show && t < hide ? 'block' : 'none';
    if (!fitted && box.style.display === 'block' && document.fonts.status === 'loaded') {   // shrink any line wider than the box
      fitted = true; box.querySelectorAll(':scope>div').forEach((ln) => { const fs = parseFloat(ln.style.fontSize || ln.style.font.match(/(\d+(\.\d+)?)px/)[1]); const sw = ln.scrollWidth; if (sw > maxW) ln.style.fontSize = (fs * maxW / sw * .98).toFixed(1) + 'px'; });
    }
    const cover = t < 1 / 60 && o.cover;   // frame 0 doubles as the IG cover: show the whole hook lit
    const bu = eo((t - show) / .3);
    box.style.transform = `translateY(${(1 - bu) * 24}px)`;
    words.forEach(({ s, t: wt, dim }) => {
      const u = cover ? 1 : eo((t - wt + .03) / .16);
      s.style.opacity = cover ? 1 : lerp(dim * bu, 1, u);
      const p = cover ? 1 : (t < wt ? .96 : 1 + .07 * Math.exp(-(t - wt) * 9) * Math.sin((t - wt) * 18 + .3) + 0);
      s.style.transform = `scale(${p})`;
    });
  });
  words.forEach(({ t }, i) => { if (t > S.t0 + .05 && !o.silent) cue(t, 'tick1', -20, 1 + (i % 3) * .06); });
  return box;
}

// ---------- film layer: grain, vignette, flash ----------
const grain = h('div', `position:absolute;inset:-200px;pointer-events:none;mix-blend-mode:overlay;opacity:.32;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.2 -.1'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")`);
const vign = h('div', 'position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(0,0,0,0) 55%,rgba(0,0,0,.28) 100%)');
const flash = h('div', 'position:absolute;inset:0;background:#fff;pointer-events:none;opacity:0');
root.after(vign); vign.after(grain); grain.after(flash);

window.VIDEO = { w: W, h: H, get duration() { return DUR; } };
window.seek = (t) => {
  let fl = 0;
  for (const S of SCENES) {
    const on = t >= S.t0 && t < S.t1; S.el.style.display = on ? 'block' : 'none'; if (!on) continue;
    const u = (t - S.t0) / (S.t1 - S.t0), c = S.cam;
    let sc = lerp(c.s0, c.s1, eio(u * .85 + .15 * u)), cx = lerp(c.x0, c.x1, eio(u)), cy = lerp(c.y0, c.y1, eio(u)), r = lerp(c.r0, c.r1, eio(u)), blur = 0;
    if (S.inn) { const v = eo((t - S.t0) / S.inn.d); sc *= lerp(S.inn.s, 1, v); blur += (1 - v) * (S.inn.blur || 0); }
    if (S.out) { const v = clamp((t - (S.t1 - S.out.d)) / S.out.d); const e = v * v * v; sc *= lerp(1, S.out.s, e); blur += e * (S.out.blur || 0); }
    for (const L of S.layers) {
      const k = .35 + L.z * 1.3;   // near layers move/scale more: parallax
      L.el.style.transform = `translate(${cx * k}px,${cy * k}px) scale(${1 + (sc - 1) * k}) rotate(${r * k}deg)`;
    }
    S.el.style.filter = blur > .2 ? `blur(${blur.toFixed(1)}px)` : 'none';
    S.upd.forEach((f) => f(t));
    if (S.flash) fl = Math.max(fl, 1 - clamp((t - S.t0) / .1));
  }
  flash.style.opacity = fl;
  const f = Math.floor(t * 24); grain.style.transform = `translate(${Math.floor(rnd(f) * 200 - 100)}px,${Math.floor(rnd(f + 9) * 200 - 100)}px)`;
  vign.style.opacity = SCENES.find((S) => t >= S.t0 && t < S.t1)?.dark ? .6 : 1;
};
