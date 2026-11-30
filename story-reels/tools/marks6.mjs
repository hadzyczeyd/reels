import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const p = await b.newPage(); p.on('pageerror', e => console.log('pageerror:', e.message));
for (const s of process.argv.slice(2)) { await p.goto('file://' + process.cwd() + '/story6.html?s=' + s); await p.waitForFunction(() => window.MARKS || document.body.innerText.includes('Error'), null, { timeout: 30000 }).catch(() => {});
  console.log(s, await p.evaluate(() => window.MARKS ? window.MARKS.starts.map(x => x.toFixed(2)).join(' ') + ' | end ' + window.MARKS.end.toFixed(2) : document.body.innerText.slice(0, 300))); }
await b.close();
