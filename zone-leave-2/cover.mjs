// node cover.mjs -> ../covers/cover-leave-2.png
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/web/cover.html');
await p.evaluate(async () => { await document.fonts.load('700 40px Poppins'); window.drawCover(); });
const d = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
(await import('node:fs')).writeFileSync('../covers/cover-leave-2.png', Buffer.from(d.split(',')[1], 'base64'));
await b.close(); console.log('cover -> covers/cover-leave-2.png');
