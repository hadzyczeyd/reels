/* "How much is your website costing you?" · Z-One value reel · 9:16 · VO-led, SFX only. Data-story style:
 * one reading per screen, counters roll to the exact value, one signal colour (pink), every number from the example.
 * time    VO                                              on screen                                            sound
 *  0.00   "Same website. Same visitors."                  two kicker lines wipe in                             tick ×2
 *  2.48   "Twelve thousand euros more a year."            +€12,000 rolls up and locks                          counter ticks · impact
 *  6.32   "Take a business with a thousand visitors…"     1,000 dots wave in; ledger row 1                     data reveal · pop
 *  9.12   "One in a hundred sends an inquiry. That's ten" 10 dots turn pink, the rest dim; row 2               ticks · pop
 * 12.24   "One in five… becomes a customer. That's two."  2 of the 10 grow; row 3                              pop
 * 15.76   "At five hundred euros a job…"                  row 4, then total €1,000 / month                     pop · ding
 * 20.05   "Now don't touch the traffic."                  everything dims except "1 in 100"                    low hit
 * 22.13   "Change one number."                            big line                                             tick
 * 23.73   "Get two people in a hundred…"                  1 in 100 flips to 2 in 100                          flip
 * 27.33   "Say what you offer in the first line…"         website card: headline, button, short form, reply    pops · click · ding
 * 34.29   "Twenty inquiries. Four customers. Two thousand" ledger rolls to 20 / 4 / €2,000                     ticks
 * 37.80   "That's twelve thousand more a year…"           12-month graph, gap fills pink, +€12,000             riser · impact
 * 42.51   "Selling a course? Same math."                  "€500 / job" swaps to "your price"                   whoosh · flip
 * 46.67   "Comment COST…"                                 CTA + calculator preview                             impact · pops
 */
const DUR_ = 52.6;
const NUMF = n => n.toLocaleString('en-US');
const eur = n => '€' + NUMF(Math.round(n));

/* ---------- 0 · hook ---------- */
{
  const s = makeScene(0, 5.5);
  const k1 = el(s.cam, 't mono', {left: '0px', width: '1080px', textAlign: 'center', top: '620px', fontSize: '34px', color: INK}, 'Same website.');
  const k2 = el(s.cam, 't mono', {left: '0px', width: '1080px', textAlign: 'center', top: '676px', fontSize: '34px', color: INK}, 'Same visitors.');
  const big = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '760px', fontSize: '210px', fontWeight: 700, letterSpacing: '-0.06em', color: PINK, fontVariantNumeric: 'tabular-nums'}, '+€0');
  const per = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '1010px', fontSize: '56px', fontWeight: 600, letterSpacing: '-0.03em', opacity: 0}, 'more a year');
  const zero = el(s.cam, 't mono', {left: '0px', width: '1080px', textAlign: 'center', top: '1120px', fontSize: '28px', opacity: 0}, 'zero extra traffic');
  const wipe = (e, t, t0) => { const k = easeOut(seg(t, t0, t0 + 0.3)); e.style.clipPath = `inset(0 ${((1 - k) * 100).toFixed(1)}% 0 0)`; };
  s.upd.push(t => {
    wipe(k1, t, 0.0); wipe(k2, t, 1.2);
    const v = 12000 * easeOut(seg(t, 2.45, 3.45)); big.textContent = '+' + eur(Math.round(v / 100) * 100);
    const lock = t >= 3.45 ? Math.exp(-(t - 3.45) * 9) * Math.cos((t - 3.45) * 30) : 0; big.style.transform = `scale(${(1 + 0.06 * lock).toFixed(3)})`;
    popK(per, sp(t, 3.85, 16, 0.8), 20); popK(zero, sp(t, 4.4, 16, 0.85), 10);
  });
  s.camF = t => ({x: 540, y: 900, s: lerp(1.0, 1.06, ease(seg(t, 0, 5.5)))});
}

/* ---------- 1 · the math, the fix, the payoff (one stage + one ledger) ---------- */
{
  const s = makeScene(5.2, 46.95);
  // ---- ledger (bottom) ----
  const led = el(s.cam, 'card', {left: '70px', top: '1000px', width: '940px', height: '640px'});
  el(led, 't mono', {left: '40px', top: '34px', fontSize: '22px'}, 'Example business · per month');
  const R = [
    ['Visitors', 1000, v => NUMF(v), 7.52],
    ['Send an inquiry', 10, v => NUMF(v), 11.2, '1 in 100'],
    ['Become customers', 2, v => NUMF(v), 14.64, '1 in 5'],
    ['Average job', 500, v => eur(v), 16.0],
    ['Website makes', 1000, v => eur(v), 18.56],
  ];
  const rows = R.map(([lab, v, f, tk, rate], i) => {
    const total = i === 4;
    const r = el(led, 'row', {top: px(92 + i * 106), height: '92px', left: '28px', right: '28px', opacity: 0, background: total ? 'rgba(255,79,163,0.10)' : '#0E1012', borderColor: total ? PINK : 'rgba(255,255,255,0.08)'});
    const l = el(r, 't', {left: '26px', top: '26px', fontSize: '32px', fontWeight: total ? 700 : 500, color: total ? INK : '#C9CCD0'}, lab);
    const rt = rate ? el(r, 'pill', {left: '330px', top: '18px', height: '56px', fontSize: '26px', fontFamily: "'Geist Mono', monospace", borderColor: 'rgba(255,255,255,0.18)', color: INK}, rate) : null;
    const val = el(r, 't', {right: '28px', top: '18px', fontSize: '48px', fontWeight: 700, letterSpacing: '-0.03em', color: total ? PINK : INK, fontVariantNumeric: 'tabular-nums'}, '');
    return {r, l, rt, val, v, f, tk, total};
  });
  const per = el(rows[4].r, 't', {right: '200px', top: '34px', fontSize: '26px', color: MUTED, opacity: 0}, '/ month');
  el(s.cam, 't mono', {left: '0px', width: '1080px', textAlign: 'center', top: '1680px', fontSize: '20px', color: '#5A5E63'}, 'Example numbers, not an industry average');

  // ---- stage (top): dots → "change one number" → 2 in 100 → website fixes → graph → course ----
  const ST = {x: 90, y: 250, w: 900, h: 690};
  const cv = document.createElement('canvas'); cv.width = 900; cv.height = 620; Object.assign(cv.style, {position: 'absolute', left: px(ST.x), top: px(ST.y + 30)}); s.cam.appendChild(cv);
  const g = cv.getContext('2d');
  const COLS = 40, ROWS = 25, SPX = 900 / COLS, SPY = 560 / ROWS;
  const r = rng(42); const idx = [...Array(1000).keys()]; for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const INQ = idx.slice(0, 10).sort((a, b) => a - b), CUST = [INQ[3], INQ[7]];
  const dotPos = i => ({x: SPX / 2 + (i % COLS) * SPX, y: SPY / 2 + Math.floor(i / COLS) * SPY});
  const rowPos = j => ({x: 450 - 4.5 * 80 + j * 80, y: 300});
  const caption = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '205px', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.02em'}, '');
  const drawDots = t => {
    g.clearRect(0, 0, 900, 620);
    const dim = ease(seg(t, 9.3, 9.8)), gather = ease(seg(t, 11.15, 11.95)), cust = ease(seg(t, 12.6, 13.4)), out = 1 - ease(seg(t, 19.9, 20.3));
    for (let i = 0; i < 1000; i++) {
      const a = clamp(seg(t, 6.4 + ((i % COLS) / COLS) * 1.1 + Math.floor(i / COLS) * 0.012, 6.6 + ((i % COLS) / COLS) * 1.1 + Math.floor(i / COLS) * 0.012));
      if (a <= 0) continue;
      const k = INQ.indexOf(i), isInq = k >= 0, isCust = CUST.includes(i);
      let {x, y} = dotPos(i), rad = 4.2, col = 'rgba(237,237,235,', al = 0.85 * a;
      if (isInq) {
        const pinkK = ease(seg(t, 9.15, 9.5)); if (pinkK > 0) { col = 'rgba(255,79,163,'; rad = lerp(4.2, 7, pinkK); }
        const p = rowPos(k); x = lerp(x, p.x, gather); y = lerp(y, p.y, gather); rad = lerp(rad, 16, gather);
        if (!isCust) al = al * (1 - 0.8 * cust); else rad = lerp(rad, 30, cust);
      } else al = al * (1 - 0.82 * dim) * (1 - gather);
      g.globalAlpha = al * out; g.fillStyle = col + '1)'; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
  };
  const lab10 = el(s.cam, 't mono', {left: '0px', width: '1080px', textAlign: 'center', top: px(ST.y + 30 + 360), fontSize: '30px', color: PINK, opacity: 0}, '');
  // "Change one number."
  const change = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '470px', fontSize: '100px', fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1.0, opacity: 0}, 'Change<br><span style="color:#FF4FA3">one number.</span>');
  const flip = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '400px', fontSize: '150px', fontWeight: 700, letterSpacing: '-0.05em', opacity: 0, fontVariantNumeric: 'tabular-nums'}, '');
  const flipSub = el(s.cam, 't mono', {left: '0px', width: '1080px', textAlign: 'center', top: '620px', fontSize: '30px', opacity: 0}, 'visitors send an inquiry');
  // website card with the four fixes
  const web = el(s.cam, 'card', {left: '150px', top: '250px', width: '780px', height: '690px', opacity: 0});
  el(web, 't', {left: '0px', top: '0px', width: '780px', height: '54px', borderBottom: '1.5px solid rgba(255,255,255,0.08)'}, '<div style="position:absolute;left:24px;top:20px;display:flex;gap:9px"><i style="width:13px;height:13px;border-radius:50%;background:#3A3D42;display:block"></i><i style="width:13px;height:13px;border-radius:50%;background:#3A3D42;display:block"></i><i style="width:13px;height:13px;border-radius:50%;background:#3A3D42;display:block"></i></div>');
  const head = el(web, 't', {left: '40px', top: '90px', width: '700px', whiteSpace: 'normal', fontSize: '50px', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.05}, hlSpan('What you do, for who,') + '<br>' + hlSpan('in one line.'));
  const btn = el(web, 't', {left: '40px', top: '250px', width: '700px', height: '100px', borderRadius: '22px', background: PINK, color: '#0B0C0D', fontSize: '38px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0}, 'Get a quote');
  const form = [0, 1, 2].map(i => el(web, 't', {left: '40px', top: px(380 + i * 74), width: '700px', height: '60px', borderRadius: '14px', background: '#0E1012', border: '1.5px solid rgba(255,255,255,0.10)', boxSizing: 'border-box', fontSize: '26px', color: '#5A5E63', padding: '14px 20px', opacity: 0}, ['Name', 'Phone or email', 'Message'][i]));
  const reply = el(web, 'pill', {left: '40px', top: '612px', height: '56px', borderColor: GREEN, color: INK, background: 'rgba(63,191,134,0.14)', opacity: 0}, '✓ Replied the same day');
  const tags = [['First line', 27.33], ['One button', 29.57], ['Short form', 31.17], ['Same-day reply', 32.29]].map(([s2, tk]) => ({e: null, s2, tk}));
  // graph
  const gr = el(s.cam, 't', {left: px(ST.x), top: px(ST.y), width: px(ST.w), height: px(ST.h), opacity: 0});
  const GW = 780, GH = 440, GX = 60, GY = 190;
  gr.innerHTML = `<div style="position:absolute;left:0;top:0;font:600 40px Geist;letter-spacing:-.02em">Earned from the same visitors</div>
    <svg width="${ST.w}" height="${ST.h}" style="position:absolute;left:0;top:0;overflow:visible">
      <line x1="${GX}" y1="${GY + GH}" x2="${GX + GW}" y2="${GY + GH}" stroke="#3A3D42" stroke-width="2"/>
      <path id="gap" fill="rgba(255,79,163,0.28)" d=""/>
      <path id="la" fill="none" stroke="#7D8186" stroke-width="5" stroke-linecap="round" d=""/>
      <path id="lb" fill="none" stroke="#FF4FA3" stroke-width="6" stroke-linecap="round" d=""/>
      <text x="${GX}" y="${GY + GH + 46}" fill="#7D8186" font-family="Geist Mono" font-size="28">month 1</text>
      <text x="${GX + GW}" y="${GY + GH + 46}" fill="#7D8186" font-family="Geist Mono" font-size="28" text-anchor="end">month 12</text>
      <text id="ta" x="${GX + GW}" y="${GY + GH * 0.5 + 62}" fill="#C9CCD0" font-family="Geist" font-size="30" font-weight="600" text-anchor="end">€12,000</text>
      <text id="tb" x="${GX + GW - 14}" y="${GY - 16}" fill="#FF4FA3" font-family="Geist" font-size="30" font-weight="700" text-anchor="end">€24,000</text>
    </svg>
    <div id="gapl" style="position:absolute;left:${GX}px;top:62px;font:700 76px Geist;letter-spacing:-.04em;color:#FF4FA3;font-variant-numeric:tabular-nums"></div>`;
  const la = gr.querySelector('#la'), lb = gr.querySelector('#lb'), gap = gr.querySelector('#gap'), ta = gr.querySelector('#ta'), tb = gr.querySelector('#tb'), gapl = gr.querySelector('#gapl');
  const P = (m, per) => [GX + (m / 12) * GW, GY + GH - (per * m / 24000) * GH];
  // course swap
  const course = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '420px', fontSize: '96px', fontWeight: 700, letterSpacing: '-0.05em', lineHeight: 1.02, opacity: 0}, 'Selling a course?<br><span style="color:#FF4FA3">Same math.</span>');

  const stageVis = (t, a, b) => ease(seg(t, a, a + 0.35)) * (1 - ease(seg(t, b - 0.3, b)));
  s.upd.push(t => {
    // stage pieces
    drawDots(t); cv.style.opacity = stageVis(t, 6.0, 20.3).toFixed(3);
    caption.textContent = t < 9.1 ? 'A thousand visitors a month' : t < 12.2 ? '1 in 100 sends an inquiry' : '1 in 5 becomes a customer';
    caption.style.opacity = (ease(seg(t, 6.5, 6.9)) * (1 - ease(seg(t, 19.9, 20.2)))).toFixed(3);
    lab10.textContent = t < 12.6 ? '10 inquiries' : '2 customers'; lab10.style.opacity = (ease(seg(t, 11.6, 11.9)) * (1 - ease(seg(t, 19.9, 20.2)))).toFixed(3);
    const ch = sp(t, 22.1, 16, 0.75); change.style.opacity = (clamp(ch * 1.5) * (1 - ease(seg(t, 23.5, 23.75)))).toFixed(3); change.style.transform = `scale(${lerp(1.25, 1, ch).toFixed(3)})`;
    const fv = stageVis(t, 23.7, 27.25); flip.style.opacity = flipSub.style.opacity = fv.toFixed(3);
    const fk = ease(seg(t, 24.0, 24.35)); flip.innerHTML = (fk < 0.5 ? '1' : '<span style="color:#FF4FA3">2</span>') + ' in 100'; flip.style.transform = `rotateX(${(Math.sin(Math.PI * fk) * 80).toFixed(1)}deg)`;
    const wv = stageVis(t, 27.2, 34.2); web.style.opacity = wv.toFixed(3); web.style.transform = `translateY(${((1 - ease(seg(t, 27.2, 27.6))) * 40).toFixed(1)}px)`;
    head.querySelectorAll('.hs').forEach((h, j) => setHL(h, ease(seg(t, 27.6 + j * 0.3, 28.1 + j * 0.3))));
    popK(btn, sp(t, 29.6, 18, 0.65), 20);
    form.forEach((f, i) => popK(f, sp(t, 31.17 + i * 0.12, 18, 0.8), 16));
    popK(reply, sp(t, 32.3, 18, 0.7), 16);
    // graph
    gr.style.opacity = stageVis(t, 37.6, 42.5).toFixed(3);
    const dk = ease(seg(t, 37.8, 39.4));
    const pathOf = (per, k) => { let d = ''; for (let m = 0; m <= 12 * k + 1e-6; m += 0.25) { const [x, y] = P(Math.min(m, 12 * k), per); d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return d; };
    la.setAttribute('d', pathOf(1000, Math.max(dk, 0.001))); lb.setAttribute('d', pathOf(2000, Math.max(dk, 0.001)));
    const gk = ease(seg(t, 38.6, 39.6)); let gd = ''; if (gk > 0) { for (let m = 0; m <= 12; m += 0.5) { const [x, y] = P(m, 2000); gd += (gd ? 'L' : 'M') + x + ' ' + y; } for (let m = 12; m >= 0; m -= 0.5) { const [x, y] = P(m, 1000); gd += 'L' + x + ' ' + y; } gd += 'Z'; }
    gap.setAttribute('d', gd); gap.style.opacity = gk;
    ta.style.opacity = tb.style.opacity = ease(seg(t, 39.3, 39.6));
    gapl.textContent = '+' + eur(Math.round(12000 * easeOut(seg(t, 38.67, 39.9)) / 100) * 100); gapl.style.opacity = ease(seg(t, 38.6, 38.9)).toFixed(3);
    course.style.opacity = stageVis(t, 42.45, 46.9).toFixed(3); course.style.transform = `translateY(${((1 - ease(seg(t, 42.45, 42.8))) * 30).toFixed(1)}px)`;
    // ledger
    led.style.opacity = ease(seg(t, 6.2, 6.6)).toFixed(3);
    const focus = ease(seg(t, 20.05, 20.5)) * (1 - ease(seg(t, 33.9, 34.3)));
    rows.forEach((o, i) => {
      popK(o.r, sp(t, o.tk - 0.15, 18, 0.8), 20);
      let v = o.v;
      const upd = [null, [34.29, 20], [35.57, 4], null, [36.91, 2000]][i];
      let shown = v * easeOut(seg(t, o.tk - 0.15, o.tk + 0.35));
      if (upd) shown = lerp(shown, upd[1], easeOut(seg(t, upd[0], upd[0] + 0.5)));
      if (i === 3 && t > 44.75) { o.val.innerHTML = '<span style="color:#7D8186;text-decoration:line-through;font-size:34px;margin-right:16px">€500</span><span style="color:#FF4FA3">your price</span>'; o.l.textContent = 'Average sale'; }
      else o.val.textContent = o.f(Math.round(shown));
      const keep = i === 1;
      o.r.style.opacity = t < o.tk - 0.15 ? 0 : (1 - (keep ? 0 : 0.75 * focus)).toFixed(3);
      if (keep) { o.r.style.borderColor = focus > 0.3 ? PINK : 'rgba(255,255,255,0.08)'; o.r.style.background = focus > 0.3 ? 'rgba(255,79,163,0.10)' : '#0E1012'; }
      if (o.rt && i === 1) o.rt.textContent = t > 24.2 ? '2 in 100' : '1 in 100';
      if (o.rt && i === 1) { o.rt.style.borderColor = t > 24.2 ? PINK : 'rgba(255,255,255,0.18)'; o.rt.style.color = t > 24.2 ? PINK : INK; }
    });
    per.style.opacity = ease(seg(t, 18.9, 19.2)).toFixed(3);
  });
  s.camF = t => ({x: 540, y: 960, s: kf([[5.2, 1.0], [20.0, 1.0], [20.6, 1.04], [33.9, 1.04], [34.4, 1.0], [46.95, 1.02]])(t)});
}

/* ---------- 2 · CTA ---------- */
{
  const s = makeScene(46.6, DUR_);
  const l1 = el(s.cam, 't', {top: '300px', fontSize: '112px', fontWeight: 600, letterSpacing: '-0.045em'}, 'Comment <span style="background:#FF4FA3;color:#0B0C0D;border-radius:24px;padding:0 28px">COST</span>');
  const l2 = el(s.cam, 't', {left: '0px', width: '1080px', textAlign: 'center', top: '470px', fontSize: '42px', color: '#B8BBC0'}, 'and get the calculator for your own numbers.');
  layouts.push(() => { l1.style.left = px(540 - l1.offsetWidth / 2); });
  const sh = el(s.cam, 't', {left: '110px', top: '600px', width: '860px', height: '900px', borderRadius: '28px', background: '#fff', color: '#111114', overflow: 'hidden', opacity: 0});
  el(sh, 't', {left: '36px', top: '30px', fontSize: '24px', fontWeight: 700, color: '#C21F6E', fontFamily: "'Geist Mono', monospace", letterSpacing: '.08em'}, 'WEBSITE COST CALCULATOR');
  el(sh, 't', {left: '36px', top: '66px', fontSize: '40px', fontWeight: 700, letterSpacing: '-0.02em'}, 'Your numbers');
  const IN = [['Visitors per month', '1,000'], ['Visitors who send an inquiry', '1%'], ['Inquiries that become customers', '20%'], ['Average sale', '€500']];
  const ins = IN.map(([a, b], i) => { const r2 = el(sh, 't', {left: '36px', top: px(140 + i * 92), width: '788px', height: '76px', borderBottom: '1.5px solid #E7E7EC', opacity: 0}); el(r2, 't', {left: '0px', top: '20px', fontSize: '28px', color: '#4A4A52'}, a); el(r2, 't', {right: '0px', top: '10px', width: '180px', height: '56px', borderRadius: '12px', background: '#FFE3F0', border: '2px solid #FF4FA3', fontSize: '28px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}, b); return r2; });
  const OUT = [['Your website makes', '€1,000 / month'], ['With 1 point more inquiries', '€2,000 / month'], ['Difference per year', '+€12,000']];
  const outs = OUT.map(([a, b], i) => { const r2 = el(sh, 't', {left: '36px', top: px(530 + i * 110), width: '788px', height: '92px', borderRadius: '16px', background: i === 2 ? '#FF4FA3' : '#F4F4F6', opacity: 0}); el(r2, 't', {left: '24px', top: '28px', fontSize: '28px', color: i === 2 ? '#fff' : '#4A4A52', fontWeight: 500}, a); el(r2, 't', {right: '24px', top: '20px', fontSize: '40px', fontWeight: 700, color: i === 2 ? '#fff' : '#111114'}, b); return r2; });
  const brand = el(s.cam, 't', {top: '1600px', display: 'flex', alignItems: 'center', gap: '14px', opacity: 0}, ZMARK(46) + '<span style="font:600 42px Geist;letter-spacing:-.03em">z-one<span style="color:#FF4FA3">.</span>dev</span>');
  layouts.push(() => { brand.style.left = px(540 - brand.offsetWidth / 2); });
  s.upd.push(t => {
    const a = sp(t, 46.67, 16, 0.6); l1.style.opacity = clamp(a * 1.5).toFixed(3); l1.style.transform = `scale(${lerp(1.3, 1, a).toFixed(3)})`;
    l2.style.opacity = ease(seg(t, 47.7, 48.1)).toFixed(3);
    const c = sp(t, 48.1, 12, 0.9); sh.style.opacity = clamp(c * 1.4).toFixed(3); sh.style.transform = `perspective(1800px) rotateX(${((1 - c) * 12 + 2).toFixed(2)}deg) translateY(${((1 - c) * 80).toFixed(1)}px)`;
    ins.forEach((e, i) => popK(e, sp(t, 48.5 + i * 0.15, 18, 0.85), 12));
    outs.forEach((e, i) => popK(e, sp(t, 49.3 + i * 0.3, 18, 0.7), 16));
    brand.style.opacity = ease(seg(t, 50.6, 51.1)).toFixed(3);
  });
  s.camF = t => ({x: 540, y: 960, s: lerp(1.0, 1.03, seg(t, 46.6, DUR_))});
}
