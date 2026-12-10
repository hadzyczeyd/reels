// box3d.mjs: 3D Šeher Karton boxes for the seek(t) reel pages (bundled to vendor/box3d.js as window.B3).
// Units are centimetres. Textures are taken from the client's real photos (assets/tex).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const loader = new THREE.TextureLoader();
const texCache = {}, pending = [];
export const loaded = () => Promise.all(pending);
function tex(url) {
  if (!texCache[url]) {
    let done; pending.push(new Promise(r => (done = r)));
    const t = loader.load(url, done, undefined, done); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    texCache[url] = t;
  }
  return texCache[url];
}
// albedo tints: the texture carries the grain, the colour multiplies it
const FINISH = {
  kraft: { map: 'kraft', color: 0xd9b48e, rough: 0.92, edge: 0x8e6c4c },
  white: { map: 'white', color: 0xf2f0ec, rough: 0.85, edge: 0xc9bba6 },
  black: { map: 'black', color: 0x55575d, rough: 0.8, edge: 0x4a4038 },
};

export function makeMaterials(base, finish = 'kraft') {
  const f = FINISH[finish];
  const outer = new THREE.MeshStandardMaterial({ map: tex(`${base}/${f.map}.jpg`), color: f.color, roughness: f.rough, metalness: 0, envMapIntensity: 0.55 });
  const inner = new THREE.MeshStandardMaterial({ map: tex(`${base}/kraft-in.jpg`), color: 0xe6c6a4, roughness: 0.95, metalness: 0, envMapIntensity: 0.45 });
  const edge = new THREE.MeshStandardMaterial({ color: f.edge, roughness: 1, metalness: 0, envMapIntensity: 0.3 });
  const set = { outer, inner, edge, finish, base };
  set.setFinish = (name) => {
    const g = FINISH[name]; set.finish = name;
    outer.map = tex(`${base}/${g.map}.jpg`); outer.color.set(g.color); outer.roughness = g.rough; outer.needsUpdate = true; edge.color.set(g.edge);
  };
  return set;
}

// a flat panel; `out` = which local face is the printed outside ('+x','-x','+y','-y','+z','-z')
const ORDER = ['+x', '-x', '+y', '-y', '+z', '-z'];
const OPP = { '+x': '-x', '-x': '+x', '+y': '-y', '-y': '+y', '+z': '-z', '-z': '+z' };
function panel(sx, sy, sz, out, M) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  const mats = ORDER.map(f => f === out ? M.outer : f === OPP[out] ? M.inner : M.edge);
  const m = new THREE.Mesh(g, mats); m.castShadow = true; m.receiveShadow = true;
  return m;
}

// One-piece mailer box: base with walls, lid hinged at the back, tuck flap at the front of the lid.
// setOpen(k): 0 = closed, 1 = lid open ~115°. Tuck flap folds in during the last part of closing.
export function mailerBox(M, { L = 30, W = 22, H = 10, t = 0.35 } = {}) {
  const root = new THREE.Group();
  const add = (m, x, y, z, p = root) => { m.position.set(x, y, z); p.add(m); return m; };
  add(panel(L, t, W, '-y', M), 0, t / 2, 0);                                  // bottom
  add(panel(L, H, t, '+z', M), 0, H / 2, W / 2 - t / 2);                       // front wall
  add(panel(L, H, t, '-z', M), 0, H / 2, -W / 2 + t / 2);                      // back wall
  add(panel(t, H, W - 2 * t, '+x', M), L / 2 - t / 2, H / 2, 0);               // right wall (rolled, double)
  add(panel(t, H, W - 2 * t, '-x', M), -L / 2 + t / 2, H / 2, 0);              // left wall
  add(panel(t * 0.9, H - 0.6, W - 3 * t, '-x', M), L / 2 - 1.5 * t, H / 2, 0);   // inner layer of the rolled side wall
  add(panel(t * 0.9, H - 0.6, W - 3 * t, '+x', M), -L / 2 + 1.5 * t, H / 2, 0);
  // lid, hinged at the top of the back wall
  const lid = new THREE.Group(); lid.position.set(0, H, -W / 2); root.add(lid);
  add(panel(L, t, W, '+y', M), 0, t / 2, W / 2, lid);
  // tuck flap at the front edge of the lid
  const tuck = new THREE.Group(); tuck.position.set(0, 0, W - 2.4 * t); lid.add(tuck);
  const th = H * 0.72;
  add(panel(L - 4 * t, t, th, '+y', M), 0, -t / 2, th / 2, tuck);
  // lid dust flaps (fold down inside the side walls)
  const dust = [];
  for (const s of [-1, 1]) {
    const d = new THREE.Group(); d.position.set(s * (L / 2 - 2.6 * t), 0, W / 2); lid.add(d);
    add(panel(t, H * 0.7, W * 0.62, s > 0 ? '-x' : '+x', M), 0, -H * 0.35, 0, d);
    dust.push({ g: d, s });
  }
  root.userData = { L, W, H };
  root.setOpen = (k) => {
    k = Math.min(1, Math.max(0, k));
    lid.rotation.x = -k * THREE.MathUtils.degToRad(115);
    const f = Math.min(1, k / 0.35);                    // tuck & dust flaps fold out in the first 35 % of opening
    tuck.rotation.x = THREE.MathUtils.degToRad(90 - f * 95);
  };
  root.setOpen(0);
  return root;
}

// Two-part box: tray + lid with an optional clear window. setLift(k): 0 = lid on, 1 = lid lifted `lift` cm.
export function lidBox(M, { L = 30, W = 30, H = 6, lidH = 3, t = 0.35, window = true, win = 0.6, lift = 14 } = {}) {
  const root = new THREE.Group();
  const add = (m, x, y, z, p = root) => { m.position.set(x, y, z); p.add(m); return m; };
  add(panel(L, t, W, '-y', M), 0, t / 2, 0);
  add(panel(L, H, t, '+z', M), 0, H / 2, W / 2 - t / 2);
  add(panel(L, H, t, '-z', M), 0, H / 2, -W / 2 + t / 2);
  add(panel(t, H, W - 2 * t, '+x', M), L / 2 - t / 2, H / 2, 0);
  add(panel(t, H, W - 2 * t, '-x', M), -L / 2 + t / 2, H / 2, 0);
  const lid = new THREE.Group(); root.add(lid);
  const LL = L + 2 * t + 0.2, LW = W + 2 * t + 0.2;
  const top = new THREE.Group(); top.position.y = lidH; lid.add(top);
  if (window) {
    const wl = L * win, ww = W * win, fz = (LW - ww) / 2, fx = (LL - wl) / 2;
    add(panel(LL, t, fz, '+y', M), 0, -t / 2, -LW / 2 + fz / 2, top);
    add(panel(LL, t, fz, '+y', M), 0, -t / 2, LW / 2 - fz / 2, top);
    add(panel(fx, t, ww, '+y', M), -LL / 2 + fx / 2, -t / 2, 0, top);
    add(panel(fx, t, ww, '+y', M), LL / 2 - fx / 2, -t / 2, 0, top);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(wl + 0.6, ww + 0.6),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.07, roughness: 0.05, metalness: 0, envMapIntensity: 1.0, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }));
    glass.rotation.x = -Math.PI / 2; glass.position.y = -t - 0.02; glass.renderOrder = 2; top.add(glass);
    root.userData.glass = glass;
  } else add(panel(LL, t, LW, '+y', M), 0, -t / 2, 0, top);
  add(panel(LL, lidH, t, '+z', M), 0, lidH / 2, LW / 2 - t / 2, lid);
  add(panel(LL, lidH, t, '-z', M), 0, lidH / 2, -LW / 2 + t / 2, lid);
  add(panel(t, lidH, LW - 2 * t, '+x', M), LL / 2 - t / 2, lidH / 2, 0, lid);
  add(panel(t, lidH, LW - 2 * t, '-x', M), -LL / 2 + t / 2, lidH / 2, 0, lid);
  const restY = H - lidH + 0.05;
  root.userData = { ...root.userData, L, W, H: H + 0.05, lid };
  root.setLift = (k) => { lid.position.y = restY + Math.max(0, k) * lift; };
  root.setLift(0);
  return root;
}

// Nine-cell divider insert for a tray (L × W × h)
export function dividers(M, { L = 28, W = 28, h = 5, t = 0.3, n = 3 } = {}) {
  const g = new THREE.Group();
  for (let i = 1; i < n; i++) {
    const a = panel(t, h, W, '+x', M); a.position.set(-L / 2 + (L / n) * i, h / 2, 0); g.add(a);
    const b = panel(L, h, t, '+z', M); b.position.set(0, h / 2, -W / 2 + (W / n) * i); g.add(b);
  }
  return g;
}

// Studio: transparent canvas over the page background, soft key light + shadow catcher.
export function studio(canvas, { w = 1080, h = 1920, fov = 30 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(fov, w / h, 1, 2000);
  const hemi = new THREE.HemisphereLight(0xfff1e0, 0x2a2018, 0.5); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, 2.2); key.position.set(-40, 80, 50); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 8; key.shadow.blurSamples = 16;
  Object.assign(key.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, near: 1, far: 250 }); key.shadow.bias = -0.0004;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd2a8, 1.0); rim.position.set(50, 30, -60); scene.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0.45 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const v = new THREE.Vector3();
  const api = {
    THREE, renderer, scene, camera, key, floor,
    look(pos, target) { camera.position.set(...pos); camera.lookAt(...target); camera.updateMatrixWorld(); },
    render() { renderer.render(scene, camera); },
    // world point -> page pixels
    project(x, y, z) { v.set(x, y, z).project(camera); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; },
  };
  return api;
}
export { THREE };
