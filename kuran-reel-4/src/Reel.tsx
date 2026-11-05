// Kur'an riječ po riječ, reel #4: one word (رَبِّ) recognised in three surahs. No voiceover.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {clamp, E, mix, p, rnd, useT} from './anim';

export const DURATION = 46;

// scene windows [in, out]
const S = {
  hook: [0, 4.0],
  word: [4.4, 9.4],
  three: [9.8, 24.4],
  message: [24.8, 30.2],
  tap: [30.6, 37.2],
  end: [37.6, DURATION + 1],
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
type Part = {t: string; c: string; hl?: boolean};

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

// ---------------- 1. hook ----------------
const Hook: React.FC = () => {
  const [, out] = S.hook;
  return (
    <>
      <Fade tin={-0.6} tout={out} y={660}>
        <Words text="Ovu riječ izgovaraš" tin={-0.6} size={96} />
      </Fade>
      <Fade tin={1.0} tout={out} y={800}>
        <Words text="*više puta dnevno.*" tin={1.0} size={132} weight={700} />
      </Fade>
      <Fade tin={2.2} tout={out} y={1060}>
        <Rule w={360} />
      </Fade>
    </>
  );
};

// ---------------- 2. the word ----------------
const TheWord: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.word;
  const glow = 0.5 + 0.5 * Math.sin((t - tin) * 2.4);
  return (
    <>
      <Fade tin={tin} tout={out} y={380}>
        <Label>Jedna riječ</Label>
      </Fade>
      <Fade tin={tin + 0.2} tout={out} y={470} dur={1.2}>
        <div style={{fontFamily: F.ar, fontSize: 300, lineHeight: 1.45, direction: 'rtl', color: G.imenica, textShadow: `0 0 ${40 + glow * 30}px ${G.imenica}40`}}>رَبِّ</div>
      </Fade>
      <Fade tin={tin + 1.3} tout={out} y={1090}>
        <div style={{display: 'inline-block', background: C.paper, borderRadius: 26, border: `2px solid ${G.imenica}40`, boxShadow: C.shadow, padding: '24px 56px'}}>
          <div style={{fontFamily: F.sans, fontSize: 60, fontWeight: 700, color: G.imenica}}>Gospodar</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 8}}>
            <div style={{width: 14, height: 14, borderRadius: 7, background: G.imenica}} />
            <div style={{fontFamily: F.sans, fontSize: 24, fontWeight: 600, color: C.muted}}>imenica</div>
          </div>
        </div>
      </Fade>
    </>
  );
};

// ---------------- 3. three surahs, same word ----------------
// colours and links exactly as the app shows El-Fatiha 2, El-Felek 1, En-Nas 1
type Card = {ctx: string; ar: Part[][]; bs: {parts: Part[]; dots?: string[]; hl?: boolean}[]};
const CARDS: Card[] = [
  {
    ctx: 'Sura El-Fatiha · 2. ajet',
    ar: [[{t: 'ٱلْ', c: G.clan}, {t: 'حَمْدُ', c: G.imenica}], [{t: 'لِلَّهِ', c: G.vlastita}], [{t: 'رَبِّ', c: G.imenica, hl: true}], [{t: 'ٱلْ', c: G.clan}, {t: 'عَٰلَمِينَ', c: G.imenica}]],
    bs: [
      {parts: [{t: 'Svaka', c: G.clan}]},
      {parts: [{t: 'hvala', c: G.imenica}]},
      {parts: [{t: 'neka je', c: '#000000'}]},
      {parts: [{t: 'Allahu,', c: C.ink}], dots: [G.prijedlog, G.vlastita]},
      {parts: [{t: 'Gospodaru', c: G.imenica}], hl: true},
      {parts: [{t: 'svjetova.', c: G.imenica}]},
    ],
  },
  {
    ctx: 'Sura El-Felek · 1. ajet',
    ar: [[{t: 'قُلۡ', c: G.glagol}], [{t: 'أَعُوذُ', c: G.glagol}], [{t: 'بِ', c: G.prijedlog}, {t: 'رَبِّ', c: G.imenica, hl: true}], [{t: 'ٱلۡ', c: G.clan}, {t: 'فَلَقِ', c: G.imenica}]],
    bs: [
      {parts: [{t: 'Reci: "Utječem se', c: G.glagol}]},
      {parts: [{t: 'Gospodaru', c: C.ink}], dots: [G.prijedlog, G.imenica], hl: true},
      {parts: [{t: 'svitanja,', c: G.imenica}]},
    ],
  },
  {
    ctx: 'Sura En-Nas · 1. ajet',
    ar: [[{t: 'قُلۡ', c: G.glagol}], [{t: 'أَعُوذُ', c: G.glagol}], [{t: 'بِ', c: G.prijedlog}, {t: 'رَبِّ', c: G.imenica, hl: true}], [{t: 'ٱل', c: G.clan}, {t: 'نَّاسِ', c: G.imenica}]],
    bs: [
      {parts: [{t: 'Reci: "Utječem se', c: G.glagol}]},
      {parts: [{t: 'Gospodaru', c: C.ink}], dots: [G.prijedlog, G.imenica], hl: true},
      {parts: [{t: 'ljudi,', c: G.imenica}]},
    ],
  },
];

const AyahCard: React.FC<{c: Card; tin: number; tout: number; y: number}> = ({c, tin, tout, y}) => {
  const {t} = useT();
  const h = p(t, tin + 1.0, 0.6, E.outCubic);
  return (
    <Fade tin={tin} tout={tout} x={90} w={900} y={y} rise={30} dur={0.9} center={false}>
      <div style={{background: C.paper, borderRadius: 28, boxShadow: C.shadow, border: `1.5px solid ${C.line}`, padding: '26px 34px 30px', textAlign: 'center'}}>
        <Label size={20}>{c.ctx}</Label>
        <div style={{fontFamily: F.ar, fontSize: 72, lineHeight: 1.75, direction: 'rtl', marginTop: 4}}>
          {c.ar.map((w, i) => {
            const isHl = w.some((pt) => pt.hl);
            return (
              <span key={i} style={{display: 'inline-block', margin: '0 12px', padding: '0 10px', borderRadius: 14, background: isHl ? `rgba(255,232,140,${0.85 * h})` : undefined, opacity: isHl ? 1 : 1 - 0.55 * h}}>
                {w.map((pt, k) => (
                  <span key={k} style={{color: pt.c}}>
                    {pt.t}
                  </span>
                ))}
              </span>
            );
          })}
        </div>
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 600, lineHeight: 1.6}}>
          {c.bs.map((b, i) => (
            <span key={i} style={{display: 'inline-block', marginRight: '0.3em', padding: '0 6px', borderRadius: 8, background: b.hl ? `rgba(160,155,150,${0.35 * h})` : undefined, opacity: b.hl ? 1 : 1 - 0.55 * h}}>
              <Bs parts={b.parts} dots={b.dots} size={32} />
            </span>
          ))}
        </div>
      </div>
    </Fade>
  );
};

const Three: React.FC = () => {
  const [tin, out] = S.three;
  return (
    <>
      <Fade tin={tin} tout={out} y={290}>
        <Words text="*Tri sure,* ista riječ." tin={tin} size={84} />
      </Fade>
      {CARDS.map((c, i) => (
        <AyahCard key={i} c={c} tin={tin + 0.5 + i * 3.3} tout={out + i * 0.05} y={430 + i * 345} />
      ))}
      <Fade tin={tin + 11.2} tout={out} y={1480} rise={16}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '18px 36px', borderRadius: 999, background: C.paper, boxShadow: C.shadow, border: `2px solid ${G.imenica}40`}}>
          <span style={{fontFamily: F.ar, fontSize: 54, color: G.imenica, lineHeight: 1}}>رَبِّ</span>
          <span style={{fontFamily: F.sans, fontSize: 30, color: C.muted}}>=</span>
          <span style={{fontFamily: F.sans, fontSize: 36, fontWeight: 700, color: G.imenica}}>Gospodar</span>
        </div>
      </Fade>
    </>
  );
};

// ---------------- 4. the point ----------------
const Message: React.FC = () => {
  const [tin, out] = S.message;
  return (
    <>
      <Fade tin={tin} tout={out} y={640}>
        <Words text="Nauči jednu riječ…" tin={tin} size={88} italic weight={500} color={C.muted} />
      </Fade>
      <Fade tin={tin + 1.2} tout={out} y={780}>
        <Words text="*prepoznaj je svuda.*" tin={tin + 1.2} size={124} weight={700} />
      </Fade>
      <Fade tin={tin + 2.4} tout={out} y={1020}>
        <Rule w={360} />
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 500, color: C.muted, marginTop: 30, lineHeight: 1.5}}>
          Što više riječi poznaješ,
          <br />
          to više razumiješ dok učiš.
        </div>
      </Fade>
    </>
  );
};

// ---------------- 5. tap it in the app ----------------
const SHOT_W = 520;
const SHOT_K = SHOT_W / 1200;
const Tap: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.tap;
  const tTap = tin + 2.2;
  const px = 270 + 14;
  const py = 560 + 14;
  // رَبِّ in El-Felek 1 sits at css (241, 229) in the 400 px viewport → ×3 screenshot px
  const wx = px + 241 * 3 * SHOT_K;
  const wy = py + 229 * 3 * SHOT_K;
  const tapped = p(t, tTap + 0.1, 0.35, E.outCubic);
  const rip = clamp((t - tTap) / 0.9);
  return (
    <>
      <Fade tin={tin} tout={out} y={300}>
        <Words text="*Dodirni* je u aplikaciji" tin={tin} size={88} />
      </Fade>
      <Fade tin={tin + 0.4} tout={out} y={415}>
        <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 500, color: C.muted}}>i vidi gdje je u prijevodu</div>
      </Fade>
      <Fade tin={tin + 0.3} tout={out} y={560} x={270} w={540} rise={60} center={false}>
        <Phone x={0} y={0} w={548} h={1000}>
          <Img src={staticFile('shots/sura113.png')} style={{position: 'absolute', left: 0, top: 0, width: SHOT_W}} />
          <Img src={staticFile('shots/sura113_tap.png')} style={{position: 'absolute', left: 0, top: 0, width: SHOT_W, opacity: tapped}} />
        </Phone>
      </Fade>
      {rip > 0 && rip < 1 && t < out ? (
        <>
          <div style={{position: 'absolute', left: wx - 60 * rip - 10, top: wy - 60 * rip - 10, width: 120 * rip + 20, height: 120 * rip + 20, borderRadius: 999, border: `4px solid ${C.gold}`, opacity: 1 - rip}} />
          <div style={{position: 'absolute', left: wx - 22, top: wy - 22, width: 44, height: 44, borderRadius: 22, background: 'rgba(184,145,46,0.35)', opacity: 1 - rip}} />
        </>
      ) : null}
      <Fade tin={tTap + 0.6} tout={out} y={1600} rise={16}>
        <Label color={C.muted} size={24}>
          Sura El-Felek · 1. ajet
        </Label>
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
    <TheWord />
    <Three />
    <Message />
    <Tap />
    <EndCard tin={S.end[0]} />
  </AbsoluteFill>
);

export {Background, Rule, Label};
