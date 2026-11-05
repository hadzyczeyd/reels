// Kur'an riječ po riječ, reel #3: a 4-round quiz (guess the word type), revealed with the app's colours. No voiceover.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {clamp, E, mix, p, rnd, useT} from './anim';

export const DURATION = 47;

// scene windows [in, out]; each quiz round lasts 7.2 s
const S = {
  hook: [0, 4.0],
  rounds: [4.4, 33.2],
  score: [33.6, 38.4],
  end: [38.8, DURATION + 1],
} as const;

// ---------------- building blocks ----------------

/** soft fade: rises a little, un-blurs in, blurs out */
export const Fade: React.FC<{tin: number; tout?: number; x?: number; y?: number; w?: number; rise?: number; dur?: number; children: React.ReactNode; style?: React.CSSProperties; center?: boolean}> = ({
  tin,
  tout,
  x = 0,
  y,
  w = 1080,
  rise = 30,
  dur = 0.9,
  children,
  style,
  center = true,
}) => {
  const {t} = useT();
  if (t < tin - 0.02 || (tout != null && t > tout + 0.8)) return null;
  const a = p(t, tin, dur, E.outCubic);
  const e = tout == null ? 0 : p(t, tout, 0.6, E.inOut);
  const bl = (1 - a) * 10 + e * 8;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        textAlign: center ? 'center' : undefined,
        opacity: a * (1 - e),
        transform: `translateY(${(1 - a) * rise - e * 16}px)`,
        filter: bl > 0.1 ? `blur(${bl}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** serif headline that reveals word by word */
const Words: React.FC<{text: string; tin: number; tout?: number; size: number; color?: string; accent?: string; italic?: boolean; weight?: number; gap?: number}> = ({
  text,
  tin,
  tout,
  size,
  color = C.ink,
  accent = C.gold,
  italic,
  weight = 600,
  gap = 0.12,
}) => {
  const {t} = useT();
  const e = tout == null ? 0 : p(t, tout, 0.6, E.inOut);
  let inHi = false;
  return (
    <div style={{fontFamily: F.serif, fontSize: size, fontWeight: weight, lineHeight: 1.08, letterSpacing: '-0.01em', opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 8}px)` : undefined}}>
      {text.split(' ').map((raw, i) => {
        if (raw === '/') return <br key={i} />;
        const starts = raw.startsWith('*');
        if (starts) inHi = true;
        const hi = inHi;
        if (raw.replace(/[.,?!…]+$/, '').endsWith('*')) inHi = false;
        const a = p(t, tin + i * gap, 0.9, E.outCubic);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.24em',
              opacity: a,
              transform: `translateY(${(1 - a) * 24}px)`,
              filter: a < 0.98 ? `blur(${(1 - a) * 8}px)` : undefined,
              color: hi ? accent : color,
              fontStyle: italic || hi ? 'italic' : 'normal',
            }}
          >
            {raw.replace(/\*/g, '')}
          </span>
        );
      })}
    </div>
  );
};

const Label: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.gold, size = 26}) => (
  <div style={{fontFamily: F.sans, fontSize: size, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color}}>{children}</div>
);

/** gold rule with a small diamond in the middle */
const Rule: React.FC<{w: number; a?: number}> = ({w, a = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: a}}>
    <div style={{width: (w / 2) * a, height: 2, background: `linear-gradient(90deg, rgba(184,145,46,0), ${C.gold})`}} />
    <div style={{width: 12, height: 12, background: C.gold, transform: 'rotate(45deg)'}} />
    <div style={{width: (w / 2) * a, height: 2, background: `linear-gradient(90deg, ${C.gold}, rgba(184,145,46,0))`}} />
  </div>
);

/** 8-point star tile used for the faint background pattern */
const STAR = 'M50 8 L61 28 L84 22 L78 45 L98 56 L78 67 L84 90 L61 84 L50 104 L39 84 L16 90 L22 67 L2 56 L22 45 L16 22 L39 28 Z';

const Background: React.FC = () => {
  const {t} = useT();
  const drift = t * 6;
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, rgba(255,253,246,1) 0%, rgba(246,244,239,0) 60%), radial-gradient(ellipse at 50% 110%, rgba(184,145,46,0.10) 0%, rgba(184,145,46,0) 55%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.07}}>
        <defs>
          <pattern id="stars" width="112" height="112" patternUnits="userSpaceOnUse" patternTransform={`translate(${drift % 112} ${(drift * 0.6) % 112})`}>
            <path d={STAR} fill="none" stroke={C.gold} strokeWidth="2" transform="translate(6 0)" />
            <circle cx="56" cy="56" r="6" fill="none" stroke={C.gold} strokeWidth="2" />
          </pattern>
          <radialGradient id="fadeMask" cx="50%" cy="50%" r="60%">
            <stop offset="35%" stopColor="#000" />
            <stop offset="100%" stopColor="#fff" />
          </radialGradient>
          <mask id="m">
            <rect width="1080" height="1920" fill="url(#fadeMask)" />
          </mask>
        </defs>
        <rect width="1080" height="1920" fill="url(#stars)" mask="url(#m)" />
      </svg>
      {/* mushaf-style double gold frame */}
      <div style={{position: 'absolute', inset: 34, border: `2px solid ${C.line}`, borderRadius: 28}} />
      <div style={{position: 'absolute', inset: 46, border: `1px solid rgba(184,145,46,0.22)`, borderRadius: 20}} />
      {[
        [34, 34],
        [1046, 34],
        [34, 1886],
        [1046, 1886],
      ].map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, background: C.bg, border: `2px solid ${C.gold}`, transform: 'rotate(45deg)'}} />
      ))}
      {/* floating dust */}
      {Array.from({length: 22}).map((_, i) => {
        const x = 80 + rnd(i) * 920;
        const y = (rnd(i + 30) * 1920 - t * (10 + rnd(i + 3) * 10) + 3840) % 1920;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 5, height: 5, borderRadius: 3, background: C.gold, opacity: 0.18 + 0.2 * Math.abs(Math.sin(t + i))}} />;
      })}
    </AbsoluteFill>
  );
};

/** phone frame around a real screenshot (1200 px wide, phone viewport 400 css px) */
const Phone: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({x, y, w, h, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 64, background: '#1E1C19', padding: 14, boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(60,40,10,0.28), 0 8px 20px rgba(60,40,10,0.15)'}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: C.bg}}>{children}</div>
  </div>
);

// ---------------- shared bits ----------------
type Part = {t: string; c: string};

/** Bosnian word(s); multi-part words are ink with the app's coloured dots underneath */
const Bs: React.FC<{parts: Part[]; dots?: string[]; size: number}> = ({parts, dots, size}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: '0.25em'}}>
    {parts.map((pt, i) => (
      <span key={i} style={{color: pt.c, position: 'relative', lineHeight: 1.15}}>
        {pt.t}
        {dots && i === 0 ? (
          <span style={{position: 'absolute', left: '50%', bottom: -size * 0.22, transform: 'translateX(-50%)', display: 'flex', gap: size * 0.1}}>
            {dots.map((d, k) => (
              <span key={k} style={{width: size * 0.16, height: size * 0.16, borderRadius: size, background: d}} />
            ))}
          </span>
        ) : null}
      </span>
    ))}
  </span>
);

const mixColor = (a: string, b: string, x: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = h(a);
  const B = h(b);
  return '#' + A.map((v, i) => Math.round(mix(v, B[i], clamp(x))).toString(16).padStart(2, '0')).join('');
};

// ---------------- 1. hook ----------------
const Hook: React.FC = () => {
  const [, out] = S.hook;
  return (
    <>
      <Fade tin={-0.6} tout={out} y={560}>
        <Label>Kviz · 4 runde</Label>
      </Fade>
      <Fade tin={-0.5} tout={out} y={650}>
        <Words text="Glagol ili imenica?" tin={-0.5} size={104} />
      </Fade>
      <Fade tin={1.2} tout={out} y={820}>
        <Words text="*Pogodi* prije nego / otkrijemo." tin={1.2} size={92} italic weight={500} color={C.muted} />
      </Fade>
      <Fade tin={2.4} tout={out} y={1100}>
        <Rule w={360} />
      </Fade>
    </>
  );
};

// ---------------- 2. quiz rounds ----------------
// every word, role and meaning exactly as the app shows it
type Round = {ar: string; ctx: string; opts: string[]; ok: number; c: string; meaning: React.ReactNode; note: string};
const ROUNDS: Round[] = [
  {ar: 'قُلۡ', ctx: 'Sura El-Ihlas · 1. ajet', opts: ['glagol', 'imenica', 'prijedlog'], ok: 0, c: G.glagol, meaning: <Bs parts={[{t: 'Reci', c: G.glagol}]} size={58} />, note: 'zapovijed: Reci!'},
  {ar: 'هُوَ', ctx: 'Sura El-Ihlas · 1. ajet', opts: ['imenica', 'lična zamjenica', 'veznik'], ok: 1, c: G.zamjenica, meaning: <Bs parts={[{t: 'On', c: G.zamjenica}]} size={58} />, note: 'zamjenjuje imenicu'},
  {ar: 'رَبِّ', ctx: 'Sura El-Fatiha · 2. ajet', opts: ['glagol', 'pridjev', 'imenica'], ok: 2, c: G.imenica, meaning: <Bs parts={[{t: 'Gospodaru', c: G.imenica}]} size={58} />, note: 'Gospodaru svjetova'},
  {
    ar: 'لَمۡ',
    ctx: 'Sura El-Ihlas · 3. ajet',
    opts: ['negacija', 'prijedlog', 'upitna čestica'],
    ok: 0,
    c: G.negacija,
    meaning: <Bs parts={[{t: 'Nije', c: C.ink}, {t: 'rodio', c: G.glagol}]} dots={[G.negacija, G.glagol]} size={58} />,
    note: 'negira glagol iza sebe',
  },
];

const RoundScene: React.FC<{r: Round; n: number; tin: number; out: number}> = ({r, n, tin, out}) => {
  const {t} = useT();
  if (t < tin - 0.1 || t > out + 0.8) return null;
  const tCount = tin + 1.0;
  const tReveal = tin + 4.0;
  const e = p(t, out, 0.6, E.inOut);
  const rev = p(t, tReveal, 0.6, E.outCubic);
  const left = clamp(1 - (t - tCount) / 3);
  const num = Math.max(1, Math.ceil(3 - (t - tCount)));
  const glow = clamp(1 - Math.abs(t - tReveal - 0.25) / 0.5);
  const counting = t >= tCount && t < tReveal;
  return (
    <AbsoluteFill style={{opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 8}px)` : undefined}}>
      <Fade tin={tin} y={300}>
        <Label>
          Runda {n} / 4 · {r.ctx}
        </Label>
      </Fade>
      <Fade tin={tin + 0.15} y={360}>
        <Words text="Koja je ovo *vrsta riječi?*" tin={tin + 0.15} size={66} />
      </Fade>
      {/* the word */}
      <Fade tin={tin + 0.3} y={470} dur={1.0}>
        <div style={{fontFamily: F.ar, fontSize: 230, lineHeight: 1.45, direction: 'rtl', color: mixColor(C.ink, r.c, rev), transform: `scale(${1 + glow * 0.08})`, textShadow: glow > 0 ? `0 0 ${50 * glow}px ${r.c}66` : undefined}}>{r.ar}</div>
      </Fade>
      {/* countdown ring, then the meaning in its place */}
      {counting || t < tCount ? (
        <Fade tin={tin + 0.8} y={875} dur={0.5}>
          <div style={{position: 'relative', width: 120, height: 120, margin: '0 auto'}}>
            <svg width={120} height={120} viewBox="0 0 120 120" style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)'}}>
              <circle cx="60" cy="60" r="52" fill={C.paper} stroke={C.goldSoft} strokeWidth="8" />
              <circle cx="60" cy="60" r="52" fill="none" stroke={C.gold} strokeWidth="8" strokeLinecap="round" strokeDasharray={2 * Math.PI * 52} strokeDashoffset={2 * Math.PI * 52 * (1 - (counting ? left : 1))} />
            </svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontSize: 60, fontWeight: 700, color: C.goldDeep}}>{counting ? num : 3}</div>
          </div>
        </Fade>
      ) : (
        <Fade tin={tReveal + 0.1} y={880} dur={0.7}>
          <div style={{fontFamily: F.sans, fontSize: 58, fontWeight: 700}}>= {r.meaning}</div>
          <div style={{fontFamily: F.sans, fontSize: 24, fontWeight: 500, color: C.muted, marginTop: 22}}>{r.note}</div>
        </Fade>
      )}
      {/* options */}
      {r.opts.map((o, i) => {
        const ok = i === r.ok;
        return (
          <Fade key={o} tin={tin + 0.6 + i * 0.15} x={160} w={760} y={1095 + i * 140} rise={20} dur={0.7} center={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                height: 112,
                padding: '0 30px',
                borderRadius: 24,
                background: ok ? mixColor('#FFFDF8', '#FFFFFF', rev) : C.paper,
                boxShadow: C.shadow,
                border: `3px solid ${ok ? mixColor('#EFE5CC', r.c, rev) : C.goldSoft}`,
                opacity: ok ? 1 : 1 - rev * 0.55,
                transform: `scale(${ok ? 1 + rev * 0.04 : 1 - rev * 0.03})`,
              }}
            >
              <div style={{width: 56, height: 56, borderRadius: 28, background: ok ? mixColor('#EFE5CC', r.c, rev) : C.goldSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontSize: 26, fontWeight: 800, color: ok && rev > 0.5 ? '#fff' : C.goldDeep}}>
                {ok && rev > 0.5 ? '✓' : 'ABC'[i]}
              </div>
              <div style={{fontFamily: F.sans, fontSize: 38, fontWeight: 600, color: ok ? mixColor(C.ink, r.c, rev) : C.ink, marginLeft: 24}}>{o}</div>
              {ok && rev > 0 ? <div style={{marginLeft: 'auto', width: 22, height: 22, borderRadius: 11, background: r.c, opacity: rev}} /> : null}
            </div>
          </Fade>
        );
      })}
    </AbsoluteFill>
  );
};

const Rounds: React.FC = () => (
  <>
    {ROUNDS.map((r, i) => (
      <RoundScene key={i} r={r} n={i + 1} tin={S.rounds[0] + i * 7.2} out={S.rounds[0] + i * 7.2 + 6.6} />
    ))}
  </>
);

// ---------------- 3. score ----------------
const Score: React.FC = () => {
  const [tin, out] = S.score;
  return (
    <>
      <Fade tin={tin} tout={out} y={560}>
        <Words text="Koliko si *pogodio?*" tin={tin} size={104} />
      </Fade>
      <Fade tin={tin + 0.6} tout={out} y={740}>
        <div style={{fontFamily: F.sans, fontSize: 36, fontWeight: 500, color: C.muted}}>Napiši rezultat u komentar</div>
      </Fade>
      <Fade tin={tin + 0.9} tout={out} y={850}>
        <div style={{display: 'inline-flex', gap: 16}}>
          {['0/4', '1/4', '2/4', '3/4', '4/4'].map((s, i) => (
            <div key={s} style={{padding: '18px 26px', borderRadius: 20, background: i === 4 ? C.goldSoft : C.paper, border: `2px solid ${i === 4 ? C.gold : C.line}`, boxShadow: C.shadow, fontFamily: F.sans, fontSize: 34, fontWeight: 700, color: i === 4 ? C.goldDeep : C.ink}}>
              {s}
            </div>
          ))}
        </div>
      </Fade>
      <Fade tin={tin + 1.6} tout={out} y={1040}>
        <Rule w={360} />
        <div style={{fontFamily: F.serif, fontSize: 52, fontStyle: 'italic', fontWeight: 500, color: C.muted, marginTop: 34}}>Boje ti pomažu da prepoznaš svaku.</div>
      </Fade>
    </>
  );
};

// ---------------- 7. end card ----------------
export const EndCard: React.FC<{tin: number}> = ({tin}) => (
  <>
    <Fade tin={tin} y={420} dur={1.2}>
      <div style={{fontFamily: F.ar, fontSize: 92, color: C.gold, direction: 'rtl', lineHeight: 1.6}}>بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>
    </Fade>
    <Fade tin={tin + 0.5} y={700} dur={1.1}>
      <Img src={staticFile('shots/logo.png')} style={{width: 130, height: 130}} />
    </Fade>
    <Fade tin={tin + 0.8} y={870} dur={1.1}>
      <div style={{fontFamily: F.serif, fontSize: 112, fontWeight: 700, lineHeight: 1, color: C.ink}}>
        <span style={{color: C.gold}}>Kur'an</span> riječ po riječ
      </div>
    </Fade>
    <Fade tin={tin + 1.2} y={1040} dur={1.0}>
      <Rule w={460} />
    </Fade>
    <Fade tin={tin + 1.5} y={1110} dur={1.0}>
      <div style={{display: 'inline-block', padding: '24px 46px', borderRadius: 999, background: `linear-gradient(135deg, #CFA544, ${C.gold} 55%, ${C.goldDeep})`, boxShadow: '0 16px 40px rgba(142,108,28,0.35)', fontFamily: F.sans, fontSize: 44, fontWeight: 700, color: '#fff', letterSpacing: '0.01em'}}>kuran-rijecporijec.com</div>
    </Fade>
    <Fade tin={tin + 2.1} y={1290} dur={1.0}>
      <div style={{fontFamily: F.sans, fontSize: 26, fontWeight: 500, color: C.muted, lineHeight: 1.5}}>
        Pomoćni rječnik kur'anskih riječi,
        <br />
        uz tefsir, a ne umjesto njega.
      </div>
    </Fade>
  </>
);

export const Reel: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Hook />
    <Rounds />
    <Score />
    <EndCard tin={S.end[0]} />
  </AbsoluteFill>
);

export {Background, Rule, Label, Bs, mixColor, ROUNDS};
