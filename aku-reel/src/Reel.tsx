// Akademija Ibn Usejmin: promo reel without voiceover. Calm serif style with CSS 3D:
// devices that turn in perspective, a book carousel, isometric exam stairs and a flipping diploma.
import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {C, F} from './theme';
import {clamp, E, mix, p, rnd, useT} from './anim';

export const DURATION = 56.5;

// scene windows [in, out] in seconds
const S = {
  hook: [0, 4.0],
  logo: [4.4, 9.2],
  books: [9.6, 14.6],
  program: [15.0, 19.0],
  day0: [19.4, 21.2],
  day: [21.6, 28.6],
  stairs: [29.0, 33.6],
  progress: [34.0, 38.4],
  diploma: [38.8, 42.6],
  quote: [43.0, 46.0],
  devices: [46.4, 49.6],
  end: [50.0, DURATION + 1],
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
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: center ? 'center' : undefined, opacity: a * (1 - e), transform: `translateY(${(1 - a) * rise - e * 16}px)`, filter: bl > 0.1 ? `blur(${bl}px)` : undefined, ...style}}>
      {children}
    </div>
  );
};

/** serif headline revealed word by word; *word* = gold italic, "/" = line break */
export const Words: React.FC<{text: string; tin: number; size: number; color?: string; accent?: string; italic?: boolean; weight?: number; gap?: number}> = ({
  text,
  tin,
  size,
  color = C.cream,
  accent = C.goldLight,
  italic,
  weight = 600,
  gap = 0.12,
}) => {
  const {t} = useT();
  let inHi = false;
  return (
    <div style={{fontFamily: F.serif, fontSize: size, fontWeight: weight, lineHeight: 1.12}}>
      {text.split(' ').map((raw, i) => {
        if (raw === '/') return <br key={i} />;
        if (raw.startsWith('*')) inHi = true;
        const hi = inHi;
        if (raw.replace(/[.,?!…]+$/, '').endsWith('*')) inHi = false;
        const a = p(t, tin + i * gap, 0.9, E.outCubic);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.24em', opacity: a, transform: `translateY(${(1 - a) * 24}px)`, filter: a < 0.98 ? `blur(${(1 - a) * 8}px)` : undefined, color: hi ? accent : color, fontStyle: italic || hi ? 'italic' : 'normal'}}>
            {raw.replace(/\*/g, '')}
          </span>
        );
      })}
    </div>
  );
};

export const Label: React.FC<{children: React.ReactNode; color?: string; size?: number}> = ({children, color = C.gold, size = 24}) => (
  <div style={{fontFamily: F.sans, fontSize: size, fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color}}>{children}</div>
);

export const Rule: React.FC<{w: number}> = ({w}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
    <div style={{width: w / 2, height: 2, background: `linear-gradient(90deg, rgba(196,154,76,0), ${C.gold})`}} />
    <div style={{width: 12, height: 12, background: C.gold, transform: 'rotate(45deg)'}} />
    <div style={{width: w / 2, height: 2, background: `linear-gradient(90deg, ${C.gold}, rgba(196,154,76,0))`}} />
  </div>
);

const STAR = 'M50 8 L61 28 L84 22 L78 45 L98 56 L78 67 L84 90 L61 84 L50 104 L39 84 L16 90 L22 67 L2 56 L22 45 L16 22 L39 28 Z';

export const Background: React.FC = () => {
  const {t} = useT();
  const drift = t * 5;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 35%, ${C.plum} 0%, ${C.wine} 45%, ${C.night} 100%)`}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.09}}>
        <defs>
          <pattern id="stars" width="112" height="112" patternUnits="userSpaceOnUse" patternTransform={`translate(${drift % 112} ${(drift * 0.6) % 112})`}>
            <path d={STAR} fill="none" stroke={C.gold} strokeWidth="2" transform="translate(6 0)" />
            <circle cx="56" cy="56" r="6" fill="none" stroke={C.gold} strokeWidth="2" />
          </pattern>
          <radialGradient id="fadeMask" cx="50%" cy="50%" r="62%">
            <stop offset="35%" stopColor="#000" />
            <stop offset="100%" stopColor="#fff" />
          </radialGradient>
          <mask id="m">
            <rect width="1080" height="1920" fill="url(#fadeMask)" />
          </mask>
        </defs>
        <rect width="1080" height="1920" fill="url(#stars)" mask="url(#m)" />
      </svg>
      {/* warm light from above */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 0%, rgba(230,204,138,0.16) 0%, rgba(230,204,138,0) 55%)'}} />
      {/* double gold frame with diamond corners */}
      <div style={{position: 'absolute', inset: 34, border: `2px solid ${C.line}`, borderRadius: 28}} />
      <div style={{position: 'absolute', inset: 46, border: '1px solid rgba(196,154,76,0.25)', borderRadius: 20}} />
      {[
        [34, 34],
        [1046, 34],
        [34, 1886],
        [1046, 1886],
      ].map(([x, y], i) => (
        <div key={i} style={{position: 'absolute', left: x - 9, top: y - 9, width: 18, height: 18, background: C.wine, border: `2px solid ${C.gold}`, transform: 'rotate(45deg)'}} />
      ))}
      {/* gold dust */}
      {Array.from({length: 26}).map((_, i) => {
        const x = 80 + rnd(i) * 920;
        const y = (rnd(i + 30) * 1920 - t * (10 + rnd(i + 3) * 12) + 3840) % 1920;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 5, height: 5, borderRadius: 3, background: C.goldLight, opacity: 0.15 + 0.25 * Math.abs(Math.sin(t + i))}} />;
      })}
    </AbsoluteFill>
  );
};

/** 3D stage: everything inside shares one perspective */
const Stage: React.FC<{children: React.ReactNode; persp?: number; origin?: string}> = ({children, persp = 1800, origin = '50% 50%'}) => (
  <AbsoluteFill style={{perspective: persp, perspectiveOrigin: origin}}>
    <AbsoluteFill style={{transformStyle: 'preserve-3d'}}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

/** scene envelope: fades and blurs a whole scene in and out */
const Scene: React.FC<{tin: number; tout: number; children: React.ReactNode}> = ({tin, tout, children}) => {
  const {t} = useT();
  if (t < tin - 0.05 || t > tout + 0.7) return null;
  const a = p(t, tin, 0.7, E.outCubic);
  const e = p(t, tout, 0.6, E.inOut);
  return <AbsoluteFill style={{opacity: a * (1 - e), filter: e > 0.01 ? `blur(${e * 10}px)` : undefined}}>{children}</AbsoluteFill>;
};

const sp = (t: number, t0: number, fps: number, cfg = {damping: 18, stiffness: 90, mass: 1}) => (t <= t0 ? 0 : spring({frame: (t - t0) * fps, fps, config: cfg}));

/** a phone with thickness: the screen plus a few stacked layers behind it */
const Phone3D: React.FC<{w: number; h: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{position: 'absolute', width: w, height: h, transformStyle: 'preserve-3d', ...style}}>
    {[18, 12, 6].map((z) => (
      <div key={z} style={{position: 'absolute', inset: 0, borderRadius: 58, background: z === 18 ? '#0d0406' : '#2b1d1a', transform: `translateZ(${-z}px)`}} />
    ))}
    <div style={{position: 'absolute', inset: 0, borderRadius: 58, background: '#16090c', padding: 13, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,0.55)', border: '1.5px solid rgba(230,204,138,0.35)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 46, overflow: 'hidden', background: C.paper}}>{children}</div>
    </div>
  </div>
);

/** a screenshot that fills the phone screen width (screenshots are 1200 px wide, 400 css px) */
const Shot: React.FC<{src: string; w: number; top?: number; opacity?: number}> = ({src, w, top = 0, opacity = 1}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', left: 0, top: -top, width: w, opacity}} />
);

const Pill: React.FC<{children: React.ReactNode; gold?: boolean; size?: number}> = ({children, gold, size = 28}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: `${size * 0.5}px ${size * 1.1}px`,
      borderRadius: 999,
      fontFamily: F.sans,
      fontSize: size,
      fontWeight: 700,
      color: gold ? C.night : C.goldLight,
      background: gold ? `linear-gradient(135deg, ${C.goldLight}, ${C.gold} 55%, ${C.goldDeep})` : 'rgba(30,7,12,0.55)',
      border: gold ? 'none' : `2px solid ${C.line}`,
      boxShadow: gold ? '0 14px 34px rgba(196,154,76,0.35)' : 'none',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </div>
);

// ---------------- 1. hook ----------------
const Hook: React.FC = () => {
  const [, out] = S.hook;
  return (
    <Scene tin={-0.6} tout={out}>
      <Fade tin={-0.6} y={640}>
        <Words text="Želiš ozbiljno izučavati vjeru…" tin={-0.6} size={66} italic weight={500} color={C.creamMuted} />
      </Fade>
      <Fade tin={1.0} y={770}>
        <Words text="ali ne znaš" tin={1.0} size={96} />
      </Fade>
      <Fade tin={1.6} y={890}>
        <Words text="*odakle početi?*" tin={1.6} size={132} weight={700} />
      </Fade>
      <Fade tin={2.4} y={1120}>
        <Rule w={360} />
      </Fade>
    </Scene>
  );
};

// ---------------- 2. logo reveal ----------------
const Logo: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.logo;
  const a = sp(t, tin + 0.1, fps, {damping: 20, stiffness: 60, mass: 1.2});
  const shine = clamp((t - tin - 1.2) / 1.0);
  return (
    <Scene tin={tin} tout={out}>
      <Stage>
        {/* glow behind the emblem */}
        <div style={{position: 'absolute', left: 540 - 320, top: 640 - 320, width: 640, height: 640, borderRadius: 999, background: 'radial-gradient(circle, rgba(230,204,138,0.35) 0%, rgba(230,204,138,0) 65%)', opacity: a}} />
        <div style={{position: 'absolute', left: 540 - 170, top: 430, width: 340, transform: `translateZ(${mix(-900, 0, a)}px) rotateY(${mix(70, 0, a)}deg)`, opacity: clamp(a * 1.6), filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))'}}>
          <Img src={staticFile('brand/emblem-gold.png')} style={{width: 340}} />
          {/* light sweep across the emblem */}
          {shine > 0 && shine < 1 ? <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${shine * 140 - 40}%, rgba(255,250,230,0.55) ${shine * 140 - 25}%, rgba(255,255,255,0) ${shine * 140 - 10}%)`, mixBlendMode: 'overlay'}} /> : null}
        </div>
      </Stage>
      <Fade tin={tin + 1.0} y={880}>
        <Img src={staticFile('brand/logo-gold.png')} style={{width: 620}} />
      </Fade>
      <Fade tin={tin + 1.7} y={1110}>
        <Rule w={380} />
        <div style={{fontFamily: F.sans, fontSize: 38, fontWeight: 600, color: C.cream, marginTop: 34, lineHeight: 1.4}}>
          Besplatna online akademija
          <br />
          na bosanskom jeziku
        </div>
      </Fade>
      <Fade tin={tin + 2.4} y={1300}>
        <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 36, color: C.goldLight}}>pod vodstvom dr. Hajrudina Tahira Ahmetovića</div>
      </Fade>
    </Scene>
  );
};

// ---------------- 3. the books, in a 3D carousel ----------------
const COVERS = ['brand/kitabul-ilm.png', 'brand/akida-ehlis-sunne.jpg', 'brand/hiljetu-talibil-ilm.jpg', 'brand/lumatul-itikad.jpg'];
const FIELDS = ['akida', 'fikh', 'tefsir', 'hadis', 'usulul-fikh'];
const Books: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.books;
  const rot = -20 + (t - tin) * 26; // slow turn
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={300}>
        <Words text="Djela šejha Ibn Usejmina, / *knjigu po knjigu.*" tin={tin} size={74} />
      </Fade>
      <Fade tin={tin + 0.4} y={500}>
        <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 30, color: C.creamMuted}}>Allah mu se smilovao</div>
      </Fade>
      <Stage persp={1600} origin="50% 45%">
        <div style={{position: 'absolute', left: 540, top: 860, transformStyle: 'preserve-3d', transform: `translateZ(-360px) rotateX(-6deg) rotateY(${rot}deg)`}}>
          {COVERS.map((src, i) => (
            <div key={src} style={{position: 'absolute', left: -150, top: -215, width: 300, height: 430, transform: `rotateY(${i * 90}deg) translateZ(380px)`, borderRadius: 10, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', border: '2px solid rgba(230,204,138,0.4)', backfaceVisibility: 'hidden'}}>
              <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
          ))}
        </div>
      </Stage>
      {/* floor reflection glow */}
      <div style={{position: 'absolute', left: 240, top: 1180, width: 600, height: 80, borderRadius: 999, background: 'radial-gradient(ellipse, rgba(230,204,138,0.25) 0%, rgba(230,204,138,0) 70%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14, padding: '0 90px'}}>
        {FIELDS.map((f, i) => (
          <Fade key={f} tin={tin + 1.2 + i * 0.2} x={undefined as any} w={undefined as any} style={{position: 'relative', display: 'inline-block', width: 'auto'}} rise={16} dur={0.6}>
            <Pill size={28}>{f}</Pill>
          </Fade>
        ))}
      </div>
    </Scene>
  );
};

// ---------------- 4. three years, six semesters ----------------
const Program: React.FC = () => {
  const {t} = useT();
  const [tin, out] = S.program;
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={330}>
        <Words text="3 godine · *6 semestara*" tin={tin} size={88} />
      </Fade>
      <Stage persp={1400} origin="50% 40%">
        <div style={{position: 'absolute', left: 90, top: 760, width: 900, height: 360, transformStyle: 'preserve-3d', transform: 'rotateX(52deg)'}}>
          {/* the path */}
          <div style={{position: 'absolute', left: 60, right: 60, top: 170, height: 6, borderRadius: 3, background: 'rgba(230,204,138,0.25)'}} />
          <div style={{position: 'absolute', left: 60, top: 170, height: 6, borderRadius: 3, width: 780 * p(t, tin + 0.6, 2.4, E.inOut), background: `linear-gradient(90deg, ${C.goldDeep}, ${C.goldLight})`, boxShadow: '0 0 20px rgba(230,204,138,0.6)'}} />
          {roman.map((r, i) => {
            const on = p(t, tin + 0.7 + i * 0.4, 0.5, E.outBack);
            const x = 60 + i * 156;
            return (
              <div key={r} style={{position: 'absolute', left: x - 50, top: 123, width: 100, height: 100, transformStyle: 'preserve-3d', transform: `translateZ(${on * 40}px)`}}>
                {/* the medallion stands up, facing the camera */}
                <div style={{position: 'absolute', inset: 0, transform: 'rotateX(-52deg)', transformOrigin: '50% 100%', borderRadius: 999, background: on > 0.5 ? `linear-gradient(135deg, ${C.goldLight}, ${C.gold} 55%, ${C.goldDeep})` : 'rgba(30,7,12,0.7)', border: `3px solid ${C.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontSize: 40, fontWeight: 700, color: on > 0.5 ? C.night : C.goldLight, boxShadow: on > 0.5 ? '0 0 40px rgba(230,204,138,0.55)' : 'none'}}>
                  {r}
                </div>
              </div>
            );
          })}
        </div>
      </Stage>
      {['1. godina', '2. godina', '3. godina'].map((g, i) => (
        <Fade key={g} tin={tin + 1.0 + i * 0.8} x={150 + i * 300} w={180} y={1065} rise={14}>
          <div style={{fontFamily: F.sans, fontSize: 24, fontWeight: 700, letterSpacing: '0.12em', color: C.gold, textTransform: 'uppercase'}}>{g}</div>
        </Fade>
      ))}
      <Fade tin={tin + 2.2} y={1230}>
        <Rule w={360} />
        <div style={{fontFamily: F.sans, fontSize: 36, fontWeight: 500, color: C.cream, marginTop: 34, lineHeight: 1.45}}>
          Svaki semestar: <b style={{color: C.goldLight}}>5 knjiga</b>
          <br />
          iz akide, fikha, tefsira, hadisa…
        </div>
      </Fade>
    </Scene>
  );
};

// ---------------- 5. transition ----------------
const DayIntro: React.FC = () => {
  const [tin, out] = S.day0;
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={740}>
        <Words text="Kako izgleda" tin={tin} size={92} />
      </Fade>
      <Fade tin={tin + 0.4} y={860}>
        <Words text="*jedan dan* na Akademiji?" tin={tin + 0.4} size={92} />
      </Fade>
    </Scene>
  );
};

// ---------------- 6. one day: lesson unlocks, video, PDF, daily test ----------------
const STEP_ICONS: Record<string, React.ReactNode> = {
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 7.6-1.8" />
    </>
  ),
  play: <path d="M8 5.5 L19 12 L8 18.5 Z" fill={C.night} stroke="none" />,
  pdf: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 13h6M9 17h6" />
    </>
  ),
  check: <path d="M5.5 12.5 L10 17 L18.5 7.5" />,
};
const STEPS: [string, string, string][] = [
  ['lock', 'Nova lekcija', 'otključava se svaki dan, pon–pet'],
  ['play', 'Kratko predavanje', 'samo ono što je bitno'],
  ['pdf', 'PDF skripta', 'čitaj odmah ili preuzmi'],
  ['check', 'Dnevni test', 'provjeri šta si naučio'],
];
const PH_W = 430;
const Day: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.day;
  const a = sp(t, tin + 0.1, fps);
  const swap = p(t, tin + 3.4, 0.6, E.inOut); // book page → lesson page
  const ry = mix(35, 14, a) + Math.sin((t - tin) * 0.8) * 3;
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={300}>
        <Words text="Svaki dan, / *korak po korak*" tin={tin} size={78} />
      </Fade>
      <Stage persp={1700} origin="30% 50%">
        <Phone3D w={PH_W} h={924} style={{left: 90, top: 520, transform: `translateZ(${mix(-400, 0, a)}px) rotateY(${ry}deg) rotateX(4deg)`, opacity: clamp(a * 2)}}>
          <Shot src="shots/knjiga.png" w={PH_W - 26} top={0} opacity={1 - swap} />
          <div style={{position: 'absolute', inset: 0, opacity: swap}}>
            <Shot src="shots/lekcija.png" w={PH_W - 26} />
            {/* poster over the (empty) video box of the lesson page */}
            <div style={{position: 'absolute', left: 18 * ((PH_W - 26) / 400), top: 88 * ((PH_W - 26) / 400), width: 364 * ((PH_W - 26) / 400), height: 206 * ((PH_W - 26) / 400), borderRadius: 14, background: `radial-gradient(ellipse at 50% 40%, ${C.plum}, ${C.night})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
              <Img src={staticFile('brand/emblem-gold.png')} style={{height: 70, opacity: 0.85}} />
              <div style={{width: 64, height: 64, borderRadius: 32, background: `linear-gradient(135deg, ${C.goldLight}, ${C.gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * Math.sin(t * 5)})`}}>
                <svg width={30} height={30} viewBox="0 0 24 24">
                  <path d="M8 5.5 L19 12 L8 18.5 Z" fill={C.night} />
                </svg>
              </div>
            </div>
          </div>
        </Phone3D>
        {STEPS.map(([ic, title, sub], i) => {
          const s = sp(t, tin + 0.8 + i * 1.3, fps, {damping: 16, stiffness: 110, mass: 0.8});
          const done = t > tin + 1.6 + i * 1.3;
          return (
            <div key={title} style={{position: 'absolute', left: 560, top: 600 + i * 190, width: 440, transform: `translateZ(${mix(-500, 60, s)}px) rotateY(${mix(-40, -12, s)}deg)`, opacity: clamp(s * 2)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 28px', borderRadius: 26, background: 'linear-gradient(160deg, rgba(255,248,241,0.98), rgba(251,240,230,0.92))', boxShadow: C.shadow, border: `1.5px solid ${C.line}`}}>
                <div style={{width: 66, height: 66, borderRadius: 33, flexShrink: 0, background: done ? `linear-gradient(135deg, ${C.goldLight}, ${C.gold})` : '#F1E3D2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={C.night} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    {STEP_ICONS[ic]}
                  </svg>
                </div>
                <div>
                  <div style={{fontFamily: F.serif, fontSize: 36, fontWeight: 700, color: C.ink}}>{title}</div>
                  <div style={{fontFamily: F.sans, fontSize: 22, fontWeight: 500, color: C.muted, marginTop: 4}}>{sub}</div>
                </div>
              </div>
            </div>
          );
        })}
      </Stage>
    </Scene>
  );
};

// ---------------- 7. isometric exam stairs ----------------
/** a 3D box on the ground plane (x right, y towards the viewer, z up) */
const Box: React.FC<{x: number; y: number; w: number; d: number; h: number; top: string; front: string; side: string; children?: React.ReactNode}> = ({x, y, w, d, h, top, front, side, children}) => (
  <>
    <div style={{position: 'absolute', left: x, top: y + d, width: w, height: h, background: front, transformOrigin: '50% 0%', transform: 'rotateX(90deg)'}} />
    <div style={{position: 'absolute', left: x + w, top: y, width: h, height: d, background: side, transformOrigin: '0% 50%', transform: 'rotateY(-90deg)'}} />
    <div style={{position: 'absolute', left: x, top: y, width: w, height: d, background: top, transform: `translateZ(${h}px)`, transformStyle: 'preserve-3d', boxShadow: 'inset 0 0 0 2px rgba(255,240,200,0.35)'}}>{children}</div>
  </>
);
const STAIRS: [string, string][] = [
  ['Dnevni test', 'svaki dan'],
  ['Sedmični ispit', 'nedjeljom'],
  ['Završni ispit', 'na kraju knjige'],
  ['Ispit semestra', 'na kraju semestra'],
];
const Stairs: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.stairs;
  const turn = Math.sin((t - tin) * 0.5) * 4;
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={300}>
        <Words text="Stepenicu po *stepenicu*" tin={tin} size={84} />
      </Fade>
      <Stage persp={2200} origin="50% 40%">
        <div style={{position: 'absolute', left: 270, top: 1120, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateX(58deg) rotateZ(${-38 + turn}deg)`}}>
          {STAIRS.map(([title, sub], i) => {
            const g = sp(t, tin + 0.5 + i * 0.6, fps, {damping: 14, stiffness: 120, mass: 0.8});
            const h = (70 + i * 75) * g;
            return (
              <Box key={title} x={i * 150} y={0} w={140} d={260} h={Math.max(1, h)} top={`linear-gradient(135deg, ${C.goldLight}, ${C.gold})`} front={C.btn} side={C.wine}>
                {/* label standing on the step, facing the camera */}
                <div style={{position: 'absolute', left: 70, top: 130, transformStyle: 'preserve-3d', transform: `rotateZ(${38 - turn}deg) rotateX(-58deg) translate(-50%, -100%)`, opacity: clamp((g - 0.6) * 3)}}>
                  <div style={{whiteSpace: 'nowrap', textAlign: 'center', padding: '12px 20px', borderRadius: 16, background: 'rgba(30,7,12,0.85)', border: `1.5px solid ${C.line}`, transform: 'translateY(-20px)'}}>
                    <div style={{fontFamily: F.serif, fontSize: 30, fontWeight: 700, color: C.goldLight}}>{title}</div>
                    <div style={{fontFamily: F.sans, fontSize: 19, fontWeight: 500, color: C.creamMuted}}>{sub}</div>
                  </div>
                </div>
              </Box>
            );
          })}
        </div>
      </Stage>
      <Fade tin={tin + 2.8} y={1500}>
        <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 44, color: C.cream}}>s nižeg na viši nivo</div>
      </Fade>
    </Scene>
  );
};

// ---------------- 8. progress + test history ----------------
const Progress: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.progress;
  const a = sp(t, tin + 0.1, fps);
  const scroll = p(t, tin + 0.8, 1.6, E.inOutSoft) * 330 * ((PH_W - 26) / 400);
  const c = sp(t, tin + 1.6, fps, {damping: 16, stiffness: 100, mass: 0.9});
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={300}>
        <Words text="Prati svoj *napredak*" tin={tin} size={84} />
      </Fade>
      <Stage persp={1700} origin="40% 50%">
        <Phone3D w={PH_W} h={924} style={{left: 110, top: 470, transform: `translateZ(${mix(-400, 0, a)}px) rotateY(${mix(-35, -14, a)}deg) rotateX(4deg)`, opacity: clamp(a * 2)}}>
          <Shot src="shots/dashboard_full.png" w={PH_W - 26} top={scroll} />
        </Phone3D>
        {/* test history card (illustrative) */}
        <div style={{position: 'absolute', left: 500, top: 900, width: 500, transform: `translateZ(${mix(-500, 120, c)}px) rotateY(${mix(30, 10, c)}deg)`, opacity: clamp(c * 2)}}>
          <div style={{borderRadius: 26, background: C.paper, boxShadow: C.shadow, border: `1.5px solid ${C.line}`, padding: '26px 28px'}}>
            <div style={{fontFamily: F.serif, fontSize: 32, fontWeight: 700, color: C.ink}}>Historija testova</div>
            <div style={{fontFamily: F.sans, fontSize: 20, color: C.muted, marginTop: 4}}>Dnevni test · Pitanje 3</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 20, padding: '14px 16px', borderRadius: 14, background: 'rgba(181,64,47,0.08)', border: '1.5px solid rgba(181,64,47,0.35)'}}>
              <div style={{width: 34, height: 34, borderRadius: 17, background: C.red, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 20}}>✕</div>
              <div style={{fontFamily: F.sans, fontSize: 22, fontWeight: 600, color: C.red}}>Tvoj odgovor: B</div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12, padding: '14px 16px', borderRadius: 14, background: 'rgba(62,142,90,0.08)', border: '1.5px solid rgba(62,142,90,0.35)'}}>
              <div style={{width: 34, height: 34, borderRadius: 17, background: C.green, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontWeight: 800, fontSize: 20}}>✓</div>
              <div style={{fontFamily: F.sans, fontSize: 22, fontWeight: 600, color: C.green}}>Tačan odgovor: C</div>
            </div>
          </div>
        </div>
      </Stage>
      <Fade tin={tin + 2.3} y={1480}>
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 500, color: C.cream, lineHeight: 1.45}}>
          Vidi koliko ti je ostalo do kraja knjige,
          <br />
          <span style={{color: C.goldLight}}>i šta trebaš ponoviti.</span>
        </div>
      </Fade>
    </Scene>
  );
};

// ---------------- 9. diploma ⟷ idžaza, a card that flips ----------------
const Certificate: React.FC<{title: string; sub: string; line: string}> = ({title, sub, line}) => (
  <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'linear-gradient(160deg, #FFFBF4, #F6E8D3)', boxShadow: '0 40px 90px rgba(0,0,0,0.5)', backfaceVisibility: 'hidden', padding: 26, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', inset: 18, border: `3px solid ${C.gold}`, borderRadius: 10}} />
    <div style={{position: 'absolute', inset: 28, border: `1px solid ${C.line}`, borderRadius: 6}} />
    <div style={{position: 'relative', textAlign: 'center', paddingTop: 40}}>
      <Img src={staticFile('brand/emblem-gold.png')} style={{height: 110}} />
      <div style={{fontFamily: F.sans, fontSize: 18, fontWeight: 700, letterSpacing: '0.3em', color: C.goldDeep, marginTop: 14}}>AKADEMIJA IBN USEJMIN</div>
      <div style={{fontFamily: F.serif, fontSize: 84, fontWeight: 700, color: C.wine, marginTop: 18, letterSpacing: '0.04em'}}>{title}</div>
      <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 34, color: C.ink, marginTop: 6}}>{sub}</div>
      <div style={{width: 400, height: 2, background: C.line, margin: '46px auto 10px'}} />
      <div style={{fontFamily: F.sans, fontSize: 18, color: C.muted}}>{line}</div>
    </div>
    {/* wax seal */}
    <div style={{position: 'absolute', right: 56, bottom: 60, width: 120, height: 120, borderRadius: 60, background: `radial-gradient(circle at 35% 30%, #8A3550, ${C.btn} 60%, ${C.night})`, boxShadow: '0 8px 18px rgba(0,0,0,0.35), inset 0 0 0 6px rgba(230,204,138,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Img src={staticFile('brand/emblem-gold.png')} style={{height: 64}} />
    </div>
  </div>
);
const Diploma: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.diploma;
  const a = sp(t, tin + 0.1, fps);
  const flip = p(t, tin + 1.9, 0.9, E.inOut);
  const ry = mix(-25, 0, a) + flip * 180 + Math.sin((t - tin) * 1.2) * 4;
  const second = flip > 0.5;
  return (
    <Scene tin={tin} tout={out}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: 1 - clamp(Math.abs(flip - 0.5) < 0.5 ? 1 - Math.abs(flip - 0.5) * 2 : 0) * 0}}>
        <div style={{opacity: second ? 0 : 1, position: 'absolute', left: 0, right: 0}}>
          <Words text="*Diploma* za svaki semestar" tin={tin} size={76} />
        </div>
        <div style={{opacity: second ? 1 : 0, position: 'absolute', left: 0, right: 0}}>
          <Words text="*Idžaza* za svaku izučenu knjigu" tin={tin + 2.3} size={72} />
        </div>
      </div>
      <Stage persp={1800}>
        <div style={{position: 'absolute', left: 120, top: 560, width: 840, height: 620, transformStyle: 'preserve-3d', transform: `translateZ(${mix(-600, 0, a)}px) rotateX(${mix(20, 6, a)}deg) rotateY(${ry}deg)`, opacity: clamp(a * 2)}}>
          <Certificate title="DIPLOMA" sub="Prvi semestar" line="ime i prezime polaznika" />
          <div style={{position: 'absolute', inset: 0, transform: 'rotateY(180deg)', transformStyle: 'preserve-3d'}}>
            <Certificate title="IDŽAZA" sub="Knjiga o znanju" line="djelo izučeno kod predavača" />
          </div>
        </div>
      </Stage>
      <Fade tin={tin + 2.6} y={1300}>
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 500, color: C.cream}}>Na tvom profilu, spremno za štampu.</div>
      </Fade>
    </Scene>
  );
};

// ---------------- 10. a student's words ----------------
const Quote: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.quote;
  const a = sp(t, tin, fps);
  return (
    <Scene tin={tin} tout={out}>
      <Stage persp={1800}>
        <div style={{position: 'absolute', left: 110, top: 620, width: 860, transform: `translateZ(${mix(-300, 0, a)}px) rotateX(${8 + Math.sin((t - tin) * 1.1) * 3}deg) rotateY(${Math.sin((t - tin) * 0.8) * 5}deg)`, opacity: clamp(a * 2)}}>
          <div style={{borderRadius: 30, background: C.paper, boxShadow: C.shadow, padding: '70px 64px 54px', position: 'relative'}}>
            <div style={{position: 'absolute', left: 50, top: -40, fontFamily: F.serif, fontSize: 200, lineHeight: 1, color: C.gold}}>“</div>
            <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 50, lineHeight: 1.3, color: C.ink}}>Kao majci, ovo je veliko olakšanje za sticanje šerijatskog znanja.</div>
            <div style={{width: 120, height: 2, background: C.gold, margin: '36px 0 18px'}} />
            <div style={{fontFamily: F.sans, fontSize: 24, fontWeight: 600, color: C.muted}}>utisak polaznice · I stepen, I semestar</div>
          </div>
        </div>
      </Stage>
    </Scene>
  );
};

// ---------------- 11. every device, no install ----------------
const Devices: React.FC = () => {
  const {t, fps} = useT();
  const [tin, out] = S.devices;
  const a = sp(t, tin, fps);
  const turn = mix(-18, 10, p(t, tin, 3.4, E.inOutSoft));
  const toast = sp(t, tin + 1.4, fps, {damping: 14, stiffness: 130, mass: 0.7});
  return (
    <Scene tin={tin} tout={out}>
      <Fade tin={tin} y={300}>
        <Words text="Telefon, tablet ili računar. / *Bez instaliranja aplikacije.*" tin={tin} size={60} />
      </Fade>
      <Stage persp={2000} origin="50% 45%">
        <div style={{position: 'absolute', left: 540, top: 900, transformStyle: 'preserve-3d', transform: `translateZ(${mix(-600, -120, a)}px) rotateX(8deg) rotateY(${turn}deg)`, opacity: clamp(a * 2)}}>
          {/* laptop */}
          <div style={{position: 'absolute', left: -380, top: -250, width: 760, height: 490, transformStyle: 'preserve-3d', transform: 'translateZ(-120px)'}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 22, background: '#16090c', padding: 14, boxSizing: 'border-box', border: '1.5px solid rgba(230,204,138,0.3)', boxShadow: C.shadow}}>
              <div style={{width: '100%', height: '100%', borderRadius: 10, overflow: 'hidden'}}>
                <Img src={staticFile('shots/d_dashboard.png')} style={{width: 732}} />
              </div>
            </div>
            <div style={{position: 'absolute', left: -40, top: 488, width: 840, height: 300, transformOrigin: '50% 0%', transform: 'rotateX(84deg)', borderRadius: '0 0 24px 24px', background: 'linear-gradient(#3a2a26, #1c1210)'}} />
          </div>
          {/* tablet */}
          <div style={{position: 'absolute', left: -470, top: -120, width: 300, height: 432, transform: 'translateZ(60px) rotateY(18deg)', borderRadius: 26, background: '#16090c', padding: 11, boxSizing: 'border-box', border: '1.5px solid rgba(230,204,138,0.3)', boxShadow: C.shadow}}>
            <div style={{width: '100%', height: '100%', borderRadius: 16, overflow: 'hidden'}}>
              <Img src={staticFile('shots/t_dashboard.png')} style={{width: 278}} />
            </div>
          </div>
          {/* phone */}
          <div style={{position: 'absolute', left: 230, top: -80, transformStyle: 'preserve-3d', transform: 'translateZ(160px) rotateY(-14deg)'}}>
            <Phone3D w={250} h={538}>
              <Shot src="shots/dashboard.png" w={224} />
              {/* notification sliding in */}
              <div style={{position: 'absolute', left: 8, right: 8, top: mix(-90, 10, toast), borderRadius: 16, background: 'rgba(255,248,241,0.97)', boxShadow: '0 10px 24px rgba(0,0,0,0.3)', padding: '10px 12px', display: 'flex', gap: 10, alignItems: 'center'}}>
                <div style={{width: 32, height: 32, borderRadius: 9, background: C.wine, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                  <Img src={staticFile('brand/emblem-gold.png')} style={{height: 22}} />
                </div>
                <div style={{fontFamily: F.sans, fontSize: 12.5, fontWeight: 700, color: C.ink, lineHeight: 1.25}}>
                  Nova lekcija je otključana
                  <div style={{fontWeight: 500, color: C.muted, fontSize: 11}}>Akademija Ibn Usejmin</div>
                </div>
              </div>
            </Phone3D>
          </div>
        </div>
      </Stage>
      <Fade tin={tin + 1.0} y={1480}>
        <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 500, color: C.cream}}>Uz posao, fakultet i porodicu.</div>
      </Fade>
    </Scene>
  );
};

// ---------------- 12. end card ----------------
export const TelegramIcon: React.FC<{size: number; color?: string}> = ({size, color = '#fff'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M21.5 3.6 2.9 10.8c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM9.7 14.4l-.3 3.8-1.5-4.8 10.6-6.7-8.8 7.7Z" fill={color} />
  </svg>
);
export const EndCard: React.FC<{tin: number}> = ({tin}) => {
  const {t, fps} = useT();
  if (t < tin - 0.1) return null;
  const a = sp(t, tin, fps, {damping: 20, stiffness: 70, mass: 1.1});
  return (
    <AbsoluteFill>
      <Stage>
        <div style={{position: 'absolute', left: 540 - 120, top: 330, width: 240, transform: `translateZ(${mix(-700, 0, a)}px) rotateY(${mix(-60, 0, a)}deg)`, opacity: clamp(a * 1.6), filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))'}}>
          <Img src={staticFile('brand/emblem-gold.png')} style={{width: 240}} />
        </div>
      </Stage>
      <Fade tin={tin + 0.6} y={650}>
        <Img src={staticFile('brand/logo-gold.png')} style={{width: 560}} />
      </Fade>
      <Fade tin={tin + 1.0} y={860}>
        <Words text="Besplatno. Na bosanskom. / *Knjigu po knjigu.*" tin={tin + 1.0} size={64} />
      </Fade>
      <Fade tin={tin + 1.8} y={1080}>
        <Rule w={380} />
      </Fade>
      <Fade tin={tin + 2.0} y={1130}>
        <Pill gold size={38}>
          akademijaibnusejmin.ba
        </Pill>
      </Fade>
      <Fade tin={tin + 2.5} y={1265}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '18px 32px', borderRadius: 999, background: '#229ED9', boxShadow: '0 14px 30px rgba(34,158,217,0.3)'}}>
          <TelegramIcon size={36} />
          <span style={{fontFamily: F.sans, fontSize: 28, fontWeight: 700, color: '#fff'}}>Novi upisni krug: prati Telegram Akademije</span>
        </div>
      </Fade>
      <Fade tin={tin + 3.0} y={1400}>
        <div style={{fontFamily: F.sans, fontSize: 22, fontWeight: 500, color: C.creamMuted, lineHeight: 1.5}}>
          Uslovi upisa: tečno učenje Kur'ana, hifz najmanje
          <br />
          jednog džuza i preporuka daije.
        </div>
      </Fade>
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <Hook />
    <Logo />
    <Books />
    <Program />
    <DayIntro />
    <Day />
    <Stairs />
    <Progress />
    <Diploma />
    <Quote />
    <Devices />
    <EndCard tin={S.end[0]} />
  </AbsoluteFill>
);
