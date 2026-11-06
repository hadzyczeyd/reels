// Static cover. Key content inside the centre 1080x1440 (profile-grid safe).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, DARK, F} from './theme';
import {Background, ZLogo} from './scenes/Check';

const ITEMS = ['Loads in under 3 s on a phone', 'Shows up on Google', 'Mentioned in AI answers', 'Every inquiry in one place'];

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 90, right: 90, top: 330, textAlign: 'center'}}>
      <div style={{fontFamily: F.mono, fontSize: 24, letterSpacing: '0.18em', color: DARK.muted}}>WEBSITE CHECK · 30 SECONDS</div>
      <div style={{fontFamily: F.sans, fontSize: 104, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.02, color: DARK.ink, marginTop: 28}}>
        Does your website
        <br />
        <span style={{color: C.mag}}>pass all four?</span>
      </div>
    </div>
    <div style={{position: 'absolute', inset: 0, perspective: 1700}}>
      <div style={{position: 'absolute', left: 130, top: 760, width: 820, transform: 'rotateX(14deg) rotateY(-6deg)', borderRadius: 18, background: `linear-gradient(180deg, ${DARK.card2}, ${DARK.card})`, border: `1px solid ${DARK.border}`, boxShadow: DARK.shadow, padding: '28px 34px 18px'}}>
        {ITEMS.map((it, i) => (
          <div key={it} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '22px 0', borderTop: i ? `1px solid ${DARK.border}` : undefined}}>
            <div style={{width: 40, height: 40, borderRadius: 7, border: '2px solid rgba(255,255,255,0.25)'}} />
            <div style={{fontFamily: F.sans, fontSize: 33, fontWeight: 500, color: DARK.ink2, letterSpacing: '-0.01em'}}>{it}</div>
            <div style={{marginLeft: 'auto', fontFamily: F.mono, fontSize: 20, color: DARK.faint}}>0{i + 1}</div>
          </div>
        ))}
      </div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
      <ZLogo size={36} />
      <div style={{fontFamily: F.mono, fontSize: 28, color: DARK.muted}}>z-one.dev</div>
    </div>
  </AbsoluteFill>
);
