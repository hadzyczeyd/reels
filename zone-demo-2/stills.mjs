// stills.mjs: one settled frame from every scene (70% into it), as a contact sheet for approval.
//   node stills.mjs [out=check.png]   CAPTIONS=1 for the captioned version
import { chromium } from 'playwright';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const out = process.argv[2] ?? 'check.png';
const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.goto(pathToFileURL(path.resolve('page.html')).href + '?render');
await page.waitForFunction(() => window.SCENES);
const times = await page.evaluate(() => window.SCENES.map(([a, b]) => +(a + (b - a) * 0.7).toFixed(2)));
await browser.close();
console.log(times.join(','));
const r = spawnSync(process.execPath, ['render.mjs', 'page.html', out, '--stills', times.join(',')], { stdio: 'inherit', env: process.env });
process.exit(r.status ?? 1);
