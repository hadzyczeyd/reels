// v4 · 03 contact form in spam. Facts: Wikipedia "DMARC" (extends SPF and DKIM; tells the receiver what to do when checks fail, e.g. reject or quarantine). Black-and-white theme.
// Images: Krea (envelope, rubber stamp, stopwatch). Form and email mock-ups are labelled "Example".
const FORM = (tick) => `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:34px 40px;font:500 34px Archivo;color:#111">
  <div style="font:800 46px Archivo;margin-bottom:18px">Contact us</div>${['Your name', 'Email', 'Message'].map(x => `<div style="border:2px solid #999;border-radius:12px;padding:14px 18px;margin:10px 0;color:#888">${x}</div>`).join('')}
  <div style="margin-top:20px;background:#111;color:#fff;border-radius:14px;padding:18px;text-align:center;font:800 38px Archivo">${tick ? '✓ Message sent' : 'Send'}</div></div></div>`;
const MAIL = `<div style="filter:drop-shadow(0 24px 24px rgba(0,0,0,.25))"><div style="background:#FBFBFA;border:3px solid #111;border-radius:22px;padding:30px 38px;font:500 34px/1.6 Archivo;color:#111">
  <div><b>From:</b> hello@yourbusiness.com</div><div><b>Sent by:</b> <span style="background:#ddd;padding:0 8px">web server</span></div><div><b>Subject:</b> New inquiry</div></div></div>`;
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Fill out', ghost: 'SPAM', line: 'Fill out your own contact form tonight.', big: 'Then@Then check@check your@your *SPAM.*@spam', bigSize: 140, bigTop: 540, hero: { html: FORM(true), w: 600, top: 900, rot: -4 } },
  { type: 'fact', at: 'See, many', kicker: 'Many websites send', title: 'from@from the@the web@web server@server', titleSize: 64, obj: { html: MAIL, w: 760, top: 830, exampleDy: 170 }, setup: 'with your business', number: '*address*@address in@in the@the *From*@from line@line', numberSize: 80 },
  { type: 'fact', at: 'Email providers', kicker: 'Email providers check', title: 'two@two records@records', obj: { img: 'stamp.png', paper: true, w: 380, top: 840, rot: -8 }, setup: 'SPF@SPF lists@lists who@which may@may send@send', number: '*DKIM*@DKIM signs@signs it@message', numberSize: 96 },
  { type: 'lesson', at: 'A third', badge: 'DMARC', head: 'tells@tells the@the receiving@receiving server / what@what to@to do@do when@when checks@checks *fail*@fail', items: [ { n: '✓', t: 'Deliver it', at: 'deliver' }, { n: '!', t: 'Mark it as spam', at: 'mark' }, { n: '✕', t: 'Reject it', at: 'reject' } ], itemsTop: 760 },
  { type: 'punch', at: 'Meaning, if', text: "A@a customer's@customer's inquiry@inquiry / lands@land in@in *spam*@spam", size: 116, top: 400, img: { img: 'envelope.png', paper: true, w: 620, top: 980, rot: -8, grey: 'spam' } },
  { type: 'punch', at: 'And the form', text: 'The@the form@form still@still says / *“sent”*@tick', size: 112, top: 360, img: { html: FORM(true), w: 560, top: 820, rot: 3 } },
  { type: 'cta', at: 'Comment', follow: 'Comment “SPAM”', followSize: 96, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *2-minute*@two-minute *test*@test', size: 110 },
] };
