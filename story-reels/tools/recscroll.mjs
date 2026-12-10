// Records a scroll-through of the local seherkarton build as 30 fps frames. node tools/recscroll.mjs <outdir>
import { createRequire } from 'node:module'; const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const out = process.argv[2]; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto('http://localhost:4173/'); await p.waitForTimeout(1200); await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); }); await p.waitForTimeout(600);
let n = 0; const shot = async () => p.screenshot({ path: `${out}/${String(n++).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 82 });
const hold = async k => { for (let i = 0; i < k; i++) await shot(); };
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const scroll = async (to, k) => { const from = await p.evaluate(() => scrollY); for (let i = 1; i <= k; i++) { await p.evaluate(y => scrollTo(0, y), from + (to - from) * ease(i / k)); await shot(); } };
const y = id => p.evaluate(id => document.getElementById(id).getBoundingClientRect().top + scrollY - 60, id);
await hold(24); console.log('kutije', n); await scroll(await y('kutije'), 24); await hold(16); console.log('slanje', n); await scroll(await y('kutije') + 1500, 24); await hold(14);
console.log('pitanja', n); await scroll(await y('pitanja'), 30); await hold(24); console.log('kontakt', n); await scroll(await y('kontakt'), 24); await hold(24); console.log('frames', n); await b.close();
