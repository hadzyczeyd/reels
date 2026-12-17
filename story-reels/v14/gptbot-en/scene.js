// GPTBOT reel (AI crawlers in robots.txt). Word indexes refer to words.js.
const DUR = 31.2;
const SITE = 'yourbusiness.com';
const robotsTxt = (rows) => (c) => { c.font = "600 30px JB"; let y = 340; rows.forEach(([a, b]) => { c.fillStyle = '#777'; c.fillText(a, 60, y); c.fillStyle = b.includes('Disallow') ? '#d4243a' : '#111'; c.fillText(b, 60, y + 44); y += 120; }); };

// 1. hook: the 3D phone types /robots.txt
{
  const S = scene(0, 4.4, { noCut: true, cam: { s0: 1.0, s1: 1.1, y0: 0, y1: -30 } });
  label(S, .1, 70, 70, 'AI search check\nin 10 seconds', { size: 22, wt: 800 }); label(S, .1, 70, 132, 'by z-one.dev', { size: 15 });
  badge(S, .15, 950, 60, '04'); label(S, .1, 860, 140, 'tip / 004', { size: 15 });
  bigWord(S, .05, 'robots.txt', 1480, { x0: 40, x1: -800, size: 480 });
  circle(S, .3, 560, 1150, 360, { instant: true });
  dottedRing(S, .35, 560, 1150, 460, { spin: 10 });
  circle(S, .55, 880, 1580, 40, { at: 1.6 });
  const full = SITE + '/robots.txt';
  phone(S, .65, 560, 1790, 430, { ry0: -22, ry1: -8, rz: -4, state: (t) => ({ url: t < 1 / 60 ? full : SITE + typed('/robots.txt', 1.6, 3.8, t), caret: t > 1 / 60 && t < 3.9, page: t > 3.95 || t < 1 / 60 ? robotsTxt([['User-agent: GPTBot', 'Disallow: /']]) : 'blank' }) });
  barcode(S, .45, 70, 1690, 240, 46, 31); label(S, .45, 70, 1770, 'Illustration', { size: 14, ls: .14 });
  kinetic(S, .3, 70, 330, [{ a: 0, b: 2, size: 78, wt: 300 }, { a: 4, b: 7, size: 150, wt: 800, mt: -8, txt: ['/robots', '.txt'], times: [1.6, 3.2], pink: [1], gap: 0 }], { cover: true, from: 0 });
  for (let i = 0; i < 11; i++) cue(1.6 + i * .2, i % 2 ? 'type1' : 'type2', -16, 1 + (i % 3) * .05);
}
quickSecs(4.4, 5.52, 8, 9, '00:10', { img: 'clock.png', w: 500, rot: 10, l1: 'T-minus 00:10' });
// 3. look for these four names: robots.txt card + old Krea robot reading it
{
  const S = scene(5.52, 11.12, { cam: { s0: 1.0, s1: 1.1, x0: 20, x1: -20 } });
  circle(S, .15, 820, 1500, 260, { at: 5.6 });
  bigWord(S, .05, 'user-agent', 1530, { x0: 60, x1: -1000, size: 400 });
  codeCard(S, .55, 70, 640, 760, 'robots.txt', [
    { t: 'User-agent: GPTBot', hl: 6.0, hlEnd: 7.2 }, { t: 'Disallow: /' },
    { t: 'User-agent: OAI-SearchBot', hl: 7.2, hlEnd: 8.72 }, { t: 'Allow: /' },
    { t: 'User-agent: ClaudeBot', hl: 8.72, hlEnd: 9.68 }, { t: 'Disallow: /' },
    { t: 'User-agent: PerplexityBot', hl: 9.68 }, { t: 'Allow: /' }], { at: 5.55, dark: false, fs: 30 });
  img(S, .75, 'robot.png', 830, 1820, 380, { rot: 8, inAt: 5.9, inDur: .4, rise: 120 });
  [['OpenAI', 6.2, 690], ['OpenAI, search', 7.4, 820], ['Anthropic', 8.9, 950], ['Perplexity', 9.9, 1080]].forEach(([n, at, yy]) => label(S, .6, 850, yy, n, { size: 17, wt: 800, at }));
  label(S, .1, 70, 70, 'Illustration', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'your file may list none, some or all of them', { size: 15 });
  kinetic(S, .3, 70, 260, [{ a: 10, b: 11, size: 78, wt: 300 }, { a: 12, b: 16, size: 76, wt: 800, mt: 0, keep: true, txt: ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot'], times: [6.0, 7.2, 8.72, 9.68], pink: true, gap: 22 }]);
}
// 4. those are AI crawlers: the Mechanical Turk engraving (1783, public domain), the original "fake robot"
{
  const S = scene(11.12, 13.04, { dark: true, flash: true, cam: { s0: 1.12, s1: 1.0, r0: 1.5, r1: -1 } });
  circle(S, .15, 540, 1120, 380, { at: 11.15 });
  bigWord(S, .05, 'crawlers.', 1480, { x0: -600, x1: 0, size: 480, color: '#1d1d1d' });
  const wrap = h('div', 'position:absolute;left:190px;top:820px;width:700px;height:610px;perspective:1600px');
  const im = h('img', 'width:100%;height:100%;object-fit:cover;box-shadow:0 40px 70px rgba(0,0,0,.6)'); im.src = IMG + 'turk.jpg'; wrap.appendChild(im);
  add(S, .55, wrap, (t) => { im.style.transform = `rotateY(${lerp(24, -8, eio((t - S.t0) / 1.9))}deg) rotateX(6deg) rotateZ(-3deg)`; });
  label(S, .3, 70, 1800, 'The Turk, chess automaton, engraving 1783 / public domain', { size: 14, ls: .08 });
  label(S, .3, 780, 70, 'bots have read\nthe world for a while', { size: 15, css: 'text-align:right' });
  glitch(S, .9, 150, 700, 760, 700, { bursts: [[11.68, 12.0]] });
  kinetic(S, .3, 70, 260, [{ a: 17, b: 18, size: 78, wt: 300 }, { a: 19, b: 20, size: 160, wt: 800, mt: -6, txt: ['AI', 'crawlers'], keep: true, pink: [0] }]);
  cue(11.68, 'holo', -15);
}
// 5. Disallow = stay out: NEW Krea image, robot bouncer at a velvet rope
{
  const S = scene(13.04, 17.36, { cam: { s0: 1.0, s1: 1.12, y0: 20, y1: -20 } });
  rect(S, .15, 300, 600, 480, 1000, { at: 13.04, from: 'top' });
  bigWord(S, .05, 'stay out.', 1480, { x0: 80, x1: -800, size: 480 });
  img(S, .6, 'bouncer.png', 540, 1850, 820, { drift: [5, 0, 1.2] });
  codeCard(S, .8, 560, 1180, 460, 'robots.txt', [{ t: 'User-agent: GPTBot' }, { t: 'Disallow: /', hl: 14.08 }], { at: 13.5, fs: 26, rot: 3 });
  label(S, .1, 70, 70, 'Fig. 4', { size: 22, wt: 800 }); label(S, .1, 70, 100, 'disallow / means the whole site', { size: 15 });
  label(S, .1, 860, 1800, 'Illustration', { size: 14, ls: .14 });
  kinetic(S, .3, 70, 280, [{ a: 21, b: 25, size: 78, wt: 300 }, { a: 26, b: 26, size: 170, wt: 800, mt: -6, pink: true }], { to: 15.1 });
  kinetic(S, .3, 70, 280, [{ a: 27, b: 31, size: 78, wt: 300 }, { a: 32, b: 33, size: 170, wt: 800, mt: -6 }], { from: 15.1 });
  cue(14.08, 'hit', -13); cue(16.64, 'thud', -12);
}
// 6. on purpose, or added for you: the 3D phone explodes, each layer is one place the rule can come from
{
  const S = scene(17.36, 21.92, { dark: true, flash: true, cam: { s0: 1.0, s1: 1.08 } });
  bigWord(S, .05, 'who added it?', 1500, { x0: 40, x1: -900, size: 400, color: '#1c1c1c' });
  circle(S, .15, 400, 1020, 260, { at: 17.4 });
  const L = [['You', 'your own robots.txt', 4, [1.7, .05, -2.6], 18.5, 640, 330], ['Your host', 'server or panel setting', 3, [1.6, .06, -1.0], 19.6, 640, 500],
             ['A plugin', 'SEO or security', 2, [1.8, .3, .4], 20.36, 640, 670], ['Your CDN', 'AI bot blocking, e.g. Cloudflare', 0, [1.7, .08, 2.2], 20.9, 640, 840]];
  phone3D(S, .6, 400, 1720, 700, 1200, { dist: 46, labels: L.map((l) => [l[0], l[1], l[2], l[3], l[4], l[5], l[6]]),
    screen: (c, W2, H2) => scrBrowser(c, W2, H2, SITE + '/robots.txt', robotsTxt([['User-agent: GPTBot', 'Disallow: /'], ['User-agent: ClaudeBot', 'Disallow: /']])),
    pose: (t) => ({ ry: lerp(-42, -28, eio((t - S.t0) / 4.5)), rx: 22, rz: -6, ex: eio((t - 18.0) / 1.2) }) });
  label(S, .3, 70, 1800, 'Places a robots.txt rule can come from', { size: 14, ls: .1 });
  kinetic(S, .3, 70, 220, [{ a: 34, b: 35, size: 72, wt: 300 }, { a: 36, b: 37, size: 130, wt: 800, mt: -6 }], { to: 19.1 });
  kinetic(S, .3, 70, 220, [{ a: 38, b: 43, size: 72, wt: 300 }, { a: 44, b: 47, size: 130, wt: 800, mt: -6, pink: [44] }], { from: 19.1 });
  cue(18.05, 'holo', -15); [18.5, 19.6, 20.36, 20.9].forEach((t, i) => cue(t, 'tick2', -12, 1 + i * .06));
}
// 7. ChatGPT search needs OAI-SearchBot allowed: the phone shows the rule flip from Disallow to Allow
{
  const S = scene(21.92, 27.72, { cam: { s0: 1.08, s1: 1.0, x0: -20, x1: 20 } });
  circle(S, .15, 700, 1130, 330, { at: 22.0 });
  dottedRing(S, .3, 700, 1130, 430, { color: '#111', spin: 10 });
  bigWord(S, .05, 'allowed.', 1480, { x0: -500, x1: 60, size: 520 });
  phone(S, .6, 680, 1740, 380, { ry0: -16, ry1: -6, rz: -3, state: (t) => ({ url: SITE + '/robots.txt', page: robotsTxt([['User-agent: OAI-SearchBot', t > 26.64 ? 'Allow: /' : 'Disallow: /']]) }) });
  codeCard(S, .8, 70, 1240, 520, 'the line that matters', [{ t: 'User-agent: OAI-SearchBot', hl: 24.88 }, { t: 'Allow: /', hl: 26.64 }], { at: 24.7, dark: false, fs: 25, rot: -2 });
  img(S, .7, 'robot.png', 240, 1200, 260, { rot: -10, inAt: 22.4, inDur: .4, rise: 80 });
  label(S, .3, 70, 1800, 'Per OpenAI: sites that block OAI-SearchBot are not shown in ChatGPT search answers', { size: 13, ls: .05 });
  kinetic(S, .3, 70, 240, [{ a: 48, b: 50, size: 72, wt: 300 }, { a: 51, b: 56, size: 110, wt: 800, mt: -6, keep: true, txt: ['ChatGPT', 'search', 'to', 'show', 'your', 'site'] }], { to: 24.8 });
  kinetic(S, .3, 70, 240, [{ a: 57, b: 57, size: 120, wt: 800, keep: true, txt: ['OAI-SearchBot'], pink: true }, { a: 58, b: 61, size: 130, wt: 800, mt: -6 }], { from: 24.8 });
  cue(26.64, 'success', -12);
}
endCard(27.72, 62, 63, 64, 71, 'GPTBOT', { n: '04', tag: 'websites that AI can find' });
