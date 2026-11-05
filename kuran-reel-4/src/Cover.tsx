// Static cover for reel #4. Key content sits inside the centre 1080x1440.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {Background, Label, Rule} from './Reel';

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
        <Img src={staticFile('shots/logo.png')} style={{width: 54, height: 54}} />
        <Label size={28}>Kur'an riječ po riječ</Label>
      </div>
      <div style={{fontFamily: F.serif, fontSize: 116, fontWeight: 600, lineHeight: 1.02, color: C.ink, marginTop: 34}}>
        Ista riječ,
        <br />
        <span style={{color: C.gold, fontStyle: 'italic', fontWeight: 700}}>tri sure.</span>
      </div>
      <div style={{fontFamily: F.ar, fontSize: 260, lineHeight: 1.45, direction: 'rtl', color: G.imenica, textShadow: `0 0 60px ${G.imenica}40`, marginTop: 10}}>رَبِّ</div>
      <div style={{fontFamily: F.sans, fontSize: 56, fontWeight: 700, color: G.imenica, marginTop: 150}}>Gospodar</div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 16, marginTop: 50}}>
        {['El-Fatiha', 'El-Felek', 'En-Nas'].map((s) => (
          <div key={s} style={{padding: '16px 30px', borderRadius: 999, background: C.paper, border: `2px solid ${C.line}`, boxShadow: C.shadow, fontFamily: F.sans, fontSize: 30, fontWeight: 700, color: C.ink}}>
            {s}
          </div>
        ))}
      </div>
      <div style={{marginTop: 60}}>
        <Rule w={360} />
      </div>
      <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 700, color: C.goldDeep, marginTop: 26}}>kuran-rijecporijec.com</div>
    </div>
  </AbsoluteFill>
);
