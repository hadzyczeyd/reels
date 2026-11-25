// v3 · 01 Nvidia: thirty days from going out of business. Facts: Wikipedia "Nvidia" (checked 2026-11-25), see SCRIPTS-v3.md.
// Images: drawn illustrations (art.js) plus photos from Wikimedia Commons / The Met where listed in CREDITS.txt.
window.SPEC = { tail: 1.2, beats: [
  { type: 'hook', at: 'NVIDIA', ghost: 'NVIDIA', line: 'Nvidia@NVIDIA was', big: '*30*@thirty *DAYS*@days', sub: 'from going out of business',
    hero: { art: 'chip', label: 'NVIDIA', size: 40, w: 600, top: 880, rot: -6 } },
  { type: 'fact', at: 'Their first', kicker: 'Their first chip', title: 'NV1@N', obj: { art: 'chip', label: 'NV1', size: 64, w: 440, top: 830, stamp: 'flopped' },
    number: '*Flopped.*@flopped' },
  { type: 'fact', at: 'Then', kicker: 'Then', title: 'SEGA@Sega', obj: { mode: 'photo', img: 'sega.jpg', w: 600, ratio: '4/3', top: 830, grey: 'another', filter: 'contrast(1.25) brightness(.93)' },
    setup: 'picked another company', number: 'for its next *console.*@console', numberSize: 80 },
  { type: 'person', at: 'Jensen', name: 'Jensen Huang', photo: { initials: 'JH' }, turn: ['Had to choose.', 'choose'] },
  { type: 'number', at: 'In 1996', label: 'In 1996 he laid off', count: { from: 100, to: 40, at: 'from', show: 'start', dur: 1.3, size: 300 }, unit: 'people', dots: { n: 100, keep: 40, at: 'forty' }, dotsTop: 1050 },
  { type: 'fact', at: 'and put', kicker: 'everything left', title: 'into@into ONE@one CHIP@chip', obj: { art: 'chip', label: 'RIVA', sub: '128', size: 56, w: 440, top: 830 } },
  { type: 'number', at: 'When', label: 'When the RIVA@Riva 128@one came out', count: { from: 1, to: 1, at: 'one', size: 230, suffix: ' month' }, unit: 'of@of payroll@payroll left', art: { art: 'envelope', w: 520, top: 1060 } },
  { type: 'number', at: 'It sold', label: 'It sold about', count: { from: 0, to: 1000000, at: 'million', dur: 1.1, size: 170, prefix: '~' }, unit: 'units in *4*@four months', numTop: 560, art: { art: 'chip', label: 'RIVA', sub: '128', size: 56, w: 380, top: 1000 } },
  { type: 'payoff', at: 'In twenty', top: 'In 2025@twenty', obj: { img: 'coin_cut.png', w: 380 }, objAt: 'became',
    last: 'the first company worth', pay: '$5@five trillion@trillion' },
  { type: 'lesson', at: 'So when', head: 'When money gets tight, / don\'t do ~10~@10 ~things~@things', items: [ { t: 'Find the <b class="rust">one thing</b> people pay for', at: 'Find' }, { t: 'Put everything behind it', at: 'put' } ] },
  { type: 'cta', at: 'Follow', tomorrow: 'Tomorrow:@Tomorrow', text: 'the@the app@app that was *never*@never meant for *chatting*@chatting' },
] };
