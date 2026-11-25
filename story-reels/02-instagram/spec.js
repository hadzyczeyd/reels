// 02 · Instagram started as Burbn · facts checked on Wikipedia ("Instagram"), 2026-11-25:
// began as Burbn, a check-in app; Systrom and Krieger refocused it on photo-sharing; launched October 6, 2010;
// one million registered users within two months; April 2012, Facebook acquired it for about US$1 billion (cash and stock).
// Images: The Met, Open Access (CC0): Marble head of a youth (248311), [Camera Obscura] (631211),
// Marble portrait bust of a man (248118), Gold coin (243088). Statues stand in for the people, as in the reference.
window.SPEC = {
  logo: '<svg width="70" height="67" viewBox="175 188 649 622"><polygon fill="#E07A56" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#E07A56" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>',
  cta: '<div style="position:absolute;left:0;width:887px;top:96px;text-align:center;font:800 50px Archivo;color:#fff;letter-spacing:-.01em;text-shadow:0 0 18px rgba(255,255,255,.35)">Follow For A New <span style="color:#E0704A">“STORY”</span></div><div style="position:absolute;left:0;width:887px;top:160px;text-align:center;font:900 160px Archivo;color:#fff;letter-spacing:-.035em;text-shadow:0 0 26px rgba(255,255,255,.45)">Every Day</div>',
  tail: 1.3,
  scenes: [
    { type: 'hook', first: 'Instagram', line: 'Instagram started as', big: 'Burbn', bigWord: 'Burbn', ghost: 'INSTAGRAM', hero: 'hero_cut.png', heroH: 800, heroDrop: 30 },
    { type: 'person', first: 'Kevin', name: 'Systrom & Krieger', nameAt: ['Systrom', 'and', 'Krieger'], photo: 'bust_cut.png', bold: 'cut it down to', boldAt: ['cut', 'it', 'down', 'to'], turn: 'Photos', turnAt: 'photos' },
    { type: 'fact', first: 'October', kicker: 'October 2010', kickerAt: ['October', 'twenty'], title: 'It launched', titleAt: ['it', 'launched'],
      obj: 'camera_cut.png', objW: 420, setup: 'In two months', setupAt: ['In', 'two', 'months'], number: '1 million', numberAt: 'one', rest: 'users', restAt: 'users' },
    { type: 'payoff', first: 'Eighteen', top: '18 months later', topAt: ['Eighteen', 'months', 'later'], obj: 'coin_cut.png', objW: 230, objAt: 'paid', objFilter: 'grayscale(.45) contrast(1.05)',
      last: 'Facebook paid about', lastAt: ['Facebook', 'paid', 'about'], pay: '$1 billion', payAt: 'one', lastSize: 46 },
  ],
};
