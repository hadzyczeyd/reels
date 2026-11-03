// Static cover. Key content sits inside the centre 1080x1440 so the profile-grid crop keeps it.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './theme';
import {AYAH, Background, Label, Rule} from './Reel';

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
        <Img src={staticFile('shots/logo.png')} style={{width: 54, height: 54}} />
        <Label size={28}>Kur'an riječ po riječ</Label>
      </div>
      <div style={{fontFamily: F.serif, fontSize: 112, fontWeight: 600, lineHeight: 1.02, color: C.ink, marginTop: 34}}>
        Razumij
        <br />
        <span style={{color: C.gold, fontStyle: 'italic', fontWeight: 700}}>svaku riječ</span>
      </div>
    </div>
    {AYAH.map((w, i) => (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: w.x - 140, top: 760, width: 280, textAlign: 'center', fontFamily: F.ar, fontSize: 150, lineHeight: 1.5, direction: 'rtl', color: w.c}}>{w.ar}</div>
        <div style={{position: 'absolute', left: w.x - 1, top: 1060, width: 2, height: 60, background: w.c, opacity: 0.5}} />
        <div style={{position: 'absolute', left: w.x - 100, top: 1130, width: 200, background: C.paper, borderRadius: 22, border: `2px solid ${w.c}40`, boxShadow: C.shadow, padding: '20px 0', textAlign: 'center', fontFamily: F.sans, fontSize: 40, fontWeight: 700, color: w.c}}>{w.bs}</div>
      </React.Fragment>
    ))}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center'}}>
      <Rule w={420} />
      <div style={{display: 'inline-block', marginTop: 40, padding: '22px 44px', borderRadius: 999, background: `linear-gradient(135deg, #CFA544, ${C.gold} 55%, ${C.goldDeep})`, boxShadow: '0 16px 40px rgba(142,108,28,0.35)', fontFamily: F.sans, fontSize: 40, fontWeight: 700, color: '#fff'}}>kuran-rijecporijec.com</div>
    </div>
  </AbsoluteFill>
);
