// v3 · 03 Mailchimp: five times bigger by going free. Facts: Wikipedia "Mailchimp" (checked 2026-11-25).
// Images: drawn illustrations (art.js) plus photos from Wikimedia Commons / The Met where listed in CREDITS.txt.
const TAG = `<div class="card" style="padding:40px 60px;text-align:center;font:800 150px/1 Archivo;letter-spacing:-.03em"><span class="strike" style="color:#8C7E74">$</span>&nbsp;<span class="rust">FREE</span></div>`;
window.SPEC = { tail: 1.2, beats: [
  { type: 'hook', at: 'Mailchimp', ghost: 'MAILCHIMP', line: 'Mailchimp got', big: '*5×*@five *bigger*@bigger', sub: 'in one year by giving it@its away',
    hero: { art: 'envelope', w: 720, top: 900 } },
  { type: 'fact', at: 'It launched', kicker: 'It launched in 2001', title: 'a@a paid@paid email@email tool@tool', titleSize: 70, obj: { art: 'envelope', w: 520, top: 820 } },
  { type: 'fact', at: 'The name', kicker: 'The name came from', title: 'a@a character@character', obj: { art: 'card', w: 360, top: 830 }, number: 'on@on an@+ *e-greeting*@e-greeting card@cards', numberSize: 80 },
  { type: 'fact', at: 'In 2009,', kicker: 'In 2009', title: 'a@a free@free plan@plan', obj: { html: TAG, w: 620, top: 820, example: false } },
  { type: 'number', at: 'Within', label: 'Within a year, users went from', count: { from: 85000, to: 450000, at: '85,000', go: 'to', dur: 1.0, size: 200 }, unit: 'users', numTop: 540,
    bars: [ { label: 'before', v: 85000 }, { label: '1 year later', v: 450000, at: '450,000' } ], barsTop: 1030 },
  { type: 'person', at: 'They', name: 'Ben@They Chestnut@+', photo: { initials: 'BC' }, bold: 'never took money from investors', turn: ['Said no for 20 years', 'turned'], turnSize: 78, turnTop: 1240 },
  { type: 'payoff', at: 'In 2021,', top: 'In 2021, Intuit@Intuit', obj: { img: 'coin_cut.png', w: 380, filter: 'contrast(1.05)' }, objAt: 'bought', last: 'bought@bought Mailchimp@MailChimp for about', pay: '$12@12 billion@billion' },
  { type: 'lesson', at: 'So let', head: 'Let people *try*@try you before they pay', items: [ { t: 'A free check', at: 'check' }, { t: 'A free quote', at: 'quote' }, { t: 'A free first lesson', at: 'lesson' } ], itemsTop: 780 },
  { type: 'cta', at: 'Follow', tomorrow: 'Tomorrow:@Tomorrow', text: 'the@the video@video game@game that became *Slack*@Slack' },
] };
