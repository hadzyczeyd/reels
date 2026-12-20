// vtt.mjs: write captions.en.vtt from the same cues the page burns in (two lines, timed to the voice).
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.goto(pathToFileURL(path.resolve('page.html')).href + '?render');
await page.waitForFunction(() => window.CUES);
const cues = await page.evaluate(() => window.CUES);
await browser.close();
const ts = s => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = (s % 60).toFixed(3).padStart(6, '0'); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${x}`; };
const body = 'WEBVTT\n\n' + cues.map(c => `${ts(c.a)} --> ${ts(c.b)}\n${c.lines}\n`).join('\n');
writeFileSync('captions.en.vtt', body);
console.log(cues.length, 'cues -> captions.en.vtt');
