import { createRequire } from 'module'; import fs from 'fs'; const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file://' + process.cwd() + '/intro2.html'); await p.waitForFunction(() => window.VIDEO);
fs.writeFileSync('cues2.json', JSON.stringify(await p.evaluate(() => ({ dur: window.VIDEO.duration, cues: window.CUES })))); await b.close();
