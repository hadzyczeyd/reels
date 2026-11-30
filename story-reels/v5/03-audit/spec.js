// v5 · 03 Paste this into Claude (pre-launch check). No outside facts: the checks are things the viewer verifies. Black-and-white theme.
// Images: Krea (laptop, magnifying glass). Prompt card is our own prompt.
const PROMPT = `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:30px 36px;font:500 34px/1.5 Archivo;color:#111">
  <div style="font:800 28px Archivo;color:#888;letter-spacing:.06em">PROMPT</div><div style="margin-top:8px">Check this page for launch problems:</div><div style="color:#666">noindex · link previews · forms · alt text · JavaScript-only text</div><div style="height:14px;background:#ddd;border-radius:7px;margin:16px 0 8px;width:85%"></div><div style="height:14px;background:#ddd;border-radius:7px;width:60%"></div></div></div>`;
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Before', ghost: 'CLAUDE', line: 'Before you publish an AI-built website,', big: 'paste@paste this@this into@into *Claude.*@Claude', bigSize: 130, bigTop: 520, hero: { html: PROMPT, w: 760, top: 920, rot: -3 } },
  { type: 'fact', at: 'Open your', kicker: 'Open your page,', title: 'view@View page@Page source@Source', titleSize: 72, obj: { img: 'laptop.png', paper: true, w: 540, top: 860 }, setup: 'copy all of it,', number: 'paste@paste it@it in@in with@with *one*@one *line*@line', numberSize: 80 },
  { type: 'quote', at: 'Check this', label: 'One@+ line:@+', bubbles: [['“Check this page for launch problems.”', 'Check']] },
  { type: 'fact', at: 'See, Claude', kicker: 'Claude can read', title: 'the@the raw@raw code@code', obj: { img: 'magnifier.png', paper: true, w: 420, top: 860, rot: -14 }, number: 'your@your visitors@visitors never@never *see*@look', numberSize: 80 },
  { type: 'lesson', at: 'Ask it', badge: '5 CHECKS', head: 'Ask@Ask it@it to@to check@check *five*@five things@things', headSize: 70, gap: 178, itemSize: 56, itemsTop: 600,
    items: [ { n: '1', t: 'A <b>noindex</b> tag', at: 'no' }, { n: '2', t: 'Missing link preview tags', at: 'missing' }, { n: '3', t: 'A form that sends nowhere', at: 'contact' }, { n: '4', t: 'Images without alt text', at: 'images' }, { n: '5', t: 'Text only in JavaScript', at: 'only' } ] },
  { type: 'punch', at: 'meaning the', text: 'The@the usual@usual launch@launch / mistakes@mistakes get@get *caught*@caught', size: 110, top: 400, stamp: { text: 'Caught', at: 'caught', top: 980 } },
  { type: 'cta', at: 'Comment', follow: 'Comment “AUDIT”', followSize: 100, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *full*@full *prompt*@prompt', size: 110 },
] };
