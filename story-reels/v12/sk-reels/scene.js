/* Šeher Karton · the three animated reels we offered on top of the ad (BS, Adnan VO). */
const IMG = '../../v11/img', SQ = '../../v11/seq', CUT = '../img';
const DUR = 35.2;
BGS.push({ t: -1, color: C.ink });
const Y = { A: 0, B: 2200, C: 4400, D: 6600 };
const tW1 = 7.25, tW2 = 14.45, tD = 29.3;
cam(0, 0, { x: 540, y: 960, z: 1 });
wipe(tW1, C.paper, .6); cam(tW1 + .49, tW1 + .59, { y: Y.B + 960 }, x => x);
wipe(tW2, C.ink, .6); cam(tW2 + .49, tW2 + .59, { y: Y.C + 960 }, x => x);
cam(tD, tD + .5, { y: Y.D + 960 });
const ADS = { A: ['A-20-kutija', 450], C: ['C-isti-poklon', 390], D: ['D-vas-proizvod', 396] };
const adSeq = (parent, k, w, h, opts) => seq(parent, `${SQ}/${ADS[k][0]}`, ADS[k][1], { left: '0', top: '0', width: Math.round(w) + 'px', height: Math.round(h) + 'px' }, opts);

// ---------- A · an extra offer: three animated reels (ink) ----------
{
  const k1 = kt(world, 'Uz reklamu smo|Šeher Kartonu ponudili|i nešto *dodatno:*', { x: 30, w: 1020, y: Y.A + 150, size: 80, color: C.paper, lh: 1.05,
    times: wn(0, 9).map((t, i) => i === 0 ? -.2 : t) });
  const tri = T_('tri');
  const phones = ['A', 'C', 'D'].map((k, i) => {
    const ph = phone(world, 80 + i * 320 - (i - 1) * 20, Y.A + 640 + (i === 1 ? -30 : 20), 300);
    ph.p.dataset.tf = `rotate(${(i - 1) * 7}deg)`; ph.p.style.zIndex = 12 + (i === 1 ? 2 : 0);
    adSeq(ph.scr, k, ph.w, ph.h, { t0: -.5, fps: 30, loop: true });
    show(ph.p, -.7 + i * .1, 99, { from: .7 }); cue(tri + i * .12, 'pop', -15, 1 + i * .1);
    return ph;
  });
  const k2 = kt(world, '*3* animirana reela', { x: 30, w: 1020, y: Y.A + 1330, size: 112, color: C.paper, times: wn(at('tri'), 3), mode: 'wdth', wdth: 104 });
  kt(world, 'ako žele testirati i tu vrstu oglašavanja.', { x: 60, w: 960, y: Y.A + 1490, size: 44, font: 'Geist', weight: 500, color: C.grey, ls: '0', times: wn(at('ako'), 7), db: -24 });
  ballKey(-.1, () => toScreen(540, Y.A + 110), { fly: .01, silent: true });
  ballKey(T_('dodatno') + .1, k1.words[8].s, { fly: .55, hop: 240 });
  ballKey(tri + .45, phones[1].p, { fly: .45, hop: 200 });
  ballKey(T_('reela') + .1, k2.words[2].s, { fly: .45, hop: 200 });
}
// ---------- B · no photoshoot: photo -> cut-out -> 3D -> animation (paper) ----------
{
  const t0 = tW1 + .65;
  kt(world, 'Bez *fotografisanja.*', { x: 30, w: 1020, y: Y.B + 170, size: 120, color: C.ink, times: wn(at('bez'), 2).map((t, i) => Math.max(t, t0 + i * .1)), mode: 'wdth', wdth: 104 });
  const cards = [['01  Slike proizvoda', T_('slike')], ['02  Izrezane kutije', T_('izrezali')], ['03  3D', T_('3d')], ['04  Animacija', T_('animirali')]];
  cards.forEach(([lab, t], k) => {
    const x = k % 2 ? 560 : 80, y = Y.B + 480 + (k >> 1) * 600;
    const c = el({ left: x + 'px', top: y + 'px', width: '440px', height: '540px', borderRadius: '30px', overflow: 'hidden', background: '#fff', zIndex: 12, boxShadow: '0 30px 70px rgba(0,0,0,.16), 0 0 0 2px rgba(0,0,0,.05)' }, '', world);
    const pic = el({ left: '0', top: '0', width: '440px', height: '440px', overflow: 'hidden', background: k >= 2 ? '#1a1410' : '#f1f1ef' }, '', c);
    if (k === 0) pic.style.background = `url(${IMG}/slanje-bijela-otvorena.webp) center/cover`;
    if (k === 1) img(`${CUT}/slanje-bijela.webp`, { left: '30px', top: '90px', width: '380px' }, pic);
    if (k === 2) img(`${SQ}/A-20-kutija/0300.jpg`, { left: '0', top: '-170px', width: '440px' }, pic);
    if (k === 3) { const cv = adSeq(pic, 'D', 440, 783, { t0: t, fps: 30, loop: true }); cv.style.top = '-250px'; }
    el({ left: '28px', top: '462px', fontSize: '24px', color: '#111', whiteSpace: 'nowrap' }, lab, c, 'mono');
    show(c, t - .05, 99, { from: .7 }); cue(t, 'pop', -14, 1 + k * .1);
    ballKey(t + .1, c, { fly: k ? .4 : .5, hop: 160 });
  });
}
// ---------- C · the three reels, one by one (ink) ----------
{
  const t0 = tW2 + .65;
  const ph = phone(world, 260, Y.C + 420, 560);
  show(ph.p, t0 - .05, 99, { from: .9 });
  const tA = T_('prvi'), tC = T_('drugi'), tDv = T_('treći'), tS = T_('svaki');
  const segs = [['A', tA - .05, tC - .02, t => lerp(0, 200, seg(t, tA, tC))], ['C', tC - .02, tDv - .02, t => lerp(0, 150, seg(t, tC, tDv))],
    ['D', tDv - .02, tS - .02, t => lerp(0, 165, seg(t, tDv, tS))], ['A', tS - .02, 99, t => lerp(398, 449, seg(t, tS, tS + 1.2))]];
  segs.forEach(([k, a, b, map]) => { const cv = adSeq(ph.scr, k, ph.w, ph.h, { map }); UPD.push(t => cv.style.display = t >= a && t < b ? '' : 'none'); });
  [tC, tDv, tS].forEach(t => cue(t - .03, 'swipe', -16, 1.1));
  const caps = [['*Prvi* reel', wn(at('prvi'), 2), tC - .3], ['*Drugi* reel', [tC, tC + .12], tDv - .3], ['*Treći* reel', [tDv, tDv + .12], tS - .3]];
  const capK = caps.map(([s, times, out]) => kt(world, s, { x: 30, w: 1020, y: Y.C + 170, size: 110, color: C.paper, times, out, mode: 'wdth', wdth: 104 }));
  const last = kt(world, 'Svaki završava|istim korakom:', { x: 30, w: 1020, y: Y.C + 130, size: 92, color: C.paper, lh: 1.04, times: wn(at('svaki'), 4) });
  const send = kt(world, '*pošaljite* *mjere.*', { x: 30, w: 1020, y: Y.C + 1630, size: 110, color: C.paper, times: wn(at('pošaljite'), 2), mode: 'pop', pop: 1 });
  const ctr = el({ left: '0', top: Y.C + 1640 + 'px', width: '1080px', textAlign: 'center', fontSize: '30px', color: C.grey, zIndex: 12 }, '', world, 'mono');
  UPD.push(t => { ctr.textContent = t < tC ? 'Reel 01 / 03' : t < tDv ? 'Reel 02 / 03' : 'Reel 03 / 03'; ctr.style.opacity = t < t0 || t > T_('pošaljite') - .1 ? 0 : 1; });
  ballKey(tW2 + .6, () => toScreen(540, Y.C + 100), { fly: .01, silent: true });
  capK.forEach((k, i) => ballKey(k.T[0] + .12, k.words[0].s, { fly: .45, hop: 180 }));
  ballKey(T_('korakom') + .1, last.words[3].s, { fly: .45, hop: 160 });
  ballKey(T_('mjere') + .1, send.words[1].s, { fly: .5, hop: 260, snd: 'thud' });
}
// ---------- D · end card ----------
{
  const t0 = tD + .5;
  endCard(Y.D, t0, 'Želite ovakve|reelove?', wn(at('želite'), 3).map((t, i) => Math.max(t, t0 + i * .1)), T_('komentarišite'), T_('zone'), wn(at('javit') - 1, 7));
}
finish(DUR, ['Šeher Karton', 'Z-One · reels']);
