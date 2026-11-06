// Static cover. Key content sits inside the centre 1080x1440 so the profile-grid crop keeps it.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F} from './theme';
import {Background, Label, Rule} from './Reel';

const COVERS = ['brand/akida-ehlis-sunne.jpg', 'brand/kitabul-ilm.png', 'brand/lumatul-itikad.jpg'];

export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}>
      <Img src={staticFile('brand/logo-gold.png')} style={{width: 470}} />
      <div style={{marginTop: 26}}>
        <Label size={22}>Besplatna online akademija</Label>
      </div>
      <div style={{fontFamily: F.serif, fontSize: 104, fontWeight: 700, lineHeight: 1.04, color: C.cream, marginTop: 24}}>
        Knjigu
        <br />
        <span style={{color: C.goldLight, fontStyle: 'italic'}}>po knjigu.</span>
      </div>
    </div>
    {/* fanned book covers in perspective */}
    <AbsoluteFill style={{perspective: 1600}}>
      {COVERS.map((src, i) => {
        const k = i - 1;
        return (
          <div key={src} style={{position: 'absolute', left: 540 - 140 + k * 230, top: 830 + Math.abs(k) * 30, width: 280, height: 400, borderRadius: 10, overflow: 'hidden', border: '2px solid rgba(230,204,138,0.45)', boxShadow: '0 30px 60px rgba(0,0,0,0.55)', transform: `rotateY(${-k * 28}deg) translateZ(${k === 0 ? 80 : 0}px)`, zIndex: k === 0 ? 2 : 1}}>
            <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </div>
        );
      })}
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center'}}>
      <div style={{fontFamily: F.sans, fontSize: 30, fontWeight: 500, color: C.cream}}>Djela šejha Ibn Usejmina na bosanskom jeziku</div>
      <div style={{marginTop: 30}}>
        <Rule w={360} />
      </div>
      <div style={{fontFamily: F.sans, fontSize: 32, fontWeight: 700, color: C.goldLight, marginTop: 24}}>akademijaibnusejmin.ba</div>
    </div>
  </AbsoluteFill>
);
