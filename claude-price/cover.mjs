import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + process.cwd() + '/cover.html'); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: '../covers/cover-claude-price.png' }); await b.close(); console.log('cover -> covers/cover-claude-price.png');
