// Static cover for reel #2. Key content sits inside the centre 1080x1440 so the profile-grid crop keeps it.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {AYAH, Background, Bs, Label, Rule} from './Reel';

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>
        <Img src={staticFile('shots/logo.png')} style={{width: 54, height: 54}} />
        <Label size={28}>Kur'an riječ po riječ</Label>
      </div>
      <div style={{fontFamily: F.serif, fontSize: 104, fontWeight: 600, lineHeight: 1.04, color: C.ink, marginTop: 34}}>
        Šta govoriš
        <br />
        <span style={{color: C.gold, fontStyle: 'italic', fontWeight: 700}}>u svakom rekatu?</span>
      </div>
    </div>
    {AYAH.map((w, i) => (
      <div key={i} style={{position: 'absolute', left: w.x - 160, top: 760, width: 320, textAlign: 'center', fontFamily: F.ar, fontSize: 112, lineHeight: 1.6, direction: 'rtl', whiteSpace: 'nowrap'}}>
        {w.ar.map((pt, k) => (
          <span key={k} style={{color: pt.c}}>
            {pt.t}
          </span>
        ))}
      </div>
    ))}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1030, textAlign: 'center'}}>
      <div style={{fontFamily: F.sans, fontSize: 46, fontWeight: 600, lineHeight: 1.55}}>
        <span style={{color: G.clan}}>Svaka </span>
        <span style={{color: G.imenica}}>hvala </span>
        <span style={{color: '#000'}}>neka je </span>
        <Bs parts={[{t: 'Allahu,', c: G.vlastita}]} dots={[G.prijedlog, G.vlastita]} size={46} />
        <br />
        <span style={{color: G.imenica}}>Gospodaru svjetova.</span>
      </div>
      <div style={{marginTop: 50}}>
        <Rule w={420} />
      </div>
      <div style={{display: 'inline-block', marginTop: 40, padding: '22px 44px', borderRadius: 999, background: `linear-gradient(135deg, #CFA544, ${C.gold} 55%, ${C.goldDeep})`, boxShadow: '0 16px 40px rgba(142,108,28,0.35)', fontFamily: F.sans, fontSize: 40, fontWeight: 700, color: '#fff'}}>kuran-rijecporijec.com</div>
    </div>
  </AbsoluteFill>
);
