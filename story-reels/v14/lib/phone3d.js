// phone3d.js: the 3D phone from claude-animation-skills/breakdown (MIT), rebuilt as a poster element.
// A real three.js model (back, battery + board, titanium frame, display, cover glass) on its own transparent canvas,
// standing upright facing the camera. Its screen is a live 2D canvas; it can turn, tilt and explode into layers.
//   phone3D(S, z, x, y, w, h, { screen(ctx, W, H, t), pose(t) -> {ry, rx, rz, ex, s, dy}, labels: [[text, note, part, [x,y,z], at]] })
const P3 = { PW: 3.6, PL: 7.5, PR: .62 };
function p3rr(w, l, r, hole) {
  const s = new THREE.Shape(), x = -w / 2, y = -l / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + l - r); s.absarc(x + w - r, y + l - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + l); s.absarc(x + r, y + l - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  if (hole) s.holes.push(hole); return s;
}
function p3path(w, l, r) {
  const p = new THREE.Path(), x = -w / 2, y = -l / 2;
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  p.lineTo(x + w, y + l - r); p.absarc(x + w - r, y + l - r, r, 0, Math.PI / 2);
  p.lineTo(x + r, y + l); p.absarc(x + r, y + l - r, r, Math.PI / 2, Math.PI);
  p.lineTo(x, y + r); p.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return p;
}
function p3slab(w, l, r, t, mat, bevel = .025, hole) {
  const g = new THREE.ExtrudeGeometry(p3rr(w, l, r, hole), { depth: t, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel * .8, bevelSegments: 4, curveSegments: 24 });
  g.rotateX(-Math.PI / 2); return new THREE.Mesh(g, mat);
}
function p3uv(mesh, w, l) { const g = mesh.geometry, p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / w + .5; uv[i * 2 + 1] = -p.getZ(i) / l + .5; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
function p3tex(cw, ch, draw) { const c = document.createElement('canvas'); c.width = cw; c.height = ch; if (draw) draw(c.getContext('2d'), cw, ch); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.c = c; return t; }

function phone3D(S, z, x, y, w, PH, o = {}) {
  const { PW, PL, PR } = P3;
  const cv = h('canvas', `position:absolute;left:${x - w / 2}px;top:${y - PH}px;width:${w}px;height:${PH}px`); cv.width = w; cv.height = PH;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1); R.setSize(w, PH, false); R.setClearColor(0, 0); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  const sc = new THREE.Scene(), pm = new THREE.PMREMGenerator(R);
  sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .8;
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-6, 10, 12); sc.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.4); rim.position.set(8, 4, -6); sc.add(rim);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x202020, .45));
  const cam = new THREE.PerspectiveCamera(o.fov || 20, w / PH, .5, 200); cam.position.set(0, 0, o.dist || 30); cam.lookAt(0, 0, 0);
  const parts = [], phone = new THREE.Group(), tilt = new THREE.Group(); tilt.add(phone); sc.add(tilt);
  phone.rotation.x = Math.PI / 2;   // model lies flat with the screen up; stand it up facing the camera
  const part = (y1) => { const g = new THREE.Group(); g.userData.y1 = y1; phone.add(g); parts.push(g); return g; };
  const back = part(0);
  { const m = new THREE.MeshPhysicalMaterial({ color: o.body || 0x2b2c2f, roughness: .42, metalness: .15, clearcoat: .6, clearcoatRoughness: .5 }); back.add(p3slab(PW, PL, PR, .07, m));
    const ringM = new THREE.MeshStandardMaterial({ color: 0xc4c8ce, metalness: 1, roughness: .35 });
    const mag = new THREE.Mesh(new THREE.TorusGeometry(1.05, .07, 16, 96), ringM); mag.rotation.x = Math.PI / 2; mag.scale.z = .5; mag.position.set(0, .11, .35); back.add(mag);
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .05, 64), new THREE.MeshStandardMaterial({ color: 0x8d8d8d, metalness: .9, roughness: .4 })); coil.position.set(0, .1, .35); back.add(coil); }
  const inner = part(1.6);
  { const batT = p3tex(520, 760, (c, W2, H2) => { c.fillStyle = '#202124'; c.fillRect(0, 0, W2, H2); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 3; c.strokeRect(24, 24, W2 - 48, H2 - 48); c.fillStyle = '#ddd'; c.font = "800 46px 'Inter Tight'"; c.fillText('Li-ion', 60, 120); c.fillStyle = PINK; c.fillRect(60, H2 - 110, 70, 8); });
    const bat = p3slab(2.7, 3.95, .28, .16, new THREE.MeshStandardMaterial({ map: batT, roughness: .55, metalness: .2 }), .02); p3uv(bat, 2.7, 3.95); bat.position.set(.18, 0, 1.25); inner.add(bat);
    const pcbT = p3tex(600, 480, (c, W2, H2) => { c.fillStyle = '#1c1c1c'; c.fillRect(0, 0, W2, H2); c.strokeStyle = 'rgba(200,200,200,.45)'; c.lineWidth = 2; for (let i = 0; i < 26; i++) { const yy = 20 + i * 17; c.beginPath(); c.moveTo(10, yy); c.lineTo(150 + (i * 37) % 200, yy); c.lineTo(180 + (i * 37) % 200, yy + 14); c.lineTo(W2 - 20, yy + 14); c.stroke(); } });
    const pcb = p3slab(3.05, 2.55, .3, .06, new THREE.MeshStandardMaterial({ map: pcbT, roughness: .6, metalness: .3 }), .015); p3uv(pcb, 3.05, 2.55); pcb.position.set(.05, 0, -2.25); inner.add(pcb);
    const sh = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, metalness: 1, roughness: .32 }), ch = new THREE.MeshStandardMaterial({ color: 0x16181b, metalness: .4, roughness: .35 });
    const box = (a, b, c, m, px, py, pz) => { const bx = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), m); bx.position.set(px, py, pz); inner.add(bx); };
    box(1.05, .08, .95, sh, .55, .11, -2.35); box(.62, .05, .62, ch, .55, .165, -2.35); box(.55, .07, .4, sh, -.6, .1, -1.55); box(.7, .06, .3, sh, .6, .1, -1.35); }
  const frame = part(3.05);
  { const fm = new THREE.MeshStandardMaterial({ color: 0xa9adb3, metalness: 1, roughness: .3 });
    frame.add(p3slab(PW + .06, PL + .06, PR + .03, .4, fm, .04, p3path(PW - .22, PL - .22, PR - .1)));
    const btn = (zz, len, sx) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.08, .12, len), fm); b.position.set(sx, .18, zz); frame.add(b); };
    btn(-1.9, .45, -PW / 2 - .07); btn(-1.25, .7, -PW / 2 - .07); btn(-.45, .7, -PW / 2 - .07); btn(-1.3, 1.0, PW / 2 + .07); }
  const disp = part(4.4);
  const scrT = p3tex(720, 1500);
  { disp.add(p3slab(PW - .12, PL - .12, PR - .06, .05, new THREE.MeshStandardMaterial({ color: 0x050506, roughness: .25, metalness: .2 }), .01));
    const scr = p3slab(PW - .3, PL - .3, PR - .15, .01, new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false }), 0);
    p3uv(scr, PW - .3, PL - .3); scr.position.y = .055; disp.add(scr); }
  const glass = part(5.65);
  { const gm = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .14, roughness: .04, clearcoat: 1, clearcoatRoughness: .03, depthWrite: false });
    glass.add(p3slab(PW - .04, PL - .04, PR - .02, .05, gm, .03));
    glass.add(new THREE.LineSegments(new THREE.EdgesGeometry(glass.children[0].geometry, 30), new THREE.LineBasicMaterial({ color: 0xdddddd, transparent: true, opacity: .5 }))); }
  const Y0 = [0, .07, 0, .38, .44], ORDER = [4, 3, 2, 1, 0];
  // labels with leader lines for the exploded view
  const lab = h('div', `position:absolute;left:${x - w / 2}px;top:${y - PH}px;width:${w}px;height:${PH}px;pointer-events:none`);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('width', w); svg.setAttribute('height', PH); svg.style.cssText = 'position:absolute;inset:0;overflow:visible'; lab.appendChild(svg);
  const L = (o.labels || []).map(([t1, t2, pi, an, at, lx, ly]) => {
    const ln = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); ln.setAttribute('fill', 'none'); ln.setAttribute('stroke', S.dark ? '#fff' : '#111'); ln.setAttribute('stroke-width', 2); svg.appendChild(ln);
    const dt = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dt.setAttribute('r', 7); dt.setAttribute('fill', PINK); svg.appendChild(dt);
    const d = h('div', `position:absolute;font-family:'Inter Tight';color:${S.dark ? '#fff' : '#111'};white-space:nowrap`, `<div style="font:800 30px/1 'Inter Tight';letter-spacing:-.02em">${t1}</div><div style="font:600 17px/1.5 'Inter Tight';letter-spacing:.08em;text-transform:uppercase;opacity:.7">${t2}</div>`); lab.appendChild(d);
    return { ln, dt, d, pi, an, at, lx, ly };
  });
  const v3 = new THREE.Vector3();
  const proj = (obj, p) => { v3.set(p[0], p[1], p[2]); obj.localToWorld(v3); v3.project(cam); return [(v3.x + 1) / 2 * w, (1 - v3.y) / 2 * PH]; };
  const wrap = h('div', 'position:absolute;inset:0'); wrap.append(cv, lab);
  add(S, z, wrap, (t) => {
    if (o.screen) { const c = scrT.userData.c, g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); o.screen(g, c.width, c.height, t); scrT.needsUpdate = true; }
    const p = Object.assign({ ry: 0, rx: 0, rz: 0, ex: 0, s: 1, dy: 0 }, o.pose ? o.pose(t) : {});
    parts.forEach((pt, i) => { const k = ORDER.indexOf(i), e = eio(clamp((p.ex * 1.35) - k * .07)); pt.position.y = Y0[i] + (pt.userData.y1 - Y0[i]) * e; });
    tilt.rotation.set(p.rx * Math.PI / 180, p.ry * Math.PI / 180, p.rz * Math.PI / 180); tilt.scale.setScalar(p.s); tilt.position.y = p.dy;
    sc.updateMatrixWorld(true); R.render(sc, cam);
    L.forEach((l) => {
      const a = eo((t - l.at) / .35), [ax, ay] = proj(parts[l.pi], l.an), ex2 = l.lx, ey = l.ly;
      const mx = ex2 > ax ? Math.max(ax + 30, ex2 - 80) : Math.min(ax - 30, ex2 + 80);
      const pts = [[ax, ay], [lerp(ax, mx, Math.min(1, a * 2)), lerp(ay, ey, Math.min(1, a * 2))]]; if (a > .5) pts.push([lerp(mx, ex2, (a - .5) * 2), ey]);
      l.ln.setAttribute('points', pts.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')); l.ln.style.opacity = a > 0 ? .9 : 0;
      l.dt.setAttribute('cx', ax); l.dt.setAttribute('cy', ay); l.dt.style.opacity = a > 0 ? 1 : 0;
      l.d.style.opacity = clamp((a - .6) / .4); l.d.style.left = (ex2 > ax ? ex2 + 14 : ex2 - 14) + 'px'; l.d.style.top = (ey - 18) + 'px'; l.d.style.transform = ex2 > ax ? 'none' : 'translateX(-100%)'; l.d.style.textAlign = ex2 > ax ? 'left' : 'right';
    });
  });
  return wrap;
}
// screen painters for the phone (720 x 1500 canvas)
function scrBrowser(c, W2, H2, url, page, caret) {
  c.fillStyle = page === 'dark' ? '#0b0b0c' : '#fafafa'; c.fillRect(0, 0, W2, H2);
  c.fillStyle = '#000'; c.beginPath(); c.roundRect(W2 / 2 - 110, 36, 220, 64, 32); c.fill();
  c.fillStyle = '#111'; c.font = "800 34px 'Inter Tight'"; c.fillText('9:41', 70, 80);
  c.fillStyle = '#e8e8e8'; c.beginPath(); c.roundRect(40, 140, W2 - 80, 92, 46); c.fill();
  c.fillStyle = '#111'; c.font = "700 36px 'Inter Tight'"; c.save(); c.beginPath(); c.rect(70, 140, W2 - 140, 92); c.clip(); c.fillText(url, 80, 199);
  if (caret) { const mw = c.measureText(url).width; c.fillStyle = PINK; c.fillRect(84 + mw, 160, 5, 52); } c.restore();
  if (page === 'err') {
    c.fillStyle = '#111'; c.font = "800 120px 'Inter Tight'"; c.fillText(':(', 70, 560);
    c.font = "800 70px 'Inter Tight'"; c.fillText("This site can't", 70, 720); c.fillText('be reached', 70, 800);
    c.fillStyle = '#888'; c.font = "600 30px 'Inter Tight'"; c.fillText('DNS_PROBE_FINISHED_NXDOMAIN', 70, 880);
  } else if (page === 'ok') {
    c.fillStyle = '#111'; c.beginPath(); c.roundRect(40, 290, W2 - 80, 430, 26); c.fill();
    c.font = "800 64px 'Inter Tight'"; c.fillText('Your Business', 60, 830);
    c.fillStyle = '#ddd'; c.fillRect(60, 880, 480, 22); c.fillRect(60, 925, 380, 22);
    c.fillStyle = PINK; c.beginPath(); c.roundRect(60, 1000, 300, 90, 45); c.fill();
  } else if (typeof page === 'function') page(c, W2, H2);
  else { c.fillStyle = '#e6e6e6'; c.fillRect(70, 360, 300, 26); }
}
