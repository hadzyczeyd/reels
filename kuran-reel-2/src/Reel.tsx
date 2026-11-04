// Kur'an riječ po riječ, reel #2: El-Fatiha 2 word by word + how to read the colours. No voiceover.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {clamp, E, mix, p, rnd, useT} from './anim';

export const DURATION = 43.5;

// scene windows [in, out]
const S = {
  hook: [0, 4.0],
  ayah: [4.4, 15.4],
  colors: [15.8, 21.6],
  list: [22.0, 28.6],
  known: [29.0, 34.6],
  end: [35.0, DURATION + 1],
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
      <Fade tin={-0.6} tout={out} y={620}>
        <Words text="Učiš je u svakom rekatu…" tin={-0.6} size={84} italic weight={500} color={C.muted} />
      </Fade>
      <Fade tin={1.0} tout={out} y={770}>
        <Words text="Znaš li šta tačno" tin={1.0} size={96} />
      </Fade>
      <Fade tin={1.9} tout={out} y={900}>
        <Words text="*govoriš?*" tin={1.9} size={160} weight={700} />
      </Fade>
      <Fade tin={2.6} tout={out} y={1140}>
        <Rule w={360} />
      </Fade>
    </>
  );
};

// ---------------- 2. El-Fatiha 2, word by word ----------------
// colours and word links exactly as the app shows ayah 1:2
type Part = {t: string; c: string};
const AYAH: {ar: Part[]; bs: Part[]; dots?: string[]; role: string; x: number}[] = [
  {ar: [{t: 'ٱلْ', c: G.clan}, {t: 'حَمْدُ', c: G.imenica}], bs: [{t: 'Svaka', c: G.clan}, {t: 'hvala', c: G.imenica}], role: 'član + imenica', x: 868},
  {ar: [{t: 'لِلَّهِ', c: G.vlastita}], bs: [{t: 'Allahu', c: G.vlastita}], dots: [G.prijedlog, G.vlastita], role: 'prijedlog + vl. imenica', x: 650},
  {ar: [{t: 'رَبِّ', c: G.imenica}], bs: [{t: 'Gospodaru', c: G.imenica}], role: 'imenica', x: 438},
  {ar: [{t: 'ٱلْ', c: G.clan}, {t: 'عَٰلَمِينَ', c: G.imenica}], bs: [{t: 'svjetova', c: G.imenica}], role: 'član + imenica', x: 205},
];

/** Bosnian word(s) with the app's "multi-part" dots underneath */
const Bs: React.FC<{parts: Part[]; dots?: string[]; size: number; col?: boolean}> = ({parts, dots, size, col}) => (
  <span style={{display: 'inline-flex', flexDirection: col ? 'column' : 'row', alignItems: 'center', gap: col ? 0 : '0.25em'}}>
    {parts.map((pt, i) => (
      <span key={i} style={{color: pt.c, position: 'relative', lineHeight: 1.15}}>
        {pt.t}
        {dots && i === parts.length - 1 ? (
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

const AyahWords: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.ayah;
  const tColor = (i: number) => tin + 2.4 + i * 1.3;
  const tLine = tin + 2.4 + 4 * 1.3 + 0.3;
  if (t < tin - 0.1 || t > out + 0.8) return null;
  const e = p(t, out, 0.6, E.inOut);
  return (
    <AbsoluteFill style={{opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 8}px)` : undefined}}>
      <Fade tin={tin} y={330}>
        <Label>Sura El-Fatiha · 2. ajet</Label>
      </Fade>
      <Fade tin={tin + 0.2} y={395}>
        <Words text="Rastavimo ga *riječ po riječ.*" tin={tin + 0.2} size={70} />
      </Fade>
      {AYAH.map((w, i) => {
        const a = p(t, tin + 0.6 + (3 - i) * 0.08, 1.0, E.outCubic);
        const c = p(t, tColor(i), 0.6, E.outCubic);
        const card = p(t, tColor(i) + 0.15, 0.8, E.outCubic);
        const glow = clamp(1 - Math.abs(t - tColor(i) - 0.3) / 0.6);
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: w.x - 160, top: 580, width: 320, textAlign: 'center', opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${1 + glow * 0.06})`, filter: a < 0.98 ? `blur(${(1 - a) * 10}px)` : undefined}}>
              <div style={{fontFamily: F.ar, fontSize: 112, lineHeight: 1.6, direction: 'rtl', whiteSpace: 'nowrap'}}>
                {w.ar.map((pt, k) => (
                  <span key={k} style={{color: mixColor(C.ink, pt.c, c), textShadow: glow > 0 ? `0 0 ${30 * glow}px ${pt.c}55` : undefined}}>
                    {pt.t}
                  </span>
                ))}
              </div>
            </div>
            <div style={{position: 'absolute', left: w.x - 1, top: 850, width: 2, height: 70 * card, background: w.ar[w.ar.length - 1].c, opacity: 0.5 * card}} />
            <div style={{position: 'absolute', left: w.x - 104, top: 935, width: 208, opacity: card, transform: `translateY(${(1 - card) * 26}px)`}}>
              <div style={{background: C.paper, borderRadius: 22, border: `2px solid ${w.ar[w.ar.length - 1].c}40`, boxShadow: C.shadow, padding: '20px 8px 18px', textAlign: 'center', minHeight: 150, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 700}}>
                  <Bs parts={w.bs} dots={w.dots} size={34} col />
                </div>
                <div style={{fontFamily: F.sans, fontSize: 17, fontWeight: 600, color: C.muted, marginTop: w.dots ? 18 : 10, lineHeight: 1.3}}>{w.role}</div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
      <Fade tin={tLine} y={1215}>
        <Rule w={420} />
        <div style={{fontFamily: F.sans, fontSize: 48, fontWeight: 600, marginTop: 34, letterSpacing: '-0.01em', lineHeight: 1.55}}>
          <span style={{color: G.clan}}>Svaka </span>
          <span style={{color: G.imenica}}>hvala </span>
          <span style={{color: '#000'}}>neka je </span>
          <Bs parts={[{t: 'Allahu,', c: G.vlastita}]} dots={[G.prijedlog, G.vlastita]} size={48} />
          <br />
          <span style={{color: G.imenica}}>Gospodaru svjetova.</span>
        </div>
        <div style={{fontFamily: F.sans, fontSize: 24, fontWeight: 500, color: C.muted, marginTop: 26}}>Prijevod značenja: mr. Muhamed Mehanović</div>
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

// ---------------- 3. how to read the colours ----------------
const Colors: React.FC = () => {
  const [tin, out] = S.colors;
  const rows: {sample: React.ReactNode; title: string; sub: string; c: string}[] = [
    {sample: <span style={{fontFamily: F.ar, fontSize: 76, color: G.clan, lineHeight: 1}}>ٱلْ</span>, title: 'Siva', sub: 'određeni član', c: G.clan},
    {
      sample: (
        <span style={{fontFamily: F.sans, fontSize: 40, fontWeight: 700}}>
          <Bs parts={[{t: 'Allahu', c: G.vlastita}]} dots={[G.prijedlog, G.vlastita]} size={40} />
        </span>
      ),
      title: 'Tačkice',
      sub: 'riječ nosi više dijelova: li + Allah',
      c: G.vlastita,
    },
    {sample: <span style={{fontFamily: F.sans, fontSize: 40, fontWeight: 700, color: '#000'}}>neka je</span>, title: 'Crne riječi', sub: 'nemaju zaseban arapski par', c: '#000000'},
  ];
  return (
    <>
      <Fade tin={tin} tout={out} y={330}>
        <Words text="Šta ti govore *boje?*" tin={tin} size={92} />
      </Fade>
      {rows.map((r, i) => (
        <Fade key={r.title} tin={tin + 0.8 + i * 0.7} tout={out + i * 0.04} x={110} w={860} y={580 + i * 250} rise={24} dur={0.8} center={false}>
          <div style={{display: 'flex', alignItems: 'center', height: 210, padding: '0 40px', borderRadius: 28, background: C.paper, boxShadow: C.shadow, borderLeft: `8px solid ${r.c}`}}>
            <div style={{width: 230, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{r.sample}</div>
            <div style={{width: 2, height: 110, background: C.line, margin: '0 34px'}} />
            <div>
              <div style={{fontFamily: F.serif, fontSize: 56, fontWeight: 600, color: C.ink}}>{r.title}</div>
              <div style={{fontFamily: F.sans, fontSize: 28, fontWeight: 500, color: C.muted, marginTop: 4}}>{r.sub}</div>
            </div>
          </div>
        </Fade>
      ))}
    </>
  );
};

// ---------------- 4. all surahs, all džuz ----------------
const SHOT_W = 520;
const SHOT_K = SHOT_W / 1200; // screenshot px → reel px
const List: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.list;
  const tDz = tin + 3.6;
  // the short surahs at the bottom of the list (screenshot y ≈ 23 500 → 29 300)
  const scroll = mix(23500, 29300, p(t, tin + 0.6, 2.9, E.inOutSoft)) * SHOT_K;
  const dz = p(t, tDz, 0.7, E.inOut);
  const dzScroll = p(t, tDz + 0.6, 2.0, E.inOutSoft) * 1500 * SHOT_K;
  return (
    <>
      <Fade tin={tin} tout={out} y={300}>
        <Words text="Sve sure. *Svi džuzevi.*" tin={tin} size={88} />
      </Fade>
      <Fade tin={tin + 0.4} tout={out} y={420}>
        <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 500, color: C.muted}}>pregledno, na telefonu i računaru</div>
      </Fade>
      <Fade tin={tin + 0.3} tout={out} y={560} x={270} w={540} rise={60} center={false}>
        <Phone x={0} y={0} w={548} h={1000}>
          <Img src={staticFile('shots/sure_full.png')} style={{position: 'absolute', left: 0, top: -scroll, width: SHOT_W, opacity: 1 - dz}} />
          <Img src={staticFile('shots/dzuz_full.png')} style={{position: 'absolute', left: 0, top: -dzScroll, width: SHOT_W, opacity: dz}} />
        </Phone>
      </Fade>
      <Fade tin={tin + 0.8} tout={out} y={1600} rise={16}>
        <div style={{display: 'inline-flex', gap: 14}}>
          {['Sure', 'Džuzevi'].map((l, i) => {
            const on = i === 0 ? 1 - dz : dz;
            return (
              <div key={l} style={{padding: '14px 34px', borderRadius: 999, fontFamily: F.sans, fontSize: 30, fontWeight: 700, background: on > 0.5 ? C.goldSoft : C.paper, color: on > 0.5 ? C.goldDeep : C.muted, border: `2px solid ${on > 0.5 ? C.gold : C.line}`, boxShadow: C.shadow}}>
                {l}
              </div>
            );
          })}
        </div>
      </Fade>
    </>
  );
};

// ---------------- 5. start with the surahs you already know ----------------
const KNOWN: [string, string, number][] = [
  ['El-Fatiha', 'الفاتحة', 7],
  ['El-Ihlas', 'الإخلاص', 4],
  ['El-Felek', 'الفلق', 5],
  ['En-Nas', 'الناس', 6],
  ['El-Kevser', 'الكوثر', 3],
  ['El-Asr', 'العصر', 3],
];
const Known: React.FC = () => {
  const [tin, out] = S.known;
  return (
    <>
      <Fade tin={tin} tout={out} y={320}>
        <Words text="Počni od sura / koje *već znaš.*" tin={tin} size={88} />
      </Fade>
      {KNOWN.map(([bs, ar, n], i) => (
        <Fade key={bs} tin={tin + 0.8 + i * 0.22} tout={out + i * 0.03} x={110 + (i % 2) * 440} w={420} y={600 + Math.floor(i / 2) * 250} rise={24} dur={0.8} center={false}>
          <div style={{height: 220, borderRadius: 28, background: C.paper, boxShadow: C.shadow, border: `1.5px solid ${C.line}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={{fontFamily: F.ar, fontSize: 64, color: C.gold, lineHeight: 1.3}}>{ar}</div>
            <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 700, color: C.ink, marginTop: 4}}>{bs}</div>
            <div style={{fontFamily: F.sans, fontSize: 20, fontWeight: 500, color: C.muted, marginTop: 4}}>{n} ajeta</div>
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
    <AyahWords />
    <Colors />
    <List />
    <Known />
    <EndCard tin={S.end[0]} />
  </AbsoluteFill>
);

export {Background, AYAH, Rule, Label, Bs, mixColor};
