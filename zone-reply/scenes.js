/* REPLY · value video · 1080×1920 · VO-led, SFX only.
 * time   on screen                                                    sound
 *  0.00  "Your reply decides whether they book. / Not your price."   tick on highlight 3.0
 *  3.50  chat: customer asks; 6.0–8.9 the usual reply types          typing
 *  9.40  "Polite" chip · 11.3–12.2 customer's questions pop          pop ×3
 * 12.70  "The customer does all the work."                            soft thud
 * 13.30  new chat; good reply types 15.0–21.2                         typing
 * 23.20  1 · answers the exact question (both phrases highlight)      tick
 * 29.10  2 · one specific time (Monday at 8:30), "whenever" struck    tick
 * 35.80  3 · ends with an easy question · 39.09 customer: "Yes."      tick · pop
 * 39.60  "Answer. Offer. Easy yes."  · 44.9 garage / salon / clinic   ticks
 * 46.40  CTA: Comment REPLY · template list fills 50.7–54.4           pops · chime
 */
const DUR_ = 56.8;
const silkVis = t => ease(seg(t, 46.4, 46.9));
const BUB_DARK = '#17171B';

function chatCard(sc, P, name) {
  const card = el(sc.cam, 'card', {left: px(P.x), top: px(P.y), width: px(P.w), height: px(P.h)});
  avatar(card, name[0], 32, 30, 60);
  el(card, 'abs', {left: '110px', top: '32px', font: '600 29px Geist'}, name);
  el(card, 'abs', {left: '110px', top: '68px', font: '400 21px Geist', color: MUTED}, 'via Website · just now');
  el(card, 'abs', {left: '32px', top: '124px', width: px(P.w - 64), height: '1.5px', background: LINE});
  return card;
}
const bubble = (card, side, top, html, o = {}) => el(card, 'abs', Object.assign({
  [side]: '32px', top: px(top), maxWidth: '740px', whiteSpace: 'normal', padding: '24px 30px', font: '400 34px Geist', lineHeight: 1.38,
  borderRadius: side === 'left' ? '24px 24px 24px 6px' : '24px 24px 6px 24px',
  background: side === 'left' ? '#F1F1F4' : BUB_DARK, color: side === 'left' ? INK : '#fff', boxSizing: 'border-box'}, o), html);
const hlSpan = (txt, dark) => `<span class="hs" data-dark="${dark ? 1 : 0}" style="border-radius:6px;padding:0 3px;margin:0 -3px;-webkit-box-decoration-break:clone;box-decoration-break:clone;background-repeat:no-repeat;background-size:0% 100%;background-image:linear-gradient(${dark ? 'rgba(255,79,163,0.92),rgba(255,79,163,0.92)' : 'rgba(255,79,163,0.30),rgba(255,79,163,0.30)'})">${txt}</span>`;
const setHL = (span, k) => { span.style.backgroundSize = `${(k * 100).toFixed(1)}% 100%`; };

/* typed text: segments [{text, t0, t1}], returns updater writing into element */
function typer(elm, parts) {
  const full = parts.map(p => p.text).join('');
  return t => {
    let out = '';
    for (const p of parts) out += p.text.slice(0, Math.floor(p.text.length * seg(t, p.t0, p.t1)));
    const caret = out.length < full.length && t > parts[0].t0 - 0.2 ? '<span style="display:inline-block;width:3px;height:36px;background:#FF4FA3;vertical-align:-6px;margin-left:2px"></span>' : '';
    elm.innerHTML = (out || '​') + caret;
  };
}

/* ---------- 0 · hook ---------- */
{
  const sc = makeScene(0, 3.75);
  const T = title(sc, 'Your reply decides whether they book. / Not your price.', 'Not your price.', [0, 0.32, 0.72, 1.2, 1.44, 1.68, 2.4, 2.72, 2.96], 3.05, {size: 34});
  sc.camF = t => T.cam(t, -0.6, 3.4);
}

/* ---------- 1 · the usual reply ---------- */
{
  const sc = makeScene(3.5, 13.45);
  el(sc.cam, 'abs mono', {left: '64px', top: '466px', fontSize: '22px'}, 'WHAT MOST BUSINESSES SEND');
  const P = {x: 60, y: 510, w: 960, h: 640};
  const card = chatCard(sc, P, 'Amra Kovač');
  const q = bubble(card, 'left', 160, 'Hi! Can you swap my winter tyres this week?');
  const r = bubble(card, 'right', 350, '', {minHeight: '80px'});
  const type = typer(r, [{text: 'Hi, yes we can do that.', t0: 6.0, t1: 7.3}, {text: ' Let us know when works for you.', t0: 7.6, t1: 8.95}]);
  const polite = el(card, 'pill', {right: '32px', top: '540px', height: '50px', fontSize: '23px', opacity: 0}, '✓ Polite');
  const QS = ['Which day?', 'What time?', 'Do I call them?'];
  const qs = QS.map((s, i) => el(sc.cam, 'pill', {left: px(60 + i * 320), top: '1200px', height: '64px', fontSize: '28px', padding: '0 24px', opacity: 0}, s));
  const work = el(sc.cam, 'abs', {top: '1310px', font: '600 42px Geist', letterSpacing: '-0.02em', opacity: 0}, 'The customer does all the work.');
  const workHL = el(sc.cam, 'abs', {top: '1300px', height: '58px', borderRadius: '8px', background: HL, width: '0px'});
  sc.cam.insertBefore(workHL, work);
  let WW = 500;
  layouts.push(() => { WW = work.offsetWidth; work.style.left = px(540 - WW / 2); workHL.style.left = px(540 - WW / 2 - 10); });
  sc.upd.push(t => {
    type(t);
    const k = sp(t, 9.45, 18, 0.75); polite.style.opacity = clamp(k * 1.5).toFixed(3); polite.style.transform = `scale(${(0.7 + 0.3 * k).toFixed(3)})`;
    qs.forEach((e, i) => { const q = sp(t, 11.2 + i * 0.42, 18, 0.75); e.style.opacity = clamp(q * 1.5).toFixed(3); e.style.transform = `translateY(${((1 - q) * 30).toFixed(1)}px)`; });
    const w = sp(t, 12.5, 14, 0.95); work.style.opacity = clamp(w * 1.4).toFixed(3); work.style.transform = `translateY(${((1 - w) * 20).toFixed(1)}px)`;
    workHL.style.width = px((WW + 20) * ease(seg(t, 12.75, 13.2)));
  });
  const cy = kf([[3.5, 760], [5.8, 780], [6.4, 860], [9.0, 880], [10.6, 900], [11.6, 1150], [13.45, 1150]]);
  const cs = kf([[3.5, 1.08], [6.4, 1.12], [9.0, 1.12], [10.6, 1.0], [11.6, 1.05]]);
  sc.camF = t => ({x: 540, y: cy(t), s: cs(t)});
}

/* ---------- 2 · the good reply, then why ---------- */
{
  const sc = makeScene(13.3, 39.85);
  el(sc.cam, 'abs mono', {left: '64px', top: '326px', fontSize: '22px'}, 'NOW LOOK AT THIS ONE');
  const P = {x: 60, y: 370, w: 960, h: 790};
  const card = chatCard(sc, P, 'Amra Kovač');
  const q = bubble(card, 'left', 160, 'Hi! Can you swap my ' + hlSpan('winter tyres this week?', false));
  const r = bubble(card, 'right', 350, '', {minHeight: '80px', width: '740px'});
  const yes = bubble(card, 'left', 660, 'Yes.', {opacity: 0});
  const S1 = 'Hi Amra, yes, we can swap your winter tyres this week.', S2 = ' I have Monday at 8:30 free.', S3 = ' Should I book it for you?';
  const type = typer(r, [{text: S1, t0: 15.0, t1: 18.0}, {text: S2, t0: 18.5, t1: 19.85}, {text: S3, t0: 20.2, t1: 21.15}]);
  const finalHTML = 'Hi Amra, yes, we can ' + hlSpan('swap your winter tyres this week.', true) + ' I have ' + hlSpan('Monday at 8:30', true) + ' free. ' + hlSpan('Should I book it for you?', true);
  const STEPS = [['1', 'Answers the exact question', 23.2], ['2', 'Offers one specific time', 29.1], ['3', 'Ends with an easy yes', 35.8]];
  const steps = STEPS.map(([n, s, tk], i) => {
    const row = el(sc.cam, 'abs', {left: '60px', top: px(1200 + i * 128), width: '960px', height: '112px', borderRadius: '22px', background: '#fff', border: '1.5px solid ' + LINE, boxSizing: 'border-box', opacity: 0});
    const num = el(row, 'abs', {left: '24px', top: '24px', width: '62px', height: '62px', borderRadius: '16px', background: PINK, color: '#fff', font: '600 28px Geist', display: 'flex', alignItems: 'center', justifyContent: 'center'}, n);
    el(row, 'abs', {left: '112px', top: '32px', font: '600 36px Geist', letterSpacing: '-0.015em'}, s);
    return {row, tk};
  });
  const strike = el(sc.cam, 'pill', {left: '0px', top: '1600px', height: '64px', fontSize: '28px', color: MUTED, opacity: 0}, '<span style="text-decoration:line-through">whenever works</span>&nbsp;&nbsp;→&nbsp;&nbsp;<b style="color:#C21F6E">one slot</b>');
  layouts.push(() => { strike.style.left = px(540 - strike.offsetWidth / 2); });
  let hs = null, qs = q.querySelector('.hs');
  sc.upd.push(t => {
    if (t < 21.3) { type(t); hs = null; } else if (!hs) { r.innerHTML = finalHTML; hs = r.querySelectorAll('.hs'); }
    if (hs) { setHL(hs[0], ease(seg(t, 24.0, 24.6))); setHL(hs[1], ease(seg(t, 30.4, 30.9))); setHL(hs[2], ease(seg(t, 37.1, 37.7))); }
    setHL(qs, ease(seg(t, 24.3, 24.9)));
    steps.forEach(s => { const k = sp(t, s.tk, 15, 0.95); s.row.style.opacity = clamp(k * 1.4).toFixed(3); s.row.style.transform = `translateX(${((1 - k) * 40).toFixed(1)}px)`; });
    const st = sp(t, 32.2, 16, 0.85); strike.style.opacity = (clamp(st * 1.4) * (1 - ease(seg(t, 35.3, 35.7)))).toFixed(3); strike.style.transform = `scale(${(0.85 + 0.15 * st).toFixed(3)})`;
    const y = sp(t, 39.05, 18, 0.75); yes.style.opacity = clamp(y * 1.5).toFixed(3); yes.style.transform = `scale(${(0.7 + 0.3 * y).toFixed(3)})`; yes.style.transformOrigin = '0 100%';
  });
  // camera: ride the typing, then frame each point (bubble + its step row)
  const cy = kf([[13.3, 640], [14.8, 650], [16.0, 760], [21.2, 790], [22.4, 960], [23.4, 1000], [25.6, 980], [29.0, 980], [30.0, 1000], [35.5, 1010], [36.6, 1030], [39.85, 1010]]);
  const cs = kf([[13.3, 1.15], [16.0, 1.12], [21.2, 1.12], [22.4, 0.98], [39.85, 0.98]]);
  sc.camF = t => ({x: 540, y: cy(t), s: cs(t)});
}

/* ---------- 3 · the structure ---------- */
{
  const sc = makeScene(39.6, 46.65);
  const T = title(sc, 'Answer. Offer. Easy yes.', 'Easy yes.', [39.97, 40.77, 41.65, 41.9], 42.2, {size: 34});
  const BIZ = ['Garage', 'Hair salon', 'Dental clinic', 'Plumber'];
  const tags = BIZ.map((b, i) => el(sc.cam, 'pill', {left: '0px', top: px(1030), height: '46px', fontSize: '21px', opacity: 0}, b));
  let TW = [];
  layouts.push(() => { TW = tags.map(e => e.offsetWidth); const tot = TW.reduce((a, b) => a + b, 0) + 14 * (tags.length - 1); let x = 540 - tot / 2; tags.forEach((e, i) => { e.style.left = px(x); x += TW[i] + 14; }); });
  sc.upd.push(t => tags.forEach((e, i) => { const k = sp(t, 44.6 + i * 0.25, 18, 0.75); e.style.opacity = clamp(k * 1.5).toFixed(3); e.style.transform = `translateY(${((1 - k) * 16).toFixed(1)}px)`; }));
  sc.camF = t => { const c = T.cam(t, 39.8, 43.0, 2.4); const k = ease(seg(t, 43.6, 44.6)); return {x: lerp(c.x, 540, k), y: lerp(c.y, 1000, k), s: lerp(c.s, 1.7, k)}; };
}

/* ---------- 4 · CTA ---------- */
{
  const sc = makeScene(46.4, DUR_);
  const l1 = el(sc.cam, 'abs', {top: '420px', font: '600 76px Geist', letterSpacing: '-0.04em'}, 'Comment <span style="background:#FF4FA3;color:#fff;border-radius:18px;padding:2px 22px">REPLY</span>');
  const l2 = el(sc.cam, 'abs', {top: '540px', font: '500 36px Geist', color: '#33333A'}, 'and I\'ll send you 10 reply templates.');
  layouts.push(() => { l1.style.left = px(540 - l1.offsetWidth / 2); l2.style.left = px(540 - l2.offsetWidth / 2); });
  const doc = el(sc.cam, 'card', {left: '150px', top: '660px', width: '780px', height: '760px', borderRadius: '30px'});
  el(doc, 'abs mono', {left: '44px', top: '40px', fontSize: '19px'}, 'PDF · COPY & PASTE');
  el(doc, 'abs', {left: '44px', top: '72px', font: '600 42px Geist', letterSpacing: '-0.02em'}, '10 reply templates');
  const ITEMS = [['Price questions', 50.69], ['Quotes', 51.89], ['Availability', 52.53], ['Follow-ups', 53.41], ['Review requests', 54.37]];
  const items = ITEMS.map(([s, tk], i) => {
    const r = el(doc, 'abs', {left: '44px', top: px(170 + i * 108), width: '692px', height: '88px', borderRadius: '18px', background: '#FAFAFB', border: '1.5px solid ' + LINE, boxSizing: 'border-box', opacity: 0});
    el(r, 'abs', {left: '20px', top: '20px', width: '48px', height: '48px', borderRadius: '14px', background: PINKSOFT, display: 'flex', alignItems: 'center', justifyContent: 'center'}, '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF4FA3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>');
    el(r, 'abs', {left: '88px', top: '25px', font: '500 29px Geist'}, s);
    return {r, tk};
  });
  const brand = el(sc.cam, 'abs', {top: '1500px', display: 'flex', alignItems: 'center', gap: '14px', opacity: 0}, ZMARK(44) + '<span style="font:600 40px Geist;letter-spacing:-.03em">z-one<span style="color:#FF4FA3">.</span>dev</span>');
  layouts.push(() => { brand.style.left = px(540 - brand.offsetWidth / 2); });
  sc.upd.push(t => {
    const a = sp(t, 46.6, 12, 0.9); l1.style.opacity = clamp(a * 1.3).toFixed(3); l1.style.transform = `translateY(${((1 - a) * 30).toFixed(1)}px)`;
    const b = sp(t, 47.6, 12, 0.95); l2.style.opacity = clamp(b * 1.3).toFixed(3);
    const d = sp(t, 48.3, 10, 0.95); doc.style.opacity = clamp(d * 1.3).toFixed(3); doc.style.transform = `translateY(${((1 - d) * 60).toFixed(1)}px)`;
    items.forEach(o => { const k = sp(t, o.tk, 16, 0.85); o.r.style.opacity = clamp(k * 1.5).toFixed(3); o.r.style.transform = `translateX(${((1 - k) * 30).toFixed(1)}px)`; });
    brand.style.opacity = ease(seg(t, 55.0, 55.6)).toFixed(3);
  });
  sc.camF = t => ({x: 540, y: kf([[46.4, 760], [49.0, 960]])(t), s: kf([[46.4, 1.25], [49.0, 1.0], [DUR_, 1.03]])(t)});
}
