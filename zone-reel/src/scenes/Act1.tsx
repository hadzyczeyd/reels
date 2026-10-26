// ACT 1: the trap. Each beat adds a "fix" and lands a BUT stamp on the problem it leaves.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, DARK, F, LIGHT} from '../theme';
import {T, tNext, wordAt} from '../timeline';
import {blink, E, mix, p, typed, useT} from '../anim';
import {AIBadge, Avatar, CookieIcon, FormIcon, fmt, GoogleG, IGIcon, IronMark, MailIcon, Pill, Pop, Scene, Spark, Stamp, WAIcon, Win} from '../components/primitives';
import {SiteMock, txt} from './Mocks';

/** scene window for a beat: enters with the beat, leaves just before the next one */
export const span = (id: string) => ({tin: T[id] - 0.05, tout: tNext(id) - 0.42});

// ---------- 1. hook: a business that wants to advertise online
const Hook: React.FC = () => {
  const P = DARK;
  const {tout} = span('hook');
  const tAd = wordAt('advertise', T.hook) - 0.05;
  return (
    <Scene tin={-0.6} tout={tout}>
      <Pop tin={-0.5} x={150} y={640}>
        <Win P={P} chrome={false} x={0} y={0} w={780} h={300} pad="40px 44px" glow={0.4}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <IronMark size={120} />
            <div>
              <div style={txt(50, 900, P.ink)}>Ironclad Metalworks</div>
              <div style={txt(25, 500, P.muted, {marginTop: 8})}>Gates · Railings · Custom fabrication</div>
            </div>
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 34}}>
            <Pill tone="soft" P={P} size={24}>
              ★ 4.9 · 38 reviews
            </Pill>
            <Pill tone="card" P={P} size={24}>
              Est. 2009
            </Pill>
          </div>
        </Win>
      </Pop>
      {/* ad tiles */}
      <Pop tin={tAd} x={90} y={1010} from={{y: 60, r: -8}} style={{transform: 'rotate(-4deg)'}}>
        <Win P={P} chrome={false} x={0} y={0} w={440} h={330} pad="20px 22px">
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <IronMark size={44} />
            <div>
              <div style={txt(20, 700, P.ink)}>Ironclad Metalworks</div>
              <div style={txt(16, 500, P.muted)}>Sponsored</div>
            </div>
          </div>
          <div style={{marginTop: 16, height: 150, borderRadius: 14, background: 'linear-gradient(120deg, #1E2126, #5E646E)', display: 'flex', alignItems: 'flex-end', padding: 18, boxSizing: 'border-box'}}>
            <div style={txt(30, 900, '#fff')}>Custom gates.</div>
          </div>
          <div style={{marginTop: 14, ...txt(18, 700, C.magHi)}}>Learn more →</div>
        </Win>
      </Pop>
      <Pop tin={tAd + 0.18} x={560} y={1060} from={{y: 60, r: 8}} style={{transform: 'rotate(3deg)'}}>
        <Win P={P} chrome={false} x={0} y={0} w={430} h={220} pad="22px 24px">
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <div style={{...txt(16, 800, P.ink), padding: '3px 8px', borderRadius: 6, border: `1.5px solid ${P.muted}`}}>Ad</div>
            <div style={txt(18, 500, P.muted)}>ironclad-metal.com</div>
          </div>
          <div style={txt(27, 700, '#8AB4F8', {marginTop: 14, whiteSpace: 'normal'})}>Custom Metal Gates | Free Quote</div>
          <div style={txt(18, 500, P.muted, {marginTop: 10, whiteSpace: 'normal'})}>Gates and railings, built to last.</div>
        </Win>
      </Pop>
      <Pop tin={tAd + 0.4} x={600} y={560} from={{s: 0.4, y: 0, r: 20}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(6deg)'}}>
        <Pill tone="mag" size={34}>
          <Spark size={30} color="#fff" /> Boost post
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 2. you pay an agency for a website... and then what?
const Agency: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('agency');
  const tPaid = wordAt('agency', T.agency) + 0.1;
  const tSite = wordAt('website', T.agency) - 0.1;
  const tWhat = wordAt('what', T.agency) - 0.05;
  const back = p(t, tSite, 0.6, E.outExpo);
  const rows: [string, string][] = [
    ['Website design', '$1,800'],
    ['Development', '$1,200'],
  ];
  return (
    <Scene tin={tin} tout={tout}>
      {/* invoice, pushed back when the site arrives */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-back * 120}px) scale(${mix(1, 0.82, back)})`, opacity: mix(1, 0.35, back), filter: back > 0.01 ? `blur(${back * 4}px)` : undefined}}>
        <Win P={P} title="invoice_0142.pdf" x={170} y={560} w={740} h={520} pad="34px 40px">
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 44, height: 44, borderRadius: 12, background: '#3B82F6'}} />
            <div style={txt(28, 800, P.ink)}>PixelPeak Agency</div>
            <div style={{marginLeft: 'auto', ...txt(20, 600, P.muted, {fontFamily: F.mono})}}>#0142</div>
          </div>
          <div style={{marginTop: 34}}>
            {rows.map(([k, v]) => (
              <div key={k} style={{display: 'flex', padding: '16px 0', borderBottom: `1.5px solid ${P.border}`}}>
                <div style={txt(26, 500, P.ink2)}>{k}</div>
                <div style={{marginLeft: 'auto', ...txt(26, 600, P.ink2)}}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', marginTop: 26}}>
            <div style={txt(28, 700, P.muted)}>Total</div>
            <div style={{marginLeft: 'auto', ...txt(70, 900, P.ink)}}>$3,000</div>
          </div>
        </Win>
        <Stamp t0={tPaid} x={560} y={830} text="PAID" color={C.green} rot={-12} size={0.9} />
      </div>
      {/* the shiny new website */}
      <Pop tin={tSite} x={110} y={760} from={{y: 260, s: 0.9, blur: 14}}>
        <Win P={P} title="ironclad-metal.com" x={0} y={0} w={860} h={58 + 500} pad={0} glow={0.5} right={<Pill tone="green" P={P} size={17}>● Live</Pill>}>
          <SiteMock P={P} />
        </Win>
      </Pop>
      <Pop tin={tWhat} x={560} y={700} from={{s: 0.3, y: 0, r: -20}} cfg={{damping: 9, stiffness: 190, mass: 0.6}} style={{transform: 'rotate(7deg)'}}>
        <Pill tone="mag" size={52}>
          …then what?
          <span style={{display: 'inline-block', width: 4, height: 48, background: '#fff', opacity: blink(t)}} />
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 3. looks great, BUT Google can't find it, and AI never mentions you
const Google: React.FC = () => {
  const {t} = useT();
  const P = LIGHT;
  const {tin, tout} = span('google');
  const tGreat = wordAt('great', T.google) - 0.05;
  const tBut = wordAt('but', T.google) - 0.02;
  const tG = wordAt('google', T.google) + 0.05;
  const tAI = wordAt('chatgpt', T.google) - 0.05;
  const tHeard = wordAt('heard', T.google);
  const results = [
    ['SteelWorx Fabrication', 'steelworx.com'],
    ['MetalPro Gates & Railings', 'metalpro.com'],
    ['Forge Bros. Custom Metal', 'forgebros.com'],
  ];
  const q = 'metal gates near me';
  const ans = 'Top picks near you: 1. SteelWorx  2. MetalPro  3. Forge Bros.';
  return (
    <Scene tin={tin} tout={tout} shakeAt={[tBut]}>
      <Pop tin={tin} tout={tG - 0.3} x={110} y={560}>
        <Win P={P} title="ironclad-metal.com" x={0} y={0} w={860} h={58 + 500} pad={0}>
          <SiteMock P={P} />
        </Win>
        <Pop tin={tGreat} x={540} y={-40} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(5deg)'}}>
          <Pill tone="mag" size={36}>
            <Spark size={30} color="#fff" /> looks great
          </Pill>
        </Pop>
        <Stamp t0={tBut} x={430} y={330} />
      </Pop>
      {/* Google results */}
      <Pop tin={tG} x={100} y={500}>
        <Win P={P} chrome={false} x={0} y={0} w={880} h={500} pad="26px 32px">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 22px', borderRadius: 999, border: `1.5px solid ${P.border}`, boxShadow: '0 2px 8px rgba(0,0,0,0.06)'}}>
            <GoogleG size={38} />
            <div style={txt(28, 500, P.ink)}>
              {typed(q, t, tG + 0.1, 40)}
              <span style={{display: 'inline-block', width: 3, height: 30, marginLeft: 2, background: P.ink, opacity: blink(t), verticalAlign: 'middle'}} />
            </div>
          </div>
          {results.map(([n, u], i) => (
            <Pop key={n} tin={tG + 0.45 + i * 0.12} from={{y: 20, blur: 6}} style={{marginTop: 20}}>
              <div style={txt(17, 500, P.muted)}>{u}</div>
              <div style={txt(28, 700, '#1A0DAB')}>{n}</div>
            </Pop>
          ))}
          <Pop tin={tG + 0.9} x={32} y={420} from={{y: 20}}>
            <Pill tone="red" P={P} size={22}>
              Ironclad Metalworks · page 7
            </Pill>
          </Pop>
        </Win>
      </Pop>
      {/* AI answer */}
      <Pop tin={tAI} x={100} y={1040}>
        <Win P={P} chrome={false} x={0} y={0} w={880} h={360} pad="24px 30px">
          <div style={{display: 'flex', justifyContent: 'flex-end'}}>
            <div style={{padding: '14px 22px', borderRadius: 22, background: P.chip, ...txt(24, 600, P.ink)}}>Who makes custom metal gates near me?</div>
          </div>
          <div style={{display: 'flex', gap: 16, marginTop: 22, alignItems: 'flex-start'}}>
            <AIBadge size={46} />
            <div style={txt(25, 500, P.ink2, {whiteSpace: 'normal', lineHeight: 1.45, width: 700})}>{typed(ans, t, tAI + 0.35, 55)}</div>
          </div>
          <Pop tin={tHeard} x={92} y={262} from={{y: 20}}>
            <Pill tone="red" P={P} size={22}>
              Ironclad Metalworks · not mentioned
            </Pill>
          </Pop>
        </Win>
      </Pop>
    </Scene>
  );
};

// ---------- 4. so you pay for SEO... then AIO and GEO
const Seo: React.FC = () => {
  const {t} = useT();
  const P = LIGHT;
  const {tin, tout} = span('seo');
  const bills = [
    {w: 'seo', name: 'SEO package', sub: 'Agency #2 · monthly', amt: '$800/mo', rot: -2, y: 560},
    {w: 'aio', name: 'AIO optimisation', sub: 'Agency #3 · "AI overviews"', amt: '$???/mo', rot: 2.5, y: 790},
    {w: 'geo', name: 'GEO for AI search', sub: 'Agency #4 · "trust us"', amt: '$???/mo', rot: -1.5, y: 1020},
  ];
  const tToo = wordAt('too', T.seo) - 0.1;
  const total = mix(800, 2400, p(t, tToo, 0.9, E.outCubic));
  return (
    <Scene tin={tin} tout={tout}>
      {bills.map((b, i) => (
        <Pop key={b.w} tin={wordAt(b.w, T.seo) - 0.08} x={150} y={b.y} from={{y: -180, s: 1.08, blur: 6, r: b.rot * 3}} cfg={{damping: 13, stiffness: 190, mass: 0.7}} style={{transform: `rotate(${b.rot}deg)`}}>
          <Win P={P} chrome={false} x={0} y={0} w={780} h={190} pad="30px 36px">
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 74, height: 74, borderRadius: 20, background: i === 0 ? C.magSoft : '#FFF1D6', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 900, i === 0 ? C.magDeep : '#B7791F')}}>
                {i === 0 ? 'SEO' : i === 1 ? 'AIO' : 'GEO'}
              </div>
              <div>
                <div style={txt(32, 800, P.ink)}>{b.name}</div>
                <div style={txt(21, 500, P.muted, {marginTop: 6})}>{b.sub}</div>
              </div>
              <div style={{marginLeft: 'auto', ...txt(38, 900, i === 0 ? P.ink : C.red)}}>{b.amt}</div>
            </div>
          </Win>
        </Pop>
      ))}
      <Pop tin={tToo} x={150} y={1260} from={{y: 40}}>
        <div style={{width: 780, display: 'flex', alignItems: 'center', padding: '22px 34px', boxSizing: 'border-box', borderRadius: 24, background: '#FDE3E6', border: `2px solid rgba(229,40,60,0.3)`}}>
          <div style={txt(28, 700, C.red)}>Marketing bills / month</div>
          <div style={{marginLeft: 'auto', ...txt(48, 900, C.red)}}>${fmt(total)}+</div>
        </div>
      </Pop>
    </Scene>
  );
};

// ---------- 5. visitors show up, BUT you have no idea who they are
const Visitors: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('visitors');
  const tBut = wordAt('but', T.visitors) - 0.02;
  const tIdea = wordAt('idea', T.visitors) - 0.1;
  const tWho = wordAt('who', T.visitors);
  const k = p(t, tin + 0.2, 1.6, E.outCubic);
  const rows = ['viewed /gates · 4 min', 'viewed /railings · 2 min', 'viewed /contact · left', 'viewed /stairs · 1 min'];
  return (
    <Scene tin={tin} tout={tout} shakeAt={[tBut]} dir={-1}>
      <Win P={P} title="Analytics · ironclad-metal.com" x={110} y={520} w={860} h={430} pad="28px 34px" glow={0.3}>
        <div style={txt(22, 600, P.muted)}>Visitors this month</div>
        <div style={txt(96, 900, P.ink, {marginTop: 2})}>{fmt(k * 1240)}</div>
        <svg width={792} height={150} viewBox="0 0 792 150" style={{marginTop: 4}}>
          <defs>
            <linearGradient id="visfill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={C.mag} stopOpacity="0.4" />
              <stop offset="100%" stopColor={C.mag} stopOpacity="0" />
            </linearGradient>
            <clipPath id="visclip">
              <rect x="0" y="0" width={792 * k} height="150" />
            </clipPath>
          </defs>
          <g clipPath="url(#visclip)">
            <path d="M0 140 C80 135 140 128 200 118 S320 100 380 86 S500 70 560 52 S700 22 792 12 L792 150 L0 150 Z" fill="url(#visfill)" />
            <path d="M0 140 C80 135 140 128 200 118 S320 100 380 86 S500 70 560 52 S700 22 792 12" fill="none" stroke={C.magHi} strokeWidth="5" />
          </g>
        </svg>
      </Win>
      <Stamp t0={tBut} x={700} y={700} rot={-7} />
      <Pop tin={tIdea} x={110} y={990}>
        <Win P={P} chrome={false} x={0} y={0} w={860} h={400} pad="18px 30px">
          {rows.map((r, i) => (
            <Pop key={r} tin={tIdea + 0.08 + i * 0.1} from={{y: 16, blur: 6}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderBottom: i < 3 ? `1.5px solid ${P.border}` : undefined}}>
                <Avatar size={50} anon P={P} />
                <div>
                  <div style={txt(25, 700, P.ink)}>Anonymous visitor</div>
                  <div style={txt(19, 500, P.muted, {fontFamily: F.mono})}>{r}</div>
                </div>
                <div style={{marginLeft: 'auto', ...txt(36, 900, P.faint)}}>?</div>
              </div>
            </Pop>
          ))}
        </Win>
      </Pop>
      <Pop tin={tWho} x={150} y={1270} from={{y: 120, blur: 4}}>
        <div style={{width: 780, display: 'flex', alignItems: 'center', gap: 18, padding: '20px 26px', boxSizing: 'border-box', borderRadius: 22, background: '#2A2026', border: `1.5px solid rgba(229,40,60,0.4)`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
          <CookieIcon size={52} />
          <div>
            <div style={txt(24, 800, P.ink)}>Cookies declined</div>
            <div style={txt(19, 500, P.muted)}>Your tracking sees almost nobody</div>
          </div>
          <div style={{marginLeft: 'auto'}}>
            <Pill tone="red" P={P} size={20}>
              Tracking blocked
            </Pill>
          </div>
        </div>
      </Pop>
    </Scene>
  );
};

// ---------- 6. inquiries from everywhere, half get lost
const Inbox: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('inbox');
  const chans = [
    {w: 'email', name: 'Email', Icon: MailIcon, x: 100, y: 520},
    {w: 'instagram', name: 'Instagram', Icon: IGIcon, x: 560, y: 520},
    {w: 'whatsapp', name: 'WhatsApp', Icon: WAIcon, x: 100, y: 700},
    {w: 'contact', name: 'Contact form', Icon: FormIcon, x: 560, y: 700},
  ];
  const msgs = [
    {c: 0, m: 'Quote for a 12 m railing?', lost: false},
    {c: 1, m: 'Do you work with stainless?', lost: true},
    {c: 2, m: 'Price for a sliding gate?', lost: false},
    {c: 3, m: 'Need spiral stairs by May', lost: true},
    {c: 1, m: 'Can you fix my fence?', lost: true},
    {c: 0, m: 'Still waiting for a reply…', lost: false},
  ];
  const tHalf = wordAt('half', T.inbox) - 0.1;
  const tLost = wordAt('lost', T.inbox) - 0.05;
  return (
    <Scene tin={tin} tout={tout} shakeAt={[tLost]}>
      {chans.map((c, i) => {
        const tc = wordAt(c.w, T.inbox) - 0.1;
        const n = Math.max(0, Math.min(9, Math.floor((t - tc) * 3)));
        return (
          <Pop key={c.w} tin={tc} x={c.x} y={c.y} from={{s: 0.6, y: 20}} cfg={{damping: 12, stiffness: 200, mass: 0.6}}>
            <div style={{width: 420, height: 150, borderRadius: 26, background: P.card, border: `1.5px solid ${P.border}`, boxShadow: P.shadow, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', boxSizing: 'border-box'}}>
              <c.Icon size={72} />
              <div style={txt(30, 800, P.ink)}>{c.name}</div>
              <div style={{marginLeft: 'auto', minWidth: 44, height: 44, borderRadius: 22, background: C.red, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, '#fff')}}>{n + 1}</div>
            </div>
          </Pop>
        );
      })}
      {msgs.map((m, i) => {
        const tm = wordAt(chans[m.c].w, T.inbox) + 0.25 + (i >= 4 ? 0.55 : 0);
        const lostK = m.lost ? p(t, tHalf + i * 0.06, 1.1, E.inCubic) : 0;
        const Icon = chans[m.c].Icon;
        const col = i % 2;
        return (
          <Pop key={i} tin={tm} x={col ? 520 : 100} y={900 + Math.floor(i / 2) * 150 + (col ? 40 : 0)} from={{y: -80, s: 0.8, blur: 8}}>
            <div
              style={{
                width: 460,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '18px 20px',
                boxSizing: 'border-box',
                borderRadius: 22,
                background: P.card2,
                border: `1.5px solid ${P.border}`,
                boxShadow: P.shadow,
                transform: `translateY(${lostK * 260}px) rotate(${lostK * (col ? 14 : -12)}deg)`,
                opacity: 1 - lostK * 0.9,
                filter: lostK > 0.02 ? `grayscale(1) blur(${lostK * 6}px)` : undefined,
              }}
            >
              <Icon size={40} />
              <div>
                <div style={txt(22, 700, P.ink)}>{m.m}</div>
                <div style={txt(16, 500, m.lost && lostK > 0.05 ? C.red : P.muted)}>{m.lost && lostK > 0.05 ? 'unread · 3 days' : 'just now'}</div>
              </div>
            </div>
          </Pop>
        );
      })}
      <Stamp t0={tLost} x={540} y={1100} rot={-8} />
    </Scene>
  );
};

// ---------- 7. the team: group chats and spreadsheets, nobody knows who's on what
const Team: React.FC = () => {
  const {t} = useT();
  const P = LIGHT;
  const {tin, tout} = span('team');
  const tChat = wordAt('juggling', T.team) - 0.1;
  const tSheet = wordAt('spreadsheets', T.team) - 0.15;
  const tNobody = wordAt('nobody', T.team) - 0.05;
  const tWhat = wordAt('what', T.team) - 0.05;
  const chat = [
    ['E', 'Who’s doing the Miller gate?', 200],
    ['S', 'thought YOU were', 30],
    ['E', 'client called again…', 200],
    ['A', 'where’s the hotel quote??', 150],
  ] as [string, string, number][];
  const sheet = [
    ['Miller gate', '?', 'late'],
    ['Hotel railing', 'Emir?', '???'],
    ['Spiral stairs', '—', 'quote?'],
    ['Fence repair', 'Sara', 'lost'],
  ];
  return (
    <Scene tin={tin} tout={tout} shakeAt={[tNobody]} dir={-1}>
      <Pop tin={tChat} x={90} y={520} from={{x: -80, y: 0}} style={{transform: 'rotate(-2.5deg)'}}>
        <Win P={P} title="Workshop group (14)" x={0} y={0} w={600} h={540} pad="22px 24px">
          {chat.map(([who, m, hue], i) => (
            <Pop key={i} tin={tChat + 0.15 + i * 0.22} from={{y: 16, blur: 4}} style={{display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 18}}>
              <Avatar size={44} label={who} hue={hue} />
              <div style={{padding: '14px 20px', borderRadius: '22px 22px 22px 6px', background: P.chip, ...txt(23, 600, P.ink)}}>{m}</div>
            </Pop>
          ))}
        </Win>
      </Pop>
      <Pop tin={tSheet} x={400} y={820} from={{x: 80, y: 0}} style={{transform: 'rotate(2deg)'}}>
        <Win P={P} title="jobs_FINAL_v3 (2).xlsx" x={0} y={0} w={590} h={420} pad="0" icon={<div style={{width: 22, height: 22, borderRadius: 5, background: '#1D7044'}} />}>
          {[['Job', 'Who', 'Status'], ...sheet].map((r, i) => (
            <div key={i} style={{display: 'flex', borderBottom: `1.5px solid ${P.border}`, background: i === 0 ? P.chip : undefined}}>
              {r.map((c, j) => (
                <div
                  key={j}
                  style={{
                    width: j === 0 ? 250 : 170,
                    padding: '16px 18px',
                    boxSizing: 'border-box',
                    borderRight: j < 2 ? `1.5px solid ${P.border}` : undefined,
                    background: i > 0 && j > 0 && /[?—]|late|lost/.test(c) ? '#FDE3E6' : undefined,
                    ...txt(22, i === 0 ? 800 : 600, i > 0 && j > 0 && /[?—]|late|lost/.test(c) ? C.red : P.ink, {fontFamily: i === 0 ? F.sans : F.mono}),
                  }}
                >
                  {c}
                </div>
              ))}
            </div>
          ))}
        </Win>
      </Pop>
      <Pop tin={tSheet + 0.4} x={110} y={1120} from={{s: 0.5, r: -20}} cfg={{damping: 10, stiffness: 180, mass: 0.6}} style={{transform: 'rotate(-7deg)'}}>
        <div style={{width: 250, height: 200, background: '#FFE36E', boxShadow: '0 14px 30px rgba(120,90,0,0.25)', padding: 22, boxSizing: 'border-box', ...txt(30, 800, '#5A4500', {whiteSpace: 'normal', lineHeight: 1.15})}}>CALL MILLER BACK!!</div>
      </Pop>
      <Stamp t0={tNobody} x={540} y={900} rot={-10} />
      <Pop tin={tWhat} x={560} y={1290} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(4deg)'}}>
        <Pill tone="mag" size={32}>
          who’s on what?
        </Pill>
      </Pop>
    </Scene>
  );
};

export const Act1: React.FC = () => (
  <AbsoluteFill>
    <Hook />
    <Agency />
    <Google />
    <Seo />
    <Visitors />
    <Inbox />
    <Team />
  </AbsoluteFill>
);

