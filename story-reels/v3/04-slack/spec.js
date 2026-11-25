// v3 · 04 Slack: the failed game. Facts: Wikipedia "Slack (software)", "Glitch (video game)" (checked 2026-11-25).
// UI mock-ups are labelled "Example". Photos: Wikimedia Commons, credits in img/credits.json and CREDITS.txt.
const msg = (n, t, c) => `<div style="display:flex;gap:22px;padding:14px 0"><div style="flex:none;width:64px;height:64px;border-radius:14px;background:${c}"></div><div><div style="font:800 36px Archivo">${n}</div><div style="font:500 38px Archivo;color:#5A4A40">${t}</div></div></div>`;
const CHAT = `<div class="card" style="padding:22px 38px"><div style="font:800 34px Archivo;color:#8C7E74;padding:6px 0 10px;border-bottom:2px solid #E6CDB6"># team</div>${msg('Ana', 'New build is up', '#C0522D')}${msg('Ben', 'Testing it now', '#8C7E74')}${msg('Ana', 'Found a bug on level 2', '#C0522D')}</div>`;
window.SPEC = { tail: 1.2, beats: [
  { type: 'hook', at: 'Slack', ghost: 'GLITCH', line: 'Slack came from a', big: 'video@video game@game', bigSize: 170, sub: 'that *failed.*@failed', subTop: 680,
    hero: { art: 'gamepad', w: 760, top: 900 } },
  { type: 'person', at: 'Stuart', name: 'Stewart@Stuart Butterfield@Butterfield', photo: { initials: 'SB' }, bold: 'was building an online game', turn: ['Glitch', 'Glitch'] },
  { type: 'fact', at: 'To work', kicker: 'To work together,', title: 'the@the team@team built@built', obj: { html: CHAT, w: 760, top: 820 }, number: 'their own *chat*@chat *tool.*@tool', numberSize: 88 },
  { type: 'fact', at: 'By', kicker: 'By October 2012', title: 'the@the game@game', obj: { art: 'gamepad', w: 560, top: 830, grey: 'never' }, number: 'would *never*@never make money', numberSize: 84 },
  { type: 'fact', at: 'So, he', kicker: 'So he', title: 'shut it down', obj: { html: CHAT, w: 700, top: 820 }, setup: 'and kept the tool', number: 'his team used *every*@every *day*@day', numberSize: 84 },
  { type: 'acro', at: 'He called', label: 'He called it *Slack*@Slack', lines: [['Searchable', 'Searchable'], ['Log of', 'Log'], ['All', 'All'], ['Conversation', 'Conversation'], ['Knowledge', 'Knowledge']] },
  { type: 'fact', at: 'It launched', kicker: 'It launched in', title: '2013@twenty', titleSize: 120, obj: { art: 'laptop', w: 640, top: 850 } },
  { type: 'payoff', at: 'Eight', top: '8@Eight years later, Salesforce@Salesforce', obj: { img: 'coin_cut.png', w: 380 }, objAt: 'bought', last: 'bought it for about', pay: '$27.7@twenty billion@billion' },
  { type: 'lesson', at: 'So look', head: 'Look at the tools you made for *yourself*@yourself', items: [ { t: 'The checklist', at: 'checklist' }, { t: 'The template', at: 'template' }, { t: 'How you onboard a client', at: 'onboard' } ], itemsTop: 780 },
  { type: 'cta', at: 'Follow', tomorrow: 'Tomorrow:@Tomorrow', text: 'the@the *snowboard*@snowboard shop@shop that became Shopify@Shopify' },
] };
