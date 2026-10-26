// Reusable mock UIs: the example client's website and the Z-One dashboard.
import React from 'react';
import {C, F, Pal} from '../theme';
import {clamp} from '../anim';
import {Avatar, Bar, IronMark, ZMark} from '../components/primitives';

export const txt = (size: number, weight: number, color: string, extra: React.CSSProperties = {}): React.CSSProperties => ({
  fontFamily: F.sans,
  fontSize: size,
  fontWeight: weight,
  color,
  letterSpacing: size > 40 ? '-0.03em' : '-0.01em',
  lineHeight: 1.2,
  whiteSpace: 'nowrap',
  ...extra,
});

/** Ironclad Metalworks website, designed at 860 x 500. build: 0 = wireframe, 1 = finished */
export const SiteMock: React.FC<{P: Pal; build?: number}> = ({P, build = 1}) => {
  const b = clamp(build);
  const sk = P.dk ? '#2A2430' : '#ECE8EC';
  return (
    <div style={{width: 860, height: 500, position: 'relative', background: P.dk ? '#121014' : '#FAFAFA'}}>
      {/* nav */}
      <div style={{height: 70, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 14}}>
        <IronMark size={40} />
        <div style={txt(24, 800, P.ink, {letterSpacing: '0.06em'})}>IRONCLAD</div>
        <div style={{marginLeft: 'auto', display: 'flex', gap: 26}}>
          {['Gates', 'Railings', 'Stairs', 'Contact'].map((l) => (
            <div key={l} style={txt(19, 600, P.muted)}>
              {l}
            </div>
          ))}
        </div>
      </div>
      {/* hero */}
      <div
        style={{
          margin: '0 24px',
          height: 270,
          borderRadius: 18,
          overflow: 'hidden',
          position: 'relative',
          background: 'linear-gradient(120deg, #1E2126 0%, #3A3F47 45%, #5E646E 100%)',
        }}
      >
        {/* brushed steel lines */}
        {Array.from({length: 18}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: 0, right: 0, top: i * 15, height: 1, background: 'rgba(255,255,255,0.04)'}} />
        ))}
        {/* sparks glow */}
        <div style={{position: 'absolute', right: 40, top: 40, width: 260, height: 190, background: 'radial-gradient(circle, rgba(255,170,60,0.55) 0%, rgba(255,120,40,0.15) 35%, rgba(0,0,0,0) 65%)'}} />
        <div style={{position: 'absolute', left: 40, top: 52}}>
          <div style={txt(62, 900, '#fff')}>Built to last.</div>
          <div style={txt(22, 500, 'rgba(255,255,255,0.75)', {marginTop: 12})}>Custom gates, railings &amp; steel fabrication</div>
          <div style={{marginTop: 26, display: 'inline-flex', padding: '14px 26px', borderRadius: 12, background: '#FF8A2A', ...txt(21, 800, '#fff')}}>Get a free quote</div>
        </div>
      </div>
      {/* service cards */}
      <div style={{display: 'flex', gap: 16, margin: '18px 24px 0'}}>
        {['Gates', 'Railings', 'Stairs'].map((l, i) => (
          <div key={l} style={{flex: 1, height: 112, borderRadius: 14, background: P.dk ? '#1C181F' : '#fff', border: `1.5px solid ${P.border}`, padding: 16, boxSizing: 'border-box'}}>
            <div style={{width: 38, height: 38, borderRadius: 10, background: ['#4A505A', '#666C76', '#2F333A'][i]}} />
            <div style={txt(20, 700, P.ink, {marginTop: 12})}>{l}</div>
          </div>
        ))}
      </div>
      {/* wireframe overlay */}
      {b < 1 ? (
        <div style={{position: 'absolute', inset: 0, background: P.dk ? '#121014' : '#FAFAFA', opacity: 1 - b, padding: 24, boxSizing: 'border-box'}}>
          <Bar w={220} h={30} c={sk} style={{marginBottom: 26}} />
          <div style={{height: 270, borderRadius: 18, border: `3px dashed ${C.mag}`, opacity: 0.6}} />
          <div style={{display: 'flex', gap: 16, marginTop: 18}}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{flex: 1, height: 112, borderRadius: 14, background: sk}} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};

/** Z-One platform dashboard, designed at 860 x 460 */
export const DashMock: React.FC<{P: Pal; active?: number; glow?: number}> = ({P, active = 0, glow = 0}) => {
  const items = ['Overview', 'Customers', 'Inbox', 'Assistant', 'Tasks', 'Team chat'];
  return (
    <div style={{width: 860, height: 460, display: 'flex', background: P.card}}>
      <div style={{width: 230, borderRight: `1.5px solid ${P.border}`, padding: '22px 16px', boxSizing: 'border-box', background: P.dk ? '#141116' : '#FBFAFB'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22}}>
          <ZMark size={34} glow={glow > 0} />
          <div style={txt(22, 800, P.ink)}>Z-One</div>
        </div>
        {items.map((l, i) => (
          <div
            key={l}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 12px',
              borderRadius: 10,
              marginBottom: 4,
              background: i === active ? (P.dk ? 'rgba(226,63,208,0.16)' : C.magSoft) : 'transparent',
            }}
          >
            <div style={{width: 12, height: 12, borderRadius: 4, background: i === active ? C.mag : P.faint}} />
            <div style={txt(19, i === active ? 700 : 600, i === active ? (P.dk ? C.magHi : C.magDeep) : P.muted)}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{flex: 1, padding: 24}}>
        <div style={txt(16, 700, P.muted, {textTransform: 'uppercase', letterSpacing: '0.1em'})}>Ironclad Metalworks · today</div>
        <div style={{display: 'flex', gap: 14, marginTop: 14}}>
          {[
            ['Visitors', '182'],
            ['Inquiries', '7'],
            ['Open tasks', '5'],
          ].map(([k, v]) => (
            <div key={k} style={{flex: 1, borderRadius: 14, border: `1.5px solid ${P.border}`, padding: '14px 16px', background: P.dk ? '#1E1A21' : '#fff'}}>
              <div style={txt(16, 600, P.muted)}>{k}</div>
              <div style={txt(38, 800, P.ink, {marginTop: 4})}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 16, borderRadius: 14, border: `1.5px solid ${P.border}`, height: 200, position: 'relative', overflow: 'hidden', background: P.dk ? '#1E1A21' : '#fff'}}>
          <svg width="100%" height="100%" viewBox="0 0 560 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="dashfill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={C.mag} stopOpacity="0.35" />
                <stop offset="100%" stopColor={C.mag} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 170 C60 160 90 150 140 140 S230 120 280 100 S380 80 430 60 S520 40 560 30 L560 200 L0 200 Z" fill="url(#dashfill)" />
            <path d="M0 170 C60 160 90 150 140 140 S230 120 280 100 S380 80 430 60 S520 40 560 30" fill="none" stroke={C.mag} strokeWidth="4" />
          </svg>
          <div style={{position: 'absolute', left: 16, top: 12, display: 'flex', alignItems: 'center', gap: 8}}>
            <Avatar size={24} label="M" hue={300} />
            <div style={txt(15, 600, P.muted)}>New lead · Mark Miller · just now</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** wraps a fixed-size mock and scales it to width w */
export const Fit: React.FC<{w: number; base: number; children: React.ReactNode}> = ({w, base, children}) => (
  <div style={{transform: `scale(${w / base})`, transformOrigin: '0 0'}}>{children}</div>
);
