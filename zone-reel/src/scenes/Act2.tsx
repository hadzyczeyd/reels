// ACT 2 + 3: z-one.dev builds the site, the Z-One platform runs the business.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, DARK, LIGHT} from '../theme';
import {T, wordAt} from '../timeline';
import {blink, clamp, E, mix, p, sp, SPR, typed, useT} from '../anim';
import {AIBadge, Avatar, Burst, CheckDot, CookieIcon, FormIcon, GoogleG, IGIcon, MailIcon, Pill, Pop, Scene, Spark, WAIcon, Win, ZMark} from '../components/primitives';
import {DashMock, Fit, SiteMock, txt} from './Mocks';
import {span} from './Act1';

// ---------- 8. Or... you start with z-one.dev
const Or: React.FC = () => {
  const {t, fps} = useT();
  const {tin, tout} = span('or');
  const tZ = wordAt('zonedev', T.or) - 0.12;
  const a = sp(t, tZ, fps, SPR.pop);
  return (
    <Scene tin={tin} tout={tout}>
      {/* halo rings */}
      {[0, 1, 2].map((i) => {
        const k = clamp((t - tZ - i * 0.25) / 1.6);
        if (k <= 0 || k >= 1) return null;
        const s = 160 + 700 * E.outCubic(k);
        return <div key={i} style={{position: 'absolute', left: 540 - s / 2, top: 790 - s / 2, width: s, height: s, borderRadius: s, border: `3px solid rgba(226,63,208,${0.6 * (1 - k)})`}} />;
      })}
      <div style={{position: 'absolute', left: 540 - 110, top: 790 - 110, transform: `scale(${a}) rotate(${(1 - a) * -40}deg)`, opacity: clamp(a * 2)}}>
        <ZMark size={220} glow />
      </div>
      <Burst t0={tZ + 0.05} x={540} y={790} r={260} n={14} />
      <Pop tin={tZ + 0.2} x={0} y={960} style={{width: 1080, textAlign: 'center'}}>
        <div style={txt(140, 900, '#fff', {letterSpacing: '-0.05em'})}>
          z-one<span style={{color: C.magHi}}>.dev</span>
        </div>
      </Pop>
      <Pop tin={tZ + 0.45} x={0} y={1150} style={{width: 1080, display: 'flex', justifyContent: 'center'}}>
        <Pill tone="soft" P={DARK} size={28}>
          Web development · Z-One platform
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 9. a website with SEO, AIO and GEO built in
const Site: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('site');
  const build = p(t, tin + 0.3, 1.0, E.inOut);
  const badges = [
    ['seo', 'SEO'],
    ['aio', 'AIO'],
    ['geo', 'GEO'],
  ];
  const tG = wordAt('google', T.site) - 0.1;
  const tAI = wordAt('ai', T.site) - 0.1;
  return (
    <Scene tin={tin} tout={tout}>
      <Win P={P} title="ironclad-metal.com" x={110} y={500} w={860} h={58 + 500} pad={0} glow={0.6} icon={<ZMark size={22} />} right={<Pill tone="soft" P={P} size={16}>built by z-one.dev</Pill>}>
        <SiteMock P={P} build={build} />
      </Win>
      {badges.map(([w, l], i) => {
        const tb = wordAt(w, T.site) - 0.08;
        const d = p(t, tb + 0.1, 0.4, E.outCubic);
        return (
          <Pop key={w} tin={tb} x={130 + i * 285} y={1090} from={{s: 0.4, y: 20}} cfg={{damping: 10, stiffness: 200, mass: 0.6}}>
            <Pill tone="mag" size={40} style={{width: 250, justifyContent: 'center', boxSizing: 'border-box'}}>
              <CheckDot size={40} draw={d} bg="rgba(255,255,255,0.25)" /> {l}
            </Pill>
          </Pop>
        );
      })}
      <Pop tin={tG} x={110} y={1210}>
        <Win P={P} chrome={false} x={0} y={0} w={420} h={190} pad="22px 24px" glow={0.35}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <GoogleG size={34} />
            <div style={txt(18, 600, P.muted)}>metal gates near me</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16}}>
            <div style={txt(56, 900, C.magHi)}>#1</div>
            <div>
              <div style={txt(22, 800, P.ink)}>Ironclad Metalworks</div>
              <div style={txt(17, 500, P.muted)}>★ 4.9 · ironclad-metal.com</div>
            </div>
          </div>
        </Win>
      </Pop>
      <Pop tin={tAI} x={550} y={1210}>
        <Win P={P} chrome={false} x={0} y={0} w={420} h={190} pad="22px 24px" glow={0.35}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <AIBadge size={34} tone="mag" />
            <div style={txt(18, 600, P.muted)}>AI answer</div>
          </div>
          <div style={txt(22, 600, P.ink2, {whiteSpace: 'normal', marginTop: 14, lineHeight: 1.4})}>
            {'I’d recommend '}
            <span style={{color: C.magHi, fontWeight: 800}}>Ironclad Metalworks</span>
            {' for custom gates.'}
          </div>
        </Win>
      </Pop>
    </Scene>
  );
};

// ---------- 10. then it plugs into the Z-One platform
const Platform: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('platform');
  const tP = wordAt('platform', T.platform) - 0.15;
  const draw = p(t, tin + 0.35, 0.9, E.inOut);
  const path = 'M 790 680 C 990 690, 1000 860, 860 960';
  const len = 420;
  const lit = p(t, tP, 0.5, E.outCubic);
  return (
    <Scene tin={tin} tout={tout}>
      <Pop tin={tin} x={250} y={500}>
        <Win P={P} title="ironclad-metal.com" x={0} y={0} w={540} h={58 + 314} pad={0}>
          <Fit w={540} base={860}>
            <SiteMock P={P} />
          </Fit>
        </Win>
      </Pop>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <path d={path} fill="none" stroke={C.mag} strokeWidth={10} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} style={{filter: 'drop-shadow(0 0 12px rgba(226,63,208,0.9))'}} />
        {draw >= 1
          ? [0, 1, 2].map((i) => {
              const k = ((t * 0.9 + i / 3) % 1);
              // sample the bezier
              const x0 = 790, y0 = 680, x1 = 990, y1 = 690, x2 = 1000, y2 = 860, x3 = 860, y3 = 960;
              const u = 1 - k;
              const x = u * u * u * x0 + 3 * u * u * k * x1 + 3 * u * k * k * x2 + k * k * k * x3;
              const y = u * u * u * y0 + 3 * u * u * k * y1 + 3 * u * k * k * y2 + k * k * k * y3;
              return <circle key={i} cx={x} cy={y} r={9} fill="#fff" style={{filter: 'drop-shadow(0 0 10px #fff)'}} />;
            })
          : null}
      </svg>
      <Pop tin={tin + 0.7} x={110} y={960}>
        <Win P={P} title="Z-One platform" x={0} y={0} w={860} h={58 + 460} pad={0} glow={lit} icon={<ZMark size={22} />}>
          <DashMock P={P} glow={lit} />
        </Win>
      </Pop>
      <Pop tin={tP + 0.2} x={120} y={900} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(-5deg)'}}>
        <Pill tone="mag" size={30}>
          <CheckDot size={30} bg="rgba(255,255,255,0.25)" /> Connected
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 11. see every customer, without cookies
const Customers: React.FC = () => {
  const {t} = useT();
  const P = LIGHT;
  const {tin, tout} = span('customers');
  const tC = wordAt('customer', T.customers) - 0.2;
  const tCk = wordAt('cookies', T.customers) - 0.1;
  const rows = [
    ['Mark Miller', 'Sliding gate · 3 visits · quote sent', 300],
    ['Hotel Bristol', 'Balcony railings · 5 visits', 200],
    ['Ana Kovač', 'Spiral stairs · 2 visits', 20],
    ['BuildCo Ltd.', 'Steel beams · 7 visits', 160],
    ['Jasmin H.', 'Garden fence · 1 visit', 260],
  ] as [string, string, number][];
  return (
    <Scene tin={tin} tout={tout} dir={-1}>
      <Win P={P} title="Z-One · Customers" x={110} y={520} w={860} h={640} pad="14px 30px" icon={<ZMark size={22} />}>
        {rows.map(([n, d, hue], i) => {
          const f = p(t, tC + i * 0.12, 0.5, E.outCubic);
          const real = f > 0.5;
          return (
            <div key={n} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '16px 0', borderBottom: i < rows.length - 1 ? `1.5px solid ${P.border}` : undefined, transform: `rotateX(${Math.sin(f * Math.PI) * 70}deg)`}}>
              {real ? <Avatar size={58} label={n[0]} hue={hue} /> : <Avatar size={58} anon P={P} />}
              <div>
                <div style={txt(27, 800, real ? P.ink : P.muted)}>{real ? n : 'Anonymous visitor'}</div>
                <div style={txt(20, 500, P.muted)}>{real ? d : '—'}</div>
              </div>
              {real ? (
                <div style={{marginLeft: 'auto'}}>
                  <Pill tone="soft" P={P} size={18}>
                    {i === 0 ? 'Hot lead' : 'Known'}
                  </Pill>
                </div>
              ) : null}
            </div>
          );
        })}
      </Win>
      <Pop tin={tCk} x={180} y={1210} from={{s: 0.6, y: 30}} cfg={{damping: 11, stiffness: 190, mass: 0.6}}>
        <div style={{width: 720, display: 'flex', alignItems: 'center', gap: 20, padding: '22px 30px', boxSizing: 'border-box', borderRadius: 26, background: '#fff', border: `2px solid rgba(226,63,208,0.4)`, boxShadow: P.shadow}}>
          <CookieIcon size={64} crossed={p(t, tCk + 0.25, 0.35, E.outCubic)} />
          <div>
            <div style={txt(30, 900, P.ink)}>No cookies needed</div>
            <div style={txt(20, 500, P.muted)}>No banner. Still see who’s interested.</div>
          </div>
        </div>
      </Pop>
    </Scene>
  );
};

// ---------- 12. every inquiry in one inbox, AI drafts the reply
const Inbox2: React.FC = () => {
  const {t} = useT();
  const P = LIGHT;
  const {tin, tout} = span('inbox2');
  const tOne = tin + 0.25;
  const tDraft = wordAt('drafts', T.inbox2) - 0.35;
  const tSend = wordAt('send', T.inbox2) - 0.05;
  const rows = [
    {Icon: MailIcon, n: 'Mark Miller', m: 'Quote for a 12 m railing?'},
    {Icon: IGIcon, n: '@hotelbristol', m: 'Do you work with stainless?'},
    {Icon: WAIcon, n: 'Ana Kovač', m: 'Price for a sliding gate?'},
    {Icon: FormIcon, n: 'BuildCo Ltd.', m: 'Need spiral stairs by May'},
  ];
  const draft = 'Hi Mark, thanks for reaching out! A 12 m stainless railing is usually $2,400–2,900 installed. Can we come and measure on Thursday?';
  const sent = t > tSend + 0.25;
  const pulse = 1 + 0.08 * Math.max(0, Math.sin((t - tSend) * 14)) * (t > tSend && t < tSend + 0.5 ? 1 : 0);
  return (
    <Scene tin={tin} tout={tout}>
      <Win P={P} title="Z-One · Inbox" x={90} y={500} w={900} h={900} pad="10px 26px" icon={<ZMark size={22} />} right={<Pill tone="soft" P={P} size={16}>4 channels · 1 inbox</Pill>}>
        {rows.map((r, i) => (
          <Pop key={r.n} tin={tOne + i * 0.09} from={{x: [-300, 300, -300, 300][i], y: 0, s: 0.9, blur: 8}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                padding: '16px 18px',
                margin: '8px 0',
                borderRadius: 18,
                border: i === 0 ? `2.5px solid ${C.mag}` : `1.5px solid ${P.border}`,
                background: i === 0 ? '#FFF5FD' : '#fff',
              }}
            >
              <r.Icon size={50} />
              <div>
                <div style={txt(24, 800, P.ink)}>{r.n}</div>
                <div style={txt(21, 500, P.muted)}>{r.m}</div>
              </div>
              <div style={{marginLeft: 'auto', width: 14, height: 14, borderRadius: 7, background: C.mag}} />
            </div>
          </Pop>
        ))}
        <Pop tin={tDraft} from={{y: 40}} style={{marginTop: 18}}>
          <div style={{borderRadius: 22, padding: '22px 24px', background: 'linear-gradient(180deg, #FFF3FD, #FFFFFF)', border: `2px solid rgba(226,63,208,0.35)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <AIBadge size={38} tone="mag" />
              <div style={txt(22, 800, C.magDeep)}>AI draft · reply to Mark</div>
            </div>
            <div style={txt(24, 500, P.ink2, {whiteSpace: 'normal', lineHeight: 1.45, marginTop: 14, minHeight: 140})}>
              {typed(draft, t, tDraft + 0.3, 70)}
              {t < tSend ? <span style={{display: 'inline-block', width: 3, height: 26, marginLeft: 2, background: C.mag, opacity: blink(t), verticalAlign: 'middle'}} /> : null}
            </div>
            <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 10}}>
              <div style={{transform: `scale(${pulse})`}}>
                <Pill tone={sent ? 'green' : 'mag'} P={P} size={26}>
                  {sent ? (
                    <>
                      <CheckDot size={26} bg={C.green} /> Sent
                    </>
                  ) : (
                    'Send →'
                  )}
                </Pill>
              </div>
            </div>
          </div>
        </Pop>
      </Win>
    </Scene>
  );
};

// ---------- 13. ask the assistant how to grow
const Assistant: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('assistant');
  const q = 'How do I get more repeat customers?';
  const tQ = tin + 0.15;
  const tAns = wordAt('grow', T.assistant) + 0.1;
  const tips = ['Follow up on every quote after 3 days.', 'Offer past gate buyers a railing deal.', 'Reply to new inquiries within 2 hours.'];
  let budget = Math.max(0, Math.floor((t - tAns - 0.35) * 75));
  return (
    <Scene tin={tin} tout={tout} dir={-1}>
      <Win P={P} title="Z-One · Assistant" x={90} y={540} w={900} h={640} pad="30px 34px" glow={0.4} icon={<ZMark size={22} />}>
        <div style={{display: 'flex', justifyContent: 'flex-end'}}>
          <div style={{padding: '18px 26px', borderRadius: '26px 26px 8px 26px', background: `linear-gradient(135deg, ${C.magHi}, ${C.magDeep})`, ...txt(28, 700, '#fff'), minHeight: 34}}>
            {typed(q, t, tQ, 34)}
            {t < tAns ? <span style={{display: 'inline-block', width: 3, height: 30, marginLeft: 2, background: '#fff', opacity: blink(t), verticalAlign: 'middle'}} /> : null}
          </div>
        </div>
        <Pop tin={tAns} from={{y: 30}} style={{marginTop: 34}}>
          <div style={{display: 'flex', gap: 18, alignItems: 'flex-start'}}>
            <AIBadge size={56} tone="mag" />
            <div style={{flex: 1}}>
              <div style={txt(26, 800, P.ink)}>Three quick wins:</div>
              {tips.map((tip, i) => {
                const n = Math.min(tip.length, budget);
                budget -= n;
                return (
                  <div key={i} style={{display: 'flex', gap: 16, alignItems: 'flex-start', marginTop: 22, opacity: n > 0 ? 1 : 0.0}}>
                    <div style={{width: 46, height: 46, borderRadius: 14, background: 'rgba(226,63,208,0.18)', border: `1.5px solid rgba(226,63,208,0.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 900, C.magHi), flexShrink: 0}}>{i + 1}</div>
                    <div style={txt(28, 600, P.ink2, {whiteSpace: 'normal', lineHeight: 1.35, paddingTop: 4})}>{tip.slice(0, n)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Pop>
      </Win>
      <Pop tin={wordAt('answer', T.assistant)} x={560} y={1140} from={{s: 0.4, y: 0}} cfg={{damping: 10, stiffness: 200, mass: 0.6}} style={{transform: 'rotate(4deg)'}}>
        <Pill tone="mag" size={30}>
          <Spark size={26} color="#fff" /> real answers
        </Pill>
      </Pop>
    </Scene>
  );
};

// ---------- 14. tasks and team chat
const Tasks: React.FC = () => {
  const {t} = useT();
  const P = DARK;
  const {tin, tout} = span('tasks');
  const tChat = wordAt('team', T.tasks) - 0.1;
  const cols = ['To do', 'Doing', 'Done'];
  // [label, from column/row, to column/row, move time]
  const cards: [string, [number, number], [number, number], number][] = [
    ['Quote: Hotel Bristol', [0, 0], [1, 0], tin + 1.0],
    ['Weld Miller gate', [1, 0], [2, 1], tin + 0.5],
    ['Order steel tubes', [1, 1], [2, 2], tin + 1.4],
    ['Install railing · Ana', [2, 0], [2, 0], 0],
  ];
  const colX = (c: number) => 24 + c * 284;
  const rowY = (r: number) => 64 + r * 120;
  return (
    <Scene tin={tin} tout={tout}>
      <Win P={P} title="Z-One · Tasks" x={90} y={500} w={900} h={500} pad={0} icon={<ZMark size={22} />}>
        {cols.map((c, i) => (
          <div key={c} style={{position: 'absolute', left: colX(i), top: 20, width: 268, ...txt(20, 800, P.muted, {textTransform: 'uppercase', letterSpacing: '0.08em'})}}>
            {c}
          </div>
        ))}
        {cards.map(([l, [c0, r0], [c1, r1], tm], i) => {
          const moves = c0 !== c1;
          // the moving card departs the slot that the next card then slides up into
          const k = moves ? p(t, tm, 0.55, E.inOutSoft) : 0;
          const done = c1 === 2 && (!moves || k > 0.6);
          const x = mix(colX(c0), colX(c1), k);
          const y = mix(rowY(r0), rowY(r1), k) - Math.sin(k * Math.PI) * 40;
          return (
            <div
              key={l}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 268,
                height: 104,
                borderRadius: 16,
                background: P.card2,
                border: `1.5px solid ${done ? 'rgba(226,63,208,0.5)' : P.border}`,
                boxShadow: k > 0 && k < 1 ? '0 20px 40px rgba(0,0,0,0.5)' : 'none',
                padding: '14px 16px',
                boxSizing: 'border-box',
                transform: `rotate(${Math.sin(k * Math.PI) * 4}deg)`,
                zIndex: k > 0 && k < 1 ? 5 : 1,
              }}
            >
              <div style={txt(21, 700, P.ink, {whiteSpace: 'normal'})}>{l}</div>
              <div style={{position: 'absolute', right: 14, bottom: 12}}>{done ? <CheckDot size={28} draw={moves ? p(t, tm + 0.35, 0.3) : 1} /> : <Avatar size={28} label={l[0]} hue={i * 70} />}</div>
            </div>
          );
        })}
      </Win>
      <Pop tin={tChat} x={90} y={1040}>
        <Win P={P} title="Z-One · Team chat" x={0} y={0} w={900} h={350} pad="22px 28px" icon={<ZMark size={22} />}>
          {[
            ['E', 'Emir', 'Miller gate is welded', 200],
            ['S', 'Sara', 'Invoice sent to Hotel Bristol', 30],
            ['Y', 'You', 'Great. Installing Thursday', 310],
          ].map(([a, n, m, hue], i) => (
            <Pop key={i} tin={tChat + 0.2 + i * 0.25} from={{y: 16, blur: 4}} style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16}}>
              <Avatar size={46} label={a as string} hue={hue as number} />
              <div style={txt(22, 800, P.ink)}>{n}</div>
              <div style={{padding: '10px 18px', borderRadius: 18, background: i === 2 ? 'rgba(226,63,208,0.2)' : P.chip, ...txt(22, 600, P.ink2)}}>{m}</div>
            </Pop>
          ))}
        </Win>
      </Pop>
    </Scene>
  );
};

// ---------- 15. one website, one platform, one place → end card
const Close: React.FC = () => {
  const {t, fps} = useT();
  const P = DARK;
  const tin = T.close - 0.05;
  const tWeb = wordAt('website', T.close) - 0.15;
  const tPlat = wordAt('platform', T.close) - 0.15;
  const tMerge = wordAt('whole', T.close) - 0.2;
  const tEnd = wordAt('place', T.close) - 0.25;
  const m = p(t, tMerge, 0.7, E.inOut);
  const gone = p(t, tEnd, 0.45, E.inCubic);
  const chips = ['SEO', 'AIO', 'GEO', 'Customers', 'One inbox', 'AI assistant', 'Tasks', 'Team chat'];
  const endA = sp(t, tEnd + 0.25, fps, SPR.pop);
  if (t < tin - 0.05) return null;
  return (
    <AbsoluteFill>
      {/* the two halves, then merged */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - gone, transform: `scale(${mix(1, 0.7, gone)})`, filter: gone > 0.01 ? `blur(${gone * 14}px)` : undefined}}>
        <Pop tin={tWeb} x={mix(70, 290, m)} y={mix(600, 560, m)} from={{x: -120, y: 0}}>
          <Win P={P} title="Website" x={0} y={0} w={460} h={58 + 268} pad={0} glow={m}>
            <Fit w={460} base={860}>
              <SiteMock P={P} />
            </Fit>
          </Win>
        </Pop>
        <Pop tin={tPlat} x={mix(550, 290, m)} y={mix(600, 900, m)} from={{x: 120, y: 0}}>
          <Win P={P} title="Z-One platform" x={0} y={0} w={460} h={58 + 246} pad={0} glow={m}>
            <Fit w={460} base={860}>
              <DashMock P={P} glow={1} />
            </Fit>
          </Win>
        </Pop>
        {chips.map((c, i) => {
          const ang = (i / chips.length) * Math.PI * 2 - Math.PI / 2 + t * 0.25;
          const r = 400;
          const cx = 540 + Math.cos(ang) * r * 1.0;
          const cy = 880 + Math.sin(ang) * r * 0.95;
          return (
            <Pop key={c} tin={tMerge + 0.25 + i * 0.06} x={cx - 90} y={cy - 26} from={{s: 0.3, y: 0}} cfg={{damping: 11, stiffness: 200, mass: 0.6}}>
              <Pill tone={i % 3 === 0 ? 'mag' : 'soft'} P={P} size={24} style={{width: 180, justifyContent: 'center', boxSizing: 'border-box'}}>
                {c}
              </Pill>
            </Pop>
          );
        })}
      </div>
      {/* end card */}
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
          <Pop tin={tEnd + 0.65} x={0} y={1090} style={{width: 1080, display: 'flex', justifyContent: 'center', gap: 16}}>
            <Pill tone="soft" P={P} size={28}>
              Websites with SEO · AIO · GEO
            </Pill>
          </Pop>
          <Pop tin={tEnd + 0.8} x={0} y={1180} style={{width: 1080, display: 'flex', justifyContent: 'center'}}>
            <Pill tone="mag" size={28}>
              + the Z-One business platform
            </Pill>
          </Pop>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

export const Act2: React.FC = () => (
  <AbsoluteFill>
    <Or />
    <Site />
    <Platform />
    <Customers />
    <Inbox2 />
    <Assistant />
    <Tasks />
    <Close />
  </AbsoluteFill>
);

