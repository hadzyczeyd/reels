// node preview.mjs t1,t2 -> preview-<t>.jpg (waits for Geist before drawing)
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.log('[err]', e.message));
await p.goto('file://' + process.cwd() + '/web/preview.html');
await p.evaluate(async () => { await document.fonts.load('700 70px Geist'); await document.fonts.load('600 70px Geist'); await document.fonts.load('500 70px Geist'); });
for (const t of process.argv[2].split(',').map(Number)) { const d = await p.evaluate(f => { renderFrame(f); return grab(.92); }, Math.round(t * 30)); fs.writeFileSync(`preview-${t}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
await b.close();
