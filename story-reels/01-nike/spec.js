// 01 · The Nike logo cost $35 · facts checked on Wikipedia ("Swoosh"), 2026-11-25:
// created in 1971 by Carolyn Davidson, a graphic design student; paid $35, the company citing 17.5 hours of work;
// Knight: "Well, I don't love it, but maybe it will grow on me."; September 1983: a gold Swoosh ring with a diamond and 500 shares.
// Images: The Met, Open Access (CC0): Marble head of a woman (253057), Pocket set of drawing instruments (198857),
// Marble portrait bust of a man (248467), Gold finger ring (243464). Statues stand in for the people, as in the reference.
window.SPEC = {
  logo: '<svg width="70" height="67" viewBox="175 188 649 622"><polygon fill="#E07A56" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#E07A56" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>',
  cta: '<div style="position:absolute;left:0;width:887px;top:96px;text-align:center;font:800 50px Archivo;color:#fff;letter-spacing:-.01em;text-shadow:0 0 18px rgba(255,255,255,.35)">Follow For A New <span style="color:#E0704A">“STORY”</span></div><div style="position:absolute;left:0;width:887px;top:160px;text-align:center;font:900 160px Archivo;color:#fff;letter-spacing:-.035em;text-shadow:0 0 26px rgba(255,255,255,.45)">Every Day</div>',
  tail: 1.3,
  scenes: [
    { type: 'hook', first: 'The', line: 'The Nike logo cost', big: '$35', bigWord: 'thirty-five', ghost: 'SWOOSH', hero: 'hero_cut.png', heroH: 790, heroDrop: 30 },
    { type: 'fact', first: 'In', kicker: 'In 1971', kickerAt: ['In', 'nineteen'], title: 'Carolyn Davidson', titleAt: ['Carolyn', 'Davidson'],
      obj: 'tools_cut.png', objW: 420, setup: 'was paid for', setupAt: ['was', 'paid', 'for'], number: '17.5 hours', numberAt: 'seventeen', rest: 'of work', restAt: 'hours' },
    { type: 'person', first: 'Phil', name: 'Phil Knight', nameAt: ['Phil', 'Knight'], photo: 'bust_cut.png', bold: "didn't love it.", boldAt: ["didn't", 'love', 'it'], turn: 'Grow on me', turnAt: 'grow' },
    { type: 'payoff', first: 'Twelve', top: '12 years later', topAt: ['Twelve', 'years', 'later'], obj: 'ring_cut.png', objW: 300, objAt: 'gave', objFilter: 'grayscale(.55) contrast(1.05)',
      last: 'he gave her 500', lastAt: ['he', 'gave', 'her', 'five'], pay: 'shares', payAt: 'shares' },
  ],
};
