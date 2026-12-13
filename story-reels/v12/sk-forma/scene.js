/* Šeher Karton · how the site collects everything for a quote (BS, Adnan VO). */
const IMG = '../../v11/img', FORM = '../../v11/seq/form';
const DUR = 26.3;
BGS.push({ t: -1, color: C.ink });
const Y = { A: 0, B: 2200, C: 4400, D: 6600 };
const tB = 3.0, tW1 = 15.85, tW2 = 20.05;
cam(0, 0, { x: 540, y: 960, z: 1 });
cam(tB, tB + .55, { y: Y.B + 960 });
wipe(tW1, C.paper, .6); cam(tW1 + .49, tW1 + .59, { y: Y.C + 960 }, x => x);
wipe(tW2, C.ink, .6); cam(tW2 + .49, tW2 + .59, { y: Y.D + 960 }, x => x);

// ---------- A · the question ----------
{
  const q = kt(world, 'Kako stranica *sama* skupi|sve podatke za *ponudu?*', { x: 30, w: 1020, y: Y.A + 300, size: 110, color: C.paper, lh: 1.04,
    times: wn(0, 8).map((t, i) => i === 0 ? -.2 : t - .1), mode: 'rise', pop: 7 });
  // form skeleton below: five empty fields that the customer will fill
  ['Vrsta kutije', 'Boja', 'Dodaci', 'Mjere', 'Količina'].forEach((s, k) => {
    const f = el({ left: '140px', top: Y.A + 1080 + k * 130 + 'px', width: '800px', height: '96px', borderRadius: '20px', border: '3px solid rgba(244,244,242,.18)', boxSizing: 'border-box',
      fontFamily: 'Geist Mono', fontSize: '26px', letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(244,244,242,.4)', lineHeight: '90px', paddingLeft: '32px', zIndex: 12 }, s, world);
    show(f, .9 + k * .12, 99, { from: .92 }); cue(.9 + k * .12, 'tick3', -20, 1 + k * .06);
  });
  ballKey(-.1, () => toScreen(540, Y.A + 470), { fly: .01, silent: true });
  ballKey(2.45, q.words[7].s, { fly: .5, hop: 220 });
}
// ---------- B · the real form on the phone + checklist ----------
let bubble;
{
  kt(world, 'Izabere. Upiše. *Pošalje.*', { x: 30, w: 1020, y: Y.B + 150, size: 98, color: C.paper, times: [T_('izabere'), T_('upiše'), T_('messenger')], mode: 'wdth', wdth: 104 });
  const ph = phone(world, 50, Y.B + 360, 540);
  show(ph.p, tB + .2, 99, { from: .9 });
  const K = [[0, 0], [T_('izabere'), 8], [T_('vrstu'), 40], [T_('boju'), 60], [T_('dodatke'), 80], [T_('mjere'), 118], [T_('njima'), 168], [T_('količinu'), 185], [T_('klikom'), 205]];
  const fmap = t => { if (t <= K[0][0]) return 0; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return 205; };
  seq(ph.scr, FORM, 229, { left: '0', top: '0', width: Math.round(ph.w) + 'px', height: Math.round(ph.h) + 'px' }, { map: fmap });
  const items = [['Vrsta kutije', T_('vrstu')], ['Boja', T_('boju')], ['Dodaci', T_('dodatke')], ['Mjere', T_('mjere')], ['Količina', T_('količinu')]];
  items.forEach(([s, t], k) => {
    const y = Y.B + 470 + k * 190;
    const c = el({ left: '640px', top: y + 'px', width: '76px', height: '76px', borderRadius: '50%', border: '5px solid rgba(244,244,242,.3)', boxSizing: 'border-box', zIndex: 12 },
      `<svg width="66" height="66" viewBox="0 0 66 66" style="position:absolute;left:0;top:0"><path d="M18 34 L29 45 L49 22" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`, world);
    const lab = el({ left: '740px', top: y + 'px', width: '320px', height: '76px', lineHeight: '76px', fontFamily: 'Archivo', fontWeight: 800, fontSize: '46px', letterSpacing: '-.01em', whiteSpace: 'nowrap', zIndex: 12 }, s, world);
    const p = c.querySelector('path');
    UPD.push(tt => { const on = tt >= t, a = spring(tt - t, 15, .5);
      c.style.background = on ? C.pink : 'transparent'; c.style.borderColor = on ? C.pink : 'rgba(244,244,242,.3)'; c.style.transform = `scale(${on ? lerp(.6, 1, a) : 1})`;
      p.setAttribute('stroke-dashoffset', 1 - eout(seg(tt, t + .08, t + .35))); lab.style.color = on ? C.paper : 'rgba(244,244,242,.4)';
      c.style.opacity = lab.style.opacity = clamp((tt - tB - .3 - k * .08) / .2); });
    cue(t, 'pop', -15, 1 + k * .08);
    ballKey(t + .05, c, { fly: Math.min(.45, k ? t - items[k - 1][1] - .05 : .5), hop: 120, silent: true });
  });
  bubble = el({ left: '60px', top: Y.B + 1520 + 'px', width: '960px', height: '240px', borderRadius: '40px', background: '#fff', zIndex: 15, boxShadow: '0 30px 80px rgba(0,0,0,.5)' }, `
    <div style="position:absolute;left:34px;top:34px;width:84px;height:84px;border-radius:50%;background:${C.pink}"></div>
    <div style="position:absolute;left:52px;top:56px;width:48px;height:36px;border-radius:18px 18px 18px 6px;background:#fff"></div>
    <div class="mono" style="position:absolute;left:146px;top:38px;font-size:22px;color:#999">Messenger · poruka spremna</div>
    <div style="position:absolute;left:146px;top:84px;font:800 38px Archivo;color:#111;letter-spacing:-.01em">Kutija za slanje, 35 × 25 × 4 cm</div>
    <div style="position:absolute;left:146px;top:140px;font:500 32px Geist;color:#555">Crna, s prozorom. 50 komada.</div>`, world);
  const tm = T_('messenger');
  UPD.push(t => { const a = t - tm, k = spring(a, 14, .5); bubble.style.visibility = a > 0 ? 'visible' : 'hidden'; bubble.style.opacity = clamp(a / .12); bubble.style.transform = `translateY(${(1 - k) * 220}px) scale(${.9 + .1 * k})`; });
  cue(tm, 'notif', -11);
  ballKey(tm + .25, () => { const r = bubble.getBoundingClientRect(); return [r.left + 76, r.top - BR - 8]; }, { fly: .4, hop: 160, snd: 'pop' });
}
// ---------- C · nothing to explain, everything for the quote (paper) ----------
{
  const t0 = tW1 + .65;
  const k1 = kt(world, 'Kupac ne mora ništa|*objašnjavati.*', { x: 30, w: 1020, y: Y.C + 190, size: 100, color: C.ink, lh: 1.04, times: wn(at('kupac', 1), 5).map((t, i) => Math.max(t, t0 + i * .07)) });
  const card = el({ left: '90px', top: Y.C + 520 + 'px', width: '900px', height: '820px', borderRadius: '44px', background: '#fff', zIndex: 12, boxShadow: '0 40px 100px rgba(0,0,0,.18), 0 0 0 2px rgba(0,0,0,.05)' },
    `<div class="mono" style="position:absolute;left:56px;top:54px;font-size:24px;color:#999">Upit · Šeher Karton</div>`, world);
  show(card, t0 + .05, 99, { from: .9 });
  const rows = [['Vrsta', 'Kutija za slanje'], ['Mjere', '35 × 25 × 4 cm'], ['Boja', 'Crna, s prozorom'], ['Količina', '50 komada']];
  rows.forEach(([a, b], k) => {
    const t = t0 + .5 + k * .32;
    const r = el({ left: '56px', top: 140 + k * 160 + 'px', width: '790px', height: '130px', borderTop: '2px solid #eee', zIndex: 2 },
      `<div class="mono" style="position:absolute;left:0;top:26px;font-size:22px;color:#999">${a}</div><div style="position:absolute;left:0;top:62px;font:800 50px Archivo;color:#111;letter-spacing:-.02em">${b}</div>
       <div style="position:absolute;right:0;top:40px;width:54px;height:54px;border-radius:50%;background:${C.pink}"><svg width="54" height="54" viewBox="0 0 66 66"><path d="M18 34 L29 45 L49 22" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`, card);
    UPD.push(tt => { const s = spring(tt - t, 14, .6); r.style.opacity = clamp((tt - t) / .12); r.style.transform = `translateX(${(1 - s) * 80}px)`; });
    cue(t, 'tick2', -16, 1 + k * .08);
  });
  const k2 = kt(world, 'a firma dobije *sve* što|treba za ponudu.', { x: 30, w: 1020, y: Y.C + 1440, size: 82, color: C.ink, lh: 1.05, times: wn(at('a'), 8) });
  ballKey(tW1 + .6, () => toScreen(540, Y.C + 120), { fly: .01, silent: true });
  ballKey(k1.T[4] + .1, k1.words[4].s, { fly: .45, hop: 160 });
  ballKey(k2.T[3] + .1, k2.words[3].s, { fly: .55, hop: 260 });
}
// ---------- D · end card ----------
{
  const t0 = tW2 + .65, iz = at('želite');
  endCard(Y.D, t0, 'Želite ovakvu|stranicu?', wn(iz, 3).map((t, i) => Math.max(t, t0 + i * .1)), T_('komentarišite'), T_('zone'), wn(at('javit') - 1, 7));
  ballKey(tW2 + .6, () => toScreen(540, Y.D + 380), { fly: .01, silent: true });
}
finish(DUR, ['Šeher Karton', 'Z-One · forma']);
