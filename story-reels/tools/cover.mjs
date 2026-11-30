import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const [, , query, out] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/cover3.html?' + query); await p.waitForTimeout(800); await p.screenshot({ path: out, type: 'jpeg', quality: 95 }); await b.close();
