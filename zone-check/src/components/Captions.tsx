import React from 'react';
import {BEATS, CHUNKS, Chunk, T} from '../timeline';
import {C, F} from '../theme';
import {clamp, E, p, useT} from '../anim';
import {darkAt, mixHex} from './primitives';

// Reference style: headline captions at the TOP. Each word resolves out of a blur, glows
// bright while it is the newest word, then settles to grey. *Accent* words get a magenta
// selection box and stay bright. Chunks of one beat are shown two lines at a time.

type Page = {chunks: Chunk[]; t0: number; t1: number};

const PAGES: Page[] = (() => {
  const pages: Page[] = [];
  let ci = 0;
  BEATS.forEach((b, bi) => {
    const parts = b.text.split('|').map((s) => s.trim()).filter(Boolean).length;
    const mine = CHUNKS.slice(ci, ci + parts);
    ci += parts;
    const end = bi + 1 < BEATS.length ? T[BEATS[bi + 1].id] : T.end + 1.4;
    for (let k = 0; k < mine.length; k += 2) {
      const cs = mine.slice(k, k + 2);
      pages.push({chunks: cs, t0: cs[0].t0 - 0.06, t1: 0});
    }
    // page ends where the next page of this beat starts, or at the beat end
    const myPages = pages.slice(pages.length - Math.ceil(mine.length / 2));
    myPages.forEach((pg, i) => (pg.t1 = i + 1 < myPages.length ? myPages[i + 1].t0 : end - 0.12));
  });
  return pages;
})();

export const Captions: React.FC<{show: boolean}> = ({show}) => {
  const {t} = useT();
  if (!show) return null;
  const page = PAGES.find((pg) => t >= pg.t0 - 0.01 && t < pg.t1 + 0.3);
  if (!page) return null;
  const d = darkAt(t);
  const bright = mixHex('#18121A', '#FFFFFF', d);
  const dim = mixHex('#7D8186', '#7D8186', d);
  const out = p(t, page.t1, 0.3, E.inCubic);
  const longest = Math.max(...page.chunks.map((c) => c.words.reduce((n, w) => n + w.w.length + 1, -1)));
  const size = Math.min(64, 900 / (longest * 0.56));
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        right: 90,
        top: 230,
        textAlign: 'center',
        fontFamily: F.sans,
        fontWeight: 600,
        fontSize: size,
        letterSpacing: '-0.035em',
        lineHeight: 1.22,
        opacity: 1 - out,
        filter: out > 0.02 ? `blur(${out * 10}px)` : undefined,
      }}
    >
      {page.chunks.map((c) => {
        // group consecutive accent words so "one place." gets ONE selection box
        const groups: {hi: boolean; words: typeof c.words}[] = [];
        for (const w of c.words) {
          const g = groups[groups.length - 1];
          if (g && g.hi && w.hi) g.words.push(w);
          else groups.push({hi: w.hi, words: [w]});
        }
        const word = (w: (typeof c.words)[number], last: boolean) => {
          const a = p(t, w.t - 0.04, 0.32, E.outCubic);
          const settle = clamp((t - w.t - 0.55) / 0.5);
          return (
            <span
              key={w.t}
              style={{
                display: 'inline-block',
                color: w.hi ? bright : mixHex(bright, dim, E.inOut(settle)),
                opacity: a,
                filter: a < 0.98 ? `blur(${(1 - a) * 9}px)` : undefined,
                transform: `translateY(${(1 - a) * 18}px)`,
                marginRight: last ? 0 : '0.26em',
              }}
            >
              {w.w}
            </span>
          );
        };
        return (
          <div key={c.i} style={{whiteSpace: 'nowrap'}}>
            {groups.map((g, gi) => {
              const lastGroup = gi === groups.length - 1;
              if (!g.hi) return g.words.map((w, i) => word(w, lastGroup && i === g.words.length - 1));
              const hb = p(t, g.words[0].t + 0.02, 0.35, E.outExpo);
              return (
                <span key={gi} style={{display: 'inline-block', marginRight: lastGroup ? 0 : '0.26em'}}>
                  <span style={{position: 'relative', display: 'inline-block'}}>
                    {g.words.map((w, i) => word(w, i === g.words.length - 1))}
                    {/* quiet accent: a thin pink underline that draws in */}
                    <span style={{position: 'absolute', left: 0, bottom: '0.02em', height: 4, borderRadius: 2, width: `${hb * 100}%`, background: C.mag, opacity: 0.9}} />
                  </span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export {C};
