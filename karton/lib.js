// karton/lib.js: shared helpers for the Šeher Karton silent ads (copy of silent-reels/lib.js with the client's brand).
// seek(t) pages, 1080x1920. Palette and font from seherkarton.z-one.dev (styles.css), logo = the round stamp (pečat).
const K = { sjena: '#1c1611', sjena2: '#251d16', kraft: '#c9a47c', bakar: '#b8692f', bakarZ: '#d4854a', papir: '#efe5d7', pepeo: '#a9998a' };
const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eout = x => 1 - Math.pow(1 - clamp(x), 3), ein = x => Math.pow(clamp(x), 3);
const expo = x => (x = clamp(x), x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
function spring(t, w = 18, z = .62) { if (t <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); }
// a bounce that lands: 0 -> 1 with one hop (for things that drop onto the floor)
function drop(t, d = .45) { if (t <= 0) return 0; if (t >= d * 1.6) return 1; const k = t / d; return k < 1 ? k * k : 1 - Math.sin((k - 1) / .6 * Math.PI) * .06; }
const stage = document.getElementById('stage');
function el(css, html = '', parent = stage, cls = '') { const d = document.createElement('div'); if (cls) d.className = cls; d.style.position = 'absolute'; Object.assign(d.style, css); d.innerHTML = html; parent.appendChild(d); return d; }
function img(src, css, parent = stage) { const i = document.createElement('img'); i.src = src; i.style.position = 'absolute'; i.style.display = 'block'; Object.assign(i.style, css); parent.appendChild(i); return i; }
// deterministic shake: amplitude decays over `d` seconds after t0
function shake(t, t0, amp = 14, d = .45) { const k = t - t0; if (k < 0 || k > d) return 0; return Math.sin(k * 70) * amp * (1 - k / d); }
// typed text: show the first n characters
const typed = (s, t, t0, cps = 22) => s.slice(0, Math.max(0, Math.floor((t - t0) * cps)));
// the warm studio backdrop of the client's photos (dark brown, lighter in the middle)
function backdrop() {
  return el({ left: '0', top: '0', width: W + 'px', height: H + 'px',
    background: `radial-gradient(ellipse 85% 55% at 50% 46%, #4a3b2e 0%, #2e241b 45%, ${K.sjena} 78%, #120e0a 100%)` });
}
function grain(alpha = .05) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), id = g.createImageData(256, 256);
  let s = 7; for (let i = 0; i < id.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = (s % 255); id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0);
  const d = el({ left: '0', top: '0', width: W + 'px', height: H + 'px', backgroundImage: `url(${c.toDataURL()})`, opacity: alpha, mixBlendMode: 'overlay', pointerEvents: 'none', zIndex: 50 });
  return t => { const f = Math.floor(t * 24); d.style.backgroundPosition = `${(f * 37) % 256}px ${(f * 91) % 256}px`; };
}
function vignette(a = .4) { return el({ left: '0', top: '0', width: W + 'px', height: H + 'px', background: `radial-gradient(ellipse 80% 70% at 50% 50%, transparent 55%, rgba(0,0,0,${a}) 100%)`, pointerEvents: 'none', zIndex: 49 }); }

// Headline: lines of words; each word pops in at its own time. Words wrapped in *stars* get the copper accent.
// spec = [{ t, text }] per line. Returns update(t) and the word elements (for the ball).
function headline(lines, { top = 260, size = 104, z = 30, out = 99 } = {}) {
  const box = el({ left: '0', top: top + 'px', width: W + 'px', zIndex: z, textAlign: 'center' });
  const words = [];
  lines.forEach((ln, li) => {
    const row = el({ position: 'relative', left: '0', width: W + 'px', textAlign: 'center', whiteSpace: 'nowrap', lineHeight: '1.06', fontSize: (ln.size || size) + 'px', fontWeight: ln.weight || 800, letterSpacing: '-.035em', color: K.papir, textShadow: '0 6px 30px rgba(0,0,0,.55)', fontStretch: ln.stretch || '100%' }, '', box);
    row.style.position = 'relative';
    ln.text.split(' ').forEach((w, wi) => {
      const acc = /^\*.*\*$/.test(w); const s = document.createElement('span');
      s.textContent = acc ? w.slice(1, -1) : w; s.style.display = 'inline-block'; s.style.margin = '0 .12em';
      if (acc) s.style.color = K.bakarZ;
      row.appendChild(s); words.push({ s, t: (ln.at || ln.t) + wi * (ln.step ?? .09), line: li, acc });
    });
  });
  const upd = (t) => {
    for (const w of words) {
      const k = spring(t - w.t, 20, .6), o = clamp((t - w.t) / .08) * (1 - seg(t, out, out + .25));
      w.s.style.opacity = o; w.s.style.transform = `translateY(${(1 - k) * 60}px) scale(${.85 + .15 * k})`;
    }
  };
  return { box, words, upd };
}
// The bouncing ball: hops between targets [{t, x, y}] (page px of the point it lands on, ball sits on top).
function ball(targets, { r = 20, col = K.bakarZ, z = 40 } = {}) {
  const b = el({ width: 2 * r + 'px', height: 2 * r + 'px', borderRadius: '50%', background: col, zIndex: z, boxShadow: '0 6px 18px rgba(0,0,0,.45)' });
  return (t) => {
    if (location.search.includes('cover') || !targets.length || t < targets[0].t - .35 || t > targets[targets.length - 1].tEnd) { b.style.opacity = 0; return; }
    let i = 0; while (i < targets.length - 1 && t >= targets[i + 1].t) i++;
    const A = targets[i], B = targets[i + 1];
    let x = A.x, y = A.y, sq = 1;
    if (t < A.t) { const k = seg(t, A.t - .35, A.t); x = A.x; y = A.y - 260 * (1 - k * k); }        // falls in from above
    else if (B && t > B.t - .32) { const k = seg(t, B.t - .32, B.t); x = lerp(A.x, B.x, k); y = lerp(A.y, B.y, k) - Math.sin(k * Math.PI) * 150; }
    else { const k = t - A.t; sq = 1 - .3 * Math.exp(-k * 18) * Math.cos(k * 30); }
    b.style.opacity = 1;
    b.style.transform = `translate(${x - r}px, ${y - 2 * r}px) scale(${1 / sq}, ${sq})`; b.style.transformOrigin = '50% 100%';
  };
}
// word -> landing point for the ball (top centre of the word)
function wordPoint(w) { const r = w.s.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + 8 }; }

// End card (same on every ad): stamp lands, "Pošaljite mjere / u poruci.", Messenger pill, website.
function endCard(T, { z = 60 } = {}) {
  const wrap = el({ left: '0', top: '0', width: W + 'px', height: H + 'px', zIndex: z, opacity: 0 });
  const dim = el({ left: '0', top: '0', width: W + 'px', height: H + 'px', background: `radial-gradient(ellipse 90% 60% at 50% 45%, rgba(46,36,27,.92), rgba(18,14,10,.97))` }, '', wrap);
  const stamp = img('../assets/pecat.webp', { left: (W - 420) / 2 + 'px', top: '330px', width: '420px', height: '420px' }, wrap);
  const l1 = el({ left: '0', top: '840px', width: W + 'px', textAlign: 'center', fontSize: '100px', fontWeight: 800, letterSpacing: '-.035em', color: K.papir, lineHeight: '1.05' }, 'Pošaljite mjere<br><span style="color:' + K.bakarZ + '">u poruci.</span>', wrap);
  const pill = el({ left: '0', top: '1110px', width: W + 'px', textAlign: 'center' }, `<span style="display:inline-flex;align-items:center;gap:18px;background:${K.papir};color:${K.sjena};border-radius:60px;padding:22px 44px;font-size:44px;font-weight:700;letter-spacing:-.01em"><svg width="44" height="44" viewBox="0 0 24 24"><path fill="${K.bakar}" d="M12 2C6.4 2 2 6.1 2 11.7c0 2.9 1.2 5.5 3.2 7.3v3.6l3.3-1.8c1.1.3 2.3.5 3.5.5 5.6 0 10-4.1 10-9.7S17.6 2 12 2zm1 13l-2.6-2.7-5 2.7 5.5-5.8 2.6 2.7 5-2.7L13 15z"/></svg>Messenger</span>`, wrap);
  const site = el({ left: '0', top: '1260px', width: W + 'px', textAlign: 'center', fontSize: '50px', fontWeight: 600, color: K.kraft, letterSpacing: '.005em' }, 'seherkarton.z-one.dev', wrap);
  return (t) => {
    const k = seg(t, T, T + .35); wrap.style.opacity = k;
    const s = spring(t - (T + .15), 16, .5); stamp.style.transform = `scale(${lerp(2.2, 1, s)}) rotate(${lerp(-18, 0, s)}deg)`; stamp.style.opacity = clamp((t - T - .15) / .12);
    const a = spring(t - (T + .55), 18, .65); l1.style.opacity = clamp((t - T - .55) / .15); l1.style.transform = `translateY(${(1 - a) * 50}px)`;
    const p = spring(t - (T + 1.0), 18, .6); pill.style.opacity = clamp((t - T - 1.0) / .15); pill.style.transform = `scale(${.7 + .3 * p})`;
    site.style.opacity = clamp((t - T - 1.25) / .2);
  };
}
// dark band behind the headline so falling 3D objects never fight the text
function topShade(h = 720, a = .92) { return el({ left: '0', top: '0', width: W + 'px', height: h + 'px', zIndex: 15, pointerEvents: 'none', background: `linear-gradient(to bottom, rgba(18,14,10,${a}) 0%, rgba(18,14,10,${a * .85}) 45%, rgba(18,14,10,0) 100%)` }); }
// small "3D prikaz" / "Example" label
function tag(text, css = {}) {
  return el({ left: '60px', top: '1640px', fontSize: '28px', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: K.pepeo, border: `2px solid ${K.pepeo}55`, borderRadius: '30px', padding: '8px 20px', zIndex: 45, ...css }, text);
}
async function ready(dur, seek, waitFor = [], before = () => {}) {
  await document.fonts.ready;
  await Promise.all(['800 100px Archivo', '700 40px Archivo', '600 40px Archivo'].map(f => document.fonts.load(f)));
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  await Promise.all(waitFor); before();
  window.VIDEO = { w: W, h: H, duration: dur }; window.seek = seek; seek(+(new URLSearchParams(location.search).get('t') || 0));
}
