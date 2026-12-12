/* "5x ROAS" hero reel (v12 · Z-One Motion). Shared by bs-roas and en-roas: each page sets L (texts + word indices) and WORDS (VO timings).
   One camera over 7 stations; the pink ball carries every beat; wipes switch ink/paper. */
const IMG = '../../v11/img', SITE = '../../v11/seq/scroll', FORM = '../../v11/seq/form', CUT = '../img';
const wt = i => WORDS[i][1], wr = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(wt(i)); return r; };
const DUR = L.dur;
BGS.push({ t: -1, color: C.ink });
const ST = { A: [540, 960], A2: [1840, 960], B: [1840, 3150], C: [540, 3150], D: [1190, 5350], E: [1190, 7550], F: [1190, 9750] };
const P = (s, dx = 0, dy = 0) => [ST[s][0] - 540 + dx, ST[s][1] - 960 + dy];
const ws = (s, x, y) => { const [a, b] = P(s); return toScreen(a + x, b + y); };   // station-local world point -> screen

// timing anchors
const T = {
  card1: wt(L.i.card1), card2: wt(L.i.card2), collide: wt(L.i.collide), roas: wt(L.i.roas),
  vise: wt(L.i.vise), seher: wt(L.i.title[0]), kutije: wt(L.i.kutije), mjeri: wt(L.i.mjeri),
  ad: wt(L.i.adline[0]), karusel: wt(L.i.karusel), link: wt(L.i.link), page: wt(L.i.page),
  ali: wt(L.i.ali[0]), funnel: wt(L.i.funnel[0]), t1: wt(L.i.t1), t2: wt(L.i.t2), t3: wt(L.i.t3),
  send: wt(L.i.send), sendEnd: wt(L.i.sendEnd), build: wt(L.i.build), sell: wt(L.i.eLine2[1]),
  want: wt(L.i.want[0]), comment: wt(L.i.comment), zone: wt(L.i.zone),
};
T.toA2 = T.roas + .75;                 // camera A -> A2
T.w1 = T.seher - .66;                  // wipe ink -> paper (ball on the pink bar)
T.toC = T.ad - .45;                    // camera B -> C (both paper)
T.w2 = T.page;                         // wipe paper -> ink (ball on the link)
T.inD = T.w2 + .6;
T.notif = T.sendEnd + .3;
T.map0 = T.build - .2; T.map1 = T.map0 + .85;
T.toE0 = T.map1 + 1.0; T.toE1 = T.toE0 + .55;
T.toF0 = T.want - .5; T.toF1 = T.want - .02;

// camera
cam(0, 0, { x: 540, y: 960, z: 1 });
cam(T.toA2, T.toA2 + .6, { x: ST.A2[0] });
cam(T.w1 + .49, T.w1 + .59, { x: ST.B[0], y: ST.B[1] }, x => x);
cam(T.toC, T.toC + .55, { x: ST.C[0] });
cam(T.w2 + .49, T.w2 + .59, { x: ST.D[0], y: ST.D[1] }, x => x);
cam(T.map0, T.map1, { x: 1190, y: 3050, z: .25 });
cam(T.toE0, T.toE1, { x: ST.E[0], y: ST.E[1], z: 1 });
cam(T.toF0, T.toF1, { y: ST.F[1] });

// map panels (only visible when the camera pulls back)
const panels = Object.entries({ A: C.ink, A2: C.ink, B: C.paper, C: C.paper, D: C.ink }).map(([k, col]) => {
  const [x, y] = P(k); return el({ left: x + 'px', top: y + 'px', width: '1080px', height: '1920px', background: col, borderRadius: '70px', zIndex: 0,
    boxShadow: col === C.ink ? '0 0 0 10px #2b2b2f' : '0 0 0 10px #d8d8d4', opacity: 0 }, '', world); });
UPD.push(t => { const o = clamp((0.85 - CUR.z) / .3); panels.forEach(p => p.style.opacity = o); });

const card = (parent, x, y, w, h, rot, html) => el({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: '34px', background: C.paper, overflow: 'hidden',
  boxShadow: '0 40px 90px rgba(0,0,0,.5)', zIndex: 14, transform: `rotate(${rot}deg)` }, html, parent);

// ---------- A · one ad + one sales page = 5x ROAS (ink) ----------
let fiveA, roasA;
{
  const [x, y] = P('A');
  fiveA = el({ left: x + 'px', top: y + 330 + 'px', width: '1080px', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: '660px', lineHeight: 1.15, whiteSpace: 'nowrap',
    color: 'transparent', WebkitTextStroke: '5px rgba(244,244,242,.42)', zIndex: 10 }, `<span>5</span><span class="x">x</span>`, world);
  const xs = fiveA.querySelector('.x');
  UPD.push(t => {
    const fill = spring(t - T.collide, 11, .5), on = t >= T.collide;
    fiveA.style.color = on ? C.paper : 'transparent'; xs.style.color = on ? C.pink : 'transparent';
    fiveA.style.webkitTextStroke = on ? '0px transparent' : `5px rgba(244,244,242,${.3 + .15 * Math.sin(t * 5)})`;
    fiveA.style.fontVariationSettings = `'wdth' ${on ? lerp(62, 100, fill) : lerp(92, 100, eio(seg(t, 0, 4)))}`;
    fiveA.style.transform = `scale(${on ? lerp(1.25, 1, fill) : 1 + .02 * Math.sin(t * 2)})`;
  });
  roasA = kt(world, 'ROAS', { x, y: y + 1150, size: 250, color: C.paper, times: [T.roas], mode: 'wdth', wdth: 125, ls: '0', pop: 0 });
  const sub = el({ left: x + 'px', top: y + 1430 + 'px', width: '1080px', textAlign: 'center', fontSize: '28px', color: C.grey, zIndex: 12 }, L.roasSub, world, 'mono');
  show(sub, T.roas + .35, 99, { from: 1 });
  // the two cards: one ad, one sales page
  const c1 = card(world, x + 80, y + 560, 420, 520, -5, `
    <div style="position:absolute;left:0;top:0;width:420px;height:340px;background:url(${IMG}/poklon-kraft.webp) center/cover;filter:grayscale(1) contrast(1.05)"></div>
    <div style="position:absolute;left:22px;top:22px;padding:8px 14px;border-radius:10px;background:rgba(255,255,255,.92);font:600 20px Geist;color:#111">${L.sponsored}</div>
    <div style="position:absolute;left:28px;top:372px;font:800 50px Archivo;color:${C.ink};letter-spacing:-.02em">${L.card1}</div>
    <div style="position:absolute;left:28px;top:446px;width:200px;height:16px;border-radius:8px;background:#ddd"></div>`);
  const c2 = card(world, x + 580, y + 560, 420, 520, 5, `
    <div style="position:absolute;left:0;top:0;width:420px;height:340px;background:url(${SITE}/0000.jpg) center top/cover"></div>
    <div style="position:absolute;left:28px;top:372px;font:800 50px Archivo;color:${C.ink};letter-spacing:-.02em">${L.card2}</div>
    <div style="position:absolute;left:28px;top:446px;width:240px;height:16px;border-radius:8px;background:#ddd"></div>`);
  const plus = el({ left: x + 490 + 'px', top: y + 760 + 'px', width: '100px', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: '110px', color: C.pink, zIndex: 15 }, '+', world);
  const burst = el({ left: x + 540 - 300 + 'px', top: y + 820 - 300 + 'px', width: '600px', height: '600px', borderRadius: '50%', border: `14px solid ${C.pink}`, zIndex: 16, boxSizing: 'border-box' }, '', world);
  [[c1, T.card1, -5, 1], [c2, T.card2, 5, -1]].forEach(([c, t0, rot, dir]) => UPD.push(t => {
    const a = spring(t - t0, 13, .55), g = eio(seg(t, T.collide - .28, T.collide));
    c.style.visibility = t < t0 || t > T.collide ? 'hidden' : 'visible';
    c.style.opacity = clamp((t - t0) / .1);
    c.style.transform = `translate(${dir * g * 250}px, ${(1 - a) * 300}px) rotate(${rot * (1 - g) + (1 - a) * rot * 3}deg) scale(${lerp(.7, 1, a) * (1 - .6 * g)})`;
  }));
  UPD.push(t => { const a = spring(t - (T.card2 - .25), 16, .5); plus.style.visibility = t < T.card2 - .25 || t > T.collide ? 'hidden' : 'visible'; plus.style.transform = `scale(${a}) rotate(${(1 - a) * 90}deg)`;
    const b = seg(t, T.collide, T.collide + .55); burst.style.visibility = b > 0 && b < 1 ? 'visible' : 'hidden'; burst.style.transform = `scale(${.2 + 1.8 * eout(b)})`; burst.style.opacity = 1 - b; });
  cue(T.card1, 'pop', -15); cue(T.card2, 'pop', -15, 1.1); cue(T.card2 - .25, 'tick3', -18);
  cue(T.collide - .3, 'woosh', -16); cue(T.collide, 'boom', -13, 1, 0, 1.8);
  ballKey(T.card1 - .5, [540, -80], { silent: true, fly: .01 });
  ballKey(T.card1, c1, { fly: .5, hop: 120 });
  ballKey(T.card2, c2, { fly: .5, hop: 260 });
  ballKey(T.collide + .05, () => { const r = fiveA.getBoundingClientRect(); return [r.left + r.width / 2, r.top + 70]; }, { fly: .35, hop: 200, snd: 'thud' });
  ballKey(T.roas + .05, roasA.words[0].s, { fly: .45, hop: 160 });
}
// ---------- A2 · five times more than the ad cost (ink) ----------
let barP;
{
  const [x, y] = P('A2');
  kt(world, L.a2line, { x: x + 40, w: 1000, y: y + 230, size: 94, color: C.paper, times: wr(...L.i.a2line), lh: 1.05 });
  const base = y + 1640;
  const barG = el({ left: x + 210 + 'px', top: base - 150 + 'px', width: '260px', height: '150px', background: '#3a3a3e', borderRadius: '18px 18px 0 0', zIndex: 12, transformOrigin: '50% 100%' }, '', world);
  barP = el({ left: x + 610 + 'px', top: base - 750 + 'px', width: '260px', height: '750px', background: C.pink, borderRadius: '18px 18px 0 0', zIndex: 12, transformOrigin: '50% 100%' }, '', world);
  el({ left: x + 120 + 'px', top: base + 'px', width: '840px', height: '6px', background: 'rgba(244,244,242,.35)', zIndex: 12 }, '', world);
  const vG = el({ left: x + 210 + 'px', top: base - 290 + 'px', width: '260px', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: '110px', color: C.grey, zIndex: 12 }, '1x', world);
  const vP = el({ left: x + 610 + 'px', top: base - 890 + 'px', width: '260px', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 900, fontSize: '110px', color: C.paper, zIndex: 12 }, '5x', world);
  L.bars.forEach((s, i) => el({ left: x + (i ? 560 : 160) + 'px', top: base + 30 + 'px', width: '360px', textAlign: 'center', fontSize: '28px', lineHeight: 1.35, color: i ? C.paper : C.grey, zIndex: 12 }, s, world, 'mono'));
  const tG = T.toA2 + .45, tP = T.vise;
  UPD.push(t => {
    barG.style.transform = `scaleY(${spring(t - tG, 12, .6)})`;
    const k = spring(t - tP, 7, .62); barP.style.transform = `scaleY(${Math.max(0, k)})`;
    vG.style.opacity = clamp((t - tG - .2) / .2); vP.style.opacity = clamp((t - tP - .35) / .2);
    vP.style.transform = `translateY(${(1 - k) * 600}px)`;
  });
  cue(tG, 'pop', -16); cue(tP, 'riser', -18); cue(tP + .5, 'hit', -15);
  ballKey(tG + .25, () => { const r = barG.getBoundingClientRect(); return [r.left + r.width / 2, r.top - BR - 4]; }, { fly: .55, hop: 300 });
  ballKey(tP + .02, () => { const r = barP.getBoundingClientRect(); return [r.left + r.width / 2, r.top - BR - 4]; }, { fly: .3, hop: 140 });
}
wipe(T.w1, C.paper, .6);
// ---------- B · the client (paper) ----------
let topBox;
{
  const [x, y] = P('B');
  const stamp = img(`${IMG}/pecat.webp`, { left: x + 430 + 'px', top: y + 170 + 'px', width: '220px', height: '220px', zIndex: 14 }, world);
  UPD.push(t => { const a = t - (T.seher + .15), k = spring(a, 15, .45); stamp.style.visibility = a > 0 ? 'visible' : 'hidden'; stamp.style.transform = `scale(${lerp(2.2, 1, k)}) rotate(${(1 - k) * -25}deg)`; stamp.style.opacity = clamp(a / .1); });
  cue(T.seher + .25, 'thud', -13);
  kt(world, L.title, { x, y: y + 420, size: 132, color: C.ink, times: wr(...L.i.title), mode: 'wdth', wdth: 100, ls: '-.01em' });
  kt(world, L.sub, { x: x + 20, w: 1040, y: y + 600, size: 70, color: C.ink, times: wr(...L.i.sub), lh: 1.05 });
  const boxes = [['slanje-crna.webp', 560, 1310, 0], ['poklopac-prozor-kraft.webp', 500, 1075, .25], ['slanje-bijela.webp', 450, 860, .5]];
  boxes.forEach(([f, w, top, d], i) => {
    const im = img(`${CUT}/${f}`, { left: x + 540 - w / 2 + 'px', top: y + top + 'px', width: w + 'px', zIndex: 12 + i, filter: 'grayscale(1) contrast(1.08) drop-shadow(0 30px 30px rgba(0,0,0,.25))' }, world);
    const t0 = T.kutije - .15 + d;
    UPD.push(t => { const a = t - t0, k = spring(a, 13, .5); im.style.visibility = a > 0 ? 'visible' : 'hidden'; im.style.transform = `translateY(${(1 - k) * -700}px) rotate(${(1 - k) * (i % 2 ? 8 : -8)}deg)`; });
    cue(t0 + .22, 'thud', -16, 1.1 + i * .1);
    if (i === 2) topBox = im;
  });
  // "po mjeri": pink dimension lines draw around the stack
  const dim = el({ left: x + 'px', top: y + 'px', width: '1080px', height: '1920px', zIndex: 16, pointerEvents: 'none' }, `<svg width="1080" height="1920"><g stroke="${C.pink}" stroke-width="7" stroke-linecap="round" fill="none">
    <path id="d1" d="M880 880 V1740" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path id="d1a" d="M855 880 H905 M855 1740 H905" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
    <path id="d2" d="M260 1790 H820" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path id="d2a" d="M260 1765 V1815 M820 1765 V1815" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g></svg>`, world);
  const ds = ['d1', 'd1a', 'd2', 'd2a'].map(i => dim.querySelector('#' + i));
  UPD.push(t => ds.forEach((p, i) => p.setAttribute('stroke-dashoffset', 1 - eio(seg(t, T.mjeri - .1 + (i >> 1) * .2, T.mjeri + .35 + (i >> 1) * .2)))));
  cue(T.mjeri, 'swish', -19, 1.3);
  ballKey(T.w1 + .6, () => { const r = stamp.getBoundingClientRect(); return [r.left + r.width / 2, r.top - BR - 6]; }, { fly: .01, silent: true });
  ballKey(T.kutije + .75, () => { const r = topBox.getBoundingClientRect(); return [r.left + r.width / 2, r.top + 30]; }, { fly: .5, hop: 260 });
  ballKey(T.mjeri + .1, () => ws('B', 880, 860), { fly: .45, hop: 180 });
}
// ---------- C · the ad: a plain Facebook carousel (paper) ----------
let linkBtn, cardsRow;
{
  const [x, y] = P('C');
  const head = kt(world, L.adline, { x: x + 40, w: 1000, y: y + 190, size: 88, color: C.ink, times: wr(...L.i.adline), lh: 1.05 });
  const ph = phone(world, x + 250, y + 520, 580);
  const s = ph.scr; s.style.background = '#fff';
  el({ left: '30px', top: '110px', width: '78px', height: '78px', borderRadius: '50%', background: `#fff url(${IMG}/pecat.webp) center/cover`, boxShadow: '0 0 0 2px #eee' }, '', s);
  el({ left: '124px', top: '116px', fontWeight: 700, fontSize: '30px', color: '#111' }, 'Šeher Karton', s);
  el({ left: '124px', top: '154px', fontSize: '24px', color: '#777' }, L.sponsored, s);
  for (let i = 0; i < 3; i++) el({ left: '28px', top: 222 + i * 30 + 'px', width: (i === 2 ? 260 : 460) + 'px', height: '16px', borderRadius: '8px', background: '#e9e9e9' }, '', s);
  cardsRow = el({ left: '28px', top: '330px', width: '2000px', height: '560px' }, '', s);
  ['poklon-kraft.webp', 'poklopci-prozor-kraft-bijela.jpg', 'pregrade-kraft.jpg', 'slanje-crna-otvorena.jpg'].forEach((f, i) => {
    const c = el({ left: i * 400 + 'px', top: '0', width: '384px', height: '560px', borderRadius: '18px', overflow: 'hidden', background: '#f2f2f2', boxShadow: '0 0 0 2px #e6e6e6' }, '', cardsRow);
    el({ left: 0, top: 0, width: '384px', height: '384px', background: `url(${IMG}/${f}) center/cover`, filter: 'grayscale(1) contrast(1.05)' }, '', c);
    el({ left: '18px', top: '400px', fontSize: '19px', color: '#888', letterSpacing: '.04em' }, 'SEHERKARTON.Z-ONE.DEV', c);
    el({ left: '18px', top: '432px', width: '230px', height: '18px', borderRadius: '9px', background: '#ddd' }, '', c);
    const b = el({ left: '18px', top: '484px', padding: '14px 22px', borderRadius: '10px', background: '#e8e8e8', fontWeight: 600, fontSize: '22px', color: '#111' }, L.btn, c);
    if (i === 2) linkBtn = b;
  });
  const sw = [T.karusel + .2, T.karusel + .2 + Math.min(.6, (T.link - T.karusel - .6))];
  UPD.push(t => { const k = spring(t - sw[0], 12, .7) + spring(t - sw[1], 12, .7); cardsRow.style.transform = `translateX(${-k * 400}px)`;
    const on = t > T.link && t < T.link + .5; linkBtn.style.background = on ? C.pink : '#e8e8e8'; linkBtn.style.color = on ? '#fff' : '#111'; });
  el({ left: x + 'px', top: y + 1780 + 'px', width: '1080px', textAlign: 'center', fontSize: '22px', color: C.mid, zIndex: 12 }, L.ilu, world, 'mono');
  show(ph.p, T.toC + .2, 99, { from: .9 });
  sw.forEach(t => cue(t, 'swipe', -16, 1.15, .2));
  ballKey(T.ad + .25, head.words[0].s, { fly: .55, hop: 300 });
  ballKey(sw[0] - .05, () => { const r = cardsRow.parentNode.getBoundingClientRect(); return [r.right - 70, r.top + 560]; }, { fly: .4 });
  ballKey(sw[1] - .05, () => { const r = cardsRow.parentNode.getBoundingClientRect(); return [r.right - 70, r.top + 560]; }, { hop: 110, fly: .3 });
  ballKey(T.link, linkBtn, { hop: 150, fly: .3 });
}
wipe(T.w2, C.ink, .6);
// ---------- D · not just pretty: a sales funnel (ink) ----------
let notif;
{
  const [x, y] = P('D');
  kt(world, L.ali, { x: x + 20, w: 1040, y: y + 190, size: 76, color: C.paper, times: wr(...L.i.ali), lh: 1.08, out: T.funnel - .35 });
  kt(world, L.funnel, { x, y: y + 175, size: 112, color: C.paper, times: wr(...L.i.funnel), mode: 'wdth', wdth: 100, pop: 1 });
  // funnel: three tiers + spout into the phone
  const tiers = [[330, 490, 960, 800], [510, 670, 780, 620], [690, 850, 600, 440]];
  const tierT = [T.t1, T.t2, T.t3];
  const fun = el({ left: x + 'px', top: y + 'px', width: '1080px', height: '1920px', zIndex: 11, pointerEvents: 'none' }, '', world);
  let svg = `<svg width="1080" height="1920">`;
  tiers.forEach(([y0, y1, w0, w1], i) => { svg += `<path id="tf${i}" d="M${540 - w0 / 2} ${y0} H${540 + w0 / 2} L${540 + w1 / 2} ${y1} H${540 - w1 / 2} Z" fill="${C.pink}" opacity="0"/>
    <path id="ts${i}" d="M${540 - w0 / 2} ${y0} H${540 + w0 / 2} L${540 + w1 / 2} ${y1} H${540 - w1 / 2} Z" fill="none" stroke="${C.pink}" stroke-width="6" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`; });
  svg += `<path id="sp" d="M460 870 L500 935 M620 870 L580 935" stroke="${C.pink}" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`;
  fun.innerHTML = svg;
  const tf = tiers.map((_, i) => fun.querySelector('#tf' + i)), ts = tiers.map((_, i) => fun.querySelector('#ts' + i)), sp = fun.querySelector('#sp');
  const labs = L.tiers.map((s, i) => el({ left: x + 'px', top: y + tiers[i][0] + 'px', width: '1080px', height: tiers[i][1] - tiers[i][0] + 'px', lineHeight: tiers[i][1] - tiers[i][0] + 'px', textAlign: 'center',
    fontFamily: 'Archivo', fontWeight: 800, fontSize: (i === 2 ? 40 : 44) + 'px', letterSpacing: '-.01em', whiteSpace: 'nowrap', zIndex: 12 },
    `<span class="mono" style="font-size:26px;font-weight:400;margin-right:18px;opacity:.75">0${i + 1}</span>${s}`, world));
  const f0 = T.funnel + .1;
  UPD.push(t => {
    ts.forEach((p, i) => p.setAttribute('stroke-dashoffset', 1 - eio(seg(t, f0 + i * .15, f0 + .6 + i * .15))));
    sp.setAttribute('stroke-dashoffset', 1 - eio(seg(t, f0 + .5, f0 + .9)));
    tf.forEach((p, i) => { const on = t >= tierT[i] && t < T.map0 + 3, done = i < 2 && t >= tierT[i + 1];
      p.setAttribute('opacity', on ? (done ? .22 : clamp((t - tierT[i]) / .15)) : 0); });
    labs.forEach((l, i) => { const vis = t > f0 + .4 + i * .15; l.style.opacity = vis ? clamp((t - f0 - .4 - i * .15) / .25) : 0;
      l.style.color = t >= tierT[i] && !(i < 2 && t >= tierT[i + 1]) ? '#fff' : 'rgba(244,244,242,.5)';
      const a = t - tierT[i]; l.style.transform = `scale(${a > 0 && a < .6 ? 1 + .08 * Math.sin(a / .6 * Math.PI) : 1})`; });
  });
  tierT.forEach((t, i) => cue(t, 'pop', -14, 1 + i * .12));
  cue(f0, 'swish', -18, 1.2);
  // phone: first the "pretty" site, then it drops under the funnel and plays each step
  const ph = phone(world, x + 340, y + 950, 400);
  ph.p.style.transformOrigin = '50% 0'; ph.p.style.zIndex = 13;
  const sw = Math.round(ph.w), sh = Math.round(ph.h);
  const scr = seq(ph.scr, SITE, 204, { left: '0', top: '0', width: sw + 'px', height: sh + 'px' }, { map: t =>
    t < T.t1 ? Math.min(6, Math.max(0, (t - T.inD) * 3)) : t < T.t2 - .3 ? lerp(6, 14, seg(t, T.t1, T.t2 - .3)) : lerp(14, 152, eio(seg(t, T.t2 - .3, T.t2 + .3))) + lerp(0, 22, seg(t, T.t2 + .3, T.t3)) });
  const frm = seq(ph.scr, FORM, 229, { left: '0', top: '0', width: sw + 'px', height: sh + 'px' }, { map: t => lerp(30, 205, seg(t, T.t3 + .1, T.sendEnd + .25)) });
  const t0 = T.inD - .1;
  UPD.push(t => {
    frm.style.display = t >= T.t3 ? '' : 'none'; scr.style.display = t >= T.t3 ? 'none' : '';
    const k = eio(seg(t, T.funnel - .35, T.funnel + .35)), a = spring(t - t0, 12, .6);
    ph.p.style.visibility = t < t0 ? 'hidden' : 'visible';
    ph.p.style.opacity = clamp((t - t0) / .15);
    ph.p.style.transform = `translateY(${lerp(-560, 0, k) + (1 - a) * 200}px) scale(${lerp(1.3, 1, k)})`;
  });
  notif = el({ left: x + 150 + 'px', top: y + 1080 + 'px', width: '780px', height: '150px', borderRadius: '36px', background: '#fff', zIndex: 15,
    boxShadow: '0 30px 70px rgba(0,0,0,.45), 0 0 0 2px rgba(0,0,0,.05)' }, `
    <div style="position:absolute;left:28px;top:30px;width:90px;height:90px;border-radius:50%;background:${C.pink}"></div>
    <div style="position:absolute;left:46px;top:50px;width:54px;height:40px;border-radius:20px 20px 20px 6px;background:#fff"></div>
    <div style="position:absolute;left:142px;top:34px;font-weight:700;font-size:34px;color:#111">${L.notif[0]}</div>
    <div style="position:absolute;left:142px;top:84px;font-size:28px;color:#777">${L.notif[1]}</div>
    <div style="position:absolute;right:30px;top:36px;font-size:24px;color:#999" class="mono">${L.notif[2]}</div>`, world);
  UPD.push(t => { const a = t - T.notif, vis = a > 0;
    notif.style.visibility = vis ? 'visible' : 'hidden';
    const k = spring(a, 14, .5), sh2 = a > .35 && a < .75 ? Math.sin(a * 70) * 10 * (1 - (a - .35) / .4) : 0;
    notif.style.transform = `translate(${sh2}px, ${(1 - k) * -260}px) scale(${.9 + .1 * k})`; notif.style.opacity = clamp(a / .12); });
  cue(T.notif, 'notif', -11); cue(T.notif + .35, 'error', -27, 1.6);
  const tierTop = i => () => ws('D', 540, tiers[i][0] - BR - 4);
  ballKey(T.inD + .02, () => ws('D', 540, 120), { fly: .01, silent: true, hideAfter: T.inD + .03 });
  ballKey(T.funnel + .5, () => ws('D', 540, 300), { fly: .45, hop: 80 });
  tierT.forEach((t, i) => ballKey(t, () => ws('D', 540, tiers[i][0] + 26), { fly: .35, hop: 90, snd: 'tap' }));
  ballKey(T.send, () => ws('D', 540, 905), { fly: .35, hop: 60 });
  ballKey(T.notif + .3, () => { const r = notif.getBoundingClientRect(); return [r.left + 74, r.top - BR - 8]; }, { fly: .35, hop: 120, snd: 'pop', hideAfter: T.map0 + .2 });
}
// ---------- map: the whole path on one canvas ----------
{
  const pts = ['A', 'A2', 'B', 'C', 'D'].map(s => ST[s]);
  const d = 'M' + pts.map(p => p.join(' ')).join(' L');
  const path = el({ left: 0, top: 0, width: '1px', height: '1px', zIndex: 2 }, `<svg width="2" height="2" style="overflow:visible"><path id="pth" d="${d}" fill="none" stroke="${C.pink}" stroke-width="30" stroke-linejoin="round" stroke-dasharray="1" pathLength="1" stroke-dashoffset="1" stroke-linecap="round"/></svg>`, world);
  const pth = path.querySelector('#pth');
  UPD.push(t => pth.setAttribute('stroke-dashoffset', 1 - eio(seg(t, T.map0 + .3, T.map1 + .45))));
  ['A', 'A2', 'B', 'C', 'D'].forEach((s, i) => { const [x, y] = P(s); const dark = s === 'B' || s === 'C';
    const l = el({ left: x + 'px', top: y - 215 + 'px', width: '1080px', textAlign: 'left', fontSize: '130px', fontWeight: 600, color: C.paper, zIndex: 30 }, `0${i + 1}  ${L.map[i]}`, world, 'mono');
    UPD.push(t => l.style.opacity = clamp((0.55 - CUR.z) / .15) * clamp((t - T.map0 - .45 - i * .1) / .2)); cue(T.map0 + .45 + i * .1, 'tick3', -18, 1 + i * .1); });
  cue(T.map0, 'riser', -18);
}
// ---------- E · not just working: selling (ink) ----------
let sellW;
{
  const [x, y] = P('E');
  const arr = T.toE0 + .15;
  const t1 = wr(...L.i.eLine1).map((t, i) => Math.max(t, arr + i * .07));
  kt(world, L.eLine1, { x: x + 40, w: 1000, y: y + 520, size: 104, color: C.grey, times: t1, lh: 1.05 });
  const l2 = kt(world, L.eLine2, { x, y: y + 820, size: L.lang === 'bs' ? 200 : 250, color: C.paper, times: wr(...L.i.eLine2), mode: 'pop', pop: 1 });
  sellW = l2.words[1].s;
  cue(T.sell, 'boom', -14, 1.05, 0, 1.6);
  ballKey(T.toE1, () => ws('E', 540, 360), { fly: .01, silent: true });
  ballKey(T.sell + .05, sellW, { fly: .45, hop: 260, snd: 'thud' });
}
// ---------- F · end card ----------
{
  const [x, y] = P('F');
  const z = el({ left: x + 470 + 'px', top: y + 420 + 'px', zIndex: 12 }, ZMARK(140, C.pink), world); show(z, T.want - .1, 99, { from: .5 });
  kt(world, L.want, { x, y: y + 700, size: 130, color: C.paper, times: wr(...L.i.want) });
  const pill = el({ left: x + 80 + 'px', top: y + 960 + 'px', width: '920px', height: '170px', borderRadius: '85px', background: C.pink, zIndex: 12, textAlign: 'center',
    lineHeight: '170px', fontFamily: 'Archivo', fontWeight: 800, fontSize: '66px', whiteSpace: 'nowrap', color: '#fff', letterSpacing: '-.01em' }, L.pill, world);
  pill.dataset.ballOff = 14;
  show(pill, T.comment, 99, { from: .6 }); cue(T.comment, 'pop', -13);
  kt(world, L.endSub, { x, y: y + 1200, size: 44, font: 'Geist', weight: 500, color: C.grey, times: wr(...L.i.endSub), ls: '0', db: -24 });
  ballKey(T.zone, pill, { fly: .5, hop: 260, snd: 'thud' });
}
hud(L.hud);
grain(.07); vignette(.32);
// with a voice on top, the word ticks sit lower
CUES.forEach(c => { if (/^tick/.test(c[1])) c[2] -= 5; });
start(DUR);
