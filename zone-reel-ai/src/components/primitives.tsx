import React from 'react';
import {AbsoluteFill, spring} from 'remotion';
import {C, DARK, F, LIGHT, Pal, pal} from '../theme';
import {BEATS, T} from '../timeline';
import {INSTAGRAM_PATH} from '../logoPaths';
import {clamp, E, mix, p, rnd, useT} from '../anim';

// ---------------- colour helpers ----------------
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixHex = (a: string, b: string, x: number) => {
  const A = hex(a);
  const B = hex(b);
  return '#' + A.map((v, i) => Math.round(mix(v, B[i], clamp(x))).toString(16).padStart(2, '0')).join('');
};

/** 1 = dark scene, 0 = light scene, blended across beat boundaries */
export const darkAt = (t: number) => {
  for (let i = BEATS.length - 1; i >= 0; i--) {
    const b = BEATS[i];
    const tb = T[b.id];
    if (t >= tb - 0.25 || i === 0) {
      const cur = b.dark ? 1 : 0;
      if (i === 0 || t >= tb + 0.15) return cur;
      const prev = BEATS[i - 1].dark ? 1 : 0;
      return mix(prev, cur, E.inOut(clamp((t - (tb - 0.25)) / 0.4)));
    }
  }
  return 1;
};

// ---------------- Background ----------------
const Layer: React.FC<{P: Pal; t: number}> = ({P, t}) => {
  const sway = Math.sin(t * 0.4) * 1.5;
  return (
    <AbsoluteFill style={{background: P.bg}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${P.grid} 1.5px, transparent 1.5px), linear-gradient(90deg, ${P.grid} 1.5px, transparent 1.5px)`,
          backgroundSize: '60px 60px',
          backgroundPosition: '-1px -1px',
          maskImage: 'radial-gradient(ellipse at 50% 45%, black 30%, transparent 85%)',
        }}
      />
      {/* spotlight cone */}
      <AbsoluteFill style={{transform: `rotate(${sway}deg)`, transformOrigin: '50% 0%'}}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: -100,
            height: 1900,
            clipPath: 'polygon(41% 0, 59% 0, 82% 100%, 18% 100%)',
            background: P.dk
              ? 'linear-gradient(180deg, rgba(226,63,208,0.30) 0%, rgba(226,63,208,0.10) 45%, rgba(226,63,208,0) 85%)'
              : 'linear-gradient(180deg, rgba(226,63,208,0.10) 0%, rgba(226,63,208,0.04) 45%, rgba(226,63,208,0) 85%)',
            filter: 'blur(40px)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: P.dk
            ? 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0) 55%, rgba(220,210,222,0.45) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

export const Background: React.FC = () => {
  const {t} = useT();
  const d = darkAt(t);
  return (
    <AbsoluteFill>
      <Layer P={LIGHT} t={t} />
      <AbsoluteFill style={{opacity: d}}>
        <Layer P={DARK} t={t} />
        {/* drifting particles */}
        {Array.from({length: 46}).map((_, i) => {
          const x = rnd(i) * 1080;
          const y = (rnd(i + 50) * 1920 - t * (8 + rnd(i + 7) * 14) + 1920 * 4) % 1920;
          const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * (0.6 + rnd(i + 3)) + i));
          const s = 2 + rnd(i + 11) * 3;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: 9, background: i % 5 === 0 ? C.magHi : '#fff', opacity: 0.35 * tw}} />;
        })}
      </AbsoluteFill>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.06, mixBlendMode: 'overlay'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------- enter / exit wrapper ----------------
export const Pop: React.FC<{
  tin: number;
  tout?: number | null;
  children: React.ReactNode;
  x?: number;
  y?: number;
  from?: {y?: number; s?: number; blur?: number; r?: number; x?: number};
  to?: {y?: number; s?: number; blur?: number; x?: number};
  cfg?: {damping?: number; stiffness?: number; mass?: number};
  outDur?: number;
  style?: React.CSSProperties;
  origin?: string;
}> = ({tin, tout = null, children, x, y, from = {}, to = {}, cfg, outDur = 0.4, style, origin}) => {
  const {t, fps} = useT();
  if (t < tin - 0.02) return null;
  if (tout != null && t > tout + outDur + 0.02) return null;
  const a = t <= tin ? 0 : spring({frame: (t - tin) * fps, fps, config: cfg ?? {damping: 16, stiffness: 140, mass: 0.8}});
  const e = tout == null ? 0 : p(t, tout, outDur, E.inCubic);
  const fy = from.y ?? 40;
  const fs = from.s ?? 0.92;
  const fb = from.blur ?? 10;
  const fr = from.r ?? 0;
  const fx = from.x ?? 0;
  const ty = to.y ?? -24;
  const ts = to.s ?? 0.97;
  const tb = to.blur ?? 8;
  const tx = to.x ?? 0;
  const ty2 = mix(fy, 0, a) + ty * e;
  const tx2 = mix(fx, 0, a) + tx * e;
  const sc = mix(fs, 1, a) * mix(1, ts, e);
  const bl = Math.max(0, fb * (1 - clamp(a)) + tb * e);
  const op = clamp(a * 1.8) * (1 - e);
  return (
    <div
      style={{
        position: x != null || y != null ? 'absolute' : undefined,
        left: x,
        top: y,
        transform: `translate(${tx2}px, ${ty2}px) scale(${sc}) rotate(${fr * (1 - a)}deg)`,
        transformOrigin: origin ?? 'center',
        filter: bl > 0.05 ? `blur(${bl}px)` : undefined,
        opacity: op,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** whole-scene wrapper: swings in in 3D, blurs out. Also hosts the stamp shake. */
export const Scene: React.FC<{tin: number; tout: number; children: React.ReactNode; shakeAt?: number[]; dir?: 1 | -1}> = ({tin, tout, children, shakeAt = [], dir = 1}) => {
  const {t, fps} = useT();
  if (t < tin - 0.05 || t > tout + 0.5) return null;
  const a = t <= tin ? 0 : spring({frame: (t - tin) * fps, fps, config: {damping: 20, stiffness: 140, mass: 0.9}});
  const e = p(t, tout, 0.42, E.inCubic);
  const bl = (1 - clamp(a)) * 14 + e * 16;
  let sx = 0;
  let sy = 0;
  for (const s of shakeAt) {
    const k = t - s;
    if (k > 0 && k < 0.35) {
      const amp = 14 * (1 - k / 0.35);
      sx += Math.sin(k * 90) * amp;
      sy += Math.cos(k * 70) * amp * 0.6;
    }
  }
  return (
    <AbsoluteFill style={{perspective: 1800}}>
      <AbsoluteFill
        style={{
          transform: `translate(${sx + dir * ((1 - a) * 200 - e * 260)}px, ${sy}px) rotateY(${dir * ((1 - a) * 28 - e * 34)}deg) scale(${mix(0.92, 1, a) * mix(1, 0.94, e)})`,
          opacity: clamp(a * 1.8) * (1 - e),
          filter: bl > 0.2 ? `blur(${bl}px)` : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- window / card ----------------
export const Win: React.FC<{
  P: Pal;
  title?: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  pad?: number | string;
  children?: React.ReactNode;
  glow?: number;
  style?: React.CSSProperties;
  chrome?: boolean;
}> = ({P, title, x, y, w, h, icon, right, pad = '26px 30px', children, glow = 0, style, chrome = true}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 28,
      background: P.card,
      border: `1.5px solid ${glow > 0 ? `rgba(226,63,208,${0.25 + 0.55 * glow})` : P.border}`,
      boxShadow: P.shadow + (glow > 0 ? `, 0 0 ${60 * glow}px rgba(226,63,208,${0.45 * glow})` : ''),
      overflow: 'hidden',
      ...style,
    }}
  >
    {chrome ? (
      <div
        style={{
          height: 58,
          background: P.dk ? 'linear-gradient(#211C24, #1B171E)' : 'linear-gradient(#FCFBFC, #F5F3F5)',
          borderBottom: `1.5px solid ${P.border}`,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
        }}
      >
        <div style={{position: 'absolute', left: 22, top: 21, display: 'flex', gap: 9}}>
          {(P.dk ? ['#4A4250', '#4A4250', '#4A4250'] : ['#FF5F57', '#FEBC2E', '#28C840']).map((c, i) => (
            <div key={i} style={{width: 15, height: 15, borderRadius: 9, background: c}} />
          ))}
        </div>
        {icon}
        <div style={{fontFamily: F.sans, fontWeight: 600, fontSize: 22, color: P.muted}}>{title}</div>
        {right ? <div style={{position: 'absolute', right: 18, top: 0, bottom: 0, display: 'flex', alignItems: 'center'}}>{right}</div> : null}
      </div>
    ) : null}
    <div style={{position: 'relative', padding: pad, height: h ? h - (chrome ? 58 : 0) : undefined, boxSizing: 'border-box'}}>{children}</div>
  </div>
);

export const Pill: React.FC<{children: React.ReactNode; tone?: 'mag' | 'soft' | 'card' | 'red' | 'green'; P?: Pal; size?: number; style?: React.CSSProperties}> = ({
  children,
  tone = 'mag',
  P = DARK,
  size = 30,
  style,
}) => {
  const tones: Record<string, React.CSSProperties> = {
    mag: {background: `linear-gradient(135deg, ${C.magHi}, ${C.mag} 55%, ${C.magDeep})`, color: '#fff', boxShadow: '0 10px 30px rgba(226,63,208,0.45)'},
    soft: {background: P.dk ? 'rgba(226,63,208,0.16)' : C.magSoft, color: P.dk ? C.magHi : C.magDeep, border: `1.5px solid rgba(226,63,208,0.35)`},
    card: {background: P.card, color: P.ink, border: `1.5px solid ${P.border}`, boxShadow: P.shadow},
    red: {background: P.dk ? 'rgba(229,40,60,0.16)' : '#FDE3E6', color: C.red, border: `1.5px solid rgba(229,40,60,0.35)`},
    green: {background: P.dk ? 'rgba(47,191,113,0.16)' : '#DDF5E8', color: P.dk ? '#5BE39A' : '#1D8A50', border: `1.5px solid rgba(47,191,113,0.35)`},
  };
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size * 0.35,
        padding: `${size * 0.32}px ${size * 0.62}px`,
        borderRadius: 999,
        fontFamily: F.sans,
        fontWeight: 700,
        fontSize: size,
        whiteSpace: 'nowrap',
        ...tones[tone],
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Figma-style selection box: magenta outline with corner dots */
export const SelBox: React.FC<{children: React.ReactNode; a?: number; pad?: number; style?: React.CSSProperties}> = ({children, a = 1, pad = 8, style}) => (
  <span style={{position: 'relative', display: 'inline-block', ...style}}>
    <span
      style={{
        position: 'absolute',
        left: -pad,
        right: -pad,
        top: -pad * 0.4,
        bottom: -pad * 0.5,
        border: `3px solid ${C.mag}`,
        background: `rgba(226,63,208,${0.28 * a})`,
        borderRadius: 4,
        opacity: a,
        transform: `scaleX(${mix(0.85, 1, a)})`,
      }}
    >
      {[
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ].map(([cx, cy], i) => (
        <span
          key={i}
          style={{position: 'absolute', left: cx ? undefined : -7, right: cx ? -7 : undefined, top: cy ? undefined : -7, bottom: cy ? -7 : undefined, width: 11, height: 11, borderRadius: 6, background: C.mag}}
        />
      ))}
    </span>
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);

// ---------------- the BUT stamp ----------------
export const Stamp: React.FC<{t0: number; x: number; y: number; size?: number; rot?: number; text?: string; tout?: number; color?: string}> = ({t0, x, y, size = 1, rot = -9, text = 'BUT', tout, color = C.red}) => {
  const {t, fps} = useT();
  if (t < t0) return null;
  if (tout != null && t > tout + 0.4) return null;
  const a = spring({frame: (t - t0) * fps, fps, config: {damping: 13, stiffness: 320, mass: 0.6}});
  const sc = mix(2.6, 1, a);
  const op = clamp(a * 2.5) * (tout != null ? 1 - p(t, tout, 0.3, E.inCubic) : 1);
  const id = `stampnoise${Math.round(x)}${Math.round(y)}${text}`;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, zIndex: 50}}>
      <div style={{position: 'absolute', transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sc * size})`, opacity: op}}>
        <svg width={420} height={190} viewBox="0 0 420 190" style={{overflow: 'visible', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.25))'}}>
          <defs>
            <filter id={id}>
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.55" result="m" />
              <feComposite in="SourceGraphic" in2="m" operator="in" />
            </filter>
          </defs>
          <g filter={`url(#${id})`}>
            <rect x="8" y="8" width="404" height="174" rx="22" fill={color + '14'} stroke={color} strokeWidth="10" />
            <rect x="26" y="26" width="368" height="138" rx="12" fill="none" stroke={color} strokeWidth="4" />
            <text x="210" y="143" textAnchor="middle" fontFamily={F.sans} fontWeight={900} fontSize={128} fill={color} letterSpacing="4">
              {text}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};

// ---------------- icons ----------------
export const ZMark: React.FC<{size: number; glow?: boolean}> = ({size, glow}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.28,
      background: `linear-gradient(135deg, ${C.magHi} 0%, ${C.mag} 50%, ${C.magDeep} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: glow ? `0 0 ${size * 0.6}px rgba(226,63,208,0.65), inset 0 2px 0 rgba(255,255,255,0.35)` : 'inset 0 2px 0 rgba(255,255,255,0.35)',
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24">
      <path d="M5 5.5 H19 L6.5 18.5 H19" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

/** Ironclad Metalworks: the example business */
export const IronMark: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: 'linear-gradient(145deg, #5B5F68, #2B2E34)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.25)'}}>
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
      {/* anvil */}
      <path d="M3 7 H16 C18.5 7 20.5 8 21 10 C18.5 10 17 10.5 16.2 12 L14.5 14 H16.5 V16 H7.5 V14 H9.5 L8.2 11.5 C6 11.2 4 10 3 7 Z" fill="#E9ECF1" />
      <rect x="6" y="17" width="12" height="2.4" rx="0.8" fill="#E9ECF1" />
    </svg>
  </div>
);

export const GoogleG: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/** generic AI sparkle */
export const Spark: React.FC<{size: number; color?: string}> = ({size, color = C.mag}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 1.5 C12.8 7.2 16.8 11.2 22.5 12 C16.8 12.8 12.8 16.8 12 22.5 C11.2 16.8 7.2 12.8 1.5 12 C7.2 11.2 11.2 7.2 12 1.5 Z" fill={color} />
  </svg>
);

export const AIBadge: React.FC<{size: number; tone?: 'dark' | 'mag'}> = ({size, tone = 'dark'}) => (
  <div style={{width: size, height: size, borderRadius: size / 2, background: tone === 'mag' ? `linear-gradient(135deg, ${C.magHi}, ${C.magDeep})` : '#0F0F10', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <Spark size={size * 0.56} color="#fff" />
  </div>
);

export const IGIcon: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.28, background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
      <path d={INSTAGRAM_PATH} fill="#fff" />
    </svg>
  </div>
);

export const WAIcon: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.28, background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24">
      <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M8.6 7.6c.3-.6.6-.6.9-.6h.6c.2 0 .5.1.6.5l.8 1.9c.1.3 0 .5-.1.7l-.6.7c-.1.2-.2.4 0 .6.5.9 1.6 2.1 2.8 2.6.2.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5 0 .5-.2 1.5-1.1 2-1 .5-2.3.5-4.4-.6-2.6-1.4-4.2-3.9-4.5-4.9-.4-1.3 0-2.4.6-3.1Z" fill="#fff" />
    </svg>
  </div>
);

export const MailIcon: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.28, background: 'linear-gradient(135deg, #4F8BFF, #2A5BD7)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M3.8 7 L12 13 L20.2 7" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  </div>
);

export const FormIcon: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.28, background: 'linear-gradient(135deg, #FFB547, #F08A1C)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" fill="none" stroke="#fff" strokeWidth="2" />
      <path d="M8 8.5h8M8 12h8M8 15.5h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </div>
);

export const CookieIcon: React.FC<{size: number; crossed?: number}> = ({size, crossed = 0}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{overflow: 'visible'}}>
    <path d="M12 2.5a9.5 9.5 0 1 0 9.4 8.1 3 3 0 0 1-3.6-3.2 3 3 0 0 1-3.4-3.6A9.6 9.6 0 0 0 12 2.5Z" fill="#C98A4B" />
    {[
      [8, 9],
      [14, 13],
      [9, 15.5],
      [15.5, 17.5],
      [11.5, 11],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={1.2} fill="#6B3E1A" />
    ))}
    {crossed > 0 ? <path d={`M2 2 L${2 + 20 * crossed} ${2 + 20 * crossed}`} stroke={C.red} strokeWidth="2.8" strokeLinecap="round" /> : null}
  </svg>
);

export const Avatar: React.FC<{size: number; hue?: number; label?: string; anon?: boolean; P?: Pal}> = ({size, hue = 310, label, anon, P = LIGHT}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: anon ? (P.dk ? '#2C2630' : '#E6E1E7') : `linear-gradient(135deg, hsl(${hue},80%,72%), hsl(${hue + 25},70%,52%))`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: F.sans,
      fontWeight: 800,
      fontSize: size * 0.42,
      color: anon ? P.muted : '#fff',
      flexShrink: 0,
    }}
  >
    {anon ? '?' : label}
  </div>
);

export const CheckDot: React.FC<{size: number; draw?: number; bg?: string}> = ({size, draw = 1, bg = C.mag}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{flexShrink: 0}}>
    <circle cx="12" cy="12" r="12" fill={bg} />
    <path d="M6.8 12.4 L10.3 15.8 L17.4 8.6" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="16" strokeDashoffset={16 * (1 - draw)} />
  </svg>
);

/** radial spark burst */
export const Burst: React.FC<{t0: number; x: number; y: number; n?: number; r?: number; color?: string; size?: number}> = ({t0, x, y, n = 12, r = 180, color = C.magHi, size = 26}) => {
  const {t} = useT();
  const k = (t - t0) / 0.9;
  if (k < 0 || k > 1) return null;
  const pr = E.outExpo(k);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const ang = (i / n) * Math.PI * 2 + rnd(i) * 0.5;
        const rr = r * (0.6 + rnd(i + 9) * 0.5) * pr;
        const s = size * (0.5 + rnd(i + 3) * 0.6) * (1 - k * 0.6);
        return (
          <div key={i} style={{position: 'absolute', left: Math.cos(ang) * rr - s / 2, top: Math.sin(ang) * rr - s / 2, opacity: 1 - k, transform: `rotate(${k * 160 + i * 30}deg)`}}>
            {i % 3 === 0 ? <Spark size={s} color={color} /> : <div style={{width: s * 0.38, height: s * 0.38, borderRadius: 99, background: color}} />}
          </div>
        );
      })}
    </div>
  );
};

/** small helpers */
export const Bar: React.FC<{w: number | string; h?: number; c: string; r?: number; style?: React.CSSProperties}> = ({w, h = 14, c, r = 7, style}) => (
  <div style={{width: w, height: h, borderRadius: r, background: c, ...style}} />
);

export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

export {pal};
