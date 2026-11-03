// Static cover image for the reel. Key content sits inside the centre 1080x1440 so the
// profile-grid crop keeps it. Render: npx remotion still src/index.ts Thumbnail out/thumbnail.png
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, DARK, F} from './theme';
import {AIBadge, Avatar, Background, Pill, SelBox, Stamp, Win, ZMark} from './components/primitives';
import {txt} from './scenes/Mocks';

const P = DARK;
const COMPETITORS: [string, string][] = [
  ['SteelWorx Fabrication', '4.8'],
  ['MetalPro Gates & Railings', '4.7'],
  ['Forge Bros. Custom Metal', '4.7'],
];

export const Thumbnail: React.FC = () => (
  <AbsoluteFill>
    <Background />
    {/* headline */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center', fontFamily: F.sans, fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.12}}>
      <div style={{fontSize: 92, color: '#fff'}}>
        Does{' '}
        <SelBox pad={14}>
          <span style={{color: '#fff'}}>ChatGPT</span>
        </SelBox>{' '}
        know
      </div>
      <div style={{fontSize: 92, color: '#fff', marginTop: 10}}>
        your <span style={{color: C.magHi}}>business?</span>
      </div>
    </div>
    {/* AI answer that lists competitors */}
    <Win P={P} title="ChatGPT" x={90} y={600} w={900} h={640} pad="32px 36px" glow={0.7} icon={<AIBadge size={24} />}>
      <div style={{display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{padding: '18px 26px', borderRadius: '26px 26px 8px 26px', background: P.chip, ...txt(30, 700, P.ink)}}>What’s the best metal shop in my city?</div>
      </div>
      <div style={{display: 'flex', gap: 18, marginTop: 30}}>
        <AIBadge size={54} />
        <div style={{flex: 1}}>
          <div style={txt(27, 600, P.ink2)}>Here are the top-rated metal shops near you:</div>
          <div style={{position: 'relative', marginTop: 22}}>
            {COMPETITORS.map(([n, r], i) => (
              <div key={n} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '13px 0'}}>
                <div style={{width: 48, height: 48, borderRadius: 14, background: P.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 900, P.ink)}}>{i + 1}</div>
                <div>
                  <div style={txt(28, 800, P.ink)}>{n}</div>
                  <div style={txt(19, 600, P.muted)}>
                    <span style={{color: C.amber}}>★★★★★</span> {r}
                  </div>
                </div>
              </div>
            ))}
            <div style={{position: 'absolute', left: -14, right: -6, top: -4, bottom: -4, borderRadius: 18, border: `3px solid ${C.red}`, background: 'rgba(229,40,60,0.07)'}}>
              <div style={{position: 'absolute', right: 14, top: -22}}>
                <Pill tone="red" P={P} size={20} style={{background: '#2A1418'}}>
                  your competitors
                </Pill>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Win>
    <Stamp t0={-10} x={760} y={1110} rot={-9} size={0.95} />
    {/* not you */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1290, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '22px 36px', borderRadius: 24, background: '#2A1418', border: `2px solid rgba(229,40,60,0.5)`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
        <Avatar size={52} anon P={P} />
        <div style={txt(34, 900, C.red)}>Your business · not mentioned</div>
      </div>
    </div>
    {/* brand */}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1470, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16}}>
      <ZMark size={64} glow />
      <div style={txt(56, 900, '#fff', {letterSpacing: '-0.04em'})}>
        z-one<span style={{color: C.magHi}}>.dev</span>
      </div>
    </div>
  </AbsoluteFill>
);
