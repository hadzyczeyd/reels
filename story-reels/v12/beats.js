/* Silent engagement reels (v12 · Z-One Motion): a list of beats, one station each, stacked in the world.
   Same background -> camera glides; different background -> pink wipe from the ball with a hidden cut.
   Page sets BEATS = [{type, dur, bg, ...}] and HUD = [left, right]. Types: hook, list, swap, screen, end. */
const GAP = 2200;
let tAcc = 0;
BEATS.forEach((b, i) => { b.i = i; b.t0 = tAcc; tAcc += b.dur; b.y0 = i * GAP; b.bg = b.bg || (i % 2 ? C.paper : C.ink); });
const DUR = tAcc + .3;
BGS.push({ t: -1, color: BEATS[0].bg });
cam(0, 0, { x: 540, y: 960, z: 1 });
const fg = b => b.bg === C.ink ? C.paper : C.ink, dim = b => b.bg === C.ink ? C.grey : C.mid;
const bws = (b, x, y) => toScreen(x, b.y0 + y);
BEATS.forEach((b, i) => {
  if (!i) return;
  const p = BEATS[i - 1];
  if (p.bg !== b.bg) { wipe(b.t0 - .6, b.bg, .6); cam(b.t0 - .11, b.t0 - .01, { y: b.y0 + 960 }, x => x); }
  else cam(b.t0 - .5, b.t0 + .05, { y: b.y0 + 960 });
});
const sideOf = e => () => { const r = e.getBoundingClientRect(); return [Math.min(1040, r.right + 36), r.top + r.height * .5]; };
const steps = (b, n, from = .15, step = .11) => Array.from({ length: n }, (_, k) => b.t0 + from + k * step);
const nWords = s => s.split('|').join(' ').trim().split(/\s+/).length;
const starW = s => s.replace(/\*([^*]+)\*/g, (m, g) => g.trim().split(/\s+/).map(w => `*${w}*`).join(' '));
const KT = (b, s, o) => kt(world, starW(s), { x: 30, w: 1020, color: fg(b), ...o, y: b.y0 + o.y, times: o.times || steps(b, nWords(s), o.from ?? .15, o.step ?? .11) });

function hook(b) {
  const k = KT(b, b.text, { y: b.y ?? 640, size: b.size || 130, lh: 1.04, mode: b.i === 0 ? 'wdth' : 'rise', wdth: 104, from: b.i === 0 ? 0 : .15, step: b.step ?? .13, pop: nWords(b.text) - 1 });
  if (b.sub) KT(b, b.sub, { y: (b.y ?? 640) + (b.subY || 520), size: 44, font: 'Geist', weight: 500, color: dim(b), ls: '0', from: .9, step: .05, db: -22 });
  const last = k.words[k.words.length - 1].s;
  ballKey(k.T[k.T.length - 1] + .15, sideOf(last), { fly: b.i === 0 ? .01 : .5, hop: 240, silent: b.i === 0 });
}
function list(b) {
  KT(b, b.title, { y: 250, size: 88, lh: 1.05 });
  const n = b.items.length, gap = b.chips ? 270 : 300, top = b.chips ? 700 : 640;
  b.items.forEach((s, k) => {
    const t = b.t0 + .9 + k * (b.every || 1.05), y = b.y0 + top + k * gap;
    let anchor;
    if (b.chips) {
      anchor = el({ left: '90px', top: y + 'px', width: '900px', height: '180px', borderRadius: '90px', border: `5px solid ${C.pink}`, boxSizing: 'border-box', textAlign: 'center', lineHeight: '170px',
        fontFamily: 'Archivo', fontWeight: 800, fontSize: '62px', whiteSpace: 'nowrap', color: fg(b), zIndex: 12 }, s, world);
    } else {
      anchor = el({ left: '90px', top: y + 'px', width: '150px', height: '150px', borderRadius: '50%', background: C.pink, textAlign: 'center', lineHeight: '150px',
        fontFamily: 'Archivo', fontWeight: 900, fontSize: '80px', color: '#fff', zIndex: 12 }, String(k + 1), world);
      el({ left: '280px', top: y + 'px', width: '760px', height: '150px', lineHeight: '150px', fontFamily: 'Archivo', fontWeight: 800, fontSize: '74px', letterSpacing: '-.02em', whiteSpace: 'nowrap', color: fg(b), zIndex: 12 }, s, world)
        .dataset.row = k;
    }
    const row = [...world.querySelectorAll(`[data-row="${k}"]`)].pop();
    [anchor, b.chips ? null : row].forEach(e => e && UPD.push(tt => { const a = spring(tt - t, 14, .55); e.style.visibility = tt < t ? 'hidden' : 'visible'; e.style.opacity = clamp((tt - t) / .12);
      e.style.transform = e === anchor && !b.chips ? `scale(${a})` : `translateX(${(1 - a) * 120}px)`; e.style.filter = tt - t < .2 ? `blur(${(1 - (tt - t) / .2) * 10}px)` : 'none'; }));
    cue(t, 'pop', -15, 1 + k * .1);
    ballKey(t + .12, anchor, { fly: .4, hop: 160 });
  });
}
function swap(b) {
  const by = b.y0 + 420;
  const bad = el({ left: '60px', top: by + 'px', width: '960px', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 800, fontSize: (b.badSize || Math.min(84, Math.round(1750 / (b.bad.length + 2)))) + 'px', lineHeight: 1.1, whiteSpace: 'nowrap', color: dim(b), zIndex: 12 },
    `<span style="position:relative;display:inline-block">${(b.q || '„“')[0]}${b.bad}${(b.q || '„“')[1]}<i style="position:absolute;left:-3%;top:52%;height:.09em;width:106%;background:${C.pink};transform-origin:0 50%;transform:scaleX(0)"></i></span>`, world);
  if (b.label) el({ left: '0', top: by - 90 + 'px', width: '1080px', textAlign: 'center', fontSize: '24px', color: dim(b), zIndex: 12 }, b.label, world, 'mono');
  const st = bad.querySelector('i'), tb = b.t0 + .2, ts = b.t0 + 1.1, tg = b.t0 + 1.7;
  UPD.push(t => { const a = spring(t - tb, 13, .6); bad.style.visibility = t < tb ? 'hidden' : 'visible'; bad.style.opacity = clamp((t - tb) / .15) * (1 - .45 * seg(t, ts, ts + .4)); bad.style.transform = `translateY(${(1 - a) * 80}px)`;
    st.style.transform = `scaleX(${eout(seg(t, ts, ts + .3))})`; });
  cue(tb, 'tick1', -17); cue(ts, 'swipe', -16); cue(ts + .1, 'error', -24, 1.3);
  const arrow = el({ left: '490px', top: by + 300 + 'px', width: '100px', height: '160px', zIndex: 12 }, `<svg width="100" height="160"><path d="M50 6 V140 M14 104 L50 142 L86 104" stroke="${C.pink}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`, world);
  const ap = arrow.querySelector('path'); UPD.push(t => ap.setAttribute('stroke-dashoffset', 1 - eio(seg(t, ts + .3, tg))));
  const g = KT(b, b.good, { y: 940, size: b.goodSize || 104, lh: 1.05, from: 1.75, step: .1, pop: nWords(b.good) - 1 });
  ballKey(ts - .1, () => { const r = bad.getBoundingClientRect(); return [r.left + r.width / 2, r.top - BR - 10]; }, { fly: .45, hop: 220 });
  ballKey(g.T[g.T.length - 1] + .15, sideOf(g.words[g.words.length - 1].s), { fly: .5, hop: 260 });
}
function screen(b) {
  KT(b, b.head, { y: 170, size: 84, lh: 1.05 });
  const ph = phone(world, 270, b.y0 + 470, 540, { dark: false });
  const s = ph.scr; s.style.background = '#fff';
  el({ left: '36px', top: '120px', width: '120px', height: '20px', borderRadius: '10px', background: '#e6e6e6' }, '', s);
  const parts = [
    el({ left: '36px', top: '220px', width: '430px', fontFamily: 'Archivo', fontWeight: 800, fontSize: '56px', lineHeight: 1.02, letterSpacing: '-.02em', color: '#111' }, b.title, s),
    el({ left: '36px', top: '470px', width: '420px', fontSize: '28px', lineHeight: 1.3, color: '#666' }, b.sub, s),
    el({ left: '36px', top: '590px', padding: '22px 34px', borderRadius: '14px', background: C.pink, fontWeight: 700, fontSize: '28px', color: '#fff', whiteSpace: 'nowrap' }, b.btn, s)];
  el({ left: '36px', top: '720px', width: '430px', height: '300px', borderRadius: '20px', background: '#efefef' }, '', s);
  show(ph.p, b.t0 + .1, 99, { from: .9 });
  el({ left: '0', top: b.y0 + 1640 + 'px', width: '1080px', textAlign: 'center', fontSize: '22px', color: dim(b), zIndex: 12 }, b.label, world, 'mono');
  b.notes.forEach((n, k) => {
    const t = b.t0 + 1.0 + k * .9, pr = parts[k];
    const tag = el({ left: '0', top: '0', padding: '12px 22px', borderRadius: '40px', background: C.ink, color: '#fff', fontFamily: 'Geist Mono', fontSize: '24px', letterSpacing: '.1em', textTransform: 'uppercase', zIndex: 42, whiteSpace: 'nowrap' }, n, stage);
    UPD.push(tt => { const vis = tt >= t && tt < b.t0 + b.dur; tag.style.display = vis ? '' : 'none'; pr.style.outline = vis ? `5px solid ${C.pink}` : 'none'; pr.style.outlineOffset = '8px';
      if (!vis) return; const r = pr.getBoundingClientRect(), a = spring(tt - t, 15, .55); tag.style.left = (k === 1 ? r.right - 40 : r.left + 10) + 'px'; tag.style.top = r.top - 70 + 'px'; tag.style.transform = `scale(${a})`; tag.style.transformOrigin = '0 100%'; });
    cue(t, 'pop', -15, 1 + k * .1);
    ballKey(t + .1, () => { const r = pr.getBoundingClientRect(); return [r.right + 30, r.top + 10]; }, { fly: .4, hop: 140 });
  });
}
function end(b) {
  const z = el({ left: '470px', top: b.y0 + 420 + 'px', zIndex: 12 }, ZMARK(140, C.pink), world); show(z, b.t0 + .05, 99, { from: .5 });
  KT(b, b.q, { y: 680, size: b.qSize || 112, lh: 1.04, step: .12 });
  const pill = el({ left: '80px', top: b.y0 + 1000 + 'px', width: '920px', height: '170px', borderRadius: '85px', background: C.pink, zIndex: 12, textAlign: 'center',
    lineHeight: '170px', fontFamily: 'Archivo', fontWeight: 800, fontSize: '66px', whiteSpace: 'nowrap', color: '#fff', letterSpacing: '-.01em' }, b.pill, world);
  pill.dataset.ballOff = 14;
  const tp = b.t0 + .9; show(pill, tp, 99, { from: .6 }); cue(tp, 'pop', -13);
  KT(b, b.sub, { y: 1240, size: 44, font: 'Geist', weight: 500, color: dim(b), ls: '0', from: 1.4, step: .07, db: -22 });
  ballKey(tp + .4, pill, { fly: .5, hop: 260, snd: 'thud' });
}
const BUILD = { hook, list, swap, screen, end };
BEATS.forEach(b => BUILD[b.type](b));
hud(HUD);
grain(.07); vignette(.32);
start(DUR);
