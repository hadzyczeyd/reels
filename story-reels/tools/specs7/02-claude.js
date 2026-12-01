const SHOT = MK.phone(`<div style="height:36%;background:#ccc;border-radius:12px"></div><div style="font:800 26px Archivo">Welcome to our world</div><div style="height:14px;background:#ddd;border-radius:7px"></div><div style="height:14px;background:#ddd;border-radius:7px;width:70%"></div><div style="margin-top:auto;background:#111;color:#fff;border-radius:12px;padding:14px;text-align:center;font:700 22px Archivo">Learn more</div>`);
window.SPEC = { theme: 'bw', tail: 1.3, beats: [
  { type: 'hook', at: 'Take a', ghost: 'CLAUDE', line: 'Take a screenshot of your homepage.', big: 'Send@send it@it to@to *Claude.*@Claude', bigSize: 150, bigTop: 540, hero: { img: 'camera.png', paper: true, h: 620, drop: 60, rot: -6 } },
  { type: 'quote', at: 'Ask one', label: 'Ask one question:', bubbles: [['What does this business do?', 'What'], ['Who is it for?', 'who']] },
  { type: 'fact', at: 'See, Claude', kicker: 'Claude reads it like', title: 'a@a new@new visitor@visitor', obj: { html: SHOT, w: 330, top: 860, exampleDy: 330 }, setup: 'big@Big headline@headline first,@first', number: 'then@then the@the *buttons*@buttons', numberSize: 86 },
  { type: 'punch', at: 'If its', text: 'Vague@vague answer?@+ / vague@homepage *homepage.*@+', size: 120, top: 400, img: { html: SHOT, w: 320, top: 860, rot: 4 } },
  { type: 'punch', at: 'If it guesses', text: 'Wrong@wrong guess? / Your@your customers@customers *too.*@too', size: 116, top: 420, img: { img: 'camera.png', paper: true, w: 420, top: 900, rot: 8 } },
  { type: 'quote', at: 'Then ask', label: 'Then a second question:', bubbles: [['What would stop you from booking?', 'What']] },
  { type: 'lesson', at: 'It will', badge: 'CLAUDE FINDS', head: 'What@+ stops@+ the@+ *booking*@+', items: [ { n: '1', t: 'The missing price', at: 'price' }, { n: '2', t: 'The missing location', at: 'location' }, { n: '3', t: 'A button that says “Learn more”', at: 'Learn' } ], itemsTop: 720 },
  { type: 'cta', at: 'Comment Claude', follow: 'Comment “CLAUDE”', followSize: 96, tomorrow: "and@and I'll@I'll send@send you@you", text: 'the@the *3*@three *prompts*@prompts', size: 110 },
] };
