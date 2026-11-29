// v3 · 06 JavaScript: ten days. Facts: Wikipedia "JavaScript", "Brendan Eich" (checked 2026-11-25). Black-and-white theme.
// Images: AI-generated objects (Krea, GPT Image 2.6 Flare): CRT computer, stopwatch, desk calendar, laptop. UI mock-ups labelled "Example".
const PAGE = `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:10px;overflow:hidden;font:500 34px/1.4 'Times New Roman',serif;color:#111">
  <div style="background:#C9C9C9;padding:10px 18px;font:600 26px Archivo;border-bottom:3px solid #111">My Home Page</div>
  <div style="padding:26px 34px"><div style="font:700 52px 'Times New Roman',serif">Welcome!</div><div>This page is under construction.</div><div style="color:#1a1aee;text-decoration:underline">Click here</div><div style="height:16px;background:#ddd;margin:16px 0 8px;width:80%"></div><div style="height:16px;background:#ddd;width:60%"></div></div></div></div>`;
window.SPEC = { theme: 'bw', tail: 1.2, beats: [
  { type: 'hook', at: 'Every', ghost: 'JAVASCRIPT', line: 'Every web browser runs a language built in', big: '*10*@10 *DAYS*@days', bigSize: 200, bigTop: 580,
    hero: { img: 'crt.png', paper: true, h: 780, drop: 40, rot: -4 } },
  { type: 'fact', at: 'In 1995,', kicker: 'In 1995', title: 'web@web pages@pages', obj: { html: PAGE, w: 680, top: 820, exampleDy: 240 }, number: "couldn't@couldn't do@do *anything*@anything", numberSize: 84 },
  { type: 'fact', at: 'Netscape', kicker: 'Netscape wanted', title: 'change,@change fast.@fast', obj: { img: 'stopwatch.png', paper: true, w: 440, top: 830, rot: 6 } },
  { type: 'person', at: 'They hired', name: 'Brendan@Brendan Eich@Ike', photo: { initials: 'BE' }, bold: 'make@make it@it look@look like@like', turn: ['Java', 'Java'] },
  { type: 'number', at: 'Ike built', label: 'Eich@Ike built the first version in', count: { from: 0, to: 10, at: '10', dur: .8, size: 280, suffix: ' days' }, numTop: 500,
    img: { img: 'calendar.png', w: 460, top: 920, rot: -5 } },
  { type: 'fact', at: 'It shipped', kicker: 'It shipped as', title: '~LiveScript~@LiveScript', titleSize: 96, setup: 'three months later', number: '*JavaScript*@JavaScript', numberSize: 130,
    obj: { img: 'crt.png', paper: true, w: 420, top: 840, rot: 3 } },
  { type: 'quote', at: 'and Ike', label: 'Eich thought the name was', bubbles: [['“A marketing ploy.”', 'marketing']] },
  { type: 'payoff', at: 'In 2025,', top: 'In 2025, it was the', obj: { img: 'laptop.png', paper: true, w: 520 }, objAt: 'most', last: 'most@most used@used language@language on@on', pay: 'GitHub@GitHub' },
  { type: 'lesson', at: 'So stop', head: 'Stop waiting for the *perfect*@perfect website', items: [ { t: 'Ship the first version this week', at: 'Ship' }, { t: 'Fix it while it\'s live', at: 'Fix' } ] },
  { type: 'cta', at: 'Follow for', follow: 'Follow', tomorrow: 'for@for one@one business@business story@story', text: 'like@like this, every@every *day*@day', size: 104 },
] };
