/* ███ Z-ONE v13 additions on top of the vox kit (MIT, claude-animation-skills):
   images in, 3D phone (after breakdown), HDR reflections, the follow-ball, captions, sound cues, seek().  ███ */
const CUES = [];                                                   // [t, sound, dB, pitch, pan, trim]
const cue = (t, s, db = -6, r = 1, pan = 0, trim = null) => CUES.push([+t.toFixed(3), s, db, r, pan, trim]);

// ---------------------------------------------------------------- images
const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('image ' + src)); i.src = src; });
/** grey(img, {w, crop:[x,y,w,h] 0..1, contrast}): greyscale canvas for halftone(), alpha kept */
function grey(img, { w = 1100, crop = [0, 0, 1, 1], contrast = 1.1, bright = 1 } = {}) {
  const sx = crop[0] * img.width, sy = crop[1] * img.height, sw = crop[2] * img.width, sh = crop[3] * img.height, h = Math.round(w * sh / sw);
  return canvas(w, h, (g) => { g.filter = `grayscale(1) contrast(${contrast}) brightness(${bright})`; g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h); });
}
/** colour(img, {w, crop}): plain canvas (for screens) */
function colour(img, { w = 1100, crop = [0, 0, 1, 1] } = {}) {
  const sx = crop[0] * img.width, sy = crop[1] * img.height, sw = crop[2] * img.width, sh = crop[3] * img.height, h = Math.round(w * sh / sw);
  return canvas(w, h, (g) => g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h));
}

// ---------------------------------------------------------------- HDR reflections for the glossy things (paper stays matte)
const HDR = await new RGBELoader().loadAsync(ENV_HDR);
HDR.mapping = THREE.EquirectangularReflectionMapping;
const ENV = new THREE.PMREMGenerator(renderer).fromEquirectangular(HDR).texture;
const gloss = (color, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .18, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, envMap: ENV, envMapIntensity: 1.1, ...more });
const metal = (color, rough = .3) => new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMap: ENV, envMapIntensity: 1.2 });

// ---------------------------------------------------------------- 3D phone, lying on the desk, screen up (after /breakdown)
function rrShape2(w, l, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -l / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + l - r); s.absarc(x + w - r, y + l - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + l); s.absarc(x + r, y + l - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
}
function slab2(w, l, r, t, mat, bevel = .02) {
  const g = new THREE.ExtrudeGeometry(rrShape2(w, l, r), { depth: t, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel * .8, bevelSegments: 4, curveSegments: 24 });
  g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
}
/** phone3d({w}): returns a group. .screen = 2D canvas (SW x SH) to draw on, call .refresh() after drawing. .top = y of the glass */
function phone3d({ w = 1.62 } = {}) {
  const l = w * 2.08, r = w * .17, g = new THREE.Group(), SW = 720, SH = Math.round(SW * (l - .1) / (w - .1));
  g.add(slab2(w, l, r, .09, metal(0x1c1c1f, .28), .025));                       // titanium body
  const glass = slab2(w - .03, l - .03, r - .01, .012, gloss(0x050506, { roughness: .05 }), .006); glass.position.y = .1; g.add(glass);
  const cv = canvas(SW, SH), tx = texture(cv);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w - .07, l - .07), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, color: 0xe4e4e4 }));
  scr.rotation.x = -Math.PI / 2; scr.position.y = .124; g.add(scr);
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(w - .06, l - .06), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .07, roughness: .02, clearcoat: 1, envMap: ENV, envMapIntensity: 2.2, depthWrite: false }));
  sheen.rotation.x = -Math.PI / 2; sheen.position.y = .127; g.add(sheen);
  g.screen = cv; g.SW = SW; g.SH = SH; g.refresh = () => { tx.needsUpdate = true; }; g.top = .13; g.size = [w, l];
  /** where a point on the screen (px) sits in the phone's own space */
  g.at = (px, py) => new V3((px / SW - .5) * (w - .1), .13, (py / SH - .5) * (l - .1));
  return g;
}
/** browser(g, url, {caret, body}): draws a phone browser: status bar, address pill, then body(g, y0) */
function browser(g, W2, H2, url, { caret = false, body = null, label = 'Illustration' } = {}) {
  g.fillStyle = '#000'; g.fillRect(0, 0, W2, H2); g.save(); g.beginPath(); g.roundRect(14, 14, W2 - 28, H2 - 28, 74); g.clip();
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, W2, H2);
  g.fillStyle = '#111'; g.font = '600 30px Inter, Arial, sans-serif'; g.fillText('9:41', 52, 62);
  g.fillStyle = '#f1f1f3'; g.beginPath(); g.roundRect(30, 96, W2 - 60, 92, 46); g.fill();
  g.fillStyle = '#8c8c91'; g.beginPath(); g.arc(84, 142, 13, 0, 6.283); g.fill(); g.fillStyle = '#f1f1f3'; g.beginPath(); g.arc(84, 142, 6, 0, 6.283); g.fill();
  g.fillStyle = '#111'; g.font = '500 40px Inter, Arial, sans-serif'; g.fillText(url, 118, 156);
  if (caret) { const x = 118 + g.measureText(url).width + 4; g.fillStyle = '#ff3d8b'; g.fillRect(x, 114, 4, 54); }
  if (body) body(g, 210);
  if (label) { g.font = '600 22px Inter, Arial, sans-serif'; const lw = g.measureText(label).width + 28; g.fillStyle = 'rgba(11,11,12,.72)'; g.beginPath(); g.roundRect(W2 - lw - 26, H2 - 64, lw, 40, 20); g.fill(); g.fillStyle = '#fff'; g.fillText(label, W2 - lw - 12, H2 - 36); }
}

// ---------------------------------------------------------------- the follow-ball: lands on what the voice names, every time
/** ball(scene, stops [[t, V3 | () => V3], ...], {r}): hops between stops on the voice. returns update(t) */
function followBall(stops, { r = .13, color = '#ff3d8b', arc = 1.1, ring = true } = {}) {
  const b = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), gloss(color, { roughness: .22, clearcoatRoughness: .1 })); b.castShadow = true; scene.add(b);
  const rg = new THREE.Mesh(new THREE.RingGeometry(r * 1.6, r * 1.95, 64), new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, side: THREE.DoubleSide })); rg.rotation.x = -Math.PI / 2; scene.add(rg);
  const S = stops.map(([t, p, o = {}]) => ({ t, p, ...o })).sort((a, c) => a.t - c.t);
  S.forEach((s, i) => { if (i && s.snd !== false) cue(s.t, s.snd || 'tick2', s.db ?? -9, 1.05 + (i % 3) * .06); });
  const P = (s, t) => (typeof s.p === 'function' ? s.p(t) : s.p).clone();
  return (t) => {
    let pos, sx = 1, sy = 1, land = null;
    if (t < S[0].t) { const k = clamp(1 - (S[0].t - t) / .45), q = P(S[0], t); pos = q.clone(); pos.y = q.y + r + (1 - k * k) * 6; }
    else {
      let j = S.findIndex((s) => s.t > t); const p = S[j < 0 ? S.length - 1 : j - 1], n = j < 0 ? null : S[j];
      const a = P(p, t); pos = a.clone(); pos.y += r; land = p;
      if (n) { const d = Math.min(n.dur || .42, (n.t - p.t) * .8), k = (t - (n.t - d)) / d;
        if (k > 0) { const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, c = P(n, t), h = (n.arc ?? arc) * Math.min(1.6, .35 + a.distanceTo(c) * .28);
          pos.lerpVectors(a, c, e); pos.y += r + h * 4 * e * (1 - e); land = null; const st = Math.sin(k * Math.PI) * .2; sx = 1 - st; sy = 1 + st; } }
      if (land) { const lt = t - land.t, q = Math.exp(-lt * 9) * Math.cos(lt * 28) * .32; sx = 1 + q; sy = 1 - q; pos.y -= r * (1 - sy) * .9; }
    }
    b.position.copy(pos); b.scale.set(sx, sy, sx);
    const lt = land ? t - land.t : 9; if (ring && land && lt < .6) { const k = lt / .6; rg.visible = true; rg.material.opacity = (1 - k) * .9; rg.position.set(pos.x, pos.y - r * sy + .004, pos.z); rg.scale.setScalar(.6 + 1.8 * k); } else rg.visible = false;
  };
}

// ---------------------------------------------------------------- captions (big words, the voice's own timing)
const capEl = document.getElementById('cap');
/** captions(groups [[t0, t1, 'text with *pink*'], ...]) -> update(t) */
function captions(G) {
  let last = null; return (t) => { const g = G.find(([a, b]) => t >= a && t < b), s = g ? g[2] : ''; if (s === last) return; last = s; capEl.innerHTML = s.replace(/\*([^*]+)\*/g, '<span class="p">$1</span>'); };
}
/** groupWords(words, maxWords, breakAfter): voice words -> caption groups, a new group after punctuation */
function groupWords(WD, { max = 3, hold = .25, pink = [] } = {}) {
  const G = []; let cur = [];
  const flush = (end) => { if (!cur.length) return; const txt = cur.map((w) => pink.includes(w.text.replace(/[^\w']/g, '').toLowerCase()) ? `*${w.text}*` : w.text).join(' '); G.push([cur[0].start - .04, end, txt]); cur = []; };
  WD.forEach((w, i) => { cur.push(w); const nx = WD[i + 1]; if (cur.length >= max || /[.,?!]$/.test(w.text) || !nx) flush(nx ? Math.min(nx.start - .04, w.end + 1.2) : w.end + hold); });
  for (let i = 0; i < G.length - 1; i++) G[i][1] = Math.max(G[i][1], G[i + 1][0]);
  return G;
}
const wordT = (WD, word, n = 1) => { let c = 0; for (const w of WD) if (w.text.replace(/[^\w'.]/g, '').toLowerCase().startsWith(word.toLowerCase()) && ++c === n) return w.start; throw new Error('word not found: ' + word + ' #' + n); };
