// Records the seherkarton.z-one.dev quote form as a 30 fps frame sequence (local build served on :4173).
// node tools/recform.mjs <outdir>
import { createRequire } from 'node:module'; const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const out = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto('http://localhost:4173/'); await p.waitForTimeout(1200);
await p.addStyleTag({ content: '#tapdot{position:fixed;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(240,240,240,.35);border:3px solid rgba(255,255,255,.85);pointer-events:none;z-index:99999;opacity:0;transition:none} html{scroll-behavior:auto!important}' });
await p.evaluate(() => { const d = document.createElement('div'); d.id = 'tapdot'; document.body.appendChild(d); });
let n = 0; const shot = async () => { await p.screenshot({ path: `${out}/${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 82 }); };
const hold = async k => { for (let i = 0; i < k; i++) await shot(); };
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const scroll = async (to, k) => { const from = await p.evaluate(() => scrollY); for (let i = 1; i <= k; i++) { await p.evaluate(y => window.scrollTo(0, y), from + (to - from) * ease(i / k)); await shot(); } };
const dot = (x, y, o) => p.evaluate(([x, y, o]) => { const d = document.getElementById('tapdot'); d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.opacity = o; }, [x, y, o]);
const tap = async sel => { const r = await p.evaluate(s => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }, sel);
  await dot(r.x, r.y, 1); await hold(3); await p.touchscreen.tap(r.x, r.y); await p.evaluate(s => { const i = document.querySelector(s).closest('label')?.querySelector('input'); if (i && (i.type === 'radio' || i.type === 'checkbox') && !i.checked) i.click(); }, sel); await hold(4); await dot(r.x, r.y, 0); await hold(4); return r; };
const type = async (sel, txt) => { await tap(sel); await p.evaluate(s => { const e = document.querySelector(s); e.select(); }, sel);
  await p.keyboard.press('Backspace'); await hold(2); for (const ch of txt) { await p.keyboard.type(ch); await hold(4); } await hold(6); };
console.log('frame at start', n); await p.evaluate(() => window.scrollTo(0, 6440)); await hold(20);
await scroll(6590, 16); console.log('types at', n);
await tap('input[name=vrsta][value=slanje] + span'); await hold(6);
await tap('input[name=boja][value=crna] + span'); await hold(8);
console.log('scroll dims', n); await scroll(7040, 18);
console.log('dims at', n);
await type('input[name=duzina]', '35'); await type('input[name=sirina]', '25'); await type('input[name=visina]', '4'); await hold(14);
console.log('summary', n); await scroll(7560, 18); await hold(30);
console.log('frames', n); await b.close();
