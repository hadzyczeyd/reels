// shared helpers for the silent reels (rules v4): seek(t) pages, 1080x1920, z-one.dev palette, Geist
const Z = { dark: '#0B0C0D', dark2: '#121416', light: '#F7F7F8', light2: '#EDEDF0', pink: '#FF4FA3', grey: '#8A8A94', text: '#EDEDEB' };
const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eout = x => 1 - Math.pow(1 - clamp(x), 3), ein = x => Math.pow(clamp(x), 3);
const expo = x => (x = clamp(x), x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
function spring(t, w = 18, z = .62) { if (t <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); }
const stage = document.getElementById('stage');
function el(css, html = '', parent = stage, cls = '') { const d = document.createElement('div'); if (cls) d.className = cls; d.style.position = 'absolute'; Object.assign(d.style, css); d.innerHTML = html; parent.appendChild(d); return d; }
const ZMARK = (s = 60, col = Z.pink) => `<svg width="${s}" height="${s * 622 / 649}" viewBox="175 188 649 622" style="display:block"><polygon fill="${col}" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="${col}" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>`;
// film grain overlay (deterministic) + vignette
function grain(alpha = .06) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), id = g.createImageData(256, 256);
  let s = 7; for (let i = 0; i < id.data.length; i += 4) { s = (s * 16807) % 2147483647; const v = (s % 255); id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0);
  const d = el({ inset: '0', left: '0', top: '0', width: W + 'px', height: H + 'px', backgroundImage: `url(${c.toDataURL()})`, opacity: alpha, mixBlendMode: 'overlay', pointerEvents: 'none', zIndex: 50 });
  return t => { const f = Math.floor(t * 24); d.style.backgroundPosition = `${(f * 37) % 256}px ${(f * 91) % 256}px`; };
}
function vignette(a = .35) { return el({ left: '0', top: '0', width: W + 'px', height: H + 'px', background: `radial-gradient(ellipse 80% 70% at 50% 50%, transparent 55%, rgba(0,0,0,${a}) 100%)`, pointerEvents: 'none', zIndex: 49 }); }
async function ready(dur, seek) {
  await document.fonts.ready;
  await Promise.all(['700 100px Geist', '600 100px Geist', '500 40px Geist', '400 40px Geist', "500 30px 'Geist Mono'"].map(f => document.fonts.load(f)));
  window.VIDEO = { w: W, h: H, duration: dur }; window.seek = seek; seek(+(new URLSearchParams(location.search).get('t') || 0));
}
