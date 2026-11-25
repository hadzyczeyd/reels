// 03 · Vera Wang quit at 40 · facts checked on Wikipedia ("Vera Wang"), 2026-11-25:
// editor at Vogue for 17 years; left in 1987 to join Ralph Lauren; at 40 she resigned to become an independent bridal designer;
// opened her own bridal boutique in 1990. "Forty wasn't late. It was her start." is the story's lesson, not a statistic.
// Images: The Met, Open Access (CC0): Marble head of a woman (DP333689), Scissors (444627),
// Marble bust of a woman (250701), Wedding dress (82622). Statues stand in for the people, as in the reference.
window.SPEC = {
  logo: '<svg width="70" height="67" viewBox="175 188 649 622"><polygon fill="#E07A56" points="192,188 824,188 824,445 700,578 483,578 735,326 432,326"/><polygon fill="#E07A56" points="298,421 516,421 264,673 567,673 808,810 175,810 175,553"/></svg>',
  cta: '<div style="position:absolute;left:0;width:887px;top:96px;text-align:center;font:800 50px Archivo;color:#fff;letter-spacing:-.01em;text-shadow:0 0 18px rgba(255,255,255,.35)">Follow For A New <span style="color:#E0704A">“STORY”</span></div><div style="position:absolute;left:0;width:887px;top:160px;text-align:center;font:900 160px Archivo;color:#fff;letter-spacing:-.035em;text-shadow:0 0 26px rgba(255,255,255,.45)">Every Day</div>',
  tail: 1.3,
  scenes: [
    { type: 'hook', first: 'Vera', line: 'Vera Wang quit at', big: '40', bigWord: 'forty', ghost: 'VERA WANG', hero: 'hero_cut.png', heroH: 900, heroDrop: 165 },
    { type: 'fact', first: 'Before', kicker: 'Before that', kickerAt: ['Before', 'that'], title: 'Vogue', titleAt: ['Vogue'],
      obj: 'scissors_cut.png', objW: 470, objRot: -30, objFilter: 'grayscale(.6) contrast(1.05)', setup: 'an editor for', setupAt: ['an', 'editor', 'for'], number: '17', numberAt: 'seventeen', rest: 'years', restAt: 'years' },
    { type: 'person', first: 'In', name: 'Vera Wang', nameAt: ['Vera', 'Wang'], photo: 'bust_cut.png', bold: 'opened her own', boldAt: ['opened', 'her', 'own'], turn: 'Bridal boutique', turnAt: 'bridal' },
    { type: 'payoff', first: 'Forty', top: "40 wasn't late.", topAt: ['Forty', "wasn't", 'late'], obj: 'dress_cut.png', objW: 255, objAt: 'It', objFilter: 'grayscale(.15) contrast(1.05)',
      last: 'It was her', lastAt: ['It', 'was', 'her'], pay: 'start.', payAt: 'start' },
  ],
};
