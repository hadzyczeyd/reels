// ---------- "An angry review at 11 p.m." (CALM) · stickman story, z-one.dev theme · timed to audio/words.json ----------
// VO (Kokoro am_michael): 0.00 review · 2.85 calm reply · 4.56 thumbs · 6.58 paste · 8.97–19.2 the prompt · 19.24 read, change, post
//                         24.28 next customer · 27.08 CTA
const SHOTS = [];
const SITB = { L: [.42, -.25], R: [.42, -.25] };
const HOLD = { L: { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } };
const BOSS = o => Object.assign({ cols: ['#5A5E66', '#5A5E66'], hat: 'none', belt: false, shadow: false, vest: '#EDEDEB' }, o);   // the business owner (grey)
const ZG = o => Object.assign({ cols: GUY_Z.cols, hat: 'none', belt: false, shadow: false }, o);                                      // the next customer (pink)
const hand = (t, a = 3) => shake(t * .35, a, 1, 2);
const REVIEW = 'Waited 2 hours and the car still wasn’t ready. Never again.';
const ANGRY = 'That’s NOT what happened!!! You came late and now you blame us??';
const CALM = 'Thanks for telling us, Emir. Sorry the wait felt long. Your car was ready at 16:40, later than we promised. Call me on 033 123 456 and I’ll make it right. Adnan';
const PROMPT = 'Write a calm reply to this review. Thank them, say sorry for how they felt, give one fact, and offer to fix it by phone. Under 50 words, no arguing.';

function zWrap(c, str, maxW, size, weight = 600) { c.font = `${weight} ${size}px Geist`; const out = []; let cur = '';
  str.split(' ').forEach(w => { const s = cur ? cur + ' ' + w : w; if (c.measureText(s).width > maxW && cur) { out.push(cur); cur = w; } else cur = s; }); if (cur) out.push(cur); return out; }
function zPara(c, str, x, y, maxW, size, col, weight = 600, lh = 1.3) { const L = zWrap(c, str, maxW, size, weight); L.forEach((s, i) => zText(c, s, x, y + i * size * lh, size, col, 'left', weight)); return L.length * size * lh; }
function stars(c, x, y, s, n) { for (let i = 0; i < 5; i++) { star5(c, x + i * s * 2.3, y, s, 0, i < n ? '#FFD23A' : Z.n4); } }
function ownerInBed(ctx, t, face, scr, o = {}) {
  const x = 540, y = 1180, s = 560;
  bed(ctx, x, y, 1.05);
  stickLit(ctx, BOSS({ x, y, s, legs: SITB, arms: o.arms || HOLD, face, lean: o.lean || 0, bob: Math.sin(t * 2) * .003 + (o.shake || 0) }));
  phoneGlow(ctx, 545, 940, 380, 1); drawPhone(ctx, 543, y - .44 * s, 78, 134, -.05, scr, 1);
  bed(ctx, x, y, 1.05, true);
}
// the review screen (Example)
function reviewScreen(c, x, y, w, h, o = {}) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); zHeader(c, x, y, w, 'Reviews');
  rrect(c, x + w * .06, y + w * .24, w * .88, w * .62, w * .05); fillStroke(c, Z.n2, 3, Z.n4);
  circle(c, x + w * .15, y + w * .33, w * .05); c.fillStyle = Z.n4; c.fill(); zText(c, 'Emir H.', x + w * .23, y + w * .33, w * .05, Z.text, 'left', 600);
  stars(c, x + w * .14, y + w * .44, w * .025, 1);
  zPara(c, REVIEW, x + w * .1, y + w * .54, w * .78, w * .052, Z.text, 500);
  zText(c, 'Example', x + w * .9, y + w * .82, w * .035, Z.muted, 'right', 500);
  if (o.reply) { rrect(c, x + w * .1, y + w * .92, w * .84, w * (o.replyH || .7), w * .05); fillStroke(c, Z.n1, 3, Z.pink);
    zText(c, 'Reply from the owner', x + w * .15, y + w * .99, w * .04, Z.pink, 'left', 600);
    zPara(c, CALM, x + w * .15, y + w * 1.07, w * .72, w * .042, Z.text, 500); }
}
function chatScreen(c, x, y, w, h, t, o = {}) {
  c.fillStyle = Z.n0; c.fillRect(x, y, w, h); c.fillStyle = Z.n1; c.fillRect(x, y, w, w * .18);
  circle(c, x + w * .1, y + w * .09, w * .025); c.fillStyle = Z.pink; c.fill(); zText(c, 'Claude', x + w * .16, y + w * .09, w * .06, Z.text, 'left', 600);
  line(c, x, y + w * .18, x + w, y + w * .18, 2, Z.n4);
  // pasted review (right, grey) + the prompt (right, pink)
  if (o.paste > 0) { c.save(); c.globalAlpha = Math.min(1, o.paste * 2); rrect(c, x + w * .18, y + w * .26, w * .76, w * .34, w * .04); c.fillStyle = Z.n3; c.fill();
    zPara(c, '“' + REVIEW + '”', x + w * .23, y + w * .33, w * .66, w * .045, Z.text, 500); c.restore(); }
  if (o.prompt > 0) { c.save(); c.globalAlpha = Math.min(1, o.prompt * 2); rrect(c, x + w * .18, y + w * .66, w * .76, w * .2, w * .04); c.fillStyle = Z.pink; c.fill();
    zPara(c, 'Write a calm reply to this review…', x + w * .23, y + w * .74, w * .66, w * .045, Z.n0, 700); c.restore(); }
  if (o.answer > 0) { c.save(); c.globalAlpha = Math.min(1, o.answer * 2); rrect(c, x + w * .06, y + w * .92, w * .82, w * .78, w * .04); fillStroke(c, Z.n2, 3, Z.n4);
    zPara(c, CALM, x + w * .11, y + w * 1.0, w * .72, w * .045, Z.text, 500); zText(c, 'Example', x + w * .84, y + w * 1.64, w * .034, Z.muted, 'right', 500); c.restore(); }
}
// the prompt save card (top of the frame), types word by word
const spoken = (a, b, t) => WORDS.filter(w => w.s >= a && w.s < b && t >= w.s).map(w => w.w).join(' ').replace('fifty', '50');
function promptCard(ctx, t, k) {
  if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(0, (1 - Math.min(1, k)) * -30);
  rrect(ctx, 70, 160, 940, 470, 34); fillStroke(ctx, Z.n2, 5, Z.pink);
  ctx.font = "500 24px 'Geist Mono'"; ctx.fillStyle = Z.muted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('COPY THIS PROMPT', 114, 214);
  const txt = t < 19.2 ? spoken(8.9, 19.2, t) : PROMPT;
  const h = zPara(ctx, txt, 114, 280, 852, 44, '#fff', 600, 1.28);
  if (t < 19.2 && Math.floor(t * 3) % 2 === 0) { const L = zWrap(ctx, txt, 852, 44); const last = L[L.length - 1] || ''; ctx.font = '600 44px Geist'; const lw = ctx.measureText(last).width;
    ctx.fillStyle = Z.pink; ctx.fillRect(116 + lw, 280 + (L.length - 1) * 44 * 1.28 - 24, 5, 48); }
  ctx.restore();
}

// 1 · 0.00 "An angry review at eleven p.m."
SHOTS.push({ start: 0, end: 2.85, tr: 'cut', draw(ctx, lt, t) {
  const hh = hand(t); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [2.85, 1.1]]) };
  nightRoom(ctx, cam, t, { clock: '23:00' }); applyCam(ctx, cam, 1);
  const buzz = t > .7 && t < 1.3 ? Math.sin(t * 90) * .006 : 0;
  ownerInBed(ctx, t, { eyes: t > 1.1 ? 'wide' : 'half', look: [0, .6], mouth: t > 1.1 ? 'o' : 'flat' }, (c, x, y, w, h) => { c.fillStyle = Z.n0; c.fillRect(x, y, w, h); }, { shake: buzz });
  // notification above his head
  const k = inv(.75, 1.0, t); if (k > 0) { ctx.save(); ctx.translate(540, 500); const s = backOut(Math.min(1, k)); ctx.scale(s, s);
    rrect(ctx, -330, -90, 660, 180, 36); fillStroke(ctx, Z.n2, 6, Z.n5); rrect(ctx, -300, -55, 110, 110, 24); ctx.fillStyle = Z.pink; ctx.fill(); zText(ctx, '!', -245, 2, 80, Z.n0, 'center', 700);
    zText(ctx, 'New review', -160, -26, 46, Z.text, 'left', 700); stars(ctx, -150, 34, 18, 1); ctx.restore(); }
} });
// 2 · 2.85 "Here's the calm reply."  (phone close-up: the review)
SHOTS.push({ start: 2.85, end: 4.56, tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); phoneGlow(ctx, 540, 800, 700, .5);
  const hh = hand(t, 2); ctx.translate(hh[0], hh[1]); const z = kf(lt, [[0, .96], [1.7, 1.02]]); ctx.translate(540, 830); ctx.scale(z, z); ctx.translate(-540, -830);
  drawPhone(ctx, 540, 830, 560, 980, 0, (c, x, y, w, h) => reviewScreen(c, x, y, w, h), .4);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  zTitle(ctx, [["Here's the calm reply", '#fff']], 220, inv(2.9, 3.15, t), 78);
} });
// 3 · 4.56 "Don't answer it with your thumbs."  (phone close-up: an angry reply types fast, then a big X)
SHOTS.push({ start: 4.56, end: 6.58, tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); phoneGlow(ctx, 540, 860, 700, .5);
  const hh = hand(t, 5); ctx.save(); ctx.translate(hh[0], hh[1]);
  drawPhone(ctx, 540, 860, 560, 980, 0, (c, x, y, w, h) => {
    reviewScreen(c, x, y, w, h);
    const n = Math.floor(ANGRY.length * inv(4.65, 5.7, t));
    rrect(c, x + w * .06, y + w * .92, w * .88, w * .5, w * .05); fillStroke(c, '#3A1E2B', 3, '#E0566B');
    zPara(c, ANGRY.slice(0, n), x + w * .11, y + w * 1.0, w * .78, w * .05, '#FFD9E0', 600);
  }, .4);
  ctx.restore();
  // two thumbs tapping at the bottom of the phone
  for (const [fx, ph] of [[400, 0], [680, 1.6]]) finger(ctx, fx, 1230 + Math.abs(Math.sin(t * 22 + ph)) * 26, 62, 0);
  const x = inv(5.75, 6.0, t); if (x > 0) { line(ctx, 300, 820, 300 + 480 * x, 1160, 18, Z.pink); line(ctx, 780, 820, 780 - 480 * x, 1160, 18, Z.pink); }
  zTitle(ctx, [['Not with your thumbs', Z.pink]], 230, inv(4.6, 4.85, t), 80);
} });
// 4 · 6.58 "Paste the review into Claude with this." + 8.97 the prompt (save card types as it is spoken)
SHOTS.push({ start: 6.58, end: 19.24, tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); phoneGlow(ctx, 540, 1000, 700, .5);
  const hh = hand(t, 2); ctx.save(); ctx.translate(hh[0], hh[1]);
  const py = kf(t, [[6.6, 980], [8.7, 980], [9.2, 1060]]);
  drawPhone(ctx, 540, py, 480, 840, 0, (c, x, y, w, h) => chatScreen(c, x, y, w, h, t, { paste: inv(7.1, 7.4, t), prompt: inv(18.9, 19.2, t) }), .4);
  ctx.restore();
  if (t < 8.9) zTitle(ctx, [['Paste it into Claude', '#fff']], 260, inv(6.65, 6.9, t), 80);
  promptCard(ctx, t, inv(8.9, 9.2, t));
} });
// 5 · 19.24 "Read it once, change one word so it sounds like you, and post it in the morning."
SHOTS.push({ start: 19.24, end: 24.28, tr: 'whip', draw(ctx, lt, t) {
  const morning = t > 22.6;
  if (!morning) { ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3); phoneGlow(ctx, 540, 820, 700, .5); }
  else { ctx.fillStyle = Z.bg; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.line); const sun = inv(22.6, 23.0, t); ctx.save(); ctx.globalAlpha = sun; circle(ctx, 930, 420, 50); ctx.fillStyle = '#FFD86B'; ctx.fill(); ctx.restore(); }
  const hh = hand(t, 2); ctx.save(); ctx.translate(hh[0], hh[1]);
  drawPhone(ctx, 540, 820, 560, 980, 0, (c, x, y, w, h) => {
    if (t < 22.6) { chatScreen(c, x, y, w, h, t, { paste: 1, prompt: 1, answer: inv(19.3, 19.6, t) });
      // "change one word": the name gets a pink box
      const hk = inv(20.6, 20.9, t); if (hk > 0) { c.save(); c.globalAlpha = hk; c.font = `500 ${w * .045}px Geist`; const pre = c.measureText('Thanks for telling us, ').width, ww = c.measureText('Emir.').width;
        rrect(c, x + w * .11 + pre - 6, y + w * 1.0 - w * .035, ww + 12, w * .07, 8); c.lineWidth = 5; c.strokeStyle = Z.pink; c.stroke(); c.restore(); } }
    else { reviewScreen(c, x, y, w, h, { reply: inv(23.4, 23.7, t) > 0 }); if (t < 23.45) { rrect(c, x + w * .5, y + w * 1.0, w * .42, w * .13, w * .065); c.fillStyle = Z.pink; c.fill(); zText(c, 'Post reply', x + w * .71, y + w * 1.065, w * .05, Z.n0, 'center', 700); } }
  }, morning ? 0 : .4);
  ctx.restore();
  if (t > 22.9 && t < 23.6) finger(ctx, 644, kf(t, [[22.9, 1600], [23.35, 885], [23.6, 1600]]), 52, t > 23.3 && t < 23.45 ? 1 : 0);
  const TT = [['Read it once', 19.3, 20.5], ['Change one word', 20.5, 22.0], ['Post it in the morning', 22.0, 24.28]];
  const cur = TT.find(([, a, b]) => t >= a && t < b); if (cur) zTitle(ctx, [[cur[0], morning ? Z.ink : '#fff']], 200, inv(cur[1], cur[1] + .25, t), 78);
} });
// 6 · 24.28 "The next customer reads your reply too."
SHOTS.push({ start: 24.28, end: 27.08, tr: 'whip', draw(ctx, lt, t) {
  ctx.fillStyle = Z.bg; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.line); ctx.fillStyle = Z.bg2; ctx.fillRect(0, 1500, W, 420);
  drawCouch(ctx, 540, 1520, 1.0, Z.n4);
  const happy = t > 25.6;
  drawStick(ctx, ZG({ x: 540, y: 1490, s: 520, legs: SITB, arms: HOLD, face: { eyes: happy ? 'happy' : 'normal', look: [0, .6], mouth: happy ? 'smile' : 'flat' }, bob: Math.sin(t * 2) * .003 }));
  drawPhone(ctx, 543, 1490 - .44 * 520, 74, 126, -.05, (c, x, y, w, h) => reviewScreen(c, x, y, w, h, { reply: true }), 0);
  const k = inv(24.5, 24.8, t); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k * 2); ctx.translate(0, (1 - Math.min(1, k)) * 30);
    rrect(ctx, 90, 360, 900, 400, 32); fillStroke(ctx, '#fff', 6, Z.ink); stars(ctx, 140, 418, 14, 1); zText(ctx, '“Waited 2 hours… Never again.”', 300, 419, 32, Z.muted, 'left', 500);
    rrect(ctx, 130, 462, 820, 270, 24); fillStroke(ctx, '#FFF0F7', 4, Z.pink); zText(ctx, 'Reply from the owner', 165, 500, 30, Z.pinkD, 'left', 700);
    zPara(ctx, CALM, 165, 548, 750, 31, Z.ink, 500, 1.28); ctx.restore(); }
  if (happy) sparkle(ctx, 690, 1060, 46 * inv(25.6, 25.9, t), 1 - inv(26.6, 27.0, t));
  zTitle(ctx, [['The next customer', Z.ink], ['reads it too', Z.pink]], 180, inv(24.35, 24.6, t), 72);
} });
// 7 · 27.08 "Comment calm, and I'll send you the prompt and three examples."
SHOTS.push({ start: 27.08, end: 32.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 900, z: 1.08 + lt * .02 }; nightRoom(ctx, cam, t, { clock: '23:00' }); applyCam(ctx, cam, 1);
  const up = kf(lt, [[0, 0], [.35, 1, backOut]]);
  stickLit(ctx, BOSS({ x: 360, y: 1250, s: 600, arms: { L: [lerp(.3, 2.6, up), lerp(-.1, .2, up)], R: [lerp(.3, 2.6, up), lerp(-.1, .2, up)] }, face: { eyes: 'happy', mouth: 'grin' } }));
  ctx.save(); ctx.translate(360, 1250 - 600 * lerp(.6, 1.08, up)); ctx.rotate(Math.sin(t * 3) * .03);
  rrect(ctx, -200, -95, 400, 170, 26); fillStroke(ctx, Z.pink, 10, Z.n0); zText(ctx, 'CALM', 0, -6, 100, Z.n0, 'center', 700); ctx.restore();
  const k = kf(lt, [[.3, 0], [.7, 1, backOut]]);
  ctx.save(); ctx.translate(800, 830 + (1 - k) * 400); ctx.rotate(.06);
  rrect(ctx, -170, -230, 340, 460, 24); fillStroke(ctx, Z.n3, 10, Z.n5); zText(ctx, 'Prompt +', 0, -185, 34, Z.text, 'center', 700); zText(ctx, '3 examples', 0, -145, 34, Z.pink, 'center', 700);
  for (let i = 0; i < 3; i++) { const ty = -60 + i * 100; rrect(ctx, -130, ty - 30, 260, 70, 14); fillStroke(ctx, Z.n1, 4, Z.n5); stars(ctx, -105, ty - 8, 9, 1); rrect(ctx, -110, ty + 12, 200, 12, 6); ctx.fillStyle = Z.n4; ctx.fill(); }
  ctx.restore();
} });
