// node cover.mjs -> ../covers/cover-calm-reply.png
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/web/cover.html');
await p.evaluate(async () => { for (const f of ['700 70px Geist', '600 70px Geist']) await document.fonts.load(f); window.drawCover(); });
const d = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
fs.writeFileSync('../covers/cover-calm-reply.png', Buffer.from(d.split(',')[1], 'base64')); await b.close(); console.log('cover -> covers/cover-calm-reply.png');
