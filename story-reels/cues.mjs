// node cues.mjs <story dir> [page.html] : load story.html (or the given page)?s=<dir>, dump window.CUES and duration to <dir>/cues.json
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('/opt/node-tools/node_modules/')('playwright');
const d = process.argv[2]; const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage();
await p.goto(pathToFileURL(path.resolve(process.argv[3] || 'story.html')).href + '?s=' + d); await p.waitForFunction(() => window.VIDEO);
const out = await p.evaluate(() => ({ dur: window.VIDEO.duration, cues: window.CUES }));
fs.writeFileSync(`${d}/cues.json`, JSON.stringify(out)); console.log(d, out.cues.length, 'cues', out.dur.toFixed(2), 's'); await b.close();
