// "30-second website check": four questions, then z-one.dev. Quiet z-one.dev look:
// near-black, Geist + Geist Mono, thin borders, pink only as an accent, cards floating in 3D.
import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {C, DARK, F} from '../theme';
import {T, tNext, wordAt} from '../timeline';
import {blink, clamp, E, mix, p, typed, useT} from '../anim';

const P = DARK;
const span = (id: string) => ({tin: T[id] - 0.05, tout: tNext(id) - 0.42});
const sp = (t: number, t0: number, fps: number, cfg = {damping: 18, stiffness: 100, mass: 0.9}) => (t <= t0 ? 0 : spring({frame: (t - t0) * fps, fps, config: cfg}));

// ---------------- shared ----------------
export const ZLogo: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size * (622 / 649)} viewBox="175 188 649 622">
    <g fill={C.mag}>
      <polygon points="192,188 824,188 824,445 700,578 483,578 735,326 432,326" />
      <polygon points="298,421 516,421 264,673 567,673 808,810 175,810 175,553" />
    </g>
  </svg>
);

export const Background: React.FC = () => {
  const {t} = useT();
  return (
    <AbsoluteFill style={{background: P.bg}}>
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${P.grid} 1px, transparent 1px), linear-gradient(90deg, ${P.grid} 1px, transparent 1px)`, backgroundSize: '72px 72px', maskImage: 'radial-gradient(ellipse at 50% 45%, black 20%, transparent 75%)'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% -10%, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 50%), radial-gradient(circle at ${20 + Math.sin(t * 0.2) * 6}% 92%, rgba(255,79,163,0.07) 0%, rgba(255,79,163,0) 40%)`}} />
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.05, mixBlendMode: 'overlay'}}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** scene envelope */
const Scene: React.FC<{tin: number; tout: number; children: React.ReactNode}> = ({tin, tout, children}) => {
  const {t} = useT();
  if (t < tin - 0.05 || t > tout + 0.6) return null;
  const a = p(t, tin, 0.6, E.outCubic);
  const e = p(t, tout, 0.5, E.inOut);
  return <AbsoluteFill style={{opacity: a * (1 - e), filter: e > 0.01 ? `blur(${e * 10}px)` : undefined}}>{children}</AbsoluteFill>;
};

/** 3D float: comes out of depth, then drifts gently */
const Float: React.FC<{tin: number; x: number; y: number; w: number; ry?: number; rx?: number; z?: number; children: React.ReactNode; drift?: number}> = ({tin, x, y, w, ry = -12, rx = 6, z = 0, children, drift = 1}) => {
  const {t, fps} = useT();
  const a = sp(t, tin, fps);
  const k = t - tin;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `translateZ(${mix(-700, z, a)}px) rotateY(${mix(ry * 2.5, ry, a) + Math.sin(k * 0.9) * 2.5 * drift}deg) rotateX(${rx + Math.cos(k * 0.7) * 2 * drift}deg)`, opacity: clamp(a * 1.8), transformStyle: 'preserve-3d'}}>
      {children}
    </div>
  );
};

const Stage: React.FC<{children: React.ReactNode; origin?: string}> = ({children, origin = '50% 50%'}) => (
  <AbsoluteFill style={{perspective: 1700, perspectiveOrigin: origin}}>
    <AbsoluteFill style={{transformStyle: 'preserve-3d'}}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

const Card: React.FC<{label?: string; children: React.ReactNode; pad?: string; glow?: number}> = ({label, children, pad = '26px 30px', glow = 0}) => (
  <div style={{borderRadius: 18, background: `linear-gradient(180deg, ${P.card2}, ${P.card})`, border: `1px solid ${glow > 0 ? `rgba(255,79,163,${0.2 + 0.4 * glow})` : P.border}`, boxShadow: P.shadow + (glow > 0 ? `, 0 0 ${50 * glow}px rgba(255,79,163,${0.25 * glow})` : ''), padding: pad, position: 'relative', overflow: 'hidden'}}>
    {label ? <div style={{fontFamily: F.mono, fontSize: 20, letterSpacing: '0.04em', color: P.muted, marginBottom: 18}}>{label}</div> : null}
    {children}
  </div>
);

const mono = (size: number, color: string = P.muted, extra: React.CSSProperties = {}): React.CSSProperties => ({fontFamily: F.mono, fontSize: size, color, letterSpacing: '0.02em', ...extra});
const sans = (size: number, weight: number, color: string = P.ink, extra: React.CSSProperties = {}): React.CSSProperties => ({fontFamily: F.sans, fontSize: size, fontWeight: weight, color, letterSpacing: size > 36 ? '-0.035em' : '-0.01em', lineHeight: 1.2, ...extra});

const Check: React.FC<{size: number; on: number; tone?: string}> = ({size, on, tone = C.mag}) => (
  <div style={{width: size, height: size, borderRadius: 7, border: `2px solid ${on > 0.5 ? tone : 'rgba(255,255,255,0.22)'}`, background: on > 0.5 ? tone : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 24 24">
      <path d="M5 12.5 L10 17 L19 7.5" fill="none" stroke="#0B0C0D" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22" strokeDashoffset={22 * (1 - clamp((on - 0.5) * 2))} />
    </svg>
  </div>
);

// ---------------- progress strip: 01 02 03 04 ----------------
const QS = ['Speed', 'Google', 'AI answers', 'Inquiries'];
const QIDS = ['q1', 'q2', 'q3', 'q4'];
const Strip: React.FC = () => {
  const {t} = useT();
  const tin = T.q1 - 0.1;
  const tout = T.fix - 0.3;
  if (t < tin || t > tout + 0.6) return null;
  const a = p(t, tin, 0.5) * (1 - p(t, tout, 0.5));
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: 470, display: 'flex', gap: 12, opacity: a}}>
      {QS.map((q, i) => {
        const on = t >= T[QIDS[i]] - 0.1;
        const cur = on && (i === 3 ? t < T.said : t < T[QIDS[i + 1]] - 0.1);
        return (
          <div key={q} style={{flex: 1}}>
            <div style={{height: 3, borderRadius: 2, background: cur ? C.mag : on ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.12)'}} />
            <div style={mono(19, cur ? P.ink : on ? P.ink2 : P.faint, {marginTop: 12})}>
              0{i + 1} {q}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------------- hook: 30-second timer ----------------
const Hook: React.FC = () => {
  const {t, fps} = useT();
  const {tout} = span('hook');
  const a = sp(t, -0.4, fps);
  const left = 30 - clamp((t - 0.6) / 3.6) * 3;
  const R = 230;
  return (
    <Scene tin={-0.6} tout={tout}>
      <Stage>
        <div style={{position: 'absolute', left: 540 - 280, top: 600, width: 560, height: 560, transform: `translateZ(${mix(-500, 0, a)}px) rotateX(${mix(30, 10, a)}deg)`, opacity: clamp(a * 2)}}>
          <svg width={560} height={560} viewBox="0 0 560 560">
            <circle cx="280" cy="280" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
            {Array.from({length: 60}).map((_, i) => {
              const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
              const r0 = R - (i % 5 === 0 ? 22 : 12);
              return <line key={i} x1={280 + Math.cos(ang) * r0} y1={280 + Math.sin(ang) * r0} x2={280 + Math.cos(ang) * R} y2={280 + Math.sin(ang) * R} stroke={i % 5 === 0 ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.12)'} strokeWidth={i % 5 === 0 ? 3 : 2} />;
            })}
            <circle cx="280" cy="280" r={R + 18} fill="none" stroke={C.mag} strokeWidth="4" strokeLinecap="round" strokeDasharray={2 * Math.PI * (R + 18)} strokeDashoffset={2 * Math.PI * (R + 18) * (1 - left / 30)} transform="rotate(-90 280 280)" />
          </svg>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={sans(170, 500, P.ink, {fontVariantNumeric: 'tabular-nums'})}>{Math.ceil(left)}</div>
            <div style={mono(24, P.muted, {marginTop: 4})}>seconds</div>
          </div>
        </div>
      </Stage>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', ...mono(22, P.muted, {letterSpacing: '0.18em'}), opacity: p(t, 0.8, 0.8)}}>WEBSITE CHECK · 4 QUESTIONS</div>
    </Scene>
  );
};

// ---------------- Q1 speed ----------------
const Q1: React.FC = () => {
  const {t, fps} = useT();
  const {tin, tout} = span('q1');
  const a = sp(t, tin, fps);
  const load = clamp((t - tin - 0.8) / 2.4);
  const secs = load * 2.8;
  const loaded = load >= 1;
  return (
    <Scene tin={tin} tout={tout}>
      <Stage origin="50% 55%">
        {/* phone */}
        <div style={{position: 'absolute', left: 120, top: 600, width: 360, height: 740, transform: `translateZ(${mix(-600, 0, a)}px) rotateY(${mix(40, 18, a) + Math.sin((t - tin) * 0.8) * 2}deg) rotateX(5deg)`, opacity: clamp(a * 2), transformStyle: 'preserve-3d'}}>
          {[14, 9, 4].map((z) => (
            <div key={z} style={{position: 'absolute', inset: 0, borderRadius: 52, background: '#050506', transform: `translateZ(${-z}px)`}} />
          ))}
          <div style={{position: 'absolute', inset: 0, borderRadius: 52, background: '#050506', border: '1px solid rgba(255,255,255,0.14)', padding: 12, boxSizing: 'border-box', boxShadow: P.shadow}}>
            <div style={{width: '100%', height: '100%', borderRadius: 42, overflow: 'hidden', background: P.card, position: 'relative'}}>
              <div style={{height: 4, width: `${load * 100}%`, background: C.mag}} />
              <div style={{padding: 22}}>
                {loaded ? (
                  <>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                      <div style={{width: 22, height: 22, borderRadius: 6, background: '#2a2d31'}} />
                      <div style={sans(15, 600)}>City Auto Care</div>
                    </div>
                    <div style={sans(34, 600, P.ink, {marginTop: 40})}>Car service you can book online.</div>
                    <div style={{marginTop: 22, display: 'inline-block', padding: '10px 16px', borderRadius: 6, background: P.ink, ...sans(14, 600, '#0B0C0D')}}>Book a slot →</div>
                    <div style={{marginTop: 36, height: 150, borderRadius: 12, background: 'linear-gradient(135deg, #1e2124, #2b2f33)'}} />
                  </>
                ) : (
                  [0.4, 0.9, 0.7, 0.5, 0.95, 0.6].map((w, i) => (
                    <div key={i} style={{height: i === 4 ? 150 : 18, width: `${w * 100}%`, borderRadius: 6, marginTop: i === 0 ? 4 : 22, background: `linear-gradient(90deg, #1c1f22 ${((t * 80) % 200) - 100}%, #24272b ${((t * 80) % 200) - 50}%, #1c1f22 ${(t * 80) % 200}%)`}} />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
        {/* stopwatch */}
        <Float tin={tin + 0.5} x={540} y={760} w={430} ry={-14} z={60}>
          <Card label="01 / LOAD TIME · MOBILE">
            <div style={sans(110, 500, P.ink, {fontVariantNumeric: 'tabular-nums'})}>
              {secs.toFixed(1)}
              <span style={sans(46, 400, P.muted)}> s</span>
            </div>
            <div style={{position: 'relative', height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.08)', marginTop: 18}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(secs / 4) * 100}%`, borderRadius: 4, background: P.ink2}} />
              <div style={{position: 'absolute', left: '75%', top: -10, bottom: -10, width: 2, background: C.mag}} />
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14, ...mono(18)}}>
              <span>0 s</span>
              <span style={{color: C.mag, marginRight: 60}}>3 s</span>
            </div>
          </Card>
        </Float>
      </Stage>
    </Scene>
  );
};

// ---------------- Q2 google ----------------
const RESULTS: [string, string][] = [
  ['City Auto Care', 'cityautocare.com'],
  ['QuickFix Garage', 'quickfixgarage.com'],
];
const Q2: React.FC = () => {
  const {t} = useT();
  const {tin, tout} = span('q2');
  const tq = tin + 0.5;
  const tRes = wordAt('city', T.q2) - 0.3;
  const tYou = wordAt('show', T.q2) - 0.2;
  return (
    <Scene tin={tin} tout={tout}>
      <Stage origin="50% 40%">
        <Float tin={tin} x={110} y={620} w={860} ry={-8} rx={10}>
          <Card label="02 / SEARCH" pad="28px 32px 34px">
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px', borderRadius: 999, border: `1px solid ${P.border}`, background: '#0E1012'}}>
              <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={P.muted} strokeWidth={2}>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" strokeLinecap="round" />
              </svg>
              <div style={sans(30, 400)}>
                {typed('car service near me', t, tq, 26)}
                <span style={{display: 'inline-block', width: 2, height: 30, marginLeft: 3, background: P.ink, opacity: blink(t), verticalAlign: 'middle'}} />
              </div>
            </div>
            {/* the slot that should be yours */}
            <div style={{marginTop: 30, opacity: p(t, tYou, 0.5), transform: `translateY(${(1 - p(t, tYou, 0.6, E.outCubic)) * 16}px)`}}>
              <div style={{padding: '20px 22px', borderRadius: 14, border: `2px dashed ${C.mag}`, background: C.magTint}}>
                <div style={mono(18, C.magHi)}>yourbusiness.com</div>
                <div style={sans(32, 600, P.ink, {marginTop: 6})}>Your business?</div>
              </div>
            </div>
            {RESULTS.map(([n, u], i) => {
              const a = p(t, tRes + i * 0.2, 0.6, E.outCubic);
              return (
                <div key={n} style={{marginTop: 26, opacity: a, transform: `translateY(${(1 - a) * 16}px)`}}>
                  <div style={mono(18)}>{u}</div>
                  <div style={sans(32, 500, '#8AB4F8', {marginTop: 4})}>{n}</div>
                </div>
              );
            })}
          </Card>
        </Float>
      </Stage>
    </Scene>
  );
};

// ---------------- Q3 AI answers ----------------
const Q3: React.FC = () => {
  const {t} = useT();
  const {tin, tout} = span('q3');
  const ta = wordAt('chatgpt', T.q3) + 0.2;
  const tYou = wordAt('mention', T.q3) - 0.1;
  const ans = 'Here are a few well-rated options near you:';
  return (
    <Scene tin={tin} tout={tout}>
      <Stage origin="50% 40%">
        <Float tin={tin} x={110} y={600} w={860} ry={8} rx={8}>
          <Card label="03 / AI ANSWER" pad="28px 32px 34px">
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <div style={{padding: '16px 22px', borderRadius: 18, background: '#1F2225', ...sans(28, 500)}}>{typed("Who's the best car service near me?", t, tin + 0.3, 30)}</div>
            </div>
            <div style={{display: 'flex', gap: 18, marginTop: 30}}>
              <div style={{width: 44, height: 44, borderRadius: 22, background: P.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                <svg width={24} height={24} viewBox="0 0 24 24">
                  <path d="M12 2 C12.8 7.2 16.8 11.2 22 12 C16.8 12.8 12.8 16.8 12 22 C11.2 16.8 7.2 12.8 2 12 C7.2 11.2 11.2 7.2 12 2 Z" fill="#0B0C0D" />
                </svg>
              </div>
              <div style={{flex: 1}}>
                <div style={sans(28, 400, P.ink2, {lineHeight: 1.4})}>{typed(ans, t, ta, 60)}</div>
                {['City Auto Care', 'QuickFix Garage'].map((n, i) => {
                  const a = p(t, ta + 0.9 + i * 0.25, 0.5, E.outCubic);
                  return (
                    <div key={n} style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 18, opacity: a}}>
                      <div style={mono(22)}>{i + 1}.</div>
                      <div style={sans(30, 500)}>{n}</div>
                    </div>
                  );
                })}
                <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 18, opacity: p(t, tYou, 0.5), padding: '12px 16px', borderRadius: 12, border: `2px dashed ${C.mag}`, background: C.magTint, width: 'fit-content'}}>
                  <div style={mono(22, C.magHi)}>3.</div>
                  <div style={sans(30, 600)}>…you?</div>
                </div>
              </div>
            </div>
          </Card>
        </Float>
      </Stage>
    </Scene>
  );
};

// ---------------- Q4 where did the inquiry go? ----------------
const DEST = [
  {label: 'Email', x: 150},
  {label: 'WhatsApp', x: 430},
  {label: 'Spreadsheet', x: 710},
];
const Q4: React.FC = () => {
  const {t, fps} = useT();
  const {tin, tout} = span('q4');
  const tSplit = wordAt('inquiry', T.q4) + 0.2;
  const tQ = wordAt('where', T.q4) - 0.2;
  const a = sp(t, tin, fps);
  const k = p(t, tSplit, 1.3, E.inOutSoft);
  return (
    <Scene tin={tin} tout={tout}>
      <Stage origin="50% 40%">
        {/* the inquiry, from the site's own example data */}
        <div style={{position: 'absolute', left: 190, top: 600, width: 700, transform: `translateZ(${mix(-600, 40, a)}px) rotateX(10deg)`, opacity: clamp(a * 2) * (1 - k * 0.7)}}>
          <Card label="04 / NEW LEAD · WEBSITE">
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div style={{width: 56, height: 56, borderRadius: 28, background: '#2a2d31', display: 'flex', alignItems: 'center', justifyContent: 'center', ...sans(24, 600)}}>A</div>
              <div>
                <div style={sans(30, 600)}>Amra K.</div>
                <div style={sans(26, 400, P.ink2, {marginTop: 4})}>Winter tyres this Saturday?</div>
              </div>
              <div style={{marginLeft: 'auto', width: 12, height: 12, borderRadius: 6, background: C.blue}} />
            </div>
          </Card>
        </div>
        {/* it scatters: ghost copies drift to three places */}
        {DEST.map((d, i) => {
          const gx = mix(540, d.x + 110, k);
          const gy = mix(700, 1080, k);
          return (
            <div key={d.label} style={{position: 'absolute', left: gx - 130, top: gy - 40, width: 260, transform: `translateZ(${mix(40, -80, k)}px) rotate(${(i - 1) * 8 * k}deg)`, opacity: k > 0 ? (1 - p(t, tSplit + 1.6, 0.6)) * 0.85 : 0}}>
              <div style={{padding: '14px 18px', borderRadius: 12, background: P.card2, border: `1px solid ${P.border}`, ...sans(20, 500, P.ink2)}}>Winter tyres this Saturday?</div>
            </div>
          );
        })}
        {DEST.map((d, i) => {
          const b = p(t, tSplit + 0.6 + i * 0.15, 0.6, E.outCubic);
          return (
            <div key={d.label} style={{position: 'absolute', left: d.x, top: 1140, width: 220, textAlign: 'center', opacity: b, transform: `translateZ(${mix(-200, 0, b)}px)`}}>
              <div style={{height: 120, borderRadius: 16, border: `1px solid ${P.border}`, background: P.card, display: 'flex', alignItems: 'center', justifyContent: 'center', ...sans(28, 500, P.ink2)}}>{d.label}</div>
              <div style={{...sans(64, 400, C.mag), marginTop: 18, opacity: p(t, tQ + i * 0.12, 0.4)}}>?</div>
            </div>
          );
        })}
      </Stage>
    </Scene>
  );
};

// ---------------- the checklist: "no" → fixed ----------------
const ITEMS = ['Loads in under 3 s on a phone', 'Shows up on Google', 'Mentioned in AI answers', 'Every inquiry in one place'];
const Checklist: React.FC = () => {
  const {t, fps} = useT();
  const tin = T.said - 0.05;
  const tFix = T.fix + 0.1;
  const tLogo = wordAt('zonedev', T.fix) - 0.35;
  const tout = tLogo;
  if (t < tin - 0.05 || t > tout + 0.7) return null;
  const a = sp(t, tin, fps);
  const e = p(t, tout, 0.6, E.inOut);
  const tNo = wordAt('no', T.said) - 0.05;
  return (
    <AbsoluteFill style={{opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 10}px)` : undefined}}>
      <Stage origin="50% 45%">
        <div style={{position: 'absolute', left: 120, top: 600, width: 840, transform: `translateZ(${mix(-700, 0, a) - e * 300}px) rotateX(${mix(28, 12, a)}deg) rotateY(${Math.sin((t - tin) * 0.6) * 4}deg)`, opacity: clamp(a * 2)}}>
          <Card label="YOUR WEBSITE · CHECKLIST" pad="30px 34px 22px">
            {ITEMS.map((it, i) => {
              const on = p(t, tFix + i * 0.35, 0.45);
              const nudge = t > tNo && t < tFix ? clamp(1 - Math.abs(((t - tNo) % 1.6) - 0.3 - i * 0.25) / 0.25) : 0;
              return (
                <div key={it} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '24px 0', borderTop: i ? `1px solid ${P.border}` : undefined}}>
                  <div style={{boxShadow: nudge > 0 ? `0 0 0 ${4 * nudge}px rgba(255,79,163,0.35)` : undefined, borderRadius: 8}}>
                    <Check size={42} on={on} />
                  </div>
                  <div style={sans(34, 500, on > 0.5 ? P.ink : P.ink2)}>{it}</div>
                  <div style={{marginLeft: 'auto', ...mono(20, on > 0.5 ? C.mag : P.faint)}}>0{i + 1}</div>
                </div>
              );
            })}
          </Card>
        </div>
      </Stage>
    </AbsoluteFill>
  );
};

// ---------------- z-one.dev, quietly ----------------
const Brand: React.FC = () => {
  const {t, fps} = useT();
  const tin = wordAt('zonedev', T.fix) - 0.3;
  const tout = T.end - 0.4;
  if (t < tin - 0.05 || t > tout + 0.7) return null;
  const a = sp(t, tin, fps, {damping: 20, stiffness: 80, mass: 1});
  const b = sp(t, tin + 0.5, fps);
  const e = p(t, tout, 0.6, E.inOut);
  return (
    <AbsoluteFill style={{opacity: 1 - e, filter: e > 0.01 ? `blur(${e * 10}px)` : undefined}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: clamp(a * 2), transform: `translateY(${(1 - a) * 30}px)`}}>
        <ZLogo size={84} />
        <div style={sans(84, 500, P.ink)}>z-one.dev</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', ...mono(24, P.muted), opacity: p(t, tin + 0.4, 0.6)}}>Your website, and everything after the click.</div>
      <Stage origin="50% 30%">
        <div style={{position: 'absolute', left: 120, top: 820, width: 840, transform: `translateZ(${mix(-500, 0, b)}px) rotateX(${mix(35, 16, b)}deg) rotateY(${Math.sin((t - tin) * 0.7) * 3}deg)`, opacity: clamp(b * 2)}}>
          <div style={{borderRadius: 14, overflow: 'hidden', border: `1px solid ${P.border}`, boxShadow: P.shadow + ', 0 0 80px rgba(255,79,163,0.10)'}}>
            <div style={{height: 34, background: '#141618', display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px'}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 10, height: 10, borderRadius: 5, background: '#2E3135'}} />
              ))}
              <div style={{marginLeft: 16, ...mono(14, P.muted)}}>z-one.dev</div>
            </div>
            <Img src={staticFile('shots/d_home.png')} style={{width: 840, display: 'block'}} />
          </div>
        </div>
      </Stage>
    </AbsoluteFill>
  );
};

// ---------------- end: how many did you pass? ----------------
const End: React.FC = () => {
  const {t, fps} = useT();
  const tin = T.end - 0.05;
  if (t < tin - 0.05) return null;
  const a = sp(t, tin, fps);
  const tCom = wordAt('comments', T.end) - 0.6;
  const posted = t > tCom + 0.9;
  return (
    <AbsoluteFill>
      <Stage origin="50% 40%">
        <div style={{position: 'absolute', left: 290, top: 560, width: 500, transform: `translateZ(${mix(-600, 0, a)}px) rotateX(${mix(30, 10, a)}deg) rotateY(${Math.sin((t - tin) * 0.8) * 4}deg)`, opacity: clamp(a * 2)}}>
          <Card label="YOUR SCORE" pad="30px 34px 36px">
            <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6}}>
              <div style={sans(230, 500, C.mag, {lineHeight: 1})}>?</div>
              <div style={sans(120, 400, P.muted, {lineHeight: 1})}>/4</div>
            </div>
            <div style={{display: 'flex', gap: 10, justifyContent: 'center', marginTop: 24}}>
              {[0, 1, 2, 3].map((i) => (
                <Check key={i} size={34} on={0} />
              ))}
            </div>
          </Card>
        </div>
      </Stage>
      {/* comment box */}
      <div style={{position: 'absolute', left: 120, right: 120, top: 1150, opacity: p(t, tCom - 0.3, 0.5), transform: `translateY(${(1 - p(t, tCom - 0.3, 0.6, E.outCubic)) * 20}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', borderRadius: 16, background: P.card, border: `1px solid ${P.border}`}}>
          <div style={{width: 46, height: 46, borderRadius: 23, background: '#2a2d31'}} />
          <div style={sans(32, 500)}>
            {typed('3/4', t, tCom + 0.1, 6)}
            {!posted ? <span style={{display: 'inline-block', width: 2, height: 30, marginLeft: 3, background: P.ink, opacity: blink(t), verticalAlign: 'middle'}} /> : null}
          </div>
          <div style={{marginLeft: 'auto', ...sans(24, 600, posted ? P.muted : C.mag)}}>{posted ? 'Posted' : 'Post'}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, opacity: p(t, tin + 0.8, 0.6)}}>
        <ZLogo size={30} />
        <div style={mono(24, P.muted)}>z-one.dev</div>
      </div>
    </AbsoluteFill>
  );
};

export const CheckReel: React.FC = () => (
  <AbsoluteFill>
    <Hook />
    <Strip />
    <Q1 />
    <Q2 />
    <Q3 />
    <Q4 />
    <Checklist />
    <Brand />
    <End />
  </AbsoluteFill>
);

