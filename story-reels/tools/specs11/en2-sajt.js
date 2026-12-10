window.SPEC = { theme: 'bwp', tail: 1.3, beats: [
  { type: 'hook', instant: true, at: 'This website', ghost: 'CASE STUDY', line: 'This website sells boxes.', big: 'No@no *shop.*@shop', bigSize: 170, bigTop: 450, hero: { html: PHONE('scroll', 0), w: 440, top: 720, rot: -3 } },
  { type: 'punch', at: 'That\'s on', text: 'On@on purpose.@purpose', size: 150, top: 520, stamp: { text: 'Made to order', at: 'purpose', top: 860 } },
  { type: 'fact', at: 'Shaher', kicker: 'Every@every box@box to@to order', title: 'One@one *job:*@job / measurements@measurements', titleSize: 84, obj: { img: 'slanje-bijela-otvorena.webp', paper: true, w: 560, top: 960 } },
  { type: 'punch', at: 'Pick the', text: 'Type,@type color,@color / *size*@size → drawing@drawing', size: 84, top: 230, img: { html: PHONE('form', 0, 30), w: 460, top: 470, rot: -2 } },
  { type: 'punch', at: 'One tap', text: 'One@one *tap*@tap / message@message ready@ready', size: 96, top: 250, img: { html: PHONE('form', 0, 175), w: 460, top: 520, rot: 2 } },
  { type: 'lesson', at: 'The questions', badge: 'FAQ', head: 'Answered@questions before@+ anyone@+ *asks*@+', headSize: 72, items: [ { n: '1', t: 'How much does a box cost?', at: 'people' }, { n: '2', t: 'Is there a minimum order?', at: 'before' }, { n: '3', t: 'What colors are there?', at: 'already' } ], itemsTop: 700, itemSize: 52 },
  { type: 'fact', at: 'and Google', kicker: 'Google@google &@+ AI@ai tools@tools read', title: 'the@the same@same / *answers*@answers', titleSize: 100, obj: { html: LD, w: 760, top: 930, example: false } },
  { type: 'cta', at: 'Want a', follow: 'Comment “ZONE”', followSize: 100, tomorrow: 'want@want a@a site@site like@+ this?@well', text: 'I’ll@I\'ll *message*@message you@you', size: 110 },
] };
SPEC.ball = [ { t: .5, target: 'w:shop.' }, { at: 'purpose', target: 'w:purpose.' }, { at: 'every', target: 'w:Every' }, { at: 'job', target: 'w:job:' }, { at: 'measurements', target: 'w:measurements' },
  { at: 'type', target: 'w:Type,' }, { at: 'color', target: 'w:color,' }, { at: 'size', target: 'w:size' }, { at: 'drawing', target: 'w:drawing' }, { at: 'tap', target: 'w:tap' }, { at: 'ready', target: 'w:ready' },
  { at: 'people', target: 'card:0', dx: -372 }, { at: 'before', target: 'card:1', dx: -372 }, { at: 'already', target: 'card:2', dx: -372 }, { at: 'google', target: 'w:Google' }, { at: 'answers', target: 'w:answers' },
  { at: 'site', target: 'w:site' }, { at: 'zone', target: '.box', dx: 330 }, { at: 'message', target: 'w:message' } ];
