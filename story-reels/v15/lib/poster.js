// poster.js v15: "poster motion" in the Z-One palette with a Japanese-Swiss touch.
// Cream paper or eggplant posters, duotone cut-outs, a flat raspberry or butter sun, hairline grids, vertical labels,
// halftone fields and riso misregistration, all under heavy film grain. Each scene is a real 3D stack: layers sit at
// different depths inside a perspective world, the camera dollies, pans and orbits, so parallax comes from geometry.
// Scenes overlap for smooth transitions (push / iris / slide / zoom). Everything is a pure function of t (window.seek).
const W = 1080, H = 1920;
const BUT = '#F7D37B', RASP = '#CF386D', EGG = '#392238', RASPD = '#B02A5B', CREAM = '#F6EFE6', INK = '#1A0F19', LOGO = '#FF4FA3';
const PINK = RASP;
const root = document.getElementById('v');
const CUES = window.CUES = [];
const cue = (t, k, db = -12, r = 1, pan = 0, trim = null) => CUES.push([+t.toFixed(3), k, db, r, pan, trim]);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const eo = (u) => 1 - Math.pow(1 - clamp(u), 3);
const eio = (u) => { u = clamp(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
const esm = (u) => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); };   // smootherstep for camera and transitions
const back = (u) => { u = clamp(u); const c = 1.6; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const h = (tag, css = '', html = '') => { const e = document.createElement(tag); e.style.cssText = css; if (html) e.innerHTML = html; return e; };
const WT = (i) => WORDS[i].start;
const clean = (s) => s.replace(/[,]/g, '').replace(/\.$/, '');

// ---------- shared SVG defs: duotone filters for cut-outs ----------
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
function duo(id, dark, light) {
  const a = hex(dark), b = hex(light);
  return `<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".33 .33 .33 0 0 .33 .33 .33 0 0 .33 .33 .33 0 0 0 0 0 1 0"/>` +
    `<feComponentTransfer><feFuncR type="table" tableValues="${a[0]} ${b[0]}"/><feFuncG type="table" tableValues="${a[1]} ${b[1]}"/><feFuncB type="table" tableValues="${a[2]} ${b[2]}"/></feComponentTransfer></filter>`;
}
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute"><defs>${duo('d-cream', EGG, CREAM)}${duo('d-butter', EGG, BUT)}${duo('d-rasp', INK, '#F4A9C2')}${duo('d-ink', INK, '#E9DDD0')}</defs></svg>`);
const noiseURI = (f, o, a = 1) => `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='${o}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 ${a} -.15'/></filter><rect width='400' height='400' filter='url(%23n)'/></svg>")`;
const PAPER = noiseURI(.55, 4, 1.4), FIBRE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.012 .3' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .35  0 0 0 1.6 -.7'/></filter><rect width='600' height='600' filter='url(%23f)'/></svg>")`;

// ---------- scenes ----------
const BG = {
  cream: { c: CREAM, g: 'radial-gradient(ellipse 100% 75% at 45% 40%,#FCF5EA 0%,#F6EFE6 50%,#EAD9C3 100%)', dark: false },
  butter: { c: BUT, g: 'radial-gradient(ellipse 100% 75% at 45% 40%,#FBDE96 0%,#F7D37B 55%,#E3B65E 100%)', dark: false },
  egg: { c: EGG, g: 'radial-gradient(ellipse 110% 80% at 50% 42%,#4A2D48 0%,#392238 50%,#221321 100%)', dark: true },
  rasp: { c: RASP, g: 'radial-gradient(ellipse 110% 80% at 50% 42%,#DA4A7D 0%,#CF386D 50%,#9E244F 100%)', dark: true },
};
const PERSP = 1700, ZD = 760;   // perspective distance and depth spread of the layer stack
const SCENES = [];
function scene(t0, t1, o = {}) {
  const bg = BG[o.bg || (o.dark ? 'egg' : 'cream')];
  const el = h('div', `position:absolute;inset:0;overflow:hidden;display:none;background:${bg.g};perspective:${PERSP}px;perspective-origin:50% 48%`);
  const world = h('div', `position:absolute;inset:0;transform-style:preserve-3d;will-change:transform`);
  const paper = h('div', `position:absolute;inset:-60px;pointer-events:none;background-image:${PAPER};mix-blend-mode:${bg.dark ? 'soft-light' : 'multiply'};opacity:${bg.dark ? .55 : .3}`);
  const fibre = h('div', `position:absolute;inset:0;pointer-events:none;background-image:${FIBRE};mix-blend-mode:${bg.dark ? 'screen' : 'multiply'};opacity:${bg.dark ? .08 : .14}`);
  el.append(paper, fibre, world);
  root.appendChild(el);
  const S = { t0, t1, el, world, layers: [], upd: [], dark: bg.dark, bgName: o.bg || (o.dark ? 'egg' : 'cream'),
    cam: Object.assign({ s0: 1, s1: 1.08, x0: 0, x1: 0, y0: 0, y1: 0, r0: 0, r1: 0, rx0: 0, rx1: 0, ry0: 0, ry1: 0 }, o.cam || {}),
    tin: o.tin === false ? null : Object.assign({ d: .7, type: 'push', x: 540, y: 960, color: BUT }, o.tin || {}) };
  if (!SCENES.length) S.tin = null;
  SCENES.push(S);
  if (S.tin && !o.silentCut) { cue(t0 - S.tin.d * .85, S.tin.type === 'iris' ? 'swish' : 'woosh', -17, S.tin.type === 'zoom' ? .9 : 1.05); }
  return S;
}
// a depth layer: z = 0 far wall ... 1 right at the lens. Placed at its depth and scaled back so the rest pose is unchanged.
function layer(S, z) {
  const Z = (z - .35) * ZD, k = (PERSP - Z) / PERSP;
  const el = h('div', `position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:${W / 2}px ${H / 2}px;transform:translate3d(0,0,${Z}px) scale(${k})`);
  S.world.appendChild(el); S.layers.push({ el, z, Z, k }); return el;
}
function add(S, z, el, upd) { layer(S, z).appendChild(el); if (upd) S.upd.push(upd); return el; }
const ink = (S, a = 1) => S.dark ? `rgba(246,239,230,${a})` : `rgba(26,15,25,${a})`;
const accent = (S) => S.bgName === 'rasp' ? BUT : S.bgName === 'butter' ? RASP : S.dark ? BUT : RASP;

// ---------- building blocks ----------
function img(S, z, src, x, y, w, o = {}) {   // x,y = centre-bottom anchor; duotone by default
  const el = h('img', `position:absolute;left:${x - w / 2}px;width:${w}px;transform-origin:50% 100%;${o.css || ''}`);
  el.src = (o.raw ? '' : IMG) + src; el.onload = () => { el.style.top = (y - el.naturalHeight * w / el.naturalWidth) + 'px'; };
  const d = o.duo === false ? '' : `url(#d-${o.duo || (S.bgName === 'butter' ? 'ink' : S.dark ? 'cream' : 'cream')}) `;
  el.style.filter = d + (o.shadow === false ? '' : `drop-shadow(${o.shx || 18}px ${o.sh || 26}px 0 ${o.shc || (S.dark ? 'rgba(20,10,20,.55)' : 'rgba(57,34,56,.22)')})`);
  add(S, z, el, (t) => {
    const u = o.inAt != null ? esm((t - o.inAt) / (o.inDur || .7)) : 1;
    const drift = o.drift ? Math.sin((t - S.t0) * o.drift[2]) * o.drift[0] : 0;
    el.style.opacity = o.inAt != null ? clamp((t - o.inAt) / .25) : 1;
    el.style.transform = `translate(${o.dx ? o.dx * (1 - u) : 0}px,${(o.rise ? (1 - u) * o.rise : 0) + drift}px) scale(${o.pop ? lerp(o.pop, 1, u) : 1}) rotate(${(o.rot || 0) + (o.spin ? (t - S.t0) * o.spin : 0)}deg)`;
  });
  return el;
}
// flat circle; riso: a second ink plate printed slightly off register underneath
function circle(S, z, cx, cy, r, o = {}) {
  const make = (col, dx, dy, blend) => h('div', `position:absolute;left:${cx - r + dx}px;top:${cy - r + dy}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;` +
    (o.stroke ? `border:${o.sw || 2}px ${o.dash ? 'dashed' : 'solid'} ${o.stroke};` : `background:${col};`) + (blend ? `mix-blend-mode:${blend};` : '') + (o.css || ''));
  const box = h('div', 'position:absolute;left:0;top:0');
  if (o.riso && !o.stroke) box.appendChild(make(o.riso === true ? (S.dark ? RASPD : BUT) : o.riso, o.off?.[0] ?? 14, o.off?.[1] ?? 10, null));
  const main = make(o.fill || accent(S), 0, 0, null); box.appendChild(main);
  add(S, z, box, (t) => {
    const a = o.at ?? S.t0; const u = o.instant ? 1 : back((t - a) / (o.dur || .7));
    [...box.children].forEach((c) => { c.style.transform = `scale(${Math.max(0, u)})`; c.style.transformOrigin = '50% 50%'; c.style.opacity = o.op ?? 1; });
  });
  if (o.sfx !== false && !o.instant) cue((o.at ?? S.t0) + .02, 'pop', -16, o.pitch || .9);
  return box;
}
function rect(S, z, x, y, w, hh, o = {}) {
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;` +
    (o.stroke ? `border:${o.sw || 2}px solid ${o.stroke};` : `background:${o.fill || accent(S)};`) + (o.css || ''));
  add(S, z, el, (t) => { const u = o.instant ? 1 : esm((t - (o.at ?? S.t0)) / (o.dur || .6)); el.style.clipPath = o.from === 'top' ? `inset(0 0 ${100 - u * 100}% 0)` : o.from === 'bottom' ? `inset(${100 - u * 100}% 0 0 0)` : `inset(0 ${100 - u * 100}% 0 0)`; });
  if (o.sfx !== false && !o.instant) cue((o.at ?? S.t0) + .02, 'slide', -20, 1.1);
  return el;
}
function label(S, z, x, y, txt, o = {}) {
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;font:${o.wt || 600} ${o.size || 18}px/1.3 'Inter Tight';letter-spacing:${o.ls ?? .08}em;` +
    `color:${o.color || ink(S, .78)};text-transform:${o.upper === false ? 'none' : 'uppercase'};white-space:pre;${o.css || ''}`, txt);
  add(S, z, el, (t) => { el.style.opacity = o.at != null ? clamp((t - o.at) / .25) : 1; });
  return el;
}
function vlabel(S, z, x, y, txt, o = {}) {   // vertical label, read top to bottom (Japanese-Swiss poster habit, Latin text)
  return label(S, z, x, y, txt, Object.assign({ css: 'writing-mode:vertical-rl;letter-spacing:.32em;' + (o.css || '') }, o));
}
function hairGrid(S, z, o = {}) {   // 12-column hairline grid with margin rules and tick marks
  const cols = o.cols || 12, m = o.m || 70, c = o.color || ink(S, o.op || .1); let s = '';
  for (let i = 0; i <= cols; i++) { const x = m + i * (W - 2 * m) / cols; s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`; }
  [o.y1 || 250, o.y2 || 1680].forEach((y) => { s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`; for (let i = 0; i < 60; i++) s += `<line x1="${m + i * 16}" y1="${y}" x2="${m + i * 16}" y2="${y + (i % 5 ? 6 : 14)}"/>`; });
  const el = h('div', 'position:absolute;left:0;top:0', `<svg width="${W}" height="${H}" stroke="${c}" stroke-width="1">${s}</svg>`);
  add(S, z, el, (t) => { el.style.opacity = o.at != null ? esm((t - o.at) / .8) : 1; });
  return el;
}
function regMark(S, z, x, y, o = {}) {   // printer's registration mark
  const c = o.color || ink(S, .7), r = o.r || 18;
  return add(S, z, h('div', `position:absolute;left:${x - r * 1.6}px;top:${y - r * 1.6}px`, `<svg width="${r * 3.2}" height="${r * 3.2}" stroke="${c}" stroke-width="1.4" fill="none"><circle cx="${r * 1.6}" cy="${r * 1.6}" r="${r * .75}"/><line x1="0" y1="${r * 1.6}" x2="${r * 3.2}" y2="${r * 1.6}"/><line x1="${r * 1.6}" y1="0" x2="${r * 1.6}" y2="${r * 3.2}"/></svg>`));
}
function halftone(S, z, x, y, w, hh, o = {}) {   // dot field, dots grow along one axis
  const cell = o.cell || 18, c = o.color || accent(S); let s = '';
  for (let i = 0; i * cell < hh; i++) for (let j = 0; j * cell < w; j++) {
    const u = o.dir === 'x' ? j * cell / w : i * cell / hh; const r = cell * .5 * (o.inv ? 1 - u : u) * (.85 + .3 * rnd(i * 31 + j));
    if (r > .6) s += `<circle cx="${j * cell + cell / 2}" cy="${i * cell + cell / 2}" r="${r.toFixed(1)}"/>`;
  }
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;${o.blend ? 'mix-blend-mode:' + o.blend : ''}`, `<svg width="${w}" height="${hh}" fill="${c}" opacity="${o.op || 1}">${s}</svg>`);
  add(S, z, el, (t) => { const u = o.at != null ? esm((t - o.at) / .9) : 1; el.style.clipPath = `inset(0 ${100 - u * 100}% 0 0)`; });
  return el;
}
function ruler(S, z, x, y, w, o = {}) {   // thin line that draws itself, with ticks and a caption
  const c = o.color || ink(S, .8);
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:30px`, `<div style="position:absolute;left:0;top:0;height:1.5px;width:100%;background:${c}"></div>` +
    [0, .25, .5, .75, 1].map((u) => `<div style="position:absolute;left:${u * 100}%;top:0;width:1.5px;height:${u % .5 ? 8 : 16}px;background:${c}"></div>`).join('') +
    (o.txt ? `<div style="position:absolute;left:0;top:22px;font:600 15px/1 'Inter Tight';letter-spacing:.14em;color:${c};text-transform:uppercase;white-space:nowrap">${o.txt}</div>` : ''));
  add(S, z, el, (t) => { const u = o.at != null ? esm((t - o.at) / .7) : 1; el.style.clipPath = `inset(-4px ${100 - u * 100}% -40px 0)`; });
  return el;
}
function bigWord(S, z, txt, y, o = {}) {    // huge cropped background word that slides sideways
  const el = h('div', `position:absolute;left:0;top:${y}px;white-space:nowrap;font:800 ${o.size || 520}px/0.8 'Inter Tight';letter-spacing:-.06em;color:${o.color || (S.dark ? 'rgba(246,239,230,.07)' : S.bgName === 'butter' ? 'rgba(176,42,91,.12)' : 'rgba(57,34,56,.07)')};${o.css || ''}`, txt);
  add(S, z, el, (t) => { const u = (t - S.t0) / (S.t1 - S.t0); el.style.transform = `translateX(${lerp(o.x0 ?? 60, o.x1 ?? -340, esm(u))}px)`; });
  return el;
}
function bokeh(S, z, n = 5, seed = 1, o = {}) {   // out-of-focus foreground discs that sell the depth
  for (let i = 0; i < n; i++) {
    const r = 18 + rnd(seed + i) * 40, side = i % 2, x = side ? W - 40 - rnd(seed * 3 + i) * 160 : 40 + rnd(seed * 3 + i) * 160, y = 200 + rnd(seed * 7 + i * 5) * (H - 400);
    const c = [BUT, RASP, CREAM, EGG][Math.floor(rnd(seed + i * 9) * 4)];
    const el = h('div', `position:absolute;left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:${c};opacity:${o.op || .3};filter:blur(${o.blur || 16}px)`);
    add(S, z, el, (t) => { el.style.transform = `translate(${Math.sin(t * .4 + i) * 20}px,${Math.cos(t * .3 + i * 2) * 26}px)`; });
  }
}
function badge(S, z, x, y, n, o = {}) {
  const c = ink(S, .9);
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:64px;height:64px`,
    `<svg width="64" height="64" viewBox="0 0 58 58"><defs><path id="bp${n}${x}" d="M29,29 m-21,0 a21,21 0 1,1 42,0 a21,21 0 1,1 -42,0"/></defs><text font-size="7.2" font-family="Inter Tight" font-weight="600" letter-spacing="1.6" fill="${c}"><textPath href="#bp${n}${x}">${o.ring || 'Z-ONE · WEB STUDIO · '}</textPath></text><circle cx="29" cy="29" r="12" fill="none" stroke="${c}" stroke-width="1.2"/><text x="29" y="33" text-anchor="middle" font-size="11" font-family="Inter Tight" font-weight="800" fill="${c}">${n}</text></svg>`);
  add(S, z, el, (t) => { el.style.transform = `rotate(${(t - S.t0) * 20}deg)`; });
  return el;
}
// two-weight kinetic type. lines: [{a,b,size,wt,txt,times,pink}] ; words sit dim, then light up on their time
function kinetic(S, z, x, y, lines, o = {}) {
  const col = o.color || (S.dark ? CREAM : INK), acc = o.accent || accent(S);
  const box = h('div', `position:absolute;left:${x}px;top:${y}px;width:${o.width || 900}px;text-align:${o.align || 'left'};color:${col}`);
  const words = [];
  lines.forEach((L) => {
    const ln = h('div', `font:${L.wt || 800} ${L.size}px/${L.lh || .92} 'Inter Tight';letter-spacing:${L.ls ?? (L.wt === 300 ? '-.03em' : '-.055em')};white-space:nowrap;margin-left:${L.indent || 0}px;margin-top:${L.mt || 0}px`);
    const n = L.txt ? L.txt.length : L.b - L.a + 1;
    for (let k = 0; k < n; k++) {
      const i = Math.min((L.a ?? 0) + k, L.b ?? L.a ?? 0);
      const raw = L.txt ? L.txt[k] : clean(WORDS[i].text); const tx = L.upper ? raw.toUpperCase() : (o.keep || L.keep ? raw : raw.toLowerCase());
      const pk = L.pink && (L.pink === true || L.pink.includes(L.txt ? k : i));
      const s = h('span', `display:inline-block;transform-origin:50% 80%;margin-right:${L.gap ?? L.size * .2}px${pk ? ';color:' + acc : ''}`, tx);
      ln.appendChild(s); words.push({ s, t: L.times ? L.times[k] : WT(i), dim: L.dim ?? (o.dim ?? .2) });
    }
    box.appendChild(ln);
  });
  const show = o.from ?? (words[0].t - .25), hide = o.to ?? S.t1 + 5;
  const maxW = (o.width || 900) - 20; let fitted = false;
  add(S, z, box, (t) => {
    box.style.display = t >= show && t < hide ? 'block' : 'none';
    if (!fitted && box.style.display === 'block' && document.fonts.status === 'loaded') {
      fitted = true; box.querySelectorAll(':scope>div').forEach((ln) => { const fs = parseFloat(ln.style.fontSize || ln.style.font.match(/(\d+(\.\d+)?)px/)[1]); const sw = ln.scrollWidth; if (sw > maxW) ln.style.fontSize = (fs * maxW / sw * .98).toFixed(1) + 'px'; });
    }
    const cover = t < 1 / 60 && o.cover;
    const bu = esm((t - show) / .45);
    box.style.transform = `translateY(${(1 - bu) * 30}px)`;
    words.forEach(({ s, t: wt, dim }) => {
      const u = cover ? 1 : esm((t - wt + .04) / .28);
      s.style.opacity = cover ? 1 : lerp(dim * bu, 1, u);
      if (o.slam && !cover) { const v = clamp((t - wt + .02) / .2); const M = window.MOTION ?? 1; s.style.transform = t < wt - .02 ? 'scale(1)' : `scale(${lerp(1 + .6 * M, 1, eo(v))}) rotate(${lerp(-6 * M, 0, eo(v))}deg)`; } else
      s.style.transform = cover ? 'none' : `translateY(${(1 - u) * 14}px)`;
    });
  });
  words.forEach(({ t }, i) => { if (t > S.t0 + .05 && !o.silent) cue(t, 'tick1', -22, .9 + (i % 3) * .05); });
  return box;
}

// ---------- kept from v14 (recoloured) ----------
function dottedRing(S, z, cx, cy, r, o = {}) {
  const c = o.color || accent(S);
  const el = h('div', `position:absolute;left:${cx - r}px;top:${cy - r}px;width:${2 * r}px;height:${2 * r}px`,
    `<svg width="${2 * r}" height="${2 * r}" viewBox="0 0 ${2 * r} ${2 * r}"><circle cx="${r}" cy="${r}" r="${r - 3}" fill="none" stroke="${c}" stroke-width="${o.sw || 3}" stroke-dasharray="${o.dash || '1 13'}" stroke-linecap="round" opacity="${o.op || .9}"/></svg>`);
  add(S, z, el, (t) => { el.style.transform = `rotate(${(t - S.t0) * (o.spin || 8)}deg)`; });
  return el;
}
function barcode(S, z, x, y, w, hh, seed = 1) {
  let s = '', px = 0, i = 0; while (px < w) { const bw = 1 + Math.floor(rnd(seed + i) * 4); if (rnd(seed + i * 7) > .4) s += `<rect x="${px}" y="0" width="${bw}" height="${hh}"/>`; px += bw + 1 + Math.floor(rnd(seed * 3 + i) * 3); i++; }
  return add(S, z, h('div', `position:absolute;left:${x}px;top:${y}px`, `<svg width="${w}" height="${hh + 16}" fill="${S.dark ? CREAM : INK}">${s}<text x="0" y="${hh + 14}" font-size="11" font-family="Inter Tight" letter-spacing="2">${String(Math.floor(rnd(seed) * 1e12)).padStart(12, '0')}</text></svg>`));
}
function grid(S, z, x, y, n = 9, cell = 7, seed = 3) {   // QR-like dot grid (decoration only)
  let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (rnd(seed + i * 31 + j) > .5 || (i < 3 && j < 3) || (i < 3 && j > n - 4) || (i > n - 4 && j < 3)) s += `<rect x="${j * cell}" y="${i * cell}" width="${cell}" height="${cell}"/>`;
  return add(S, z, h('div', `position:absolute;left:${x}px;top:${y}px`, `<svg width="${n * cell}" height="${n * cell}" fill="${S.dark ? CREAM : INK}">${s}</svg>`));
}
function star(S, z, cx, cy, r, o = {}) {
  let p = ''; const n = o.n || 12; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; p += `<line x1="${r + Math.cos(a) * r * .25}" y1="${r + Math.sin(a) * r * .25}" x2="${r + Math.cos(a) * r}" y2="${r + Math.sin(a) * r}"/>`; }
  const el = h('div', `position:absolute;left:${cx - r}px;top:${cy - r}px`, `<svg width="${2 * r}" height="${2 * r}" stroke="${o.color || (S.dark ? CREAM : INK)}" stroke-width="${o.sw || 5}" stroke-linecap="round">${p}</svg>`);
  add(S, z, el, (t) => { const a = o.at ?? S.t0; const u = back((t - a) / .4); el.style.transform = `scale(${Math.max(0, u)}) rotate(${(t - a) * 40}deg)`; });
  return el;
}
function glitch(S, z, x, y, w, hh, o = {}) {   // small jumping squares, re-placed every 3 frames during bursts
  const n = o.n || 6, els = [];
  for (let i = 0; i < n; i++) { const e = h('div', `position:absolute;background:${o.color || (S.dark ? CREAM : CREAM)};${o.css || ''}`); els.push(e); add(S, z, e); }
  S.upd.push((t) => {
    const f = Math.floor(t * 10), on = (o.bursts || [[S.t0, S.t1]]).some(([a, b]) => t >= a && t < b);
    els.forEach((e, i) => { const r = rnd(f * 13 + i * 7); const s = 10 + Math.floor(rnd(f + i * 3) * 3) * 12; e.style.display = on && r > .35 ? 'block' : 'none';
      e.style.left = (x + rnd(f * 5 + i) * w) + 'px'; e.style.top = (y + rnd(f * 9 + i * 11) * hh) + 'px'; e.style.width = e.style.height = s + 'px'; });
  });
}
// ---------- film layer: two grains, tinted vignette, transition band ----------
const grainF = h('div', `position:absolute;inset:-200px;pointer-events:none;mix-blend-mode:overlay;opacity:.5;background-image:${noiseURI(.95, 2, 1.3)}`);
const grainC = h('div', `position:absolute;inset:-200px;pointer-events:none;mix-blend-mode:soft-light;opacity:.42;background-image:${noiseURI(.42, 3, 1.5)}`);
const vign = h('div', 'position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(57,34,56,0) 55%,rgba(57,34,56,.32) 100%)');
const band = h('div', 'position:absolute;top:0;height:100%;width:0;pointer-events:none;display:none');
root.after(band); band.after(vign); vign.after(grainC); grainC.after(grainF);

window.VIDEO = { w: W, h: H, get duration() { return DUR; } };
function camera(S, t) {
  const u = clamp((t - S.t0) / (S.t1 - S.t0)), c = S.cam, e = esm(u);
  const sc = lerp(c.s0, c.s1, e), tz = PERSP * (1 - 1 / sc);
  const x = lerp(c.x0, c.x1, e), y = lerp(c.y0, c.y1, e);
  const fl = Math.sin(t * .7) * 3, fl2 = Math.cos(t * .53) * 2.4;   // handheld-slow float, so nothing is ever static
  let shx = 0, shy = 0, shr = 0; (S.shakes || []).forEach(([tt, st]) => { if (t >= tt && t < tt + .6) { const d = Math.exp(-(t - tt) * 7) * st, f = Math.floor(t * 60); shx += (rnd(f) - .5) * 2 * d; shy += (rnd(f + 5) - .5) * 2 * d; shr += (rnd(f + 11) - .5) * d * .08; } });
  S.world.style.transform = `translate3d(${x + fl + shx}px,${y + fl2 + shy}px,${tz}px) rotateZ(${lerp(c.r0, c.r1, e) + shr}deg) rotateX(${lerp(c.rx0, c.rx1, e)}deg) rotateY(${lerp(c.ry0, c.ry1, e)}deg)`;
  S.world.style.transformOrigin = '540px 960px';
}
window.seek = (t) => {
  let bandOn = false;
  SCENES.forEach((S, i) => {
    const N = SCENES[i + 1];
    const start = S.t0 - (S.tin ? S.tin.d : 0);
    const on = t >= start && t < S.t1; S.el.style.display = on ? 'block' : 'none'; if (!on) return;
    camera(S, t);
    let css = '', clip = 'none', filt = '';
    if (S.tin && t < S.t0) {   // incoming transition
      const p = esm((t - start) / S.tin.d), T = S.tin.type;
      if (T === 'push') css = `translateY(${(1 - p) * H}px)`;
      else if (T === 'iris') clip = `circle(${(p * 1.15 * Math.hypot(W, H)).toFixed(0)}px at ${S.tin.x}px ${S.tin.y}px)`;
      else if (T === 'slide') { clip = `inset(0 0 0 ${((1 - p) * 100).toFixed(2)}%)`; css = `translateX(${(1 - p) * 260}px)`; bandOn = true; band.style.display = 'block'; band.style.background = S.tin.color; band.style.left = ((1 - p) * W - 90) + 'px'; band.style.width = '90px'; }
      else if (T === 'zoom') { css = `scale(${lerp(.86, 1, p)})`; S.el.style.opacity = p; filt = `blur(${((1 - p) * 16).toFixed(1)}px)`; }
    } else S.el.style.opacity = 1;
    if (N && N.tin && t >= N.t0 - N.tin.d) {   // outgoing reaction to the next scene's transition
      const p = esm((t - (N.t0 - N.tin.d)) / N.tin.d), T = N.tin.type;
      if (T === 'push') { css = `translateY(${-p * 520}px) scale(${1 - p * .12})`; filt = `brightness(${1 - p * .45})`; }
      else if (T === 'iris') css = `scale(${1 + p * .18})`;
      else if (T === 'slide') css = `translateX(${-p * 380}px)`;
      else if (T === 'zoom') { css = `scale(${1 + p * .3})`; filt = `blur(${(p * 14).toFixed(1)}px)`; }
    }
    S.el.style.transform = css || 'none'; S.el.style.clipPath = clip; S.el.style.filter = filt || 'none';
    S.el.style.zIndex = i;
    S.upd.forEach((f) => f(t));
  });
  if (!bandOn) band.style.display = 'none';
  const f = Math.floor(t * 24); grainF.style.transform = `translate(${Math.floor(rnd(f) * 200 - 100)}px,${Math.floor(rnd(f + 9) * 200 - 100)}px)`;
  const f2 = Math.floor(t * 12); grainC.style.transform = `translate(${Math.floor(rnd(f2 + 3) * 200 - 100)}px,${Math.floor(rnd(f2 + 17) * 200 - 100)}px) rotate(${f2 % 2 ? 180 : 0}deg)`;
};
