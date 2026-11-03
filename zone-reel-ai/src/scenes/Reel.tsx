// "AI doesn't know you exist": AI recommends your competitors, z-one.dev builds sites with
// SEO, AIO and GEO so you show up on Google AND in AI answers.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, DARK, LIGHT, Pal} from '../theme';
import {T, tNext, wordAt} from '../timeline';
import {blink, clamp, E, mix, p, sp, SPR, typed, useT} from '../anim';
import {AIBadge, Avatar, Burst, CheckDot, GoogleG, Pill, Pop, Scene, Spark, Stamp, Win, ZMark} from '../components/primitives';
import {Fit, SiteMock, txt} from './Mocks';

/** scene window for a run of beats: enters with the first, leaves just before the beat after the last */
const span = (first: string, last = first) => ({tin: T[first] - 0.05, tout: tNext(last) - 0.42});

const Cursor: React.FC<{color: string; h?: number}> = ({color, h = 30}) => {
  const {t} = useT();
  return <span style={{display: 'inline-block', width: 3, height: h, marginLeft: 3, background: color, opacity: blink(t), verticalAlign: 'middle'}} />;
};

const Stars: React.FC<{n: string; P: Pal}> = ({n, P}) => (
  <span style={txt(19, 600, P.muted)}>
    <span style={{color: C.amber}}>★★★★★</span> {n}
  </span>
);

const COMPETITORS: [string, string][] = [
  ['SteelWorx Fabrication', '4.8'],
  ['MetalPro Gates & Railings', '4.7'],
  ['Forge Bros. Custom Metal', '4.7'],
];

// ---------- 1+2. ask ChatGPT for the best metal shop → it lists three competitors, not you
const AskChat: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tout} = span('hook', 'lists');
  const q = 'What’s the best metal shop in my city?';
  const tAns = wordAt('lists', T.lists) - 0.3;
  const tThree = wordAt('three', T.lists) - 0.1;
  const tComp = wordAt('competitors', T.lists) - 0.05;
  const tNot = wordAt('not', T.lists) - 0.05;
  const box = p(t, tComp, 0.4, E.outCubic);
  return (
    <Scene tin={-0.6} tout={tout} shakeAt={[tNot]}>
      <Pop tin={-0.5} x={90} y={540}>
        <Win P={P} title="ChatGPT" x={0} y={0} w={900} h={760} pad="34px 36px" glow={0.4} icon={<AIBadge size={24} />}>
          <div style={{display: 'flex', justifyContent: 'flex-end'}}>
            <div style={{padding: '18px 26px', borderRadius: '26px 26px 8px 26px', background: P.chip, ...txt(30, 700, P.ink)}}>
              {typed(q, t, 0.15, 26)}
              {t < tAns ? <Cursor color={P.ink} /> : null}
            </div>
          </div>
          <Pop tin={tAns} from={{y: 24}} style={{display: 'flex', gap: 18, marginTop: 34}}>
            <AIBadge size={54} />
            <div style={{flex: 1}}>
              <div style={txt(27, 600, P.ink2, {whiteSpace: 'normal'})}>{typed('Here are the top-rated metal shops near you:', t, tAns + 0.1, 60)}</div>
              <div style={{position: 'relative', marginTop: 22}}>
                {COMPETITORS.map(([n, r], i) => (
                  <Pop key={n} tin={tThree + i * 0.14} from={{y: 18, blur: 6}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 0'}}>
                      <div style={{width: 48, height: 48, borderRadius: 14, background: P.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 900, P.ink)}}>{i + 1}</div>
                      <div>
                        <div style={txt(28, 800, P.ink)}>{n}</div>
                        <Stars n={r} P={P} />
                      </div>
                    </div>
                  </Pop>
                ))}
                {box > 0 ? (
                  <div style={{position: 'absolute', left: -14, right: -6, top: -4, bottom: -4, borderRadius: 18, border: `3px solid ${C.red}`, background: 'rgba(229,40,60,0.07)', opacity: box, transform: `scale(${mix(1.06, 1, box)})`}}>
                    <div style={{position: 'absolute', right: 14, top: -22}}>
                      <Pill tone="red" P={P} size={20} style={{background: '#2A1418'}}>
                        your competitors
                      </Pill>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Pop>
        </Win>
      </Pop>
      <Pop tin={tNot} x={190} y={1330} from={{y: 40}}>
        <div style={{width: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '20px 0', borderRadius: 22, background: '#2A1418', border: `2px solid rgba(229,40,60,0.45)`}}>
          <Avatar size={44} anon P={P} />
          <div style={txt(28, 800, C.red)}>Ironclad Metalworks · not mentioned</div>
        </div>
      </Pop>
      <Stamp t0={tNot + 0.1} x={720} y={1040} rot={-8} />
    </Scene>
  );
};

// ---------- 3+4. you rank #1 on Google... BUT people don't just Google anymore
const GoogleRank: React.FC = () => {
  const {t} = useT();
  const P = LIGHT;
  const {tin, tout} = span('google', 'but');
  const tG = wordAt('google', T.google) - 0.2;
  const tBut = wordAt('but', T.but) - 0.02;
  const tAny = wordAt('anymore', T.but) - 0.1;
  const fade = p(t, tAny, 0.6, E.outCubic);
  const results: [string, string, boolean][] = [
    ['Ironclad Metalworks', 'ironclad-metal.com', true],
    ['SteelWorx Fabrication', 'steelworx.com', false],
    ['MetalPro Gates & Railings', 'metalpro.com', false],
  ];
  return (
    <Scene tin={tin} tout={tout} shakeAt={[tBut]} dir={-1}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${mix(1, 0.94, fade)})`, filter: fade > 0.01 ? `grayscale(${fade})` : undefined, opacity: mix(1, 0.55, fade)}}>
        <Win P={P} chrome={false} x={100} y={560} w={880} h={600} pad="30px 34px">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 24px', borderRadius: 999, border: `1.5px solid ${P.border}`, boxShadow: '0 2px 8px rgba(0,0,0,0.06)'}}>
            <GoogleG size={40} />
            <div style={txt(30, 500, P.ink)}>
              {typed('metal shop near me', t, tin + 0.15, 30)}
              <Cursor color={P.ink} />
            </div>
          </div>
          {results.map(([n, u, me], i) => (
            <Pop key={n} tin={tin + 0.5 + i * 0.12} from={{y: 20, blur: 6}} style={{marginTop: 22}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: me ? '16px 20px' : '6px 20px', borderRadius: 18, background: me ? C.magSoft : undefined, border: me ? `2.5px solid ${C.mag}` : '2.5px solid transparent'}}>
                {me ? <div style={txt(48, 900, C.magDeep)}>#1</div> : null}
                <div>
                  <div style={txt(18, 500, P.muted)}>{u}</div>
                  <div style={txt(30, 700, '#1A0DAB')}>{n}</div>
                  {me ? <Stars n="4.9 · 38 reviews" P={P} /> : null}
                </div>
              </div>
            </Pop>
          ))}
        </Win>
        <Pop tin={tG} x={640} y={515} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(5deg)'}}>
          <Pill tone="mag" size={34}>
            <CheckDot size={32} bg="rgba(255,255,255,0.25)" /> Ranked #1
          </Pill>
        </Pop>
      </div>
      <Stamp t0={tBut} x={560} y={920} rot={-9} />
      <Pop tin={tAny} x={0} y={1230} style={{width: 1080, display: 'flex', justifyContent: 'center'}} from={{y: 40}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 30px', borderRadius: 24, background: '#fff', border: `2px solid rgba(226,63,208,0.4)`, boxShadow: P.shadow}}>
          <AIBadge size={50} tone="mag" />
          <div style={txt(30, 800, P.ink)}>…they ask AI instead</div>
        </div>
      </Pop>
    </Scene>
  );
};

// ---------- 5. they ask AI
const AskAI: React.FC = () => {
  const {t, fps} = useT();
  const {tin, tout} = span('askai');
  const a = sp(t, tin, fps, SPR.pop);
  const qs: [string, number, number][] = [
    ['best welder near me?', 110, 560],
    ['who makes custom gates?', 540, 640],
    ['stainless railing price?', 90, 1080],
    ['metal stairs for my house?', 520, 1160],
    ['who fixes fences fast?', 300, 1310],
  ];
  return (
    <Scene tin={tin} tout={tout}>
      {[0, 1].map((i) => {
        const k = clamp((t - tin - i * 0.35) / 1.4);
        if (k <= 0 || k >= 1) return null;
        const s = 220 + 520 * E.outCubic(k);
        return <div key={i} style={{position: 'absolute', left: 540 - s / 2, top: 880 - s / 2, width: s, height: s, borderRadius: s, border: `3px solid rgba(226,63,208,${0.6 * (1 - k)})`}} />;
      })}
      <div style={{position: 'absolute', left: 540 - 110, top: 880 - 110, transform: `scale(${a})`, opacity: clamp(a * 2), filter: 'drop-shadow(0 0 60px rgba(226,63,208,0.7))'}}>
        <AIBadge size={220} tone="mag" />
      </div>
      {qs.map(([q, x, y], i) => (
        <Pop key={q} tin={tin + 0.15 + i * 0.12} x={x} y={y} from={{s: 0.5, y: 20}} cfg={{damping: 12, stiffness: 200, mass: 0.6}} style={{transform: `rotate(${i % 2 ? 3 : -3}deg)`}}>
          <div style={{padding: '16px 24px', borderRadius: 24, background: DARK.card2, border: `1.5px solid ${DARK.border}`, boxShadow: DARK.shadow, ...txt(26, 700, DARK.ink)}}>{q}</div>
        </Pop>
      ))}
    </Scene>
  );
};

// ---------- 6. AI only recommends businesses it can understand
const READS = ['Services', 'Location', 'Prices', 'Reviews', 'FAQ'];
const SiteRead: React.FC<{name: string; good: boolean; x: number; tin: number; tScan: number; tPick: number}> = ({name, good, x, tin, tScan, tPick}) => {
  const {t} = useT();
  const P = DARK;
  const pick = p(t, tPick, 0.5, E.outCubic);
  return (
    <Pop tin={tin} x={x} y={560} from={{y: 60}}>
      <Win P={P} title={name} x={0} y={0} w={450} h={760} pad={0} glow={good ? pick : 0}>
        <div style={{opacity: good ? 1 : mix(1, 0.45, pick), filter: !good && pick > 0.01 ? `blur(${pick * 3}px) grayscale(1)` : undefined}}>
          <Fit w={450} base={860}>
            <SiteMock P={P} />
          </Fit>
        </div>
        <div style={{position: 'absolute', top: 280, left: 26, right: 26}}>
          <div style={txt(17, 800, P.muted, {textTransform: 'uppercase', letterSpacing: '0.1em'})}>What AI can read</div>
          {READS.map((r, i) => {
            const ti = tScan + 0.15 + i * 0.16;
            const on = t > ti;
            return (
              <div key={r} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, opacity: on ? 1 : 0.25}}>
                {good ? (
                  <CheckDot size={34} draw={p(t, ti, 0.3)} bg={C.green} />
                ) : (
                  <div style={{width: 34, height: 34, borderRadius: 17, background: on ? 'rgba(229,40,60,0.2)' : P.chip, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 900, C.red)}}>?</div>
                )}
                <div style={txt(26, 700, good ? P.ink : P.muted)}>{r}</div>
              </div>
            );
          })}
        </div>
      </Win>
    </Pop>
  );
};

const Understand: React.FC = () => {
  const {t} = useT();
  const {tin, tout} = span('understand');
  const tScan = tin + 0.35;
  const tPick = wordAt('understand', T.understand) - 0.1;
  const scan = clamp((t - tScan) / 1.5);
  return (
    <Scene tin={tin} tout={tout}>
      <SiteRead name="competitor.com" good x={70} tin={tin} tScan={tScan} tPick={tPick} />
      <SiteRead name="your-site.com" good={false} x={560} tin={tin + 0.1} tScan={tScan} tPick={tPick} />
      {scan > 0 && scan < 1 ? (
        <div style={{position: 'absolute', left: 50, right: 50, top: 560 + scan * 760, height: 6, borderRadius: 3, background: C.magHi, boxShadow: `0 0 30px 8px rgba(226,63,208,0.6)`, opacity: Math.sin(scan * Math.PI)}} />
      ) : null}
      <Pop tin={tPick} x={110} y={1355} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(-4deg)'}}>
        <Pill tone="mag" size={30}>
          <Spark size={26} color="#fff" /> AI recommends this one
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 7. that's what AIO and GEO are for
const AioGeo: React.FC = () => {
  const P = LIGHT;
  const {tin, tout} = span('aiogeo');
  const cards = [
    {w: 'aio', tag: 'AIO', title: 'AI Optimization', sub: 'Content AI can read, trust and quote', y: 580},
    {w: 'geo', tag: 'GEO', title: 'Generative Engine Optimization', sub: 'Get recommended in AI answers', y: 920},
  ];
  return (
    <Scene tin={tin} tout={tout} dir={-1}>
      {cards.map((c, i) => (
        <Pop key={c.w} tin={wordAt(c.w, T.aiogeo) - 0.1} x={100} y={c.y} from={{x: i ? 200 : -200, y: 0, blur: 10}} cfg={{damping: 15, stiffness: 170, mass: 0.7}}>
          <Win P={P} chrome={false} x={0} y={0} w={880} h={290} pad="40px 40px" glow={0.4}>
            <div style={{display: 'flex', alignItems: 'center', gap: 32}}>
              <div style={{width: 170, height: 170, borderRadius: 40, background: `linear-gradient(135deg, ${C.magHi}, ${C.mag} 55%, ${C.magDeep})`, boxShadow: '0 16px 40px rgba(226,63,208,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(58, 900, '#fff')}}>{c.tag}</div>
              <div>
                <div style={txt(i ? 34 : 44, 900, P.ink)}>{c.title}</div>
                <div style={txt(26, 500, P.muted, {marginTop: 12, whiteSpace: 'normal', width: 560})}>{c.sub}</div>
              </div>
            </div>
          </Win>
        </Pop>
      ))}
    </Scene>
  );
};

// ---------- 8. at z-one.dev every website is built with SEO, AIO and GEO from day one
const Zone: React.FC = () => {
  const {t, fps} = useT();
  const P = DARK;
  const {tin, tout} = span('zone');
  const tZ = wordAt('zonedev', T.zone) - 0.15;
  const tSite = wordAt('website', T.zone) - 0.2;
  const tBuilt = wordAt('built', T.zone) - 0.1;
  const tDay = wordAt('day', T.zone) - 0.1;
  const a = sp(t, tZ, fps, SPR.pop);
  const build = p(t, tBuilt, 1.6, E.inOut);
  return (
    <Scene tin={tin} tout={tout}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, transform: `scale(${a})`, opacity: clamp(a * 2)}}>
        <ZMark size={96} glow />
        <div style={txt(92, 900, '#fff', {letterSpacing: '-0.05em'})}>
          z-one<span style={{color: C.magHi}}>.dev</span>
        </div>
      </div>
      <Burst t0={tZ + 0.05} x={290} y={548} r={200} />
      <Pop tin={tSite} x={110} y={660} from={{y: 200, s: 0.92, blur: 12}}>
        <Win P={P} title="ironclad-metal.com" x={0} y={0} w={860} h={58 + 500} pad={0} glow={0.5} icon={<ZMark size={22} />} right={<Pill tone="soft" P={P} size={16}>built by z-one.dev</Pill>}>
          <SiteMock P={P} build={build} />
        </Win>
      </Pop>
      {[
        ['seo', 'SEO'],
        ['aio', 'AIO'],
        ['geo', 'GEO'],
      ].map(([w, l], i) => {
        const tb = wordAt(w, T.zone) - 0.08;
        return (
          <Pop key={w} tin={tb} x={130 + i * 285} y={1250} from={{s: 0.4, y: 20}} cfg={{damping: 10, stiffness: 200, mass: 0.6}}>
            <Pill tone="mag" size={40} style={{width: 250, justifyContent: 'center', boxSizing: 'border-box'}}>
              <CheckDot size={40} draw={p(t, tb + 0.1, 0.4, E.outCubic)} bg="rgba(255,255,255,0.25)" /> {l}
            </Pill>
          </Pop>
        );
      })}
      <Pop tin={tDay} x={700} y={620} from={{s: 0.3, y: 0, r: 20}} cfg={{damping: 9, stiffness: 190, mass: 0.6}} style={{transform: 'rotate(7deg)'}}>
        <Pill tone="card" P={P} size={34} style={{border: `2px solid ${C.mag}`}}>
          from day one
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 9. you show up on Google and in AI answers
const ShowUp: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('showup');
  const tG = wordAt('google', T.showup) - 0.15;
  const tAI = wordAt('ai', T.showup) - 0.15;
  const ans = 'I’d recommend Ironclad Metalworks: custom gates, railings and stairs, rated 4.9.';
  const n = Math.max(0, Math.floor((t - tAI - 0.2) * 120));
  const shown = ans.slice(0, n);
  const name = 'Ironclad Metalworks';
  const i0 = ans.indexOf(name);
  return (
    <Scene tin={tin} tout={tout}>
      <Pop tin={tG} x={100} y={540}>
        <Win P={P} chrome={false} x={0} y={0} w={880} h={290} pad="28px 32px" glow={0.4}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <GoogleG size={40} />
            <div style={txt(24, 600, P.muted)}>metal shop near me</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 24}}>
            <div style={txt(92, 900, C.magHi)}>#1</div>
            <div>
              <div style={txt(36, 800, P.ink)}>Ironclad Metalworks</div>
              <Stars n="4.9 · ironclad-metal.com" P={P} />
            </div>
          </div>
        </Win>
      </Pop>
      <Pop tin={tAI} x={100} y={880}>
        <Win P={P} title="ChatGPT" x={0} y={0} w={880} h={470} pad="26px 32px" glow={0.6} icon={<AIBadge size={24} />}>
          <div style={{display: 'flex', justifyContent: 'flex-end'}}>
            <div style={{padding: '14px 22px', borderRadius: 22, background: P.chip, ...txt(26, 700, P.ink)}}>Best metal shop in my city?</div>
          </div>
          <div style={{display: 'flex', gap: 16, marginTop: 26}}>
            <AIBadge size={50} />
            <div style={txt(30, 600, P.ink2, {whiteSpace: 'normal', lineHeight: 1.4, width: 700})}>
              {shown.slice(0, Math.min(shown.length, i0))}
              {shown.length > i0 ? <span style={{color: C.magHi, fontWeight: 900}}>{shown.slice(i0, Math.min(shown.length, i0 + name.length))}</span> : null}
              {shown.length > i0 + name.length ? shown.slice(i0 + name.length) : null}
              {n < ans.length ? <Cursor color={C.magHi} /> : null}
            </div>
          </div>
        </Win>
      </Pop>
      <Pop tin={tAI + 0.7} x={600} y={1300} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(-4deg)'}}>
        <Pill tone="mag" size={30}>
          <CheckDot size={28} bg="rgba(255,255,255,0.25)" /> recommended
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 10. if AI doesn't know you, your customers won't either → end card
const Close: React.FC = () => {
  const {t, fps} = useT();
  const P = DARK;
  const tin = T.close - 0.05;
  const tCust = wordAt('customers', T.close) - 0.2;
  const tWont = wordAt('wont', T.close) - 0.05;
  const tEnd = wordAt('either', T.close) + 0.15;
  const gone = p(t, tEnd, 0.45, E.inCubic);
  const lost = p(t, tWont, 0.7, E.inCubic);
  const endA = sp(t, tEnd + 0.25, fps, SPR.pop);
  if (t < tin - 0.05) return null;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - gone, filter: gone > 0.01 ? `blur(${gone * 14}px)` : undefined}}>
        <Pop tin={tin} x={140} y={560}>
          <Win P={P} title="ChatGPT" x={0} y={0} w={800} h={300} pad="24px 30px" icon={<AIBadge size={24} />}>
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <div style={{padding: '12px 20px', borderRadius: 20, background: P.chip, ...txt(24, 700, P.ink)}}>Do you know Ironclad Metalworks?</div>
            </div>
            <div style={{display: 'flex', gap: 14, marginTop: 22, alignItems: 'center'}}>
              <AIBadge size={44} />
              <div style={txt(26, 600, P.muted)}>{typed('I couldn’t find much about them.', t, tin + 0.5, 45)}</div>
            </div>
          </Win>
        </Pop>
        {Array.from({length: 6}).map((_, i) => {
          const x = 150 + i * 135;
          return (
            <Pop key={i} tin={tCust + i * 0.07} x={x} y={1000} from={{s: 0.3, y: 30}} cfg={{damping: 11, stiffness: 200, mass: 0.6}}>
              <div style={{transform: `translateY(${lost * (120 + i * 25)}px) rotate(${lost * (i % 2 ? 18 : -18)}deg)`, opacity: 1 - lost * 0.85, filter: lost > 0.02 ? `grayscale(1)` : undefined}}>
                <Avatar size={110} label={'MAHBJS'[i]} hue={i * 55 + 280} />
              </div>
            </Pop>
          );
        })}
        <Pop tin={tCust + 0.3} x={0} y={1150} style={{width: 1080, display: 'flex', justifyContent: 'center'}}>
          <div style={txt(28, 700, P.muted)}>your future customers</div>
        </Pop>
      </div>
      {t > tEnd + 0.2 ? (
        <AbsoluteFill>
          <div style={{position: 'absolute', left: 540 - 100, top: 640, transform: `scale(${endA})`, opacity: clamp(endA * 2)}}>
            <ZMark size={200} glow />
          </div>
          <Burst t0={tEnd + 0.3} x={540} y={740} r={300} n={16} />
          <Pop tin={tEnd + 0.4} x={0} y={890} style={{width: 1080, textAlign: 'center'}}>
            <div style={txt(150, 900, '#fff', {letterSpacing: '-0.05em'})}>
              z-one<span style={{color: C.magHi}}>.dev</span>
            </div>
          </Pop>
          <Pop tin={tEnd + 0.6} x={0} y={1090} style={{width: 1080, display: 'flex', justifyContent: 'center'}}>
            <Pill tone="soft" P={P} size={28}>
              SEO · AIO · GEO built in
            </Pill>
          </Pop>
          <Pop tin={tEnd + 0.75} x={0} y={1180} style={{width: 1080, display: 'flex', justifyContent: 'center'}}>
            <Pill tone="mag" size={28}>
              Found on Google and in AI answers
            </Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => (
  <AbsoluteFill>
    <AskChat />
    <GoogleRank />
    <AskAI />
    <Understand />
    <AioGeo />
    <Zone />
    <ShowUp />
    <Close />
  </AbsoluteFill>
);

