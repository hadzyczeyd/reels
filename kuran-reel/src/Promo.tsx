// Instagram feed post, 1080x1350 (4:5). Everything important stays inside x 70–1010, so the
// 3:4 profile-grid crop (≈34 px off each side) cuts nothing.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, F, G} from './theme';
import {Label} from './Reel';

const STAR = 'M50 8 L61 28 L84 22 L78 45 L98 56 L78 67 L84 90 L61 84 L50 104 L39 84 L16 90 L22 67 L2 56 L22 45 L16 22 L39 28 Z';

const Icon: React.FC<{d: React.ReactNode}> = ({d}) => (
  <div style={{width: 70, height: 70, borderRadius: 35, background: C.goldSoft, border: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
    <svg width={36} height={36} viewBox="0 0 24 24" fill="none" stroke={C.goldDeep} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  </div>
);

const FEATURES: {icon: React.ReactNode; title: string; text: React.ReactNode}[] = [
  {
    icon: (
      <>
        <circle cx="7" cy="8" r="2.6" fill={G.glagol} stroke="none" />
        <circle cx="16.5" cy="7" r="2.6" fill={G.imenica} stroke="none" />
        <circle cx="12" cy="15.5" r="2.6" fill={G.negacija} stroke="none" />
      </>
    ),
    title: 'Boja otkriva ulogu',
    text: (
      <>
        <span style={{color: G.glagol, fontWeight: 600}}>glagol</span>, <span style={{color: G.imenica, fontWeight: 600}}>imenica</span>, <span style={{color: G.negacija, fontWeight: 600}}>negacija</span>…
        <br />
        vidiš je na prvi pogled
      </>
    ),
  },
  {
    icon: (
      <>
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        <path d="M15.5 9a4 4 0 0 1 0 6" />
        <path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
      </>
    ),
    title: 'Izgovor na dodir',
    text: (
      <>
        dodirni riječ i čuj je,
        <br />
        ili preslušaj cijeli ajet
      </>
    ),
  },
  {
    icon: (
      <>
        <path d="M3.5 5.5c3-1 5.8-.6 8.5 1.2v12.6c-2.7-1.8-5.5-2.2-8.5-1.2z" />
        <path d="M20.5 5.5c-3-1-5.8-.6-8.5 1.2v12.6c2.7-1.8 5.5-2.2 8.5-1.2z" />
      </>
    ),
    title: 'Pouzdan izvor',
    text: (
      <>
        originalni arapski tekst
        <br />
        i Mehanovićev prijevod
      </>
    ),
  },
];

export const Promo: React.FC = () => (
  <AbsoluteFill style={{background: C.bg}}>
    {/* paper + faint star pattern, fading towards the centre */}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(255,253,246,1) 0%, rgba(246,244,239,0) 65%)'}} />
    <svg width={1080} height={1350} style={{position: 'absolute', inset: 0, opacity: 0.08}}>
      <defs>
        <pattern id="pstars" width="112" height="112" patternUnits="userSpaceOnUse">
          <path d={STAR} fill="none" stroke={C.gold} strokeWidth="2" transform="translate(6 0)" />
          <circle cx="56" cy="56" r="6" fill="none" stroke={C.gold} strokeWidth="2" />
        </pattern>
        <radialGradient id="pfade" cx="50%" cy="45%" r="62%">
          <stop offset="40%" stopColor="#000" />
          <stop offset="100%" stopColor="#fff" />
        </radialGradient>
        <mask id="pm">
          <rect width="1080" height="1350" fill="url(#pfade)" />
        </mask>
      </defs>
      <rect width="1080" height="1350" fill="url(#pstars)" mask="url(#pm)" />
    </svg>

    {/* brand */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 66, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <Img src={staticFile('shots/logo.png')} style={{width: 46, height: 46}} />
      <Label size={24}>Kur'an riječ po riječ</Label>
    </div>

    {/* headline */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 128, textAlign: 'center', fontFamily: F.serif, fontSize: 98, fontWeight: 600, lineHeight: 1.0, color: C.ink}}>
      Razumij Kur'an
      <br />
      <span style={{color: C.gold, fontStyle: 'italic', fontWeight: 700}}>riječ po riječ</span>
    </div>
    <div style={{position: 'absolute', left: 120, right: 120, top: 345, textAlign: 'center', fontFamily: F.sans, fontSize: 27, fontWeight: 500, lineHeight: 1.45, color: C.muted}}>
      Svaka arapska riječ obojena je prema svojoj gramatičkoj ulozi i povezana sa svojim značenjem u bosanskom prijevodu.
    </div>

    {/* laptop with the real desktop app */}
    <div style={{position: 'absolute', left: 262, top: 452, width: 748, height: 486, borderRadius: 26, background: '#1E1C19', padding: 14, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(60,40,10,0.25)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 14, overflow: 'hidden', background: C.bg}}>
        <Img src={staticFile('shots/desk_sura1.png')} style={{width: 720, display: 'block'}} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 222, top: 936, width: 828, height: 22, borderRadius: '0 0 18px 18px', background: 'linear-gradient(#D9D5CC, #B9B4AA)', boxShadow: '0 14px 30px rgba(60,40,10,0.18)'}} />
    <div style={{position: 'absolute', left: 576, top: 936, width: 120, height: 8, borderRadius: '0 0 8px 8px', background: '#A9A397'}} />

    {/* phone with the real mobile app */}
    <div style={{position: 'absolute', left: 92, top: 520, width: 240, height: 470, borderRadius: 44, background: '#1E1C19', padding: 10, boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(60,40,10,0.32)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 35, overflow: 'hidden', background: C.bg}}>
        <Img src={staticFile('shots/sura112_tap.png')} style={{width: 220, display: 'block'}} />
      </div>
    </div>

    {/* features */}
    {FEATURES.map((f, i) => (
      <div key={f.title} style={{position: 'absolute', left: 80 + i * 310, top: 1022, width: 300, textAlign: 'center'}}>
        <Icon d={f.icon} />
        <div style={{fontFamily: F.sans, fontSize: 25, fontWeight: 700, color: C.ink, marginTop: 14}}>{f.title}</div>
        <div style={{fontFamily: F.sans, fontSize: 18.5, fontWeight: 500, color: C.muted, marginTop: 6, lineHeight: 1.4, whiteSpace: 'nowrap'}}>{f.text}</div>
      </div>
    ))}
    {[0, 1].map((i) => (
      <div key={i} style={{position: 'absolute', left: 385 + i * 310, top: 1035, width: 1.5, height: 150, background: C.line}} />
    ))}

    {/* call to action */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1232, textAlign: 'center'}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '18px 42px', borderRadius: 999, background: `linear-gradient(135deg, #CFA544, ${C.gold} 55%, ${C.goldDeep})`, boxShadow: '0 14px 34px rgba(142,108,28,0.35)', fontFamily: F.sans, fontSize: 32, fontWeight: 700, color: '#fff'}}>
        kuran-rijecporijec.com
        <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  </AbsoluteFill>
);
