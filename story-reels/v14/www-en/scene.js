// "www" reel in poster-motion style. Timings follow the voice-over word times in words.js.
const DUR = 27.2;
const URL0 = 'yourbusiness.com', URL1 = 'www.yourbusiness.com';

// phone cut-out with a live screen, turned in real 3D perspective
function phone(S, z, x, y, w, o) {
  const hh = w * 1062 / 717;
  const wrap = h('div', `position:absolute;left:${x - w / 2}px;top:${y - hh}px;width:${w}px;height:${hh}px;perspective:2200px`);
  const body = h('div', `position:absolute;inset:0;transform-style:preserve-3d;filter:drop-shadow(0 40px 50px rgba(0,0,0,.45))`);
  const im = h('div', `position:absolute;inset:0;border-radius:${w * .14}px;background:linear-gradient(135deg,#3a3a3a,#0d0d0d 40%,#262626 70%,#090909);box-shadow:inset 0 0 0 ${w * .006}px #555,inset 0 0 0 ${w * .012}px #111`);
  const btn = h('div', `position:absolute;right:${-w * .012}px;top:22%;width:${w * .014}px;height:12%;border-radius:4px;background:#222`);
  const isl = h('div', `position:absolute;left:37%;top:${w * .045}px;width:26%;height:${w * .055}px;border-radius:99px;background:#000;z-index:2`);
  const scr = h('div', `position:absolute;left:${w * .035}px;top:${w * .035}px;right:${w * .035}px;bottom:${w * .035}px;border-radius:${w * .11}px;overflow:hidden;background:#fafafa;font-family:'Inter Tight'`);
  body.append(btn); scr.appendChild(isl);
  const bar = h('div', `position:absolute;left:6%;right:6%;top:${w * .11}px;height:${w * .085}px;border-radius:${w * .05}px;background:#e9e9e9;font:600 ${w * .038}px/${w * .085}px 'Inter Tight';padding-left:${w * .04}px;color:#111;white-space:nowrap;overflow:hidden`);
  const body2 = h('div', `position:absolute;left:9%;right:9%;top:${w * .42}px;color:#111`);
  scr.append(bar, body2); body.append(im, scr); wrap.appendChild(body);
  add(S, z, wrap, (t) => {
    const st = o.state(t);
    bar.innerHTML = st.url + (st.caret && Math.floor(t * 3) % 2 === 0 ? '<span style="color:' + PINK + '">|</span>' : '');
    body2.innerHTML = st.page === 'err'
      ? `<div style="font:800 ${w * .07}px/1 'Inter Tight';letter-spacing:-.04em">:(</div><div style="font:800 ${w * .058}px/1.08 'Inter Tight';letter-spacing:-.03em;margin-top:${w * .05}px">This site can't<br>be reached</div><div style="font:600 ${w * .03}px/1.4 'Inter Tight';margin-top:${w * .04}px;color:#777">DNS_PROBE_FINISHED_NXDOMAIN</div>`
      : st.page === 'ok'
        ? `<div style="height:${w * .32}px;background:#111;border-radius:${w * .03}px"></div><div style="font:800 ${w * .06}px/1.05 'Inter Tight';letter-spacing:-.03em;margin-top:${w * .05}px">Your Business</div><div style="height:${w * .02}px;width:70%;background:#ddd;margin-top:${w * .04}px"></div><div style="height:${w * .02}px;width:55%;background:#ddd;margin-top:${w * .025}px"></div><div style="height:${w * .075}px;width:45%;background:${PINK};border-radius:99px;margin-top:${w * .06}px"></div>`
        : `<div style="height:${w * .03}px;width:40%;background:#e6e6e6;margin-top:${w * .1}px"></div>`;
    const u = (t - S.t0) / (S.t1 - S.t0);
    body.style.transform = `rotateY(${lerp(o.ry0, o.ry1, eio(u))}deg) rotateX(${o.rx || 6}deg) rotateZ(${o.rz || 0}deg)`;
  });
  return wrap;
}
// small UI card with a thin leader line (for the DNS / redirect diagram)
function card(S, z, x, y, w, title, rows, at, o = {}) {
  const el = h('div', `position:absolute;left:${x}px;top:${y}px;width:${w}px;background:${o.bg || '#fff'};color:#0b0b0c;border-radius:18px;padding:22px 26px;font-family:'Inter Tight';box-shadow:0 30px 60px rgba(0,0,0,.35)`,
    `<div style="font:600 17px/1 'Inter Tight';letter-spacing:.12em;color:#888;text-transform:uppercase">${title}</div>` +
    rows.map((r) => `<div style="display:flex;gap:18px;margin-top:16px;font:800 30px/1 'Inter Tight';letter-spacing:-.02em;white-space:nowrap">${r.map((c, i) => `<span style="${i === 0 ? 'color:' + PINK : ''}">${c}</span>`).join('')}</div>`).join(''));
  add(S, z, el, (t) => { const u = back((t - at) / .5); el.style.opacity = clamp((t - at) / .12); el.style.transform = `translateY(${(1 - Math.min(1, u)) * 60}px) scale(${.85 + .15 * u}) rotate(${o.rot || 0}deg)`; });
  cue(at, 'pop', -13, o.pitch || 1.1);
  return el;
}
function leader(S, z, x1, y1, x2, y2, at, o = {}) {   // thin line that draws itself, with a dot at the end
  const len = Math.hypot(x2 - x1, y2 - y1), c = o.color || (S.dark ? '#fff' : '#111');
  const el = h('div', 'position:absolute;left:0;top:0', `<svg width="1080" height="1920" style="overflow:visible"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2" stroke-dasharray="${len}" stroke-dashoffset="${len}"/><circle cx="${x2}" cy="${y2}" r="7" fill="${c}" opacity="0"/></svg>`);
  const ln = el.querySelector('line'), dot = el.querySelector('circle');
  add(S, z, el, (t) => { const u = eo((t - at) / .35); ln.setAttribute('stroke-dashoffset', len * (1 - u)); dot.setAttribute('opacity', u > .95 ? 1 : 0); });
  return el;
}
const typed = (str, a, b, t) => str.slice(0, Math.round(clamp((t - a) / (b - a)) * str.length));

// ---------------- 1. hook: typewriter poster (old Krea cut-out, new role) ----------------
{
  const S = scene(0, 3.15, { cam: { s0: 1.0, s1: 1.1, y0: 0, y1: -30 }, noCut: true });
  label(S, .1, 70, 70, 'Website check\nin 5 seconds', { size: 22, wt: 800 });
  label(S, .1, 70, 132, 'by z-one.dev', { size: 15 });
  badge(S, .15, 950, 60, '01');
  label(S, .1, 860, 140, 'tip / 001', { size: 15 });
  bigWord(S, .05, 'www.www.', 1500, { x0: 40, x1: -620, size: 560 });
  circle(S, .3, 470, 1020, 360, { at: 0, instant: true });
  dottedRing(S, .35, 520, 1060, 470, { spin: 10 });
  circle(S, .55, 860, 1460, 42, { at: .9 });
  img(S, .6, 'typewriter.png', 560, 1420, 880, { drift: [8, 0, 1.4] });
  barcode(S, .45, 70, 1690, 240, 46, 4);
  grid(S, .45, 930, 1660, 11, 8, 5);
  label(S, .45, 70, 1770, 'Illustration', { size: 14, ls: .14 });
  star(S, .7, 880, 760, 34, { at: 1.84 });
  glitch(S, .8, 220, 600, 640, 500, { bursts: [[1.8, 2.1], [2.9, 3.15]] });
  kinetic(S, .45, 90, 330, [
    { a: 0, b: 2, size: 78, wt: 300 },
    { a: 3, b: 5, size: 156, wt: 800, mt: -8, pink: [5] },
  ], { cover: true, from: 0 });
  cue(1.84, 'swish', -14, 1.2);
}
// ---------------- 2. "five seconds" black poster with the clock ----------------
{
  const S = scene(3.15, 4.3, { dark: true, flash: true, cam: { s0: 1.06, s1: 1.16, r0: -1, r1: 1 }, out: { d: .2, s: 1.6, blur: 14 } });
  bigWord(S, .05, '00:05', 1380, { x0: -40, x1: -420, size: 600, color: '#1d1d1d' });
  circle(S, .3, 540, 1050, 300, { fill: 'none', stroke: 'rgba(255,255,255,.35)', sw: 2, instant: true });
  circle(S, .32, 540, 1050, 380, { fill: 'none', stroke: 'rgba(255,255,255,.15)', sw: 2, instant: true });
  circle(S, .5, 760, 820, 70, { at: 3.3 });
  img(S, .7, 'clock.png', 540, 1380, 620, { pop: .8, inAt: 3.15, inDur: .3 });
  label(S, .2, 70, 1800, 'T-minus 00:05', { size: 16 });
  label(S, .2, 860, 1800, 'stopwatch', { size: 16 });
  glitch(S, .9, 200, 500, 680, 900, { bursts: [[3.15, 3.35], [4.0, 4.3]] });
  kinetic(S, .45, 70, 330, [{ a: 6, b: 6, size: 80, wt: 300 }, { a: 7, b: 7, size: 190, wt: 800, mt: -10 }], { align: 'center', width: 940 });
  cue(3.2, 'clock', -12); cue(4.1, 'woosh', -14, 1.1);
}
// ---------------- 3a. does it open?  phone, URL without www ----------------
{
  const S = scene(4.3, 5.44, { inn: { d: .25, s: 1.35, blur: 10 }, cam: { s0: 1.02, s1: 1.1, x0: 20, x1: -20 } });
  rect(S, .3, 300, 520, 520, 980, { stroke: PINK, sw: 3, at: 4.3, sfx: false });
  rect(S, .25, 220, 600, 520, 900, { at: 4.35, dur: .4 });
  bigWord(S, .05, 'open?', 1420, { x0: 0, x1: -260, size: 560 });
  phone(S, .65, 560, 1600, 560, { ry0: -24, ry1: -12, rz: -3, state: (t) => ({ url: URL0, caret: false, page: t > 4.85 ? 'ok' : 'blank' }) });
  label(S, .1, 70, 70, 'step 1', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'no www', { size: 15 });
  label(S, .5, 830, 640, 'Illustration', { size: 14, ls: .14 });
  kinetic(S, .45, 70, 300, [{ a: 8, b: 10, size: 150, wt: 800 }]);
  cue(4.88, 'success', -14);
}
// ---------------- 3b. now type it with www. (new angle) ----------------
{
  const S = scene(5.44, 8.0, { cam: { s0: 1.12, s1: 1.0, x0: -30, x1: 30, r0: 1.5, r1: -1 } });
  circle(S, .2, 700, 980, 330, { at: 5.44 });
  dottedRing(S, .3, 700, 980, 420, { color: '#111', spin: -8 });
  bigWord(S, .05, 'www.', 1450, { x0: -500, x1: 0, size: 560 });
  phone(S, .65, 470, 1700, 620, { ry0: 22, ry1: 10, rz: 3, state: (t) => { const s = typed(URL1, 5.8, 6.9, t); return { url: s || '&nbsp;', caret: t < 7.0, page: t > 7.15 ? 'ok' : 'blank' }; } });
  label(S, .1, 70, 70, 'step 2', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'with www', { size: 15 });
  grid(S, .4, 920, 1760, 9, 7, 11);
  glitch(S, .9, 120, 900, 700, 600, { bursts: [[6.6, 6.9]] });
  kinetic(S, .45, 70, 300, [{ a: 11, b: 13, size: 78, wt: 300 }, { a: 14, b: 15, size: 156, wt: 800, mt: -6, pink: [15] }]);
  for (let i = 0; i < 12; i++) cue(5.8 + i * .09, i % 2 ? 'type1' : 'type2', -16, 1 + (i % 3) * .05);
  cue(7.15, 'success', -14, 1.05);
}
// ---------------- 4. same page: NEW Krea image, the man between two identical doors ----------------
{
  const S = scene(8.0, 10.2, { flash: true, cam: { s0: 1.0, s1: 1.12, y0: 20, y1: -20 } });
  rect(S, .15, 300, 560, 480, 820, { at: 8.0, from: 'top', dur: .5 });
  rect(S, .2, 260, 520, 560, 900, { stroke: '#111', sw: 2, instant: true, sfx: false });
  bigWord(S, .05, 'same.', 1460, { x0: 80, x1: -400, size: 560, color: '#c9c9c7' });
  img(S, .6, 'doors.png', 540, 1830, 900);
  leader(S, .7, 300, 1120, 180, 905, 8.5); label(S, .5, 90, 860, URL0, { size: 20, wt: 800, upper: false, at: 8.6, css: 'background:#fff;padding:8px 14px;border-radius:99px' });
  leader(S, .7, 790, 1120, 860, 1045, 8.7); label(S, .5, 660, 1000, URL1, { size: 20, wt: 800, upper: false, at: 8.8, css: 'background:#fff;padding:8px 14px;border-radius:99px' });
  label(S, .1, 70, 70, 'Fig. 2', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'two addresses, one page', { size: 15 });
  label(S, .1, 860, 1800, 'Illustration', { size: 14, ls: .14 });
  kinetic(S, .45, 70, 300, [{ a: 16, b: 19, size: 78, wt: 300 }, { a: 20, b: 22, size: 156, wt: 800, mt: -6 }]);
  cue(9.44, 'hit', -14);
}
// ---------------- 5. error: black poster, NASA earth (internet image), nobody finds you ----------------
{
  const S = scene(10.2, 14.6, { dark: true, cam: { s0: 1.0, s1: 1.1, y0: 40, y1: -10 } });
  img(S, .15, 'earth.png', 540, 2700, 1500, { shadow: false, spin: 1.2 });
  circle(S, .05, 900, -260, 520, { fill: 'none', stroke: 'rgba(255,255,255,.25)', instant: true });
  bigWord(S, .1, 'nothing.', 1240, { x0: 80, x1: -900, size: 380, color: '#232323' });
  circle(S, .4, 830, 610, 44, { at: 11.28 });
  phone(S, .6, 540, 1380, 380, { ry0: 14, ry1: -14, rx: 4, state: () => ({ url: URL1, caret: false, page: 'err' }) });
  label(S, .3, 70, 1800, 'Earth, Apollo 17, 1972 / NASA', { size: 14, ls: .1 });
  label(S, .3, 790, 70, 'error 404 of\nthe real world', { size: 15, css: 'text-align:right' });
  glitch(S, .9, 150, 500, 760, 900, { bursts: [[11.28, 11.6], [13.84, 14.2]] });
  kinetic(S, .45, 70, 260, [{ a: 23, b: 26, size: 72, wt: 300 }, { a: 27, b: 29, size: 140, wt: 800, mt: -6, pink: [29] }], { to: 11.9 });
  kinetic(S, .45, 70, 260, [{ a: 30, b: 35, size: 72, wt: 300 }, { a: 36, b: 37, size: 150, wt: 800, mt: -6 }], { from: 11.9 });
  cue(11.28, 'error', -12); cue(11.28, 'glitch', -16); cue(13.84, 'noise', -18);
}
// ---------------- 6. people type it both ways: Met statue (internet, CC0) on a pink disc ----------------
{
  const S = scene(14.6, 16.5, { flash: true, cam: { s0: 1.12, s1: 1.0, x0: 30, x1: -30 } });
  circle(S, .2, 560, 1080, 380, { at: 14.6 });
  dottedRing(S, .3, 560, 1080, 480, { color: '#111' });
  bigWord(S, .05, 'both ways', 1500, { x0: -700, x1: 0, size: 440 });
  img(S, .6, 'statue.png', 560, 1820, 700, { drift: [6, 0, 1.2] });
  label(S, .3, 70, 1800, 'Marble statue of an old woman / The Met, CC0', { size: 14, ls: .1 });
  label(S, .1, 70, 70, 'people', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'type it however they like', { size: 15 });
  barcode(S, .4, 800, 120, 210, 40, 9);
  kinetic(S, .45, 70, 280, [{ a: 38, b: 41, size: 78, wt: 300 }, { a: 42, b: 43, size: 170, wt: 800, mt: -6 }]);
  cue(15.84, 'hit', -15);
}
// ---------------- 7. flyer, business card, memory: 1835 trade card (Met, CC0) in 3D ----------------
{
  const S = scene(16.5, 19.5, { cam: { s0: 1.0, s1: 1.14, r0: -1.5, r1: 1 } });
  rect(S, .15, 170, 820, 740, 620, { at: 16.5 });
  bigWord(S, .05, 'flyer card memory', 1470, { x0: 60, x1: -1500, size: 400 });
  const wrap = h('div', 'position:absolute;left:150px;top:740px;width:780px;height:494px;perspective:1800px');
  const cd = h('img', 'width:100%;height:100%;object-fit:cover;box-shadow:0 40px 70px rgba(0,0,0,.45)'); cd.src = IMG + 'tradecard.jpg'; wrap.appendChild(cd);
  add(S, .6, wrap, (t) => { const u = (t - S.t0) / 3; cd.style.transform = `rotateY(${lerp(-28, 14, eio(u))}deg) rotateX(${lerp(12, 4, u)}deg) rotateZ(${lerp(-6, -2, u)}deg) scale(${lerp(.86, 1, eo((t - 17.6) / .5)) })`; });
  img(S, .75, 'envelope.png', 830, 1660, 380, { inAt: 16.96, inDur: .4, rise: 80, rot: 8 });
  img(S, .8, 'magnifier.png', 260, 1720, 360, { inAt: 18.72, inDur: .4, rise: 80, rot: -14 });
  label(S, .3, 70, 1800, 'Trade card, Paris, 1835 / The Met, CC0', { size: 14, ls: .1 });
  leader(S, .7, 760, 760, 900, 640, 17.7); label(S, .7, 780, 600, 'business card', { size: 18, wt: 800, at: 17.8 });
  kinetic(S, .45, 70, 260, [{ a: 44, b: 49, size: 78, wt: 300, txt: ['from', 'a', 'flyer', 'a', 'business', 'card'] }, { a: 50, b: 51, size: 170, wt: 800, mt: -6, pink: [51] }]);
  cue(16.96, 'page', -12); cue(17.6, 'slide', -14); cue(18.72, 'pop', -13, .9);
}
// ---------------- 8. the fix: laptop + DNS / redirect cards ----------------
{
  const S = scene(19.5, 23.95, { dark: true, flash: true, cam: { s0: 1.08, s1: 1.0, y0: -20, y1: 20 } });
  circle(S, .15, 330, 1200, 300, { at: 19.6 });
  bigWord(S, .05, 'DNS', 1380, { x0: -100, x1: -500, size: 620, color: '#1c1c1c' });
  img(S, .45, 'laptop.png', 520, 1700, 900, { pop: .9, inAt: 19.5, inDur: .3 });
  card(S, .75, 470, 760, 540, 'DNS record', [['CNAME', 'www', '→ ' + URL0]], 20.64, { rot: 2 });
  card(S, .8, 90, 1000, 560, 'Redirect', [['301', 'www → https://' + URL0.replace('.com', '…')]], 22.0, { rot: -2, pitch: 1.2 });
  leader(S, .7, 740, 960, 700, 1250, 20.9, { color: '#fff' });
  label(S, .3, 70, 1800, 'Illustration / record names differ per host', { size: 14, ls: .1 });
  label(S, .3, 860, 70, 'at your host', { size: 18, wt: 800, at: 22.9 });
  star(S, .6, 920, 1280, 40, { at: 23.36, color: PINK });
  glitch(S, .9, 150, 700, 760, 700, { bursts: [[20.64, 20.9], [22.0, 22.25]] });
  kinetic(S, .45, 70, 260, [{ a: 52, b: 54, size: 78, wt: 300, txt: ['the', 'fix', 'is'] }, { a: 55, b: 57, size: 140, wt: 800, mt: -6, upper: false, txt: ['one', 'DNS', 'record'] }], { to: 21.45, keep: true });
  kinetic(S, .45, 70, 260, [{ a: 58, b: 59, size: 78, wt: 300 }, { a: 60, b: 60, size: 150, wt: 800, mt: -6 }, { a: 61, b: 63, size: 78, wt: 300, mt: 4 }], { from: 21.45 });
  cue(20.64, 'type2', -12); cue(22.0, 'type2', -12, 1.1); cue(23.36, 'pop', -13, 1.2);
}
// ---------------- 9. end card: comment WWW ----------------
{
  const S = scene(23.95, DUR, { flash: true, cam: { s0: 1.0, s1: 1.1 } });
  circle(S, .2, 540, 1120, 420, { at: 23.95 });
  dottedRing(S, .3, 540, 1120, 520, { color: '#111', spin: 12 });
  bigWord(S, .05, 'comment', 1540, { x0: 100, x1: -700, size: 420 });
  img(S, .65, 'envelope.png', 560, 1560, 600, { inAt: 25.84, inDur: .45, rise: 160, rot: -6, drift: [6, 0, 2] });
  label(S, .1, 70, 70, 'z-one.dev', { size: 22, wt: 800, upper: false }); label(S, .1, 70, 100, 'websites that get found', { size: 15 });
  badge(S, .15, 950, 60, '01');
  barcode(S, .4, 70, 1760, 240, 40, 21);
  kinetic(S, .45, 70, 740, [{ a: 64, b: 64, size: 90, wt: 300 }, { a: 65, b: 65, size: 300, wt: 800, mt: -20, upper: true, txt: ['WWW'] }], { align: 'center', width: 940, color: '#fff', shadow: true, to: 25.5 });
  kinetic(S, .45, 70, 560, [{ a: 64, b: 65, size: 64, wt: 300, upper: false, txt: ['comment', 'WWW'] }, { a: 66, b: 71, size: 96, wt: 800, mt: 0, txt: ['and', "i'll", 'send', 'you', 'the', 'steps'] }], { align: 'center', width: 940, from: 25.5, keep: true });
  cue(24.4, 'drama', -12); cue(25.84, 'woosh', -14);
}
