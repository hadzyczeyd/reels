// Kur'an riječ po riječ: a calm, text-only ad (no voiceover). Every timing is in seconds below.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {clamp, E, mix, p, rnd, useT} from './anim';

export const DURATION = 43.5;

// scene windows [in, out]
const S = {
  hook: [0, 4.0],
  word: [4.4, 14.4],
  legend: [14.8, 20.6],
  tap: [21.0, 27.6],
  play: [28.0, 33.6],
  feat: [34.0, 37.8],
  end: [38.2, DURATION + 1],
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

// ---------------- 1. hook ----------------
const Hook: React.FC = () => {
  const [, out] = S.hook;
  return (
    <>
      <Fade tin={-0.6} tout={out} y={600}>
        <Words text="Učiš Kur'an…" tin={-0.6} size={92} italic weight={500} color={C.muted} />
      </Fade>
      <Fade tin={0.9} tout={out} y={740}>
        <Words text="ali znaš li šta znači" tin={0.9} size={92} />
      </Fade>
      <Fade tin={1.9} tout={out} y={880}>
        <Words text="*svaka riječ?*" tin={1.9} size={150} weight={700} />
      </Fade>
      <Fade tin={2.6} tout={out} y={1110}>
        <Rule w={360} />
      </Fade>
    </>
  );
};

// ---------------- 2. one ayah, word by word ----------------
// Sura El-Ihlas 1: colours and meanings exactly as the app shows them
const AYAH = [
  {ar: 'قُلۡ', bs: 'Reci', role: 'glagol', c: G.glagol, x: 850},
  {ar: 'هُوَ', bs: 'On', role: 'lična zamjenica', c: G.zamjenica, x: 640},
  {ar: 'ٱللَّهُ', bs: 'Allah', role: 'vlastita imenica', c: G.vlastita, x: 420},
  {ar: 'أَحَدٌ', bs: 'Jedan', role: 'imenica', c: G.imenica, x: 200},
];

const WordByWord: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.word;
  const tColor = (i: number) => tin + 1.6 + i * 1.25;
  const tLine = tin + 1.6 + 4 * 1.25 + 0.3;
  if (t < tin - 0.1 || t > out + 0.8) return null;
  const e = p(t, out, 0.6, E.inOut);
  return (
    <AbsoluteFill style={{opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 8}px)` : undefined}}>
      <Fade tin={tin} y={330}>
        <Label>Sura El-Ihlas · 1. ajet</Label>
      </Fade>
      <Fade tin={tin + 0.2} y={395}>
        <Words text="Pogledaj ga *riječ po riječ.*" tin={tin + 0.2} size={70} />
      </Fade>
      {AYAH.map((w, i) => {
        const a = p(t, tin + 0.5 + (3 - i) * 0.08, 1.0, E.outCubic);
        const c = p(t, tColor(i), 0.6, E.outCubic);
        const card = p(t, tColor(i) + 0.15, 0.8, E.outCubic);
        const glow = clamp(1 - Math.abs(t - tColor(i) - 0.3) / 0.6);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: w.x - 140, top: 560, width: 280, textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${1 + glow * 0.06})`, filter: a < 0.98 ? `blur(${(1 - a) * 10}px)` : undefined}}>
              <div style={{fontFamily: F.ar, fontSize: 150, lineHeight: 1.5, direction: 'rtl', color: c > 0 ? mixColor(C.ink, w.c, c) : C.ink, textShadow: glow > 0 ? `0 0 ${30 * glow}px ${w.c}55` : undefined}}>{w.ar}</div>
            </div>
            {/* connector */}
            <div style={{position: 'absolute', left: w.x - 1, top: 860, width: 2, height: 70 * card, background: w.c, opacity: 0.5 * card}} />
            {/* meaning card */}
            <div style={{position: 'absolute', left: w.x - 105, top: 945, width: 210, opacity: card, transform: `translateY(${(1 - card) * 26}px)`}}>
              <div style={{background: C.paper, borderRadius: 22, border: `2px solid ${w.c}40`, boxShadow: C.shadow, padding: '20px 10px 18px', textAlign: 'center'}}>
                <div style={{fontFamily: F.sans, fontSize: 40, fontWeight: 700, color: w.c}}>{w.bs}</div>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8}}>
                  <div style={{width: 12, height: 12, borderRadius: 6, background: w.c, flexShrink: 0}} />
                  <div style={{fontFamily: F.sans, fontSize: 19, fontWeight: 600, color: C.muted, whiteSpace: 'nowrap'}}>{w.role}</div>
                </div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
      {/* the full translation of meaning, coloured like in the app */}
      <Fade tin={tLine} y={1205}>
        <Rule w={420} />
        <div style={{fontFamily: F.sans, fontSize: 54, fontWeight: 600, marginTop: 34, letterSpacing: '-0.01em'}}>
          <span style={{color: G.glagol}}>Reci: </span>
          <span style={{color: G.zamjenica}}>"On </span>
          <span style={{color: C.ink}}>je </span>
          <span style={{color: G.vlastita}}>Allah- </span>
          <span style={{color: G.imenica}}>Jedan!"</span>
        </div>
        <div style={{fontFamily: F.sans, fontSize: 24, fontWeight: 500, color: C.muted, marginTop: 22}}>Prijevod značenja: mr. Muhamed Mehanović</div>
      </Fade>
    </AbsoluteFill>
  );
};

const mixColor = (a: string, b: string, x: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = h(a);
  const B = h(b);
  return '#' + A.map((v, i) => Math.round(mix(v, B[i], clamp(x))).toString(16).padStart(2, '0')).join('');
};

// ---------------- 3. colour legend ----------------
const LEGEND = [
  {l: 'glagol', c: G.glagol, ar: 'قُلۡ'},
  {l: 'imenica', c: G.imenica, ar: 'أَحَدٌ'},
  {l: 'vlastita imenica', c: G.vlastita, ar: 'ٱللَّهُ'},
  {l: 'pridjev', c: G.pridjev, ar: 'ٱلرَّحِيمِ'},
  {l: 'lična zamjenica', c: G.zamjenica, ar: 'هُوَ'},
  {l: 'prijedlog', c: G.prijedlog, ar: 'بِ'},
  {l: 'veznik', c: G.veznik, ar: 'وَ'},
  {l: 'negacija', c: G.negacija, ar: 'لَمۡ'},
];

const Legend: React.FC = () => {
  const [tin, out] = S.legend;
  return (
    <>
      <Fade tin={tin} tout={out} y={300}>
        <Words text="Svaka boja otkriva / *ulogu riječi*" tin={tin} size={84} />
      </Fade>
      {LEGEND.map((r, i) => (
        <Fade key={r.l} tin={tin + 0.7 + i * 0.22} tout={out + i * 0.03} x={150} w={780} y={560 + i * 112} rise={20} dur={0.7} center={false}>
          <div style={{display: 'flex', alignItems: 'center', height: 96, padding: '0 34px', borderRadius: 22, background: C.paper, boxShadow: C.shadow, borderLeft: `6px solid ${r.c}`}}>
            <div style={{width: 18, height: 18, borderRadius: 9, background: r.c}} />
            <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 600, color: C.ink, marginLeft: 20}}>{r.l}</div>
            <div style={{marginLeft: 'auto', fontFamily: F.ar, fontSize: 60, color: r.c, direction: 'rtl', lineHeight: 1}}>{r.ar}</div>
          </div>
        </Fade>
      ))}
      <Fade tin={tin + 2.8} tout={out} y={1480}>
        <div style={{fontFamily: F.sans, fontSize: 28, fontWeight: 500, color: C.muted}}>…i još 8 boja u legendi aplikacije</div>
      </Fade>
    </>
  );
};

// ---------------- 4. tap a word: hear it, see its meaning ----------------
const SHOT_W = 520;
const SHOT_K = SHOT_W / 1200; // screenshot px → reel px
const Tap: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.tap;
  const tTap = tin + 2.4;
  const px = 270 + 14;
  const py = 560 + 14;
  // the tapped word (ٱللَّهُ, ayah 1) sits at css (245, 378) in a 400 px viewport → ×3 screenshot px
  const wx = px + 245 * 3 * SHOT_K;
  const wy = py + 378 * 3 * SHOT_K;
  const tapped = p(t, tTap + 0.1, 0.35, E.outCubic);
  const rip = clamp((t - tTap) / 0.9);
  const wave = t > tTap + 0.2 && t < out;
  return (
    <>
      <Fade tin={tin} tout={out} y={300}>
        <Words text="*Dodirni* riječ" tin={tin} size={96} />
      </Fade>
      <Fade tin={tin + 0.4} tout={out} y={420}>
        <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 500, color: C.muted}}>čuj njen izgovor i vidi je u prijevodu</div>
      </Fade>
      <Fade tin={tin + 0.3} tout={out} y={560} x={270} w={540} rise={60} center={false}>
        <Phone x={0} y={0} w={548} h={1000}>
          <Img src={staticFile('shots/sura112.png')} style={{position: 'absolute', left: 0, top: 0, width: SHOT_W}} />
          <Img src={staticFile('shots/sura112_tap.png')} style={{position: 'absolute', left: 0, top: 0, width: SHOT_W, opacity: tapped}} />
        </Phone>
      </Fade>
      {/* finger tap ripple */}
      {rip > 0 && rip < 1 && t < out ? (
        <>
          <div style={{position: 'absolute', left: wx - 60 * rip - 10, top: wy - 60 * rip - 10, width: 120 * rip + 20, height: 120 * rip + 20, borderRadius: 999, border: `4px solid ${C.gold}`, opacity: 1 - rip}} />
          <div style={{position: 'absolute', left: wx - 22, top: wy - 22, width: 44, height: 44, borderRadius: 22, background: 'rgba(184,145,46,0.35)', opacity: 1 - rip}} />
        </>
      ) : null}
      {/* speaker + sound waves */}
      {wave ? (
        <Fade tin={tTap + 0.2} tout={out} x={826} y={wy - 70} w={180} rise={10} dur={0.5} center={false}>
          <svg width={150} height={140} viewBox="0 0 150 140">
            <path d="M20 52 H44 L74 26 V114 L44 88 H20 Z" fill={C.gold} />
            {[0, 1, 2].map((i) => {
              const k = ((t - tTap) * 1.6 + i / 3) % 1;
              return <path key={i} d={`M${88 + i * 14} ${40 - i * 10} Q${112 + i * 18} 70 ${88 + i * 14} ${100 + i * 10}`} fill="none" stroke={C.gold} strokeWidth="6" strokeLinecap="round" opacity={0.25 + 0.75 * (1 - k)} />;
            })}
          </svg>
        </Fade>
      ) : null}
      <Fade tin={tTap + 0.6} tout={out} y={1600} rise={16}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '18px 30px', borderRadius: 999, background: C.paper, boxShadow: C.shadow, border: `2px solid ${G.vlastita}40`}}>
          <span style={{fontFamily: F.ar, fontSize: 52, color: G.vlastita, lineHeight: 1}}>ٱللَّهُ</span>
          <span style={{fontFamily: F.sans, fontSize: 30, color: C.muted}}>=</span>
          <span style={{fontFamily: F.sans, fontSize: 36, fontWeight: 700, color: G.vlastita}}>Allah</span>
        </div>
      </Fade>
    </>
  );
};

// ---------------- 5. listen to the whole ayah ----------------
const Play: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.play;
  const scroll = p(t, tin + 1.0, 4.2, E.inOutSoft);
  const pulse = 1 + 0.06 * Math.sin((t - tin) * 6);
  return (
    <>
      <Fade tin={tin} tout={out} y={300}>
        <Words text="Preslušaj *cijeli ajet*" tin={tin} size={92} />
      </Fade>
      <Fade tin={tin + 0.4} tout={out} y={420}>
        <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 500, color: C.muted}}>i prati tekst dok slušaš učenje</div>
      </Fade>
      <Fade tin={tin + 0.3} tout={out} y={560} x={270} w={540} rise={60} center={false}>
        <Phone x={0} y={0} w={548} h={1000}>
          <Img src={staticFile('shots/sura1_full.png')} style={{position: 'absolute', left: 0, top: -scroll * 1500, width: SHOT_W}} />
        </Phone>
      </Fade>
      <Fade tin={tin + 0.8} tout={out} x={110} y={1180} w={200} center={false}>
        <div style={{width: 150, height: 150, borderRadius: 75, background: C.paper, border: `3px solid ${C.gold}`, boxShadow: C.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pulse})`}}>
          <svg width={60} height={60} viewBox="0 0 24 24">
            <path d="M8 5.5 L19 12 L8 18.5 Z" fill={C.gold} />
          </svg>
        </div>
      </Fade>
      <Fade tin={tin + 1.0} tout={out} y={1600} rise={16}>
        <Label color={C.muted} size={24}>
          El-Fatiha · 7 ajeta
        </Label>
      </Fade>
    </>
  );
};

// ---------------- 6. what you get ----------------
const FEATS = [
  ['Originalni arapski tekst', 's većim razmakom između riječi'],
  ['Bosanski prijevod značenja', 'mr. Muhamed Mehanović, bez izmjena'],
  ['Izgovor svake riječi', 'na jedan dodir'],
  ['Sure i džuzevi', 'pregledno, na telefonu i računaru'],
];
const Feats: React.FC = () => {
  const [tin, out] = S.feat;
  return (
    <>
      <Fade tin={tin} tout={out} y={330}>
        <Words text="Sve na *jednom mjestu*" tin={tin} size={88} />
      </Fade>
      {FEATS.map(([a, b], i) => (
        <Fade key={a} tin={tin + 0.5 + i * 0.3} tout={out + i * 0.04} x={130} w={820} y={560 + i * 190} rise={20} dur={0.7} center={false}>
          <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '30px 34px', borderRadius: 26, background: C.paper, boxShadow: C.shadow}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: C.goldSoft, border: `2px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <svg width={34} height={34} viewBox="0 0 24 24">
                <path d="M5.5 12.5 L10 17 L18.5 7.5" fill="none" stroke={C.goldDeep} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div style={{fontFamily: F.sans, fontSize: 36, fontWeight: 700, color: C.ink}}>{a}</div>
              <div style={{fontFamily: F.sans, fontSize: 26, fontWeight: 500, color: C.muted, marginTop: 6}}>{b}</div>
            </div>
          </div>
        </Fade>
      ))}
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
    <WordByWord />
    <Legend />
    <Tap />
    <Play />
    <Feats />
    <EndCard tin={S.end[0]} />
  </AbsoluteFill>
);

export {Background, AYAH, Rule, Label};
