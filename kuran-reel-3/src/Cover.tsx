// Static cover for the quiz reel. Key content sits inside the centre 1080x1440.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './theme';
import {Background, Label, ROUNDS, Rule} from './Reel';

export const Cover: React.FC = () => {
  const r = ROUNDS[0];
  return (
    <AbsoluteFill>
      <Background />
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
          <Img src={staticFile('shots/logo.png')} style={{width: 54, height: 54}} />
          <Label size={28}>Kviz · Kur'an riječ po riječ</Label>
        </div>
        <div style={{fontFamily: F.serif, fontSize: 116, fontWeight: 600, lineHeight: 1.02, color: C.ink, marginTop: 34}}>
          Glagol ili
          <br />
          <span style={{color: C.gold, fontStyle: 'italic', fontWeight: 700}}>imenica?</span>
        </div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 10}}>
          <div style={{fontFamily: F.ar, fontSize: 230, lineHeight: 1.45, direction: 'rtl', color: C.ink}}>{r.ar}</div>
          <div style={{position: 'absolute', right: -110, top: 70, width: 110, height: 110, borderRadius: 55, background: `linear-gradient(135deg, #CFA544, ${C.gold} 55%, ${C.goldDeep})`, boxShadow: '0 14px 30px rgba(142,108,28,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontSize: 80, fontWeight: 700, color: '#fff'}}>?</div>
        </div>
      </div>
      {r.opts.map((o, i) => (
        <div key={o} style={{position: 'absolute', left: 190, width: 700, top: 1100 + i * 125, display: 'flex', alignItems: 'center', height: 100, padding: '0 28px', boxSizing: 'border-box', borderRadius: 24, background: C.paper, boxShadow: C.shadow, border: `3px solid ${C.goldSoft}`}}>
          <div style={{width: 52, height: 52, borderRadius: 26, background: C.goldSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.sans, fontSize: 24, fontWeight: 800, color: C.goldDeep}}>{'ABC'[i]}</div>
          <div style={{fontFamily: F.sans, fontSize: 36, fontWeight: 600, color: C.ink, marginLeft: 22}}>{o}</div>
        </div>
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1490, textAlign: 'center'}}>
        <Rule w={360} />
        <div style={{fontFamily: F.sans, fontSize: 34, fontWeight: 700, color: C.goldDeep, marginTop: 26}}>kuran-rijecporijec.com</div>
      </div>
    </AbsoluteFill>
  );
};
