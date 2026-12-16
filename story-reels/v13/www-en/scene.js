/* SCENE: "Type your website without www" (EN). Black desk, white paper, pink only for the marker, the yarn and the ball.
   Images: Krea new (bread, night shop), Krea old reused as halftone cut-outs (typewriter, magnifier, laptop),
   internet: The Met Open Access CC0 trade card (Lachaise, Paris, January 1835). Mock screens labelled "Illustration". */
const SHOWCASE = new URLSearchParams(location.search).has('test');
const WD = WORDS, T = (w, n) => wordT(WD, w, n);
const DUR = (WD.at(-1)?.end || 26.8) + 1.4;

// ---------------------------------------------------------------- set and light
const key = lamp(scene, { dir: [-.9, 1.25, 1.0], color: 0xfff4e8, intensity: 3.1, size: .16, span: 8 });
const sky = lamp(scene, { dir: [.35, 1.3, .3], color: 0xdfe8f2, intensity: .9, size: 1.0, span: 8, map: 2048, bias: -.001 });
scene.add(new THREE.HemisphereLight(0xf4f2ee, 0x202022, .5));
scene.add(desk('#1a1a1c'));

const im = Object.fromEntries(await Promise.all(Object.entries({ bread: 'krea-bread.png', night: 'krea-night.png', type: 'typewriter.png', mag: 'magnifier.png', lap: 'laptop.png', card: 'met-DP806879.jpg' })
  .map(async ([k, f]) => [k, await loadImg(IMG + f)])));

// ---------------------------------------------------------------- station A: the phone, the headline, the typewriter
const ph = phone3d({ w: 1.62 }); ph.position.set(0, 0, .55); ph.rotation.y = -.06; scene.add(ph);
const breadCv = colour(im.bread, { w: 700, crop: [.05, .1, .8, .8] });
const URL1 = 'citybakery.ba', URL2 = 'www.citybakery.ba';
function site(g, y) {
  g.drawImage(breadCv, 0, y, 720, 560); const G = g.createLinearGradient(0, y + 300, 0, y + 560); G.addColorStop(0, 'rgba(0,0,0,0)'); G.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = G; g.fillRect(0, y, 720, 560);
  g.fillStyle = '#fff'; g.font = '800 64px Inter, Arial'; g.fillText('City Bakery', 44, y + 520);
  g.fillStyle = '#111'; g.font = '600 40px Inter, Arial'; g.fillText('Fresh bread', 44, y + 650); g.fillText('every morning.', 44, y + 700);
  g.fillStyle = '#0b0b0c'; g.beginPath(); g.roundRect(44, y + 760, 300, 92, 46); g.fill(); g.fillStyle = '#fff'; g.font = '700 34px Inter, Arial'; g.fillText('Order now', 104, y + 818);
  g.fillStyle = '#e9e9ec'; [0, 1, 2].forEach((i) => { g.beginPath(); g.roundRect(44, y + 910 + i * 70, 630 - i * 120, 26, 13); g.fill(); });
}
function error(g, y) {
  g.fillStyle = '#5f6368'; g.beginPath(); g.roundRect(60, y + 120, 110, 130, 12); g.fill(); g.fillStyle = '#fff'; g.fillRect(84, y + 160, 22, 8); g.fillRect(124, y + 160, 22, 8); g.fillRect(90, y + 205, 50, 8);
  g.fillStyle = '#202124'; g.font = '600 52px Inter, Arial'; g.fillText('This site can\u2019t', 60, y + 340); g.fillText('be reached', 60, y + 404);
  g.fillStyle = '#5f6368'; g.font = '500 32px Inter, Arial'; g.fillText('Check if there is a typo in', 60, y + 480); g.fillText(URL2 + '.', 60, y + 522);
  g.font = '500 24px Inter, Arial'; g.fillText('DNS_PROBE_FINISHED_NXDOMAIN', 60, y + 610);
  g.fillStyle = '#1a73e8'; g.beginPath(); g.roundRect(60, y + 680, 200, 80, 40); g.fill(); g.fillStyle = '#fff'; g.font = '700 30px Inter, Arial'; g.fillText('Reload', 112, y + 730);
}
const typed = (s, t0, t1, t) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));
let scrKey = '';
const tTy1 = [.05, 1.75], tOpen = T('open') - .25, tTy2 = [T('type', 2) - .1, T('www.', 2) + .3], tErr = T('error') - .35;
function screenAt(t) {
  let url, caret = false, body = null;
  if (t < tTy1[1] + .1) { url = typed(URL1, ...tTy1, t); caret = true; }
  else if (t < tOpen) { url = URL1; caret = Math.floor(t * 3) % 2 === 0; }
  else if (t < tTy2[0]) { url = URL1; body = site; }
  else if (t < tErr) { url = typed(URL2, ...tTy2, t); caret = t < tTy2[1] + .2 || Math.floor(t * 3) % 2 === 0; }
  else { url = URL2; body = error; }
  const k = url + caret + (body ? body.name : '');
  if (k !== scrKey) { scrKey = k; browser(ph.screen.getContext('2d'), ph.SW, ph.SH, url, { caret, body }); ph.refresh(); }
}
for (let i = 0; i < URL1.length; i += 2) cue(lerp(...tTy1, i / URL1.length), 'type' + (1 + i % 2), -14, 1 + (i % 3) * .04);
for (let i = 0; i < URL2.length; i += 2) cue(lerp(...tTy2, i / URL2.length), 'type' + (1 + i % 2), -14, 1 + (i % 3) * .04);
cue(tOpen, 'success', -12); cue(tErr, 'error', -11);

const H1 = headline(['Type your website', 'without www.'], { width: 3.7, highlight: 'www.' }), H1u = popup(H1, { x: 0, z: -1.35, lean: .32 });
H1.position.y = H1.userData.height / 2 + .05; scene.add(H1u);
const tw = cutout(halftone(grey(im.type, { w: 900 }), { pitch: 11, gamma: 1.1 }), { width: 1.75, base: true }), twU = popup(tw, { x: -2.0, z: .55, lean: .25, yaw: .45 }); scene.add(twU);
const mag = cutout(halftone(grey(im.mag, { w: 800 }), { pitch: 11 }), { width: 1.45, base: true }), magU = popup(mag, { x: 1.95, z: -.1, lean: .2, yaw: -.4 }); scene.add(magU);
const five = flat(strip('5 SECONDS', { size: .15, bg: '#ff3d8b', fg: '#ffffff', seed: 3 })); five.position.set(1.3, .02, 1.2); scene.add(five);
const ill = flat(strip('ILLUSTRATION', { size: .075, seed: 5 })); ill.position.set(-1.35, .016, 1.75); ill.rotation.y = .06; scene.add(ill);
const night = print(grey(im.night, { w: 760, crop: [0, .12, 1, .7], contrast: 1.25, bright: 1.35 }), { width: 2.9, pitch: 10, seed: 7 }), nightU = popup(night, { x: .15, z: -1.7, lean: .2 });
night.position.y = night.userData.size[1] / 2 + .05; scene.add(nightU);
const nothing = flat(strip('NOTHING THERE', { size: .14, seed: 9 })); nothing.position.set(1.25, .02, -.65); nothing.rotation.y = -.08; scene.add(nothing);

// the two addresses, one yarn each, both into the phone
const sA = flat(strip(URL1, { size: .16, seed: 11 })), sB = flat(strip(URL2, { size: .16, seed: 12 }));
sA.position.set(-2.55, .02, 1.6); sA.rotation.y = .12; sB.position.set(2.45, .02, -.35); sB.rotation.y = -.1; scene.add(sA, sB);
const yA = thread(.026), yB = thread(.026); scene.add(yA, yB);

// ---------------------------------------------------------------- station D: flyer, the 1835 trade card, a note from memory
const DX = 7.2;
const flyerCv = canvas(900, 1260, (g, w, h) => {
  g.fillStyle = PAPER; g.fillRect(0, 0, w, h); const ht = halftone(grey(im.bread, { w: 820, crop: [.05, .05, .9, .75] }), { pitch: 9 }); g.drawImage(ht, 40, 40, 820, 560);
  g.fillStyle = INK; g.font = '400 112px "Archivo Black"'; g.fillText('FRESH', 40, 740); g.fillText('BREAD', 40, 860);
  g.font = '500 54px Newsreader'; g.fillText('every morning from 6', 44, 950); g.fillStyle = '#ff3d8b'; g.fillRect(40, 1040, 820, 120); g.fillStyle = '#fff'; g.font = '400 64px "Archivo Black"'; g.fillText(URL1, 70, 1125);
});
const flyer = flat(sheet(rectCut(2.1, 2.94, 21), { tex: texture(flyerCv), box: [-1.05, -1.47, 1.05, 1.47] })); flyer.position.set(DX - 1.85, .012, -.2); flyer.rotation.y = .14; scene.add(flyer);
const tc = flat(print(grey(im.card, { w: 900, crop: [.03, .04, .94, .86], contrast: 1.2 }), { width: 2.3, pitch: 8, seed: 23 })); tc.position.set(DX + .65, .02, -.65); tc.rotation.y = -.09; scene.add(tc);
const tcl = flat(strip('BUSINESS CARD, PARIS 1835', { size: .085, seed: 24 })); tcl.position.set(DX + .7, .03, .38); tcl.rotation.y = -.05; scene.add(tcl);
const noteCv = canvas(700, 600, (g, w, h) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.font = 'italic 500 86px Newsreader'; g.fillText('city bakery', 50, 230); g.fillText('.ba ? .com ?', 50, 350); g.strokeStyle = '#ff3d8b'; g.lineWidth = 9; g.beginPath(); g.ellipse(245, 320, 205, 70, -.05, 0, 6.283); g.stroke(); });
const note = flat(sheet(rectCut(1.5, 1.29, 31), { tex: texture(noteCv), box: [-.75, -.645, .75, .645] })); note.position.set(DX + .45, .025, 1.55); note.rotation.y = .1; scene.add(note);
const lapCut = cutout(halftone(grey(im.lap, { w: 900 }), { pitch: 11 }), { width: 2.2, base: true });

// ---------------------------------------------------------------- station E: the fix. DNS record + redirect, the host
const EX = 13.4;
const dA = flat(strip(URL2, { size: .17, seed: 41 })), dB = flat(strip(URL1, { size: .17, seed: 42 }));
dA.position.set(EX - .55, .02, -1.25); dB.position.set(EX + .55, .02, 1.05); dA.rotation.y = .05; dB.rotation.y = -.06; scene.add(dA, dB);
const tagDNS = flat(strip('1 DNS RECORD', { size: .15, bg: '#ff3d8b', fg: '#fff', seed: 43 })); tagDNS.position.set(EX - .75, .03, -.6); scene.add(tagDNS);
const tagRD = flat(strip('2 REDIRECT', { size: .15, bg: '#ff3d8b', fg: '#fff', seed: 44 })); tagRD.position.set(EX + .25, .03, .2); tagRD.rotation.y = -.25; scene.add(tagRD);
const yR = thread(.03); scene.add(yR);
const lapU = popup(lapCut, { x: EX + 1.3, z: -2.0, lean: .25, yaw: -.35 }); scene.add(lapU);
const host = flat(strip('YOUR HOST', { size: .12, seed: 45 })); host.position.set(EX + 1.3, .02, -1.05); scene.add(host);

// ---------------------------------------------------------------- station G (test only): the graph, yarn on grid paper + a count-up
const GX = 19.0, gp = flat(sheet(rectCut(3.4, 2.6, 51), { tex: texture(gridPaper()), box: [-1.7, -1.3, 1.7, 1.3] })); gp.position.set(GX, .012, .1); scene.add(gp);
const yG = thread(.03); scene.add(yG);
const numCv = canvas(900, 260), numTx = texture(numCv), num = flat(sheet(rectCut(2.2, .64, 52), { tex: numTx, box: [-1.1, -.32, 1.1, .32] })); num.position.set(GX - .35, .03, -1.55); scene.add(num);
let numLast = -1; const drawNum = (v) => { v = Math.round(v); if (v === numLast) return; numLast = v; const g = numCv.getContext('2d'); g.fillStyle = PAPER; g.fillRect(0, 0, 900, 260); g.fillStyle = INK; g.font = '400 150px "Archivo Black"'; g.fillText(v.toLocaleString('en-US'), 40, 190); g.fillStyle = '#8c8c91'; g.font = '500 54px Newsreader'; g.fillText('example', 640, 190); numTx.needsUpdate = true; };

// ---------------------------------------------------------------- station F: the ask
const FX = SHOWCASE ? 25 : 19.2;
const H2 = headline(['Comment', 'WWW'], { width: 3.6, highlight: 'WWW' }), H2u = popup(H2, { x: FX, z: -.9, lean: .3 }); H2.position.y = H2.userData.height / 2 + .05; scene.add(H2u);
const sub = flat(strip("I'LL SEND YOU THE STEPS", { size: .13, seed: 61 })); sub.position.set(FX, .02, .45); scene.add(sub);

// ---------------------------------------------------------------- timeline
const tFive = T('Five') - .05, tBoth = T('Both'), tNoth = T('everyone') - .2, tFly = T('flyer') - .3, tDNS = T('DNS') - .1, tRD = T('redirect') - .1, tHost = T('host') - .25, tCom = T('Comment') - .25;
// test version: the graph gets its own 4 s before the ask
const tG = tCom, GL = SHOWCASE ? 4.2 : 0, S = (t) => t >= tG ? t - GL : t;            // S(t): scene time for the voice-timed parts
const END = DUR + GL;
cue(.02, 'pop', -12); cue(.3, 'pop', -14, 1.1); cue(T('www.') + .02, 'swish', -14, 1.3); cue(tFive, 'thud', -10); cue(T('Does') - .3, 'pop', -14);
cue(tBoth - .2, 'woosh', -15); cue(tNoth, 'pop', -12, .9); cue(T('And') - .1, 'woosh', -13); cue(T('fix') - .4, 'woosh', -13); cue(tDNS, 'thud', -11); cue(tRD + .02, 'thud', -11, 1.1); cue(tHost, 'pop', -14);
cue(tCom + GL, 'woosh', -13); cue(T('WWW') + GL, 'swish', -12, 1.2);
if (SHOWCASE) { cue(tG + .1, 'woosh', -13); cue(tG + .7, 'riser', -16); }

const pA = () => ph.localToWorld(ph.at(360, 142)), pS = () => ph.localToWorld(ph.at(360, 700));
const top = (o, dx = 0, dz = 0) => () => { const b = new THREE.Box3().setFromObject(o); return new V3((b.min.x + b.max.x) / 2 + dx, b.max.y, (b.min.z + b.max.z) / 2 + dz); };
const onFlat = (o, dx = 0, dz = 0) => () => o.position.clone().add(new V3(dx, .02, dz));
const stops = [
  [T('Type'), pA], [T('www.') + .05, top(H1, .95, .05), { arc: .5 }], [T('seconds'), onFlat(five)], [T('open'), pS],
  [T('www.', 2), pA], [tBoth + .1, onFlat(sA, .2)], [T('land'), onFlat(sB, -.3)], [T('page'), pS],
  [T('error'), pS], [T('nothing'), onFlat(nothing, -.4)],
  [T('flyer'), onFlat(flyer, .2, .5)], [T('business'), onFlat(tc, -.3, .25)], [T('memory'), onFlat(note, -.25)],
  [T('DNS'), onFlat(tagDNS, -.35)], [T('redirect'), onFlat(tagRD)], [T('host'), onFlat(host)],
];
if (SHOWCASE) stops.push([tG + .9, () => new V3(GX - 1.15, .03, .75)], [tG + 3.2, () => new V3(GX + 1.25, .03, -.85), { arc: 1.6 }]);
stops.push([T('WWW') + GL, top(H2, .55, .05), { arc: .7 }]);
const ball = followBall(stops.map(([t, p, o]) => [t >= tG && !(o && o.g) && SHOWCASE && t < tG + .01 ? t : t, p, o]).map(([t, p, o], i, a) => [t, p, o]));

const capG = groupWords(WD, { max: 3, pink: ['www', 'www.', 'nothing', 'dns', 'redirect', 'www,'] }).map(([a, b, s]) => a >= tG ? [a + GL, b + GL, s] : [a, b, s]);
if (SHOWCASE) capG.push([tG, tG + GL, 'test: *graph*']);
const caps = captions(capG.sort((a, b) => a[0] - b[0]));

// camera keys: [t, x, y, z, dist, el, az]
const CK = [
  [0, 0, .5, .1, 10.4, 46, -8], [3.0, 0, .45, .15, 9.6, 50, -3],
  [tOpen - .2, 0, 0, .75, 7.4, 70, 2], [T('www.', 2), .05, 0, .8, 7.0, 74, -2],
  [tBoth + .5, 0, 0, .35, 11.6, 78, 6], [T('page') + .3, 0, 0, .35, 11.2, 77, 3],
  [tErr + .5, 0, 0, .85, 7.2, 70, -2], [tNoth + .4, .1, .9, -1.3, 8.6, 30, -9], [T('nothing') + .4, .2, .8, -1.2, 8.2, 31, -4],
  [tFly - .1, DX - .3, .1, .25, 8.8, 50, 12], [T('memory') + .3, DX + .1, .1, .3, 8.4, 54, -4],
  [tDNS - .2, EX, .1, .2, 10.2, 58, -10], [tHost + .4, EX + .2, .2, -.1, 9.8, 50, 6],
];
if (SHOWCASE) CK.push([tG + .7, GX, .1, -.1, 8.4, 58, -6], [tG + GL - .4, GX + .2, .1, -.1, 8.0, 54, 4]);
CK.push([tCom + GL + .5, FX, .5, .05, 8.8, 36, 5], [END, FX, .45, .1, 8.2, 40, -2]);
const cam = (i, t) => keys(CK.map((k) => [k[0], k[i]]), t);

function draw(t) {
  const s = S(t);                                                       // voice time
  screenAt(Math.min(s, 30));
  H1u.open(t < tBoth - .3 ? 1 + jitter(1, t, .004) : clamp(1 - poses([.3, .7, 1], t, tBoth - .3)));
  H1.userData.swipe(smooth(T('www.') - .05, T('www.') + .35, onTwos(t)));
  twU.open(poses(POP, t, .25)); twU.visible = t < tBoth + .4;
  magU.open(t < tBoth - .3 ? poses(POP, t, T('Does') - .25) : clamp(1 - poses([.3, .7, 1], t, tBoth - .3)));
  const kf = poses([1, .35, .06, 0], t, tFive); five.visible = t >= tFive; five.position.y = .02 + kf * 1.4; five.rotation.z = kf * .3;
  nightU.open(poses(POP, t, tNoth)); nightU.visible = t >= tNoth - .05;
  const kn = poses([1, .3, 0], t, T('nothing') - .1); nothing.visible = t >= T('nothing') - .1; nothing.position.y = .02 + kn;
  // yarn: from each address to the phone, the www one goes slack and falls off at the error
  const pp = ph.position, a0 = sA.position, b0 = sB.position, kA = smooth(tBoth - .1, tBoth + .5, onTwos(t)), kB = smooth(T('land') - .1, T('land') + .5, onTwos(t));
  const lay = (y, a, k, slack) => { const P = []; for (let i = 0; i <= 24; i++) { const u = i / 24 * k; P.push([lerp(a.x, pp.x, u), .03 + Math.sin(u * Math.PI) * (slack ? .05 : .35), lerp(a.z, pp.z, u) + (slack ? Math.sin(u * 9) * .08 : 0)]); } y.lay(P, 2); };
  yA.visible = kA > 0 && t < tFly; yB.visible = kB > 0 && t < tFly;
  if (yA.visible) lay(yA, a0, kA, false); if (yB.visible) lay(yB, b0, t > tErr ? kB * (1 - smooth(tErr, tErr + .6, onTwos(t)) * .55) : kB, t > tErr);
  // station D
  [[flyer, tFly], [tc, T('business') - .25], [tcl, T('business')], [note, T('memory') - .3]].forEach(([o, a], i) => { const k = poses([1, .4, .08, 0], t, a); o.visible = t >= a; o.position.y = (i === 1 ? .02 : .015) + k * 1.6; o.rotation.z = k * (i % 2 ? -.4 : .35); if (k) cue; });
  // station E
  [[tagDNS, tDNS], [tagRD, tRD]].forEach(([o, a]) => { const k = poses([1, .35, .05, 0], t, a); o.visible = t >= a; o.position.y = .03 + k * 1.3; });
  lapU.open(poses(POP, t, tHost)); lapU.visible = t >= tHost - .05;
  const kR = smooth(tRD, tRD + .7, onTwos(t)); yR.visible = kR > 0; if (yR.visible) { const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30 * kR; P.push([lerp(dA.position.x + .9, dB.position.x - .2, u), .03 + Math.sin(u * Math.PI) * .45, lerp(dA.position.z + .2, dB.position.z - .25, u)]); } yR.lay(P, 2); }
  // graph (test)
  if (SHOWCASE) { const kg = smooth(tG + .5, tG + 3.3, t); yG.visible = kg > 0; if (yG.visible) { const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40 * kg, v = Math.pow(u, 2.2); P.push([GX - 1.4 + u * 2.7, .03, .95 - v * 1.85 + Math.sin(u * 23) * .03]); } yG.lay(P, 1); } drawNum(Math.pow(kg, 2.2) * 1000); }
  // the ask
  H2u.open(t < tCom + GL ? 0 : poses(POP, t, tCom + GL)); H2.userData.swipe(smooth(T('WWW') + GL, T('WWW') + GL + .45, onTwos(t)));
  const ks = poses([1, .35, .05, 0], t, T('send') + GL - .2); sub.visible = t >= T('send') + GL - .2; sub.position.y = .02 + ks * 1.3;
  ball(t); caps(t);
  const tgt = { x: cam(1, t), y: cam(2, t), z: cam(3, t) };
  aim({ ...tgt, dist: cam(4, t), el: cam(5, t), az: cam(6, t), fov: 36 });
  moveLamp(key, tgt.x, tgt.z, 7); moveLamp(sky, tgt.x, tgt.z, 7);
  const f = new V3(tgt.x, Math.max(0, tgt.y - .3), tgt.z); develop(t, f, .75);
}
window.CUES = CUES.filter((c) => c[0] < END);
window.VIDEO = { w: W, h: H, duration: +END.toFixed(3) };
window.seek = (t) => draw(Math.max(0, Math.min(t, END - .001)));
window.seek(+(new URLSearchParams(location.search).get('t') || 0));
