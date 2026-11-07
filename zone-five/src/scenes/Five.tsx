// "Five apps, one business": part 1 is the chaos of five tools, part 2 tours the real
// Z-One platform (demo workspace "City Auto Care") inside one 3D browser frame.
import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {C, DARK, F} from '../theme';
import {T, wordAt} from '../timeline';
import {clamp, E, mix, p, rnd, useT} from '../anim';
import {ZLogo} from './Check';

const P = DARK;
const sp = (t: number, t0: number, fps: number, cfg = {damping: 18, stiffness: 110, mass: 0.9}) => (t <= t0 ? 0 : spring({frame: (t - t0) * fps, fps, config: cfg}));
const mono = (size: number, color: string = P.muted, extra: React.CSSProperties = {}): React.CSSProperties => ({fontFamily: F.mono, fontSize: size, color, letterSpacing: '0.04em', ...extra});
const sans = (size: number, weight: number, color: string = P.ink, extra: React.CSSProperties = {}): React.CSSProperties => ({fontFamily: F.sans, fontSize: size, fontWeight: weight, color, letterSpacing: size > 36 ? '-0.035em' : '-0.01em', lineHeight: 1.2, ...extra});

const Stage: React.FC<{children: React.ReactNode; origin?: string}> = ({children, origin = '50% 50%'}) => (
  <AbsoluteFill style={{perspective: 1700, perspectiveOrigin: origin}}>
    <AbsoluteFill style={{transformStyle: 'preserve-3d'}}>{children}</AbsoluteFill>
  </AbsoluteFill>
);

// ======================= PART 1: five apps =======================
type App = {name: string; color: string; icon: React.ReactNode; x: number; y: number; ry: number; word: string; beat: string; rows: React.ReactNode};
const Row: React.FC<{w: number; c?: string}> = ({w, c = '#2A2D31'}) => <div style={{height: 12, width: `${w}%`, borderRadius: 6, background: c, marginTop: 12}} />;
const APPS: App[] = [
  {
    name: 'Email',
    color: '#4F8BFF',
    word: 'email',
    beat: 'apps',
    x: 90,
    y: 560,
    ry: 14,
    icon: (
      <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
        <path d="M3.8 7 L12 13 L20.2 7" strokeLinejoin="round" />
      </svg>
    ),
    rows: (
      <>
        <div style={sans(18, 600, P.ink2)}>Winter tyres this Saturday?</div>
        <Row w={80} />
        <Row w={60} />
      </>
    ),
  },
  {
    name: 'WhatsApp',
    color: '#25D366',
    word: 'whatsapp',
    beat: 'apps',
    x: 560,
    y: 640,
    ry: -14,
    icon: (
      <svg width={30} height={30} viewBox="0 0 24 24">
        <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    ),
    rows: (
      <>
        <div style={{display: 'inline-block', padding: '8px 12px', borderRadius: 12, background: '#1F2C24', ...sans(17, 500, P.ink2)}}>Price for brake pads?</div>
        <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 10}}>
          <div style={{padding: '8px 12px', borderRadius: 12, background: '#2A2D31', ...sans(17, 500, P.muted)}}>will check…</div>
        </div>
      </>
    ),
  },
  {
    name: 'Spreadsheet',
    color: '#1D9A5B',
    word: 'spreadsheet',
    beat: 'apps',
    x: 300,
    y: 940,
    ry: 6,
    icon: (
      <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 10h16M4 15h16M10 4v16" />
      </svg>
    ),
    rows: (
      <div style={{display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 4}}>
        {['leads_FINAL_v3', 'status', 'who?', 'Marko P.', '??', '—', 'Lejla H.', 'called?', '—'].map((c, i) => (
          <div key={i} style={{padding: '6px 8px', background: i < 3 ? '#23262A' : '#1A1D20', ...mono(14, /\?|—/.test(c) ? C.red : P.ink2)}}>{c}</div>
        ))}
      </div>
    ),
  },
  {
    name: 'Tasks',
    color: '#D9A03A',
    word: 'five',
    beat: 'cracks',
    x: 640,
    y: 1010,
    ry: -10,
    icon: (
      <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2}>
        <path d="M5 12.5 L10 17 L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    rows: (
      <>
        <Row w={70} />
        <Row w={50} />
      </>
    ),
  },
  {
    name: 'Group chat',
    color: '#8E6CEF',
    word: 'apps',
    beat: 'cracks',
    x: 70,
    y: 1180,
    ry: 12,
    icon: (
      <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
        <path d="M4 5h16v10H9l-5 4z" strokeLinejoin="round" />
      </svg>
    ),
    rows: (
      <>
        <div style={sans(17, 500, P.ink2)}>Did anyone reply to Amra?</div>
        <Row w={40} />
      </>
    ),
  },
];

const Apps: React.FC = () => {
  const {t, fps} = useT();
  const tLogins = wordAt('logins', T.cracks) - 0.1;
  const tCrack = wordAt('cracks', T.cracks) - 0.3;
  const tGather = T.what + 0.2;
  const tout = T.this - 0.1;
  if (t > tout + 0.6) return null;
  const g = p(t, tGather, 1.4, E.inOutSoft); // all apps pulled into one place
  const fade = p(t, tout - 0.1, 0.5, E.inOut);
  const crack = p(t, tCrack, 0.5, E.outCubic);
  return (
    <AbsoluteFill style={{opacity: 1 - fade}}>
      <Stage origin="50% 50%">
        {APPS.map((a, i) => {
          const tin = a.beat === 'apps' ? wordAt(a.word, T.apps) - 0.15 : wordAt(a.word, T.cracks) - 0.15 + (i - 3) * 0.12;
          const s = sp(t, tin, fps);
          const k = t - tin;
          const jitter = t > tLogins && t < tGather ? Math.sin(t * 40 + i) * 3 : 0;
          const x = mix(a.x, 540 - 210, g);
          const y = mix(a.y, 760, g);
          return (
            <div key={a.name} style={{position: 'absolute', left: x + jitter, top: y, width: 420, transform: `translateZ(${mix(-700, 0, s) - g * 400}px) rotateY(${a.ry + Math.sin(k * 0.8 + i) * 3}deg) rotateX(${6 + Math.cos(k * 0.6 + i) * 2}deg) scale(${mix(1, 0.4, g)})`, opacity: clamp(s * 2) * (1 - g * 0.9)}}>
              <div style={{borderRadius: 18, background: `linear-gradient(180deg, ${P.card2}, ${P.card})`, border: `1px solid ${P.border}`, boxShadow: P.shadow, padding: '20px 22px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14}}>
                  <div style={{width: 48, height: 48, borderRadius: 12, background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{a.icon}</div>
                  <div style={sans(26, 600)}>{a.name}</div>
                  {/* "log in" lock, one per app */}
                  <div style={{marginLeft: 'auto', opacity: p(t, tLogins + i * 0.08, 0.3), display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px', borderRadius: 8, border: `1px solid ${P.border}`, ...mono(15, P.muted)}}>
                    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={P.muted} strokeWidth={2.4}>
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                    </svg>
                    log in
                  </div>
                </div>
                {a.rows}
              </div>
            </div>
          );
        })}
      </Stage>
      {/* the crack, and messages slipping through it */}
      {crack > 0 && g < 1 ? (
        <div style={{position: 'absolute', left: 60, right: 60, top: 1430, opacity: 1 - g}}>
          <svg width={960} height={40} viewBox="0 0 960 40" style={{overflow: 'visible'}}>
            <path d="M0 20 L120 18 L160 26 L240 14 L330 24 L420 12 L470 28 L560 16 L650 24 L720 10 L800 26 L880 18 L960 22" fill="none" stroke={C.mag} strokeWidth={3} strokeDasharray={1200} strokeDashoffset={1200 * (1 - crack)} style={{filter: 'drop-shadow(0 0 8px rgba(255,79,163,0.7))'}} />
          </svg>
        </div>
      ) : null}
      {['Quote request', 'Booking?', 'Call me back', 'Invoice', 'Winter tyres'].map((m, i) => {
        const k = clamp((t - tCrack - 0.1 - i * 0.18) / 1.2);
        if (k <= 0 || k >= 1 || g > 0.5) return null;
        const x0 = 140 + rnd(i + 4) * 700;
        return (
          <div key={m} style={{position: 'absolute', left: x0 + Math.sin(k * 6 + i) * 20, top: mix(1300, 1560, E.inCubic(k)), transform: `rotate(${(i % 2 ? 1 : -1) * k * 30}deg)`, opacity: 1 - k, padding: '10px 16px', borderRadius: 12, background: P.card2, border: `1px solid ${P.border}`, ...sans(20, 500, P.ink2)}}>
            {m}
          </div>
        );
      })}
      {/* one place: a single glowing frame the apps fall into */}
      {g > 0 ? <div style={{position: 'absolute', left: 540 - 300 * g, top: 860 - 190 * g, width: 600 * g, height: 380 * g, borderRadius: 22, border: `2px solid ${C.mag}`, boxShadow: `0 0 ${60 * g}px rgba(255,79,163,${0.35 * g})`, opacity: clamp(g * 2)}} /> : null}
    </AbsoluteFill>
  );
};

// ======================= PART 2: the platform, in one frame =======================
// camera: what part of a screenshot (normalised 0..1) fills the frame
type Cam = {cx: number; cy: number; z: number};
type Mark = {x: number; y: number; w: number; h: number; t0: number}; // pink outline, image-normalised
type Shot = {src: string; t0: number; label: string; from: Cam; to: Cam; marks?: Mark[]; click?: {x: number; y: number; t0: number}};

const FW = 980; // frame width
const FH = FW / 1.6; // screenshots are 16:10
const FX = 50;
const FY = 620;

const ScreenLayer: React.FC<{s: Shot; next: number}> = ({s, next}) => {
  const {t} = useT();
  const a = p(t, s.t0, 0.45, E.outCubic);
  const out = p(t, next - 0.25, 0.35, E.inOut);
  if (t < s.t0 - 0.05 || t > next + 0.2) return null;
  const k = p(t, s.t0, Math.max(0.6, next - s.t0), E.inOutSoft);
  const cam = {cx: mix(s.from.cx, s.to.cx, k), cy: mix(s.from.cy, s.to.cy, k), z: mix(s.from.z, s.to.z, k)};
  const iw = FW * cam.z;
  const ih = FH * cam.z;
  const ix = FW / 2 - cam.cx * iw;
  const iy = FH / 2 - cam.cy * ih;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: a * (1 - out)}}>
      <div style={{position: 'absolute', left: clamp(ix, FW - iw, 0), top: clamp(iy, FH - ih, 0), width: iw, height: ih}}>
        <Img src={staticFile(s.src)} style={{width: '100%', height: '100%', display: 'block'}} />
        {(s.marks || []).map((m, i) => {
          const d = p(t, m.t0, 0.5, E.outCubic);
          return d > 0 ? <div key={i} style={{position: 'absolute', left: `${m.x * 100}%`, top: `${m.y * 100}%`, width: `${m.w * 100}%`, height: `${m.h * 100}%`, borderRadius: 8, border: `3px solid ${C.mag}`, background: 'rgba(255,79,163,0.07)', opacity: d, transform: `scale(${mix(1.08, 1, d)})`, boxShadow: '0 0 0 4px rgba(255,79,163,0.12)'}} /> : null;
        })}
        {s.click ? <Cursor x={s.click.x} y={s.click.y} t0={s.click.t0} /> : null}
      </div>
    </div>
  );
};

const Cursor: React.FC<{x: number; y: number; t0: number}> = ({x, y, t0}) => {
  const {t} = useT();
  const a = p(t, t0 - 0.6, 0.6, E.outCubic);
  const press = t > t0 && t < t0 + 0.18;
  const rip = clamp((t - t0) / 0.6);
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, transform: `translate(${(1 - a) * 80}px, ${(1 - a) * 60}px)`, opacity: a}}>
      {rip > 0 && rip < 1 ? <div style={{position: 'absolute', left: -30 * rip, top: -30 * rip, width: 60 * rip, height: 60 * rip, borderRadius: 999, border: `3px solid ${C.mag}`, opacity: 1 - rip}} /> : null}
      <svg width={34} height={34} viewBox="0 0 24 24" style={{transform: `scale(${press ? 0.85 : 1})`, filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.35))'}}>
        <path d="M4 2 L4 19 L8.5 15 L11.5 21.5 L14 20.3 L11 14 L17 14 Z" fill="#111" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const SHOTS = (): Shot[] => {
  const tDraft = wordAt('drafts', T.ai) - 0.2;
  const tPost = wordAt('suggests', T.ai) - 0.2;
  const tChat = wordAt('team', T.tasks) - 0.15;
  return [
    {src: 'shots/dashboard.png', t0: T.this - 0.05, label: 'Z-ONE PLATFORM · CITY AUTO CARE', from: {cx: 0.5, cy: 0.5, z: 1}, to: {cx: 0.5, cy: 0.42, z: 1.12}},
    {src: 'shots/leads.png', t0: T.inbox - 0.1, label: '01 / INBOX', from: {cx: 0.55, cy: 0.5, z: 1.05}, to: {cx: 0.64, cy: 0.6, z: 1.75}, marks: [{x: 0.6, y: 0.335, w: 0.093, h: 0.655, t0: wordAt('inbox', T.inbox) - 0.2}]},
    {src: 'shots/board.png', t0: T.lead - 0.1, label: '02 / PIPELINE', from: {cx: 0.32, cy: 0.4, z: 1.7}, to: {cx: 0.8, cy: 0.4, z: 1.7}, marks: [{x: 0.718, y: 0.24, w: 0.124, h: 0.19, t0: wordAt('won', T.lead) - 0.1}]},
    {src: 'shots/bookings.png', t0: T.book - 0.1, label: '03 / BOOKINGS', from: {cx: 0.5, cy: 0.42, z: 1.15}, to: {cx: 0.55, cy: 0.42, z: 1.5}},
    {src: 'shots/lead_amra.png', t0: T.ai - 0.1, label: '04 / ASSISTANT · REPLY DRAFTS', from: {cx: 0.45, cy: 0.45, z: 1.3}, to: {cx: 0.38, cy: 0.52, z: 1.9}, click: {x: 0.255, y: 0.628, t0: tDraft + 0.5}},
    {src: 'shots/marketing.png', t0: tPost, label: '05 / ASSISTANT · POST IDEAS', from: {cx: 0.42, cy: 0.62, z: 1.7}, to: {cx: 0.78, cy: 0.6, z: 1.7}},
    {src: 'shots/tasks.png', t0: T.tasks - 0.1, label: '06 / TASKS', from: {cx: 0.38, cy: 0.3, z: 1.6}, to: {cx: 0.38, cy: 0.28, z: 1.8}},
    {src: 'shots/chat.png', t0: tChat, label: '07 / TEAM CHAT', from: {cx: 0.8, cy: 0.27, z: 1.9}, to: {cx: 0.84, cy: 0.27, z: 2.2}},
  ];
};

const Platform: React.FC = () => {
  const {t, fps} = useT();
  const tin = T.this - 0.1;
  const tOne = T.one - 0.1;
  if (t < tin - 0.05 || t > T.dev + 0.6) return null;
  const a = sp(t, tin, fps, {damping: 20, stiffness: 80, mass: 1});
  const shots = SHOTS();
  const back = p(t, tOne, 0.9, E.inOutSoft); // "one login, one place": the frame steps back
  const gone = p(t, T.dev - 0.2, 0.5, E.inOut);
  const sway = Math.sin((t - tin) * 0.5);
  const cur = [...shots].reverse().find((s) => t >= s.t0 - 0.05) || shots[0];
  return (
    <AbsoluteFill style={{opacity: 1 - gone}}>
      {/* section label above the frame */}
      <div style={{position: 'absolute', left: FX, right: FX, top: 520, display: 'flex', alignItems: 'center', gap: 14, opacity: clamp(a * 2) * (1 - back)}}>
        <ZLogo size={30} />
        <div key={cur.label} style={{...mono(22, P.ink2), opacity: p(t, cur.t0, 0.35)}}>{cur.label}</div>
      </div>
      <Stage origin="50% 45%">
        <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH + 40, transform: `translateZ(${mix(-900, 0, a) - back * 120}px) rotateX(${mix(35, 5, a) + back * 6}deg) rotateY(${sway * 3}deg) scale(${mix(1, 0.96, back)})`, opacity: clamp(a * 2)}}>
          <div style={{width: FW, borderRadius: 16, overflow: 'hidden', border: `1px solid rgba(255,255,255,0.14)`, boxShadow: P.shadow + ', 0 0 120px rgba(255,79,163,0.12)'}}>
            <div style={{height: 40, background: '#17191B', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px'}}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{width: 11, height: 11, borderRadius: 6, background: '#2E3135'}} />
              ))}
              <div style={{marginLeft: 18, flex: 1, height: 24, borderRadius: 6, background: '#0F1112', display: 'flex', alignItems: 'center', padding: '0 12px', ...mono(14, P.muted)}}>z-one.dev/app</div>
            </div>
            <div style={{position: 'relative', width: FW, height: FH, overflow: 'hidden', background: '#F7F7F5'}}>
              {shots.map((s, i) => (
                <ScreenLayer key={s.src} s={s} next={i + 1 < shots.length ? shots[i + 1].t0 : tOne + 0.4} />
              ))}
              {/* "one place": every screen, side by side */}
              {back > 0 ? (
                <div style={{position: 'absolute', inset: 0, background: '#F1F1EF', opacity: back, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, padding: 16}}>
                  {shots.map((s, i) => (
                    <div key={s.src} style={{borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 4px 14px rgba(0,0,0,0.08)', transform: `scale(${mix(0.6, 1, p(t, tOne + 0.3 + i * 0.06, 0.5, E.outBack))})`}}>
                      <Img src={staticFile(s.src)} style={{width: '100%', display: 'block'}} />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Stage>
      <Footer />
      {/* one login */}
      <OneLogin />
    </AbsoluteFill>
  );
};

/** a strip under the frame that reinforces each section */
const SOURCES = ['Instagram', 'Contact form', 'Booking', 'Walk-in', 'Facebook', 'Phone call', 'Email'];
const STAGES = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won'];
const Footer: React.FC = () => {
  const {t} = useT();
  const y = FY + FH + 120;
  const chips = (items: string[], t0: number, tout: number, hiLast = false) =>
    t >= t0 - 0.05 && t < tout + 0.4 ? (
      <div style={{position: 'absolute', left: FX, right: FX, top: y, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, opacity: 1 - p(t, tout, 0.35)}}>
        {items.map((s, i) => {
          const a = p(t, t0 + i * 0.1, 0.4, E.outCubic);
          const hi = hiLast && i === items.length - 1 && a > 0.9;
          return (
            <div key={s} style={{opacity: a, transform: `translateY(${(1 - a) * 14}px)`, padding: '10px 18px', borderRadius: 999, border: `1px solid ${hi ? C.mag : P.border}`, background: hi ? C.magSoft : P.card, ...sans(22, 500, hi ? P.ink : P.ink2)}}>
              {s}
            </div>
          );
        })}
      </div>
    ) : null;
  const tb = wordAt('bookings', T.book) - 0.1;
  return (
    <>
      {chips(SOURCES, T.inbox + 0.1, T.lead - 0.3)}
      {chips(STAGES, T.lead + 0.05, T.book - 0.3, true)}
      {t >= tb && t < T.ai + 0.2 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: p(t, tb, 0.4) * (1 - p(t, T.ai - 0.2, 0.35)), transform: `translateY(${(1 - p(t, tb, 0.5, E.outCubic)) * 16}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 22px', borderRadius: 16, background: P.card, border: `1px solid ${P.border}`, boxShadow: P.shadow}}>
            <div style={{width: 12, height: 12, borderRadius: 6, background: C.green}} />
            <div style={sans(24, 600)}>Booking confirmed</div>
            <div style={sans(22, 400, P.muted)}>Mon 08:30 · Tyre change</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

const OneLogin: React.FC = () => {
  const {t, fps} = useT();
  const t0 = T.one - 0.05;
  const a = sp(t, t0, fps);
  const out = p(t, wordAt('place', T.one) - 0.1, 0.4, E.inOut);
  if (t < t0 - 0.05 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: 290, top: 1300, width: 500, opacity: clamp(a * 2) * (1 - out), transform: `translateY(${(1 - a) * 30}px)`}}>
      <div style={{borderRadius: 16, background: P.card, border: `1px solid ${P.border}`, boxShadow: P.shadow, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 14}}>
        <ZLogo size={28} />
        <div style={sans(24, 600)}>Sign in</div>
        <div style={{marginLeft: 'auto', padding: '10px 18px', borderRadius: 8, background: C.mag, ...sans(20, 600, '#0B0C0D')}}>Continue →</div>
      </div>
    </div>
  );
};

// ======================= end card =======================
const End: React.FC = () => {
  const {t, fps} = useT();
  const tin = T.dev - 0.15;
  if (t < tin - 0.05) return null;
  const a = sp(t, tin, fps, {damping: 20, stiffness: 80, mass: 1});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, opacity: clamp(a * 2), transform: `translateY(${(1 - a) * 30}px) scale(${mix(0.9, 1, a)})`}}>
        <ZLogo size={110} />
        <div style={sans(108, 500)}>z-one.dev</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', ...mono(28, P.muted), opacity: p(t, tin + 0.4, 0.6)}}>The system behind your website.</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 980, display: 'flex', justifyContent: 'center', gap: 12, opacity: p(t, tin + 0.8, 0.6)}}>
        {['Inbox', 'Bookings', 'Assistant', 'Tasks', 'Team'].map((s) => (
          <div key={s} style={{padding: '10px 18px', borderRadius: 999, border: `1px solid ${P.border}`, ...sans(22, 500, P.ink2)}}>
            {s}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const FiveReel: React.FC = () => (
  <AbsoluteFill>
    <Apps />
    <Platform />
    <End />
  </AbsoluteFill>
);
