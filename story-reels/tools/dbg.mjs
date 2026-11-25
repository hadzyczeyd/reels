import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch(); const p = await b.newPage();
p.on('console', m => console.log('console:', m.text())); p.on('pageerror', e => console.log('pageerror:', e.message));
await p.goto('file://' + process.cwd() + '/' + process.argv[2]); await p.waitForTimeout(4000);
console.log((await p.evaluate(() => document.body.innerText)).slice(0, 600)); await b.close();
