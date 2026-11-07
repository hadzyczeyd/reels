// Static cover: the real leads inbox in a 3D frame. Key content inside the centre 1080x1440.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, DARK, F} from './theme';
import {Background, ZLogo} from './scenes/Check';

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 90, right: 90, top: 300, textAlign: 'center'}}>
      <div style={{fontFamily: F.mono, fontSize: 22, letterSpacing: '0.14em', color: DARK.muted}}>EMAIL · WHATSAPP · SPREADSHEETS · TASKS · CHAT</div>
      <div style={{fontFamily: F.sans, fontSize: 112, fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1.0, color: DARK.ink, marginTop: 28}}>
        Five apps.
        <br />
        <span style={{color: C.mag}}>One place.</span>
      </div>
    </div>
    <div style={{position: 'absolute', inset: 0, perspective: 1700}}>
      <div style={{position: 'absolute', left: 70, top: 720, width: 940, transform: 'rotateX(16deg) rotateY(-8deg)', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)', boxShadow: DARK.shadow + ', 0 0 120px rgba(255,79,163,0.14)'}}>
        <div style={{height: 38, background: '#17191B', display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px'}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 11, height: 11, borderRadius: 6, background: '#2E3135'}} />
          ))}
        </div>
        <Img src={staticFile('shots/leads.png')} style={{width: 940, display: 'block'}} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
      <ZLogo size={40} />
      <div style={{fontFamily: F.mono, fontSize: 30, color: DARK.ink2}}>z-one.dev</div>
    </div>
  </AbsoluteFill>
);
