// v3 · 02 WhatsApp: never meant to be a chat app. Facts: Wikipedia "WhatsApp", "Brian Acton" (checked 2026-11-25).
// UI mock-ups are labelled "Example". Photos: Wikimedia Commons, credits in img/credits.json and CREDITS.txt.
const row = (n, s, c) => `<div style="display:flex;align-items:center;gap:26px;padding:18px 0;border-bottom:2px solid #E6CDB6"><div style="width:72px;height:72px;border-radius:50%;background:#D9C6B4"></div><div style="flex:1">${n}</div><div style="padding:8px 22px;border-radius:30px;background:${c};color:#fff;font:600 34px Archivo">${s}</div></div>`;
const STATUS = `<div class="card" style="padding:16px 40px;font:600 46px Archivo">${row('Alex', 'At work', '#8C7E74')}${row('Sara', 'On a call', '#C0522D')}${row('Mike', 'At the gym', '#8C7E74').replace('border-bottom:2px solid #E6CDB6', '')}</div>`;
const bann = (t, s) => `<div style="display:flex;gap:24px;align-items:center;background:#2E1610;color:#fff;border-radius:30px;padding:28px 34px;margin:0 0 22px;box-shadow:0 16px 30px rgba(40,15,5,.3)"><div style="width:70px;height:70px;border-radius:18px;background:#C0522D"></div><div><div style="font:500 30px Archivo;opacity:.7">${t}</div><div style="font:700 42px Archivo">${s}</div></div></div>`;
const PUSH = `<div>${bann('now', 'Sara changed her status')}${bann('now', 'Alex changed his status')}</div>`;
window.SPEC = { tail: 1.2, beats: [
  { type: 'hook', at: 'WhatsApp', ghost: 'WHATSAPP', line: 'WhatsApp was', big: '*never*@never', sub: 'meant to be a chat app', subTop: 700,
    hero: { art: 'phone', w: 400, top: 830, rot: -5 } },
  { type: 'fact', at: 'In 2009,', kicker: 'In 2009', title: 'Jan@Jan Koum@Kum', obj: { html: STATUS, w: 760, top: 820 }, setup: 'built an app that only showed', number: 'your *status.*@status' },
  { type: 'fact', at: 'Almost', title: 'Almost nobody', titleSize: 74, obj: { art: 'phone', rows: false, w: 270, top: 820, grey: 'downloaded' }, number: '*downloaded*@downloaded it.' },
  { type: 'person', at: 'It kept', name: 'Jan@Kum Koum@+', photo: { img: 'koum.jpg', pos: '30% 12%', zoom: '190%' }, bold: 'thought about quitting', turn: ['to find a job', 'job'] },
  { type: 'fact', at: 'Then', kicker: 'Then', title: 'Apple', obj: { html: PUSH, w: 780, top: 820, exampleDy: 150 }, setup: 'added', number: '*push*@push *notifications*@notifications', numberSize: 84 },
  { type: 'quote', at: 'They', label: 'They used their status to talk', bubbles: [["I'm on my way.", "I'm"], ['I woke up late.', 'woke']] },
  { type: 'number', at: 'So Kum', label: 'rebuilt@rebuilt around *messages*@messages', count: { from: 0, to: 250000, at: '250,000', dur: 1.3, size: 230 }, unit: 'active@+ users@+', numTop: 560, art: { art: 'phone', w: 300, top: 960 } },
  { type: 'payoff', at: 'Five', top: '5@Five years later', obj: { img: 'coin_cut.png', w: 380 }, objAt: 'Facebook', last: 'Facebook paid', pay: '$19@$19 billion@billion' },
  { type: 'lesson', at: 'So read', head: 'Read your last *20*@20 customer messages', items: [ { t: 'What do they keep asking for?', at: 'What' }, { t: 'That\'s your <b class="rust">real product</b>', at: 'real' } ] },
  { type: 'cta', at: 'Follow', tomorrow: 'Tomorrow:@Tomorrow', text: 'how@How Mailchimp@Mailchimp got *5×*@Five bigger@Bigger in@in one@One year@Year' },
] };
