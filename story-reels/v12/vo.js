// helpers for VO-synced v12 pages: word index by text (n-th occurrence), times of n words from an index
const norm = s => s.toLowerCase().replace(/[.,!?:;„“”"]/g, '');
const at = (w, n = 0) => { let c = 0; for (let i = 0; i < WORDS.length; i++) if (norm(WORDS[i][0]) === norm(w) && c++ === n) return i; throw new Error('word ' + w); };
const wt = i => WORDS[i][1];
const wn = (i, n) => Array.from({ length: n }, (_, k) => WORDS[i + k][1]);
const T_ = (w, n = 0) => wt(at(w, n));
const P = (y, x = 0) => [x, y];                 // stations: world top-left
function endCard(y, t0, q, qTimes, tPill, tZone, subTimes) {
  const z = el({ left: '470px', top: y + 420 + 'px', zIndex: 12 }, ZMARK(140, C.pink), world); show(z, t0 - .1, 99, { from: .5 });
  kt(world, q, { x: 30, w: 1020, y: y + 690, size: 112, color: C.paper, times: qTimes, lh: 1.04 });
  const pill = el({ left: '80px', top: y + 1000 + 'px', width: '920px', height: '170px', borderRadius: '85px', background: C.pink, zIndex: 12, textAlign: 'center',
    lineHeight: '170px', fontFamily: 'Archivo', fontWeight: 800, fontSize: '66px', whiteSpace: 'nowrap', color: '#fff', letterSpacing: '-.01em' }, 'Komentarišite “ZONE”', world);
  pill.dataset.ballOff = 14; show(pill, tPill, 99, { from: .6 }); cue(tPill, 'pop', -13);
  kt(world, 'i javit ćemo vam se u poruci.', { x: 30, w: 1020, y: y + 1240, size: 44, font: 'Geist', weight: 500, color: C.grey, ls: '0', times: subTimes, db: -24 });
  ballKey(tZone, pill, { fly: .5, hop: 260, snd: 'thud' });
}
function finish(dur, hudL) { hud(hudL); grain(.07); vignette(.32); CUES.forEach(c => { if (/^tick/.test(c[1])) c[2] -= 5; }); start(dur); }
